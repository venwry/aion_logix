"""Schema check of pending proposals without the ajv package.

Applies every pending proposal in data_storytelling/change.json (entries with
elements) to the foundation in file order, in memory, and validates all
foundation datasets against schemas/ with Python's jsonschema (Draft 2020-12)
after each one. Also checks that every transaction balances. Writes nothing.

Usage: python3 tools/review/check-proposals.py [repository root]
Needs: pip packages jsonschema and referencing.
"""
import json, os, sys
from jsonschema import Draft202012Validator
from referencing import Registry, Resource

R = sys.argv[1] if len(sys.argv) > 1 else '.'
reg = Registry(); schemas = {}
for f in os.listdir(R + '/schemas'):
    if f.endswith('.json'):
        s = json.load(open(R + '/schemas/' + f)); schemas[f] = s
        reg = reg.with_resource(s.get('$id', f), Resource.from_contents(s)).with_resource(f, Resource.from_contents(s))
man = json.load(open(R + '/data_storytelling/manifest.json'))['manifest'][0]
files = {n: man['foundation_files'].get(n, n + '.json') for n in man['foundation_datasets']}
data = {n: json.load(open(R + '/data_foundation/' + fn, encoding='utf-8')) for n, fn in files.items()}
pending = [c for c in json.load(open(R + '/data_storytelling/change.json', encoding='utf-8'))['change'] if c['elements']]

def check(label):
    errs = 0
    for n in data:
        for e in Draft202012Validator(schemas[n + '.schema.json'], registry=reg).iter_errors(data[n]):
            errs += 1
            if errs < 6: print('  ', label, n, list(e.absolute_path)[:4], e.message[:160])
    print(label, 'schema errors', errs)
    return errs

total = check('baseline')
for p in pending:
    for e in p['elements']:
        rows = data[e['record_type']][e['record_type']]
        i = [k for k, r in enumerate(rows) if r['id'] == e['record_id']]
        if e['before'] is None:
            assert not i, 'already exists: ' + e['record_id']; rows.append(e['after'])
        else:
            assert i and rows[i[0]] == e['before'], 'before does not match the foundation: ' + e['record_id']
            if e['after'] is None: rows.pop(i[0])
            else: rows[i[0]] = e['after']
    total += check(p['id'])
for t in data['financial_transaction']['financial_transaction']:
    d = sum(x['usd_cents'] for x in t.get('debit', [])); c = sum(x['usd_cents'] for x in t.get('credit', []))
    assert d == c, 'unbalanced transaction ' + t['id']

# Discussion entries: shape, and every named record must exist in the foundation today.
dsch = json.load(open(R + '/schemas/storytelling/discussion.schema.json'))
dsch.pop('$id', None)
today = {n: json.load(open(R + '/data_foundation/' + fn, encoding='utf-8')) for n, fn in files.items()}
known = {r['id'] for n in today for r in today[n][n]}
derr = 0
for c in json.load(open(R + '/data_storytelling/change.json', encoding='utf-8'))['change']:
    if c.get('category') != 'discussion': continue
    for e in Draft202012Validator(dsch).iter_errors(c):
        derr += 1; print('  ', c['id'], list(e.absolute_path)[:3], e.message[:140])
    if c.get('launch_event_id') and c['launch_event_id'] not in known: derr += 1; print('  ', c['id'], 'names a launch event that does not exist:', c['launch_event_id'])
    for rid in list(c.get('affected_record_ids', [])) + [f['record_id'] for f in c.get('findings', []) if isinstance(f, dict) and 'record_id' in f]:
        if rid not in known: derr += 1; print('  ', c['id'], 'names a record that does not exist:', rid)
from collections import Counter
per_year = Counter(c['year'] for c in json.load(open(R + '/data_storytelling/change.json', encoding='utf-8'))['change'] if c.get('category') == 'discussion' and c.get('year'))
for y, n in sorted(per_year.items()):
    if n > 15: derr += 1; print('   year', y, 'has', n, 'discussions; the maximum is 15')
print('discussion errors', derr)
sys.exit(1 if total or derr else 0)
