# 图片翻转镜像在线：用网页工具把图片左右翻转并下载（实测）


一张图片左右反了，想把它镜像翻转过来，又不想装软件，可以在网页上完成。这篇按本机实测，走通 PineTools 的「Flip image online」：不用注册，不用付费，选中图片，保持默认的水平翻转，点 FLIP!，再保存为 PNG。下载后要自己看一眼：是不是左右对调了，尺寸有没有变。

已经上线的 [在线旋转照片](https://www.mmfei.com/2026/12/在线旋转照片iloveimg/)改的是图片的方向，例如横竖互换。本文做的是左右镜像，两者不要混为一篇。

测试时间是 2026 年 12 月 12 日上午（曼谷时间）。样张 sample-flip-F.png 是我们自己生成的 800×500 PNG，9289 字节：左侧一条蓝条，中间是黑色字母 F，右边是朝右的红色箭头，底部有一行说明文字。没有真人或别人的照片。

## 结论速查

1. 打开 [PineTools Flip image](https://pinetools.com/flip-image)，点「Choose File」，选中图片。
2. 左右翻转保持默认勾选的「Flip image horizontally (swap left and right)」。
3. 点「FLIP!」，等右侧出现「FLIPPED IMAGE」。
4. 点「PNG」保存，在本机打开下载的图片核对。

## 适合谁

- 图片左右反了，想镜像翻回来的人；
- 想做一张左右对称效果图的人；
- 不想装软件，只想在网页上处理一两张图片的人。

## 用到的工具和费用

- 主测工具：[PineTools Flip image](https://pinetools.com/flip-image)
- 全程没有登录，没有注册，也没有付款。下载没有要求登录。
- 界面是英文。浏览器标题是「Flip image online」。页面说明原文：「Flip/mirror an image, horizontally, vertically, or both horizontally and vertically」。
- 页面可见区域没有写这个工具是否收费，也没有写图片是否上传到服务器。页面底部有「Privacy policy」链接，本次没有点开。
- 这是当天看到的情况，以后如果改了，以当时页面为准。

## 实际怎么操作

打开上面的地址。上传区有「Choose File」，下面写着「Paste an image or image URL here...」「Drop an image here...」。选项有两个：

- 「Flip image horizontally (swap left and right)」，默认已勾选；
- 「Flip image vertically (swap top and bottom)」，默认未勾选。

![PineTools Flip image online 页面，默认勾选水平翻转](./01-landing.png)

点「Choose File」，选中 sample-flip-F.png。左侧预览显示原图：蓝条在左，箭头朝右。

![上传后左侧显示原图，蓝条在左](./02-uploaded.png)

保持只勾选水平翻转，点「FLIP!」。过程中出现「LOADING...」，随后右侧「FLIPPED IMAGE」显示左右镜像：蓝条到了右边，字母 F 左右相反，箭头朝左。

![点 FLIP! 后右侧显示左右镜像结果](./03-flipped.png)

结果区有「PNG」「JPG」「WEBP」三个保存按钮。本次点「PNG」（提示文字「Save image as PNG」）。下载的文件名是 image.png，18279 字节，800×500。

## 这次结果怎么样

| 项目 | 原图 | 翻转后 |
| --- | --- | --- |
| 格式 | PNG | PNG |
| 尺寸 | 800×500 | 800×500 |
| 字节 | 9289 | 18279 |
| 蓝条位置 | 左侧 | 右侧 |
| 箭头方向 | 朝右 | 朝左 |

![原图：蓝条在左，箭头朝右](./source-sample-flip-F.png)

![下载结果：蓝条在右，箭头朝左，字母左右相反](./flipped-result.png)

本机把下载结果和原图的左右镜像逐像素比对，40 万个像素差异为 0，说明这次是完整的左右镜像，尺寸没有变。图片里的文字也会跟着左右相反，所以带文字的图片翻转后文字会变成镜像字，这是镜像本身的效果。

体积从 9289 字节变成 18279 字节。本机没有进一步分析原因。

这次只测了水平翻转，没有测垂直翻转，也没有测 JPG、WEBP 保存。

## 常见问题

**翻转和旋转一样吗？** 不一样。翻转是镜像，左右对调；旋转是把图片转一个角度。旋转可以看已经上线的 [在线旋转照片](https://www.mmfei.com/2026/12/在线旋转照片iloveimg/)。

**能上下翻转吗？** 页面有「Flip image vertically (swap top and bottom)」选项，本次没有测。

**一定要登录或付费吗？** 这一次不用登录，也没有遇到付费提示。页面没有写明收费规则，以后以当时页面为准。

**图片会上传吗？** 页面可见区域没有说明。不要上传含个人隐私的图片。

## 替代方案

- 如果要改的是方向而不是左右，看已经上线的 [在线旋转照片](https://www.mmfei.com/2026/12/在线旋转照片iloveimg/)。
- 手机相册或电脑看图软件通常也有翻转功能，本次没有测。

## 隐私与安全

网页图片工具是否把图片上传到服务器，要以它的隐私说明为准。这个页面可见区域没有写明。不要上传证件、含个人隐私或未公开内容的图片。演示请用自己做的、不含隐私的图片。

