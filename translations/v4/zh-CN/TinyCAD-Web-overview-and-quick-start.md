---
layout: default
---
# TinyCAD Web 快速入门
{: #tinycad-web-quick-start}

TinyCAD Web 在浏览器中运行，无需安装。它可以打开 `.dsn` 和压缩的 `.dzn` 图纸以及 `.tclib` 与 TinyCAD Desktop 兼容的库。

## 开始之前
{: #before-you-start}

请使用当前版本的浏览器。在浏览器支持的情况下，Chrome 或 Edge 可直接访问本地文件；其他浏览器可使用本地文件上传/下载流程。连接云存储时，请允许提供商的登录弹出窗口。请阅读 [条款和条件](https://www.tinycad.net/TCs) 以及 [隐私政策](https://www.tinycad.net/Privacy).

## 打开 TinyCAD
{: #open-tinycad}

访问 <https://online.tinycad.net/fs>. 您可以在同一个浏览器编辑器中处理本地图纸，也可以连接 Google Drive、Microsoft OneDrive 或 Dropbox。选择 Google Drive 时无需使用旧的 `/ga` 地址。

欢迎页面提供 **新建图纸** 以及 **打开文件…**. 连接云存储提供商后，项目控件即可使用。如需支持，请访问 [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## 保存本地图纸
{: #save-a-local-drawing}

选择 **新建图纸** 或 **打开文件… → 本地文件**. 如果浏览器提供文件选择器，请通过它保存；否则，请下载已保存的副本。处理单个本地文件无需连接云存储。此本地文件浏览器版不会创建基于文件系统的项目。

## 保存到云存储
{: #save-in-cloud-storage}

1. 打开 **云连接** 在标题栏中，然后选择一个提供商。
2. 阅读连接对话框中的访问权限说明，然后选择 **登录**.
3. 使用该提供商完成登录和授权，然后返回 TinyCAD。
4. 使用 **文件 → 打开（Open）** 选择本地文件或已连接的提供商。将云端文件保存回该提供商。
5. 点击已连接的帐户名称即可断开连接或切换提供商。Google Drive 登录还会请求权限，以便将 **使用 TinyCAD 打开** 添加到 Drive。

TinyCAD 一次只连接一个云存储提供商。OneDrive 和 Dropbox 仅限访问 TinyCAD 的专用应用文件夹及其子文件夹。Google Drive 会显示 TinyCAD 创建或上传的文件，以及您明确使用 TinyCAD 打开的文件。有关权限的详细信息，请参阅 [云存储](../Cloud-storage/).

## 开始项目
{: #start-a-project}

连接后，选择 **文件 → 打开项目…（Open project…）**。在项目对话框中选择提供商，然后打开现有文件夹，或选择 **新建项目 → 创建并打开（New project → Create and open）**。浏览器断开连接时，项目控件将被禁用。有关文件夹操作、共享库和链接原理图的信息，请参阅 [项目](../Projects/) 。

打开项目期间， **打开** 以及 **打开最近使用的文件** 将文件保存在项目内的绘图中。项目外的文件会在单独的 TinyCAD 窗口或标签页中打开，当前项目保持不变。

## 隐私
{: #privacy}

本地绘图编辑不会通过云存储集成功能上传绘图。云操作会暂时通过 TinyCAD 后端中转文件内容和元数据；TinyCAD 不会在服务器端保留云文件副本，也不会人工查看其内容。服务提供商密码绝不会传输给 TinyCAD。授权令牌和基本个人资料信息存储在加密的浏览器 Cookie 中，而非 TinyCAD 的账户数据库中。阅读 [云存储隐私政策](../Cloud-storage/#privacy-and-connection-cookies) 和 [完整隐私政策](https://www.tinycad.net/Privacy#cloud-storage).

可选的在线搜索、分析、公开上传和 AI 功能各自具有独立的数据处理流程。选择本地文件并不会自动禁用这些功能。

## 下一步
{: #next-step}

继续学习 [绘制第一个图形](../Your-first-drawing/) 或返回 [入门指南](../Getting-started/).
