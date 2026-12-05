import json, os, re, urllib.request, sys

ENV = {}
for line in open('/opt/data/.env'):
    m = re.match(r'^([A-Z0-9_]+)=(.*)$', line.strip())
    if m:
        ENV[m.group(1)] = m.group(2).strip().strip('"').strip("'")
TOK = ENV['MCP_SHIPHOLM_API_KEY']
URL = 'https://api.shipholm.com/mcp'

def rpc(payload, sid=None):
    h = {'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream',
         'Authorization': 'Bearer ' + TOK}
    if sid:
        h['Mcp-Session-Id'] = sid
    req = urllib.request.Request(URL, data=json.dumps(payload).encode(), headers=h, method='POST')
    with urllib.request.urlopen(req, timeout=180) as r:
        body = r.read().decode()
        return r.headers.get('Mcp-Session-Id'), body

sid, body = rpc({"jsonrpc": "2.0", "id": 1, "method": "initialize",
                 "params": {"protocolVersion": "2024-11-05", "capabilities": {},
                            "clientInfo": {"name": "hermes", "version": "1"}}})
print('session', bool(sid))
rpc({"jsonrpc": "2.0", "method": "notifications/initialized"}, sid)

texts = json.load(open('/tmp/varmefloden_lines.json'))
lines = [{"id": "v%02d" % (i + 1), "text": t} for i, t in enumerate(texts)]
sid2, body = rpc({"jsonrpc": "2.0", "id": 2, "method": "tools/call",
                  "params": {"name": "speak", "arguments": {"lines": lines, "voice": "omni", "speed": 0.95}}}, sid)
data = None
for chunk in body.splitlines():
    if chunk.startswith('data:'):
        chunk = chunk[5:].strip()
    if not chunk:
        continue
    try:
        j = json.loads(chunk)
    except Exception:
        continue
    if 'result' in j:
        data = j['result']
if data is None:
    print(body[:2000]); sys.exit(1)
payload = None
for c in data.get('content', []):
    if c.get('type') == 'text':
        try:
            payload = json.loads(c['text'])
        except Exception:
            print(c['text'][:1500])
if payload is None:
    print(json.dumps(data)[:2000]); sys.exit(1)

out = payload.get('files') or payload.get('lines') or payload
print('keys', list(payload)[:8], 'n', len(out) if isinstance(out, list) else out)
os.makedirs('/opt/data/projects/skolappar-next/varmefloden/public/ljud', exist_ok=True)
mapping = {}
for item in out:
    lid, url = item['id'], item['url']
    dest = '/opt/data/projects/skolappar-next/varmefloden/public/ljud/%s.mp3' % lid
    urllib.request.urlretrieve(url, dest)
    mapping[texts[int(lid[1:]) - 1]] = lid
    print(lid, os.path.getsize(dest))
json.dump(mapping, open('/tmp/varmefloden_map.json', 'w'), ensure_ascii=False)
print('mp3:', len(mapping))
