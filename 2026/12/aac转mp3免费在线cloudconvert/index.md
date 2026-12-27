# AAC 转 MP3 怎么弄：用 CloudConvert 免费在线转换，默认设置实测


手机录音、直播回放或视频里提取出来的音频，常是 `.aac` 格式。电脑和手机大多能播，但放到车载 U 盘、旧款 MP3 播放器或一些办公软件里，有时会识别不到。转成通用的 MP3 是最省事的办法。

测试时间是 2026 年 12 月 27 日上午（曼谷时间）。样例是自己生成的单声道测试音（`sample.aac`，44.1 kHz、162,411 字节、标称约 10.67 秒），不涉及音乐版权。

## 结论速查

1. 打开 [CloudConvert 的 AAC to MP3 页面](https://cloudconvert.com/aac-to-mp3)，选择本地的 `.aac` 文件。
2. 确认转换方向为 `AAC → MP3`；如果对音质敏感，先点「Options」手动指定较高码率（默认不会按原码率照搬）。
3. 点右下角红色的「Convert」，等状态变成绿色「FINISHED」。
4. 点「Download」把 `.mp3` 保存到电脑。

## 适合谁

- 手里有几段 `.aac` 录音或配音，需要改成 `.mp3` 放进 PPT、剪辑软件或车载 U 盘的人；
- 偶尔转换少量音频，不想安装格式工厂或桌面转码工具的人。

## 工具和费用

本次没有登录，也没有付款，页面本身没有广告。转换页顶部只提供了 Sign in / Sign up / Pricing 入口，未在当前页面直接写出未登录每日免费次数上限；根据 CloudConvert 常规机制，免费额度有每日次数和文件大小限制，超出需登录或购买套餐，具体以官网 Pricing 页面为准。

## 实际怎么操作

选好 `sample.aac` 后，文件行会显示 `sample.aac · 159 KB · AAC Audio`，右侧是 `Convert AAC → MP3` 和「Options」按钮，底部状态栏显示 `1 file ready to convert`。

![CloudConvert 上传 AAC 文件后的转换准备界面](./01-options.png)

本次保持默认参数，直接点右下角的「Convert」。等待几秒后，文件行下方出现绿色的 `FINISHED` 标签和 `sample.mp3 · 92 KB`，点右侧黑色的「Download」即可下载。

![CloudConvert 转换完成，显示 FINISHED 与 Download 按钮](./02-done.png)

## 实测结果

| 检查项 | 转换前（`sample.aac`） | 转换后（`sample.mp3`） |
| --- | --- | --- |
| 编码格式 | AAC | MP3 |
| 采样率与声道 | 44,100 Hz，单声道 | 44,100 Hz，单声道 |
| 码率（ffprobe 实测） | 约 122 kbps（121,775 bps） | 约 75 kbps（75,079 bps） |
| 时长（ffprobe 实测） | 10.67 秒（裸 AAC 估算值） | 10.06 秒 |
| 文件大小 | 162,411 字节 | 94,386 字节 |

两点实测观察值得提前知道：

1. **默认转出的单声道 MP3 码率比源文件低。** 本次单声道测试音默认输出为约 75 kbps（可变码率），如果是播客、人声采访或音乐，建议转换前点开「Options」手动把码率设到 128 kbps 或 192 kbps。
2. **裸 `.aac` 文件的时长读数会有偏差。** 裸 ADTS 格式的 `.aac` 不带精确封装头，`ffprobe` 估算原文件为 10.67 秒，转成带帧头的 MP3 后为 10.06 秒（与生成时的 10 秒基准一致）。转换完建议试听开头和结尾确认没有截断。

## 常见问题

**为什么转换后文件反而变小了？** 因为默认 MP3 编码器的单声道动态码率比原 128k AAC 更低。想保留更高音质，转换前点「Options」手动调高音频质量或比特率。

**手机里的 `.m4a` 录音也能用这个页面吗？** `.m4a` 里面虽然常封装着 AAC 音频，但建议直接用 M4A 转 MP3 入口更省心，可参考 [M4A 转 MP3 免费在线方法](https://www.mmfei.com/2026/12/m4a%E8%BD%ACmp3%E5%85%8D%E8%B4%B9%E5%9C%A8%E7%BA%BFcloudconvert/)。

**多段 AAC 可以一次批量转吗？** 页面左下角有「Add more files」可以添加多个文件，但本次只测了单文件转换。

## 隐私提醒

音频会上传到 CloudConvert 的服务器完成转码。如果是会议机密录音、客户通话记录或包含个人隐私的语音，请不要上传到在线网站，改用本机离线软件处理。

如果你要转换其他常见音频格式，也可以看 [OGG 转 MP3](https://www.mmfei.com/2026/12/ogg%E8%BD%ACmp3%E5%85%8D%E8%B4%B9%E5%9C%A8%E7%BA%BFcloudconvert/) 或 [WAV 转 MP3](https://www.mmfei.com/2026/12/wav%E8%BD%ACmp3%E5%85%8D%E8%B4%B9%E5%9C%A8%E7%BA%BFcloudconvert/)。

