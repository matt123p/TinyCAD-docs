---
layout: default
---
# 网表编辑器
{: #netlist-editor}

该 `Netlist Editor` 是 TinyCAD v4 的一项新功能。

当您想要执行以下操作时，请使用此功能：

- 查看 TinyCAD 如何将导线和标签归组为网络
- 查找某个网络在图纸中的使用位置
- 为网络指定类型
- 更改一组网络在原理图中的显示方式

## 网表视图是什么
{: #what-the-netlist-view-is}

该 `Netlist Editor` 是图纸中网络的实时列表。

网络是电气连接。TinyCAD 根据以下内容确定网络：

- 导线
- 引脚
- 标签
- 电源符号

该列表为实时列表，会在您编辑原理图时自动更新。

## 如何打开
{: #how-to-open-it}

1. 查看编辑器底部的面板。
2. 如果您看到 `Symbols`，请使用模式按钮并切换到 `Netlist`.

如果因为选中了某个对象而打开了其他面板，请先清除选择。

![分隔线下方的网表视图，分压器示例中 OUT 行已突出显示](../Images/netlist-editor/netlist-overview.png)

在这个捆绑的分压器示例中， `OUT` 行连接 `R1.2` 至 `R2.1`.
将鼠标悬停在该行上，会在图纸中高亮显示该连接。

## 各列的含义
{: #what-each-column-means}

- `Net`: 网络名称或内部网络编号
- `Sheet`: 找到该行主要项目的图纸
- `Connections`: 该网络上的引脚连接数
- `Labels`: 在该网络上找到的标签
- `Type`: 分配给该网络的网表类型
- `Symbols`: 该网络上连接的元件和引脚

## 如何使用网络表视图
{: #how-to-use-the-netlist-view}

### 查找网络
{: #find-a-net}

使用搜索框筛选列表。

你可以按以下内容搜索：

- 网络名称
- 图纸名称
- 标签文本
- 符号位号
- 类型名称

### 在图纸中高亮显示网络
{: #highlight-a-net-in-the-drawing}

将鼠标移到某一行上。

TinyCAD 会在原理图中高亮显示匹配的网络项目，以便你查看该网络的位置。

### 跳转到图纸中的网络
{: #jump-to-a-net-in-the-drawing}

单击某一行。

TinyCAD 会跳转到正确图纸中的相关项目。

## 如何为网络指定类型
{: #how-to-assign-a-type-to-a-net}

在原理图中选择一根导线，然后使用 **导线属性 → 网表类型** 更改其所连接网络的类型。也可以打开 **网表** 视图，并使用高亮行中的 **类型** 列表。要创建具有专属导线样式的类型，请打开 **网表类型** 并先定义样式。

网络类型是一组可重复使用的绘图样式。为多个网络指定相同的类型，即可使它们具有相同的外观。编辑该类型会更新所有使用它的网络。还可以为某种类型的网络设置专属标签颜色和电源符号颜色，或将备注保存为属性。样式更改只会影响绘图外观，不会改变电气连接。

## 示例 – 将分压器的 OUT 导线设为绿色并加粗
{: #example--make-the-dividers-out-wire-green-and-thicker}

打开随附的 `divider` 图纸 **打开示例** → **SPICE 教程** 并放大电路。在底部面板中，从 **符号切换** 至 **网表**。该 **输出** 标签标识引脚之间的网络 **R1.2** 和 **R2.1**。它以 `default` 类型和普通导线粗细开始。

![样式设置前的分压器，显示 R1 和 R2 之间细蓝色的 OUT 导线](../Images/netlist-editor/netlist-wire-before.png)

### 创建导线样式
{: #create-the-wire-style}

1. 单击 **网表类型**, 单击 **添加（Add）**, 并为新类型命名 `control`.
2. 在 `control` 行中，设置 **导线粗细** 至 `4`. 值为 `1` 设置常规线宽。按 **Tab** 提交该值。
3. 在同一行中，单击 **导线颜色** 单元格。勾选 **覆盖颜色** 并在 `007F5F` 字段中输入绿色的 **十六进制值** 。预览会显示同时应用这两项设置后的导线。
4. 单击 **确定** 在颜色选择器中。选中绿色色块，并在 `control` 行上设置粗细值，然后单击 **确定** 中的 **网表类型** 以保存该类型。

![control 的导线颜色选择器，已勾选“覆盖颜色”，预览中可见绿色导线](../Images/netlist-editor/netlist-wire-colour.png)

![“网表类型 (Netlist Types)”显示 control 行上的绿色导线颜色色块和导线粗细值 4](../Images/netlist-editor/netlist-wire-type.png)

### 将样式应用于 OUT
{: #apply-the-style-to-out}

1. 单击原理图中 **R2** 正上方的导线。TinyCAD 会在 **输出** 面板中高亮显示 **网表** 行。
2. 在高亮行上打开 **类型** 列表，然后选择 `control`.
3. 单击原理图的空白区域以清除选择。 **R1.2** 和 **R2.1** 之间的导线现在变成了绿色且更粗。选择 `default` 字段中输入绿色的 **类型** 列表以恢复正常的导线样式。

![原理图中选中的 OUT 导线及其高亮的网表行，control 已选中](../Images/netlist-editor/netlist-wire-assignment.png)

![设置样式后的分压器，显示 R1 和 R2 之间更粗的绿色 OUT 导线](../Images/netlist-editor/netlist-wire-after.png)

使用 **另存为 (Save As)** 以保留已编辑的示例副本。

### 观看操作演示
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="切换到“网表”，创建一种绿色线条样式，然后单击 OUT 导线以找到其所在行并应用该样式。" %}

## 网表类型 (Netlist Types) 中可执行的操作
{: #what-you-can-do-in-netlist-types}

在 `Netlist Types` 窗口中可以：

- 添加新类型
- 复制现有类型
- 重命名类型
- 删除类型
- 更改导线颜色
- 更改标签颜色
- 更改电源符号颜色
- 更改导线粗细
- 添加自己的属性
- 保存前预览结果

## 默认类型
{: #the-default-type}

该 `default` 类型具有固定名称，导线粗细为 `1`. TinyCAD 使用此行中的颜色作为图纸的常规网络颜色。未分配类型的网络使用 `default`.

## 如何复制类型
{: #how-to-duplicate-a-type}

当您想要创建与现有类型相似的类型时，这很有用。

1. 选择类型行。
2. 单击 `Duplicate`.
3. 重命名副本并调整其颜色或粗细。
4. 单击 `OK`.

## 标签和电源符号颜色
{: #label-and-power-symbol-colours}

使用颜色选择器中的 **导线**, **标签** 和 **电源** 选项卡分别编辑每种颜色。对于自定义类型，请启用 **覆盖颜色** 在要自定义的每个选项卡上进行设置。清除覆盖设置的选项卡会使用图纸中该项目的默认颜色。

## 如何添加属性
{: #how-to-add-attributes}

属性是以名称/值形式保存到类型中的简单条目。

添加方法：

1. 单击该类型对应的 `Attributes` 单元格。
2. 单击 `Add Attribute`，然后输入属性名称和值。需要添加更多条目时，重复此操作。
3. 保存属性。
4. 单击 `OK` 在主对话框中。

![属性编辑器，其中为控制类型添加了用途和备注条目](../Images/netlist-editor/netlist-attributes.png)

这些示例条目用于说明该类型的用途，并添加布线备注。它们属于该类型，可由分配给该类型的每个网络共享。

目前，这些属性主要与图纸一起保存。它们有助于保留额外的类型信息，即使目前并非所有输出格式都会使用这些信息。


## 相关页面
{: #related-pages}

- [生成网表](../Generate-Netlist/)
- [物料清单](../Bill-Of-Materials/)
- [设计规则检查](../Design-Rules-Check/)
- [SPICE 输出](../SPICE-output/)
- [VHDL 输出](../VHDL-output/)

- 返回到 [高级](../Advanced/)
- 返回到 [v4 目录](../)
