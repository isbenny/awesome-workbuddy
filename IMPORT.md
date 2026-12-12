# WorkBuddy 技能导入

[打开技能选择器](https://isbenny.github.io/awesome-workbuddy/#import) · [下载全部分包](https://github.com/isbenny/awesome-workbuddy/raw/refs/heads/main/workbuddy-skills.zip) · [查看任务样例](TASKS.md)

只需要临时处理一次？直接点卡片，复制指令和虚构样例。跑步配速等工具也能在页面独立运行。导入后得到的是纯文本任务技能，工作台对应的是生成同款的指令。外部项目、连接器账号和官方专家不会随包安装。

## 本机一键导入（实验功能）

1. 在桌面版 Chrome 或 Edge 打开在线目录。点「仅看可导入」打开一个任务，展开 SKILL.md 核对内容。也可点首页「导入技能」勾选多项。
2. 点「一键导入」，通过系统选择器选中 WorkBuddy 用户目录下的 **skills** 文件夹。macOS 在文件窗口按 Command + Shift + G，填入 `~/.workbuddy/skills`。Windows 可在地址栏输入 `%USERPROFILE%\.workbuddy\skills`。路径不存在或不确定时，改用下面的官方上传流程。
3. 浏览器询问权限时核对网址和目录。页面只能校验末级文件夹名，不能判断你是否选对了应用。仅在信任此页面时授予写入权限。页面不保存目录句柄，不扫描已有技能，不把文件发送给服务器。浏览器可能保留站点授权，用完可在站点设置撤销。
4. 每项在所选目录下创建一个技能文件夹和 SKILL.md，回读新文件核对内容。遇到已存在的目录会跳过，不更新旧版。中断可能留下未写完的子目录，核对结果后再处理。
5. 打开 WorkBuddy 的技能页查看「已安装」，必要时重启后再查。页面报告「已写入」只表示磁盘文件校验通过。若客户端未识别，请使用官方上传。首次使用开一个新任务，粘贴卡片的虚构样例，按验收参考检查结果。

## 官方上传方式

在卡片上点「下载单包 ZIP」。若下载的是 workbuddy-skills.zip，先解压一次，再选其中一个 ZIP，保留该内层 ZIP 完整。进入「专家·技能·连接器 → 技能 → 添加技能 → 上传技能」。导入后到「已安装」确认是否启用。卸载请使用技能管理里的卸载入口。安装同名技能前先确认来源和版本。

## 方法与边界

本库使用浏览器文件夹授权功能，属于社区实现，不是 WorkBuddy 官方的远程安装接口。没有后台进程，不改客户端配置，不使用未知协议唤起应用。浏览器不支持写入时仍能下载 ZIP。网页试算无需模型；交给 WorkBuddy 运行后，请按自己的账号、模型与数据权限决定可以提供什么材料。

- [官方技能管理与本地上传](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)
- [官方常见问题与自定义技能迁移](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ)
- [官方技能包字段与目录](https://open.workbuddy.cn/docs/skill)
