import os
import re
import glob
import urllib.request

files = sorted(glob.glob('*.html'))
broken = []

for f in files:
    text = open(f, encoding='utf-8').read()
    links = re.findall(r'(?:href|src)="([^"]+)"', text)
    for link in links:
        if not link or link.startswith(('http://','https://','mailto:','tel:','#','javascript:')):
            continue
        target = os.path.normpath(os.path.join(os.path.dirname(f), link))
        if not os.path.exists(target):
            broken.append((f, link, 'missing-file'))
            continue
        if link.endswith('.html'):
            try:
                with urllib.request.urlopen('http://127.0.0.1:8000/' + link) as r:
                    if r.status != 200:
                        broken.append((f, link, str(r.status)))
            except Exception as e:
                broken.append((f, link, str(e)))

print(f'checked {len(files)} HTML files')
print(f'broken {len(broken)}')
for item in broken:
    print(item[0], '->', item[1], '|', item[2])
