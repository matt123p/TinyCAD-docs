---
layout: default
---
# 更改数值、参考编号和属性
{: #change-values-references-and-attributes}

在原理图上选择一个元件。此处的更改仅应用于此放置实例。若要更改以后绘图时可以放置的内容，请[编辑库符号](../Editing-a-Symbol/)。

## 更改一个电阻
{: #change-one-resistor}

1. 选择电阻，并在底部的 **Symbol** 面板中找到 **Name** 和 **Ref** 。
2. 将 **Name** 设为 `10k`，并将 **Ref** 设为未使用的参考编号，例如 `R3`。使用可见性控件显示它们。
3. 清除选择。检查文本是否清晰易读，并[搜索 R3](../Searching-your-Drawing/)以再次找到它。

![已选中的电阻，其 Ref 为 R3、Name 为 10k，且 Symbol Properties 中显示 Package 和 Show 复选框](/v4/Images/tasks/resistor.png)

## 编辑和移动符号文本
{: #editing-and-moving-symbol-text}

放置后，可以通过拖动来移动整个符号。

也可以独立移动符号文本字段（例如数值/名称/参考编号）：选择符号，然后将各字段拖动到更合适的位置。

单击文本即可进行编辑。

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="演示如何编辑和重新定位符号文本的视频。"
%}

## 原理图中的符号属性
{: #symbol-attributes-in-a-schematic}

放置的符号通常包含以下关键属性：

- **Name/Value** ：元件是什么（例如 `10k`、`100nF`、器件类型）
- **Reference** ：图纸/项目中的唯一位号（例如 `R1`、`U3`）
- **Package** （可选）：在后续导出流程中使用的封装标识符

[在整个图纸中补齐缺失的参考编号](../Annotate-Symbols/#fill-in-missing-numbers)，或[使用参考编号工具](../Annotate-Symbols/#use-the-reference-painter)按单击顺序为元件编号。请先检查每个已放置元件的 **封装 (Package)** ，再[导出 PCB](../PCB-Preparation/)。

在 **Symbol Properties** 中使用 **Add Attribute** ，添加 **Purchasing Notes** 和 **Manufacturer Part Number** 等采购字段。[物料清单指南](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol)介绍了可用字段，以及如何将其包含在输出中。

## 更改符号属性的字体和大小
{: #change-the-font-and-size-of-symbol-attributes}

选择一个或多个符号，然后在 **Symbol Properties** 中打开 **Text Size** 。为可见属性（例如 **Ref** 、 **Name** 或自定义属性）设置字体或大小。 **Reset** 可将属性恢复为图纸默认值。更改字体或大小不会改变文本值和位置。

在同一选项卡中选择 **Defaults** ，为图纸中的所有图页设置默认字体和大小。除非单个符号具有独立覆盖设置，否则现有符号和新放置的符号都会继承这些设置。
