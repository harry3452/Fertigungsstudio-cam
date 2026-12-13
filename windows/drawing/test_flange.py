"""Synthetic orthographic flange. No user files required."""
import math
import unittest

import ezdxf
from drawing_cli import flange_views, flange_solid


def drawing(n=8, scale=2):
    doc = ezdxf.new(units=4)
    model = doc.modelspace()
    def xy(x,y):
        return x*scale,y*scale
    def circle(x,y,r):
        model.add_circle(xy(x,y),r*scale)
    def line(x,y,a,b):
        model.add_line(xy(x,y),xy(a,b))
    for x in (0,60):
        circle(x,0,8)
        for i in range(n):
            angle = (i+.5)*math.tau/n
            circle(x+16*math.cos(angle),16*math.sin(angle),1.6)
    circle(0,0,19)
    circle(60,0,11)
    circle(60,0,10.5)
    alpha = math.acos((18.5**2+17**2-4.5**2)/(2*18.5*17))
    for i in range(n):
        angle=i*math.tau/n
        for t,d,r in [(angle,18.5,2.5),(angle-alpha,17,2),(angle+alpha,17,2)]:
            model.add_arc(xy(60+d*math.cos(t),d*math.sin(t)),r*scale,0,90)
    for radius,y in [(19,-30),(11,-38.5),(10.5,-39)]:
        line(-radius,y,radius,y)
    for sign in (-1,1):
        line(19*sign,-30,19*sign,-33)
        line(11*sign,-38.5,11*sign,-36)
        line(11*sign,-38.5,10.5*sign,-39)
    model.add_arc(xy(15,-35.5),.5*scale,180,270)
    return doc


class FlangeTest(unittest.TestCase):
    def test_scale_and_rebuild(self):
        candidate = flange_views(drawing())
        self.assertEqual(candidate['count'],8)
        self.assertTrue(candidate['ambiguous'])
        self.assertEqual(flange_views(drawing(10,3))['scale'],3)
        values = {k:v/2 for k,v in candidate['raw'].items()}
        self.assertEqual(values['diameter'],38)
        values['plate']=4
        shape=flange_solid(candidate,values)
        self.assertAlmostEqual(shape.BoundingBox().zlen,10,places=5)
        values['bore']=25
        with self.assertRaises(ValueError):
            flange_solid(candidate,values)

    def test_missing_hole_and_unknown_units(self):
        doc=drawing()
        doc.units=0
        self.assertIsNone(flange_views(doc))
        doc.units=4
        model=doc.modelspace()
        model.delete_entity(model.query('CIRCLE')[1])
        self.assertIsNone(flange_views(doc))
