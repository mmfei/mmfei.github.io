# 这批工具做到哪


FeHelper 的许可是 MIT，版权属于 zhaoxianlie（2019），全文在 `/devkit/licenses/fehelper.txt`。README 里的 34 项只是功能初筛。这些页面的脚本是另行编写的，没有复制扩展源码。

扩展清单里有 tabs、scripting、activeTab，以及 http、https、file 主机权限。普通网页没有这些权限。

## 检索意图

没有 Search Console 查询数据，下面不写搜索量。长尾都是待验证的候选。

- 本地开发小工具，`/tools/devkit/`：找到这一批能在浏览器里直接用的工具。待验证：在线开发工具。它不代替全站工具总览。
- 格式化 JSON，`/tools/devkit/json/`：把手头的 JSON 排好、压短或比对。待验证：json 格式化、json 比对、大整数不丢精度。
- URL 与 Base64 编码，`/tools/devkit/encode/`：给一段文本做 URL 编码或 Base64。待验证：url 编码、base64 编码。旧文「转换本地图片视频为 base64 的 json」仍是图片和视频，这一页不处理图片网址。
- 转换 Unix 时间戳，`/tools/devkit/time/`：秒、毫秒和少量时区。待验证：时间戳转换、毫秒时间戳。
- 生成 UUID，`/tools/devkit/uuid/`：生成 UUID 第 4 版。待验证：在线 uuid。
- 整数进制转换，`/tools/devkit/radix/`：2 到 36 进制互转。待验证：十六进制转十进制。
- 测试正则表达式，`/tools/devkit/regex/`：看一条正则匹配哪些文本。待验证：正则测试。
- 生成二维码，`/tools/devkit/qrcode/`：把文字变成二维码。待验证：文本生成二维码。
- 配色与对比度，`/tools/devkit/color/`：配色并检查当前文字和背景。待验证：hex 转 rgb、颜色对比度。

这些地址会进中文 sitemap。canonical 是各自的正式 URL，语言是 zh-CN。主导航不单列。工具总览只增加 `/tools/devkit/` 这一条，不把 8 个工具和范围页再列一遍。不要改已有文章 URL。

## 还没有做

JSON 只接受粘贴和本机文件，不检测其他网页。图片链接和 SVG 网址导入需要联网，并且受 CORS 限制；这一批没做，也不加代理。

代码格式化、表格转换、Markdown、图表、条形码、密码、便签、思维导图、Crontab 和贷款计算未做。Postman 和 WebSocket 要访问外部地址。油猴、任意网页截图、跨站取色和页面性能依赖扩展权限。AI 助手需要外部模型。App 设计、动效和技能示例不在这一批。

