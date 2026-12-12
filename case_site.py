"""Build crawlable case pages. Keep business calculations in the shared studio runtime."""
from html import escape as esc
from pathlib import Path
import json
import re

BASE='https://isbenny.github.io/awesome-workbuddy/'
TITLES={'progress':'完成率','shop':'净成交','daily':'完成率','cash':'净流入','deal':'结案成交率','stock':'缺口',
        'content':'待发布','service':'超时','jobs':'面试覆盖率','due':'未收','ads':'待排查','learn':'完成率'}

def embedded(value):
    return json.dumps(value,ensure_ascii=False).replace('<',r'\u003c')

def document(path,title,description,body,scripts=''):
    url=BASE+path
    return f'''<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} · Awesome WorkBuddy</title>
<meta name="description" content="{esc(description)}"><link rel="canonical" href="{url}">
<meta property="og:title" content="{esc(title)}"><meta property="og:type" content="article">
<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}skyline.png">
<meta property="og:description" content="{esc(description)}">
<link rel="stylesheet" href="{'../' if path!='cases/' else ''}style.css"></head>
<body><header><a href="{BASE}"><b>W</b> Awesome WorkBuddy</a><a href="{BASE}#gallery">作品广场</a><a href="{BASE}cases/">全部案例</a></header>
<main>{body}</main>
<footer>由 <a href="https://github.com/isbenny">Benny</a> 维护 · 非官方社区项目　<a href="https://github.com/isbenny/awesome-workbuddy/blob/main/CONTRIBUTING.md">贡献案例</a></footer>
{scripts}</body></html>'''

def build(root, gallery, fixtures, boards):
    out=root/'cases'
    out.mkdir(exist_ok=True)
    studio=(root/'studio.js').read_text().split('function control(')[0]
    (out/'runtime.js').write_text(studio+(root/'checks.js').read_text().split('function proofControls(')[0]+(root/'case-demo.js').read_text())
    links=['','cases/']
    cards=[]
    for slug,case in fixtures.items():
        assert re.fullmatch('[a-z0-9-]+',slug)
        piece=next(p for p in gallery if p['id']==slug)
        formula=piece['code'].split('/')[1]
        board=next(b for b in boards if b['formula']==formula)
        b=dict(board,rows=piece['rows'])
        path='cases/'+slug+'/'
        links.append(path)
        question,why,r,i,v,action,metric,before,after=case
        title=esc(piece['name']); key=TITLES[formula]
        cards.append(f'<a href="{slug}/"><small>{esc(piece["group"])}　/　{key}</small><h2>{esc(question)}</h2><strong>{esc(before)} → {esc(after)}</strong><span>{title} ↗</span></a>')
        row=b['rows'][r]
        sample=''.join(f'<td data-label="{esc(b["fields"][col])}" id="c{col}">{esc(str(b["states"][x] if col==3 else x))}</td>' for col,x in enumerate(row) if col!=2)
        heads=''.join('<th>'+esc(b['fields'][k])+'</th>' for k in (0,1,3,4,5))
        body=f'''<section class="hero"><small>{title}　/　虚构样表</small><h1>{esc(question)}</h1><p>{esc(why)}</p></section>
<section class="guide"><h2>试着改一条记录</h2><p>{esc(action)}。{key}应从 <b>{esc(before)}</b> 变为 <b>{esc(after)}</b>。</p>
<div class="scroll"><table><thead><tr>{heads}</tr></thead><tbody><tr>{sample}</tr></tbody></table></div>
<form hidden id="demo"><div id="controls"></div><output aria-live="polite" id="out"></output></form>
<noscript>启用 JavaScript 后可以调整数据和查看试算结果。</noscript></section>
<section class="guide"><h2>在 WorkBuddy 中复现</h2>
<ol><li>打开搭建师，核对预览中的指标和提醒规则，点「去 WorkBuddy 生成」并在客户端确认。</li>
<li>回到搭建师，展开「生成后怎么验收」，复制虚构样表，用它替换生成页面里的演示记录。</li>
<li>按上面的步骤修改一条记录，核对{key}。刷新页面后再检查一次。</li></ol>
<div class="actions"><a class="btn" href="{BASE}#piece/{slug}">打开{title} ↗</a><a href="{BASE}cases/">看其他案例</a></div>
</section>'''
        scripts=f'''<script>const catalog=[{{board:{embedded(b)}}}],piece={embedded(piece)},fixtures={embedded({slug:case})};</script>
<script src="../runtime.js"></script>'''
        sub=out/slug
        sub.mkdir(exist_ok=True)
        (sub/'index.html').write_text(document(path,piece['name']+'实操教程',question+why,body,scripts))
    body=f'''<section class="hero"><small>WORKBUDDY　/　实操案例</small><h1>改一条记录，看懂一项指标</h1>
<p>用 {len(cards)} 份虚构样表练习做工作台。每个案例都可以改数、试算，再到 WorkBuddy 里复现。</p></section>
<section class="cards">{''.join(cards)}</section>'''
    (out/'index.html').write_text(document('cases/','WorkBuddy 工作台实操案例与样表','跟着样表搭建库存、电商、项目管理、求职和内容运营工作台，在线试算并核对结果。',body))
    (root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+BASE+x+'</loc></url>\n' for x in links)+'</urlset>\n')
