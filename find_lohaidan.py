import json
import sys

path = r'C:\Users\wassim ayari\.gemini\antigravity\brain\9a612e52-02a9-470e-be5c-3be9eeb2566c\.system_generated\steps\706\content.md'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()
    json_start = content.find('{')
    if json_start != -1:
        data = json.loads(content[json_start:])
        for r in data['reciters']:
            if 'Maher' in r['name'] or 'Minshawi' in r['name'] or 'Lohaidan' in r['name']:
                print(f"ID: {r['id']}, Name: {r['name']}")
                for m in r['moshaf']:
                    print(f"  Moshaf: {m['name']}, Server: {m['server']}")
