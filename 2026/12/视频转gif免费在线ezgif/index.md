# 视频转 GIF 免费在线：用网页工具把短视频做成动图（实测）


要把一段很短的自制视频做成可循环播放的 GIF，可以用网页工具来做。这篇按本机实测，走通 Ezgif 的「MP4 video to GIF converter」：不用注册，不用付费，上传一份我们自己做的 4 秒色块短片，并下载到 GIF。下载后必须自己打开核对：画面会不会动，是不是还对应原来的文字和移动的色块。不要只看网页上出现了预览。

本文写的是「把短视频转成动图」，不是再压一遍视频，也不是从视频里抽音频。测试时间是 2026 年 12 月 4 日 09:50–09:55（曼谷时间）。样片是我们自己生成的，文件名是 `sample-color-blocks.mp4`，大小是 9156 字节，时长 4 秒，画面是 640×360，每秒 10 帧，一共 40 帧。画面是青蓝背景、白色文字「mmfei demo 2026-12-04」，以及一个从左往右移动的橙色方块。没有人脸，没有影视片段，也没有别人的视频。

## 结论速查

1. 打开 [Ezgif 的 MP4 video to GIF converter](https://ezgif.com/video-to-gif)，点「Choose File」选一段很短的自制视频，再点「Upload file!」。
2. 上传后核对面上的文件大小、宽高和时长。这一次默认是起始 0 秒、结束 4 秒、按宽度 640、帧率 10、编码器 ezgif-hq。再点「Convert to GIF!」。
3. 出现「Output GIF animation:」和「save」后，把文件保存下来。再用本机打开，看会不会循环播放，以及画面是否还对得上原片。
4. 本机又用同一份样片，在 [CloudConvert 的 MP4 to GIF](https://cloudconvert.com/mp4-to-gif) 和 [Convertio 的 MP4转GIF转换器](https://convertio.co/zh/mp4-gif/) 各走了一遍对照，两次都免登录下载到了 GIF。

![Ezgif「MP4 video to GIF converter」页面，主按钮是「Choose File」和「Upload file!」，并写着最大 200MB、上传文件 1 小时后删除](./01-ezgif-landing.png)

## 适合谁

- 只想把一段很短的自制视频做成可循环播放的 GIF，并且下载下来的人；
- 不想先装软件、也不想为转一次去注册的人；
- 下载后愿意自己打开核对，而不是只看网页预览的人。

文件会上传到对方的服务器。不要上传带人脸、影视片段、别人的视频，或含未公开内容的片子。本文没有测把做好的 GIF 发到微信、邮件或其他聊天软件。

## 用到的工具和费用

- 主测工具：[Ezgif 的 MP4 video to GIF converter](https://ezgif.com/video-to-gif)
- 对照工具：[CloudConvert 的 MP4 to GIF](https://cloudconvert.com/mp4-to-gif)、[Convertio 的 MP4转GIF转换器](https://convertio.co/zh/mp4-gif/)
- 三个工具全程都没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- Ezgif 打开后，页面大标题是「MP4 video to GIF converter」。主操作区写着「Choose, paste, or drag and drop a file here:」，按钮是「Choose File」和「Upload file!」。页面写着支持 MP4、WebM、AVI、MOV 等格式，「Max file size: 200MB. All uploaded files are automatically deleted 1 hour after upload.」落地页没有看到登录或注册按钮。页面四周有广告，还有「Buy me a coffee」和促销月费方案，本机都没有点。另有一个「Local processing」勾选项，默认没有勾上，本机保持默认，因此这一次是上传到对方服务器转换，没有测本地处理。
- CloudConvert 打开后，页面大标题是「MP4 to GIF Converter」，主按钮是「Select File」。右上角一直有「Sign in」和「Sign up」。落地页当时没有写文件大小上限或免费次数。本机没有点开「Sign in」「Sign up」或「Pricing」。
- Convertio 打开后，页面大标题是「MP4转GIF转换器」，下面写着「在线将MP4视频片段转换为GIF动图」。主按钮是「选择文件」，右侧默认是「MP4」到「GIF」。页面写着「1 GB 最大文件大小」，并提示注册可以改这个限制。右上角一直有「登录」和「注册」。本机没有点开它们，也没有用云盘导入。

![CloudConvert「MP4 to GIF Converter」页面，主按钮是「Select File」，右上角有「Sign in」「Sign up」](./04-cloudconvert-landing.png)

![Convertio「MP4转GIF转换器」页面，主按钮是「选择文件」，右上角有「登录」「注册」，并写着 1 GB 最大文件大小](./07-convertio-landing.png)

- 三家页面上都能看到推广或广告。这是当天操作时的情况，以后如果改了规则，以当时页面为准。

## 实际怎么操作

### 先用 Ezgif

打开上面的 Ezgif 地址，点「Choose File」，选中样片 `sample-color-blocks.mp4`，再点「Upload file!」。上传后，页面仍是「MP4 video to GIF converter」，上方出现这段视频的预览，能看见「mmfei demo 2026-12-04」和橙色方块。预览下面写着「File size: 8.94KiB, width: 640px, height: 360px, type: mp4 (video), length: 00:00:04.00」。默认起始时间是 0 秒，结束时间是 4 秒；尺寸是按宽度 640；帧率是 10（旁边写着 Max length: 30 seconds，Source FPS: 10）；编码器是 ezgif-hq；循环次数是 0，并注明 0 = loop forever。主按钮是「Convert to GIF!」。本机没有改这些默认值，也没有用裁切、加水印等其他按钮。

![上传样片后，Ezgif 显示预览和 File size: 8.94KiB、640×360、时长 4 秒，默认帧率 10、编码器 ezgif-hq，按钮是「Convert to GIF!」](./02-ezgif-uploaded.png)

点「Convert to GIF!」后，同一页出现「Output GIF animation:」，预览里仍是这行文字和橙色方块。下面写着「File size: 45.8KiB, width: 640px, height: 360px, frames: 40, type: gif, length: 00:00:04.00」，同一行右侧是「convert」和「more tools」。再下面有一句「We advise you to optimize the GIF to reduce file size!」，本机没有再做优化。下载是点预览下方工具栏里绿色的「Save」。本机保存的文件名是 `ezgif-result.gif`，大小是 46901 字节，和页面上的 45.8KiB 对得上。下载时没有要求登录或付费。

![完成区出现 Output GIF animation，显示 45.8KiB、640×360、40 帧、时长 4 秒，工具栏里有绿色的「Save」](./03-ezgif-finished.png)

### 再用 CloudConvert 对照

本机另外打开 [CloudConvert 的 MP4 to GIF](https://cloudconvert.com/mp4-to-gif)。点「Select File」，选中同一份 `sample-color-blocks.mp4`。上传后，文件名是 `sample-color-blocks.mp4`，下面写着「8.9 KB MP4 Video」，右侧默认是 MP4 → GIF，还有「Options」。底部写着「1 file ready to convert」，红色按钮是「Convert」。本机没有点开「Options」，也没有用「Convert with AI」或「Add more files」。

![上传样片后，CloudConvert 显示 sample-color-blocks.mp4、8.9 KB MP4 Video，默认是 MP4 → GIF，按钮是「Convert」](./05-cloudconvert-uploaded.png)

点「Convert」后，出现绿色的「FINISHED」，文件名是 `sample-color-blocks.gif`，旁边写着 43 KB，右侧按钮是「Download」。点「Download」后得到文件，本机保存为 `cloudconvert-result.gif`，大小是 44211 字节。完成页只写了 43 KB，没有写宽高或帧率。顶栏仍然有「Sign in」和「Sign up」，下载没有要求必须登录或付费。

![完成页标着 FINISHED，文件名是 sample-color-blocks.gif，显示 43 KB，按钮是「Download」](./06-cloudconvert-finished.png)

### 再用 Convertio 对照

本机再打开 [Convertio 的 MP4转GIF转换器](https://convertio.co/zh/mp4-gif/)。点「选择文件」，选中同一份 `sample-color-blocks.mp4`。上传后，文件名是 `sample-color-blocks.mp4`，目标是 GIF，右侧写着 8.94 KB，红色按钮是「转换」。本机没有添加更多文件，也没有用 Gmail 一次导入。

![上传样片后，Convertio 显示 sample-color-blocks.mp4，目标是 GIF，体积 8.94 KB，按钮是「转换」](./08-convertio-uploaded.png)

点「转换」后，页面大标题变成「转换完成！」，下面写着「下载已转换的文件」。文件名是 `sample-color-blocks.gif`，右侧写着「GIF / 43.2 KB」，蓝色按钮是「下载」。页面还写着「文件将存储 24 小时。请前往我的文件以手动删除文件。」本机没有进入「我的文件」。点「下载」后得到文件，本机保存为 `convertio-result.gif`，大小是 44211 字节，和完成页上的 43.2 KB 对得上。右上角仍然有「登录」和「注册」，下载没有要求必须登录或付费。

![Convertio 完成页写着「转换完成！」，文件是 sample-color-blocks.gif，显示 GIF / 43.2 KB，按钮是「下载」](./09-convertio-finished.png)

需要记下的是：本机保存的 `cloudconvert-result.gif` 和 `convertio-result.gif` 都是 44211 字节，两个文件的 SHA256 也完全相同。这是这一次下载结果的事实，文章不据此推断两家是不是同一套转换程序。

## 这次结果怎么样

三个工具当天都可以免登录下载。本机把三份 GIF 都打开核对，确认画面会循环播放。

Ezgif 这份，本机保存的文件名是 `ezgif-result.gif`，大小是 46901 字节。打开后宽高是 640×360，一共 40 帧，时长 4 秒，每秒 10 帧，与完成页写的一致。第一帧和最后一帧里都能看到「mmfei demo 2026-12-04」；橙色方块从画面左侧移到了右侧，和原片的运动方向一致。这两帧画面里没有看到工具水印或广告条。Ezgif 网页四周本身有广告，那是网页上的，没有进到这份 GIF 里。

![本机打开 Ezgif 结果 GIF 的第一帧，能看到文字和左侧的橙色方块；这张图不是网站截图](./10-ezgif-local-first.png)

![同一份 Ezgif 结果的最后一帧，橙色方块已经移到右侧，文字还在](./11-ezgif-local-last.png)

CloudConvert 这份，本机保存的文件名是 `cloudconvert-result.gif`，大小是 44211 字节。本机打开后，同样是 640×360、40 帧、4 秒、每秒 10 帧；文字和橙色方块的移动也还在。完成页只写了 43 KB，这些宽高和帧数是本机打开后看到的，不是完成页上的原文。这份画面的青蓝背景有明显网点，观感和原片、以及上面 Ezgif 那份都不一样。画面里没有看到工具水印或广告条。

![本机打开 CloudConvert 结果 GIF 的第一帧，文字和橙色方块还在，背景有网点；这张图不是网站截图](./12-cloudconvert-local-first.png)

![同一份 CloudConvert 结果的最后一帧，橙色方块移到了右侧](./13-cloudconvert-local-last.png)

Convertio 这份，本机保存的文件名是 `convertio-result.gif`，大小是 44211 字节，和 CloudConvert 这份完全相同，所以打开后的宽高、帧数、画面也相同。完成页写的是 43.2 KB，没有写宽高或帧率。

这只是这一份 4 秒自建短片、这一次用默认设置转换的观察。不能写成和原片一模一样，也不能写成所有视频、所有时间都不会有水印。本文没有测把 GIF 发到聊天软件里会不会被压缩或加标记。

## 常见问题

**一定要登录或付费吗？** 这一次，Ezgif、CloudConvert 和 Convertio 都不用。以后页面规则可能会变，以当时页面为准。

**做好的 GIF 会不会带水印？** 这次打开三份下载结果，画面里都没有看到工具水印或广告条。这只对这一次样片有效，不要理解成这些网站以后都不会加。Ezgif 和 Convertio 的页面上有广告或推广，那是网页上的，不是印进 GIF 的内容。

**转出来会不会和原片一模一样？** 不会。同一份 4 秒样片，Ezgif 的结果是 46901 字节，CloudConvert 和 Convertio 的结果是 44211 字节，后两份背景还有明显网点，已经和原片不一样。

**能发到微信或其他聊天软件吗？** 本文没有测，不能写进去。

**可以转很长的视频吗？** 本文只用了 4 秒、9156 字节的样片。Ezgif 当天写着最大 200MB，并把单次转换时长上限和帧率写在一起：5 帧时最长 60 秒，10 帧时最长 30 秒。Convertio 当天写着最大 1 GB。CloudConvert 落地页当时没有写上限。更长或更大的文件，本文没有测。

**要不要改帧率或裁切？** 这一次 Ezgif 用的是上传后看到的默认值；CloudConvert 的「Options」没有点开，Convertio 的简易界面上没有再改这类选项。未改过的选项，不要写成已经核过。

**文件会去哪？** 上传后会到对方的服务器。Ezgif 写着上传文件在 1 小时后自动删除；Convertio 写着文件会存储 24 小时，并可到「我的文件」里手动删除。CloudConvert 当天的完成页没有看到类似说明。不要上传有隐私或版权顾虑的视频。

## 替代方案

- 如果只是把一段很短的自制视频做成 GIF，可以按本文的 Ezgif 步骤先做一次，再在本机打开核对。CloudConvert 和 Convertio 这次也能走通，可作为对照。
- 如果必须在本地转换、不想把文件传到网站，要用电脑上的软件自己做。本文没有测这些桌面软件的步骤。
- 需要从视频里提取音频、或只是压缩视频文件，都不是这篇的步骤，不要混用。

## 隐私与安全

样片是我们自己做的色块短片，只用于演示步骤。真正使用时，上传就等于把视频交给该网站处理。不要上传影视、别人的视频、带人脸或未公开内容的片子。Ezgif、CloudConvert 和 Convertio 的具体存储和删除规则，以它们当时的说明为准；本文只记录当天看见的原文，不代替对方的隐私政策。本文也不承诺转换后的画质、也不保证以后下载的结果都没有水印。

