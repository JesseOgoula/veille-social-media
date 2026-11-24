import re
import json

with open('d:/Project/IbogaLab/COMMUNICATION/veille-social-media/scripts/addSession20261124.js', 'r', encoding='utf-8') as f:
    text = f.read()

text = re.sub(r'/\*.*?\*/', '', text, flags=re.DOTALL)
text = re.sub(r'^\s*//.*$', '', text, flags=re.MULTILINE)

sess_match = re.search(r'export const sessionData = ({.*?});', text, re.DOTALL)
ideas_match = re.search(r'export const allIdeas = (\[.*?\]);\n\nexport async function', text, re.DOTALL)

sess_raw = sess_match.group(1)
ideas_raw = ideas_match.group(1)

def to_py(js_str):
    # Quote identifier before colon: (?<=[{,\n\r])\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*:
    return re.sub(r'(?<=[{,\n\r])\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*:', r"'\1':", js_str)

scope = {
    'sessionId': 'sess_20261124_080000',
    'sessionDate': '2026-11-24',
    'generatedAt': '2026-11-24T08:00:00+01:00',
    'weekLabel': 'Semaine du 24 Novembre 2026',
    'null': None,
    'true': True,
    'false': False
}

sessionData = eval(to_py(sess_raw), scope)
allIdeas = eval(to_py(ideas_raw), scope)

print("Parsed successfully:", sessionData['id'])
print("Ideas count:", len(allIdeas))

def escape_sql(val):
    if val is None:
        return 'NULL'
    return "'" + str(val).replace("'", "''") + "'"

def escape_json(val):
    if val is None:
        return 'NULL'
    s = json.dumps(val, ensure_ascii=False)
    return "'" + s.replace("'", "''") + "'::jsonb"

sql_queries = []

sess_sql = f"""INSERT INTO public.sessions (id, date, generated_at, week_label, newsjacking)
VALUES (
  {escape_sql(sessionData['id'])},
  {escape_sql(sessionData['date'])},
  {escape_sql(sessionData['generated_at'])},
  {escape_sql(sessionData['week_label'])},
  {escape_json(sessionData['newsjacking'])}
)
ON CONFLICT (id) DO UPDATE SET
  date = EXCLUDED.date,
  generated_at = EXCLUDED.generated_at,
  week_label = EXCLUDED.week_label,
  newsjacking = EXCLUDED.newsjacking;"""

sql_queries.append(sess_sql)

for idea in allIdeas:
    idea_sql = f"""INSERT INTO public.ideas (id, session_id, type, title, account, pillar, pillar_label, funnel, score, bridge, angles, sources, drafted_post)
VALUES (
  {escape_sql(idea['id'])},
  {escape_sql(idea['session_id'])},
  {escape_sql(idea['type'])},
  {escape_sql(idea['title'])},
  {escape_sql(idea['account'])},
  {escape_sql(idea['pillar'])},
  {escape_sql(idea['pillar_label'])},
  {escape_sql(idea['funnel'])},
  {idea['score']},
  {escape_sql(idea['bridge'])},
  {escape_json(idea['angles'])},
  {escape_json(idea['sources'])},
  NULL
)
ON CONFLICT (id) DO UPDATE SET
  session_id = EXCLUDED.session_id,
  type = EXCLUDED.type,
  title = EXCLUDED.title,
  account = EXCLUDED.account,
  pillar = EXCLUDED.pillar,
  pillar_label = EXCLUDED.pillar_label,
  funnel = EXCLUDED.funnel,
  score = EXCLUDED.score,
  bridge = EXCLUDED.bridge,
  angles = EXCLUDED.angles,
  sources = EXCLUDED.sources;"""
    sql_queries.append(idea_sql)

with open('d:/Project/IbogaLab/COMMUNICATION/veille-social-media/scripts/insert20261124.sql', 'w', encoding='utf-8') as f:
    f.write('\n\n'.join(sql_queries))

print("insert20261124.sql created with", len(sql_queries), "statements!")
