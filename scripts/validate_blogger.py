import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

B = '{http://www.google.com/2005/gml/b}'
X = '{http://www.w3.org/1999/xhtml}'


def validate(path, require_blog=True):
    errors = []
    warnings = []
    try:
        root = ET.parse(path).getroot()
    except (ET.ParseError, OSError) as exc:
        return {'errors': [f'XML: {exc}'], 'warnings': []}
    sections = list(root.iter(B + 'section'))
    widgets = list(root.iter(B + 'widget'))
    skins = list(root.iter(B + 'skin'))
    if not sections:
        errors.append('No b:section found')
    if not skins:
        errors.append('No b:skin found')
    if require_blog and not any(w.get('type') == 'Blog' for w in widgets):
        errors.append('No Blog widget found')
    for kind, elements in (('section', sections), ('widget', widgets)):
        seen = set()
        for node in elements:
            value = node.get('id')
            if not value or not re.fullmatch(r'[A-Za-z0-9]+', value):
                errors.append(f'Invalid {kind} ID: {value!r}')
            elif value in seen:
                errors.append(f'Duplicate {kind} ID: {value}')
            seen.add(value)
    for section in sections:
        for child in section:
            if child.tag != B + 'widget':
                errors.append(f'Section {section.get("id")} has non-widget child: {child.tag}')
    for widget in widgets:
        if not widget.get('type'):
            errors.append(f'Widget {widget.get("id")} missing type')
        defined = {inc.get('id') for inc in widget.findall(B + 'includable')}
        if defined and 'main' not in defined:
            errors.append(f'Widget {widget.get("id")} lacks main includable')
        for include in widget.iter(B + 'include'):
            name = include.get('name')
            if name not in defined and name not in {'quickedit', 'defaultmarkups'}:
                warnings.append(f'Include {name} in {widget.get("id")} not defined locally; might be inherited')
    for value in root.iter():
        if value.tag in (B + 'skin', B + 'template-skin') and not (value.text or '').strip():
            warnings.append('Empty skin declaration')
    return {'errors': errors, 'warnings': warnings, 'sections': len(sections), 'widgets': len(widgets)}


def main():
    parser = argparse.ArgumentParser(description='Validate Blogger template XML structural invariants')
    parser.add_argument('file', type=Path)
    parser.add_argument('--json', action='store_true')
    parser.add_argument('--fragment', action='store_true')
    args = parser.parse_args()
    result = validate(args.file, require_blog=not args.fragment)
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        for error in result['errors']:
            print('ERROR:', error)
        for warning in result['warnings']:
            print('WARN:', warning)
        print('PASS: XML and local structure' if not result['errors'] else 'FAIL: XML/structure')
    return bool(result['errors'])


if __name__ == '__main__':
    sys.exit(main())