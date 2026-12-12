# 用 WorkBuddy 体验任务和安装技能

[打开技能选择器](https://isbenny.github.io/awesome-workbuddy/#import) · [下载全部分包](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/workbuddy-skills.zip) · [查看任务样例](TASKS.md)

## 搭建工作台

[工作台专区](https://isbenny.github.io/awesome-workbuddy/#boards) 里的黄色按钮只用于预填搭建指令。点击「预览与定制」调整配置，在客户端确认生成。该指令包含名称、字段、模板配置、手动补充的要求。它不会附带试填记录。详情见 [工作台搭建师](STUDIO.md)。

## 把普通任务带进 WorkBuddy 窗口

1. 在桌面浏览器打开 [可体验任务](https://isbenny.github.io/awesome-workbuddy/#try)。点任务标题可先看虚构输入、验收参考和完整指令。
2. 选 **用样例体验 → 在 WorkBuddy 中体验**，或直接点列表里的黄色按钮。允许系统打开已安装的 WorkBuddy，检查新任务输入框中的指令和样例。确认内容后自行发送。
3. 想处理自己的任务时，点 **换我的资料 → 带到 WorkBuddy**。只传预置任务要求，不传网页里的试算数据、搜索词或本地文件。到客户端后再按需提供脱敏材料。
4. 若设备未安装客户端、打开了空窗口、指令截断或跳转被拦截，直接用旁边的复制按钮，在新任务里粘贴核对。移动端优先复制。网页无法读取客户端是否成功接收或运行。

按钮参考 [实践案例与客户指南](https://www.workbuddy.cn/space/d/ZljbYQzFpALFLcPwKPlct1) 的桌面任务链接方式。使用固定的 `workbuddy://task?action=start&prompt=…`，普通任务参数来自本库公开任务，工作台搭建师另含用户配置。链接内容可能进入系统历史记录，请勿把个人材料写入链接。2026-12-12 在 macOS 的 Chrome 和 WorkBuddy 5.12.3 观察到「用户访谈分析师」预填成功。该链接依赖客户端版本和浏览器设置，尚未接入开放平台的第三方签名分享服务。

**体验只预填任务。** 要长期复用，请安装 Skill。小工具技能用于搭建同款工具，离线试算可以在网页直接完成。连接器演练只使用虚构材料，账号授权和专家创建需在客户端完成。

## 想在哪里使用角色？

| 想要的结果 | 使用入口 | 完成标志 |
| --- | --- | --- |
| 在任务中使用角色技能 | 智能体详情 → 安装 Skill → 安装到本机目录，或下载单包 ZIP | 在技能列表中确认可用 |
| 出现在「我的专家」 | 查看角色 → 复制专家配置 → WorkBuddy 的「我的专家 → 创建专家」 | 在创建对话中核对名称、指令与权限后完成创建 |
| 二次开发或提交专家市场 | 查看角色 → 下载专家开发包 | 解压核对角色定义、头像、署名和分类，按开放平台要求自行适配与提交 |

[打开智能体专区](https://isbenny.github.io/awesome-workbuddy/#agents) · [官方个人专家创建方式](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Expert-Center) · [专家开发规范](https://open.workbuddy.cn/docs/expert)

**技能包和专家开发包不能互换。** 网页没有权限替你创建或发布个人专家。开发模板不包含模型密钥、自动授权或第三方连接器。只想试效果时，在「查看角色」中复制样例到新任务即可。

## 本机一键导入（实验功能）

1. 在桌面版 Chrome 或 Edge 打开在线目录。点「仅看可体验」打开一个任务，展开 SKILL.md 核对内容。也可点首页「批量安装」勾选多项或直接选择套装。选套装会替换勾选，切换分类和搜索保留勾选，写入前检查已选数量。
2. 点详情里的「安装到本机目录」或批量面板中的「安装所选 Skill」，通过系统选择器选中 WorkBuddy 用户目录下的 **skills** 文件夹。macOS 在文件窗口按 Command + Shift + G，填入 `~/.workbuddy/skills`。Windows 可在地址栏输入 `%USERPROFILE%\.workbuddy\skills`。路径不存在或不确定时，改用下面的官方上传流程。
3. 浏览器询问权限时核对网址和目录。页面只能校验末级文件夹名，不能判断你是否选对了应用。仅在信任此页面时授予写入权限。页面不保存目录句柄，不扫描已有技能，不把文件发送给服务器。浏览器可能保留站点授权，用完可在站点设置撤销。
4. 每项在所选目录下创建一个技能文件夹和 SKILL.md，回读新文件核对内容。遇到已存在的目录会跳过，不更新旧版。中断可能留下未写完的子目录，核对结果后再处理。
5. 打开 WorkBuddy 的技能页查看「已安装」，必要时重启后再查。页面报告「已写入」只表示磁盘文件校验通过。若客户端未识别，请使用官方上传。首次使用开一个新任务，粘贴卡片的虚构样例，按验收参考检查结果。

## 官方上传方式

在卡片详情中点「下载单包 ZIP」。若下载的是 workbuddy-skills.zip，先解压一次，再选其中一个 ZIP，保留该内层 ZIP 完整。进入「专家·技能·连接器 → 技能 → 添加技能 → 上传技能」。导入后到「已安装」确认是否启用。卸载请使用技能管理里的卸载入口。安装同名技能前先确认来源和版本。

## 方法与边界

本库使用浏览器文件夹授权功能，属于社区实现，不是 WorkBuddy 官方的远程安装接口。没有后台进程，不改客户端配置，不会在页面加载时启动客户端。浏览器不支持写入时仍能下载 ZIP。网页试算无需模型；交给 WorkBuddy 运行后，请按自己的账号、模型与数据权限决定可以提供什么材料。

- [官方技能管理与本地上传](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)
- [官方常见问题与自定义技能迁移](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ)
- [官方技能包字段与目录](https://open.workbuddy.cn/docs/skill)
