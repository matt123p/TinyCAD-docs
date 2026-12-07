---
layout: default
---
# 符号
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[使用 AI 生成符号](../AI-Assistant/#create-a-symbol-from-a-datasheet)

请 TinyCAD 助手为特定零件和封装创建并放置可编辑符号。上传数据手册，或使用支持网页访问的 ChatGPT 连接，请它查找制造商的数据手册。连接符号引脚前，请检查引脚排列。

</aside>

符号是 TinyCAD 原理图的核心构建块。你可以从库中放置符号、设置其属性，然后连接其引脚，以构建电气上有效的设计。

左侧的库选择器提供三个来源：**Standard** 用于捆绑库，**Online** 用于搜索 TinyCAD.net，**My Libraries** 用于你自己的库文件。

## 查找符号
{: #find-a-symbol}

### 使用捆绑库
{: #use-the-bundled-libraries}

选择 **Standard**，然后从 **Choose a standard library** 中选择一个集合。浏览其中的元件，或在 **Search libraries...** 中输入名称来筛选所选集合。切换集合不会移除已放置在图纸中的符号。

[捆绑库](../Bundled-Libraries/) 包含建模电路元件，也包含适用于网络、嵌入式、音频、实验室、运动控制和太阳能布局的实体设备。这些库随 TinyCAD 一起提供，可在浏览器版和 Desktop App 中使用；无需账户、单独下载或导入库。有关各集合的内容和用途，请参阅库指南。

### 在线搜索
{: #search-online}

如果捆绑集合中没有你需要的内容，请选择 **Online**，并在 **Search libraries...** 中输入元件名称或零件编号。TinyCAD 会搜索 TinyCAD.net 符号集合，并显示匹配的符号及其图形预览。在线搜索需要互联网连接。

选择一个结果以查看其预览和说明，然后将其图形拖到图纸中。无需先下载单独的库。请检查引脚名称和编号是否与计划使用的元件及封装相符。

### 找不到所需的符号时
{: #if-you-cannot-find-the-symbol-you-want}

使用[自定义符号库](../Custom-symbol-libraries/) 创建 `.tclib` 库，或打开已有库。你可以通过选择器中的 **My Libraries** 访问自己的库。

你可以绘制新符号，也可以修改合适的现有符号副本；有关图形、引脚和属性的信息，请参阅[编辑符号](../Editing-a-Symbol/)。你也可以将 [KiCad 符号导入自定义库](../Importing-Symbols-from-KiCAD/)。捆绑库为只读，因此请将自己的定义保存在自定义库中。

## 放置所选符号
{: #place-the-chosen-symbol}

1. 选择 **Standard**、**Online** 或 **My Libraries**，然后浏览或搜索该来源。
2. 选择一个结果，查看较大的预览和说明。
3. 将符号图形从列表或预览中拖到图纸上，然后将其放置在网格上。
4. 完成放置副本后，按 **Escape** 或单击鼠标右键。

以下视频演示了如何查找和放置符号。有关浏览和管理选择器的更多信息，请参阅[使用符号库](../Using-Symbol-Libraries/)。

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="演示如何查找和放置符号的视频教程。"
%}



## 放置时调整方向
{: #orientation-while-placing}

放置符号时，可使用工具栏上的旋转和翻转按钮设置方向。

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## 编辑和移动符号文字
{: #editing-and-moving-symbol-text}

放置后，可以通过拖动来移动整个符号。

你也可以独立移动符号文字字段（例如值/名称/参考标识）：选中符号，然后将每个字段拖到更合适的位置。

单击文字即可编辑。

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="演示如何编辑和重新定位符号文字的视频教程。"
%}

## 原理图中的符号属性
{: #symbol-attributes-in-a-schematic}

放置的符号通常包含以下关键属性：

- **名称/值**：元件是什么（例如 `10k`、`100nF`、器件类型）
- **参考标识**：图页/项目中的唯一标识符（例如 `R1`、`U3`）
- **封装**（可选）：在后续导出流程中使用的封装标识符

参考标识必须保持唯一。必要时，TinyCAD 工具可以帮助自动生成或重新标注参考标识。

使用 **Symbol Properties** 中的 **Add Attribute** 可添加采购字段，例如 **Purchasing Notes** 和 **Manufacturer Part Number**。[物料清单指南](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) 说明了可用字段，以及如何将其包含在输出中。

## 更改符号属性的字体和大小
{: #change-the-font-and-size-of-symbol-attributes}

选择一个或多个符号，然后在 **Symbol Properties** 中打开 **Text Size**。为可见属性（如 **Ref**、**Name** 或自定义属性）设置字体或大小。**Reset** 会将属性恢复为图纸默认值。更改字体或大小不会改变文字内容和位置。

在同一选项卡中选择 **Defaults**，可为图纸中的所有图页设置默认字体和大小。除非单独覆盖这些设置，否则现有符号和新放置的符号都会继承这些设置。

## 相关页面
{: #related-pages}

- [导线](../Wires/)
- [标签](../Labels/)
- [不连接标记](../No-Connects/)
- [编辑符号](../Editing-a-Symbol/)

- 返回到[绘图](../User-guide/)
- 返回到[v4 内容](../CONTENTS/)
