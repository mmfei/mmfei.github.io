# PDF 页面大小不统一怎么调成 A4：用 PDF24 免费在线统一尺寸（实测）


把扫描件、电子发票和 Word 导出的 PDF 合并在一起后，经常出现一页宽、一页窄的情况。直接发去打印，不是边距歪斜，就是小页面缩在一角。用在线调尺寸工具把所有页面统一成 A4，打印和阅读都会整齐很多。

测试时间是 2026 年 12 月 27 日上午（曼谷时间）。样例是自己生成的 2 页英文测试 PDF（`mixed-pages.pdf`）：第 1 页为美式 Letter（612 × 792 点），第 2 页为 A5（420 × 595 点）。

## 结论速查

1. 打开 [PDF24 的 Change PDF page size 页面](https://tools.pdf24.org/en/change-pdf-page-size)，点选或拖入 PDF 文件。
2. 下方纸张尺寸默认就是「A4」，方向默认「Auto」，页码范围默认「All pages」；如需避免裁切，点齿轮图标确认是「Fit – everything visible」。
3. 点「Change page sizes」，等出现绿色完成框后点「Download」下载。
4. 用 PDF 阅读器打开检查每页排版，确认文字没有被切边。

## 适合谁

- 合并了多份不同尺寸的 PDF（比如 A5 票据和 Letter 报告），准备统一按 A4 打印的人；
- 偶尔整理一次文档，不想专门安装 Acrobat 或付费 PDF 编辑器的人。

## 工具和费用

本次没有登录，也没有付款。页面标明「Free」「Online」「No limits」「Secure」，底部写着「100% free thanks to advertising」（靠广告免费），页面下方会出现广告位。以后规则如有变化，以页面为准。

## 实际怎么操作

上传 `mixed-pages.pdf` 后，页面会直接识别出文件里混有不同尺寸（显示 `216 × 279 mm (Letter) · pages of different sizes`）。

下方的默认选项分别是：

- 纸张大小：`A4`（还可选 A0–A6、B5、B4、Letter、Legal 或 Custom 自定义毫米/英寸）；
- 页面方向：`Auto`（可选 Portrait 竖向或 Landscape 横向）；
- 处理范围：`All pages`（也可切到 Page range 只调部分页面）。

点右侧的齿轮图标可以打开「Additional options」，里面有一项「Content」设置，默认是 **Fit – everything visible**（等比缩放并完整保留内容）；另一项是 **Fill page – crop the overflow**（铺满整页但可能裁掉边缘）。日常打印建议保持默认的 Fit，避免裁掉页眉页码。

![PDF24 调整 PDF 页面大小界面，齿轮里默认勾选 Fit 保留全部内容](./01-settings.png)

确认后点橙色的「Change page sizes」。大约一两秒后下方出现「PDF24 has changed the page size of your file.」，点「Download」即可保存，文件名保持为 `mixed-pages.pdf`。

![PDF24 提示页面尺寸已修改完成并提供下载按钮](./02-done.png)

## 实测结果

![下载后的两页效果：原 Letter 页和原 A5 页都已统一为 A4 比例](./03-result.png)

| 检查项 | 调整前 | 调整后 |
| --- | --- | --- |
| 第 1 页尺寸 | 612 × 792 点（Letter） | 595.28 × 841.89 点（A4） |
| 第 2 页尺寸 | 420 × 595 点（A5） | 595.28 × 841.89 点（A4） |
| 页数 | 2 页 | 2 页 |
| 文件大小 | 1,127 字节 | 1,387 字节 |
| 文字能否提取复制 | 可以 | 可以，两页文字完整保留 |

这次测试的两页文字版 PDF 调整尺寸后，文字依然可以直接选中和提取，没有像某些工具那样被转成整页图片，文件体积也只增加了 260 字节。

## 常见问题

**小页面放大成 A4 会变模糊吗？** 文字版 PDF 的字体是矢量的，放大后依然清晰；如果原文件是低分辨率扫描图片，放大成 A4 后清晰度不会凭空变高。

**「Fit」和「Fill page」怎么选？** 有页码、印章或靠近边缘的表格，一律选默认的「Fit – everything visible」。只有极少数四周留白很大、想强行铺满纸张的图片页，才考虑「Fill page」。

**能只改其中几页的尺寸吗？** 可以，把「All pages」改成「Page range」并填写页码范围即可（本次仅实测了 All pages）。

## 隐私提醒

文件会上传到 PDF24 服务器处理。PDF24 说明文件会在使用后短时间内自动删除，完成框下方也提供了「Erase」按钮（本次未点击）。如果文件包含合同金额、身份证件、公司财务报表等敏感内容，建议改用本机离线软件处理，不要上传到在线网站。

如果页面四周白边太大想先裁掉，看 [PDF 裁剪白边](https://www.mmfei.com/2026/12/pdf%E8%A3%81%E5%89%AA%E7%99%BD%E8%BE%B9%E5%85%8D%E8%B4%B9%E5%9C%A8%E7%BA%BFpdf24/)；需要把多页拼到同一张纸上，看 [PDF 多页合并成一页](https://www.mmfei.com/2026/12/pdf%E5%A4%9A%E9%A1%B5%E5%90%88%E5%B9%B6%E6%88%90%E4%B8%80%E9%A1%B5%E5%85%8D%E8%B4%B9%E5%9C%A8%E7%BA%BFpdf24/)。

