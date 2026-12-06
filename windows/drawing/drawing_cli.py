"""Bounded JSON CLI for the local PathForge drawing endpoint; no GUI or network."""
import base64
import json
from pathlib import Path
import sys
import tempfile


MAX_REQUEST = 11_000_000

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
        from drawing_geometry import load_dxf, layers, analyze, make_solid, save_step
        doc = load_dxf(source)
        names = layers(doc)
        if len(names) > 512 or any(len(name) > 255 for name in names):
            raise ValueError('Zu viele oder ungueltige Layer / Too many or invalid layers.')
        if request['action'] == 'inspect':
            return {'version': 1, 'layers': names, 'units': int(doc.units)}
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
        target = Path(folder) / 'part.step'
        save_step(solid, target)
        result = target.read_bytes()
        box = solid.BoundingBox()
        return {'version': 1, 'format': 'step', 'byteLength': len(result),
                'base64': base64.b64encode(result).decode('ascii'),
                'size': [box.xlen, box.ylen, box.zlen], 'holes': len(analysis['holes']),
                'volume': solid.Volume(), 'ignoredAnnotations': sum(analysis['counts'].get(k, 0) for k in __import__('drawing_geometry').ANNOTATIONS)}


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
