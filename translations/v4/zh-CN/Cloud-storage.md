---
layout: default
---
# 云存储
{: #cloud-storage}

浏览器编辑器可以将图纸和项目保存到 **Google Drive**、**Microsoft OneDrive** 或 **Dropbox**。您也可以在不连接云帐户的情况下打开和保存单个本地文件。桌面版和 Workspace 版使用其文件系统存储；它们不提供这些云连接。

## 连接服务提供商
{: #connect-a-provider}

要打开云文件，请选择 **文件 → 打开**，然后选择服务提供商。如果该服务提供商尚未连接，TinyCAD 会提示您登录，并在连接后打开文件选择器。您也可以随时从工具栏进行连接。

1. 在浏览器中打开 [TinyCAD](https://online.tinycad.net/fs)。
2. 在右上角打开 **云连接**。连接后，同一个按钮会显示服务提供商和您的帐户名。单击名称即可直接查看操作；没有额外的子菜单。
3. 选择 **连接到 Google Drive**、**连接到 Microsoft OneDrive** 或 **连接到 Dropbox**。

   ![云连接菜单，包含连接到 Google Drive、Microsoft OneDrive 或 Dropbox 的选项](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. 阅读访问权限说明和链接的 [TinyCAD 隐私政策](https://www.tinycad.net/Privacy#cloud-storage)，然后选择 **登录**。

   ![TinyCAD 的“连接到 Dropbox”对话框说明了应用文件夹访问权限，并显示“登录”按钮](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. 在另一个窗口中完成服务提供商的登录和授权。如果浏览器阻止了登录弹出窗口，请允许弹出窗口。连接完成后，返回 TinyCAD。

TinyCAD 一次只能连接一个云服务提供商。连接另一个服务提供商会断开其他 TinyCAD 云连接。这不会使您退出服务提供商自己的网站，也不会删除您的文件。

## TinyCAD 可以访问哪些文件？
{: #which-files-can-tinycad-access}

| 服务提供商 | 可访问的文件 |
| --- | --- |
| **Microsoft OneDrive** | TinyCAD 专用的应用文件夹（通常位于 `Apps/<application name>`）及其子文件夹。TinyCAD 无法访问该文件夹以外的文件。 |
| **Dropbox** | TinyCAD 专用的应用文件夹及其子文件夹。此集成使用 Dropbox 的 **应用文件夹** 访问类型，而非 **整个 Dropbox**。无法访问此专用文件夹以外的文件。 |
| **Google Drive** | 由 TinyCAD 创建或上传的文件和文件夹，以及您明确选择使用 TinyCAD 打开的文件。TinyCAD 无法浏览您 Drive 中的其他文件。Google Drive 还会保存 TinyCAD 的应用专用设置。 |

对于 OneDrive 和 Dropbox，请使用服务提供商自己的文件管理器，将现有图纸移动或复制到专用应用文件夹中。对于 Google Drive，创建项目文件夹并不会自动授权访问其中的所有现有文件。您可以将本地图纸拖放到 TinyCAD 的 **文件** 面板中，以将其复制到项目中。登录 Google Drive 时，TinyCAD 会请求获得在 Drive 的 **打开方式** 菜单中显示的权限。授予该权限后，您就可以直接从 Drive 打开受支持的文件。

登录对话框会在您授权前说明所需权限。如果 Dropbox 请求的是 **整个 Dropbox** 访问权限，而不是应用文件夹访问权限，请取消操作并联系 TinyCAD 运营方；Dropbox 会分别配置这两种访问类型。

## 项目和普通文件
{: #projects-and-ordinary-files}

选择 **文件 → 打开项目…**，然后在项目选择器中选择服务提供商。如果需要登录，请使用选择器中的服务提供商 **连接到** 按钮。连接后，您可以打开现有项目或创建新项目。

项目选择器会列出已连接服务提供商的可访问存储中的顶层文件夹。Google Drive 项目直接位于 **我的云端硬盘** 中；OneDrive 和 Dropbox 项目位于 TinyCAD 的应用文件夹中。项目可以包含子文件夹。有关如何创建、打开和删除项目文件夹，请参阅[项目](../Projects/)。

![“打开项目”对话框中已选择 Microsoft OneDrive，并显示可供打开的示例文件夹 Stereo amplifier](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

打开项目时，仍可使用 **文件 → 打开**。项目内的图纸会与项目文件一起打开。项目外的文件会在单独的 TinyCAD 窗口或浏览器标签页中打开，当前项目及其未保存的工作会保持不变。**打开最近使用的文件**遵循相同规则。此行为也适用于桌面版和 Workspace 版，但使用的是它们各自的文件系统。

标题栏中的小型旋转指示器表示云操作正在进行。它不会遮挡或锁定编辑器。关闭窗口前，请等待保存完成。

## 断开连接
{: #disconnect}

单击帐户名并选择 **断开连接<provider>**。TinyCAD 会清除其连接 Cookie。您的云文件仍保存在服务提供商处。在您通过服务提供商帐户设置单独撤销授权之前，服务提供商的授权可能仍然有效。

## 隐私和连接 Cookie
{: #privacy-and-connection-cookies}

登录由服务提供商直接处理。TinyCAD 不会接收或存储您的服务提供商密码。为执行您请求的操作，TinyCAD 会接收授权令牌和基本帐户详情，例如显示名称和帐户标识符。

这些详情会保存在加密的 Secure、HttpOnly 浏览器 Cookie 中，自连接之日起最长保留 30 天。单独的登录流程 Cookie 最长保留 10 分钟。后端会临时解密该 Cookie，以便向服务提供商发送请求；不会将这些云凭据或个人资料保存到 TinyCAD 帐户数据库中。

云文件内容和元数据会暂时经过 TinyCAD 后端，以执行您请求的操作。TinyCAD 不会在服务器端保留云文件副本，不会人工审查其内容，也不会将其用于无关的分析、广告或模型训练。您的服务提供商会根据其自身政策保留这些文件。在您清除浏览器存储之前，浏览器可能会保留最近访问的路径、服务提供商偏好设置和项目界面状态。

有关数据保留、日志记录以及公开上传和可选 AI 工具各自的数据流，请参阅 [TinyCAD 隐私政策](https://www.tinycad.net/Privacy#cloud-storage)。
