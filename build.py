"""Regenerate the GitHub index, offline directory and WorkBuddy skill bundles."""
from pathlib import Path
import json, zipfile, html, re
from urllib.parse import quote
from collections import Counter
root=Path(__file__).resolve().parent
data=json.loads((root/'catalog.json').read_text())
repo='https://github.com/isbenny/awesome-workbuddy'
base=repo+'/raw/refs/heads/main/'
kinds=['工作台','解决方案','智能体','Skill','连接器','应用']
types=['boards','solutions','agents','skills','connectors','apps']
counts=Counter(a['kind'] for a in data)
assert set(counts)==set(kinds) and len({a['name'] for a in data})==len(data)
def save(name,s):
    (root/name).write_text(s,encoding='utf-8')
def make_skill(a):
    slug=a['slug']
    assert re.fullmatch('[a-z0-9-]+',slug)
    fields=dict(name=slug,display_name=a['name'],display_name_en=a['en'],description=a['name']+'。'+a['desc'],description_zh=a['desc'],description_en=a['ed'],version='1.0.0',author='isbenny')
    body='---\n'+''.join(k+': '+json.dumps(v,ensure_ascii=False)+'\n' for k,v in fields.items())+'---\n\n# '+a['name']+'\n\n'+a['prompt']+'\n\n缺少原始材料时先询问。以下案例仅供自测，不能混进用户结果。\n\n## 自测\n\n'+a['sample']+'\n\n预期行为　'+a['check']+'\n'
    save(slug+'.md',body)
    with zipfile.ZipFile(root/(slug+'.zip'),'w') as z:
        z.writestr(zipfile.ZipInfo(slug+'/SKILL.md'),body.encode())
    a['link']=base+slug+'.zip'
for i,a in enumerate(data,1):
    assert not a['link'] or a['link'].startswith('https://')
    assert a['prompt'] or a['link']
    a['id']=a.get('calc',a.get('slug',f'r{i:02}'))
    if 'slug' in a:make_skill(a)
assert len(set(a['id'] for a in data))==len(data)
save('index.html',(root/'template.html').read_text().replace('/*CATALOG*/[]',json.dumps(data,ensure_ascii=False,indent=1).replace('<',r'\u003c')))
with zipfile.ZipFile(root/'offline.zip','w') as z:
    for file in ['index.html','LICENSE']:
        z.writestr(zipfile.ZipInfo(file),(root/file).read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
nav='　·　'.join(f'[{k} {counts[k]}](#{t})' for k,t in zip(kinds,types))
readme=f"""# Awesome WorkBuddy · 企业实用资源库

**核对报价、盘点到货、追踪商机，或给团队搭一套工作台。** 先挑任务，再选用现成工具、复制指令，或跟着原作者搭建。

[**在线搜索和试用 →**](https://isbenny.github.io/awesome-workbuddy/)　 / 　[离线版 ZIP ↓]({base}offline.zip)　 / 　[全部打包下载]({repo}/archive/refs/heads/main.zip)　 / 　[提交资源](CONTRIBUTING.md)　 / 　[报告失效链接]({repo}/issues/new?title=失效链接%20)

**{len(data)} 个条目**　{len(set(a['sector'] for a in data))} 个行业与岗位方向　·　2026-12-12　·　中文社区整理，非腾讯官方

{nav}

## 今天要办什么？

| 我想… | 先试这个 | 再往下做 |
| --- | --- | --- |
| 看供应商涨了多少 | [调价核对](#price) | [多家比价](#r07) · [报价查缺](#quote-gaps) |
| 清点货物和物料 | [到货缺口](#stock) | [生产齐套](#r08) · [发运异常](#r09) |
| 整理销售或售后 | [商机提醒](#sales) · [维修时限](#sla) | [售前澄清](#r15) · [工单交接](#ticket-handoff) |
| 核对经营数据 | [投放回看](#ads) · [应收复核](#bill) | [跨境对账](https://developer.cloud.tencent.com/article/2743270) |
| 组织团队工作 | [入职交接](#r11) · [项目周报](#r13) | [会议行动项](#meeting-actions) · [连接器](#connectors) |
| 教学和内容运营 | [错题归类](#r12) · [选题复盘](#r14) | [教师工作台](https://developer.cloud.tencent.com/article/2738637) |
| 做自己的应用 | [专家与专家团](#agents) | [技能](#skills) · [应用开发](#apps) |

### 第一次来，建议用这份样表

1. 打开在线版，或解压离线版并用浏览器打开 `index.html`，点击 **供应商调价核对**。无需登录、安装或上传文件。
2. 用自带数据试算。GPU01 从 399 降到 369，GPU02 涨了 15，GPU03 缺报价。可复制 Excel 三列替换样表，导出 JSON。
3. 想按企业需求改造，复制卡片里的指令与样例到 WorkBuddy。先核对样例结果，再换脱敏数据。需要对齐不同顺序的两张 Excel 表，可用 [DeskBits](https://github.com/isbenny/deskbits)。

> **怎么选**　「离线试用」是本库编写的独立网页工具。「复制指令」可用于新任务。「技能包」提供源码与 ZIP。「授权后用」依赖相应服务。「官方指南」和「社区案例」链接原文，原作者未必提供下载。智能体指令适合先在对话里验证，完整专家发布格式见官方指南。

"""
detail='# 任务卡 · 输入、指令与验收\n\n[返回目录](README.md)\n\n'
for kind,tag in zip(kinds,types):
    readme+=f'<a id="{tag}"></a>\n\n## {kind} · {counts[kind]}\n\n'
    if kind=='Skill':readme+='先看源码，再在 WorkBuddy 的技能管理中选择「添加技能 → 上传技能」，选择单个 ZIP。三个包只含指令，无脚本。已检查压缩结构和字段，尚未在客户端导入验收。\n\n'
    if kind=='连接器':readme+='在连接器管理中按需开启所选服务。仅用测试资料，先确认账号实际权限。六个场景共用官方配置指南，样例可先在不接服务的情况下演练。\n\n'
    readme+='| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |\n| --- | --- | --- | --- |\n'
    for a in data:
        if a['kind']!=kind:continue
        idx=a['id']
        url=a['link']
        title=a['name']
        act=f'[**{title}**]('+('TASKS.md#'+idx if a['prompt'] else url)+')'
        if 'slug' in a:act+=f' · [ZIP]({url}) · [源码]({idx}.md)'
        elif 'calc' in a:act+=f' · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#{idx})'
        elif a['prompt'] and url:act+=f' · [配置]({url})'
        readme+=f"""| <a id="{idx}"></a>{act} | {a['sector']} | {a['mode']} | {a['desc']} |\n"""
        if a['prompt']:
            link=f' · [配置或下载]({url})' if url else ''
            detail+=f"""
<a id="{idx}"></a>

## {title}

{kind} / {a['sector']} / {a['mode']}　[返回目录](README.md#{idx}){link}

{a['desc']}

```text
{a['prompt']}

以下是虚构样例，请仅用样例演练，不调用外部服务。
{a['sample']}
```

**检查结果**　{a['check']}

"""
    readme+='\n[返回任务入口](#今天要办什么)\n\n'
readme+='''## 收录与维护

欢迎提交自己用 WorkBuddy 搭建的行业工作台。附上公开链接、虚构输入、可验证输出、授权范围和作者信息即可。[投稿指南](CONTRIBUTING.md) · [原始目录数据](catalog.json) · [全部可复制任务卡](TASKS.md)

本库原创代码与模板采用 [MIT](LICENSE)。WorkBuddy 名称及外部作品归各自权利人所有，链接不代表获得转载、分发或商用授权。外链仅核对公开页面信息，未逐一安装或验证第三方服务。请勿将客户数据、密钥或未公开资料放进公开 Issue 或在线演示。
'''
save('README.md',readme)
save('TASKS.md',detail)
