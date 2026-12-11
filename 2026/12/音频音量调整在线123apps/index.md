# 音频音量调整在线：用网页工具把音频声音调大或调小并下载（实测）


一段录音声音太小，听起来费劲；或者声音太大，播放时刺耳。想在网页上把音量调大或调小再保存，可以不用装软件。这篇按本机实测，走通 123apps 的「Volume Changer」：不用注册，不用付费，上传音频，拖动音量滑块，点 Save 下载。下载后要自己听一遍，并用本机核对音量变化。

已经上线的[在线裁剪音频：用网页工具把音频剪成需要的片段（实测）](https://www.mmfei.com/2026/12/在线裁剪音频免费mp3cut/)是剪掉多余部分，不改音量。本文是另一件事：长度不变，只改声音大小。

测试时间是 2026 年 12 月 11 日上午（曼谷时间）。样张 sample-tone-3s.mp3 是我们自己生成的 3 秒 440 Hz 正弦波，48944 字节，MP3，44100 Hz，单声道，约 3.03 秒。没有真人录音，也没有别人的音乐。

## 结论速查

1. 打开 [123apps Volume Changer](https://mp3cut.net/change-volume)，点「Choose File」，选中音频。
2. 拖动下方的音量滑块。默认读数是 0；往右是调大，读数显示成 +百分比；往左是调小，显示成 -百分比。
3. 格式保持 mp3，点「Save」，再在保存页点「Save」下载。
4. 在本机听一遍下载的文件，确认声音大小合适、时长没变。

## 适合谁

- 录音声音太小，想调大后再发给别人或存档的人；
- 音频声音太大，想调小一点的人；
- 不想装音频编辑软件，只想在网页上调一次音量的人。

## 用到的工具和费用

- 主测工具：[123apps Volume Changer](https://mp3cut.net/change-volume)
- 全程没有登录，没有注册，没有填邮箱，也没有付款。下载没有要求登录。右上角有「Sign In」，但不影响使用。
- 浏览器标题是「Volume Changer - Increase or decrease loudness online」，页面主标题是「Change Volume」，副标题是「Increase and decrease the volume of audio files」。本次界面是英文。
- 页面写着「Free to Use」「Our app allows you to change volume settings for free. In addition to that, it doesn't feature any ads, email spam, or unlockable limitations.」不过本次页面顶部确实显示了一条 Google Ads 广告，并有「Remove Ads」。
- 页面「Safe and secure」一段写着：「Although you upload your files into our online audio tools, no need to worry about privacy. We use SSL certificates to create an encrypted channel between the user and the server.」这说的是传输加密，页面这一段没有写文件多久删除。
- 这是当天看到的说法，以后如果改了，以当时页面为准。

## 实际怎么操作

打开上面的地址，点「Choose File」选中 sample-tone-3s.mp3。进入编辑器后，左上显示文件名 sample-tone-3s.mp3，时长 00:03.0。下方是音量滑块，右侧读数默认是 0，滑块在中间。旁边是格式「mp3」和按钮「Save」。

![上传样张后的编辑器，音量滑块在中间，读数为 0](./02-uploaded.png)

第一次调大：把滑块往右拖到大约三分之二处，读数变成「+100%」。这个读数是百分比，不是分贝。格式保持 mp3（下拉里还有 m4a、m4r、flac、wav，本次没选）。

![滑块向右，读数显示 +100%，格式为 mp3，右侧是 Save](./03-louder.png)

点「Save」后出现保存页，提示「The file will be saved to your Downloads folder.」。再点「Save」，下载到 sample-tone-3s (mp3cut.net).mp3。

第二次调小：在保存页点「Back」回到编辑器，把滑块往左拖到大约六分之一处，读数变成「-50%」。格式仍是 mp3，按同样步骤保存，下载到 sample-tone-3s (mp3cut.net) (1).mp3。因为文件名重复，浏览器自动加了 (1)。

![滑块向左，读数显示 -50%](./04-quieter.png)

## 这次结果怎么样

| 文件 | 滑块读数 | 平均音量 | 峰值音量 | 时长 | 字节 |
| --- | --- | --- | --- | --- | --- |
| 原文件 sample-tone-3s.mp3 | 0 | -21.5 dB | -18.5 dB | 3.03 秒 | 48944 |
| 调大后 | +100% | -15.9 dB | -12.9 dB | 3.03 秒 | 48944 |
| 调小后 | -50% | -28.0 dB | -24.9 dB | 3.03 秒 | 48944 |

音量是本机测量的，不是网页显示的。调大那份平均音量比原来高约 5.6 dB，调小那份低约 6.5 dB。三个文件都是 MP3、44100 Hz、单声道，时长都是约 3.03 秒。

读数的意思可以这样理解：「+100%」大约是把声音幅度放大到原来的 2 倍，「-50%」大约是降到原来的一半。这是根据读数和测量结果作的说明，页面本身没有写换算关系。

这只是这一份 3 秒正弦波的结果。换成有人声的录音，或者把滑块拖到更极端的位置，效果可能不同。调得过大时可能出现破音，本次没有测最大位置，也不承诺不会失真。

## 常见问题

**滑块上的 +100% 是加 100 分贝吗？** 不是。读数带百分号，是百分比。

**调完音量，时长会变吗？** 这次两次都没变，仍是约 3.03 秒。

**能保存成其他格式吗？** 格式下拉里有 m4a、m4r、flac、wav，本次只保存了 mp3。

**一定要登录或付费吗？** 这一次不用。以后如果规则变了，以当时页面为准。

**文件会去哪？** 页面写明文件会上传到它的在线音频工具，并用 SSL 加密传输。页面这一段没有写删除时间。不要上传含个人隐私、会议内容或他人声音的录音。

## 替代方案

- 如果要剪掉音频前后多余的部分，看已经上线的[在线裁剪音频](https://www.mmfei.com/2026/12/在线裁剪音频免费mp3cut/)。
- 其他音量调整网站本次没有实测，不写它们的步骤。

## 隐私与安全

上传到网页工具的文件会到对方的服务器。不要上传含个人隐私、未公开内容或他人声音的录音。演示请用自己做的、不含隐私的音频。

