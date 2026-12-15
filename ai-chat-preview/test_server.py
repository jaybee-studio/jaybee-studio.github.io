import os, tempfile, unittest, urllib.error
from unittest.mock import patch
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from server import chat, reserve
class Tests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.db=Path(self.tmp.name)/"q.db"
        self.env=patch.dict(os.environ,{"JAYBEE_FREE_CONFIRMED":"yes","JAYBEE_PREVIEW_GROQ_KEY":"test-only"}); self.env.start()
    def tearDown(self):self.env.stop();self.tmp.cleanup()
    def test_default_offline(self):
        with patch.dict(os.environ,{"JAYBEE_FREE_CONFIRMED":"no"}):
            self.assertEqual(chat("studio","Hello",self.db)["mode"],"offline")
    def test_invalid_and_pii(self):
        for bot,q in [("studio","test@example.com"),("mina","99112233"),("studio","gsk_abcdefghijk")]:
            self.assertEqual(chat(bot,q,self.db)["mode"],"privacy")
        self.assertEqual(chat("other","hi",self.db)["mode"],"invalid")
    def test_mina_mutable(self):self.assertEqual(chat("mina","Одоогийн үнэ",self.db)["mode"],"offline")
    def test_provider_fixed(self):
        def provider(p):
            self.assertEqual(p["model"],"openai/gpt-oss-120b");self.assertEqual(p["max_completion_tokens"],240);self.assertNotIn("tools",p);return "Сайн байна"
        self.assertEqual(chat("studio","Сайн уу",self.db,provider,lambda:100)["mode"],"groq")
        self.assertEqual(chat("mina","Байршил",self.db,provider,lambda:101)["mode"],"quota")
    def test_daily_rolling(self):
        for i in range(5):self.assertTrue(reserve(self.db,100+i*61,2000))
        self.assertFalse(reserve(self.db,500,2000));self.assertTrue(reserve(self.db,86501,2000))
    def test_concurrency(self):
        with ThreadPoolExecutor(max_workers=5) as pool:
            self.assertEqual(sum(pool.map(lambda _: reserve(self.db,100,1000),range(5))),1)
    def test_tpm(self):self.assertFalse(reserve(self.db,100,4001))
    def test_429(self):
        def fail(p):raise urllib.error.HTTPError("https://api.groq.com",429,"quota",{},None)
        self.assertEqual(chat("studio","hello",self.db,fail,lambda:100)["mode"],"quota")
        self.assertEqual(chat("studio","hello",self.db,lambda p:"x",lambda:101)["mode"],"quota")
    def test_mina_price_output(self):
        self.assertEqual(chat("mina","Байршил",self.db,lambda p:"Үнэ 10,000₮",lambda:100)["mode"],"offline")
if __name__=="__main__":unittest.main()
