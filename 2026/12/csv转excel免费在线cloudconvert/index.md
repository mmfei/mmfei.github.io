# CSV 转 Excel 免费在线：用网页工具把表格转成可再打开的 xlsx（实测）


手里是一份用逗号分隔的 CSV，想在 Excel 里继续改、筛选或发给同事，就需要先转成 xlsx。这篇按本机实测，走通 CloudConvert 的网页版「CSV to XLSX」：不用注册，不用付费，分别上传一份 UTF-8 中文表和一份 GBK 中文表，都能下载到 xlsx。下载后必须自己打开核对，不能只看网页上的「FINISHED」。

已经上线的[Excel 转 PDF 免费在线：用 iLovePDF 把表格转成可分发的 PDF（实测）](https://www.mmfei.com/2026/11/excel转pdf免费在线ilovepdf/)写的是把 Excel 转成 PDF；[PDF 转 Excel 免费在线：用 iLovePDF 把表格型 PDF 转成可再计算的表格（实测）](https://www.mmfei.com/2026/11/pdf转excel免费在线ilovepdf/)写的是把 PDF 转成 Excel。本文是另一件事：把 CSV 转成 xlsx。不要把三篇混成同一份格式大全，也不要写成用命令行或 Python 转表。

测试时间是 2026 年 12 月 4 日 09:03–09:20（曼谷时间）。样张是我们自己做的虚构名单，3 行数据，字段是工号、姓名、部门、入职日期、时薪、备注。UTF-8（带 BOM）文件是 `staff-roster-utf8.csv`，240 字节；GBK 文件是 `staff-roster-gbk.csv`，186 字节，内容和 UTF-8 这份相同，只是编码不同。工号写成 00128、00901、10007，用来看前导零会不会丢掉；时薪写成 28.50、31.00、26.75；入职日期写成 2024-03-01、2023-11-15、2025-01-08。没有真实姓名或财务数据。

## 结论速查

1. 打开 [CloudConvert 的 CSV to XLSX](https://cloudconvert.com/csv-to-xlsx)，点「Select File」，选一份要转的 CSV。
2. 上传后，文件行右侧默认是 CSV → XLSX。本机没有改选项，也没有点「Convert with AI」。然后点红色按钮「Convert」。
3. 出现「FINISHED」和「Download」后，把 xlsx 保存下来。再用本机的表格软件打开，看中文、工号、日期和数字。不要只看网页。
4. 本机又用同一批样张，在 [Convertio 的 CSV转XLSX](https://convertio.co/zh/csv-xlsx/) 走了一遍对照：点「选择文件」，再点「转换」，完成页出现了「下载」。两次点「下载」都跳到 Convertio 的下载域名，页面只有「403 Forbidden」「nginx」，没有拿到文件。因此对照只写到完成页，不把 Convertio 的表格内容写成已核对结果。

![CloudConvert「CSV to XLSX Converter」页面，主按钮是「Select File」，右上角有「Sign in」「Sign up」](./01-cloudconvert-landing.png)

## 适合谁

- 手里是 CSV 表格，想转成可以在 Excel 或兼容软件里再打开的 xlsx 的人；
- 担心中文乱码、或工号一类带前导零的数字被改掉，需要先用一份不重要的文件试一遍的人；
- 不想先装软件、也不想为转一次文件去注册的人。

文件会上传到对方的服务器。含未公开名单、工资或内部材料的文件，先想清楚要不要上传。

## 用到的工具和费用

- 主测工具：[CloudConvert CSV to XLSX](https://cloudconvert.com/csv-to-xlsx)
- 对照工具：[Convertio CSV转XLSX](https://convertio.co/zh/csv-xlsx/)
- CloudConvert 全程没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- CloudConvert 顶栏一直有「Sign in」「Sign up」和「Pricing」。打开后，浏览器标题是「CSV to XLSX | CloudConvert」，页面大标题是「CSV to XLSX Converter」。下面的英文说明写着它是在线文档和表格转换器，并提到支持 PDF、XLSX、XLS、CSV、ODS。落地页当时没有写 free、免费次数或文件大小上限。本机没有点开「Pricing」「Sign in」或「Sign up」。
- Convertio 顶栏有「登录」「注册」和「定价」。落地页大标题是「CSV转XLSX转换器」，主按钮是「选择文件」，并写着「放置文件在这里. 1 GB 最大文件大小 或者 注册」。转换和走到完成页时，没有要求必须登录或付费。完成页写着「文件将存储 24 小时。」这些是页面原话，只在这里引述。本机点「下载」时没有出现登录或付费挡板，但下载失败，详见下文。
- 本机没有测 [Zamzar 的 CSV to Excel](https://www.zamzar.com/convert/csv-to-xlsx/)。[PDF24 的 csv-to-excel](https://tools.pdf24.org/zh/csv-to-excel) 当天打开是 404，没有当作入口。
- 两家页面上都有入口或广告。这是当天操作时的情况，以后如果改了规则，以当时页面为准。

## 实际怎么操作

### 先用 CloudConvert

打开上面的 CloudConvert 地址，点「Select File」，选中样张 `staff-roster-utf8.csv`。上传后，中间出现这份文件的卡片，文件名是 `staff-roster-utf8.csv`，下面写着「240 B · CSV Spreadsheet」。右侧默认是「Convert」「CSV → XLSX」。底部左侧写着「1 file ready to convert」，右侧有「Convert with AI」「Add more files」和红色按钮「Convert」。本机没有改输出格式，没有点「Convert with AI」，也没有再添加文件。

![上传 UTF-8 样张后，文件名是 staff-roster-utf8.csv，显示 240 B，右侧默认是 CSV → XLSX，按钮是「Convert」](./02-cloudconvert-utf8-uploaded.png)

点「Convert」后，页面几乎马上变成完成状态，本机没有拍到「转换中」的过程画面。完成后，文件卡片外围出现绿色边框，左侧有绿色的「FINISHED」，下面写着 `staff-roster-utf8.xlsx · 5.9 KB`，右侧是黑色按钮「Download」。底部左侧变成「Done」。本机点了「Download」，文件直接下载，没有要求登录或付费。本机保存的文件名是 `cloudconvert-utf8.xlsx`，大小是 6037 字节。顶栏仍然有「Sign in」和「Sign up」。

![完成页标着 FINISHED，文件名是 staff-roster-utf8.xlsx，显示 5.9 KB，按钮是「Download」](./03-cloudconvert-utf8-finished-download.png)

本机随后用同一流程上传 `staff-roster-gbk.csv`。上传后显示「186 B · CSV Spreadsheet」，选项同样是默认的 CSV → XLSX，页面上仍然没有看到要选择编码或字符集的地方。点「Convert」后，同样出现「FINISHED」和 `staff-roster-gbk.xlsx · 5.9 KB`。本机点「Download」，保存为 `cloudconvert-gbk.xlsx`，大小是 6050 字节，同样没有要求登录或付费。

![上传 GBK 样张后，文件名是 staff-roster-gbk.csv，显示 186 B，右侧仍是默认的 CSV → XLSX](./04-cloudconvert-gbk-uploaded.png)

![GBK 这份同样出现 FINISHED 和 Download，页面显示 staff-roster-gbk.xlsx · 5.9 KB](./05-cloudconvert-gbk-finished-download.png)

### 再用 Convertio 对照

本机另外打开 [Convertio 的 CSV转XLSX](https://convertio.co/zh/csv-xlsx/)。页面大标题是「CSV转XLSX转换器」，下面写着「将原始CSV数据转化为精致的XLSX电子表格文档」。主按钮是「选择文件」，旁边还可以看到「CSV」「到」「XLSX」。上传区写着「放置文件在这里. 1 GB 最大文件大小 或者 注册」。页面下方有「安全文件处理」，原文写着上传的 CSV 处理后立即删除，输出的 XLSX 文件 24 小时内自动清除。本机点了「选择文件」，选中同一份 `staff-roster-utf8.csv`。

![Convertio「CSV转XLSX转换器」页面，按钮是「选择文件」，右上角有「登录」「注册」](./08-convertio-landing.png)

上传后，卡片上是 `staff-roster-utf8.csv`，右侧标着「准备好」和「240 BYTES」，目标格式默认是 XLSX。红色按钮是「转换」。上传页和完成页都没有看到要选择编码、charset 或 GBK 的选项。本机没有改选项，也没有点「添加更多文件」，直接点了「转换」。

![上传 UTF-8 样张后，Convertio 显示 staff-roster-utf8.csv、240 BYTES、准备好，目标是 XLSX，按钮是「转换」](./09-convertio-utf8-uploaded.png)

完成后，标题变成「转换完成！」，下面写着「下载已转换的文件」。卡片里是 `staff-roster-utf8.xlsx`，标着「已完成」和「XLSX / 6.49 KB」，右侧是蓝色按钮「下载」。页面还写着「文件将存储 24 小时。请前往“我的文件”以手动删除文件。」本机点了「下载」，没有出现登录或付费挡板，浏览器转到了 `s141.convertio.me`，页面只剩下「403 Forbidden」和「nginx」，没有把 xlsx 保存下来。

![Convertio 完成页写着「转换完成！」，文件是 staff-roster-utf8.xlsx，显示 XLSX / 6.49 KB，按钮是「下载」](./10-convertio-utf8-finished-download.png)

![点「下载」后出现的页面，只有 403 Forbidden 和 nginx；本机没有拿到 Convertio 的 xlsx](./10b-convertio-utf8-download-403.png)

GBK 这份同样能走到完成页：上传后显示「186 BYTES」，完成页是 `staff-roster-gbk.xlsx`，「XLSX / 6.30 KB」。点「下载」后，转到 `s181.convertio.me`，同样是「403 Forbidden」「nginx」，也没有拿到文件。因为没有下载到 xlsx，本机无法打开查看 Convertio 结果里的中文、工号或日期，也不能再试一次改编码——当天页面上本来就没有看到编码选项。

## 这次结果怎么样

CloudConvert 两端下载都没有要求登录或付费，得到的都是 `.xlsx` 文件。本机用 LibreOffice Calc 打开后核对，没有用 Microsoft Excel 打开。

UTF-8 这份，本机保存的文件名是 `cloudconvert-utf8.xlsx`，大小是 6037 字节。Calc 窗口标题是 `cloudconvert-utf8.xlsx`，工作表名是 `staff-roster-utf8`。6 列 4 行都在，中文表头和姓名完整：陈小舟、林秋水、周木木，部门是仓储、客服、行政，备注也能正常读。工号显示成 128、901、10007，原来的 00128 和 00901 前面的 0 没有了，单元格是右对齐的，看起来被当成了数字。入职日期显示成 2024-03-01、2023-11-15、2025-01-08，和样张一致，没有变成一串看不懂的序列号。时薪显示成 28.5、31、26.75，也就是 28.50 和 31.00 末尾的 0 没有了，但没有变成科学计数。列没有错位。

![本机用 LibreOffice Calc 打开 CloudConvert 的 UTF-8 结果，中文正常，工号是 128 和 901，日期是 2024-03-01；这张图不是网站截图](./06-libreoffice-utf8.png)

GBK 这份，本机保存的文件名是 `cloudconvert-gbk.xlsx`，大小是 6050 字节。用 Calc 打开后，工号、日期和时薪与 UTF-8 这份相同，仍然是 128、901、10007，以及原来的年月日。中文不能正常阅读：表头、姓名、部门和备注都是乱码，多为替换符，夹杂少量看不清的碎片字形。CloudConvert 上传后没有提供编码选项，本机也没有找到要改「GBK」或「简体中文」的地方。所以这一次，GBK 编码的中文 CSV，按默认选项转出来是不能直接当中文表用的。

![本机用 LibreOffice Calc 打开 CloudConvert 的 GBK 结果，中文乱码，工号和日期仍能辨认；这张图不是网站截图](./07-libreoffice-gbk.png)

这只是这一份 3 行虚构名单、这一次转换的观察，不写成「换一个文件、换一个编码也一定如此」。如果工号必须保留前导零，转完后要自己核对，必要时在表格软件里把该列改成文本再重新导入。如果手里的 CSV 是 GBK，不要默认网页工具会自动认对编码。

Convertio 的对照只确认：当天可以免登录上传并走到完成页，完成页给出了 xlsx 的文件名和体积；但两次下载都是 403，没有文件可核对。不把 Convertio 写成已经走通的下载路径。

## 常见问题

**中文会不会乱码？** 这份 UTF-8 样张在 CloudConvert 转完后，用 LibreOffice Calc 打开，中文是正常的。同一内容的 GBK 样张，按默认选项转完是乱码。当天两个工具的操作页上都没有看到编码选项。不能保证所有 CSV 都不会乱码。

**工号前面的 0 还在吗？** 这次不在。00128 和 00901 打开后是 128 和 901。如果这列必须保留前导零，转完后要检查，不要只看文件已经下载成功。

**数字会不会变成科学计数？** 这份样张里的时薪没有变成科学计数，只是 28.50 显示成 28.5、31.00 显示成 31。日期显示成了原来的年月日。换一份更大的数字或别的日期写法，结果未必相同。

**一定要登录或付费吗？** CloudConvert 这一次不用。Convertio 走到完成页时也不用，但下载失败，不能据此说它当天可以完整下载。以后页面规则可能会变，以当时页面为准。

**能不能用 PDF24 或 Zamzar？** PDF24 的 `/zh/csv-to-excel` 当天是 404，没有测。Zamzar 当天没有测。

**文件会去哪？** 上传后会到对方的服务器。Convertio 页面写过输出文件会保存 24 小时。不要上传真实名单、工资单或未公开材料。用完后，如果页面提供删除入口，可以再自己看一看；本机没有去点 Convertio 的「我的文件」。

## 替代方案

- 如果 CSV 本来就是 UTF-8，且能接受工号可能丢掉前导零，可以按本文的 CloudConvert 步骤先转一份，再在本机打开核对。
- 如果必须保留前导零，或确定文件是 GBK，先用一小份无隐私样张试，不要直接上传正式名单。也可以在本机的 Excel 或 WPS 里用「从文本导入」并自己选编码，本文没有测这些桌面软件的导入步骤。
- 需要把已经是 Excel 的表格转成 PDF，或把表格型 PDF 转成 Excel，请看前面两篇已上线的文章，不要用这篇的步骤。

## 隐私与安全

样张是虚构的。真正使用时，上传就等于把文件交给该网站处理。含身份证号、工资、客户名单或未公开内容的表格，不要用这类网页工具。CloudConvert 和 Convertio 的具体存储和删除规则，以它们当时的说明为准；本文只记录当天看见的原文，不代替对方的隐私政策。

