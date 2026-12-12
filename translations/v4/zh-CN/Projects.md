---
layout: default
---
# 打开项目文件夹
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

将图纸、库和数据手册放在一起。重新打开项目即可恢复你正在处理的文件。

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器
{: #browser}
{: #browser-cloud-storage}

#### 打开云端项目
{: #open-a-cloud-project}

1. 选择 **文件 → 打开项目…**。
2. 选择 Google Drive、OneDrive 或 Dropbox。如果出现提示，请选择 **连接到** 并登录。
3. 选择一个文件夹，然后选择 **打开项目**。若要从头开始，请选择 **新建项目**，输入名称并选择 **创建并打开**。

<details markdown="1">
<summary>TinyCAD 可以访问哪些文件夹？</summary>

此对话框会列出所选服务商可访问存储空间中的符合条件的顶层文件夹：Google Drive 中的 **我的云端硬盘**，或 OneDrive 和 Dropbox 中 TinyCAD 的应用文件夹。项目可以包含子文件夹，打开项目后可在 **文件** 中浏览这些文件夹。

Drive 授予 TinyCAD 访问各个项目的权限。项目选择器和文件树会显示 TinyCAD 可访问的项目，包括它创建的文件。若要将现有的一组图纸导入新的 Drive 项目，请先将文件下载到计算机，再将它们拖放到 **文件** 中。请参阅[云端访问限制](../Cloud-storage/#which-files-can-tinycad-access)。

对于单个本地文件，请使用 **文件 → 打开**。有关账号权限、切换和隐私，请参阅[云存储](../Cloud-storage/)。

</details>

<details markdown="1">
<summary>将云端项目移至回收站</summary>

请先关闭项目。将鼠标悬停在文件夹行上，或用键盘聚焦该行，然后选择垃圾桶图标。确认界面会替代文件夹列表。准确输入项目名称，然后选择 **移至回收站**，将文件夹及其内容发送到服务商的已删除项目区域。使用 **返回** 回到列表。

</details>

### 桌面应用
{: #desktop-app}
{: #desktop}

#### 打开本地项目
{: #open-a-local-project}

1. 在文件管理器中创建一个专用文件夹，或选择一个现有文件夹。
2. 在 TinyCAD 中选择 **文件 → 打开项目文件夹…**，然后选择该文件夹。

你也可以在文件管理器中打开现有的 **.tcproject** 文件。桌面版支持 Windows、macOS 和 Linux 上的项目。

### Workspace
{: #workspace}
{: #workspace-edition}

#### 打开 Workspace 项目
{: #open-a-workspace-project}

Workspace 项目使用已配置的服务器文件系统，而不是连接 Google Drive、OneDrive 或 Dropbox。使用 Workspace 项目选择器打开或创建项目文件夹。

使用工具栏中的 **设置** 菜单，选择 **启动时重新打开最近的项目** 或 **启动时打开空白设计**。

</div>

## 使用项目文件
{: #work-with-project-files}
{: #the-project-workspace}

使用 **文件** 打开图纸。编辑器上方的选项卡用于切换文件。图纸下方的选项卡用于切换图纸页。

![TinyCAD Desktop 左侧显示项目文件树，编辑器上方显示放大器和 README 文件选项卡](/v4/Images/projects/workspace.png)

*文件列表会显示项目文件夹中的所有内容。顶部的选项卡显示当前打开的文件。*

左侧工具栏可在这些视图之间切换。

| 按钮 | 打开的内容 |
| --- | --- |
| **文件** | 项目文件夹树 |
| **Git** | Desktop 中的[源代码管理](../Project-Source-Control/) |
| **库** | 符号库浏览器，包括项目自定义库 |
| **层级结构** | 活动图纸的[层级结构](../Hierarchical-Designs/)以及**子设计文件**选择器。使用选择器标题栏中的 **+** [添加符号页](../Hierarchical-Designs/#create-a-child-drawing)。 |

文件选项卡上的圆点表示存在未保存的更改。**保存**用于保存活动文件。使用文件选项卡右侧的 **全部保存**，保存所有已打开项目文件中的更改。

## 文件面板
{: #files-panel}

点击文件夹名称旁的箭头可展开文件夹。点击文件可预览。除非你编辑该文件或双击它以保持选项卡打开，否则其他预览文件可以替换当前预览。右键单击选项卡，可使用 **固定**、**关闭其他选项卡** 和 **全部关闭** 等命令。

- **新建文件**可创建原理图、符号库、文本文件或其他受支持的文件类型。**新建文件夹**可创建子文件夹。
- 右键单击文件或文件夹，可使用 **重命名**、**剪切**、**复制**、**粘贴** 和 **删除** 等命令。在 Desktop 中，使用 **在文件资源管理器中显示**、**在 Finder 中显示** 或 **在文件管理器中显示** 打开项目所在位置。在浏览器云存储中，右键单击文件并选择 **下载**，即可保存本地副本。
- 可在图纸旁打开 PDF 和图像以供参考。Markdown 文件具有 **预览** 和 **源代码** 选项卡。CSV 文件会在 **表格** 视图中打开，并提供用于编辑的 **文本** 选项卡。
- 如果文件树未反映 TinyCAD 外部所做的更改，请使用 **刷新文件**。

### 通过拖放添加文件
{: #add-files-by-dragging-and-dropping}

1. 打开项目，然后在左侧工具栏中选择 **文件**。
2. 在计算机的文件管理器中选择一个或多个文件。
3. 将文件放到文件夹行上，即可将其复制到该文件夹；或放到 **文件** 面板的空白处，将其复制到项目的顶层文件夹。拖动时，目标位置会高亮显示。

TinyCAD 会保留原始文件。若要复制本地文件夹的内容，请先在 **文件** 中创建目标文件夹，再打开本地文件夹并将其中的文件拖入。若要**移动**项目中已有的文件，请在 **文件** 面板内将该文件所在行拖到目标文件夹上。

## 切换、重新打开或关闭项目
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

在 **文件** 中选择现有图纸，或使用 **新建文件 → 原理图 (.dsn)** 开始新建图纸。使用欢迎页面或 **文件** 菜单中的 **最近项目** 重新打开项目。在项目中打开的图纸会在这些列表中以所属项目为条目显示。欢迎页面和文件菜单也会列出最近打开的独立图纸。在项目模式下，可使用左侧工具栏中的 **打开项目文件夹…** 切换项目。

项目打开时，**文件 → 打开**仍然可用。项目内的文件会在项目选项卡中打开；项目外的文件会在单独的 TinyCAD 窗口或浏览器标签页中打开，不会关闭当前项目。浏览器版、Desktop 和 Workspace 版本中的 **打开最近项目** 均遵循相同规则。

打开另一个项目文件夹之前，请保存或关闭有未保存更改的文件。若有未保存的工作，TinyCAD 会阻止切换。成功切换后，先前打开的文件会关闭；如果之前打开过新项目，则会恢复其选项卡。

使用左侧工具栏中的 **关闭项目** 返回单图纸编辑器。关闭项目前，请保存要保留的文件。

### 视频演示
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="将捆绑的放大器作为项目打开，在其原理图和 README 之间切换，然后关闭项目。" %}

## 生成物料清单
{: #generate-a-bill-of-materials}

从活动原理图生成[物料清单](../Bill-Of-Materials/#project-mode)，会打开一个单独且尚未保存的 CSV 选项卡。父原理图的 BOM 会包含关联图纸中的元件。保存 CSV 可将其保留在项目中；保存原理图可保留其列设置。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**查询 BOM 中的元件和价格**

打开包含这些元件的原理图，然后让助手在其中查询价格。保存每个已编辑的图纸，然后从父原理图生成合并后的 BOM。

[连接 AI 助手](../AI-Setup/)
[查询元件价格并生成 BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## 项目库
{: #project-libraries}

将共享的 `.tclib` 文件保存在项目文件夹中，以便与图纸一起移交。在 **文件** 中右键单击库，然后选择 **添加到自定义库**。你也可以打开 **库 → 我的库**，并使用添加库命令。文件选择器会从项目文件夹开始显示。

TinyCAD 会将项目的自定义库列表记录在其 `.tcproject` 文件中。首次编辑项目时，它会保存初始列表；显式添加或移除库时，则会写入更改。项目内的库会以相对路径记录，因此共享项目时请保持相同的文件夹布局。请参阅[自定义库](../Custom-symbol-libraries/)。

## 何时使用项目
{: #when-to-use-a-project}

- **将设计及其参考资料放在一起。** 将原理图、数据手册、接线表、说明和导出文件放入同一个文件夹。工作时可在图纸旁打开这些文件。
- **在多个位置复用电路。** 将电源或放大器通道等电路放入单独的图纸中，然后将其作为模块放置在父原理图中。请参阅[层次化设计](../Hierarchical-Designs/)。
- **迁移现有设计或发送副本。** [收集图纸和库，并测试副本](../Share-projects/)。
- **使用 Git 跟踪更改。** 在[源代码管理面板](../Project-Source-Control/)中查看已更改文件、提交修订并使用分支。Git 为可选功能。

对于单张图纸，可以使用 **文件 → 打开**。如果只需要在该图纸中增加空间，请在同一文件中添加[更多图纸页](../Multiple-Sheet-Drawings/)。

[比较单张图纸、图纸页和项目](../Organising-designs/)或[比较不同版本](../Feature-Differences/)。
