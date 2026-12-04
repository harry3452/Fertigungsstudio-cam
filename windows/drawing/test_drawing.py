import math
import tempfile
import unittest
from pathlib import Path
import ezdxf
import cadquery as cq
from drawing_geometry import analyze, make_solid, save_step, load_dxf


def drawing(unit=4):
    d=ezdxf.new('R2010');d.units=unit;return d,d.modelspace()


def rectangle(m,x=0,y=0,w=80,h=50):
    return m.add_lwpolyline([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],close=True)


class GeometryTests(unittest.TestCase):
    def test_plate_with_holes_step_roundtrip(self):
        d=load_dxf(Path(__file__).with_name('Testplatte.dxf'))
        a=analyze(d,'0');s=make_solid(a,12)
        self.assertAlmostEqual(s.Volume(),(4000-50*math.pi)*12,places=7)
        self.assertEqual(len(a['holes']),2)
        with tempfile.TemporaryDirectory() as folder:
            p=Path(folder)/'part.step';save_step(s,p)
            b=cq.importers.importStep(str(p)).val();self.assertTrue(b.isValid());self.assertEqual(len(b.Solids()),1)
            self.assertAlmostEqual(b.Volume(),s.Volume(),places=6)
            self.assertEqual(sum(f.geomType()=='CYLINDER' for f in b.Faces()),2)
    def test_arc_line(self):
        d,m=drawing();m.add_line((-10,0),(10,0));m.add_arc((0,0),10,0,180)
        self.assertAlmostEqual(make_solid(analyze(d,'0'),5).Volume(),250*math.pi,places=6)
    def test_bulge(self):
        d,m=drawing();m.add_lwpolyline([(-10,0,1),(10,0,0)],format='xyb',close=True)
        self.assertAlmostEqual(make_solid(analyze(d,'0'),5).Volume(),250*math.pi,places=6)
    def test_inch(self):
        d,m=drawing(1);rectangle(m,w=1,h=2)
        self.assertAlmostEqual(make_solid(analyze(d,'0'),3).Volume(),25.4*50.8*3,places=6)
    def test_unitless(self):
        d,m=drawing(0);rectangle(m)
        with self.assertRaises(ValueError):analyze(d,'0')
        self.assertAlmostEqual(analyze(d,'0',True)['area'],4000)
    def test_invalid_contours(self):
        for bad in ['open','outside','overlap','nested','touch','cross']:
            with self.subTest(bad=bad):
                d,m=drawing()
                if bad=='open':m.add_line((0,0),(2,0))
                elif bad=='cross':m.add_lwpolyline([(0,0),(10,10),(0,10),(10,0)],close=True)
                else:
                    rectangle(m)
                    if bad=='outside':m.add_circle((100,100),2)
                    if bad=='overlap':m.add_circle((15,15),5);m.add_circle((20,15),5)
                    if bad=='nested':m.add_circle((15,15),5);m.add_circle((15,15),2)
                    if bad=='touch':m.add_circle((5,15),5)
                with self.assertRaises((ValueError,RuntimeError)):analyze(d,'0')
    def test_layer_and_annotations(self):
        d,m=drawing();d.layers.new('OTHER');rectangle(m);m.add_text('12 mm');m.add_line((500,0),(800,0),dxfattribs={'layer':'OTHER'})
        a=analyze(d,'0');self.assertAlmostEqual(a['area'],4000,places=7);self.assertIn('ignoriert',a['notes'][0])
    def test_bad_thickness(self):
        d,m=drawing();rectangle(m);a=analyze(d,'0')
        for n in (0,-1,float('nan'),float('inf')):
            with self.assertRaises(ValueError):make_solid(a,n)


if __name__=='__main__':unittest.main(verbosity=2)
