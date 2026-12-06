"""Bounded, planar vector import for laser drawings; no solid creation or NC."""
import math
from collections import Counter, defaultdict
import ezdxf
from ezdxf.path import make_path

MAX_ENTITIES = 10000
MAX_POINTS = 30000
MAX_COORD = 100000.0
SCALES = {1:25.4, 2:304.8, 4:1.0, 5:10.0, 6:1000.0, 10:914.4, 13:0.001}
SUPPORTED = {'LINE','ARC','CIRCLE','LWPOLYLINE','POLYLINE','ELLIPSE','SPLINE'}
ANNOTATIONS = {'TEXT','MTEXT','ATTRIB','ATTDEF','DIMENSION','LEADER','MLEADER','HATCH','POINT','XLINE','RAY','TOLERANCE','CENTERMARK','CENTERLINE'}


def chains(paths, tolerance=0.0001):
    """Join only unambiguous endpoints on the same layer; retain branching chains."""
    result = [p for p in paths if p['closed']]
    groups = defaultdict(list)
    for p in paths:
        if not p['closed']:
            groups[p['layer']].append(p)
    for layer, pieces in groups.items():
        nodes, grid, links = [], defaultdict(list), defaultdict(list)
        def node(p):
            x, y = math.floor(p[0]/tolerance), math.floor(p[1]/tolerance)
            for i in range(x-1,x+2):
                for j in range(y-1,y+2):
                    for n in grid[i,j]:
                        if math.dist(p,nodes[n]) <= tolerance:
                            return n
            n=len(nodes);nodes.append(p);grid[x,y].append(n);return n
        ends=[]
        for i,p in enumerate(pieces):
            a,b=node(p['points'][0]),node(p['points'][-1]);ends.append((a,b));links[a].append(i);links[b].append(i)
        used=set()
        for seed in range(len(pieces)):
            if seed in used:continue
            a,b=ends[seed]
            # Begin at a branch/end when possible, preventing arbitrary traversal through junctions.
            if len(links[a])==2 and len(links[b])!=2:a,b=b,a
            points=pieces[seed]['points'][:]
            if ends[seed][0]!=a:points.reverse()
            used.add(seed);tail=b
            while tail!=a and len(links[tail])==2:
                pending=[i for i in links[tail] if i not in used]
                if len(pending)!=1:break
                i=pending[0];u,v=ends[i];more=pieces[i]['points'][:]
                if u!=tail:more.reverse();u,v=v,u
                # The endpoints are within the explicit join tolerance. Keep one shared point.
                points.extend(more[1:]);used.add(i);tail=v
            closed=tail==a and len(points)>=4
            if closed:points[-1]=points[0][:]
            result.append({'layer':layer,'closed':closed,'points':points})
    return result


def read_drawing(source, assume_mm=False, tolerance=0.02):
    if not isinstance(assume_mm,bool):raise ValueError('Ungueltige Einheitenbestaetigung / Invalid units confirmation.')
    if isinstance(tolerance,bool) or not isinstance(tolerance,(int,float)) or not math.isfinite(tolerance) or not 0.001<=tolerance<=1:
        raise ValueError('Konturtoleranz 0.001 bis 1 mm waehlen / Choose contour tolerance from 0.001 to 1 mm.')
    doc=ezdxf.readfile(source)
    unit=int(doc.units)
    if unit==0 and not assume_mm:raise ValueError('DXF ohne Einheit: Millimeter bestaetigen / Unitless DXF: confirm millimetres.')
    if unit!=0 and unit not in SCALES:raise ValueError('DXF-Einheit nicht unterstuetzt / Unsupported DXF unit.')
    scale=SCALES.get(unit,1.0);paths=[];ignored=Counter();seen=0;point_count=0;z_plane=None
    def expand(items, inherited=None, stack=()):
        nonlocal seen
        for entity in items:
            seen+=1
            if seen>MAX_ENTITIES:raise ValueError('Zu viele DXF-Elemente / Too many DXF entities.')
            layer=str(entity.dxf.get('layer','0'))
            if layer=='0' and inherited:layer=inherited
            if entity.dxftype()=='INSERT':
                name=entity.dxf.name
                if name in stack or len(stack)>=8:raise ValueError('Zyklischer oder zu tiefer DXF-Block / Cyclic or deeply nested DXF block.')
                count=entity.mcount
                if count>MAX_ENTITIES-seen:raise ValueError('Zu viele Blockkopien / Too many block copies.')
                references=entity.multi_insert() if count>1 else [entity]
                def skipped(e,reason):raise ValueError('DXF-Block kann nicht vollstaendig aufgeloest werden / DXF block cannot be fully expanded: '+str(reason)[:100])
                for ref in references:yield from expand(ref.virtual_entities(skipped_entity_callback=skipped),layer,stack+(name,))
            else:yield entity,layer
    if len(doc.modelspace())>MAX_ENTITIES:raise ValueError('Zu viele DXF-Elemente / Too many DXF entities.')
    for entity,layer in expand(doc.modelspace()):
        kind=entity.dxftype()
        if len(layer)>255:raise ValueError('DXF-Layername zu lang / DXF layer name too long.')
        if kind in ANNOTATIONS:ignored[kind]+=1;continue
        if kind not in SUPPORTED:raise ValueError('DXF-Geometrie nicht unterstuetzt / Unsupported DXF geometry: '+kind)
        if kind=='SPLINE' and len(entity.control_points)>2048:raise ValueError('Spline zu komplex / Spline too complex.')
        path=make_path(entity,segments=8);points=[]
        for v in path.flattening(tolerance/scale,segments=8):
            xyz=[float(v.x)*scale,float(v.y)*scale,float(v.z)*scale]
            if not all(math.isfinite(x) and abs(x)<=MAX_COORD for x in xyz):raise ValueError('DXF-Koordinaten ungueltig / Invalid DXF coordinates.')
            if z_plane is None:z_plane=xyz[2]
            if abs(xyz[2]-z_plane)>0.00001:raise ValueError('Nur eine flache XY-Zeichnung erlaubt / A single planar XY drawing is required.')
            p=xyz[:2]
            if points and math.dist(points[-1],p)<1e-10:continue
            points.append(p);point_count+=1
            if point_count>MAX_POINTS:raise ValueError('Zu viele Konturpunkte: groebere Toleranz waehlen / Too many contour points: increase tolerance.')
        if len(points)<2:raise ValueError('DXF-Element ohne auswertbare Laenge / DXF entity has no usable length.')
        closed=math.dist(points[0],points[-1])<=1e-7
        if closed:points[-1]=points[0][:]
        paths.append({'layer':layer,'closed':closed,'points':points})
    if not paths:raise ValueError('Keine unterstuetzten DXF-Konturen / No supported DXF contours.')
    paths=chains(paths)
    names=sorted({p['layer'] for p in paths})
    if len(names)>512:raise ValueError('Zu viele DXF-Layer / Too many DXF layers.')
    lo=[min(p[i] for path in paths for p in path['points']) for i in range(2)]
    hi=[max(p[i] for path in paths for p in path['points']) for i in range(2)]
    if max(hi[i]-lo[i] for i in range(2))>MAX_COORD:raise ValueError('Zeichnung zu gross / Drawing too large.')
    warnings=[]
    if ignored:warnings.append('Beschriftungen/Schraffuren nicht als Konturen importiert / Labels and hatches not imported as contours: '+', '.join(k+': '+str(v) for k,v in sorted(ignored.items())))
    if any(not p['closed'] for p in paths):warnings.append('Offene Konturen vorhanden; Schnittkonturen vor spaeterer Ausgabe pruefen / Open contours present; check cutting contours before future output.')
    if z_plane and abs(z_plane)>1e-8:warnings.append('Gemeinsamer Z-Versatz auf Z0 gelegt / Common Z offset mapped to Z0.')
    def role(name):
        n=name.upper()
        return 'engrave' if 'GRAV' in n else 'mark' if 'MARK' in n else 'cut' if 'SCHNEID' in n or 'CUT' in n else 'reference'
    for i,p in enumerate(paths):p['id']=i+1
    return {'format':'cpf-laser-drawing-v1','sourceKind':'dxf','units':'mm','sourceUnits':unit,'unitScale':scale,'tolerance':tolerance,'joinTolerance':0.0001,'bounds':{'min':lo,'max':hi},'layers':[{'name':n,'visible':True,'role':role(n)} for n in names],'paths':paths,'warnings':warnings,'stats':{'entities':seen,'points':sum(len(p['points']) for p in paths),'closed':sum(p['closed'] for p in paths),'open':sum(not p['closed'] for p in paths)}}
