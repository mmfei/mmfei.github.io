# 网页版音频转文字：用浏览器把短录音转成可核对的文字（实测）


想在浏览器里把一段很短的录音转成可核对的文字，可以用网页演示来做。这篇按本机实测，走通 Hugging Face 上 hf-audio 的 Whisper Large V3 Space：不用注册，不用付费，上传一份我们事先写好文稿、再用软件朗读保存下来的短音频，对照页面给出的文字。出字之后必须自己拿原稿核对，不要只看网页上出现了结果。

这件事和已经上线的[whisper 字幕生成：Linux 上用 whisper.cpp 把音视频转成可编辑 SRT](https://www.mmfei.com/2026/11/本地whisper生成srt字幕/)不是同一件：那篇是在 Linux 上编译和运行本地工具、用命令生成可编辑的 SRT 字幕；这篇只在浏览器里上传音频、读页面上的文字，不安装软件，不写命令，也不部署模型。这次两个页面上都没有看到时间轴或 SRT 下载，不能把这篇写成「网页版也能导出字幕」。本文也不做各商业会议应用，不承诺自动生成会议纪要，更不要写成文字转语音。

测试时间是 2026 年 12 月 4 日 10:18–10:20（曼谷时间）。样音是我们自己准备的：先写好一段虚构的办公室通知，再用软件朗读并保存成音频，不是真人录音，也不是会议、电话或内部材料。文稿原文是：「办公室通知：明天下午三点，在三号会议室做产品周会。请提前五分钟到场，并带上本周进度表。谢谢。」上传用的文件名是 `sample-notice.wav`，大小是 528200 字节，16 kHz 单声道，时长约 16.5 秒。页面上的波形显示为 0:17。

## 结论速查

1. 打开 [Hugging Face 的 Whisper Large V3 Space](https://huggingface.co/spaces/hf-audio/whisper-large-v3)，从默认的「Microphone」切到「Audio file」，按「Click to Upload」选一份很短的自备音频。Task 保持「transcribe」，再点「Submit」。
2. 提交后，这次右上角出现过 Info「Waiting for a GPU to become available」，output 区同时写着 processing。等待不长，随后在 output 里出字。
3. 把页面上的文字原样拷下来，和事先写好的原稿对照。这一次句子大体能对上，但「产品周会」被写成了「餐品周会」，冒号和句号也变成了逗号。
4. 本机又用同一份音频，在 [Hugging Face 的 OpenAI Whisper Space](https://huggingface.co/spaces/openai/whisper) 对照走了一遍，同样免登录出字，转写全文和上一站完全相同。

![hf-audio 的 Whisper Large V3 Space「Audio file」页，上传区写着 Drop Audio Here 和 Click to Upload，Task 是 transcribe，主按钮是 Submit](./01b-hf-audio-whisper-large-v3-landing-audio-file-tab.png)

## 适合谁

- 只想在浏览器里上传一段很短、没有隐私内容的音频，得到一份可以自己核对的文字的人；
- 不想先安装软件、也不想在这次转换里写命令的人；
- 愿意自己对照原稿或录音，而不是把网页结果当成已经完全准确的人。

音频会上传到这个在线演示里处理。不要上传真实会议录音、电话、内部材料，或含未公开内容的声音。这次没有测方言、长音频、嘈杂环境或多人同时说话，那些情况不能写成已经核过。

## 用到的工具和费用

- 主测工具：[Hugging Face 的 hf-audio / whisper-large-v3 Space](https://huggingface.co/spaces/hf-audio/whisper-large-v3)
- 对照工具：[Hugging Face 的 openai / whisper Space](https://huggingface.co/spaces/openai/whisper)
- 两个页面全程都没有登录，没有注册，没有填邮箱，也没有付款。出字没有要求必须登录。顶栏都能看到「Running on ZERO」和「Get PRO」，本机没有去点「Get PRO」，也没有点「Like」「Agents」「Files」或「Community」。
- hf-audio 这一站打开后，浏览器标题是「Whisper Large V3 - a Hugging Face Space by hf-audio」，页内大标题是「Whisper Large V3: Transcribe Audio」。说明原文是：「Transcribe long-form microphone or audio inputs with the click of a button! Demo uses the checkpoint openai/whisper-large-v3 and 🤗 Transformers to transcribe audio files of arbitrary length.」页上有三个标签：「Microphone」「Audio file」「YouTube」，打开时默认停在「Microphone」。切到「Audio file」后，上传区写着「Drop Audio Here」「or」「Click to Upload」。Task 只有「transcribe」和「translate」两个选项，没有中文或自动检测的下拉。主按钮是「Clear」和「Submit」，output 下方有「Share via Link」，页脚有「Use via API or MCP」「Built with Gradio」「Settings」。本机只用了「Audio file」和默认的「transcribe」，没有用麦克风、YouTube 或「translate」，也没有点「Share via Link」。
- openai 这一站打开后，浏览器标题是「Whisper - a Hugging Face Space by openai」，页内大标题同样是「Whisper Large V3: Transcribe Audio」。说明原文是：「Transcribe long-form microphone or audio inputs with the click of a button! Demo uses the OpenAI Whisper checkpoint openai/whisper-large-v3 and 🤗 Transformers to transcribe audio files of arbitrary length.」这一站没有「Microphone / Audio file / YouTube」三个标签，上传区直接写着「Drop Audio Here」「or」「Click to Upload」，下面还有上传和录音的图标。Task 同样只有「transcribe」和「translate」。本机只点了上传文件，没有点录音图标，也没有改 Task。
- 两个页面上都没有看到时间轴、SRT，或单独的文稿下载按钮。音频播放器上能看到下载图标，指向的是已经上传的音频，不是转写结果。页面上也没有看到文件会传到哪里、会留多久的说明，因此不能写成已经核过的保留时间。
- 2026 年 12 月 4 日采集搜索联想时，种子「录音转文字免费」能看到「录音转文字免费版在线」「录音转文字免费工具推荐」「录音转文字免费在线」这类补全；种子「音频转文字在线」能看到「音频转文字在线工具」「在线免费」「网页版」，以及「音频转文字在线免费免登入」；种子「语音转文字免费在线」完整，但部分联想会串到「文字转语音」。这些只说明有人这样搜，搜索量全部待验证，不代表热度高低。本文标题没有写「免费」：这一次没有登录、也没有付款，但不等于以后一定不要登录或付费，也不等于排队时一定能马上出字。

## 实际怎么操作

打开上面的 hf-audio 地址。默认停在「Microphone」，这次没有用现场录音，改点「Audio file」，再按「Click to Upload」选中 `sample-notice.wav`。这次没有用拖放。上传后，左侧出现波形，时间显示从 0:00 到 0:17。Task 保持「transcribe」，点橙色的「Submit」。

![上传 sample-notice.wav 后，hf-audio 页面左侧出现约 0:17 的波形，Task 仍是 transcribe，主按钮是 Submit](./02-hf-audio-whisper-large-v3-uploaded.png)

提交后，右上角出现 Info「Waiting for a GPU to become available」，output 区当时写着 processing，截图里的进度是「1.7/9.8s」。这次等待不长，随后 output 里出现转写文字。本机没有再改选项，也没有再点一次「Submit」。

![提交后右上角出现 Waiting for a GPU to become available，output 区写着 processing](./03-hf-audio-whisper-large-v3-running-gpu-wait.png)

output 里给出的全文是：「办公室通知,明天下午三点,在三号会议室做餐品周会,请提前五分钟到场,并带上本周进度表,谢谢。」页面上没有提供把这段文字另存为文件的按钮，所以只能从 output 框里拷贝。

![hf-audio 的 output 给出转写文字，其中「产品周会」写成了「餐品周会」，下方是 Share via Link](./04-hf-audio-whisper-large-v3-result.png)

接着用同一份 `sample-notice.wav`，打开 openai 的 Whisper Space，按「Click to Upload」上传，Task 保持「transcribe」，再点「Submit」。这一站提交后，output 区同样出现 processing，截图里的进度是「1.5/16.5s」，没有再看到等 GPU 的 Info。随后出字，全文与 hf-audio 这一站完全相同，也是把「产品周会」写成「餐品周会」。

![openai 的 Whisper Space 提交后，output 区写着 processing，波形同样是 0:17](./07-openai-whisper-running.png)

![openai 的 Whisper Space 给出的转写文字，与 hf-audio 这一站完全相同](./08-openai-whisper-result.png)

## 这次结果怎么样

事先写好的原文是：

> 办公室通知：明天下午三点，在三号会议室做产品周会。请提前五分钟到场，并带上本周进度表。谢谢。

两个页面给出的文字都是：

> 办公室通知,明天下午三点,在三号会议室做餐品周会,请提前五分钟到场,并带上本周进度表,谢谢。

对照之后，通知对象、时间、会议室、提前五分钟到场、带上本周进度表这些还能对上；真正写错的是「产品周会」被听成了「餐品周会」。标点也不一样：原稿里的冒号和句号，页面上都变成了逗号。这只是这一份约 16.5 秒、由软件朗读的虚构通知，在这两个页面上的一次观察，不能写成转写一定完全准确，也不能推广到嘈杂会议、多人对话、方言或更长的录音。

两个页面都没有给出时间轴或 SRT，因此不能核对每一句是从哪一秒开始的，也不能把这次结果当成字幕文件。

## 常见问题

**一定要登录或付费吗？** 这一次不用。顶栏看得到「Get PRO」，本机没有去点。以后页面规则或排队情况可能会变，以当时页面为准。

**能导出 SRT 或带时间轴的字幕吗？** 这次两个页面上都没有看到时间轴或 SRT 下载。需要可编辑字幕时，请看已经上线的本地 whisper.cpp 那一篇，不要用这篇的网页步骤去猜。

**要不要选中文？** 这次页面上没有中文或自动检测的下拉，只有 Task 的「transcribe」和「translate」。本机保持「transcribe」，没有测「translate」。

**结果为什么和原稿不完全一样？** 这一次最明显的是把「产品」写成了「餐品」，标点也和原稿不同。出字之后要自己核对，不要把网页上的文字直接当正式记录。换一段音频、换一个时间段，对错可能不一样。

**文件会去哪？** 上传后会到这个在线演示里处理。这次页面上没有写清文件会存到哪里、会留多久，不能写成已经核过的保留规则。不要上传真实会议、电话或未公开内容。

**能处理很长的会议录音吗？** 页上说明写了可以处理 arbitrary length 的音频，但本机只测了约 16.5 秒的短通知，没有测长录音，也不能把这句话当成已经核过的长会议效果。

## 替代方案

- 如果只是把一段没有隐私内容的短音频，在浏览器里转成一份可以自己核对的文字，可以按本文的步骤先做一次，再对照原稿或原声。
- 如果需要在自己的电脑或服务器上生成可编辑的 SRT，请看已经上线的本地 whisper.cpp 那一篇，不要用这篇的网页上传步骤。
- 如果要的是会议纪要、多人发言区分，或某个商业会议应用里的转写，本文没有测，不要把这篇当成已经核过的做法。
- 真正要处理的私人录音，优先考虑不把文件传到网站的本地做法。本文没有写那些本地安装和命令步骤。

## 隐私与安全

样音是虚构通知，只用于演示步骤。真正使用时，上传就等于把录音交给这个在线演示处理。含会议内容、电话、内部讨论或未公开信息的音频，不要用这类网页工具。对方如何存储和删除文件，以当时页面和站点说明为准；本文只记录当天看见的原文，当天页面上没有看到保留时间说明，不代替对方的隐私政策。

