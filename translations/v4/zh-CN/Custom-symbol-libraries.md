---
layout: default
---
# 添加和创建自定义库
{: #add-and-create-custom-libraries}

本页介绍库级别的任务：将库添加到 TinyCAD、打开库进行编辑、创建新的库文件，以及执行简单的符号管理操作，例如添加、复制、重命名和删除。

有关浏览库并将符号放置到图纸中，请参阅[使用符号库](../Using-Symbol-Libraries/)。有关绘制或更改符号本身（包括引脚和符号属性），请参阅[编辑符号](../Editing-a-Symbol/)。

库文件使用 `.tclib` 扩展名，可以存储在您的计算机上，也可以通过云连接存储在 Google Drive、Microsoft OneDrive 或 Dropbox 中。OneDrive 和 Dropbox 库必须位于 TinyCAD 专用的应用文件夹内。它们可在 TinyCAD 桌面版和浏览器版之间交叉兼容。

您还可以加载由 TinyCAD 旧版 v3 编写的库。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**为您的库生成符号**

打开自定义库并附上元件数据手册。请助手分小批次添加可编辑符号，以便您检查每个封装和引脚编号。

[连接 AI 助手](../AI-Setup/)
[向库添加符号](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器
{: #browser}

#### 从本地文件打开现有库
{: #open-an-existing-library-from-a-local-file}

1. 打开另一个 TinyCAD 网页标签页/窗口。
2. 使用 **打开** 打开 `.tclib` 库文件。
3. 在使用库期间保持该标签页处于打开状态。

打开库后，您可以在该窗口中浏览符号，或将符号拖到图纸中，也可以编辑库中的符号定义。

#### 使 OneDrive 或 Dropbox 库可用
{: #make-a-onedrive-or-dropbox-library-available}

从账户菜单连接服务提供商。将 `.tclib` 文件复制到 TinyCAD 专用的应用文件夹或项目子文件夹中，然后使用 **文件 → 打开** 打开它。应用文件夹之外的库无法访问。有关项目专用的库列表，请参阅[项目](../Projects/)。

#### 使 Google Drive 库可用
{: #make-a-google-drive-library-available}

如果您已有使用 TinyCAD 桌面版创建的库，请授予 TinyCAD 网页版对每个库的访问权限：

1. 在 Google Drive 中，右键单击 `.tclib` 文件。
2. 选择 **打开方式 -> TinyCAD**。

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

对您希望可用的每个 **每个** 库重复此操作。

此操作会打开库以供编辑。如果您只需要访问权限，之后可以关闭该标签页/窗口。

**注意：** Google Drive 有时可能会区分大小写。如果 `TinyCAD` 未显示在 **打开方式** 中，请确保 `.tclib` 使用小写字母。

返回图纸会话：

1. 打开 **我的库**。
2. 单击 **我的库** 旁边的 **刷新**。

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

刷新后，库将列出：

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

展开库即可浏览：

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### 创建新库
{: #creating-a-new-library}

使用菜单项 **新建自定义库**：

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### 编辑库
{: #edit-a-library}

在 Library（库）上通过 **编辑** 按钮在 TinyCAD 网页版中打开现有库进行编辑。

### 桌面应用
{: #desktop-app}

#### 添加或移除库
{: #add-or-remove-libraries}

在使用库中的任何符号之前，必须先将该库添加到 **我的库** 下的库列表中。

![“我的库”侧边栏](/v4/Images/media/image9.png)

要将库添加到此列表，请单击 **添加**。此时会出现文件选择对话框。选择扩展名为 `.tclib` 的库文件。

要从列表中移除库，请单击该库上的编辑图标以打开库对话框，然后单击 **移除**。这不会删除文件，只会将其从列表中移除。

#### 编辑库
{: #edit-a-library-1}

使用库编辑对话框选择库，然后单击 **编辑**。一个新窗口将打开，并显示库的缩略图。

![显示符号缩略图的库编辑器](/v4/Images/media/image10.png)

使用库编辑窗口可以：

- 查看库中符号的缩略图
- 向库中添加新符号
- 删除、复制和重命名库中的符号
- 编辑符号的图形、引脚、名称和属性
- 在不同库之间移动符号

单击符号即可将其选中。选中后，您可以在主窗口中编辑该符号，也可以使用控件复制或删除它。

完成库编辑后，使用常规的 **保存** 或 **另存为** 命令保存。

有关符号级别的编辑工作流程，请参阅[编辑符号](../Editing-a-Symbol/)。

#### 创建新的符号库
{: #creating-a-new-symbol-library}

使用库面板上的 **新建** 按钮。一个包含空库的新窗口将打开。

</div>

[将库添加到项目](../Projects/#project-libraries)，以便与图纸共享。在 Desktop 中，[将库列表整理到文件夹中](../Library-Folders/)。
