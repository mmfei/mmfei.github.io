# 视频提取音频：用网页工具把短视频里的声音存成 MP3（实测）


手里是一段很短的视频，只想把里面的声音存成可以播放的 MP3，发给只要音频的人或留作备查，就需要先把音轨取出来。这篇按本机实测，走通 Ezgif 的网页版「Video to MP3」：不用注册，不用付费，上传一份自建的 4 秒短视频，就能下载到 MP3。下载后必须自己打开核对能不能播放、时长对不对，不能只看网页上的完成提示。

已经上线的[视频转 GIF 免费在线：用网页工具把短视频做成动图（实测）](https://www.mmfei.com/2026/12/视频转gif免费在线ezgif/)写的是把视频做成动图；[网页版音频转文字：用浏览器把短录音转成可核对的文字（实测）](https://www.mmfei.com/2026/12/网页版音频转文字whisper/)写的是把已有录音转成文字。本文是另一件事：只从视频里取出声音。三篇不是同一篇教程。

测试时间是 2026 年 12 月 6 日 09:29–09:38（曼谷时间）。主测样张 `sample-color-blocks-tone.mp4` 是我们自己做的，59538 字节，时长 4.000 秒，画面 640×360，视频是 H.264，音轨是 AAC、44100 Hz、单声道，大约 96 kb/s，内容是一段 440Hz 正弦提示音。没有真人出镜，没有人声，也没有用别人的视频或现成歌曲。另有一份更早的自建色块视频只有画面、没有音轨，没有用于主测。

## 结论速查

1. 打开 [Ezgif Video to MP3](https://ezgif.com/video-to-mp3)，点「Upload file!」或「Choose File」，选一段要取声音的短视频。
2. 上传后，本机看到 Audio Bitrate 默认是 192 kbps，没有改。然后点「Convert Video to MP3!」。
3. 出现输出文件后，点「Save」把 MP3 保存下来。再用本机播放器或系统自带的方式打开，看能不能播放、时长是否大致对应。不要只看网页。
4. 本机又用同一份样张，在 [CloudConvert 的 MP4 to MP3](https://cloudconvert.com/mp4-to-mp3) 和 [Convertio 的 MP4转MP3](https://convertio.co/zh/mp4-mp3/) 各走了一遍对照，这一次也都下载到了 MP3。不要把这一次的成功写成「以后一定能下载」。

![Ezgif「Video to MP3 Converter」落地页，主按钮是「Upload file!」，写着最大 200MB](./01-ezgif-landing.png)

## 适合谁

- 手里是一段短视频，只想把声音存成 MP3 的人；
- 不想先装软件、也不想为转一次音轨去注册的人；
- 需要先用一份不重要的文件，确认下载下来的音频真的能播放的人。

文件会上传到对方的服务器。含未公开谈话、会议录音或别人画面的视频，先想清楚要不要上传。也不要拿别人的影视或平台视频来试。

## 用到的工具和费用

- 主测工具：[Ezgif Video to MP3](https://ezgif.com/video-to-mp3)
- 对照工具：[CloudConvert MP4 to MP3](https://cloudconvert.com/mp4-to-mp3)、[Convertio MP4转MP3](https://convertio.co/zh/mp4-mp3/)
- 三家全程都没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- Ezgif 打开后，浏览器标题是「Video to MP3 Converter - Extract Audio Online」，页面大标题是「Video to MP3 Converter (Extract Audio Online)」。主按钮是「Upload file!」。页面写着最大 200MB，上传的文件会在 1 小时后自动删除；FAQ 原文写着「Yes, it is 100% free with no watermarks, no signups, and no hidden fees。」页头有「Sign up to unlock PRO」，本机没有点。落地页有展示广告，但不是必须付费才能选文件。
- CloudConvert 打开后，浏览器标题是「MP4 to MP3 | CloudConvert」，页面大标题是「MP4 to MP3 Converter」，主按钮是「Select File」。顶栏有「Sign in」「Sign up」「Pricing」，本机没有点。落地页当天没有写出具体的免费次数或大小上限。
- Convertio 打开后，浏览器标题是「在线将MP4转换为MP3 — Convertio」，大标题是「MP4转MP3转换器」，副标题是「在线从MP4视频中提取音频并保存为MP3」。主按钮是「选择文件」，并写着「放置文件在这里. 1 GB 最大文件大小 或者 注册」。顶栏有「登录」「注册」「定价」，本机没有点。完成页写着文件将存储 24 小时。
- 这是当天操作时的情况，以后如果改了规则，以当时页面为准。

## 实际怎么操作

### 先用 Ezgif

打开上面的 Ezgif 地址，点「Upload file!」，选中样张 `sample-color-blocks-tone.mp4`。上传后，页面写着：`File size: 58.14KiB, width: 640px, height: 360px, type: mp4 (video), length: 00:00:04.00`。下面的 Audio Bitrate 默认是「192 kbps (standard / recommended)」，可选 128 / 192 / 256 / 320 kbps。本机没有改这项，也没有打开 Local processing。

![上传样张后，Ezgif 显示 58.14KiB、640×360、时长 4 秒，码率默认 192 kbps，按钮是「Convert Video to MP3!」](./02-ezgif-uploaded.png)

本机第一次点转换时，按钮已经被页面设成不可用，转换没有开始。随后重新打开同一份刚上传的结果页，按钮恢复可点，码率仍是默认 192 kbps，再点「Convert Video to MP3!」。

完成后，页面写着 `File size: 95.91KiB (+64.96%), length: 00:00:04.05, type: mp3`，并出现播放器和「Save」。另有原文提醒：不要直接链到这个临时文件，请下载保存；文件会在 1 小时后从服务器删除（若被多个 IP 访问，也可能更早）。本机点了「Save」，没有要求登录或付费。浏览器建议的文件名带有 ezgif.com，本机保存为 `ezgif-result.mp3`，大小是 98214 字节。

![完成页显示输出是 95.91KiB 的 mp3，时长 00:00:04.05，有 Save 按钮](./03-ezgif-finished.png)

这一次 Ezgif 下到的 MP3，比原来的整段视频还大。原因是默认码率 192 kb/s，高于样张音轨大约 96 kb/s 的 AAC。取声音并不等于文件一定会变小。

### 再用 CloudConvert 对照

本机另外打开 [CloudConvert 的 MP4 to MP3](https://cloudconvert.com/mp4-to-mp3)。页面大标题是「MP4 to MP3 Converter」，主按钮是「Select File」。本机选中同一份样张。

![CloudConvert「MP4 to MP3 Converter」页面，主按钮是「Select File」，右上角有「Sign in」「Sign up」](./04-cloudconvert-landing.png)

上传后，卡片上是 `sample-color-blocks-tone.mp4`，显示「58 KB · MP4 Video」，默认是 MP4 → MP3。底部有「Convert with AI」「Add more files」和红色「Convert」。本机没有点「Convert with AI」，也没有改选项，直接点了「Convert」。

![上传后显示 58 KB 的 MP4，默认转为 MP3，按钮是「Convert」](./05-cloudconvert-uploaded.png)

完成后出现「FINISHED」，下面写着 `sample-color-blocks-tone.mp3  · 37 KB`，按钮是「Download」。本机点了「Download」，没有要求登录或付费。本机保存为 `cloudconvert-result.mp3`，大小是 38123 字节。

![完成页标着 FINISHED，文件是 37 KB 的 mp3，按钮是「Download」](./06-cloudconvert-finished.png)

### 再用 Convertio 对照

本机还打开了 [Convertio 的 MP4转MP3](https://convertio.co/zh/mp4-mp3/)。页面大标题是「MP4转MP3转换器」。右侧设置当天默认是：固定码率 (CBR)、码率「自动」、声道「自动 (无更改)」。本机没有改这些设置，点「选择文件」，选中同一份样张。

![Convertio「MP4转MP3转换器」页面，按钮是「选择文件」，并写着 1 GB 最大文件大小](./07-convertio-landing.png)

上传后，卡片上是 `sample-color-blocks-tone.mp4`，标着「准备好」和「58.1 KB」，目标格式是 MP3。本机没有改选项，点了「转换」。

![上传后 Convertio 显示 58.1 KB、准备好，目标是 MP3，按钮是「转换」](./08-convertio-uploaded.png)

转换过程中，后台有一个进度接口返回 403，但页面仍进入完成页，写着「转换完成！」，文件是 `sample-color-blocks-tone.mp3`，「MP3 / 37.3 KB」，按钮是「下载」，并写着「文件将存储 24 小时。」本机点了「下载」，没有出现登录或付费挡板，文件保存下来。本机保存为 `convertio-result.mp3`，大小是 38227 字节。

![Convertio 完成页写着「转换完成！」，文件是 37.3 KB 的 MP3，按钮是「下载」](./09-convertio-finished.png)

## 这次结果怎么样

三家当天都能下载到 `.mp3` 文件，都没有要求登录或付费。本机用 ffprobe / ffmpeg 核对格式、时长、采样率和是否静音，并用频谱看主峰频率；没有用「好听」「无损」这类主观判断代替测量。

| 文件 | 字节数 | 格式 | 采样率 / 声道 | 码率（大约） | 容器时长 | 能否解码 | 主峰 |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| 样张 tone.mp4 的音轨 | （整文件 59538） | AAC | 44100 Hz / 单声道 | 96 kb/s | 4.000 秒 | 能 | 440.0 Hz |
| Ezgif 的 MP3 | 98214 | MP3 | 44100 Hz / 单声道 | 192 kb/s | 4.05 秒 | 能 | 440.0 Hz |
| CloudConvert 的 MP3 | 38123 | MP3 | 44100 Hz / 单声道 | 75 kb/s | 4.05 秒 | 能 | 440.0 Hz |
| Convertio 的 MP3 | 38227 | MP3 | 44100 Hz / 单声道 | 75 kb/s | 4.05 秒 | 能 | 440.0 Hz |

三份结果都可以解码播放，不是静音，时长和样张大致对应（MP3 容器常见会稍长到约 4.05 秒）。主峰都是 440.0 Hz，和样张里的提示音一致。开头没有多出来的提示段，也没有测到另一段明显不同的主导频率。页面上也没有写「已加入广告音或水印音」。Ezgif 的 MP3 在 ID3 标签里写了 `encoded_by=ezgif.com`，这是元数据署名，不是测到了附加音轨。

CloudConvert 和 Convertio 在未改选项时，默认码率明显低于 Ezgif 的 192 kb/s，所以文件也更小。这只说明各站默认不一样，不能写成谁「更无损」。

这只是这一份 4 秒自建短视频、这一次转换的观察。换一段有人声、有背景音乐或更长的视频，结果未必相同。如果原视频本身没有音轨，提取结果可能是失败或静音，不要把那种情况写成已经取到了声音。

## 常见问题

**一定能变小吗？** 不一定。这次 Ezgif 默认 192 kb/s，下到的 MP3 比原来的整段视频还大。CloudConvert 和 Convertio 默认大约 75 kb/s，文件更小。要以下载后的实际字节数为准。

**会不会无损？** 没有承诺无损。三家给出的都是 MP3，而且默认码率也不一样。本机只核验能解码、不是静音、时长和主频大致对应。

**一定要登录或付费吗？** 这一次三家都不用。以后页面规则可能会变，以当时页面为准。

**这和做成 GIF、转成文字是一回事吗？** 不是。做成 GIF 是动图；把录音转成文字是另一篇已经上线的教程。本文只取声音。

**文件会去哪？** 上传后会到对方的服务器。Ezgif 写过 1 小时后自动删除；Convertio 写过生成的文件将存储 24 小时。不要上传含真实谈话、未公开会议或别人肖像的视频，也不要使用别人的影视或平台视频。

## 替代方案

- 如果只要把视频做成动图，请看已上线的[视频转 GIF 免费在线](https://www.mmfei.com/2026/12/视频转gif免费在线ezgif/)。
- 如果手里已经是录音，只想转成文字，请看[网页版音频转文字](https://www.mmfei.com/2026/12/网页版音频转文字whisper/)。
- 也可以先按本文取出 MP3，再决定要不要另做转写；不要把两步写成同一次操作。
- 本机没有测手机 App，也没有测电脑上的播放器自带导出。

## 隐私与安全

样张是虚构的色块和提示音。真正使用时，上传就等于把整段视频交给该网站处理。含真实谈话、会议、肖像或未公开内容的视频，不要用这类网页工具。各站的具体存储和删除规则，以它们当时的说明为准。

