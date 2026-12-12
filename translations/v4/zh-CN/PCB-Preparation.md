---
layout: default
---
# 准备用于 PCB 布局的图纸
{: #prepare-a-drawing-for-pcb-layout}

询问接收端 PCB 工具需要哪种网表格式和封装名称。TinyCAD 导出元件和连接数据。元件布局和布线在 PCB 程序中完成。

## 检查原理图
{: #check-the-schematic}

1. 保存图纸。在[层次化项目](../Hierarchical-Designs/)中，打开父级项目并解决所有缺失的子级项目。
2. [分配参考标号](../Annotate-Symbols/)。检查各图纸中是否有问号和重复标识符。修改设计时，保持现有的板级参考标号稳定。
3. [选择每个已放置的元件](../Component-properties/)，并检查其 **Package** 是否与目标封装库相符。对照封装焊盘检查物理引脚编号，包括隐藏的电源引脚和多单元元件。
4. [检查网络](../Netlist-Editor/)。追踪电源、连接器以及跨图纸边界的信号。在 Desktop 中，[运行设计规则检查](../Design-Rules-Check/)并检查每项结果。
5. [生成 PCB 网表](../Generate-Netlist/)。选择接收端工具支持的格式。

## 验证传输结果
{: #verify-the-transfer}

在文本编辑器中打开导出文件。选择一个已知信号，并将元件和引脚对与 TinyCAD 中的内容进行比较。在分压器示例中，**OUT** 应连接 **R1.2** 和 **R2.1**。

<details markdown="1">
<summary>将已放置的电阻器与其 PADS-PCB 导出结果进行比较</summary>

选择 R1。本示例中的 **Package** 字段包含 `R_0805_2012Metric`。请使用你自己的 PCB 库所需的封装名称。

![原理图中选中的 R1，Package 设置为 R_0805_2012Metric](/v4/Images/tasks/package.png)

在导出文件的 `*PART*` 部分中找到 R1。其旁边的名称应与 Package 字段完全一致。

![PADS-PCB 导出文件将 R1 与 R_0805_2012Metric 配对](/v4/Images/tasks/pads.png)

</details>

导入后，检查缺失的封装和未匹配的焊盘。将实际元件与[物料清单](../Bill-Of-Materials/)进行比较。如果缺少某个连接，请在[图纸中修正它](../Connection-problems/)并重新生成文件，以便后续导出保留此修正。
