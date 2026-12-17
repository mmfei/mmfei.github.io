# 视频倒放在线：用网页工具把短视频倒过来播放并下载（实测）


想把一段短视频倒过来播放，又不想装剪辑软件，可以在网页上完成。这篇按本机实测，走通 Ezgif 的「Reverse video」：不用注册，不用付费，选中视频，点 Reverse video!，再点 Save 下载。下载后要自己看一遍：画面是不是倒过来了，声音有没有跟着倒。

已经上线的 [视频去掉声音在线：用网页工具去掉短视频里的声音并保留画面（实测）](https://www.mmfei.com/2026/12/视频去掉声音在线ezgif/)处理的是去掉声音。本文处理的是把画面倒过来播放，两者不要混为一篇。

测试时间是 2026 年 12 月 12 日上午（曼谷时间）。样片 sample-reverse-4s.mp4 是我们自己生成的 4 秒视频，47167 字节，640×360：前 2 秒是蓝底白字 START，后 2 秒是橙底黑字 END；声音前 2 秒是 440 Hz 正弦音，后 2 秒是 880 Hz 正弦音。没有真人、真实场景或别人的视频。

## 结论速查

1. 打开 [Ezgif Reverse video](https://ezgif.com/reverse-video)，选中视频，点「Load file!」。
2. 声音选项按需要勾选。本次三个选项都没勾，结果里的声音保持原来的顺序。
3. 点「Reverse video!」，等出现「Reversed video output:」。
4. 点「Save」下载，在本机播放，核对开头和结尾是否对调。

## 适合谁

- 想做一个倒放效果的短视频，又不想装软件的人；
- 只处理一两段小视频，想先用一段不重要的视频试一遍的人；
- 关心声音会不会跟着倒放的人。

## 用到的工具和费用

- 主测工具：[Ezgif Reverse video](https://ezgif.com/reverse-video)
- 全程没有登录，没有注册，也没有付款。下载没有要求登录。
- 浏览器标题是「Online Reverse Video tool」。页面说明原文：「This tool is 100% free to use, without watermarks.」
- 本次打开页面时，「Local processing」默认已经勾选，我们没有改动。页面原文：「The file will be processed locally in your browser. File size is unlimited.」上传后标题显示「Reverse video [local mode]」，横幅写着：「Local processing mode: Files are processed directly in your browser without being uploaded to the server.」
- 页面说明里另有：「Upload a video file (up to 200 MB size)」「All uploaded files are automatically deleted 1 hour after upload.」后一句是不勾选 Local processing、上传到服务器时的说明。本次在本地处理，没有测上传到服务器的方式。
- 这是当天看到的说法，以后如果改了，以当时页面为准。

## 实际怎么操作

打开上面的地址。上传区写着「Choose, paste, or drag and drop a file here:」，按钮是「Load file!」。Local processing 默认已勾选。

![Ezgif Reverse video 落地页，Local processing 默认勾选](./01-landing.png)

选中 sample-reverse-4s.mp4，点「Load file!」。文件信息显示「File size: 46.06KiB, width: 640px, height: 360px, type: mp4 (video), length: 4s」。预览开头是蓝底 START。

![上传后显示 Reverse video [local mode]，文件 640px × 360px，length 4s](./02-uploaded.png)

声音选项有三个：「reverse sound」「mute sound」「run to the end and reverse back to the start (boomerang)」。本次三个都没有勾选。输出格式保持默认「Copy original」。

点「Reverse video!」。处理中出现「Initializing FFmpeg WebAssembly...」。完成后出现「Reversed video output:」，结果信息是「File size: 65.99KiB (+43.27%), width: 640px, height: 360px, type: mp4 (video), length: 4.02s」。播放器开头的画面是橙底 END。

![倒放完成后显示 Reversed video output，开头画面为橙底 END，下方有 Save](./03-result.png)

点「Save」，文件直接下载。下载的文件名是 sample-reverse-4s-ezgif.com-reverse-video.mp4，67577 字节。

## 这次结果怎么样

| 项目 | 原视频 | 倒放后 |
| --- | --- | --- |
| 格式 | MP4，H.264，AAC 单声道 | MP4，H.264，AAC 单声道 |
| 画面尺寸 | 640×360 | 640×360 |
| 时长 | 4.00 秒 | 视频 4.00 秒 |
| 字节 | 47167 | 67577 |
| 0.5 秒处画面 | 蓝底 START | 橙底 END |
| 3.5 秒处画面 | 橙底 END | 蓝底 START |
| 前半段声音 | 440 Hz | 440 Hz |
| 后半段声音 | 880 Hz | 880 Hz |

画面确实倒过来了：结果开头是原来的结尾 END，结尾是原来的开头 START。

![倒放结果 0.5 秒处抽帧，橙底 END](./frame-0.5s.png)

![倒放结果 3.5 秒处抽帧，蓝底 START](./frame-3.5s.png)

声音没有跟着倒放。本机检测结果里前半段仍是 440 Hz、后半段仍是 880 Hz，和原视频顺序一样。这和本次没有勾选「reverse sound」一致。如果希望声音也倒过来，需要勾选「reverse sound」后再处理；这一项本次没有测。

体积从 47167 字节变成 67577 字节，变大了。本机没有进一步分析原因。

这只是这一段 4 秒样片的结果。换成更长、有人声或格式不同的视频，效果可能不同，要以下载后自己播放核对的结果为准。

## 常见问题

**倒放后声音也会倒过来吗？** 本次没有。三个声音选项都没勾，声音保持原来的顺序。页面提供「reverse sound」选项，本次没有测。

**时长会变吗？** 这次视频时长仍是 4.00 秒。

**一定要登录或付费吗？** 这一次不用。页面写 100% free，没有水印。以后如果规则变了，以当时页面为准。

**文件会上传吗？** 本次 Local processing 默认勾选，页面写明在浏览器本地处理，不上传到服务器。如果不勾选，文件会上传到 Ezgif，页面写上传的文件在 1 小时后自动删除。

## 替代方案

- 如果只想去掉视频里的声音，看已经上线的 [视频去掉声音在线](https://www.mmfei.com/2026/12/视频去掉声音在线ezgif/)。
- 手机或电脑上的剪辑软件通常也有倒放功能，本次没有测。

## 隐私与安全

如果取消 Local processing，视频会上传到 Ezgif 的服务器。不要上传含个人隐私、家人或他人面孔、未公开内容的视频。演示请用自己做的、不含隐私的视频。

