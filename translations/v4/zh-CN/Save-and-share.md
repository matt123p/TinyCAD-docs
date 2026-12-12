---
layout: default
---
# 打开、保存和共享图纸
{: #open-save-and-share-drawings}

空白图纸请选择 **新建图纸**，打开现有文件请选择 **文件 → 打开**。若要尝试更改而不影响原文件，请选择 **另存为**，为副本指定其他名称，然后再进行编辑。

## 文件将保存到哪里？
{: #where-will-the-file-go}

| 版本 | 保存图纸 | 重新打开图纸 |
| --- | --- | --- |
| TinyCAD Desktop | 选择 **文件 → 另存为**，选取文件夹并输入文件名。之后编辑时使用 **保存**。 | 选择 **文件 → 打开**，或从最近使用的文件中选择该图纸。 |
| 使用本地文件的 TinyCAD Web | 使用 **保存** 或 **另存为**。如果无法直接访问文件，浏览器会下载一个副本。 | 选择 **打开文件… → 本地文件**，然后选择最新的副本。检查“下载”文件夹中是否有带编号的副本。 |
| 使用云存储的 TinyCAD Web | [连接存储服务提供商](../Cloud-storage/)，并在保存时选择目标位置。 | 从同一账户打开文件。如果找不到文件，请检查该服务提供商可访问的文件夹。 |
| Workspace | 保存到 Workspace 中可用的服务器文件系统。 | 重新打开该文件，或打开此 Workspace 中的[项目](../Projects/)。 |

在项目中，**保存**仅作用于当前文件。**全部保存**会保存所有已打开文件中的编辑内容。切换项目之前，请检查文件标签上的圆点。

<details markdown="1">
<summary>比较浏览器下载与 Workspace 保存</summary>

**浏览器本地下载**

浏览器下载副本后，打开浏览器的下载列表。点击最新文件旁的文件夹按钮以定位该文件。此示例来自 TinyCAD Web 本地会话。

![浏览器下载列表显示 LED.dzn，以及一个用于打开其所在文件夹的按钮](/v4/Images/tasks/download-list.png)

**Workspace**

选择 **另存为**，在 **Workspace** 中选择目标位置，输入文件名，然后选择 **保存**。从该 Workspace 重新打开文件。

![Workspace“保存文件”对话框，文件名框中输入了 Indicator.dsn](/v4/Images/tasks/workspace-save.png)

</details>

## 发送副本
{: #send-a-copy}

1. 保存图纸。重新打开保存的文件，并检查最近所做的更改。
2. 若要编辑，请发送 **.dsn** 或 **.dzn** 文件。保留 TinyCAD 选择的扩展名。有关较小的仿真文件，请参阅[不保存结果](../Simulation/#save-and-share-results)。
3. 对于链接的图纸，请[共享完整项目](../Share-projects/)。若接收者只需查看图纸，请[导出为 PDF 或 SVG](../Printing/)。

替换现有设计前，请单独备份一份。[文件格式](../File-formats/)说明 TinyCAD 可以重新打开哪些文件。
