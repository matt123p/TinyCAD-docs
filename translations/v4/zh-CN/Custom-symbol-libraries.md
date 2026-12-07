---
layout: default
---
# 自定义符号库
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[使用 AI 添加库符号](../AI-Assistant/#build-a-reusable-library)

打开一个自定义库进行编辑，并告诉 TinyCAD 助手要添加哪些元件和封装。上传它们的数据手册，或让助手通过支持网页访问的 ChatGPT 连接查找这些资料。检查生成的符号，然后保存该库。

</aside>

本页介绍库级别的任务：将库添加到 TinyCAD、打开库
进行编辑、创建新的库文件，以及执行简单的符号
管理操作，例如添加、复制、重命名和删除。

有关浏览库并将符号放置到图纸中，请参阅 [使用符号
库](../Using-Symbol-Libraries/). 有关绘制或更改符号
本身（包括引脚和符号属性），请参阅 [编辑
符号](../Editing-a-Symbol/).

库文件使用 `.tclib` 扩展名，可以存储在您的计算机上；
通过云连接，也可以存储在 Google Drive、Microsoft OneDrive 或 Dropbox 中。OneDrive 和 Dropbox 库必须位于 TinyCAD 专用应用文件夹中。它们可在
TinyCAD 桌面版和浏览器版之间交叉兼容。

您还可以加载由 TinyCAD 旧版 v3 编写的库。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器
{: #browser}

#### 从本地文件打开现有库
{: #open-an-existing-library-from-a-local-file}

1. 打开另一个 TinyCAD 网页标签页/窗口。
2. 使用 **打开（Open）** 打开 `.tclib` 库文件。
3. 使用库时，请保持该选项卡处于打开状态。

打开库后，您可以在该窗口中浏览符号，或将符号拖入
您的绘图中，也可以编辑库中的符号定义。

#### 让 OneDrive 或 Dropbox 库可用
{: #make-a-onedrive-or-dropbox-library-available}

从账户菜单连接服务提供商。将 `.tclib` 文件复制到 TinyCAD 专用应用文件夹或项目子文件夹中，然后使用 **文件 → 打开**打开它。应用文件夹之外的库无法访问。有关项目专用库列表，请参阅 [项目](../Projects/).

#### 让 Google Drive 库可用
{: #make-a-google-drive-library-available}

如果您已经使用桌面版 TinyCAD 创建了库，请授予 TinyCAD 网页版
访问每个库的权限：

1. 在 Google Drive 中，右键单击 `.tclib` 文件。
2. 选择 **打开方式 -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

对 **每个** 您想要使用的库重复此操作。

此操作会打开库以供编辑。如果您只需要访问该库，之后可以
关闭该选项卡/窗口。

**注意：** Google Drive 有时可能区分大小写。如果 `TinyCAD`
不会出现在 **打开方式**，确保 `.tclib` 为小写。

返回绘图会话后：

1. 打开（Open） **我的库**.
2. 点击 **刷新** 旁边 **我的库**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

刷新后，库将列出：

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

展开库即可浏览其中的内容：

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### 创建新库
{: #creating-a-new-library}

使用菜单项 **新建自定义库**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### 编辑库
{: #edit-a-library}

通过在 TinyCAD 网页版中打开现有库来进行编辑： **编辑** 库上的按钮。

### 桌面应用程序
{: #desktop-app}

#### 添加或移除库
{: #add-or-remove-libraries}

在使用库中的任何符号之前，必须先将该库添加到
下的库列表中 **我的库**.

![“我的库”侧边栏](/v4/Images/media/image9.png)

要将库添加到此列表，请点击 **添加 (Add)**. 将
出现文件选择对话框。选择一个扩展名为 `.tclib` 的库文件。

要从列表中移除一个库，请点击该库上的编辑图标以打开
库对话框，然后点击 **移除 (Remove)**。这不会删除文件；它
只会将其从列表中移除。

#### 编辑库
{: #edit-a-library-1}

使用库编辑对话框选择该库，然后点击 **编辑**。新建一个
窗口将打开，其中显示该库的缩略图。

![显示符号缩略图的库编辑器](/v4/Images/media/image10.png)

使用库编辑窗口可以：

- 查看库中符号的缩略图
- 向库中添加新符号
- 删除、复制和重命名库中的符号
- 编辑符号的图形、引脚、名称和属性
- 将符号从一个库移至另一个库

点击符号以将其选中。选中后，您可以在主窗口中编辑它，
也可以使用控件复制或删除它。

完成库编辑后，使用常规的 **保存 (Save)**
或 **另存为** 命令。

关于符号级编辑流程，请参阅 [编辑符号](../Editing-a-Symbol/).

#### 创建新的符号库
{: #creating-a-new-symbol-library}

使用库面板上的 **新建** 按钮。将打开一个包含
空符号库。

</div>

- 返回 [符号与库](../Symbols-and-Libraries/)
- 返回 [v4 目录](../CONTENTS/)
