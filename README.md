# Awesome WorkBuddy · 企业实用资源库

**核对报价、盘点到货、追踪商机，或给团队搭一套工作台。** 先挑任务，再选用现成工具、复制指令，或跟着原作者搭建。

[**在线搜索和试用 →**](https://isbenny.github.io/awesome-workbuddy/)　 / 　[离线版 ZIP ↓](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/offline.zip)　 / 　[全部打包下载](https://github.com/isbenny/awesome-workbuddy/archive/refs/heads/main.zip)　 / 　[提交资源](CONTRIBUTING.md)　 / 　[报告失效链接](https://github.com/isbenny/awesome-workbuddy/issues/new?title=失效链接%20)

**64 个条目**　14 个行业与岗位方向　·　2026-12-12　·　中文社区整理，非腾讯官方

[工作台 12](#boards)　·　[解决方案 19](#solutions)　·　[智能体 7](#agents)　·　[Skill 12](#skills)　·　[连接器 9](#connectors)　·　[应用 5](#apps)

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

<a id="boards"></a>

## 工作台 · 12

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="price"></a>[**供应商调价核对**](TASKS.md#price) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#price) | 采购 | 离线试用 | 逐行算出新旧单价差额，圈出涨价和缺价。 |
| <a id="stock"></a>[**到货缺口清单**](TASKS.md#stock) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#stock) | 仓储 | 离线试用 | 收货时对照应到与实到数量，分出短收、多收和一致。 |
| <a id="sales"></a>[**商机跟进提醒**](TASKS.md#sales) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#sales) | 销售 | 离线试用 | 按距上次联系的天数和约定间隔排出跟进名单。 |
| <a id="ads"></a>[**广告投放回看**](TASKS.md#ads) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#ads) | 电商 | 离线试用 | 计算成交金额与广告费之比，分开标记零投放与零成交。 |
| <a id="sla"></a>[**维修工单时限**](TASKS.md#sla) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#sla) | 售后 | 离线试用 | 按已耗工时与承诺时限，找出超时和即将超时的未结工单。 |
| <a id="bill"></a>[**应收差额复核**](TASKS.md#bill) · [试算 ↗](https://isbenny.github.io/awesome-workbuddy/#bill) | 财务 | 离线试用 | 勾对已开账单和累计实收，标记未收齐、已结清和多收。 |
| <a id="r52"></a>[**店铺经营数据台**](https://developer.cloud.tencent.com/article/2738641) | 电商 | 社区案例 | 对照广告产出和利润口径，避免把成交当利润。 |
| <a id="r53"></a>[**财税人员工作台**](https://developer.cloud.tencent.com/article/2731651) | 财务 | 社区案例 | 项目跟进、节点提醒和复盘，原作者在文内提供体验链接。 |
| <a id="r54"></a>[**数学教师工作台**](https://developer.cloud.tencent.com/article/2738637) | 教育 | 社区案例 | 看成绩、作业和试卷分析如何在一个本地页面组织。 |
| <a id="r55"></a>[**招聘流程与金数据**](https://developer.cloud.tencent.com/article/2731002) | 人事 | 社区案例 | 参考招聘表单与工作台的衔接方式，先用虚构人员测试。 |
| <a id="r56"></a>[**个人工作管理系统**](https://developer.cloud.tencent.com/article/2729196) | 办公 | 社区案例 | 从个人任务开始，整理日常管理需求。 |
| <a id="r57"></a>[**个人目标打卡**](https://developer.cloud.tencent.com/article/2720607) | 办公 | 社区案例 | 参考模板选取、需求描述和移动端布局。 |

[返回任务入口](#今天要办什么)

<a id="solutions"></a>

## 解决方案 · 19

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r07"></a>[**三家供应商比价**](TASKS.md#r07) | 采购 | 复制指令 | 先统一报价口径，再给出可比清单和追问。 |
| <a id="r08"></a>[**生产缺料与齐套**](TASKS.md#r08) | 制造 | 复制指令 | 按工单拆物料需求，标记瓶颈。 |
| <a id="r09"></a>[**发运异常排查**](TASKS.md#r09) | 物流 | 复制指令 | 把分批签收、拒收和缺记录分开。 |
| <a id="r10"></a>[**退货原因复盘**](TASKS.md#r10) | 电商 | 复制指令 | 从售后原话找出可改的商品问题。 |
| <a id="r11"></a>[**新员工入职交接**](TASKS.md#r11) | 人事 | 复制指令 | 按岗位生成首日任务和缺项清单。 |
| <a id="r12"></a>[**教研错题归类**](TASKS.md#r12) | 教育 | 复制指令 | 用匿名题目做专题复习。 |
| <a id="r13"></a>[**周报风险跟踪**](TASKS.md#r13) | 工程 | 复制指令 | 把散乱的项目进度变成待决策事项。 |
| <a id="r14"></a>[**内容选题复盘**](TASKS.md#r14) | 运营 | 复制指令 | 按曝光和收藏比较选题表现。 |
| <a id="r37"></a>[**文件识别与整理**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-One) | 办公 | 官方指南 | 适合把一批散落资料整理为可检索的结果。 |
| <a id="r38"></a>[**文档生成与编辑**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Two) | 办公 | 官方指南 | 从素材准备到报告草稿。 |
| <a id="r39"></a>[**表格数据可视化**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Three) | 财务 | 官方指南 | 给表格选合适的图表并检查统计口径。 |
| <a id="r40"></a>[**自媒体运营实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Four) | 运营 | 官方指南 | 拆解内容制作流程，发布前人工审核。 |
| <a id="r41"></a>[**每日简报**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Five) | 运营 | 官方指南 | 从主题、来源到定时简报，先用预览验证。 |
| <a id="r59"></a>[**销售周报**](https://developer.cloud.tencent.com/article/2752377) | 销售 | 社区案例 | 将零散订单记录整理为周报。 |
| <a id="r60"></a>[**跨境电商月度对账**](https://developer.cloud.tencent.com/article/2743270) | 电商 | 社区案例 | 按订单定位多渠道成本差异。 |
| <a id="r61"></a>[**摩托车制造协同**](https://developer.cloud.tencent.com/article/2770068) | 制造 | 社区案例 | 了解制造企业怎样拆分跨环节的工作。 |
| <a id="r62"></a>[**从需求到测试用例**](https://developer.cloud.tencent.com/article/2762778) | 研发 | 社区案例 | 对照不同测试角度设计验收集。 |
| <a id="r63"></a>[**工程监理与跨行业实践**](https://developer.cloud.tencent.com/article/2753878) | 工程 | 社区案例 | 从工程表单、素材归档到客户管理的六个案例。 |
| <a id="r64"></a>[**行业指南入选目录**](https://developer.cloud.tencent.com/article/2760156) | 办公 | 社区案例 | 腾讯云 TDP 公布的 60 篇入选作品名单，供进一步查找。 |

[返回任务入口](#今天要办什么)

<a id="agents"></a>

## 智能体 · 7

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r15"></a>[**售前需求澄清专家**](TASKS.md#r15) | 销售 | 复制指令 | 把询盘变成配置前必须问清的问题。 |
| <a id="r16"></a>[**只读库存助手**](TASKS.md#r16) | 售后 | 复制指令 | 分清零库存和没有记录。 |
| <a id="r17"></a>[**需求验收助手**](TASKS.md#r17) | 研发 | 复制指令 | 把功能描述拆成可执行的测试。 |
| <a id="r18"></a>[**制度问答核对员**](TASKS.md#r18) | 办公 | 复制指令 | 碰到不同版本，给出原文和适用时间。 |
| <a id="r28"></a>[**专家配置与示例包**](https://open.workbuddy.cn/docs/expert) | 研发 | 官方指南 | 从页面末尾取设计专家模板，对照配置文件和角色定义。 |
| <a id="r29"></a>[**专家团分工与示例包**](https://open.workbuddy.cn/docs/expert-team) | 研发 | 官方指南 | 查看多角色分工、协作依赖和官方模板文件。 |
| <a id="r33"></a>[**评测工具**](https://open.workbuddy.cn/docs/evaluation) | 研发 | 官方指南 | 开发者验证智能体输出时的评测入口。 |

[返回任务入口](#今天要办什么)

<a id="skills"></a>

## Skill · 12

先看源码，再在 WorkBuddy 的技能管理中选择「添加技能 → 上传技能」，选择单个 ZIP。三个包只含指令，无脚本。已检查压缩结构和字段，尚未在客户端导入验收。

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="meeting-actions"></a>[**会议行动项**](TASKS.md#meeting-actions) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/meeting-actions.zip) · [源码](meeting-actions.md) | 办公 | 技能包 | 从纪要提取承诺、责任人和截止时间。 |
| <a id="ticket-handoff"></a>[**工单交接**](TASKS.md#ticket-handoff) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/ticket-handoff.zip) · [源码](ticket-handoff.md) | 售后 | 技能包 | 汇总故障描述、处理证据与下一班待办。 |
| <a id="quote-gaps"></a>[**报价缺项检查**](TASKS.md#quote-gaps) · [ZIP](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/quote-gaps.zip) · [源码](quote-gaps.md) | 采购 | 技能包 | 对供应商报价逐条查缺失字段。 |
| <a id="r32"></a>[**技能包格式**](https://open.workbuddy.cn/docs/skill) | 研发 | 官方指南 | 查看 SKILL.md 目录、双语字段与附加资源要求。 |
| <a id="r36"></a>[**安装与管理技能**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market) | 办公 | 官方指南 | 查看上传本地技能包、启用与管理的方法。 |
| <a id="r43"></a>[**创建自用技能**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Eight) | 研发 | 官方指南 | 把反复执行的流程沉淀成一份技能。 |
| <a id="r46"></a>[**办公文档四件套**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Office-Document-Suite) | 办公 | 官方指南 | 查阅表格、演示、文档和 PDF 的使用要点。 |
| <a id="r47"></a>[**Local Whisper**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Local-Whisper) | 办公 | 官方指南 | 了解本地音频转写所需环境。 |
| <a id="r48"></a>[**Obsidian 笔记**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Obsidian) | 办公 | 官方指南 | 连接笔记库前先准备测试副本。 |
| <a id="r49"></a>[**Skill Scanner**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Skill-Scanner) | 研发 | 官方指南 | 评估第三方技能时的辅助检查。 |
| <a id="r50"></a>[**Find Skills**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Find-Skills) | 研发 | 官方指南 | 根据任务寻找现成技能。 |
| <a id="r51"></a>[**Frontend Design**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Frontend-Design) | 研发 | 官方指南 | 搭建前端界面时的设计辅助。 |

[返回任务入口](#今天要办什么)

<a id="connectors"></a>

## 连接器 · 9

在连接器管理中按需开启所选服务。仅用测试资料，先确认账号实际权限。六个场景共用官方配置指南，样例可先在不接服务的情况下演练。

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r22"></a>[**腾讯会议 · 会后查决议**](TASKS.md#r22) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r23"></a>[**腾讯文档 · 两版文档变更**](TASKS.md#r23) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r24"></a>[**QQ 邮箱 · 询盘优先级**](TASKS.md#r24) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 销售 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r25"></a>[**TAPD · 迭代阻塞项**](TASKS.md#r25) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 研发 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r26"></a>[**腾讯乐享 · 制度依据检索**](TASKS.md#r26) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 人事 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r27"></a>[**腾讯网盘 · 同名文件盘点**](TASKS.md#r27) · [配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) | 办公 | 授权后用 | 需要对应服务的读取授权，先在测试空间验证。 |
| <a id="r31"></a>[**自定义连接器**](https://open.workbuddy.cn/docs/connector) | 研发 | 官方指南 | 为已有系统设计 MCP 工具，了解发布与授权流程。 |
| <a id="r44"></a>[**会议管理实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Ten) | 办公 | 官方指南 | 核对可用会议信息与授权步骤。 |
| <a id="r45"></a>[**腾讯文档实操**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Eleven) | 办公 | 官方指南 | 用测试文档熟悉操作范围。 |

[返回任务入口](#今天要办什么)

<a id="apps"></a>

## 应用 · 5

| 任务与入口 | 行业 / 岗位 | 使用方式 | 你能找到什么 |
| --- | --- | --- | --- |
| <a id="r30"></a>[**Buddy 应用开发**](https://open.workbuddy.cn/docs/buddy-app) | 研发 | 官方指南 | 把角色、技能和连接器组合成专属工作空间。 |
| <a id="r34"></a>[**寻找与分享 Buddy 应用**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Buddy-App) | 办公 | 官方指南 | 打开已有应用，在详情页核对内置能力并复制分享链接。 |
| <a id="r35"></a>[**网站应用发布**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Web-App) | 研发 | 官方指南 | 从网页需求到上线，先在本地检查示例数据。 |
| <a id="r42"></a>[**本地应用制作**](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Seven) | 办公 | 官方指南 | 第一次用自然语言做本地小工具的起点。 |
| <a id="r58"></a>[**月相教学模型**](https://developer.cloud.tencent.com/article/2737385) | 教育 | 社区案例 | 把抽象知识点做成课堂可展示的模型。 |

[返回任务入口](#今天要办什么)

## 收录与维护

欢迎提交自己用 WorkBuddy 搭建的行业工作台。附上公开链接、虚构输入、可验证输出、授权范围和作者信息即可。[投稿指南](CONTRIBUTING.md) · [原始目录数据](catalog.json) · [全部可复制任务卡](TASKS.md)

本库原创代码与模板采用 [MIT](LICENSE)。WorkBuddy 名称及外部作品归各自权利人所有，链接不代表获得转载、分发或商用授权。外链仅核对公开页面信息，未逐一安装或验证第三方服务。请勿将客户数据、密钥或未公开资料放进公开 Issue 或在线演示。
