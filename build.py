"""Regenerate the GitHub index, offline directory and WorkBuddy skill bundles."""
from pathlib import Path
import json, zipfile, base64, io, re

from collections import Counter
from artwork import landscape, png, uri
import experts, case_site
root=Path(__file__).resolve().parent
data=json.loads((root/'catalog.json').read_text())
repo='https://github.com/isbenny/awesome-workbuddy'
base=repo+'/raw/refs/heads/main/'
kinds=['工作台','小工具','解决方案','智能体','Skill','连接器','应用','入门']
types=['boards','tools','solutions','agents','skills','connectors','apps','guide']
for board in json.loads((root/'boards.json').read_text()):
    assert len(board['fields'])==6 and all(len(row)==6 for row in board['rows'])
    data.append(dict(kind='工作台',key=board['key'],name=board['name'],sector=board['sector'],
        mode='预览与生成',desc=board['desc'],board=board,link='',
        prompt='生成可离线运行的'+board['name']+'，包含'+ '、'.join(board['fields'])+'。'+board['rule'],
        sample=' '.join(board['rows'][0][:2])+'，'+board['fields'][4]+'和'+board['fields'][5]+'分别为'+'、'.join(board['rows'][0][4:])+'。',
        check='修改记录后，指标、图表和提醒应同步更新。'))
counts=Counter(a['kind'] for a in data)
assert set(counts)==set(kinds) and len({a['name'] for a in data})==len(data)
def save(name,s):
    (root/name).write_text(s,encoding='utf-8')
groups={
 '学习求职':'学习 英语 教育 求职 科研 知识管理 培训 亲子'.split(),
 '生活兴趣':'运动 旅行 生活 文旅 宠物 音乐 摄影 公益 个人效率'.split(),
 '内容创作':'视频 写作 设计 运营 直播 播客 音乐 摄影'.split(),
 '职场办公':'人事 办公 法务 财务 销售 售后 硬件售后 个人效率 知识管理'.split(),
 '行业经营':'物流 电商 房产 农业 餐饮 制造 外贸 仓储 工程 采购 自由职业 民宿 汽修 零售 硬件售后'.split(),
 '开发入门':'独立开发 研发 使用入门'.split()
}
def make_skill(a):
    slug=a.get('slug','wb-'+a['id'])
    assert re.fullmatch('[a-z0-9-]+',slug)
    label='搭建'+a['name']+'工作台' if 'calc' in a else a['name']
    labels=['Supplier comparison','Material check','Shipping check','Returns review','Onboarding','Quiz analysis','Project report','Content review','Sales questions','Stock lookup','Acceptance tests','Policy lookup']
    en=dict(zip([f'r{i:02}' for i in range(7,19)],labels)).get(a['id'],a['id'].replace('-',' ').title())
    fields=dict(name=slug,display_name=label,display_name_en=a.get('en',en),description=label+'。'+a['desc'],description_zh=a['desc'],description_en=a.get('ed',('Build a local tool for ' if 'calc' in a else 'Use for ')+en.lower()+' with user-provided inputs.'),version='1.0.0',author='isbenny')
    body='---\n'+''.join(k+': '+json.dumps(v,ensure_ascii=False)+'\n' for k,v in fields.items())+'---\n\n# '+label+'\n\n'+a['prompt']+'\n\n缺少原始材料时先询问。以下案例仅供自测，不能混进用户结果。\n\n## 自测\n\n'+a['sample']+'\n\n预期行为　'+a['check']+'\n'
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,'w') as z:
        z.writestr(zipfile.ZipInfo(slug+'/SKILL.md'),body.encode())
    a['pack']={'name':slug,'body':body,'b64':base64.b64encode(buf.getvalue()).decode()}
    if 'slug' in a:
        save(slug+'.md',body)
        (root/(slug+'.zip')).write_bytes(buf.getvalue())
        a['link']=base+slug+'.zip'
for i,a in enumerate(data,1):
    assert not a['link'] or a['link'].startswith('https://')
    assert a['prompt'] or a['link']
    a['id']=a.get('key') or a.get('calc') or a.get('slug') or f'r{i:02}'
    if a['prompt'] and not a['link'] and not a.get('board'):
        assert a['check'] and a['sample']
        make_skill(a)
    a['tags']=[g for g,v in groups.items() if a['sector'] in v]
    assert a['tags'],a['sector']
assert len(set(a['id'] for a in data))==len(data)
packs=[a for a in data if a.get('pack')]
with zipfile.ZipFile(root/'workbuddy-skills.zip','w') as z:
    for a in packs:
        z.writestr(zipfile.ZipInfo(a['pack']['name']+'.zip'),base64.b64decode(a['pack']['b64']),compress_type=zipfile.ZIP_DEFLATED)
    z.writestr(zipfile.ZipInfo('LICENSE'),(root/'LICENSE').read_bytes())
roles=[a for a in packs if a['kind']=='智能体']
sources=dict(experts.create(a,i,repo) for i,a in enumerate(roles))
assert len(sources)==len(roles)
sources['LICENSE']=(root/'LICENSE').read_bytes()
(root/'expert-sources.zip').write_bytes(experts.packed(sources))
scene=landscape()
(root/'skyline.png').write_bytes(png(scene.crop((230,0,540,112)).resize((930,336),0)))
gallery=json.loads((root/'gallery.json').read_text())
assert len({piece['id'] for piece in gallery})==len(gallery)
fixtures=json.loads((root/'cases.json').read_text())
assert set(fixtures)=={piece['id'] for piece in gallery}
page=(root/'template.html').read_text().replace('/*CASES*/{}',json.dumps(fixtures,ensure_ascii=False).replace('<',r'\u003c')).replace('/*GALLERY*/[]',json.dumps(gallery,ensure_ascii=False).replace('<',r'\u003c'))
for file in ('pixels.js','studio.js','studio.css','gallery.js','gallery.css','designer.js','checks.js','notes.js','notes.css'):
    page=page.replace('/*'+file+'*/',(root/file).read_text())
save('index.html',page.replace('ARTWORK_URI',uri(png(scene))).replace('/*CATALOG*/[]',json.dumps(data,ensure_ascii=False,indent=1).replace('<',r'\u003c')))
case_site.build(root,gallery,fixtures,[a['board'] for a in data if a.get('board')])
with zipfile.ZipFile(root/'offline.zip','w') as z:
    for file in ['index.html','LICENSE','start_studio.py']:
        z.writestr(zipfile.ZipInfo(file),(root/file).read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
nav='　·　'.join(f'[{k} {counts[k]}](#{t})' for k,t in zip(kinds,types))
readme=f"""[![Awesome WorkBuddy · 打开在线体验](media/title.svg)](https://isbenny.github.io/awesome-workbuddy/)

# 把一句业务需求搭成能试算的工作台

**Awesome WorkBuddy** 是中文社区整理的工作台、智能体与 Skill 资源库。先在浏览器里改一条样例，看看指标和提醒是否正确，再把搭建指令带到 WorkBuddy 里用。

[**在线体验 ↗**](https://isbenny.github.io/awesome-workbuddy/)　·　[搭建工作台](https://isbenny.github.io/awesome-workbuddy/#builder)　·　[找智能体](https://isbenny.github.io/awesome-workbuddy/#agents)　·　[导入 Skill](https://isbenny.github.io/awesome-workbuddy/#import)

[![补货试算，合并库存差 38 件，分仓要补 45 件，硬盘到货后还需补 25 件](media/example.svg)](https://isbenny.github.io/awesome-workbuddy/cases/parts/)

**库存只差 38 件，为什么要补 45 件？**　在[配件多仓补货台](https://isbenny.github.io/awesome-workbuddy/cases/parts/)把中心仓硬盘可用数从 12 改成 32，逐项缺口会降到 25 件。无需登录，使用虚构数据。生成指令需在客户端确认发送。

## 按任务找资源

{nav}

{len(data)} 个条目中有 {sum(bool(a["prompt"]) for a in data)} 个体验任务、{len(packs)} 份可导入 Skill（含 {len(roles)} 个角色）和 {sum(bool(a.get("calc")) for a in data)} 个离线工具，覆盖 {len(set(a['sector'] for a in data))} 个领域。各项有重叠。本项目由社区维护，非腾讯官方出品。

[试用任务](https://isbenny.github.io/awesome-workbuddy/#try) · [离线版 ZIP]({base}offline.zip) · [全部技能 ZIP]({base}workbuddy-skills.zip) · [专家开发模板]({base}expert-sources.zip) · [导入说明](IMPORT.md) · [更新记录](CHANGELOG.md)

## 一分钟试一个案例

[**12 个交互案例 →**](https://isbenny.github.io/awesome-workbuddy/cases/)　·　[Qwen 误判与修复实测](FIELD-TEST.md)　·　[工作台投稿]({repo}/issues/new?template=workbench.yml)

| 你要判断什么 | 试一次 | 核对结果 |
| --- | --- | --- |
| [为什么库存只差 38 件却要补 45 件？](https://isbenny.github.io/awesome-workbuddy/cases/parts/) | 硬盘到货 20 件 | 总缺口 45 → 25 |
| [全店退款率低于 8%，还有哪些款要复盘？](https://isbenny.github.io/awesome-workbuddy/cases/returns/) | 核对针织外套的退款 | 净成交 ¥87,270 → ¥88,310 |
| [收到面试邀请的岗位占多少？](https://isbenny.github.io/awesome-workbuddy/cases/interviews/) | 补录一次面试 | 面试覆盖率 66.7% → 83.3% |

案例使用虚构记录。搭建师的「生成后怎么验收」可以复制样表和验收指令，也可以下载 Markdown 搭建说明。

<details>
<summary><b>搭建进阶</b>　从资料中提取规则、选风格、改编已有作品</summary>

## 从资料提取工作台规则

[**试试资料转工作台 →**](https://isbenny.github.io/awesome-workbuddy/#notes)　·　[提取规则与限制](STUDIO.md#notes)　·　[源码](notes.js)

两份复盘分别建议退款率超过 8% 和 12% 时提醒，该用哪个？点「载入三份示例」，对照来源和段落，确认阈值后进入搭建师。还可以切换到广告投放，单独核对 ROAS。规则匹配在浏览器内完成，原文不会写入生成指令。

## 作品广场与 AI 搭建师

[**浏览 {len(gallery)} 件原创作品 →**](https://isbenny.github.io/awesome-workbuddy/#gallery)　·　[用 AI 搭建](https://isbenny.github.io/awesome-workbuddy/#builder)　·　[提交作品](CONTRIBUTING.md)

从 [服饰店退款观察站](https://isbenny.github.io/awesome-workbuddy/#piece/returns)、[多仓补货台](https://isbenny.github.io/awesome-workbuddy/#piece/parts) 或 [开发者求职手账](https://isbenny.github.io/awesome-workbuddy/#piece/interviews) 开始。每件作品配有虚构业务记录，可改编、收藏和分享。作品基于现有工作台模板，未计入资源总数。

默认使用离线相似需求推荐。打开「需求 · AI」可切换浏览器 Qwen（实验性，需 WebGPU 并下载模型），也可使用离线包连接本机 Ollama。先看建议，再决定是否应用到工作台。详见 [使用说明](STUDIO.md)。

## 工作台搭建师

[**说出需求，预览效果 →**](https://isbenny.github.io/awesome-workbuddy/#builder)　·　[浏览工作台](https://isbenny.github.io/awesome-workbuddy/#boards)　·　[设计依据和数据口径](STUDIO.md)

**选需求 → 挑风格 → 调模块**。体验 [Apple 轻透项目管理](https://isbenny.github.io/awesome-workbuddy/#board-project)、[像素日程](https://isbenny.github.io/awesome-workbuddy/#board-daily)、[Bento 电商](https://isbenny.github.io/awesome-workbuddy/#board-shop) 或 [深色库存](https://isbenny.github.io/awesome-workbuddy/#board-stock)，也可以选纸感手账与经典商务。支持保存草稿、分享配置和社区投稿。

试着输入「给电商团队看退款，退款率超过 8% 提醒」，再接着说「换成像素风，紧凑一些，先看异常」。站内用本地规则匹配，也可以让 WorkBuddy 对话追问，把方案码粘回来预览。用虚构数据试算，再点 **去 WorkBuddy 生成**。页面只预填生成指令，需在客户端确认发送。原先的 18 个计算器移到 [小工具](https://isbenny.github.io/awesome-workbuddy/#tools)，外部案例保留在解决方案与入门栏目。

</details>

<details>
<summary><b>任务与角色</b>　按岗位选智能体，用样例验收结果</summary>

## 先试一遍

桌面浏览器打开任务卡，点击 **在 WorkBuddy 中体验**，允许系统打开客户端，检查输入框后自行发送。想使用自己的材料，选 **换我的资料**，到客户端再提供脱敏内容。未跳转时可复制同一份指令。

| 原创任务 | 用什么试 | 如何检查 |
| --- | --- | --- |
| [用户访谈分析师](https://isbenny.github.io/awesome-workbuddy/#user-interview) | 两个人对导入体验的反馈 | 同一个人重复发言只计一次，保留相反证据 |
| [直播切片策划师](https://isbenny.github.io/awesome-workbuddy/#live-cuts) | 四段带时间码的原话 | 选出 29 秒，保留「仅窄款可折叠」 |
| [序列号流转核对员](https://isbenny.github.io/awesome-workbuddy/#serial-check) | 001A 出库两次，1A 送修一次 | 不丢前导零，单列异常出库 |
| [作品集演示教练](https://isbenny.github.io/awesome-workbuddy/#project-demo) | 对账程序和 3 组测试 | 说清上游依赖和个人贡献，演示控制在 90 秒 |
| [民宿保洁调度员](https://isbenny.github.io/awesome-workbuddy/#hotel-turn) | 两间房和一名保洁员 | 指出 10 分钟的空缺 |
| [亲子共读陪练](https://isbenny.github.io/awesome-workbuddy/#reading-buddy) | 一个雨伞小故事 | 第一轮只问一个能从原文找到线索的问题 |

在 [批量安装](https://isbenny.github.io/awesome-workbuddy/#import) 中可选择求职、短视频、硬件进销存、小店经营、Agent 开发、教师备课、跑团活动和接单交付 8 套组合。

## 这次想找谁？

| 场景 | 选择一个角色 | 试试这样问 |
| --- | --- | --- |
| 学习与求职 | [项目模拟面试官](https://isbenny.github.io/awesome-workbuddy/#mock-interview) | 项目按 SKU 对齐不同报价表，能针对这个方案问我一个问题吗？ |
| AI 开发 | [Agent 开发教练](https://isbenny.github.io/awesome-workbuddy/#agent-coach) | 查库存时收到空结果或查询超时，应该设计哪些测试？ |
| 内容创作 | [短视频编导](https://isbenny.github.io/awesome-workbuddy/#script-director) | 只有一段屏幕录制，怎样在 15 秒里演示批量导入？ |
| 周末生活 | [旅行规划师](https://isbenny.github.io/awesome-workbuddy/#trip-planner) | 当天往返，帮我安排两个景点，留出午餐和雨天备选。 |
| 经营分析 | [店铺复盘分析师](https://isbenny.github.io/awesome-workbuddy/#shop-review) | 访客增加了，订单却少了，怎么核对两个周期的差异？ |

角色可作为 Skill 导入。想在「我的专家」中使用，进入详情复制专家配置，按客户端引导创建。开发模板供自行修改和提交审核，不是技能上传包。详情见 [导入说明](IMPORT.md)。

## 从兴趣和岗位开始

[学习求职](https://isbenny.github.io/awesome-workbuddy/#study) · [生活兴趣](https://isbenny.github.io/awesome-workbuddy/#life) · [内容创作](https://isbenny.github.io/awesome-workbuddy/#create) · [职场办公](https://isbenny.github.io/awesome-workbuddy/#office) · [行业经营](https://isbenny.github.io/awesome-workbuddy/#business) · [开发入门](https://isbenny.github.io/awesome-workbuddy/#dev)

| 我想… | 立即体验 | 可导入的技能 |
| --- | --- | --- |
| 找工作、准备面试 | [简历与 JD 对照](https://isbenny.github.io/awesome-workbuddy/#resume-fit) | [模拟面试官](#mock-interview) |
| 备考、阅读、写论文 | [阅读排期](https://isbenny.github.io/awesome-workbuddy/#reading) · [正确率](#quiz) | [论文证据矩阵](#paper-map) · [英语陪练](#word-dialogue) |
| 跑步、出游、备餐 | [配速换算](https://isbenny.github.io/awesome-workbuddy/#pace) · [旅行预算](#trip) · [用量换算](#kitchen) | [跑步分段复盘](#run-splits) · [转场检查](#travel-window) |
| 拍视频、写小说 | [口播时长](https://isbenny.github.io/awesome-workbuddy/#clips) | [分镜表](#shot-list) · [小说校对](#story-ledger) |
| 管理门店或独立接单 | [备货缺口](#menu-gap) · [农事记录](#garden-log) | [外贸询盘](#export-terms) · [范围变更](#freelance-scope) |

**导入说明**　桌面 Chrome / Edge 允许时，可选择本机 WorkBuddy 的 skills 目录写入所选技能。只添加纯文本 SKILL.md，同名跳过。其他环境可下载单包，在 WorkBuddy 里上传。工作台导入的是搭建指令，现成工具可直接在网页运行。第三方项目、社区文章和需要账号的连接器单列，不自动安装。

</details>

<details>
<summary><b>搭好之后</b>　演练实施方案，或将结果做成图文</summary>

## 和客户验证 AI 方案

[自定义业务方案](https://isbenny.github.io/ai-poc-studio/)　·　[试试混合需求](https://isbenny.github.io/ai-poc-studio/?demo=diagnose)　·　[本机版与实测记录](https://github.com/isbenny/ai-poc-studio)

输入自己的业务，编排 WorkBuddy 专家、Skill、连接器、本地模型和人工复核。现场演练交接与退回，再把算力对照、人工与硬件投入整理成客户方案。

[视频剪辑](https://isbenny.github.io/ai-poc-studio/?demo=video)　·　[自媒体](https://isbenny.github.io/ai-poc-studio/?demo=media)　·　[电商补货](https://isbenny.github.io/ai-poc-studio/?demo=shop)　·　[自定义流程](https://isbenny.github.io/ai-poc-studio/?demo=flow)

## 把业务结果做成可分享的内容

[多仓补货试算](https://isbenny.github.io/awesome-workbuddy/cases/parts/) → [在 WorkBuddy 起草经营笔记](https://isbenny.github.io/awesome-workbuddy/#benny-content) → [打开 Benny Skills 排版](https://isbenny.github.io/benny-skills/)

用虚构案例核对 38 件和 45 件分别代表什么，再把稿子做成图文卡片、公众号文章和短视频字幕。站内包只包含写作指令，排版脚本在[独立仓库](https://github.com/isbenny/benny-skills)，稿件需自行粘贴。

</details>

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
3. 想按自己的需求改造，复制卡片里的指令与样例到 WorkBuddy。先核对样例结果，再换脱敏数据。需要对齐不同顺序的两张 Excel 表，可用 [DeskBits](https://github.com/isbenny/deskbits)。

> **怎么选**　「离线试用」是本库编写的独立网页工具。「复制指令」可用于新任务。「技能包」提供源码与 ZIP。「授权后用」依赖相应服务。「官方指南」和「社区案例」链接原文，原作者未必提供下载。智能体指令适合先在对话里验证，完整专家发布格式见官方指南。

"""
detail='# 任务卡 · 输入、指令与验收\n\n[返回目录](README.md)\n\n'
for kind,tag in zip(kinds,types):
    readme+=f'<a id="{tag}"></a>\n\n## {kind} · {counts[kind]}\n\n'
    if kind=='Skill':readme+='先看源码，再在 WorkBuddy 的技能管理中选择「添加技能 → 上传技能」，选择单个 ZIP。本库的技能包只含指令，无脚本。已检查压缩结构和字段，尚未在客户端导入验收。\n\n'
    if kind=='连接器':readme+='在连接器管理中按需开启所选服务。仅用测试资料，先确认账号实际权限。六个场景共用官方配置指南，样例可先在不接服务的情况下演练。\n\n'
    readme+=f'<details>\n<summary>展开 {counts[kind]} 个条目</summary>\n\n'
    readme+='| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |\n| --- | --- | --- | --- |\n'
    for a in sorted(data,key=lambda x:0 if x.get('pack') else 1):
        if a['kind']!=kind:continue
        idx=a['id']
        url=a['link']
        title=a['name']
        act=f'[**{title}**]('+('TASKS.md#'+idx if a['prompt'] else url)+')'
        if a.get('board'):act=f'[**{title} · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#{idx})'
        elif a.get('expert'):act+=f' · [体验角色](https://isbenny.github.io/awesome-workbuddy/#{idx})'
        elif a['prompt'] and 'calc' not in a:act+=f' · [体验](https://isbenny.github.io/awesome-workbuddy/#{idx})'
        if 'slug' in a:act+=f' · [ZIP]({url}) · [源码]({idx}.md)'
        elif 'calc' in a:act+=f' · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#{idx})'
        elif a['prompt'] and url:act+=f' · [配置]({url})'
        readme+=f"""| <a id="{idx}"></a>{act} | {a['sector']} | {a['mode']} | {a['desc']} |\n"""
        if a['prompt'] and not a.get('board'):
            link=f' · [打开体验](https://isbenny.github.io/awesome-workbuddy/#{idx})'+(f' · [配置或下载]({url})' if url else '')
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
    readme+='\n</details>\n\n[返回任务入口](#今天要办什么)\n\n'
readme+='''## 收录与维护

如果这里有你会再次使用的工具，欢迎点 **Star** 收藏。也可以[报告失效链接](https://github.com/isbenny/awesome-workbuddy/issues/new?title=失效链接%20)或提交自己用 WorkBuddy 搭建的行业工作台。附上公开链接、虚构输入、可验证输出、授权范围和作者信息即可。[投稿指南](CONTRIBUTING.md) · [原始目录数据](catalog.json) · [全部可复制任务卡](TASKS.md)

[完整源码 ZIP](https://github.com/isbenny/awesome-workbuddy/archive/refs/heads/main.zip) · [更多作品](https://github.com/isbenny) · A community dashboard builder and skill library for Tencent WorkBuddy.

本库原创代码与模板采用 [MIT](LICENSE)。WorkBuddy 名称及外部作品归各自权利人所有，链接不代表获得转载、分发或商用授权。外链仅核对公开页面信息，未逐一安装或验证第三方服务。请勿将客户数据、密钥或未公开资料放进公开 Issue 或在线演示。
'''
save('README.md',readme)
save('TASKS.md',detail)
