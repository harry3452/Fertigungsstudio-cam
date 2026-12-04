import base64
import math
from pathlib import Path
import unittest
from drawing_cli import execute

class ProtocolTests(unittest.TestCase):
    def request(self, **kw):
        data={'action':'build','base64':base64.b64encode(Path(__file__).with_name('Testplatte.dxf').read_bytes()).decode(),'layer':'0','thickness':12,'assumeMm':False}
        return dict(data,**kw)
    def test_inspect(self):
        result=execute(self.request(action='inspect'))
        self.assertIn('0',result['layers'])
        self.assertEqual(result['units'],4)
    def test_solid(self):
        result=execute(self.request())
        self.assertEqual(result['holes'],2)
        self.assertTrue(all(abs(v-e)<1e-5 for v,e in zip(result['size'],[80,50,12])))
        self.assertAlmostEqual(result['volume'],(4000-50*math.pi)*12,places=6)
        self.assertEqual(result['byteLength'],len(base64.b64decode(result['base64'])))
    def test_invalid_requests(self):
        for fields in ({'action':'execute'},{'base64':'!!!'},{'layer':'missing'},{'thickness':True},{'thickness':float('nan')},{'assumeMm':'yes'}):
            with self.subTest(fields=fields),self.assertRaises((ValueError,TypeError)):
                execute(self.request(**fields))

if __name__=='__main__':unittest.main(verbosity=2)
