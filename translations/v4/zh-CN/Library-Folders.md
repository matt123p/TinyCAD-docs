---
layout: default
---
# 将库整理到文件夹中
{: #organise-libraries-into-folders}

在 **TinyCAD Desktop** 中，将库分组到 **My Libraries**，以便更轻松地查找。这些分组用于整理选择器。若要随设计一起移动库文件，请参阅[项目库](../Projects/#project-libraries)。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器版
{: #browser}

TinyCAD 浏览器版不支持库文件夹。

### 桌面应用
{: #desktop-app}

文件夹会与库列表一起保存，因此下次打开 TinyCAD 时会保留此结构。

库文件夹仅在桌面应用中可用。

在支持的情况下，基于浏览器的模式仍会显示 My Libraries，但不提供创建文件夹、文件夹分组或通过拖放操作文件夹的功能。

![桌面版 My Libraries，其中 Circuit components 已展开，Sensors and modules 文件夹为空，并显示 Unfiled 库。](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### 可执行的操作
{: #what-you-can-do}

- 创建文件夹以归类相关库
- 重命名文件夹
- 删除文件夹
- 通过拖放重新排列文件夹
- 通过拖放在文件夹之间移动库
- 一次添加多个现有库文件
- 将库直接添加到当前选定的文件夹

未分配到文件夹的库会显示在 Unfiled 区域。

#### 创建文件夹
{: #create-a-folder}

1. 打开 Libraries 面板。
2. 切换到 My Libraries。
3. 选择面板标题栏中的文件夹按钮。
4. 输入新文件夹的名称，例如 `Project libraries`。
5. 选择 **Add**。

![创建文件夹对话框中已输入 Project libraries，并显示可用于确认的 Add 按钮。](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

新文件夹会显示在库列表中，可立即选中。

#### 选择文件夹
{: #select-a-folder}

单击文件夹行即可选中该文件夹。

添加现有库时会使用当前选中的文件夹。

如果单击某个库，TinyCAD 会自动选中该库所属的文件夹。这样可以清楚地知道新添加的库会放在哪里。

#### 将库添加到文件夹
{: #add-libraries-to-a-folder}

1. 在 My Libraries 中选择目标文件夹。
2. 选择 Add。
3. 选择一个或多个现有库文件。

所选库会添加到选定的文件夹中。

![在 My Libraries 中选中了 Project libraries，显示空的拖放区域，标题栏中有添加库按钮。](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

如果未选择自定义文件夹，库会添加到 Unfiled。

#### 在文件夹之间移动库
{: #move-libraries-between-folders}

将库从当前位置拖出并放到另一个文件夹上。

也可以将库放到 Unfiled 中，以便将其从自定义文件夹移出。

如果文件夹为空，TinyCAD 会显示放置目标区域，供你将库移入其中。

![已将 Sensor interfaces 从 Unfiled 移入 Sensors and modules，并显示所选文件夹的重新排序、重命名和移除控件。](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### 重新排列文件夹
{: #reorder-folders}

可以直接在面板中重新排列文件夹。

1. 将鼠标悬停在要移动的文件夹上。
2. 拖动重新排序手柄。
3. 将文件夹放到目标位置。

新顺序会自动保存。

#### 重命名或删除文件夹
{: #rename-or-delete-a-folder}

将鼠标悬停在文件夹上或选中文件夹时，会显示文件夹操作按钮。

- 选择 **Rename folder**（铅笔图标）以重命名文件夹。输入新名称，然后选择 **Rename**。
- 选择 **Remove folder**（垃圾桶图标）以移除文件夹。选择 **Delete** 确认。

![重命名文件夹对话框，将 Sensors and modules 更改为 Sensors and displays。](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

删除文件夹时，其中的所有库都会移至 Unfiled。库文件本身不会从 TinyCAD 中移除。

#### 未归类的库
{: #unfiled-libraries}

Unfiled 是未分配到自定义文件夹的库的默认位置。

- 未选择自定义文件夹时，新库会添加到 Unfiled
- 已删除文件夹中的库会移至 Unfiled
- 可以将库从 Unfiled 拖入任何自定义文件夹

如果不存在自定义文件夹，TinyCAD 只会显示库列表，不显示 Unfiled 标题。

#### 注意事项
{: #notes}

- 文件夹整理方式的更改会与已保存的库配置一起保存
- 选择现有库文件时，支持一次添加多个库
- 文件夹顺序以及库与文件夹的分配关系会在不同会话之间保留

</div>

若要将实际文件包含在图纸中，请使用[项目库](../Projects/#project-libraries)。
