#!/usr/bin/env python3
"""PathForge Zeichnung → STEP, separate Testversion 0.1, ohne KI."""
from pathlib import Path
import math
import sys
import ezdxf
import cadquery as cq

TOL = 1e-6
LIMIT = 100000.0
ANNOTATIONS = {'DIMENSION', 'TEXT', 'MTEXT', 'LEADER', 'MLEADER', 'HATCH', 'POINT', 'XLINE', 'RAY', 'TOLERANCE', 'CENTERMARK', 'CENTERLINE'}
SUPPORTED = {'LINE', 'ARC', 'CIRCLE', 'LWPOLYLINE', 'POLYLINE'}
SCALES = {1:25.4, 2:304.8, 4:1.0, 5:10.0, 6:1000.0, 13:0.001}


def load_dxf(path):
    path = Path(path)
    if path.suffix.lower() != '.dxf' or not 0 < path.stat().st_size <= 8_000_000:
        raise ValueError('Nur DXF-Dateien bis 8 MB sind zugelassen.')
    doc = ezdxf.readfile(path)
    if len(doc.modelspace()) > 10000:
        raise ValueError('Mehr als 10.000 Zeichnungselemente.')
    return doc


def layers(doc):
    return sorted({e.dxf.layer for e in doc.modelspace()})


def number(value, name):
    n = float(value)
    if not math.isfinite(n) or not 0 < n <= LIMIT:
        raise ValueError(f'{name}: Wert muss größer als 0 und höchstens {LIMIT:g} mm sein.')
    return n


def pt(value, scale):
    p = tuple(value)
    if len(p) > 2 and abs(p[2]*scale) > TOL:
        raise ValueError('Nur Geometrie in der XY-Ebene bei Z=0 unterstützt.')
    xy = (float(p[0])*scale, float(p[1])*scale, 0.0)
    if not all(math.isfinite(x) and abs(x) <= LIMIT for x in xy):
        raise ValueError('Ungültige Koordinate oder außerhalb des Bereichs ±100.000 mm.')
    return xy


def distance(a, b):
    return math.dist(a, b)


def wire(edges):
    w = cq.Wire.assembleEdges(edges)
    if not w.IsClosed() or not w.isValid():
        raise ValueError('Offene oder ungültige Kontur.')
    return w


def bulge_edge(a, b, bulge):
    if distance(a, b) <= TOL:
        raise ValueError('Kontur enthält ein Segment mit Länge null.')
    if not math.isfinite(bulge):
        raise ValueError('Ungültiger Bogenparameter.')
    if abs(bulge) < 1e-12:
        return cq.Edge.makeLine(a, b)
    dx, dy = b[0]-a[0], b[1]-a[1]
    mid = ((a[0]+b[0]+dy*bulge)/2, (a[1]+b[1]-dx*bulge)/2, 0)
    return cq.Edge.makeThreePointArc(a, mid, b)


def poly_edges(vertices, closed):
    if len(vertices) < 2:
        raise ValueError('Polylinie enthält zu wenige Punkte.')
    if len(vertices) > 2000:
        raise ValueError('Polylinie enthält mehr als 2000 Punkte.')
    return [bulge_edge(vertices[i][0], vertices[(i+1)%len(vertices)][0], vertices[i][1])
            for i in range(len(vertices) if closed else len(vertices)-1)]


def join_edges(edges):
    if len(edges) > 2000:
        raise ValueError('Zu viele Einzelkanten (maximal 2000).')
    remaining = list(edges)
    result = []
    def ends(e):
        return e.startPoint().toTuple(), e.endPoint().toTuple()
    while remaining:
        first = remaining.pop(0)
        chain = [first]
        start, tail = ends(first)
        while distance(start, tail) > TOL:
            matches = []
            for i, e in enumerate(remaining):
                a, b = ends(e)
                if distance(tail, a) <= TOL:
                    matches.append((i, b))
                elif distance(tail, b) <= TOL:
                    matches.append((i, a))
            if len(matches) != 1:
                raise ValueError('Offene oder verzweigte Kontur. Nur eine saubere Ansicht auf dem gewählten Layer verwenden.')
            i, tail = matches[0]
            chain.append(remaining.pop(i))
        result.append(wire(chain))
    return result


def analyze(doc, selected_layer, assume_mm=False):
    unit = int(doc.units)
    if unit == 0 and not assume_mm:
        raise ValueError('DXF ohne Einheit. Millimeter ausdrücklich bestätigen.')
    if unit != 0 and unit not in SCALES:
        raise ValueError(f'DXF-Einheit {unit} nicht unterstützt. In mm exportieren.')
    scale = SCALES.get(unit, 1.0)
    rings, loose, notes, counts = [], [], [], {}
    for e in doc.modelspace():
        if e.dxf.layer != selected_layer:
            continue
        typ = e.dxftype()
        counts[typ] = counts.get(typ, 0)+1
        if typ in ANNOTATIONS:
            continue
        if typ not in SUPPORTED:
            raise ValueError(f'Nicht unterstütztes Element {typ}. Kontur separat als Linien/Bögen exportieren.')
        ex = tuple(e.dxf.get('extrusion', (0,0,1))) if e.dxf.is_supported('extrusion') else (0,0,1)
        if distance(ex, (0,0,1)) > TOL:
            raise ValueError('Geneigte oder gespiegelte Zeichnungsebene wird nicht unterstützt.')
        if e.dxf.is_supported('thickness') and abs(float(e.dxf.get('thickness',0))*scale)>TOL:
            raise ValueError('DXF-Element mit 3D-Dicke nicht unterstützt.')
        if typ == 'LINE':
            loose.append(bulge_edge(pt(e.dxf.start,scale),pt(e.dxf.end,scale),0))
        elif typ in ('ARC','CIRCLE'):
            center=pt(e.dxf.center,scale)
            radius=number(e.dxf.radius*scale,'Radius')
            if typ=='CIRCLE':
                rings.append(cq.Wire.makeCircle(radius,center,(0,0,1)))
            else:
                a=math.radians(e.dxf.start_angle)
                sweep=math.radians((e.dxf.end_angle-e.dxf.start_angle)%360)
                if sweep < 1e-10:
                    raise ValueError('Kreisbogen mit Winkel null.')
                def on(t): return (center[0]+radius*math.cos(t),center[1]+radius*math.sin(t),0)
                loose.append(cq.Edge.makeThreePointArc(on(a),on(a+sweep/2),on(a+sweep)))
        elif typ=='LWPOLYLINE':
            if abs(e.dxf.elevation*scale)>TOL or e.has_width:
                raise ValueError('Polylinie mit Breite oder Z-Versatz nicht unterstützt.')
            verts=[(pt((x,y),scale),b) for x,y,b in e.get_points('xyb')]
            edges=poly_edges(verts,e.closed)
            if e.closed: rings.append(wire(edges))
            else: loose.extend(edges)
        elif typ=='POLYLINE':
            if not e.is_2d_polyline or e.dxf.flags & (2|4):
                raise ValueError('Nur normale 2D-POLYLINE unterstützt.')
            if abs(e.dxf.elevation.z*scale)>TOL or e.dxf.default_start_width or e.dxf.default_end_width or any(v.dxf.start_width or v.dxf.end_width for v in e.vertices):
                raise ValueError('Polylinie mit Breite oder Z-Versatz nicht unterstützt.')
            verts=[(pt(v.dxf.location,scale),v.dxf.bulge) for v in e.vertices]
            edges=poly_edges(verts,e.is_closed)
            if e.is_closed: rings.append(wire(edges))
            else: loose.extend(edges)
    rings.extend(join_edges(loose))
    if not 1<=len(rings)<=100:
        raise ValueError('1 bis 100 geschlossene Konturen erforderlich.')
    faces=[]
    for w in rings:
        f=cq.Face.makeFromWires(w)
        if not f.isValid() or f.Area()<=TOL:
            raise ValueError('Ungültige oder selbstschneidende Kontur.')
        faces.append((f,w))
    faces.sort(key=lambda fw:fw[0].Area(),reverse=True)
    outer,ow=faces[0]; holes=[]
    for inner,iw in faces[1:]:
        area=inner.Area()
        if abs(outer.intersect(inner).Area()-area)>max(1e-7,area*1e-8) or ow.distance(iw)<=TOL:
            raise ValueError('Mehrere Außenkonturen oder sich berührende Konturen. Nur ein Teil pro Zeichnung.')
        for prev,pw in holes:
            if prev.intersect(inner).Area()>1e-7 or pw.distance(iw)<=TOL:
                raise ValueError('Verschachtelte, überlappende oder sich berührende Innenkonturen.')
        holes.append((inner,iw))
    face=cq.Face.makeFromWires(ow,[w for _,w in holes])
    expected=outer.Area()-sum(f.Area() for f,_ in holes)
    if not face.isValid() or expected<=TOL or abs(face.Area()-expected)>max(1e-7,expected*1e-8):
        raise ValueError('Innenkonturen ergeben keine gültige Fläche.')
    box=face.BoundingBox()
    if max(box.xlen,box.ylen)>LIMIT:
        raise ValueError('Bauteilabmessung zu groß.')
    skipped=sum(counts.get(k,0) for k in ANNOTATIONS)
    if skipped: notes.append(f'{skipped} Beschriftungs-/Bemaßungs-/Hilfselemente ignoriert. Maße nicht automatisch ausgewertet.')
    notes.append('Alle Innenkonturen werden als Durchbrüche interpretiert; keine Sacklöcher oder Taschen.')
    return {'outer':ow,'holes':[w for _,w in holes],'face':face,'area':expected,'bounds':box,'notes':notes,'counts':counts}


def make_solid(data, thickness):
    h=number(thickness,'Dicke')
    solid=cq.Solid.extrudeLinear(data['outer'],data['holes'],(0,0,h))
    expected=data['area']*h
    if not solid.isValid() or len(solid.Solids())!=1 or abs(solid.Volume()-expected)>max(1e-6,expected*1e-7):
        raise ValueError('Extrusion erzeugt keinen gültigen Volumenkörper.')
    return solid


def save_step(solid,path):
    path=Path(path)
    if path.suffix.lower() not in ('.step','.stp'):
        raise ValueError('Bitte .step oder .stp als Dateiendung verwenden.')
    # Write atomically: a failed export does not replace an existing model.
    import tempfile, os
    with tempfile.NamedTemporaryFile(dir=path.parent,suffix='.step',delete=False) as t:
        tmp=Path(t.name)
    try:
        cq.exporters.export(solid,str(tmp),exportType='STEP')
        if tmp.stat().st_size>8_000_000:
            raise ValueError('STEP über 8 MB (Importgrenze der geprüften PathForge-Version).')
        check=cq.importers.importStep(str(tmp)).val()
        if not check.isValid() or len(check.Solids())!=1 or abs(check.Volume()-solid.Volume())>max(1e-6,solid.Volume()*1e-7):
            raise ValueError('STEP-Rückleseprüfung fehlgeschlagen.')
        os.replace(tmp,path)
    finally:
        tmp.unlink(missing_ok=True)


