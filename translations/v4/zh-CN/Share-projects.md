---
layout: default
---
# 移动和共享项目
{: #move-and-share-projects}

父级图纸可能依赖其他文件夹中的子图纸。请保持相对路径不变，以便在另一台计算机上打开同一项目。

## 将现有图纸导入项目
{: #bring-an-existing-drawing-into-a-project}

1. [打开项目文件夹](../Projects/#open-switch-or-close-a-project)。在 **文件** 中，根据需要创建子文件夹。
2. 将文件管理器中的本地文件拖到 **文件** 中的目标文件夹。若要复制某个文件夹的内容，请在 TinyCAD 中创建该文件夹，然后将其中的文件拖入。检查副本之前，请保留原始文件。
3. 从 **文件** 中打开副本。在项目外部打开的文件可能会显示在单独的窗口或选项卡中。
4. 将共享的 **.tclib** 文件复制到项目中。在 **文件** 中右键单击每个文件，然后选择 **添加到自定义库**。 [项目库](../Projects/#project-libraries) 说明了 TinyCAD 如何记录这些路径。

## 准备交接
{: #prepare-the-handover}

- 使用 **全部保存**。包含父级图纸、所有链接的子图纸、项目的 **.tcproject** 文件（如有），以及接收者需要的所有库和支持文件。复制时检查是否有隐藏文件。
- 在简短的 README 中指出父级图纸。列出所有外部依赖项，并说明哪些结果或导出文件是最新的。
- 检查文件夹中是否有私人笔记和无关材料。若要创建快照，请将项目文件及其子文件夹复制到单独的文件夹中并进行归档。除非打算共享，否则不要包含 Git 历史记录。对于持续进行的工作，请参阅[源代码管理](../Project-Source-Control/)。
- 使用云存储时，请遵守[提供商的访问限制](../Cloud-storage/#which-files-can-tinycad-access)。如果逐个下载文件，请在重新打开项目之前还原文件夹结构。

## 测试副本
{: #test-the-copy}

将复制的文件夹作为项目打开，然后打开父级图纸。展开 **层级结构** 并打开每个子图纸。如果符号显示 **?**，请[修复链接](../Hierarchical-Designs/#update-symbols-and-repair-links)。分发副本之前，请检查自定义库是否显示，并将[父级 BOM](../Bill-Of-Materials/#project-mode) 与原始文件进行比较。

![复制的立体声项目，文件列表中包含 Audio.tclib、立体声父级图纸、Mono amplifier.dsn 和 Power supply.dsn](/v4/Images/tasks/stereo-files.png)

在此副本中，父级图纸和两个子文件与共享库位于同一文件夹中。**层级结构** 显示同一个单声道放大器文件的两个实例：U1 和 U2。U3 链接到电源。

![重新打开的立体声放大器包含两个单声道放大器实例和一个电源子图纸](/v4/Images/tasks/stereo-tree.png)
