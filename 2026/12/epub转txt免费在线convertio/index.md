# EPUB 转 TXT 免费在线怎么转：用 Convertio 免登录提取纯文本电子书（实测）


不少免费电子书、行业白皮书和资料包都是 `.epub` 格式，但在部分老式电子书阅读器、车载/听书 App，或者需要直接全选搜索、导入笔记软件时，纯文本 `.txt` 反而更顺手。不想专门装 Calibre 这类桌面软件，可以直接用在线转换工具导出。

测试时间是 2026 年 12 月 29 日上午（曼谷时间）。样例是本地制作的双章节中英文测试电子书 `sample-book.epub`（含目录与两章中文正文，大小 2,598 字节）。

## 结论速查

1. 打开 [Convertio 的 EPUB to TXT 页面](https://convertio.co/epub-txt/)，点「Choose Files」上传本地 `.epub` 文件。
2. 确认目标格式已默认选中 `TXT`，直接点红色「Convert」按钮。
3. 等待跳转到「Conversion completed!」页面，确认状态为 `FINISHED` 后，点蓝色「Download」保存 `.txt`。
4. 实测中并非所有在线转换站都稳妥支持 EPUB 转 TXT：同日测试时 FreeConvert 未提供 EPUB→TXT 输出，CloudConvert 长时间停留在排队状态，换用 Convertio 后数秒即完成导出。

## 适合谁

- 需要把无加密 EPUB 电子书或文档转成 TXT，导入听书软件、旧款阅读器或笔记库的人；
- 偶尔转换一两本电子书，不想安装 Calibre 等电脑端软件的人。

## 工具和费用

本次没有登录，也没有付款。页面上传区标注单文件上限 **1 GB**（`1 GB maximum file size or Sign Up`），页面 FAQ 说明 EPUB 转 TXT 可免费使用，付费套餐主要面向更高并发和大文件需求。规则如有变化，以实际页面为准。

## 实际怎么操作

打开 [Convertio EPUB to TXT](https://convertio.co/epub-txt/)，点「Choose Files」选中 `sample-book.epub`。文件行状态变为 `READY`，目标格式默认为 `TXT`。

点击「Convert」，几秒钟后页面自动跳转到「Conversion completed!」结果页，状态显示 `FINISHED` 以及输出大小 `TXT / 578 BYTES`。点右侧蓝色「Download」按钮即可下载 `sample-book.txt`。

![Convertio 将 EPUB 转为 TXT 完成后的界面，显示 FINISHED、578 BYTES 与 Download 按钮](./01-done.png)

## 实测结果

下载得到的 `sample-book.txt` 用 UTF-8 读取核对，章节标题、中文正文、数字与中文引号全部完整保留，没有出现乱码或漏段：

| 检查项 | 输入 EPUB | 输出 TXT |
| --- | --- | --- |
| 文件大小 | 2,598 字节（含 XML 结构与目录） | 578 字节 |
| 编码格式 | UTF-8（XHTML） | UTF-8 纯文本 |
| 章节与正文完整性 | 2 章共 4 段正文 | 2 章标题与 4 段正文全部保留（234 字符，22 行） |
| 排版变化 | 含标题层级与样式 | 转为纯文本，章节间保留空行，不含图片和样式 |

## 常见问题与替代方案

- **转换失败或提示受保护怎么办？** 从部分商业书城购买的 EPUB 带有 DRM 加密保护，公开在线转换工具无法读取，只能转换无加密的自制或公开授权 EPUB 文件。
- **打开 TXT 出现乱码怎么办？** Convertio 输出的是 UTF-8 编码。如果在老版 Windows 记事本或极旧阅读器里显示乱码，可用现代文本编辑器（如 VS Code、Notepad++）打开后另存为对应编码。
- **想保留排版和插图怎么办？** TXT 天生不包含图片、表格和字体样式；如果你希望保留版式用于打印或平板阅读，建议改转 PDF，参考站内实测 [EPUB 转 PDF 免费在线（CloudConvert）](/2026/12/epub转pdf免费在线cloudconvert/)。
- **书籍体积大或批量转换？** 如果要一次转几十本电子书，或涉及个人私密资料，更推荐在电脑本地安装开源免费软件 **Calibre** 离线批量转换。

## 隐私与安全提醒

- Convertio 页面明确说明：**上传的 EPUB 源文件会在转换完成后立即删除，生成的 TXT 结果文件会在服务器保留 24 小时后自动清除**；下载页也提供「My Files」入口，下载完成后可自行手动提前删除。
- 涉及未公开书稿、内部培训手册或含个人隐私信息的电子书，不建议上传到在线转换网站，请使用本地离线工具处理。

