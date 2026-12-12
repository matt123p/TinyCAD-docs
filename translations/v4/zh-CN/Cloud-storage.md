---
layout: default
---
# 连接云存储
{: #connect-cloud-storage}

浏览器版编辑器可以将图纸和项目保存到 **Google Drive**、**Microsoft OneDrive** 或 **Dropbox**。你也可以在不连接云帐户的情况下打开和保存单个本地文件。桌面版和 Workspace 版使用文件系统存储，不提供这些云连接。

## 连接服务提供商
{: #connect-a-provider}

要打开云文件，请选择 **File → Open**，然后选择一个服务提供商。如果尚未连接该服务提供商，TinyCAD 会提示你登录，并在连接后打开文件选择器。你也可以随时通过工具栏进行连接。

1. 在浏览器中打开 [TinyCAD](https://online.tinycad.net/fs)。
2. 在右上角打开 **Cloud connections**。连接后，同一按钮会显示服务提供商和你的帐户名称。点击名称即可查看操作；没有其他子菜单。
3. 选择 **Connect to Google Drive**、**Connect to Microsoft OneDrive** 或 **Connect to Dropbox**。

   ![显示连接 Google Drive、Microsoft OneDrive 或 Dropbox 选项的云连接菜单](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. 阅读访问权限说明和链接的 [TinyCAD 隐私政策](https://www.tinycad.net/Privacy#cloud-storage)，然后选择 **Sign in**。

   ![TinyCAD 的“连接到 Dropbox”对话框说明了应用文件夹访问权限，并显示“登录”按钮](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. 在另一个窗口中完成服务提供商的登录和授权。如果浏览器阻止登录弹出窗口，请允许弹出窗口。连接完成后，返回 TinyCAD。

TinyCAD 一次只能连接一个云服务提供商。连接另一个服务提供商会断开其他 TinyCAD 云连接。这不会使你退出服务提供商自己的网站，也不会删除你的文件。

## TinyCAD 可以访问哪些文件？
{: #which-files-can-tinycad-access}

| 服务提供商 | 可访问的文件 |
| --- | --- |
| **Microsoft OneDrive** | TinyCAD 专用的应用文件夹（通常位于 `Apps/<application name>`）及其子文件夹。TinyCAD 无法访问该文件夹之外的文件。 |
| **Dropbox** | 专用的 TinyCAD 应用文件夹及其子文件夹。此集成使用 Dropbox 的 **App folder** 访问类型，而不是 **Full Dropbox**。无法访问此专用文件夹之外的文件。 |
| **Google Drive** | 由 TinyCAD 创建或上传的文件和文件夹，以及你明确使用 TinyCAD 打开的文件。TinyCAD 无法浏览你的其他 Drive 文件。Google Drive 还会保存 TinyCAD 的应用专用设置。 |

对于 OneDrive 和 Dropbox，请使用服务提供商自己的文件管理器，将现有图纸移入或复制到专用应用文件夹。对于 Google Drive，创建项目文件夹并不会自动授权访问其中所有现有文件。你可以将本地图纸拖放到 TinyCAD 的 **Files** 面板，将其复制到项目中。登录 Google Drive 时，TinyCAD 会请求允许其显示在 Drive 的 **Open with** 菜单中。授予权限后，你就可以直接从 Drive 打开受支持的文件。

登录对话框会在你授权前说明所需权限。如果 Dropbox 请求 **Full Dropbox** 访问权限，而不是应用文件夹访问权限，请取消操作并联系 TinyCAD 运营方；这两种访问类型由 Dropbox 分别配置。

## 项目和普通文件
{: #projects-and-ordinary-files}

选择 **File → Open project…**，然后在项目选择器中选择一个服务提供商。如果需要登录，请使用选择器中的服务提供商 **Connect to** 按钮。连接后，你可以打开现有项目或创建新项目。

项目选择器会列出连接的服务提供商在可访问存储空间中的顶层文件夹。Google Drive 项目直接位于 **My Drive** 中；OneDrive 和 Dropbox 项目位于 TinyCAD 的应用文件夹中。项目可以包含子文件夹。有关创建、打开和删除项目文件夹的信息，请参阅[项目](../Projects/)。

![“打开项目”对话框中已选择 Microsoft OneDrive，示例立体声放大器文件夹已准备就绪，可供打开](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

项目打开时，仍可使用 **File → Open**。打开项目内的图纸时，该图纸会与项目文件一同打开。项目外的文件会在单独的 TinyCAD 窗口或浏览器标签页中打开，同时保留当前项目及其未保存的工作。**Open Recent** 遵循相同规则。桌面版和 Workspace 版也采用此行为，但使用各自的文件系统。

标题栏中的小型旋转指示器表示正在执行云操作。它不会遮挡或锁定编辑器。关闭窗口前，请等待保存完成。

## 断开连接
{: #disconnect}

点击帐户名称，然后选择 **Disconnect<provider>**。TinyCAD 会清除其连接 Cookie。你的云文件仍保留在服务提供商处。在该服务提供商的帐户设置中单独撤销授权之前，服务提供商的授权可能仍然有效。

## 隐私与连接 Cookie
{: #privacy-and-connection-cookies}

登录由服务提供商直接处理。TinyCAD 不会接收或存储你的服务提供商密码。为执行你请求的操作，TinyCAD 会接收授权令牌和基本帐户信息，例如显示名称和帐户标识符。

这些信息会保存在加密的 Secure、HttpOnly 浏览器 Cookie 中，自连接之日起最多保留 30 天。另有一个登录流程 Cookie，最长有效期为 10 分钟。后端会临时解密 Cookie，以便向服务提供商发出请求；不会将这些云凭据或个人资料保存到 TinyCAD 帐户数据库中。

云文件内容和元数据会暂时经过 TinyCAD 后端，以执行你请求的操作。TinyCAD 不会保留云文件的服务器端副本，不会人工审查其内容，也不会将其用于无关的分析、广告或模型训练。服务提供商会根据其自身政策保留文件。浏览器可能会保留最近使用的路径、服务提供商偏好设置和项目界面状态，直到你清除其存储数据。

有关数据保留、日志记录以及公开上传和可选 AI 工具的独立数据流，请参阅 [TinyCAD 隐私政策](https://www.tinycad.net/Privacy#cloud-storage)。
