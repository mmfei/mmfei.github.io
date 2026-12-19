# Cloudflare Pages 免费静态托管：网页端绑定 GitHub 仓库自动部署个人网站


想给个人博客、作品集、简历页或一个简单的静态网页找一个免费的托管空间，又不想自己买服务器，可以试试 Cloudflare Pages。它可以把放在 GitHub 仓库里的网页发布到网上，之后你在 GitHub 上更新文件，网站会自动重新部署。

本文面向普通用户和个人站长，只讲在浏览器里的 Cloudflare 控制台完成的操作，按 2026 年 12 月 19 日查看的 Cloudflare Pages 产品页和官方文档整理。控制台界面是英文，按钮名称以后可能调整，以当时页面为准。

## 结论速查

1. 把网站文件放进一个 GitHub 仓库，纯 HTML 网站的首页文件 `index.html` 放在仓库根目录。
2. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)，进入「Workers & Pages」，选择「Create application」。
3. 在页面底部选择继续前往 Cloudflare Pages 的链接（「Get started」或「Continue to Pages」），再选「Import an existing Git repository」。
4. 选「GitHub」并授权，选中仓库，点「Begin setup」。
5. 确认生产分支；纯 HTML 网站的构建命令留空。
6. 点「Save and Deploy」，部署完成后打开分配到的 `项目名.pages.dev` 地址查看。

## 适合谁

- 想免费发布个人博客、作品集、简历页或活动介绍页的人；
- 网站已经放在 GitHub 仓库里，希望更新后自动上线的人；
- 已经用 [DNSHE 申请了免费域名](https://www.mmfei.com/2026/12/用dnshe免费申请一个域名/)，想给域名配一个托管空间的人；
- 不想自己租服务器、配置环境的普通用户。

## 免费版的关键事实

- 产品页写明：「All plans come with unlimited sites, seats, requests, and bandwidth.」中文产品页的说法是「所有计划都提供无限站点、席位、请求和带宽」。
- 产品页底部写「Start building for free — no credit card required.」
- 官方文档的限制页写明，免费版每月 500 次构建，同一时间 1 个构建，单次构建超过 20 分钟会超时；免费版每个站点最多 20,000 个文件，单个文件最大 25 MiB；每个 Pages 项目最多绑定 100 个自定义域名。
- 官方文档也写明，为防止滥用，使用服务的最初 48 小时内新建项目的数量有限制，超过这段时间后会自动解除。
- 以上是当天页面上的说法，以后如果调整，以当时的官方页面为准。

## 先准备好 GitHub 仓库

Cloudflare Pages 的 Git 集成支持 GitHub 和 GitLab。官方文档写明，公开仓库和私有仓库都支持，仓库列表里只会出现你的 GitHub 账号能访问的仓库。

- 纯 HTML 网站：把 `index.html` 和图片、样式等文件放进仓库。
- 用博客生成器或前端框架做的网站：仓库里放的是源文件，部署时需要填写构建命令和输出目录，具体值看所用工具的说明。官方文档写明，控制台提供一些框架预设，会自动填入默认的构建命令和输出目录。

官方文档还提醒，GitHub 或 GitLab 项目里至少要推送过一个分支，才能在下拉菜单里选择生产分支。

## 操作步骤（依据 Cloudflare 官方文档）

### 1. 进入 Cloudflare Pages

登录 Cloudflare 控制台，进入「Workers & Pages」页面，选择「Create application」（如果页面提示）。官方文档接着写的是：在页面底部选择继续前往 Cloudflare Pages 的链接（「Get started」或「Continue to Pages」），然后选择「Import an existing Git repository」。

### 2. 连接 GitHub

选择「GitHub」，按提示登录并授权。授权后，Cloudflare Pages 才能部署你的项目。

### 3. 选择仓库

从个人账号或已授权的组织里选中要部署的仓库，点「Begin setup」。

### 4. 设置构建和部署

- 「Project name」：项目名，会用来生成网站地址，默认和仓库名一致。部署后网站地址是 `项目名.pages.dev`。
- 「Production branch」：生产分支，大多数项目是 `main` 或 `master`。其他分支的提交会生成预览部署。
- 框架预设：纯 HTML 网站可以不选框架。官方文档写明，不需要构建步骤时，构建命令留空。
- 「Root directory (advanced)」：网站文件不在仓库根目录时才需要填写，例如一个仓库里放了多个项目。

### 5. 保存并部署

点「Save and Deploy」，页面会显示构建日志。部署完成后，会得到一个查看网站的地址。官方文档提示，第一次部署后如果打开网站遇到 DNS 错误，可能是解析还没生效，可以等一会儿，或换一台设备、换一个网络再试。

之后每次向生产分支推送修改，Pages 都会自动重新构建和部署。

## 另一种方式：在网页上直接上传文件

如果网站文件只在自己电脑上，没有放进 GitHub，官方文档介绍了「Direct Upload」：在控制台里拖放上传一个 zip 压缩包或一个文件夹。文档写明，网页拖放上传最多 1,000 个文件，单个文件最大 25 MiB。

要注意两点：

- 直接上传的项目不会跟着 GitHub 自动更新，每次改动都要重新上传；
- 官方文档写明，直接上传的项目之后不能切换成 Git 集成，反过来用 Git 集成创建的项目也不能切换成直接上传。想以后自动部署，一开始就选 Git 集成。

## 绑定自己的免费域名

部署完成后，网站默认通过 `项目名.pages.dev` 访问。如果想用自己的域名，可以先看已经上线的 [用 DNSHE 免费申请一个域名](https://www.mmfei.com/2026/12/用dnshe免费申请一个域名/)，申请到的免费域名可以配合 Cloudflare Pages 绑定使用。

在 Pages 里添加自定义域名的步骤，官方文档写的是：

1. 在 Cloudflare 控制台进入「Workers & Pages」，选择你的 Pages 项目，再进入「Custom domains」。
2. 点「Set up a custom domain」。
3. 填写要使用的域名，点「Continue」，按页面提示完成。

官方文档特别提醒，要先在 Pages 控制台里完成添加自定义域名的流程，再设置解析记录。如果只在域名解析里手动加了一条指向 Pages 的 CNAME 记录，却没有先在 Pages 里关联这个域名，访问时会显示 522 错误。如果要绑定的是根域名（例如 `example.com`），文档写明需要先把这个域名作为站点添加到 Cloudflare，并把域名服务器改为 Cloudflare 的域名服务器；具体要求以添加域名时页面的提示为准。

## 常见问题

**一定要会写代码吗？** 不需要。已经做好的静态网页放进 GitHub 仓库，再在控制台里连接仓库即可。官方文档也写明，使用 Cloudflare Pages 不需要框架。

**更新网站后要手动重新部署吗？** 用 Git 集成时不用。官方文档写明，每次向连接的仓库推送修改，Pages 都会自动构建和部署。

**免费版有次数限制吗？** 官方文档写明，免费版每月 500 次构建，请求和带宽不限。

**部署失败怎么办？** 先看构建日志里的报错。常见原因是构建命令或输出目录填错，或者首页 `index.html` 不在预期的目录里。

## 注意事项

- 授权 GitHub 时，按页面提示选择允许 Cloudflare 访问的仓库，只授权需要部署的仓库即可。
- 公开仓库里的文件所有人都能看到，不要把密码、密钥或个人信息放进仓库。
- 网站内容要确认自己有权发布，引用的图片、字体和文字注意版权。

