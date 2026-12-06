import base64, json, math, tempfile, unittest
from pathlib import Path
import ezdxf
from laser_geometry import read_drawing
from drawing_cli import execute

class LaserTests(unittest.TestCase):
    def read(self, doc, **kw):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/'fixture.dxf';doc.saveas(path);return read_drawing(path,**kw)
    def test_closed_and_open_layers(self):
        doc=ezdxf.new();doc.units=4;m=doc.modelspace()
        for a,b in [((0,0),(20,0)),((20,0),(20,10)),((20,10),(0,10)),((0,10),(0,0))]:m.add_line(a,b,dxfattribs={'layer':'SCHNEIDEN_AUSSEN'})
        m.add_circle((5,5),2,dxfattribs={'layer':'SCHNEIDEN_INNEN'});m.add_line((1,2),(4,2),dxfattribs={'layer':'GRAVIEREN'});m.add_text('not a contour')
        result=self.read(doc);self.assertEqual(result['stats']['closed'],2);self.assertEqual(result['stats']['open'],1);self.assertTrue(result['warnings'])
        self.assertEqual({l['role'] for l in result['layers']},{'cut','engrave'})
    def test_inches_and_explicit_unitless(self):
        d=ezdxf.new();d.units=1;d.modelspace().add_line((1,0),(2,0));r=self.read(d);self.assertAlmostEqual(r['bounds']['min'][0],25.4);self.assertAlmostEqual(r['bounds']['max'][0],50.8)
        d.units=0
        with self.assertRaisesRegex(ValueError,'Unitless'):self.read(d)
        self.assertEqual(self.read(d,assume_mm=True)['unitScale'],1)
    def test_curves_and_block_transform(self):
        d=ezdxf.new();d.units=4;m=d.modelspace();m.add_ellipse((0,0),major_axis=(5,0),ratio=.5)
        m.add_spline(fit_points=[(0,20),(5,25),(10,20)])
        block=d.blocks.new('shape');block.add_line((0,0),(10,0));m.add_blockref('shape',(30,0),dxfattribs={'rotation':90,'layer':'MARKIEREN'})
        r=self.read(d);self.assertEqual(r['stats']['closed'],1);self.assertEqual(r['stats']['open'],2);self.assertTrue(any(l['role']=='mark' for l in r['layers']))
        path=next(p for p in r['paths'] if p['layer']=='MARKIEREN');self.assertAlmostEqual(path['points'][0][0],30);self.assertAlmostEqual(path['points'][-1][1],10)
    def test_bulges_and_offsets(self):
        d=ezdxf.new();d.units=4;d.modelspace().add_lwpolyline([(0,0,1),(10,0,0)],format='xyb');r=self.read(d);self.assertGreater(len(r['paths'][0]['points']),3)
        d=ezdxf.new();d.units=4;d.modelspace().add_line((0,0,7),(10,0,7));r=self.read(d);self.assertTrue(r['warnings']);self.assertEqual(r['paths'][0]['points'][0],[0,0])
    def test_nonplanar_and_unsupported_rejected(self):
        d=ezdxf.new();d.units=4;d.modelspace().add_line((0,0,0),(10,0,1))
        with self.assertRaisesRegex(ValueError,'planar'):self.read(d)
        d=ezdxf.new();d.units=4;d.modelspace().add_solid([(0,0),(10,0),(10,10),(0,10)])
        with self.assertRaisesRegex(ValueError,'Unsupported'):self.read(d)
    def test_branches_not_arbitrarily_joined(self):
        d=ezdxf.new();d.units=4;m=d.modelspace()
        for a,b in [((0,0),(10,0)),((10,0),(20,0)),((10,0),(10,10))]:m.add_line(a,b)
        r=self.read(d);self.assertEqual(r['stats']['open'],3);self.assertEqual(sum(len(p['points'])-1 for p in r['paths']),3)
    def test_tolerance_limits(self):
        d=ezdxf.new();d.units=4;d.modelspace().add_circle((0,0),5)
        for t in (0,float('nan'),True,2):
            with self.subTest(t=t),self.assertRaises(ValueError):self.read(d,tolerance=t)
        r=self.read(d,tolerance=.01);points=r['paths'][0]['points']
        for a,b in zip(points,points[1:]):self.assertLessEqual(5-math.hypot((a[0]+b[0])/2,(a[1]+b[1])/2),.011)
    def test_protocol_and_no_solid(self):
        data=Path(__file__).with_name('Testplatte.dxf').read_bytes();r=execute({'action':'laser','base64':base64.b64encode(data).decode(),'assumeMm':False,'tolerance':.02})
        self.assertEqual(r['version'],1);self.assertEqual(r['drawing']['stats']['closed'],3);self.assertNotIn('base64',r);self.assertNotIn('volume',r)
if __name__=='__main__':unittest.main(verbosity=2)
