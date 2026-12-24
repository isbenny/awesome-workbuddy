[![Awesome WorkBuddy · 打开在线体验](media/title.svg)](https://isbenny.github.io/awesome-workbuddy/)

# 把一句业务需求搭成能试算的工作台

**Awesome WorkBuddy** 是中文社区整理的工作台、智能体与 Skill 资源库。先在浏览器里改一条样例，看看指标和提醒是否正确，再把搭建指令带到 WorkBuddy 里用。

[**在线体验 ↗**](https://isbenny.github.io/awesome-workbuddy/)　·　[搭建工作台](https://isbenny.github.io/awesome-workbuddy/#builder)　·　[找智能体](https://isbenny.github.io/awesome-workbuddy/#agents)　·　[导入 Skill](https://isbenny.github.io/awesome-workbuddy/#import)

[![补货试算，合并库存差 38 件，分仓要补 45 件，硬盘到货后还需补 25 件](media/example.svg)](https://isbenny.github.io/awesome-workbuddy/cases/parts/)

**库存只差 38 件，为什么要补 45 件？**　在[配件多仓补货台](https://isbenny.github.io/awesome-workbuddy/cases/parts/)把中心仓硬盘可用数从 12 改成 32，逐项缺口会降到 25 件。无需登录，使用虚构数据。生成指令需在客户端确认发送。

## 按任务找资源

[工作台 12](#boards)　·　[小工具 18](#tools)　·　[解决方案 69](#solutions)　·　[智能体 68](#agents)　·　[Skill 49](#skills)　·　[连接器 12](#connectors)　·　[应用 15](#apps)　·　[入门 19](#guide)

262 个条目中有 138 个体验任务、120 份可导入 Skill（含 58 个角色）和 18 个离线工具，覆盖 47 个领域。各项有重叠。本项目由社区维护，非腾讯官方出品。

[试用任务](https://isbenny.github.io/awesome-workbuddy/#try) · [离线版 ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/offline.zip) · [全部技能 ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/workbuddy-skills.zip) · [专家开发模板](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/expert-sources.zip) · [导入说明](IMPORT.md) · [更新记录](CHANGELOG.md)

## 一分钟试一个案例

[**12 个交互案例 →**](https://isbenny.github.io/awesome-workbuddy/cases/)　·　[Qwen 误判与修复实测](FIELD-TEST.md)　·　[工作台投稿](https://github.com/isbenny/awesome-workbuddy/issues/new?template=workbench.yml)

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

[**浏览 12 件原创作品 →**](https://isbenny.github.io/awesome-workbuddy/#gallery)　·　[用 AI 搭建](https://isbenny.github.io/awesome-workbuddy/#builder)　·　[提交作品](CONTRIBUTING.md)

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

<a id="boards"></a>

## 工作台 · 12

<details>
<summary>展开 12 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="board-project"></a>[**项目管理工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-project) | 办公 | 预览与生成 | 按负责人看交付进度，定位延期和阻塞的里程碑。 |
| <a id="board-shop"></a>[**电商运营工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-shop) | 电商 | 预览与生成 | 按渠道核算净成交与退款率，找出高退款商品。 |
| <a id="board-daily"></a>[**个人日程工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-daily) | 个人效率 | 预览与生成 | 整理今天的任务、优先级和时间预算，标出超时事项。 |
| <a id="board-finance"></a>[**财务收支工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-finance) | 财务 | 预览与生成 | 区分已入账和待核流水，按项目查看净流入和待核金额。 |
| <a id="board-crm"></a>[**客户跟进工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-crm) | 销售 | 预览与生成 | 跟踪销售商机、预计金额和下次联系，优先处理逾期线索。 |
| <a id="board-stock"></a>[**库存补货工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-stock) | 仓储 | 预览与生成 | 分仓识别低库存，逐项计算补货缺口，避免跨仓抵消。 |
| <a id="board-content"></a>[**内容排期工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-content) | 运营 | 预览与生成 | 集中管理选题、脚本和发布时间，比较各平台互动率。 |
| <a id="board-service"></a>[**售后工单工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-service) | 售后 | 预览与生成 | 按渠道核对响应时限，圈出超时和待处理的维修单。 |
| <a id="board-jobs"></a>[**求职投递工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-jobs) | 求职 | 预览与生成 | 跟踪投递、面试轮次和回访日，按渠道复盘求职进度。 |
| <a id="board-receipts"></a>[**合同回款工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-receipts) | 财务 | 预览与生成 | 按合同到期日标出逾期未收款项，分别显示余额与超收。 |
| <a id="board-media"></a>[**广告投放工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-media) | 电商 | 预览与生成 | 核对渠道花费与归因成交额，按整体投入计算 ROAS。 |
| <a id="board-courses"></a>[**教学进度工作台 · 预览与生成**](https://isbenny.github.io/awesome-workbuddy/#board-courses) | 教育 | 预览与生成 | 分班查看课程完成度和剩余课时，定位已到期未结课班级。 |

</details>

[返回任务入口](#今天要办什么)

<a id="tools"></a>

## 小工具 · 18

<details>
<summary>展开 18 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="price"></a>[**供应商调价核对**](TASKS.md#price) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#price) | 采购 | 离线试用 | 逐行算出新旧单价差额，圈出涨价和缺价。 |
| <a id="stock"></a>[**到货缺口清单**](TASKS.md#stock) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#stock) | 仓储 | 离线试用 | 收货时对照应到与实到数量，分出短收、多收和一致。 |
| <a id="sales"></a>[**商机跟进提醒**](TASKS.md#sales) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#sales) | 销售 | 离线试用 | 按距上次联系的天数和约定间隔排出跟进名单。 |
| <a id="ads"></a>[**广告投放回看**](TASKS.md#ads) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#ads) | 电商 | 离线试用 | 计算成交金额与广告费之比，分开标记零投放与零成交。 |
| <a id="sla"></a>[**维修工单时限**](TASKS.md#sla) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#sla) | 售后 | 离线试用 | 按已耗工时与承诺时限，找出超时和即将超时的未结工单。 |
| <a id="bill"></a>[**应收差额复核**](TASKS.md#bill) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#bill) | 财务 | 离线试用 | 勾对已开账单和累计实收，标记未收齐、已结清和多收。 |
| <a id="pace"></a>[**跑步配速换算**](TASKS.md#pace) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#pace) | 运动 | 离线试用 | 输入距离（米）和用时（秒），算出每公里用时。 |
| <a id="reading"></a>[**阅读进度排期**](TASKS.md#reading) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#reading) | 学习 | 离线试用 | 按剩余页数和可用天数，计算每天至少读几页。 |
| <a id="trip"></a>[**旅行预算分项核对**](TASKS.md#trip) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#trip) | 旅行 | 离线试用 | 对照住宿、门票和交通预算，算出余额或超支。 |
| <a id="quiz"></a>[**练习正确率**](TASKS.md#quiz) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#quiz) | 学习 | 离线试用 | 按科目核对正确数和总题数，防止错把未作答算成零分。 |
| <a id="clips"></a>[**口播时长估算**](TASKS.md#clips) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#clips) | 视频 | 离线试用 | 根据字数和个人每分钟语速估计片段时长，不含停顿。 |
| <a id="kitchen"></a>[**多人备餐换算**](TASKS.md#kitchen) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#kitchen) | 生活 | 离线试用 | 输入每人所需克数和人数，按食材换算整批用量。 |
| <a id="stock-days"></a>[**库存可售天数**](TASKS.md#stock-days) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#stock-days) | 仓储 | 离线试用 | 按可用库存与日均销量估算还能卖几整天。 |
| <a id="room-nights"></a>[**民宿入住率**](TASKS.md#room-nights) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#room-nights) | 民宿 | 离线试用 | 用可售间夜和已售间夜计算入住率，检查是否超卖。 |
| <a id="parcel-boxes"></a>[**发货装箱估算**](TASKS.md#parcel-boxes) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#parcel-boxes) | 物流 | 离线试用 | 计算总箱数和尾箱件数，避免整除时多备一箱。 |
| <a id="print-sheets"></a>[**印刷拼版用纸量**](TASKS.md#print-sheets) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#print-sheets) | 设计 | 离线试用 | 按份数和每张拼数估算用纸与空位，不含损耗。 |
| <a id="battery-time"></a>[**拍摄存储时长**](TASKS.md#battery-time) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#battery-time) | 视频 | 离线试用 | 按可用容量和视频码率，估算可录制的完整分钟数。 |
| <a id="class-attend"></a>[**课程出勤核对**](TASKS.md#class-attend) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#class-attend) | 培训 | 离线试用 | 按应到和实到人数核算缺席人数与出勤率。 |

</details>

[返回任务入口](#今天要办什么)

<a id="solutions"></a>

## 解决方案 · 69

<details>
<summary>展开 69 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r07"></a>[**三家供应商比价**](TASKS.md#r07) · [体验](https://isbenny.github.io/awesome-workbuddy/#r07) | 采购 | 复制指令 | 先统一报价口径，再给出可比清单和追问。 |
| <a id="r08"></a>[**生产缺料与齐套**](TASKS.md#r08) · [体验](https://isbenny.github.io/awesome-workbuddy/#r08) | 制造 | 复制指令 | 按工单拆物料需求，标记瓶颈。 |
| <a id="r09"></a>[**发运异常排查**](TASKS.md#r09) · [体验](https://isbenny.github.io/awesome-workbuddy/#r09) | 物流 | 复制指令 | 把分批签收、拒收和缺记录分开。 |
| <a id="r10"></a>[**退货原因复盘**](TASKS.md#r10) · [体验](https://isbenny.github.io/awesome-workbuddy/#r10) | 电商 | 复制指令 | 从售后原话找出可改的商品问题。 |
| <a id="r11"></a>[**新员工入职交接**](TASKS.md#r11) · [体验](https://isbenny.github.io/awesome-workbuddy/#r11) | 人事 | 复制指令 | 按岗位生成首日任务和缺项清单。 |
| <a id="r12"></a>[**教研错题归类**](TASKS.md#r12) · [体验](https://isbenny.github.io/awesome-workbuddy/#r12) | 教育 | 复制指令 | 用匿名题目做专题复习。 |
| <a id="r13"></a>[**周报风险跟踪**](TASKS.md#r13) · [体验](https://isbenny.github.io/awesome-workbuddy/#r13) | 工程 | 复制指令 | 把散乱的项目进度变成待决策事项。 |
| <a id="r14"></a>[**内容选题复盘**](TASKS.md#r14) · [体验](https://isbenny.github.io/awesome-workbuddy/#r14) | 运营 | 复制指令 | 按曝光和收藏比较选题表现。 |
| <a id="cafe-shift"></a>[**咖啡店闭店交接**](TASKS.md#cafe-shift) · [体验](https://isbenny.github.io/awesome-workbuddy/#cafe-shift) | 餐饮 | 任务方案 | 从当班小票和耗材记录生成次日开店清单。 |
| <a id="class-wait"></a>[**课程候补与改期**](TASKS.md#class-wait) · [体验](https://isbenny.github.io/awesome-workbuddy/#class-wait) | 培训 | 任务方案 | 按退课和候补意愿重排班级名额，附上通知草稿。 |
| <a id="volunteer-return"></a>[**公益物资借还追踪**](TASKS.md#volunteer-return) · [体验](https://isbenny.github.io/awesome-workbuddy/#volunteer-return) | 公益 | 任务方案 | 还原多次借还，整理活动结束后的物资缺口与提醒。 |
| <a id="quote-scope"></a>[**接单报价拆解**](TASKS.md#quote-scope) · [体验](https://isbenny.github.io/awesome-workbuddy/#quote-scope) | 自由职业 | 任务方案 | 把需求、工时和变更项整理成可核对的报价草稿。 |
| <a id="creator-calendar"></a>[**一稿多平台排期**](TASKS.md#creator-calendar) · [体验](https://isbenny.github.io/awesome-workbuddy/#creator-calendar) | 运营 | 任务方案 | 把自有长文拆成不同平台的内容草稿并核对事实。 |
| <a id="rma-trace"></a>[**换货闭环核查**](TASKS.md#rma-trace) · [体验](https://isbenny.github.io/awesome-workbuddy/#rma-trace) | 硬件售后 | 任务方案 | 核对旧机退回与新机寄出记录，生成缺件和回访清单。 |
| <a id="r37"></a>[**文件识别与整理**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-One) | 办公 | 官方指南 | 适合把一批散落资料整理为可检索的结果。 |
| <a id="r38"></a>[**文档生成与编辑**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Two) | 办公 | 官方指南 | 从素材准备到报告草稿。 |
| <a id="r39"></a>[**表格数据可视化**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Three) | 财务 | 官方指南 | 给表格选合适的图表并检查统计口径。 |
| <a id="r40"></a>[**自媒体运营实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Four) | 运营 | 官方指南 | 拆解内容制作流程，发布前人工审核。 |
| <a id="r41"></a>[**每日简报**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Five) | 运营 | 官方指南 | 从主题、来源到定时简报，先用预览验证。 |
| <a id="r52"></a>[**店铺经营数据台**](https://developer.cloud.tencent.com/article/2738641) | 电商 | 社区案例 | 对照广告产出和利润口径，避免把成交当利润。 |
| <a id="r53"></a>[**财税人员工作台**](https://developer.cloud.tencent.com/article/2731651) | 财务 | 社区案例 | 项目跟进、节点提醒和复盘，原作者在文内提供体验链接。 |
| <a id="r54"></a>[**数学教师工作台**](https://developer.cloud.tencent.com/article/2738637) | 教育 | 社区案例 | 看成绩、作业和试卷分析如何在一个本地页面组织。 |
| <a id="r55"></a>[**招聘流程与金数据**](https://developer.cloud.tencent.com/article/2731002) | 人事 | 社区案例 | 参考招聘表单与工作台的衔接方式，先用虚构人员测试。 |
| <a id="r56"></a>[**个人工作管理系统**](https://developer.cloud.tencent.com/article/2729196) | 办公 | 社区案例 | 从个人任务开始，整理日常管理需求。 |
| <a id="r57"></a>[**个人目标打卡**](https://developer.cloud.tencent.com/article/2720607) | 办公 | 社区案例 | 参考模板选取、需求描述和移动端布局。 |
| <a id="r59"></a>[**销售周报**](https://developer.cloud.tencent.com/article/2752377) | 销售 | 社区案例 | 将零散订单记录整理为周报。 |
| <a id="r60"></a>[**跨境电商月度对账**](https://developer.cloud.tencent.com/article/2743270) | 电商 | 社区案例 | 按订单定位多渠道成本差异。 |
| <a id="r61"></a>[**摩托车制造协同**](https://developer.cloud.tencent.com/article/2770068) | 制造 | 社区案例 | 了解制造企业怎样拆分跨环节的工作。 |
| <a id="r62"></a>[**从需求到测试用例**](https://developer.cloud.tencent.com/article/2762778) | 研发 | 社区案例 | 对照不同测试角度设计验收集。 |
| <a id="r63"></a>[**工程监理与跨行业实践**](https://developer.cloud.tencent.com/article/2753878) | 工程 | 社区案例 | 从工程表单、素材归档到客户管理的六个案例。 |
| <a id="r64"></a>[**行业指南入选目录**](https://developer.cloud.tencent.com/article/2760156) | 办公 | 社区案例 | 腾讯云 TDP 公布的 60 篇入选作品名单，供进一步查找。 |
| <a id="r103"></a>[**项目资料与任务分组**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Project) | 办公 | 官方指南 | 让多人围绕同一个项目共用上下文。 |
| <a id="r106"></a>[**Git 并行开发**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task) | 研发 | 官方指南 | 在隔离工作目录里同时处理不同需求。 |
| <a id="r116"></a>[**从收藏到可查的知识库**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/02-Build-Knowledge-Base) | 知识管理 | 官方指南 | 设计资料分类与后续复用流程。 |
| <a id="r117"></a>[**一人公司的日常任务**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/03-OPC-One-Day) | 自由职业 | 官方指南 | 按工作节奏串联多类业务资料。 |
| <a id="r118"></a>[**建立自己的编辑助手**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/04-Creator-Strategy) | 写作 | 官方指南 | 参考已有作品，梳理表达习惯与审稿要求。 |
| <a id="r119"></a>[**期末复习助手**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/05-Study-Assistant) | 学习 | 官方指南 | 把课程材料整理为分阶段复习任务。 |
| <a id="r120"></a>[**用作品集展示项目**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/06-Job-Hunting-Showcase) | 求职 | 官方指南 | 组织个人介绍、项目材料和求职展示页。 |
| <a id="r122"></a>[**人机双写编辑**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/Cowriting) | 写作 | 官方指南 | 局部手改与整段改写交替使用。 |
| <a id="r130"></a>[**在外继续电脑上的任务**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Six) | 个人效率 | 官方指南 | 学习手机端延续桌面任务的流程。 |
| <a id="r137"></a>[**家庭旅行攻略**](https://developer.cloud.tencent.com/article/2725753) | 旅行 | 社区案例 | 把出行偏好整理成按天安排，出发前自行核实营业时间。 |
| <a id="r138"></a>[**摩旅路书整理**](https://developer.cloud.tencent.com/article/2715312) | 旅行 | 社区案例 | 参考如何将分散需求组织成路书草稿。 |
| <a id="r139"></a>[**六级备考网页**](https://developer.cloud.tencent.com/article/2739224) | 英语 | 社区案例 | 把零散复习时间放进自己的学习工具。 |
| <a id="r140"></a>[**运动记录整理**](https://developer.cloud.tencent.com/article/2725201) | 运动 | 社区案例 | 了解个人运动数据导出的过程，代码与账号权限需自行核查。 |
| <a id="r141"></a>[**校园体测数据台**](https://developer.cloud.tencent.com/article/2749532) | 教育 | 社区案例 | 参考离线单页和测试思路，仅使用模拟记录。 |
| <a id="r143"></a>[**从备课到家校沟通**](https://developer.cloud.tencent.com/article/2765743) | 教育 | 社区案例 | 参考教案、课堂材料与沟通稿的衔接。 |
| <a id="r144"></a>[**文献调研流程**](https://developer.cloud.tencent.com/article/2703110) | 科研 | 社区案例 | 从检索到论文草稿，引用逐条回原文复查。 |
| <a id="r146"></a>[**文章变手绘讲解视频**](https://developer.cloud.tencent.com/article/2802884) | 视频 | 社区案例 | 从有权使用的文章拆出白板画面与旁白。 |
| <a id="r147"></a>[**口播稿整理成剪映字幕**](https://developer.cloud.tencent.com/article/2726999) | 视频 | 社区案例 | 跟着示例制作 SRT，核对时间轴。 |
| <a id="r148"></a>[**原创歌曲到竖屏 MV**](https://developer.cloud.tencent.com/article/2719497) | 音乐 | 社区案例 | 了解 Suno 与视频制作的衔接和外部服务依赖。 |
| <a id="r149"></a>[**多门店评价汇总**](https://developer.cloud.tencent.com/article/2754999) | 餐饮 | 社区案例 | 参考门店评价如何分类，使用获授权的评价数据。 |
| <a id="r150"></a>[**餐饮门店入门**](https://developer.cloud.tencent.com/article/2703656) | 餐饮 | 社区案例 | 从门店岗位日常工作中寻找自动化切入点。 |
| <a id="r152"></a>[**小说写作中的留白**](https://developer.cloud.tencent.com/article/2750801) | 写作 | 社区案例 | 明确哪些情节信息暂时不应写出。 |
| <a id="r153"></a>[**聚会老照片整理**](https://developer.cloud.tencent.com/article/2741811) | 摄影 | 社区案例 | 从多个文件夹筛选回忆素材，先用副本。 |
| <a id="r154"></a>[**照片批量处理流程**](https://developer.cloud.tencent.com/article/2751986) | 摄影 | 社区案例 | 压缩、方向校正、去重与归档，保留原片。 |
| <a id="r157"></a>[**多语种调研与报表**](https://developer.cloud.tencent.com/article/2736537) | 外贸 | 社区案例 | 比较多语言资料并组织调研结果。 |
| <a id="r158"></a>[**房产数据看板**](https://developer.cloud.tencent.com/article/2674977) | 房产 | 社区案例 | 参考从需求到看板的搭建步骤。 |
| <a id="r159"></a>[**经纪人数据整理**](https://developer.cloud.tencent.com/article/2751109) | 房产 | 社区案例 | 拆分三类反复发生的数据任务。 |
| <a id="r160"></a>[**Obsidian 双链实操**](https://developer.cloud.tencent.com/article/2703147) | 知识管理 | 社区案例 | 把本地笔记与任务关联。 |
| <a id="r161"></a>[**三层笔记架构**](https://developer.cloud.tencent.com/article/2762769) | 知识管理 | 社区案例 | 从未归类笔记到可维护的主题目录。 |
| <a id="r162"></a>[**个人资料库调用实操**](https://developer.cloud.tencent.com/article/2796493) | 知识管理 | 社区案例 | 检验上传后的资料能否在任务里引用。 |
| <a id="r163"></a>[**单词卡和情景口语**](https://developer.cloud.tencent.com/article/2780717) | 英语 | 社区案例 | 用自选单元词汇做卡片与对话练习。 |
| <a id="r164"></a>[**物流环节拆解**](https://developer.cloud.tencent.com/article/2710253) | 物流 | 社区案例 | 梳理物流岗位可以交给助手的具体步骤。 |
| <a id="r165"></a>[**报关单 OCR 流程**](https://developer.cloud.tencent.com/article/2758246) | 物流 | 社区案例 | 参考字段识别和票务处理，关键数字需复核。 |
| <a id="r166"></a>[**法律资料整理案例**](https://developer.cloud.tencent.com/article/2713479) | 法务 | 社区案例 | 了解检索和文书草稿流程，结论由专业人员核实。 |
| <a id="r167"></a>[**小团队案件协作**](https://developer.cloud.tencent.com/article/2688031) | 法务 | 社区案例 | 按项目管理文件、进度和协作权限。 |
| <a id="r168"></a>[**个人自媒体工作流**](https://developer.cloud.tencent.com/article/2710544) | 运营 | 社区案例 | 把选题、撰稿、复盘串起来。 |
| <a id="r170"></a>[**小团队自建财务系统复盘**](https://developer.cloud.tencent.com/article/2730744) | 自由职业 | 社区案例 | 从作者经历了解自建工具时常见的数据问题。 |
| <a id="r171"></a>[**教师个人信息管理**](https://developer.cloud.tencent.com/article/2755970) | 教育 | 社区案例 | 参考如何设计个人信息管家，使用虚构材料。 |

</details>

[返回任务入口](#今天要办什么)

<a id="agents"></a>

## 智能体 · 68

<details>
<summary>展开 68 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r15"></a>[**售前需求澄清专家**](TASKS.md#r15) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#r15) | 销售 | 复制指令 | 把询盘变成配置前必须问清的问题。 |
| <a id="r16"></a>[**只读库存助手**](TASKS.md#r16) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#r16) | 售后 | 复制指令 | 分清零库存和没有记录。 |
| <a id="r17"></a>[**需求验收助手**](TASKS.md#r17) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#r17) | 研发 | 复制指令 | 把功能描述拆成可执行的测试。 |
| <a id="r18"></a>[**制度问答核对员**](TASKS.md#r18) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#r18) | 办公 | 复制指令 | 碰到不同版本，给出原文和适用时间。 |
| <a id="mock-interview"></a>[**项目模拟面试官**](TASKS.md#mock-interview) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#mock-interview) | 求职 | 技能包 | 针对个人项目进行逐轮追问。 |
| <a id="word-dialogue"></a>[**生活英语陪练**](TASKS.md#word-dialogue) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#word-dialogue) | 英语 | 技能包 | 用指定单词生成对话，给出替换表达。 |
| <a id="story-ledger"></a>[**小说连续性校对**](TASKS.md#story-ledger) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#story-ledger) | 写作 | 技能包 | 检查角色、道具和叙事时间线。 |
| <a id="run-splits"></a>[**跑步分段复盘**](TASKS.md#run-splits) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#run-splits) | 运动 | 技能包 | 用相同距离的分段比较前后程。 |
| <a id="agent-coach"></a>[**Agent 开发教练**](TASKS.md#agent-coach) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#agent-coach) | 研发 | 角色技能 | 把一个需求拆成工具定义、调用流程和失败测试。 |
| <a id="script-director"></a>[**短视频编导**](TASKS.md#script-director) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#script-director) | 视频 | 角色技能 | 把产品亮点变成能拍的镜头、台词和时间表。 |
| <a id="trip-planner"></a>[**周末旅行规划师**](TASKS.md#trip-planner) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#trip-planner) | 旅行 | 角色技能 | 按时间、预算和同行偏好安排路线，留出雨天备选。 |
| <a id="research-guide"></a>[**论文精读搭档**](TASKS.md#research-guide) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#research-guide) | 科研 | 角色技能 | 逐段拆解论文，区分作者结论、原始证据和推测。 |
| <a id="career-map"></a>[**转岗路线顾问**](TASKS.md#career-map) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#career-map) | 求职 | 角色技能 | 从目标岗位倒推学习顺序和能公开演示的作品。 |
| <a id="shop-review"></a>[**店铺复盘分析师**](TASKS.md#shop-review) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#shop-review) | 电商 | 角色技能 | 拆开流量、转化率和客单价，定位订单变化来自哪里。 |
| <a id="tutor-dialog"></a>[**启发式陪练老师**](TASKS.md#tutor-dialog) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#tutor-dialog) | 教育 | 角色技能 | 通过逐步提示和小练习，帮学生弄清卡在哪一步。 |
| <a id="meeting-chair"></a>[**会议主持助理**](TASKS.md#meeting-chair) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#meeting-chair) | 办公 | 角色技能 | 把待讨论问题排进议程，预留决策和收尾时间。 |
| <a id="content-editor"></a>[**中文改稿编辑**](TASKS.md#content-editor) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#content-editor) | 写作 | 角色技能 | 保留作者语气，精简重复表达，单列需要查证的句子。 |
| <a id="project-pilot"></a>[**交付排期经理**](TASKS.md#project-pilot) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#project-pilot) | 工程 | 角色技能 | 把里程碑、依赖关系和延期风险排进一张交付表。 |
| <a id="product-scout"></a>[**产品需求梳理师**](TASKS.md#product-scout) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#product-scout) | 设计 | 角色技能 | 从一句需求提炼用户故事、边界和可验收的首版。 |
| <a id="rag-review"></a>[**知识库评测员**](TASKS.md#rag-review) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#rag-review) | 研发 | 角色技能 | 逐句核对回答与引用，找出漏引、错引和无依据推断。 |
| <a id="data-helper"></a>[**表格质量检查员**](TASKS.md#data-helper) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#data-helper) | 财务 | 角色技能 | 检查重复行、缺失字段和金额口径，保留原始行号。 |
| <a id="support-reply"></a>[**客服回复起草员**](TASKS.md#support-reply) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#support-reply) | 售后 | 角色技能 | 根据工单原话起草回复，标明哪些承诺尚未确认。 |
| <a id="event-producer"></a>[**活动统筹助手**](TASKS.md#event-producer) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#event-producer) | 公益 | 角色技能 | 按人数、场地和志愿者时段拆分现场分工。 |
| <a id="photo-editor"></a>[**选片策划师**](TASKS.md#photo-editor) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#photo-editor) | 摄影 | 角色技能 | 根据拍摄清单安排组图顺序，找出缺失的关键画面。 |
| <a id="music-coach"></a>[**乐曲排练搭档**](TASKS.md#music-coach) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#music-coach) | 音乐 | 角色技能 | 把排练记录拆成分段练习、回听重点和下次检查点。 |
| <a id="menu-planner"></a>[**冰箱清单管家**](TASKS.md#menu-planner) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#menu-planner) | 生活 | 角色技能 | 根据现有食材和用量安排餐次，列出还缺什么。 |
| <a id="warehouse-audit"></a>[**盘点差异调查员**](TASKS.md#warehouse-audit) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#warehouse-audit) | 仓储 | 角色技能 | 用收发记录还原应有库存，列出需追查的单据。 |
| <a id="buyer-brief"></a>[**采购询价专员**](TASKS.md#buyer-brief) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#buyer-brief) | 采购 | 角色技能 | 把零散需求整理成供应商能逐项回答的询价单。 |
| <a id="code-mentor"></a>[**代码阅读导师**](TASKS.md#code-mentor) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#code-mentor) | 独立开发 | 角色技能 | 从一段代码追踪数据流，解释边界条件并设计小测试。 |
| <a id="freelance-review"></a>[**提案评审搭档**](TASKS.md#freelance-review) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#freelance-review) | 自由职业 | 角色技能 | 从客户视角检查提案缺口，补齐交付与验收说明。 |
| <a id="translation-desk"></a>[**双语邮件编辑**](TASKS.md#translation-desk) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#translation-desk) | 外贸 | 角色技能 | 将中文商务邮件转成简洁英文，逐项校对数字和语气。 |
| <a id="user-interview"></a>[**用户访谈分析师**](TASKS.md#user-interview) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#user-interview) | 运营 | 角色技能 | 归纳反馈主题，附上原话和反例，避免把个例当趋势。 |
| <a id="live-cuts"></a>[**直播切片策划师**](TASKS.md#live-cuts) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#live-cuts) | 直播 | 角色技能 | 从带时间码的逐字稿中选段，保留原话和适用条件。 |
| <a id="serial-check"></a>[**序列号流转核对员**](TASKS.md#serial-check) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#serial-check) | 硬件售后 | 角色技能 | 把出入库、退换和维修串成时间线，定位重复出库。 |
| <a id="reading-buddy"></a>[**亲子共读陪练**](TASKS.md#reading-buddy) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#reading-buddy) | 亲子 | 角色技能 | 用一小段故事设计十分钟共读，分轮提问并给提示。 |
| <a id="project-demo"></a>[**作品集演示教练**](TASKS.md#project-demo) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#project-demo) | 求职 | 角色技能 | 把项目经历排成 90 秒演示，指出面试时应展示的证据。 |
| <a id="run-event"></a>[**跑团活动协调员**](TASKS.md#run-event) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#run-event) | 运动 | 角色技能 | 按组别、配速和出发时间估算收队时间与志愿者缺口。 |
| <a id="podcast-notes"></a>[**播客章节编辑**](TASKS.md#podcast-notes) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#podcast-notes) | 播客 | 角色技能 | 从时间戳整理章节、内容摘要和需补充的资料链接。 |
| <a id="bid-check"></a>[**投标材料核对员**](TASKS.md#bid-check) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#bid-check) | 工程 | 角色技能 | 对照招标清单，指出缺件、版本冲突和未核实的签章。 |
| <a id="delivery-photos"></a>[**摄影交片管家**](TASKS.md#delivery-photos) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#delivery-photos) | 摄影 | 角色技能 | 把约定张数、已交文件和修图反馈对齐，生成补交清单。 |
| <a id="pet-care"></a>[**宠物寄养交接员**](TASKS.md#pet-care) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#pet-care) | 宠物 | 角色技能 | 按宠物和日期核对交接记录，列出已确认和待补事项。 |
| <a id="store-pickup"></a>[**预售自提分单员**](TASKS.md#store-pickup) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#store-pickup) | 零售 | 角色技能 | 将拼团预售按门店和自提时段拆分，剔除退款和重复订单。 |
| <a id="hotel-turn"></a>[**民宿保洁调度员**](TASKS.md#hotel-turn) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#hotel-turn) | 民宿 | 角色技能 | 核对退房、保洁和入住时间，避免同一人员被重复安排。 |
| <a id="garden-harvest"></a>[**采收批次记录员**](TASKS.md#garden-harvest) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#garden-harvest) | 农业 | 角色技能 | 分批核算采收、分级和损耗，提示重量差异与单位混用。 |
| <a id="class-plan"></a>[**课堂活动编排师**](TASKS.md#class-plan) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#class-plan) | 教育 | 角色技能 | 在课时限制下安排分组活动，为每个学习目标配一个检验问题。 |
| <a id="route-parcels"></a>[**多包裹签收核查员**](TASKS.md#route-parcels) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#route-parcels) | 物流 | 角色技能 | 把拆单、补发与签收信息还原到订单行，防止重复计件。 |
| <a id="release-gate"></a>[**小程序提审检查员**](TASKS.md#release-gate) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#release-gate) | 研发 | 角色技能 | 按本次变更核对小程序功能、权限说明与回归证据。 |
| <a id="agent-cost"></a>[**Agent 用量复盘员**](TASKS.md#agent-cost) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#agent-cost) | 研发 | 角色技能 | 按任务统计调用次数、重试消耗和成功成本，保留失败开销。 |
| <a id="museum-guide"></a>[**展览讲解编排师**](TASKS.md#museum-guide) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#museum-guide) | 文旅 | 角色技能 | 把展签变成限时讲解路线，标出转场和未证实的故事。 |
| <a id="repair-queue"></a>[**维修预约排程员**](TASKS.md#repair-queue) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#repair-queue) | 汽修 | 角色技能 | 对照工位和到店窗口排出预约草案，提前识别时间冲突。 |
| <a id="board-architect"></a>[**工作台搭建师**](TASKS.md#board-architect) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#board-architect) | 研发 | 角色技能 | 把一句需求整理成字段、指标、界面和可执行的搭建指令。 |
| <a id="board-review"></a>[**工作台验收员**](TASKS.md#board-review) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#board-review) | 研发 | 角色技能 | 按业务规则设计测试数据和预期值，找出只有展示的按钮。 |
| <a id="metric-spec"></a>[**经营指标设计师**](TASKS.md#metric-spec) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#metric-spec) | 办公 | 角色技能 | 把模糊的经营目标拆成能复算的指标卡和异常提示。 |
| <a id="erp-map"></a>[**进销存字段映射师**](TASKS.md#erp-map) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#erp-map) | 仓储 | 角色技能 | 把多张仓库表对齐为统一的商品、仓库和数量字段。 |
| <a id="shop-profit"></a>[**电商毛利复盘师**](TASKS.md#shop-profit) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#shop-profit) | 电商 | 角色技能 | 从实付、退款、货品成本和投放拆解每个渠道的贡献。 |
| <a id="crm-today"></a>[**销售晨会助手**](TASKS.md#crm-today) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#crm-today) | 销售 | 角色技能 | 从联系记录排出今日跟进清单，写好每条跟进的理由。 |
| <a id="project-block"></a>[**项目阻塞排查员**](TASKS.md#project-block) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#project-block) | 办公 | 角色技能 | 核对前置任务、并行条件与交付日，定位最早延误点。 |
| <a id="cash-match"></a>[**收款流水核对员**](TASKS.md#cash-match) · [体验角色](https://isbenny.github.io/awesome-workbuddy/#cash-match) | 财务 | 角色技能 | 按单号和金额拆分多笔回款，找出未匹配与重复流水。 |
| <a id="r28"></a>[**专家配置与示例包**](https://open.workbuddy.cn/docs/expert) | 研发 | 官方指南 | 从页面末尾取设计专家模板，对照配置文件和角色定义。 |
| <a id="r29"></a>[**专家团分工与示例包**](https://open.workbuddy.cn/docs/expert-team) | 研发 | 官方指南 | 查看多角色分工、协作依赖和官方模板文件。 |
| <a id="r33"></a>[**评测工具**](https://open.workbuddy.cn/docs/evaluation) | 研发 | 官方指南 | 开发者验证智能体输出时的评测入口。 |
| <a id="r102"></a>[**手机远程助理**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Assistant) | 个人效率 | 官方指南 | 了解手机发起任务时的连接条件。 |
| <a id="r107"></a>[**选择专家或专家团**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Expert-Center) | 使用入门 | 官方指南 | 先定义角色，再按任务挑选专业能力。 |
| <a id="r112"></a>[**多人和多个 Agent 协作**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library/Collaboration) | 办公 | 官方指南 | 在团队空间里讨论与协作编辑资料。 |
| <a id="r131"></a>[**从目标拆解执行步骤**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Nine) | 个人效率 | 官方指南 | 了解怎样把较长任务分成可验收的阶段。 |
| <a id="r145"></a>[**多角色剪辑流程**](https://developer.cloud.tencent.com/article/2715966) | 视频 | 社区案例 | 看剪辑任务如何拆分和衔接。 |
| <a id="r151"></a>[**小说情节助手**](https://developer.cloud.tencent.com/article/2731168) | 写作 | 社区案例 | 让写作搭档追踪人物和情节发展。 |
| <a id="r178"></a>[**WorkBuddy Bench**](https://github.com/Tencent/workbuddy-bench/blob/main/README.zh.md) | 研发 | 项目源码 | 腾讯编程智能体评测任务与验证方法。 |

</details>

[返回任务入口](#今天要办什么)

<a id="skills"></a>

## Skill · 49

先看源码，再在 WorkBuddy 的技能管理中选择「添加技能 → 上传技能」，选择单个 ZIP。本库的技能包只含指令，无脚本。已检查压缩结构和字段，尚未在客户端导入验收。

<details>
<summary>展开 49 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="meeting-actions"></a>[**会议行动项**](TASKS.md#meeting-actions) · [体验](https://isbenny.github.io/awesome-workbuddy/#meeting-actions) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/meeting-actions.zip) · [源码](meeting-actions.md) | 办公 | 技能包 | 从纪要提取承诺、责任人和截止时间。 |
| <a id="ticket-handoff"></a>[**工单交接**](TASKS.md#ticket-handoff) · [体验](https://isbenny.github.io/awesome-workbuddy/#ticket-handoff) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/ticket-handoff.zip) · [源码](ticket-handoff.md) | 售后 | 技能包 | 汇总故障描述、处理证据与下一班待办。 |
| <a id="quote-gaps"></a>[**报价缺项检查**](TASKS.md#quote-gaps) · [体验](https://isbenny.github.io/awesome-workbuddy/#quote-gaps) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/quote-gaps.zip) · [源码](quote-gaps.md) | 采购 | 技能包 | 对供应商报价逐条查缺失字段。 |
| <a id="resume-fit"></a>[**简历证据对照**](TASKS.md#resume-fit) · [体验](https://isbenny.github.io/awesome-workbuddy/#resume-fit) | 求职 | 技能包 | 按 JD 要求逐项匹配自己的经历，找出缺失证据。 |
| <a id="study-recall"></a>[**主动回忆练习**](TASKS.md#study-recall) · [体验](https://isbenny.github.io/awesome-workbuddy/#study-recall) | 学习 | 技能包 | 将一页笔记转成能自测的卡片。 |
| <a id="paper-map"></a>[**论文证据矩阵**](TASKS.md#paper-map) · [体验](https://isbenny.github.io/awesome-workbuddy/#paper-map) | 科研 | 技能包 | 把多篇摘要的研究对象、方法和局限对齐。 |
| <a id="note-merge"></a>[**笔记冲突整理**](TASKS.md#note-merge) · [体验](https://isbenny.github.io/awesome-workbuddy/#note-merge) | 知识管理 | 技能包 | 合并同主题笔记，保留冲突、日期和出处。 |
| <a id="shot-list"></a>[**短视频分镜规划**](TASKS.md#shot-list) · [体验](https://isbenny.github.io/awesome-workbuddy/#shot-list) | 视频 | 技能包 | 把口播稿拆成有时长约束的镜头表。 |
| <a id="subtitle-check"></a>[**SRT 字幕校验**](TASKS.md#subtitle-check) · [体验](https://isbenny.github.io/awesome-workbuddy/#subtitle-check) | 视频 | 技能包 | 识别时间重叠、空字幕和序号错误。 |
| <a id="photo-plan"></a>[**照片归档预览**](TASKS.md#photo-plan) · [体验](https://isbenny.github.io/awesome-workbuddy/#photo-plan) | 摄影 | 技能包 | 按拍摄信息提出只读归档清单。 |
| <a id="travel-window"></a>[**行程冲突检查**](TASKS.md#travel-window) · [体验](https://isbenny.github.io/awesome-workbuddy/#travel-window) | 旅行 | 技能包 | 核对车次、预约时间和转场余量。 |
| <a id="home-stock"></a>[**家庭采购清单**](TASKS.md#home-stock) · [体验](https://isbenny.github.io/awesome-workbuddy/#home-stock) | 生活 | 技能包 | 从计划用量中扣除现有库存。 |
| <a id="event-roster"></a>[**志愿者排班查漏**](TASKS.md#event-roster) · [体验](https://isbenny.github.io/awesome-workbuddy/#event-roster) | 公益 | 技能包 | 对照所需人数和可用时段查空班。 |
| <a id="garden-log"></a>[**农事记录整理**](TASKS.md#garden-log) · [体验](https://isbenny.github.io/awesome-workbuddy/#garden-log) | 农业 | 技能包 | 按地块汇总操作记录与缺失信息。 |
| <a id="menu-gap"></a>[**菜单备货缺口**](TASKS.md#menu-gap) · [体验](https://isbenny.github.io/awesome-workbuddy/#menu-gap) | 餐饮 | 技能包 | 按预订份数估算所需原料。 |
| <a id="listing-check"></a>[**房源信息一致性**](TASKS.md#listing-check) · [体验](https://isbenny.github.io/awesome-workbuddy/#listing-check) | 房产 | 技能包 | 找出房源标题、正文和表格之间的差异。 |
| <a id="export-terms"></a>[**双语询盘核对**](TASKS.md#export-terms) · [体验](https://isbenny.github.io/awesome-workbuddy/#export-terms) | 外贸 | 技能包 | 核对中英文需求的数字、单位和交期。 |
| <a id="design-brief"></a>[**设计需求转交付清单**](TASKS.md#design-brief) · [体验](https://isbenny.github.io/awesome-workbuddy/#design-brief) | 设计 | 技能包 | 提取尺寸、版本、用途和授权缺口。 |
| <a id="freelance-scope"></a>[**项目范围变更对照**](TASKS.md#freelance-scope) · [体验](https://isbenny.github.io/awesome-workbuddy/#freelance-scope) | 自由职业 | 技能包 | 将新增需求与原约定逐项对照。 |
| <a id="packing-check"></a>[**装箱单数量核对**](TASKS.md#packing-check) · [体验](https://isbenny.github.io/awesome-workbuddy/#packing-check) | 物流 | 技能包 | 按货号比较订单数与分箱数量。 |
| <a id="music-practice"></a>[**乐器练习安排**](TASKS.md#music-practice) · [体验](https://isbenny.github.io/awesome-workbuddy/#music-practice) | 音乐 | 技能包 | 把练习时段拆成目标和复盘点。 |
| <a id="lesson-exit"></a>[**课堂离场小测**](TASKS.md#lesson-exit) · [体验](https://isbenny.github.io/awesome-workbuddy/#lesson-exit) | 教育 | 技能包 | 从本节目标生成短测和评分依据。 |
| <a id="release-check"></a>[**发布说明助手**](TASKS.md#release-check) · [体验](https://isbenny.github.io/awesome-workbuddy/#release-check) | 独立开发 | 技能包 | 把变更记录整理成用户看得懂的更新说明。 |
| <a id="csv-clean"></a>[**Excel 导入前清洗**](TASKS.md#csv-clean) · [体验](https://isbenny.github.io/awesome-workbuddy/#csv-clean) | 办公 | 技能包 | 保留前导零和原始行号，生成可复查的字段转换对照。 |
| <a id="clip-rights"></a>[**素材授权台账**](TASKS.md#clip-rights) · [体验](https://isbenny.github.io/awesome-workbuddy/#clip-rights) | 视频 | 技能包 | 把自摄、外购和待确认片段拆开，标出需要补齐的凭证。 |
| <a id="vocab-context"></a>[**语境单词卡**](TASKS.md#vocab-context) · [体验](https://isbenny.github.io/awesome-workbuddy/#vocab-context) | 英语 | 技能包 | 把句子里的多义词做成可导入的制表符复习卡。 |
| <a id="invoice-pair"></a>[**报销票据查重**](TASKS.md#invoice-pair) · [体验](https://isbenny.github.io/awesome-workbuddy/#invoice-pair) | 财务 | 技能包 | 按发票号、金额和报销批次分组，区分重复提交与冲销。 |
| <a id="timeline-notes"></a>[**课程回放索引**](TASKS.md#timeline-notes) · [体验](https://isbenny.github.io/awesome-workbuddy/#timeline-notes) | 学习 | 技能包 | 按时间码生成可检索的知识点、自测题和回看清单。 |
| <a id="rental-kit"></a>[**搬家装箱索引**](TASKS.md#rental-kit) · [体验](https://isbenny.github.io/awesome-workbuddy/#rental-kit) | 生活 | 技能包 | 编制箱号、房间和易碎件索引，快速找到入住第一晚用品。 |
| <a id="benny-content"></a>[**一稿多用 · 经营笔记编辑**](TASKS.md#benny-content) · [体验](https://isbenny.github.io/awesome-workbuddy/#benny-content) | 写作 | 原创技能 | 把经营复盘改成图文卡片、公众号草稿与口播稿，逐项复核数字。可在 Benny Skills 排版导出。 |
| <a id="r32"></a>[**技能包格式**](https://open.workbuddy.cn/docs/skill) | 研发 | 官方指南 | 查看 SKILL.md 目录、双语字段与附加资源要求。 |
| <a id="r36"></a>[**安装与管理技能**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market) | 办公 | 官方指南 | 查看上传本地技能包、启用与管理的方法。 |
| <a id="r43"></a>[**创建自用技能**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Eight) | 研发 | 官方指南 | 把反复执行的流程沉淀成一份技能。 |
| <a id="r46"></a>[**办公文档四件套**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Office-Document-Suite) | 办公 | 官方指南 | 查阅表格、演示、文档和 PDF 的使用要点。 |
| <a id="r47"></a>[**Local Whisper**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Local-Whisper) | 办公 | 官方指南 | 了解本地音频转写所需环境。 |
| <a id="r48"></a>[**Obsidian 笔记**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Obsidian) | 办公 | 官方指南 | 连接笔记库前先准备测试副本。 |
| <a id="r49"></a>[**Skill Scanner**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Skill-Scanner) | 研发 | 官方指南 | 评估第三方技能时的辅助检查。 |
| <a id="r50"></a>[**Find Skills**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Find-Skills) | 研发 | 官方指南 | 根据任务寻找现成技能。 |
| <a id="r51"></a>[**Frontend Design**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Frontend-Design) | 研发 | 官方指南 | 搭建前端界面时的设计辅助。 |
| <a id="r132"></a>[**Agent Browser 使用指南**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Agent-Browser) | 个人效率 | 官方指南 | 了解公开网页操作的适用场景。 |
| <a id="r133"></a>[**Web Search 检索**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Web-Search) | 科研 | 官方指南 | 查找网络资料后核对原始出处。 |
| <a id="r134"></a>[**Self Improvement 使用指南**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/self-improvement) | 个人效率 | 官方指南 | 了解如何记录反馈和改进经验。 |
| <a id="r173"></a>[**研究方法与论文审阅**](https://github.com/Villalla/workbuddy-academic-skills) | 科研 | 项目源码 | Villalla 的论文审阅与实证研究技能。 |
| <a id="r174"></a>[**分仓技能导航**](https://github.com/ggq-eng/workbuddy-skills) | 办公 | 项目源码 | ggq-eng 按领域整理的独立技能仓库入口。 |
| <a id="r175"></a>[**生涯研究与技能打磨**](https://github.com/shf7866/workbuddy-skills) | 求职 | 项目源码 | shf7866 的职业生涯研究和技能创作示例。 |
| <a id="r176"></a>[**小红书选题与视觉规划**](https://github.com/jackbauerxu/workbuddy-xhs-skills) | 运营 | 项目源码 | jackbauerxu 的定位、选题、草稿与复盘示例。 |
| <a id="r177"></a>[**投标与工程造价技能集**](https://github.com/yehuzi2026/workbuddy-skills-hub) | 工程 | 项目源码 | yehuzi2026 汇集工程、造价与办公等场景。 |
| <a id="r179"></a>[**分岗位技能集**](https://github.com/bitcjm/workbuddy-skills/blob/main/README.md) | 设计 | 项目源码 | bitcjm 按办公、设计、开发等方向划分的工具集。 |
| <a id="r180"></a>[**学术研究流程适配**](https://github.com/jinmao-lin/academic-research-skills-workbuddy/blob/main/README.md) | 科研 | 项目源码 | jinmao-lin 对 Academic Research Skills 的 WorkBuddy 适配。 |

</details>

[返回任务入口](#今天要办什么)

<a id="connectors"></a>

## 连接器 · 12

在连接器管理中按需开启所选服务。仅用测试资料，先确认账号实际权限。六个场景共用官方配置指南，样例可先在不接服务的情况下演练。

<details>
<summary>展开 12 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r22"></a>[**腾讯会议 · 会后查决议**](TASKS.md#r22) · [体验](https://isbenny.github.io/awesome-workbuddy/#r22) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r23"></a>[**腾讯文档 · 两版文档变更**](TASKS.md#r23) · [体验](https://isbenny.github.io/awesome-workbuddy/#r23) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r24"></a>[**QQ 邮箱 · 询盘优先级**](TASKS.md#r24) · [体验](https://isbenny.github.io/awesome-workbuddy/#r24) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 销售 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r25"></a>[**TAPD · 迭代阻塞项**](TASKS.md#r25) · [体验](https://isbenny.github.io/awesome-workbuddy/#r25) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 研发 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r26"></a>[**腾讯乐享 · 制度依据检索**](TASKS.md#r26) · [体验](https://isbenny.github.io/awesome-workbuddy/#r26) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 人事 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r27"></a>[**腾讯网盘 · 同名文件盘点**](TASKS.md#r27) · [体验](https://isbenny.github.io/awesome-workbuddy/#r27) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r31"></a>[**自定义连接器**](https://open.workbuddy.cn/docs/connector) | 研发 | 官方指南 | 为已有系统设计 MCP 工具，了解发布与授权流程。 |
| <a id="r44"></a>[**会议管理实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Ten) | 办公 | 官方指南 | 核对可用会议信息与授权步骤。 |
| <a id="r45"></a>[**腾讯文档实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Eleven) | 办公 | 官方指南 | 用测试文档熟悉操作范围。 |
| <a id="r115"></a>[**接入 ima 知识库**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/IMA%20Knowledge%20Base/01-Workbuddy-IMA-Basic-Guide) | 知识管理 | 官方指南 | 给任务提供自己的资料来源。 |
| <a id="r121"></a>[**乐享知识库接入**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/Lexiang) | 知识管理 | 官方指南 | 查看企业知识调用的账号条件。 |
| <a id="r124"></a>[**微信、飞书与钉钉接入**](https://www.workbuddy.cn/docs/workbuddy/Assistant-Guide) | 个人效率 | 官方指南 | 按所用通讯工具查找助理接入步骤。 |

</details>

[返回任务入口](#今天要办什么)

<a id="apps"></a>

## 应用 · 15

<details>
<summary>展开 15 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r30"></a>[**Buddy 应用开发**](https://open.workbuddy.cn/docs/buddy-app) | 研发 | 官方指南 | 把角色、技能和连接器组合成专属工作空间。 |
| <a id="r34"></a>[**寻找与分享 Buddy 应用**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Buddy-App) | 办公 | 官方指南 | 打开已有应用，在详情页核对内置能力并复制分享链接。 |
| <a id="r35"></a>[**网站应用发布**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Web-App) | 研发 | 官方指南 | 从网页需求到上线，先在本地检查示例数据。 |
| <a id="r42"></a>[**本地应用制作**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Seven) | 办公 | 官方指南 | 第一次用自然语言做本地小工具的起点。 |
| <a id="r58"></a>[**月相教学模型**](https://developer.cloud.tencent.com/article/2737385) | 教育 | 社区案例 | 把抽象知识点做成课堂可展示的模型。 |
| <a id="r101"></a>[**Ardot 设计创意**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Design-Idea) | 设计 | 官方指南 | 用需求描述起步做界面原型。 |
| <a id="r104"></a>[**微信小程序开发与发布**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Mini-Program) | 研发 | 官方指南 | 从需求到预览与发布，发布前核对账号主体。 |
| <a id="r105"></a>[**云服务选型**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Cloud-Services) | 研发 | 官方指南 | 先看数据库与文件服务的额度约束。 |
| <a id="r109"></a>[**个人邮箱整理**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Mailbox) | 个人效率 | 官方指南 | 在 WorkBuddy 内查看和撰写邮件，先预览草稿。 |
| <a id="r114"></a>[**腾讯文档协作**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Knowledge-Base/Tencent-Doc) | 办公 | 官方指南 | 查阅共享文档与表格的协作方式。 |
| <a id="r142"></a>[**课堂背诵打卡**](https://developer.cloud.tencent.com/article/2762095) | 教育 | 社区案例 | 把重复的背诵练习组织成可打卡任务。 |
| <a id="r155"></a>[**摊位宣传页实测**](https://developer.cloud.tencent.com/article/2784769) | 设计 | 社区案例 | 用实际店铺需求检验设计输出。 |
| <a id="r156"></a>[**徒步应用交互原型**](https://developer.cloud.tencent.com/article/2776338) | 设计 | 社区案例 | 把一句需求拆成多屏交互方案。 |
| <a id="r169"></a>[**微信小游戏制作**](https://developer.cloud.tencent.com/article/2796460) | 独立开发 | 社区案例 | 从玩法定义到手机试玩的开发过程。 |
| <a id="enterprise-poc"></a>[**PoC Studio · 企业 AI 工作台搭建与验证**](https://isbenny.github.io/ai-poc-studio/#solution) | 销售 | 打开验证台 | 自定义业务流程，编排 WorkBuddy 专家、Skill、MCP 和人工复核。演练交接，对照本地算力与成本，导出客户方案和报告。 |

</details>

[返回任务入口](#今天要办什么)

<a id="guide"></a>

## 入门 · 19

<details>
<summary>展开 19 个条目</summary>

| 任务与入口 | 领域 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r95"></a>[**第一条任务**](https://www.workbuddy.cn/docs/workbuddy/FirstTask) | 使用入门 | 官方指南 | 从一个明确的输入和交付物开始，熟悉任务入口。 |
| <a id="r96"></a>[**Windows 安装**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-Win-Guide) | 使用入门 | 官方指南 | 核对系统要求和安装步骤。 |
| <a id="r97"></a>[**macOS 安装**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-Mac-Guide) | 使用入门 | 官方指南 | 查看系统版本和首次启动说明。 |
| <a id="r98"></a>[**统信 UOS 安装**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-UOS-Guide) | 使用入门 | 官方指南 | 先对照芯片架构选择安装包。 |
| <a id="r99"></a>[**银河麒麟安装**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-Kylin-Guide) | 使用入门 | 官方指南 | 了解桌面系统版本与安装步骤。 |
| <a id="r100"></a>[**云电脑和本机怎么选**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Cloud-Computer) | 使用入门 | 官方指南 | 比较运行位置和跨设备访问条件。 |
| <a id="r108"></a>[**灵感广场做同款**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Ispiration) | 使用入门 | 官方指南 | 搜索公开案例、收藏并在客户端发起复用。 |
| <a id="r110"></a>[**资料库起步**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library) | 知识管理 | 官方指南 | 把文件放进可供任务引用的资料库。 |
| <a id="r111"></a>[**整理资料与可见范围**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library/Content-Management) | 知识管理 | 官方指南 | 分清个人和团队的文件空间。 |
| <a id="r113"></a>[**分享 HTML 和 CSV 轻应用**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library/Lightweight-Publish) | 独立开发 | 官方指南 | 将本地页面发布成可分享的工作台，先换用演示数据。 |
| <a id="r123"></a>[**定时任务设置**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Automation-Guide) | 个人效率 | 官方指南 | 先预览一次再选择重复周期。 |
| <a id="r125"></a>[**个性化设置**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting) | 使用入门 | 官方指南 | 查找语言、界面与账号配置。 |
| <a id="r126"></a>[**任务权限与文件范围**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Permission-Modes) | 使用入门 | 官方指南 | 在处理资料前核对工作区和访问权限。 |
| <a id="r127"></a>[**记忆和偏好**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Memory) | 个人效率 | 官方指南 | 了解怎样管理长期保留的偏好。 |
| <a id="r128"></a>[**配置自定义模型**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model) | 独立开发 | 官方指南 | 对照客户端设置检查模型接入条件。 |
| <a id="r129"></a>[**归档任务和分享管理**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Data) | 个人效率 | 官方指南 | 找回归档记录、检查分享过的文件。 |
| <a id="r135"></a>[**常见问题与换机迁移**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ) | 使用入门 | 官方指南 | 查找登录、导入、迁移和技能备份方法。 |
| <a id="r136"></a>[**从错误码排查任务失败**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Error-Code) | 使用入门 | 官方指南 | 按提示核对可能原因和处理方法。 |
| <a id="r172"></a>[**常用指令练习**](https://developer.cloud.tencent.com/article/2748235) | 使用入门 | 社区案例 | 挑一个小任务学习如何交代输出要求。 |

</details>

[返回任务入口](#今天要办什么)

## 收录与维护

如果这里有你会再次使用的工具，欢迎点 **Star** 收藏。也可以[报告失效链接](https://github.com/isbenny/awesome-workbuddy/issues/new?title=失效链接%20)或提交自己用 WorkBuddy 搭建的行业工作台。附上公开链接、虚构输入、可验证输出、授权范围和作者信息即可。[投稿指南](CONTRIBUTING.md) · [原始目录数据](catalog.json) · [全部可复制任务卡](TASKS.md)

[完整源码 ZIP](https://github.com/isbenny/awesome-workbuddy/archive/refs/heads/main.zip) · [更多作品](https://github.com/isbenny) · A community dashboard builder and skill library for Tencent WorkBuddy.

本库原创代码与模板采用 [MIT](LICENSE)。WorkBuddy 名称及外部作品归各自权利人所有，链接不代表获得转载、分发或商用授权。外链仅核对公开页面信息，未逐一安装或验证第三方服务。请勿将客户数据、密钥或未公开资料放进公开 Issue 或在线演示。
