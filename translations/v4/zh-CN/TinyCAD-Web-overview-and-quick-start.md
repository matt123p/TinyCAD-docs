---
layout: default
---
# 启动 TinyCAD Web
{: #start-tinycad-web}

TinyCAD Web 可在浏览器中运行，无需安装。它可以打开与 TinyCAD Desktop 兼容的 `.dsn` 和压缩的 `.dzn` 图纸，以及 `.tclib` 库。

## 开始之前
{: #before-you-start}

请使用当前版本的浏览器。浏览器支持时，Chrome 或 Edge 可直接访问本地文件；其他浏览器可使用本地文件上传/下载流程。连接云存储时，请允许服务提供商的登录弹出窗口。请阅读[条款与条件](https://www.tinycad.net/TCs)和[隐私政策](https://www.tinycad.net/Privacy)。

## 打开 TinyCAD
{: #open-tinycad}

访问 <https://online.tinycad.net/fs>。你可以在同一个浏览器编辑器中处理本地图纸，也可以连接 Google Drive、Microsoft OneDrive 或 Dropbox。选择 Google Drive 时，无需使用旧的 `/ga` 地址。

欢迎页面提供**新建图纸**和**打开文件…**。连接云存储服务提供商后，项目控件才会启用。如需支持，请访问[TinyCAD Discord](https://discord.gg/bdXnjhrSYQ)。

## 保存本地图纸
{: #save-a-local-drawing}

选择**新建图纸**或**打开文件… → 本地文件**。如果浏览器提供文件选择器，请通过它保存；否则，请下载保存的副本。处理单个本地文件无需连接云存储。本地文件版浏览器应用不会创建基于文件系统的项目。

## 保存到云存储
{: #save-in-cloud-storage}

1. 在标题栏中打开**云连接**并选择服务提供商。
2. 阅读连接对话框中的访问权限说明，然后选择**登录**。
3. 使用服务提供商完成登录和授权，然后返回 TinyCAD。
4. 使用**文件 → 打开**选择本地文件或已连接的服务提供商。将云文件保存回该服务提供商。
5. 点击已连接的帐户名称即可断开连接或切换服务提供商。Google Drive 登录还会请求允许将**使用 TinyCAD 打开**添加到 Drive。

TinyCAD 同一时间只连接一个云存储服务提供商。OneDrive 和 Dropbox 仅限访问 TinyCAD 的专用应用文件夹及其子文件夹。Google Drive 会显示 TinyCAD 创建或上传的文件，以及你明确选择使用 TinyCAD 打开的文件。有关权限的详情，请参阅[云存储](../Cloud-storage/)。

## 开始一个项目
{: #start-a-project}

连接后，选择**文件 → 打开项目…**。在项目对话框中选择服务提供商，然后打开现有文件夹，或选择**新建项目 → 创建并打开**。浏览器断开连接时，项目控件将被禁用。有关文件夹操作、共享库和关联原理图，请参阅[项目](../Projects/)。

项目打开期间，**打开**和**最近打开**会将图纸保留在该项目中。项目外的文件会在单独的 TinyCAD 窗口或标签页中打开，同时保留当前项目。

## 隐私
{: #privacy}

本地图纸编辑不会通过云存储集成上传图纸。云操作会暂时通过 TinyCAD 后端传输文件内容和元数据；TinyCAD 不会在服务器端保留云文件副本，也不会人工审查其内容。服务提供商的密码不会传输给 TinyCAD。授权令牌和基本个人资料信息保存在加密的浏览器 Cookie 中，而不是 TinyCAD 的帐户数据库中。请阅读[云存储隐私](../Cloud-storage/#privacy-and-connection-cookies)和[完整隐私政策](https://www.tinycad.net/Privacy#cloud-storage)。

可选的在线搜索、分析、公开上传和 AI 功能具有各自独立的数据流。选择本地文件不会自动禁用这些功能。

## 下一步
{: #next-step}

继续阅读[你的第一张图纸](../Your-first-drawing/)，或返回[开始使用](../Getting-started/)。
