import unittest
from backend.analyzer import analyze
from backend.server import app
from fastapi.testclient import TestClient
class AnalysisTests(unittest.TestCase):
    def test_real_import_and_flags(self):
        result=analyze([{'path':'src/auth/main.py','text':'from src.data.store import load\ndef f(x):\n if x:\n  return load()\n eval(x)'},{'path':'src/data/store.py','text':'def load():\n return 1'},{'path':'node_modules/no.js','text':'eval(x)'}])
        self.assertEqual(len(result['files']),2)
        self.assertIn({'source':'src/auth/main.py','target':'src/data/store.py'},result['edges'])
        self.assertEqual(result['files'][0]['complexity'],2)
        self.assertEqual(result['files'][0]['findings'][0]['rule'],'Dynamic execution')
    def test_js_import(self):
        d=analyze([{'path':'a.ts','text':"import { x } from './b';"},{'path':'b.ts','text':'export const x=1;'}])
        self.assertEqual(d['edges'],[{'source':'a.ts','target':'b.ts'}])
    def test_api(self):
        with TestClient(app) as c:
            r=c.post('/api/analyze',json={'name':'test','files':[{'path':'main.py','text':'print(1)'}]})
            self.assertEqual(r.status_code,200); self.assertEqual(r.json()['files'][0]['loc'],1)
            self.assertEqual(c.post('/api/github',json={'url':'file:///etc'}).status_code,400)
            self.assertGreater(len(c.get('/api/demo').json()['files']),0)
if __name__=='__main__':unittest.main()
