---
layout: default
---
# 复用电路并修复链接
{: #reuse-circuits-and-repair-links}

层次原理图让你只需绘制一次电路，将其保存为独立文件，然后在另一张原理图中将其用作模块。**父级**是显示该模块及其周围连线的图纸。**子级**是包含该模块内部元件和连线的链接文件。模块上的引脚定义了父级可以连接到子级的哪些连接点。

多文件层次结构、**Hierarchy** 面板和 **Child Design files** 适用于 [Project mode](../Projects/) 下的 **TinyCAD v4 Desktop**（基于文件系统的 Workspace 版本），以及使用 Google Drive、Microsoft OneDrive 或 Dropbox 的 **TinyCAD Web**。浏览器本地文件版本支持在一张图纸中使用[多个图纸页](../Multiple-Sheet-Drawings/)。

## 层次结构能为你做什么
{: #what-a-hierarchy-gives-you}

在立体声放大器示例中，父级显示两条音频通路。每条通路都经过一个 **MONO AMP** 模块。两个模块 **U1** 和 **U2** 都指向 `Mono amplifier.dsn`。左输入连接到 U1，右输入连接到 U2。如果你更改单声道图纸中的电阻值，两个声道都会使用更新后的数值。它们的音频信号沿着父级中绘制的独立连线传输。第三个模块 **U3** 链接到单独的电源图纸，并为两个声道供电。

![立体声原理图，包含两个 MONO AMP 模块；Hierarchy 面板将 Mono amplifier.dsn 列为 U1 和 U2 两项](/v4/Images/projects/hierarchy.png)

*父级显示整个系统。层次树标识每张链接的图纸。**Child Design files** 标题栏中的 **+** 可向当前图纸添加符号页。*

TinyCAD 从父级生成网表时，会沿着链接解析，并包含每个放置实例对应的子级元件。子级符号上名为 `IN` 的引脚，会将父级连接到该引脚的导线连接到标记为 `IN` 的子级网络。需要进一步细化时，子级也可以用同样的方式链接到另一个子级。

## 何时使用
{: #when-to-use-it}

| 如果你需要…… | 使用…… |
| --- | --- |
| 将一个电路排布到多个页面上 | 在一张图纸中使用[多个图纸页](../Multiple-Sheet-Drawings/)。名称相同的标号会在这些图纸页之间连接。 |
| 将多个彼此独立的图纸放在一起 | 使用包含普通图纸的项目文件夹。每张图纸都可以单独打开和编辑。 |
| 重复使用同一电路，或将子系统显示为模块 | 使用层次化设计。为子系统单独创建一张图纸，并使用命名引脚定义其连接。 |

层次结构适用于重复的放大器、传感器或驱动器通道。它也适用于一次性子系统，例如电源；将电路细节放在单独的图纸上，可以让顶层图纸更易阅读。你可以将多图纸页设计与多文件层次结构结合使用。父级和子级图纸都可以包含多个原理图页。例如，父级可以在 Inputs 图纸页上放置链接的传感器电路，并在 Power 图纸页上放置链接的电源。每个子级也可以用多个图纸页绘制自己的电路。

## 创建子级图纸
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**生成可复用子模块**

让助手在子级原理图中绘制电路并标注其连接。使这些标号与添加到层次化符号上的引脚相匹配。

[连接 AI assistant](../AI-Setup/)
[构建并复用子模块](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. 在项目文件夹中打开或创建子级原理图。在普通原理图页上绘制电路。
2. 打开 **Hierarchy** 面板，然后选择 **Child Design files** 标题栏中的 **+**。其工具提示为 **Add Hierarchical Symbol**。只有当前图纸没有符号页时，此按钮才会出现。TinyCAD 会在图纸开头添加一个 **Hierarchical Symbol** 页。
3. 在这个第一页上，为模块绘制外框，并为父级需要的每个连接添加一个引脚。为每个引脚指定清晰的名称，例如 `IN`、`OUT` 或 `VCC`。
4. 在子级的普通原理图页上，将[网络标号](../Labels/)附加到每个对应的电路连接，并使用相同名称。引脚**名称**必须与网络标号一致，包括拼写和大小写。使用 **Save**，以便 TinyCAD 能够链接到子级文件。

符号页定义父级看到的内容。普通原理图页定义模块内部的电气连接。对子级电路的修改会应用于每个放置实例。不同放置实例中的信号只有通过电路的实际连接才能彼此相连。

![Mono amplifier.dsn 的 Hierarchical Symbol 页，显示放大器模块及其命名引脚](/v4/Images/projects/child-symbol.png)

*Hierarchical Symbol 页定义了显示在父级中的引脚和图形。另一个原理图页则包含元件和导线。*

## 在父级中放置子级
{: #place-the-child-in-a-parent}

1. 打开父级图纸，并选择要放置模块的原理图页。
2. 在左侧工具栏中选择 **Hierarchy**。在 **Child Design files** 下选择子级文件名，即可查看其符号预览。
3. 将预览拖到原理图上。也可以先单击预览，再单击原理图以放置符号。在 **Files** 中，还可以右键单击子级图纸并选择 **Insert as Hierarchical Symbol**。
4. 将新符号的引脚连接到父级电路，然后保存。如果需要同一电路的另一个副本，可再放置一个实例。将每个实例连接到它应使用的网络。

TinyCAD 会相对于父级图纸存储每个链接，并在项目文件夹中解析链接。若要移动或共享设计，请复制整个项目文件夹并保留其内部文件夹结构。

## 浏览层次结构
{: #browse-the-hierarchy}

选择一张图纸，然后打开 **Hierarchy**，查看包含它的一个或多个树。展开某一行可查看其子级，单击文件名可打开该图纸。在父级原理图上，双击层次化符号可在其电路页打开链接的图纸。如果某个子级被使用两次，它会以各自独立的位号显示两次。**Search hierarchy** 可按文件名、路径或位号筛选树，也可按名称或路径筛选 **Child Design files**。清除搜索即可再次查看所有条目。

树中会显示仍处于打开状态且尚未保存的图纸更改。TinyCAD 会扫描项目图纸，并对未更改的文件重用其索引。在 Desktop 中，扫描会跳过被 `.gitignore` 忽略的路径。在 TinyCAD 外部进行更改后，请使用 **Refresh hierarchy**。如果面板报告扫描限制，请打开一个包含相关图纸的较小项目文件夹。

## 更新符号并修复链接
{: #update-symbols-and-repair-links}

父级打开时，TinyCAD 会重新加载链接的符号。编辑子级的符号页后，请保存子级并检查父级。若要在已打开的父级中刷新某个放置实例，请右键单击它并选择 **Reload Linked Schematic**。如果移动、重命名或删除了引脚，请确认父级导线仍连接到预期的引脚，并且子级标号仍然匹配。

| 你看到的内容 | 检查事项 |
| --- | --- |
| 符号位置显示 **?** | 链接文件可能缺失或无法读取，也可能是其中的层次化符号页已被删除。请恢复文件或其符号页，或者右键单击模块并选择 **Change Linked Schematic…**，再选择正确的图纸。 |
| 树中显示 **Cycle detected** | 某个链接指回了该分支中已有的图纸。树会在该链接处停止。删除或替换链接以打破循环。在两个独立分支中使用同一个子级是有效的。 |
| 层次化引脚没有匹配的标号 | 检查符号页上的引脚名称，以及子级电路网络上的标号。 |

在 **Hierarchy** 面板中查看链接错误。在 Desktop 中，你还可以从父级运行 [Design Rules Check](../Design-Rules-Check/)，以查找未解析的链接和未匹配的端口。[Generate Netlist](../Generate-Netlist/) 在存在未解析链接时会停止。请先修复报告的问题，再重新生成网表。

## 试用立体声放大器项目
{: #try-the-stereo-amplifier-project}

在 Desktop、Workspace 或已连接的浏览器云存储提供商中打开[捆绑示例](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project)。选择 **Electronics → Stereo transistor headphone amplifier → Open project**。TinyCAD 会将示例复制到项目文件夹并打开立体声原理图。

在 **Hierarchy** 中展开 **Stereo amplifier.dsn**。位号 **U1** 和 **U2** 都会打开 **Mono amplifier.dsn**，而 **U3** 会打开 **Power supply.dsn**。对比父级中的左右声道连线，即可了解同一个子级设计如何服务于两个独立声道。

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="双击单声道放大器模块以打开其电路，在树中搜索 U2，然后使用 Child Design files 中的加号按钮向新图纸添加符号页。" %}

发送设计之前，请[测试整个项目的副本](../Share-projects/)。
