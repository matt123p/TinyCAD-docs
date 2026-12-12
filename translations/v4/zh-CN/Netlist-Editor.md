---
layout: default
---
# 使用网表编辑器检查连接
{: #inspect-connections-with-the-netlist-editor}

绘制时，使用 **网表编辑器** 检查哪些引脚共用连接。要为 PCB 软件创建文件，请[导出 PCB 网表](../Generate-Netlist/)。

- [查找信号并高亮其导线](#find-a-net)。
- [更改某类型所有网络的导线颜色和粗细](#how-to-assign-a-type-to-a-net)。
- [在网络类型中存储属性](#how-to-add-attributes)。

## 网表视图是什么
{: #what-the-netlist-view-is}

`Netlist Editor` 是绘图中网络的实时列表。

网络是电气连接。TinyCAD 会根据以下内容确定网络：

- 导线
- 引脚
- 标签
- 电源符号

编辑原理图时，列表会实时自动更新。

## 如何打开
{: #how-to-open-it}

1. 查看编辑器底部面板。
2. 如果当前显示的是 `Symbols`，请使用模式按钮切换到 `Netlist`。

如果因选中了某些对象而打开了其他面板，请先清除选择。

![分隔器原理图下方的网表视图，其中 OUT 行已高亮](../Images/netlist-editor/netlist-overview.png)

在这个随附的分压器示例中，`OUT` 行将 `R1.2` 与 `R2.1` 相连。
将鼠标悬停在该行上时，绘图中的对应连接会高亮显示。

## 各列的含义
{: #what-each-column-means}

- `Net`：网络名称或内部网络编号
- `Sheet`：找到该行主要项目的图纸
- `Connections`：该网络上的引脚连接数
- `Labels`：该网络上找到的标签
- `Type`：分配给该网络的网表类型
- `Symbols`：该网络上相连的元件和引脚

## 如何使用网表视图
{: #how-to-use-the-netlist-view}

### 查找网络
{: #find-a-net}

使用搜索框筛选列表。

可以按以下内容搜索：

- 网络名称
- 图纸名称
- 标签文本
- 符号引用
- 类型名称

### 在绘图中高亮网络
{: #highlight-a-net-in-the-drawing}

将鼠标移到某一行上。

TinyCAD 会在原理图中高亮对应的网络项目，便于查看该网络的位置。

### 跳转到绘图中的网络
{: #jump-to-a-net-in-the-drawing}

单击某一行。

TinyCAD 会跳转到正确图纸中的相关项目。

如果缺少某个引脚，或有不相关的导线亮起，请先[追踪问题](../Connection-problems/)，再更改样式。

## 更改相连导线的外观
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

在原理图中选择一条导线，然后使用 **导线属性 → 网表类型** 更改其相连网络的类型。也可以打开 **网表** 视图，并使用高亮行中的 **类型** 列表。要创建具有专属导线样式的类型，请打开 **网表类型** 并先定义样式。

网表类型是一组可重复使用的绘图样式。将相同类型分配给多个网络，即可使它们具有相同外观。编辑该类型后，所有使用此类型的网络都会更新。还可以为某类型的网络指定专属的标签颜色和电源符号颜色，或将备注存储为属性。样式设置会改变绘图外观，同时保留其电气连接。

## 示例 – 将分压器的 OUT 导线设为绿色并加粗
{: #example--make-the-dividers-out-wire-green-and-thicker}

要打开随附的 `divider` 图纸，请选择 **打开示例** → **SPICE 教程** ，然后放大电路。在底部面板中，从 **符号** 切换到 **网表** 。 **OUT** 标签标识了引脚 **R1.2** 与 **R2.1** 之间的网络。该网络最初使用 `default` 类型，导线粗细为普通值。

![样式设置前的分压器，显示 R1 与 R2 之间较细的蓝色 OUT 导线](../Images/netlist-editor/netlist-wire-before.png)

### 创建导线样式
{: #create-the-wire-style}

1. 单击 **网表类型** ，再单击 **添加** ，并将新类型命名为 `control`。
2. 在 `control` 行中，将 **导线粗细** 设为 `4`。值为 `1` 时表示普通线条粗细。按 **Tab** 提交该值。
3. 在同一行中，单击 **导线颜色** 单元格。勾选 **覆盖颜色** ，并将绿色的色值 `007F5F` 输入 **十六进制** 字段。预览会显示应用这两项设置后的导线。
4. 在颜色选择器中单击 **确定** 。检查 `control` 行中的绿色色块和粗细值，然后在 **网表类型** 中单击 **确定** 保存类型。

![用于控制的导线颜色选择器，已勾选“覆盖颜色”，预览中显示绿色导线](../Images/netlist-editor/netlist-wire-colour.png)

![网表类型中，控制行的导线颜色色块为绿色，导线粗细为 4](../Images/netlist-editor/netlist-wire-type.png)

### 将样式应用于 OUT
{: #apply-the-style-to-out}

1. 在原理图中单击 **R2** 正上方的导线。TinyCAD 会在 **网表** 面板中高亮 **OUT** 行。
2. 打开高亮行中的 **类型** 列表，然后选择 `control`。
3. 单击原理图的空白区域以清除选择。 **R1.2** 与 **R2.1** 之间的导线现在已变为绿色并加粗。选择 `default` 即可恢复普通导线样式，该选项位于 **类型** 列表中。

![原理图中选中的 OUT 导线及其网表高亮行，其中已选择 control](../Images/netlist-editor/netlist-wire-assignment.png)

![样式设置后的分压器，显示 R1 与 R2 之间加粗的绿色 OUT 导线](../Images/netlist-editor/netlist-wire-after.png)

使用 **另存为** 保存编辑后的示例副本。

### 观看操作演示
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="切换到网表视图，创建绿色导线样式，然后单击 OUT 导线以找到对应行并应用该样式。" %}

## 网表类型中可以执行的操作
{: #what-you-can-do-in-netlist-types}

在 `Netlist Types` 窗口中，可以：

- 添加新类型
- 复制现有类型
- 重命名类型
- 删除类型
- 更改导线颜色
- 更改标签颜色
- 更改电源符号颜色
- 更改导线粗细
- 添加自定义属性
- 保存前预览结果

## 默认类型
{: #the-default-type}

`default` 类型具有固定名称，导线粗细为 `1`。TinyCAD 使用此行中的颜色作为绘图的普通网络颜色。未分配类型的网络使用 `default`。

## 如何复制类型
{: #how-to-duplicate-a-type}

如果想要与现有类型相似的类型，此功能会很有用。

1. 选择类型行。
2. 单击 `Duplicate`。
3. 重命名副本，并调整其颜色或粗细。
4. 单击 `OK`。

## 标签和电源符号颜色
{: #label-and-power-symbol-colours}

使用颜色选择器中的 **导线** 、 **标签** 和 **电源** 选项卡，分别编辑各项颜色。对于自定义类型，请在要自定义的每个选项卡中启用 **覆盖颜色** 。取消勾选覆盖选项的选项卡会使用绘图中该项目的默认颜色。

## 如何添加属性
{: #how-to-add-attributes}

属性是与类型一同保存的简单名称/值条目。

添加方法：

1. 单击该类型的 `Attributes` 单元格。
2. 单击 `Add Attribute`，然后输入属性名称和值。需要添加更多条目时重复此操作。
3. 保存属性。
4. 在主对话框中单击 `OK`。

![属性编辑器中，控制类型包含 purpose 和 notes 条目](../Images/netlist-editor/netlist-attributes.png)

这些示例条目说明了该类型的用途，并添加了一条布线备注。它们属于该类型，可供所有分配给此类型的网络共享。

目前，这些属性主要与绘图一同存储。它们有助于保存额外的类型信息，即使目前并非所有输出格式都会使用这些信息。

## 相关页面
{: #related-pages}

- [生成网表](../Generate-Netlist/)
- [物料清单](../Bill-Of-Materials/)
- [设计规则检查](../Design-Rules-Check/)
- [SPICE 输出](../SPICE-output/)
- [VHDL 输出](../VHDL-output/)
