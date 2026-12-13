"""Validate the generated catalog, deep links, skill ZIPs and developer packages offline."""
import json, io, base64, re
from pathlib import Path
from zipfile import ZipFile
from PIL import Image

root = Path(__file__).resolve().parent
page = (root/'index.html').read_text()
data = json.loads(page.split('const catalog=',1)[1].split(';\nconst $=',1)[0])
ids = {row['id'] for row in data}
assert len(data)==len(ids)
assert 'ARTWORK_URI' not in page and '/*CATALOG*/' not in page
with ZipFile(root/'offline.zip') as z:
    assert z.read('start_studio.py')==(root/'start_studio.py').read_bytes()
    assert z.testzip() is None and z.read('index.html')==page.encode()
def validate_bundle(field,file):
    entries = [row[field] for row in data if field in row]
    with ZipFile(root/file) as z:
        assert len(z.namelist())==len(entries)+1
        for item in entries:
            name=item['name']
            binary=base64.b64decode(item['b64'],validate=True)
            assert z.read(name+'.zip')==binary
            with ZipFile(io.BytesIO(binary)) as inner:
                assert inner.testzip() is None
                assert all(s.startswith(name+'/') and '..' not in s for s in inner.namelist())
                if field=='pack':
                    assert inner.namelist()==[name+'/SKILL.md']
                    assert inner.read(name+'/SKILL.md').decode()==item['body']
                    assert item['body'].startswith('---\nname: "'+name+'"')
                    continue
                cfg=json.loads(inner.read(name+'/.codebuddy-plugin/plugin.json'))
                assert cfg['agentName']==cfg['name']==name==cfg['plugin']
                assert len(cfg['tags'])==len(cfg['quickPrompts'])==3
                assert cfg['quickPrompts'][0]==cfg['defaultInitPrompt']
                assert 40<=len(cfg['displayDescription']['zh'])<=50
                assert cfg['agents']==['./agents/'+name+'.md']
                assert len(inner.namelist())==4
                assert ('name: "'+name+'"') in inner.read(name+'/agents/'+name+'.md').decode()
                avatar=inner.read(name+'/'+cfg['avatar'])
                assert len(avatar)<500000 and Image.open(io.BytesIO(avatar)).size==(512,512)
    print(file,len(entries),'validated')
validate_bundle('pack','workbuddy-skills.zip')
validate_bundle('expert','expert-sources.zip')
pieces=json.loads((root/'gallery.json').read_text())
assert json.loads(page.split('const pieces=',1)[1].split(';\n',1)[0])==pieces
assert "if(id==='notes')" in page and (root/'notes.js').read_text() in page
gallery_links={'gallery'}|{'piece/'+p['id'] for p in pieces}
for page_name in ['README.md','TASKS.md','IMPORT.md','CHANGELOG.md','STUDIO.md','FIELD-TEST.md']:
    for target in re.findall(r'\]\(([^)]+)\)',(root/page_name).read_text()):
        if target.startswith('https://isbenny.github.io/awesome-workbuddy/#'):
            assert target.split('#')[-1] in ids | gallery_links | set('notes agents import try builder boards tools study life create office business dev'.split()),target
        if target.startswith('https://'):continue
        name,_,anchor=target.partition('#')
        file=root/(name or page_name)
        assert file.is_file(),file
        if anchor:assert 'id="'+anchor+'"' in file.read_text() or anchor=='今天要办什么',target
print(len(ids),'unique resources, offline version and documentation links validated')

import xml.etree.ElementTree as ET
urls=[e.text for e in ET.parse(root/'sitemap.xml').findall('.//{*}loc')]
assert len(set(urls))==len(pieces)+2
for url in urls:
    assert url.startswith('https://isbenny.github.io/awesome-workbuddy/')
    dest=root/url.removeprefix('https://isbenny.github.io/awesome-workbuddy/')/'index.html'
    assert f'rel="canonical" href="{url}"' in dest.read_text()
print(len(urls),'canonical pages verified')
