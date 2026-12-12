# 分享你搭建的 WorkBuddy 工作台

[推荐资源](https://github.com/isbenny/awesome-workbuddy/issues/new?title=推荐资源%20&body=名称与行业%0A公开地址与作者%0A解决的问题%0A样例输入%0A预期结果%0A使用步骤%0A账号权限与费用%0A授权或许可%0A最后验证日期) · [反馈失效](https://github.com/isbenny/awesome-workbuddy/issues/new?title=失效链接%20) · [提出需求](https://github.com/isbenny/awesome-workbuddy/issues/new?title=场景需求%20)

请提供一个其他人也能重现的例子。比如「收货清单 10 台，实收 8 台，应该列出短收 2 台」。欢迎工作台、解决方案、智能体、Skill、连接器和应用。可提交原作者文章或公开演示。缺少源码时只链接原文。

- 写明作者、行业、原始链接、是否可复制、需要的账号和费用、可见权限、最后核验日期。注明客户端版本更好。
- 不接受邀请码、引流短链、要求提供密钥的体验页或来源不明的安装包。截图和样表请用虚构数据。
- 维护者核对原始来源、重复资源、适用范围和最小示例。只有实际运行过的功能才能注明测试环境与结果。失效或被撤回的链接移除或替换为原作者的新地址。
- 提交 PR 时，在 catalog.json **末尾追加**条目，保留已有锚点。kind 为资源类别，sector 为行业或岗位，name 为名称，desc 为用途，mode 为使用方式，link 为原文，prompt、sample、check 分别为指令、样例和验收标准。没有值的字段保留空字符串。仅提交有权发布的原创内容或外链。
- 使用 Python 3.10+ 和 Node 18+，在虚拟环境安装 `pip install -r requirements.txt`，运行 `python3 build.py && python3 verify.py && node test.mjs`，提交源数据和生成结果。网页结构在 template.html，浏览器打开生成的 index.html。验证关键词、行业筛选、复制、下载和手机宽度，再提交修改。

## 新增角色

在 catalog.json 末尾新增智能体。用稳定的英文短名作为 key，另给 en、name、sector、desc、prompt、sample 和 check。外链案例填写原始链接。原创可导入角色的 link 留空。发布前用无敏感信息的输入检查回答，特别留意错误信息、缺失条件和外部操作。示例可以参考 agent-coach。

- artwork.py 生成像素插画和头像。experts.py 生成开发模板。修改可复用逻辑后，请重新构建。
- verify.py 比对离线包与网页、校验开发包字段与站内链接。test.mjs 验证试算逻辑和模拟目录写入。上线前仍需人工确认 WorkBuddy 客户端加载效果。

## 体验入口检查

- 提供独立可复现的虚构样例，注明可检验的数值、反例或输出格式。不要将客户数据、密钥、外部执行指令或跟踪码放入任务。第三方原作只添加来源链接。
- 体验链接只由网页根据公开指令和样例生成。不得添加自定义协议、自动触发、自动发送或用网页输入拼接链接的逻辑。新增任务应在「用样例体验」与「换我的资料」两种模式下分别查看文本。
- 工作台需同步新增试算和异常输入用例。场景套装只引用含有技能包的稳定 ID。
