import importlib.util
import tempfile
import unittest
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('blogger_validator', BASE / 'scripts' / 'validate_blogger.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class BloggerValidatorTest(unittest.TestCase):
    def validate_string(self, source):
        with tempfile.NamedTemporaryFile(mode='w', suffix='.xml', encoding='utf-8') as f:
            f.write(source)
            f.flush()
            return module.validate(f.name)

    def test_starter(self):
        result = module.validate(BASE / 'templates' / 'starter.xml')
        self.assertEqual(result['errors'], [])
        self.assertGreater(result['sections'], 0)
        self.assertGreater(result['widgets'], 0)

    def test_parse_failure(self):
        result = self.validate_string('<html><bad></html>')
        self.assertTrue(result['errors'])

    def test_duplicate_ids(self):
        xml = """<html xmlns:b='http://www.google.com/2005/gml/b'>
        <b:skin>body{}</b:skin>
        <b:section id='main'><b:widget id='Blog1' type='Blog'/></b:section>
        <b:section id='main'><b:widget id='Blog1' type='Blog'/></b:section>
        </html>"""
        result = self.validate_string(xml)
        self.assertIn('Duplicate section ID: main', result['errors'])
        self.assertIn('Duplicate widget ID: Blog1', result['errors'])

    def test_section_child(self):
        xml = """<html xmlns:b='http://www.google.com/2005/gml/b'>
        <b:skin>body{}</b:skin>
        <b:section id='main'><div/><b:widget id='Blog1' type='Blog'/></b:section>
        </html>"""
        self.assertTrue(any('non-widget' in x for x in self.validate_string(xml)['errors']))

    def test_missing_main_includable(self):
        xml = """<html xmlns:b='http://www.google.com/2005/gml/b'>
        <b:skin>body{}</b:skin>
        <b:section id='main'><b:widget id='Blog1' type='Blog'>
          <b:includable id='postCard'/></b:widget></b:section>
        </html>"""
        self.assertTrue(any('lacks main' in x for x in self.validate_string(xml)['errors']))


if __name__ == '__main__':
    unittest.main()