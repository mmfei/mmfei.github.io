# Excel 转 CSV 免费在线：用网页工具把表格导出成逗号分隔文件（实测）


手里是一份 Excel 表格，想导出成用逗号分隔的 CSV，方便导入别的系统或发给只要文本表的人，就需要先转格式。这篇按本机实测，走通 CloudConvert 的网页版「XLSX to CSV」：不用注册，不用付费，上传一份虚构名单的 xlsx，就能下载到 CSV。下载后必须自己打开核对，不能只看网页上的「FINISHED」。

已经上线的[CSV 转 Excel 免费在线：用网页工具把表格转成可再打开的 xlsx（实测）](https://www.mmfei.com/2026/12/csv转excel免费在线cloudconvert/)写的是把 CSV 转成 xlsx。本文方向相反：把 xlsx 转成 CSV。两篇不是同一篇教程。

测试时间是 2026 年 12 月 6 日 09:11–09:18（曼谷时间）。样张是我们自己做的虚构名单 `staff-roster.xlsx`，5260 字节，3 行数据，字段是工号、姓名、部门、入职日期、时薪、备注。源表里工号写成文本 00128、00901、10007，用来看前导零会不会丢掉；时薪写成 28.50、31.00、26.75；入职日期写成 2024-03-01、2023-11-15、2025-01-08。没有真实姓名或财务数据。

## 结论速查

1. 打开 [CloudConvert 的 XLSX to CSV](https://cloudconvert.com/xlsx-to-csv)，点「Select File」，选一份要转的 xlsx。
2. 上传后，文件行右侧默认是 XLSX → CSV。本机打开过 Options，里面只有 Spreadsheet → Sheet，默认空白，没有改；也没有点「Convert with AI」。然后点红色按钮「Convert」。
3. 出现「FINISHED」和「Download」后，把 CSV 保存下来。先用文本编辑器按 UTF-8 打开看一眼，再用本机的表格软件打开，看中文、工号、日期和数字。不要只看网页。
4. 本机又用同一份样张，在 [Convertio 的 XLSX转CSV](https://convertio.co/zh/xlsx-csv/) 走了一遍对照：点「选择文件」，再点「转换」，完成页点「下载」，这一次拿到了 CSV。不要把这一次的成功写成「以后一定能下载」。

![CloudConvert「XLSX to CSV Converter」页面，主按钮是「Select File」，右上角有「Sign in」「Sign up」](./01-cloudconvert-landing.png)

## 适合谁

- 手里是 Excel（xlsx）表格，想导出成逗号分隔的 CSV 的人；
- 担心中文乱码、或工号一类带前导零的字段被改掉，需要先用一份不重要的文件试一遍的人；
- 不想先装软件、也不想为转一次文件去注册的人。

文件会上传到对方的服务器。含未公开名单、工资或内部材料的文件，先想清楚要不要上传。

## 用到的工具和费用

- 主测工具：[CloudConvert XLSX to CSV](https://cloudconvert.com/xlsx-to-csv)
- 对照工具：[Convertio XLSX转CSV](https://convertio.co/zh/xlsx-csv/)
- 落地页对照：[Zamzar XLSX to CSV](https://www.zamzar.com/convert/xlsx-to-csv/)（只打开到落地页，没有上传）
- CloudConvert 全程没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- CloudConvert 顶栏一直有「Tools」「API」「Pricing」「Sign in」「Sign up」。打开后，浏览器标题是「XLSX to CSV | CloudConvert」，页面大标题是「XLSX to CSV Converter」。落地页正文当时没有写到免费次数、文件大小上限或存储时长。页面介绍原文写着它是在线文档和表格转换器，并提到支持 PDF、XLSX、XLS、CSV、ODS。本机没有点开「Pricing」「Sign in」或「Sign up」。
- Convertio 顶栏有「转换」「OCR」「API」「定价」「Help」，以及「我的文件」「登录」「注册」。落地页大标题是「XLSX 转 CSV 转换器」，副标题是「快速免费在线将XLSX电子表格转换为CSV」。主按钮是「选择文件」，并写着「放置文件在这里. 1 GB 最大文件大小 或者 注册」。安全处理一栏原文写着：「上传的XLSX在转换后立即删除,生成的CSV在24小时内移除,全面保护您的隐私。」本机点了 FAQ 里「XLSX转CSV免费吗?」，当天没有看到展开的答文，所以这里不转述没看见的收费说明。转换和下载时，没有要求必须登录或付费。
- Zamzar 落地页大标题是「XLSX to CSV」，副标题是「Convert XLSX to CSV online and free」。主按钮是绿色「Choose Files」，旁边有「Convert Now」（未选文件时呈浅灰），并写着「Max. file size 50MB (want more?)」，「want more?」链到更进一步的说明，本机没有点。落地页有可选勾选框「Email when done?」，默认未勾选，不是必填才能开始。次数、存储、编码选项落地页正文没写到。本机没有上传、没有转换、没有下载。
- PDF24 的 excel-to-csv 当天打开是 404，没有当作入口。
- 页面上可能有入口或广告。这是当天操作时的情况，以后如果改了规则，以当时页面为准。

## 实际怎么操作

### 先用 CloudConvert

打开上面的 CloudConvert 地址，点「Select File」，选中样张 `staff-roster.xlsx`。上传后，中间出现这份文件的卡片，文件名是 `staff-roster.xlsx`，下面写着「5.1 KB · XLSX Spreadsheet」。右侧默认是「Convert」「XLSX → CSV」。底部左侧写着文件已准备好转换，右侧有「Convert with AI」「Add more files」和红色按钮「Convert」。本机没有改输出格式，没有点「Convert with AI」，也没有再添加文件。

![上传样张后，文件名是 staff-roster.xlsx，显示 5.1 KB，右侧默认是 XLSX → CSV，按钮是「Convert」](./02-cloudconvert-uploaded.png)

本机点开文件行右侧的 Options。弹窗标题是「Options」，下面只有 Spreadsheet → Sheet 一项，输入框默认空白。说明原文是：「Convert only a specific worksheet by index. where a value of 1 is the first worksheet. By default, all worksheets are converted.」当天没有看到编码或 charset 选项。本机没有填写 Sheet，也没有改别的默认项，点了关闭，保持默认。

![CloudConvert Options 弹窗里只有 Spreadsheet 下的 Sheet 输入框，默认空白，没有编码选项](./03-cloudconvert-options.png)

点「Convert」后，页面变成完成状态。完成后，文件卡片外围出现绿色边框，左侧有绿色的「FINISHED」，下面写着 `staff-roster.csv · 237 B`，右侧是黑色按钮「Download」。底部左侧变成「Done」。本机点了「Download」，文件直接下载，没有要求登录或付费。本机保存的文件名是 `cloudconvert-staff-roster.csv`，大小是 237 字节。顶栏仍然有「Sign in」和「Sign up」。

![完成页标着 FINISHED，文件名是 staff-roster.csv，显示 237 B，按钮是「Download」](./04-cloudconvert-finished.png)

### 再用 Convertio 对照

本机另外打开 [Convertio 的 XLSX转CSV](https://convertio.co/zh/xlsx-csv/)。页面大标题是「XLSX 转 CSV 转换器」，下面写着「快速免费在线将XLSX电子表格转换为CSV」。主按钮是「选择文件」，旁边可以看到「XLSX」「到」「CSV」。上传区写着「放置文件在这里. 1 GB 最大文件大小 或者 注册」。本机点了「选择文件」，选中同一份 `staff-roster.xlsx`。

![Convertio「XLSX 转 CSV 转换器」页面，按钮是「选择文件」，并写着 1 GB 最大文件大小](./05-convertio-landing.png)

上传后，卡片上是 `staff-roster.xlsx`，右侧标着「准备好」和「5.14 KB」，目标格式默认是 CSV。红色按钮是「转换」。转换面板上没有看到要选择编码或 charset 的选项。本机没有改选项，也没有点「添加更多文件」，直接点了「转换」。

![上传样张后，Convertio 显示 staff-roster.xlsx、5.14 KB、准备好，目标是 CSV，按钮是「转换」](./06-convertio-uploaded.png)

完成后，浏览器转到 Convertio 的下载页。标题变成「转换完成！」，下面写着「下载已转换的文件」。卡片里是 `staff-roster_1.csv`，标着「已完成」和「CSV / 285 BYTES」，右侧是蓝色按钮「下载」。页面还写着「文件将存储 24 小时。请前往“我的文件”以手动删除文件。」本机点了「下载」，没有出现登录或付费挡板，文件直接保存下来。本机保存的文件名是 `convertio-staff-roster.csv`，大小是 285 字节。

![Convertio 完成页写着「转换完成！」，文件是 staff-roster_1.csv，显示 CSV / 285 BYTES，按钮是「下载」](./07-convertio-finished.png)

这一次 Convertio 能下载到 CSV。12 月 4 日同一家工具在「CSV 转 Excel」实测里，完成页点下载时遇到 403，没有拿到文件；不要把那一次的失败结论直接套到今天，也不要把今天的成功写成以后一定还能下载。

### Zamzar 只看到落地页

本机还打开了 [Zamzar 的 XLSX to CSV](https://www.zamzar.com/convert/xlsx-to-csv/)。浏览器标题是「Excel to CSV - Convert your XLSX to CSV for Free Online」，大标题是「XLSX to CSV」。顶栏有「Log in」「Sign up」「Pricing」。页面有绿色「Choose Files」和浅灰的「Convert Now」，大小写着 50MB，还有可选的「Email when done?」。本机没有选文件，没有点转换，也没有下载，因此正文只写到落地页，不把 Zamzar 写成已经转换成功。

![Zamzar「XLSX to CSV」落地页，绿色按钮是「Choose Files」，写着 Max. file size 50MB](./08-zamzar-landing.png)

## 这次结果怎么样

CloudConvert 和 Convertio 两端下载都没有要求登录或付费，得到的都是 `.csv` 文件。本机先用文本方式按 UTF-8 打开，再用 LibreOffice Calc 25.2.3.2（界面英文）按默认选项导入；没有用 Microsoft Excel 打开。

### 先看文本文件本身

CloudConvert 这份，本机保存为 `cloudconvert-staff-roster.csv`，237 字节。UTF-8，无 BOM，换行是 LF，字段没有引号。按 UTF-8 打开后，中文表头和姓名正常：陈小舟、林秋水、周木木；工号仍是 00128、00901、10007；日期仍是 2024-03-01、2023-11-15、2025-01-08；时薪仍是 28.50、31.00、26.75；6 列没有错位，没有科学计数。本机用 GBK 去解码这份文件会失败，不要把它当成 GBK 文件。

Convertio 这份，本机保存为 `convertio-staff-roster.csv`，285 字节。同样是 UTF-8，无 BOM，换行是 LF，但字段带双引号。按 UTF-8 打开后，内容值与 CloudConvert 这份相同：中文、前导零、日期和小数都在。两份文本文件本身都还留着前导零。

### 再用 LibreOffice Calc 默认导入

打开 CloudConvert 这份 CSV 时，出现 Text Import 对话框。默认是：Character set = Automatic（下面显示检测到 Unicode (UTF-8)）；Locale = Default - English (USA)；From row = 1；Separator Options 选中 Detected；Comma 已勾选；String delimiter 是 `"`；「Format quoted field as text」未勾选；「Detect scientific notation」已勾选。各列 Column type 都是 Standard。本机没有改这些默认项。导入对话框的预览里，工号仍能看到 00128、00901、10007。

![LibreOffice Text Import 对话框预览里工号仍是 00128；这张图不是网站截图](./09-libreoffice-cloudconvert-import.png)

点确定导入后，中文仍然正常，列没有错位，也没有科学计数。但工号前导零没有保留，显示成 128、901、10007；日期仍是 2024-03-01、2023-11-15、2025-01-08；时薪显示成 28.5、31、26.75（末尾 0 被去掉）。

![本机用 LibreOffice Calc 打开 CloudConvert 的 CSV，中文正常，工号是 128 和 901；这张图不是网站截图](./10-libreoffice-cloudconvert-table.png)

Convertio 这份虽然字段带引号，但默认没有勾「Format quoted field as text」，导入后前导零同样丢失，显示也是 128、901、10007；中文、日期和列对齐与上面一致，时薪同样是 28.5、31、26.75。

![本机用 LibreOffice Calc 打开 Convertio 的 CSV，前导零同样丢掉；这张图不是网站截图](./12-libreoffice-convertio-table.png)

要分清两层：用文本方式打开这两份 CSV，前导零还在；用表格软件按默认选项打开时，前导零才丢掉。丢失发生在导入这一步，不是网页转换已经把文本文件里的 0 删掉了。本机这一次没有改导入选项再测一遍，所以不能承诺改选项后一定能保留前导零。

这只是这一份 3 行虚构名单、这一次转换和导入的观察，不写成「换一个文件、换一个软件也一定如此」。如果工号必须保留前导零，下载后先用文本编辑器核对，再用表格软件打开时自己检查；不要只看文件已经下载成功。

## 常见问题

**中文会不会乱码？** 这两份 UTF-8 的 CSV，用文本方式打开，以及用 LibreOffice Calc 按默认选项导入，中文都正常。当天两个工具的操作页上都没有看到编码选项。不能保证所有 xlsx、所有软件打开都不会乱码。

**工号前面的 0 还在吗？** 在文本文件里还在：00128 和 00901 都在。用 LibreOffice Calc 按默认选项导入后，显示成 128 和 901。如果这列必须保留前导零，打开后要检查。

**用 Microsoft Excel 打开会怎样？** 本文没有测过，不知道。这一次只用文本方式和 LibreOffice Calc 打开过下载的 CSV，没有用 Microsoft Excel 打开过。如果你用 Excel 打开，先核对两处：中文有没有变成乱码；工号前面的 0 还在不在，比如 00128 有没有变成 128。再看一眼日期和时薪的显示。只要有一处和文本文件里不一样，就先别直接用这份表；文本里的 0 还在，说明问题出在打开的方式上，不在网页转换这一步。本文没有测 Excel 的任何导入步骤，所以不写。

**数字会不会变成科学计数？** 这份样张里的时薪没有变成科学计数，只是在表格软件里 28.50 显示成 28.5、31.00 显示成 31。日期仍显示成原来的年月日。换一份更大的数字或别的日期写法，结果未必相同。

**一定要登录或付费吗？** CloudConvert 这一次不用。Convertio 这一次上传、转换和下载也不用。以后页面规则可能会变，以当时页面为准。

**能不能用 PDF24 或 Zamzar？** PDF24 的 `/zh/excel-to-csv` 当天是 404，没有测。Zamzar 当天只打开到落地页，没有上传。

**和已上线的「CSV 转 Excel」是同一篇吗？** 不是。那一篇是 csv→xlsx，本文是 xlsx→csv，方向相反。对照请看已上线的[CSV 转 Excel 免费在线：用网页工具把表格转成可再打开的 xlsx（实测）](https://www.mmfei.com/2026/12/csv转excel免费在线cloudconvert/)。

**文件会去哪？** 上传后会到对方的服务器。Convertio 页面写过生成的 CSV 会在 24 小时内移除，完成页也写了文件将存储 24 小时。不要上传真实名单、工资单或未公开材料。用完后，如果页面提供删除入口，可以再自己看一看；本机没有去点 Convertio 的「我的文件」。

## 替代方案

- 如果只要一份 UTF-8 的 CSV，且能接受后续用表格软件打开时工号可能丢掉前导零，可以按本文的 CloudConvert 步骤先转一份，再在本机核对。
- 如果必须保留前导零，下载后先用文本编辑器确认，再决定用什么方式导入；也可以在本机的 Excel、WPS 或 LibreOffice 里自己导出 CSV，本文没有测这些桌面软件的导出步骤。
- 需要把 CSV 再转回可打开的 xlsx，请看前面已上线的「CSV 转 Excel」一文，不要用这篇的步骤反着套。

## 隐私与安全

样张是虚构的。真正使用时，上传就等于把文件交给该网站处理。含身份证号、工资、客户名单或未公开内容的表格，不要用这类网页工具。CloudConvert、Convertio 和 Zamzar 的具体存储和删除规则，以它们当时的说明为准。

