# 在线压缩视频：用网页工具把短视频体积压小（实测）


手里是一段短视频，想先压小再发送或上传，但不想先装软件，也不想为转一次去注册。这篇按本机实测，走通 FreeConvert 的网页版「Video Compressor」：不用登录，不用付费，上传一份自建的 10 秒测试短视频，就能下载到体积更小的结果。下载后必须自己打开核对能不能播放、时长和画面还在不在，不能只看网页上的「Saved」。

已经上线的[视频转 GIF 免费在线：用网页工具把短视频做成动图（实测）](https://www.mmfei.com/2026/12/视频转gif免费在线ezgif/)写的是把视频做成动图。本文是另一件事：还是视频，只是把体积压小。

测试时间是 2026 年 12 月 6 日 09:39–09:49（曼谷时间）。样张 `sample-testsrc-720p.mp4` 是我们自己做的彩色测试图案加 440Hz 提示音，2,662,959 字节，时长 10.000 秒，画面 1280×720、25 帧，视频是 H.264，大约 1995 kb/s，音轨是 AAC、44100 Hz、单声道。没有真人出镜，没有人声，也没有用别人的视频。

## 结论速查

1. 打开 [FreeConvert Video Compressor](https://www.freeconvert.com/video-compressor)，点「Choose Files」，选一段要压小的短视频。
2. 上传后，本机看到默认是 H.264、按原体积的 60% 作为目标，没有改，也没有选付费档。然后点「Compress Now!」。
3. 完成页出现「Saved 43%」和「Download」后，把文件保存下来。再用本机播放器打开，看能不能播放、时长和画面。不要只看网页。
4. 本机又用同一份样张，在 [Clideo 在线视频压缩](https://clideo.com/zh/compress-video) 和 [Ezgif Video compressor](https://ezgif.com/video-compressor) 各走了一遍对照，这一次也都下载到了文件。Clideo 默认「基础」档的成片右下角有「clideo.com」水印。

![FreeConvert「Video Compressor」落地页，主按钮是「Choose Files」，写着 Max file size 1GB](./01-freeconvert-landing.png)

## 适合谁

- 手里是一段短视频，想先压小再发送或上传的人；
- 不想先装软件、也不想为压一次去注册的人；
- 需要先用一份不重要的文件，确认下载下来还能播放的人。

文件会上传到对方的服务器。含真人、未公开谈话或别人画面的视频，先想清楚要不要上传。也不要拿别人的影视或平台视频来试。

## 用到的工具和费用

- 主测工具：[FreeConvert Video Compressor](https://www.freeconvert.com/video-compressor)
- 对照工具：[Clideo 在线视频压缩](https://clideo.com/zh/compress-video)、[Ezgif Video compressor](https://ezgif.com/video-compressor)（从 `/optimize-video` 打开当天会跳到这个地址）
- 三家全程都没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求必须登录。
- FreeConvert 打开后，浏览器标题是「Video Compressor | Reduce Video File Size Online」，页面大标题是「Video Compressor」。主按钮是「Choose Files」。上传区写着「Max file size 1GB. Sign Up for more」。顶栏有「Log In」「Sign Up」「Pricing」，页脚有「Upgrade Now」。完成页原文写着：转换后的文件会在 8 小时后自动删除，请先下载。本机没有点登录或升级。
- Clideo 打开后，浏览器标题是「在线视频压缩工具 — Clideo」，大标题是「压缩视频」。主按钮是「选择文件」。页面写着「大小可达500 MB，完全免费」。顶栏有「登录」「注册」「定价」。FAQ 原文写过：无需注册也可以压缩，但高级用户可享受最佳预设、更大文件限制，并且没有水印。这是页面自己的写法；本机用默认「基础」档下载到的文件里，实际看到了水印，所以不把「没有水印」写成承诺。
- Ezgif 打开 `/optimize-video` 后跳到 `https://ezgif.com/video-compressor`，浏览器标题是「Online Video Compressor」。页面写着最大 200MB，上传的文件会在 1 小时后自动删除。FAQ 原文写着「Yes, 100% free: no watermarks, no signup, no limits。」同样只作记录，以这一次抽帧有没有水印为准。
- 这是当天操作时的情况，以后如果改了规则，以当时页面为准。

## 实际怎么操作

### 先用 FreeConvert

打开上面的 FreeConvert 地址，点「Choose Files」，选中样张 `sample-testsrc-720p.mp4`。上传后，页面显示文件名和 2.54 MB，输出默认是 MP4。本机看到的默认选项是：Video Codec 为 H.264 - CPU；Compression Method 为按目标体积百分比；Select Target Size 是 60%。本机没有改这些默认项，也没有勾选「兼容旧设备」，没有上传字幕，没有点 Upgrade 或 Sign Up，直接点了「Compress Now!」。

![上传样张后，FreeConvert 显示 2.54 MB，默认目标约 60%，按钮是「Compress Now!」](./02-freeconvert-uploaded.png)

完成后进入下载页，绿色标签写着「Saved 43%」，有「Download」按钮。这一次完成页没有写出精确的新体积数字，也没有看到水印声明。本机点了「Download」，没有要求登录或付费。浏览器建议的文件名仍是原来的名字，本机另存为 `freeconvert-result.mp4`，没有覆盖样张。本机保存的大小是 1,495,263 字节。

![完成页写着 Saved 43%，有 Download 按钮](./03-freeconvert-finished.png)

### 再用 Clideo 对照

本机另外打开 [Clideo 的在线视频压缩](https://clideo.com/zh/compress-video)。页面大标题是「压缩视频」，主按钮是「选择文件」。第一次上传时，进度停在 0%，站点还短暂打不开；刷新后再次上传才成功。这只是这一次的情况，不写成一定稳定。

![Clideo「压缩视频」落地页，主按钮是「选择文件」](./04-clideo-landing.png)

上传成功后，页面显示原片 2.54 MB。默认选中「基础」（文案是中等文件大小，高质量），当时预期大小显示 1.98 MB（-22%）。另有「加粗」，以及带 PRO 标记的「极佳」。本机没有选「极佳」，也没有点付费。音频轨道默认是「压缩」。本机点了「压缩」。

![上传后默认选中「基础」档，未选择带 PRO 的「极佳」](./05-clideo-uploaded.png)

完成页原文写着：「我们将您的文件压缩了20%。文件大小从2.54 MB变为2.05 MB。」右侧可以下载，同时有醒目的「移除水印」按钮。本机只点了「下载」，没有点「移除水印」，也没有登录。本机保存为 `clideo-result.mp4`，大小是 2,150,188 字节。完成页预览右下角已经能看见「clideo.com」；下载后抽帧确认，这几个字已经烧进画面，不是只出现在网页播放器上。

![Clideo 完成页写着压缩了 20%，并从 2.54 MB 变为 2.05 MB，另有「移除水印」按钮](./06-clideo-finished.png)

### 再用 Ezgif 对照

本机还打开了 https://ezgif.com/optimize-video ，当天跳到 [Ezgif Video compressor](https://ezgif.com/video-compressor)。上传同一份样张后，页面写着：`File size: 2.54MiB, width: 1280px, height: 720px, type: mp4 (video), length: 00:00:10.00`。默认分辨率是 720p（1280x720），视频码率 1400 kbps（页面写原片 2000 kbps 的 70%），音频是拷贝原音轨，输出是 MP4。本机没有改这些默认项，点了「Recompress video!」。

![Ezgif 上传后显示 2.54MiB、1280×720、10 秒，默认码率 1400 kbps](./08-ezgif-uploaded.png)

完成后，页面写着结果是 1.83MiB（-28.01%），宽高仍是 1280×720，时长仍是 10 秒。本机点了「Save」，没有要求登录或付费。浏览器建议的文件名里带有 ezgif.com-video-compressor，本机另存为 `ezgif-result.mp4`，大小是 1,917,045 字节。

![Ezgif 完成页显示结果 1.83MiB，减少 28.01%](./09-ezgif-finished.png)

## 这次结果怎么样

三家当天都能下载到视频，都没有要求登录或付费才能下载。本机用 ffprobe 和 ffmpeg 核对字节数、时长、分辨率和能否完整解码，并抽帧看画面；没有用「画质不变」代替测量。

| 文件 | 字节数 | 相对原片 | 时长 | 分辨率 | 视频码率（大约） | 画面水印 |
| --- | ---: | --- | --- | --- | --- | --- |
| 原片 | 2,662,959 | — | 10 秒 | 1280×720 | 1995 kb/s | 无 |
| FreeConvert | 1,495,263 | 少 1,167,696 字节（约 -43.85%） | 10 秒 | 1280×720 | 1063 kb/s | 抽帧未见站点水印 |
| Clideo | 2,150,188 | 少 512,771 字节（约 -19.26%） | 10 秒 | 1280×720 | 1585 kb/s | 右下角有白色「clideo.com」 |
| Ezgif | 1,917,045 | 少 745,914 字节（约 -28.01%） | 10 秒 | 1280×720 | 1398 kb/s | 抽帧未见画面水印 |

三份结果都可以完整解码，时长仍是 10 秒，分辨率没有下降，测试图案仍能看出来，音轨也还在。体积都比原片小，没有反而变大。页面上的「Saved 43%」「2.54 MB 变为 2.05 MB」「1.83MiB（-28.01%）」和本机测到的数字大致对应。

必须分开说的是水印：Clideo 默认「基础」档的成片，右下角有烧进去的「clideo.com」。完成页虽然有「移除水印」，本机没有点，也不知道点了以后要不要登录或付费。Ezgif 的建议文件名和文件元数据里有 ezgif.com，但抽帧没有在画面上看到站点水印。FreeConvert 这一次抽帧也没有看到画面水印。这些都只对这一次、这一份样张有效。

这只是这一份 10 秒自建测试短视频、这一次默认选项的观察。换一段更长、更复杂或已经压过的视频，体积变化未必相同。也不能据此说一定能压进某个邮箱或某个 App 的上限。

## 常见问题

**会不会画质不变？** 不知道，也不承诺。这一次三份结果的分辨率都还是 1280×720，测试图案仍能看出来，但视频码率都下降了。不同内容、不同档位，观感可能不一样。

**一定没有水印吗？** 不一定。这次 Clideo 默认「基础」档的下载文件里就有「clideo.com」水印。不要只看页面上的「免费」或「无水印」宣传，下载后要自己打开看。

**一定要登录或付费吗？** 这一次三家用默认免费档都能下载。Clideo 的「极佳」带 PRO 标记，本机没有测。以后页面规则可能会变，以当时页面为准。

**和做成 GIF、取出音频是一回事吗？** 不是。做成动图、从视频里取声音，都是另一件事。本文只压缩体积，结果仍是视频。

**文件会去哪？** 上传后会到对方的服务器。FreeConvert 写过 8 小时后自动删除；Ezgif 写过 1 小时后删除。不要上传含真实人物、谈话或未公开内容的视频。

## 替代方案

- 如果只要把视频做成动图，请看已上线的[视频转 GIF 免费在线](https://www.mmfei.com/2026/12/视频转gif免费在线ezgif/)。
- 如果更在意有没有画面水印，这一次 FreeConvert 和 Ezgif 的抽帧里没有看到站点水印；Clideo 默认档有水印。换一天、换一个文件，结果未必相同，仍要自己打开核对。
- 本机没有测手机 App，也没有测电脑上的播放器自带压缩。

## 隐私与安全

样张是虚构的测试图案和提示音。真正使用时，上传就等于把整段视频交给该网站处理。含真人肖像、谈话或未公开内容的视频，不要用这类网页工具。各站的具体存储和删除规则，以它们当时的说明为准。

