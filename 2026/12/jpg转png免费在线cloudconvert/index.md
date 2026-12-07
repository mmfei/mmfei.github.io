# JPG 转 PNG 免费在线：用网页工具把照片转成 PNG（实测）


手里是一张普通的 JPG，想转成 PNG 再发给只要这种格式的人，或者插入只能接受 PNG 的地方，就需要先转格式。这篇按本机实测，走通 CloudConvert 的网页版「JPG to PNG」：不用注册，不用付费，上传一份自己做的色块图，就能下载到 PNG。下载后必须自己打开核对宽高和文件大小，不能只看网页上的「FINISHED」。

已经上线的[WebP、PNG 转 JPG 免费在线：用网页工具转成普通照片格式（实测）](https://www.mmfei.com/2026/12/webp与png转jpg免费在线iloveimg/)写的是把 WebP 或 PNG 转成 JPG。本文方向相反：把 JPG 转成 PNG。两篇不是同一篇教程。

测试时间是 2026 年 12 月 7 日 09:13（曼谷时间）。样张 `sample-jpg-to-png.jpg` 是我们自己做的，88310 字节，800×600，RGB，没有透明通道。画面是色块、渐变线和一行中文「JPG 转 PNG 测试图 2026-12-07」。没有真实照片，也没有证件或内部资料。

## 结论速查

1. 打开 [CloudConvert 的 JPG to PNG](https://cloudconvert.com/jpg-to-png)，点「Select File」，选一张要转的 JPG。
2. 上传后，文件行默认是 JPG → PNG。本机没有点「Options」，也没有点「Convert with AI」，保持默认后点红色按钮「Convert」。
3. 出现「FINISHED」和「Download」后，把 PNG 保存下来。再自己打开，看宽高是不是还对，文件比原来大了还是小了。不要只看网页。

## 适合谁

- 手里是普通 JPG，想转成 PNG 再保存或发给别人的人；
- 担心转完以后尺寸变了、文件突然变很大，需要先用一份不重要的图试一遍的人；
- 不想先装软件、也不想为转一次格式去注册的人。

文件会上传到对方的服务器。含未公开内容、内部材料、证件或能认出住址的照片，先想清楚要不要上传。

## 用到的工具和费用

- 主测工具：[CloudConvert JPG to PNG](https://cloudconvert.com/jpg-to-png)
- 全程没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- 打开后，浏览器标题是「JPG to PNG | CloudConvert」，页面大标题是「JPG to PNG Converter」。落地页还写着「Select your file to convert」，主按钮是「Select File」。顶栏一直有「Tools」「API」「Pricing」「Sign in」「Sign up」。本机没有点开「Pricing」「Sign in」或「Sign up」，转换和下载时也没有弹出登录或付费挡板。
- 页面介绍原文写着它可以把图片在线转换，并提到支持 PNG、JPG、GIF、WEBP 和 HEIC，还可以用选项控制分辨率、画质和体积。本机这一次没有打开 Options。
- 这一次页面上没有看到广告，几秒就完成了。这是当天操作时的情况，以后如果改了规则，以当时页面为准。
- 选题当天抽查时，iLoveIMG 的 jpg-to-png 页面 和 `/zh-cn/convert-to-png` 都是 404，本文没有把它们当作入口。Convertio、Ezgif 这一次没有测。

## 实际怎么操作

打开上面的 CloudConvert 地址，点「Select File」，选中样张 `sample-jpg-to-png.jpg`。上传后，中间出现这份文件的卡片，文件名是 `sample-jpg-to-png.jpg`，下面写着「86 KB · JPG Image」。右侧默认是「Convert」「JPG → PNG」，旁边有「Options」。底部左侧写着「1 file ready to convert」，右侧有「Convert with AI」「Add more files」和红色按钮「Convert」。本机没有改输出格式，没有点「Options」，没有点「Convert with AI」，也没有再添加文件。

![上传样张后，文件名是 sample-jpg-to-png.jpg，显示 86 KB · JPG Image，右侧默认是 JPG → PNG，底部写着 1 file ready to convert，按钮是「Convert」](./01-ready.png)

点「Convert」后，页面变成完成状态。完成后，左侧有绿色的「FINISHED」，下面写着 `sample-jpg-to-png.png · 87 KB`，右侧是黑色按钮「Download」。底部左侧变成「Done」。本机点了「Download」，文件直接下载，没有要求登录或付费。本机保存的文件名是 `sample-jpg-to-png.png`。顶栏仍然有「Sign in」和「Sign up」。

![完成页标着 FINISHED，文件名是 sample-jpg-to-png.png，显示 87 KB，按钮是「Download」，底部是 Done](./02-finished.png)

## 这次结果怎么样

下载没有要求登录或付费，得到的是一份 `.png` 文件。本机打开后，宽高仍是 800×600。格式是 PNG，色彩模式是 RGB，没有透明通道（不是带透明通道的 RGBA）。把这份 PNG 和原 JPG 解码后的画面逐像素对照，800×600 的每个像素都相同，没有因为转成 PNG 而出现透明底，画面也没有因此变得更清晰。

按文件字节数，原 JPG 是 88310 字节，下载的 PNG 是 88846 字节，大了 536 字节。页面上写的是 86 KB 和 87 KB，和本机打开后的字节数一致。体积变化只是这一张样图、这一次转换的观察。

图上的色块、渐变线和中文「JPG 转 PNG 测试图 2026-12-07」都还在。这只是这一份自建样张的结果，换一张照片，体积和预览观感未必相同。

## 常见问题

**会不会自动变清晰？** 不会因为转成 PNG 就自动变清晰。这一次没有额外的放大步骤，尺寸仍是 800×600，解码后的画面和原 JPG 相同。

**会不会变成透明底？** 这一次没有。源图是普通 JPG，本身没有透明通道；转完的 PNG 也是 RGB，没有透明通道，白底没有自动变透明。如果目的是去掉背景、做成透明底，不能靠这一步，请看已经上线的[免登录在线抠图：用 iLoveIMG 把背景换成透明底（实测）](https://www.mmfei.com/2026/11/免登录在线抠图iloveimg/)。

**文件会变大吗？** 这一次从 88310 字节变成 88846 字节，大了 536 字节。换一张图，结果未必相同。

**一定要登录或付费吗？** 这一次不用。顶栏有「Sign in」「Sign up」「Pricing」，但转换和下载都没有要求必须使用。以后页面规则可能会变，以当时页面为准。

**能不能用 iLoveIMG、Convertio 或 Ezgif？** iLoveIMG 的相关入口当天是 404，没有测。Convertio 和 Ezgif 这一次也没有上传。

**和已上线的「WebP、PNG 转 JPG」是同一篇吗？** 不是。那一篇是 WebP 或 PNG 转成 JPG，本文是 JPG 转成 PNG，方向相反。对照请看已上线的[WebP、PNG 转 JPG 免费在线：用网页工具转成普通照片格式（实测）](https://www.mmfei.com/2026/12/webp与png转jpg免费在线iloveimg/)。

**文件会去哪？** 上传后会到对方的服务器。不要上传证件、未公开照片或内部材料。CloudConvert 的具体存储和删除规则，以它当时的说明为准。

## 替代方案

- 如果只要把普通 JPG 转成 PNG，可以按本文的 CloudConvert 步骤先转一份，再在本机核对宽高和体积。
- 如果需要透明背景，请看前面已上线的「免登录在线抠图」一文，不要用这篇的步骤指望白底自动变透明。
- 需要把 PNG 或 WebP 转成更通用的 JPG，请看已上线的「WebP、PNG 转 JPG」一文，不要用这篇的步骤反着套。

## 隐私与安全

样张是自建的测试图。真正使用时，上传就等于把文件交给该网站处理。含证件、人脸、住址或未公开内容的图片，不要用这类网页工具。CloudConvert 的具体存储和删除规则，以它当时的说明为准。

