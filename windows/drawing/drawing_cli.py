"""Bounded JSON CLI for the local PathForge drawing endpoint; no GUI or network."""
import base64
import json
from pathlib import Path
import sys
import tempfile


MAX_REQUEST = 11_000_000


# Orthographic flange drawings. A candidate is a suggestion, never a CAM operation.
def flange_views(doc):
    import math
    from collections import defaultdict
    if doc.units != 4:
        return None
    circles = defaultdict(list)
    arcs, lines = [], []
    for e in doc.modelspace():
        kind = e.dxftype()
        if kind in ('CIRCLE', 'ARC'):
            x, y = e.dxf.center.x, e.dxf.center.y
            if kind == 'CIRCLE':
                circles[(e.dxf.layer, round(x, 5), round(y, 5))].append(e.dxf.radius)
            else:
                arcs.append((e.dxf.layer, x, y, e.dxf.radius))
        elif kind == 'LINE':
            lines.append((e.dxf.layer, e.dxf.start.x,e.dxf.start.y,e.dxf.end.x,e.dxf.end.y))
        elif kind == 'LWPOLYLINE' and len(e) == 2:
            a, b = e.get_points('xy')
            lines.append((e.dxf.layer, *a, *b))
    if len(circles) > 400 or len(arcs)>2000:
        return None
    found = []
    for (layer, x, y), radii in circles.items():
        if len(radii) != 2:
            continue
        bore, R = sorted(radii)
        tol = R * .0001
        if not 0 < bore < R or not 1 < R < 10000:
            continue
        def close(a,b):
            return abs(a-b) < tol
        def ring(cx):
            return [(a-cx,b-y,r[0]) for (l,a,b),r in circles.items()
                    if l == layer and len(r)==1 and math.hypot(a-cx,b-y)<R]
        holes = ring(x)
        n = len(holes)
        if not 3 <= n <= 48:
            continue
        pitch = math.tau/n
        bolt, drill = round(math.hypot(*holes[0][:2]),4), holes[0][2]
        phase = math.atan2(holes[0][1],holes[0][0])
        def matches(points, radius, size, angle):
            if len(points)!=n:
                return False
            return all(any(close(a,radius*math.cos(angle+i*pitch)) and
                           close(b,radius*math.sin(angle+i*pitch)) and close(r,size)
                           for a,b,r in points) for i in range(n))
        if not matches(holes,bolt,drill,phase):
            continue
        for (l,u,v),rs in circles.items():
            if l!=layer or len(rs)!=3 or not close(y,v) or abs(u-x)<2*R:
                continue
            inner, flat, hub = sorted(rs)
            if not close(inner,bore) or not bore<flat<hub<bolt-drill or not matches(ring(u),bolt,drill,phase):
                continue
            back = [(a-u,b-v,r) for l,a,b,r in arcs if l==layer and math.hypot(a-u,b-v)<R+tol]
            # Visible arcs may be split by hidden edges in a projected view.
            back = list({(round(a,4),round(b,4),round(r,4)) for a,b,r in back if not close(r,R)})
            if not 2*n<=len(back)<=3*n:
                continue
            cuts = sorted(back,key=lambda z:math.hypot(*z[:2]))[-n:]
            notch, cut = round(math.hypot(*cuts[0][:2]),4),cuts[0][2]
            blend = min(back,key=lambda z: math.hypot(*z[:2]))[2]
            if not matches(cuts,notch,cut,phase+pitch/2):
                continue
            joins = [(a,b,r) for a,b,r in back if close(math.hypot(a,b),R-blend)]
            if len(joins)!=len(back)-n or not all(close(r,blend) and close(min(math.hypot(a-p,b-q) for p,q,_ in cuts),cut+blend) for a,b,r in joins):
                continue
            # Project the two diameters onto the section below the top view.
            segment = [(a,b,c,d) for l,a,b,c,d in lines if l==layer and max(b,d)<y-R
                       and max(abs(a-x),abs(c-x))<=R+tol]
            def level(radius):
                return [b for a,b,c,d in segment if close(b,d) and close((a+c)/2,x) and close(abs(c-a)/2,radius)]
            if any(len(level(r))!=1 for r in (R,flat,hub)):
                continue
            top, bottom, bevel = [level(r)[0] for r in (R,flat,hub)]
            if not close(bevel-bottom,hub-flat):
                continue
            def ends(radius, start):
                return [d if close(b,start) else b for a,b,c,d in segment
                        if close(a,c) and close(abs(a-x),radius) and (close(b,start) or close(d,start))]
            upper, lower = ends(R,top), ends(hub,bevel)
            if len(upper)!=2 or len(lower)!=2 or not close(*upper) or not close(*lower):
                continue
            if not bottom<bevel<lower[0]<upper[0]<top:
                continue
            rounds = [r for l,a,b,r in arcs if l==layer and abs(a-x)<R and lower[0]<b<upper[0] and close(b-lower[0],r)]
            if not rounds or not all(close(r,rounds[0]) for r in rounds):
                continue
            raw = dict(diameter=2*R, bore=2*bore, bolt=2*bolt, drill=2*drill,
                       hub=2*hub, plate=top-upper[0], middle=upper[0]-lower[0],
                       boss=lower[0]-bottom, notch=2*notch, cut=cut, blend=blend,
                       rounding=rounds[0], bevel=bevel-bottom)
            # Prefer conventional drawing ratios giving simple dimensions.
            def score(k):
                return (sum(abs(z/k*10-round(z/k*10))>.001 for z in raw.values()),
                        not any(close(2*drill/k,d) for d in (1.7,2.2,2.7,3.2,3.4,4.3,4.5,5.3,5.5,6.4,6.6,8.4,9,10.5,11,13,13.5)),
                        abs(math.log(k)))
            scales=sorted((1,2,3,4,5,10,.5,.2,.1),key=score)
            scale=scales[0]
            ambiguous=score(scale)[:2]==score(scales[1])[:2]
            found.append(dict(count=n,ambiguous=ambiguous,inferred=2*n-len(joins),angle=round(math.degrees(phase),4),scale=scale,raw={k:round(float(z),4) for k,z in raw.items()}))
    return found[0] if len(found)==1 else None


def flange_solid(drawing, values):
    import math
    import cadquery as cq
    error = 'Flanschmaße und Abstände prüfen / Check flange dimensions and clearances'
    if not drawing or not isinstance(values,dict) or values.keys()!=drawing['raw'].keys():
        raise ValueError(error)
    if not all(type(v) in (float,int) and 0.001<=v<=10000 for v in values.values()):
        raise ValueError(error)
    n, phase = drawing['count'], math.radians(drawing['angle'])
    R, bore, pitch, drill, hub, notch = [values[k]/2 for k in ('diameter','bore','bolt','drill','hub','notch')]
    p,m,h,r,f,edge,ch = [values[k] for k in ('plate','middle','boss','cut','blend','rounding','bevel')]
    gap = math.hypot(pitch-notch*math.cos(math.pi/n),notch*math.sin(math.pi/n))
    if not (bore+ch<hub<min(pitch-drill,notch-r-edge) and pitch+drill<R-edge
            and drill<pitch*math.sin(math.pi/n) and abs(R-notch)<r and f<R
            and r<notch*math.sin(math.pi/n) and gap>r+drill+edge and edge<min(f,m) and ch<h):
        raise ValueError(error)
    def points(radius,offset):
        angles = [phase+(i+offset)*math.tau/n for i in range(n)]
        return [(radius*math.cos(a),radius*math.sin(a)) for a in angles]
    def disk(radius,z,height):
        return cq.Workplane("XY",origin=(0,0,z)).circle(radius).extrude(height)
    # Explicit tangent arcs keep cylindrical faces selectable after STEP export.
    reach = R-f
    cosine = (notch**2+reach**2-(r+f)**2)/(2*notch*reach)
    if not -1<cosine<1 or math.acos(cosine)>=math.pi/n:
        raise ValueError(error)
    alpha = math.acos(cosine)
    def xy(radius,angle):
        return (radius*math.cos(angle),radius*math.sin(angle))
    def tangent(center, join):
        return tuple((f*a+r*b)/(r+f) for a,b in zip(center,join))
    def halfway(center,a,b):
        x,y = (u+v-2*w for u,v,w in zip(a,b,center))
        return (center[0]+f*x/math.hypot(x,y),center[1]+f*y/math.hypot(x,y))
    section = cq.Workplane("XY",origin=(0,0,h))
    for i in range(n):
        angle = phase+(i+.5)*math.tau/n
        center = xy(notch,angle)
        left,right = [xy(reach,angle+t) for t in (-alpha,alpha)]
        start,end = [xy(R,angle+t) for t in (-alpha,alpha)]
        a,b = tangent(center,left),tangent(center,right)
        if i==0:
            section = section.moveTo(*start)
        section = (section.threePointArc(halfway(left,start,a),a)
                   .threePointArc(xy(notch-r,angle),b)
                   .threePointArc(halfway(right,b,end),end)
                   .threePointArc(xy(R,angle+math.pi/n),xy(R,angle+math.tau/n-alpha)))
    mid = section.close().extrude(m).faces("<Z").edges().fillet(edge)
    boss = disk(hub,0,h).faces("<Z").edges().chamfer(ch)
    solid = mid.union(disk(R,h+m,p)).union(boss)
    cutters = cq.Workplane("XY",origin=(0,0,-1)).pushPoints(points(pitch,0)).circle(drill).extrude(h+m+p+2)
    result = solid.cut(disk(bore,-1,h+m+p+2)).cut(cutters).val()
    if not result.isValid() or len(result.Solids())!=1:
        raise ValueError(error)
    return result

def execute(request):
    if not isinstance(request, dict) or request.get('action') not in ('inspect', 'build', 'laser'):
        raise ValueError('Unbekannter Zeichnungsauftrag / Unknown drawing action.')
    encoded = request.get('base64')
    if not isinstance(encoded, str) or len(encoded) > 10_666_672:
        raise ValueError('DXF fehlt oder ist zu gross / DXF missing or too large.')
    data = base64.b64decode(encoded, validate=True)
    if not 0 < len(data) <= 8_000_000:
        raise ValueError('DXF muss 1 Byte bis 8 MB haben / DXF must be 1 byte to 8 MB.')
    with tempfile.TemporaryDirectory(prefix='cpf-drawing-') as folder:
        source = Path(folder) / 'drawing.dxf'
        source.write_bytes(data)
        if request['action'] == 'laser':
            from laser_geometry import read_drawing
            return {'version': 1, 'drawing': read_drawing(source, request.get('assumeMm', False), request.get('tolerance', 0.02))}
        from drawing_geometry import load_dxf, layers, analyze, make_solid
        doc = load_dxf(source)
        names = layers(doc)
        if len(names) > 512 or any(len(name) > 255 for name in names):
            raise ValueError('Zu viele oder ungueltige Layer / Too many or invalid layers.')
        if request['action'] == 'inspect':
            result = {'version': 1, 'layers': names, 'units': int(doc.units)}
            candidate = flange_views(doc)
            if candidate:
                result['flange'] = candidate
            return result
        if 'flange' in request:
            candidate = flange_views(doc)
            solid = flange_solid(candidate, request['flange'])
            return step_result(solid, folder, candidate['count']+1, 0)

        layer = request.get('layer')
        if not isinstance(layer, str) or layer not in names:
            raise ValueError('Geometrie-Layer waehlen / Select a geometry layer.')
        assume = request.get('assumeMm', False)
        if not isinstance(assume, bool):
            raise ValueError('Ungueltige Einheitenbestaetigung / Invalid units confirmation.')
        thickness = request.get('thickness')
        if isinstance(thickness, bool) or not isinstance(thickness, (int, float)):
            raise ValueError('Dicke fehlt / Thickness missing.')
        analysis = analyze(doc, layer, assume)
        solid = make_solid(analysis, thickness)
        return step_result(solid, folder, len(analysis['holes']), sum(analysis['counts'].get(k, 0) for k in __import__('drawing_geometry').ANNOTATIONS))


def step_result(solid, folder, holes, ignored):
    from drawing_geometry import save_step
    target = Path(folder) / 'part.step'
    save_step(solid, target)
    result = target.read_bytes()
    box = solid.BoundingBox()
    return {'version': 1, 'format': 'step', 'byteLength': len(result),
            'base64': base64.b64encode(result).decode('ascii'),
            'size': [box.xlen, box.ylen, box.zlen], 'holes': holes,
            'volume': solid.Volume(), 'ignoredAnnotations': ignored}


def main():
    try:
        if len(sys.argv) != 3:
            raise ValueError('Expected request and response file.')
        source, target = map(Path, sys.argv[1:])
        if not 0 < source.stat().st_size <= MAX_REQUEST:
            raise ValueError('Request too large.')
        result = execute(json.loads(source.read_text(encoding='utf-8-sig')))
        target.write_text(json.dumps(result, allow_nan=False, ensure_ascii=True), encoding='utf-8')
        return 0
    except Exception as error:
        sys.stderr.write(str(error)[:450] + '\n')
        return 1

if __name__ == '__main__':
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
    raise SystemExit(main())
