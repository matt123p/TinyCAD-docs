---
layout: default
---
# 查找和放置元件
{: #find-and-place-components}

符号是 TinyCAD 原理图的核心构成单元。你可以从库中放置符号、设置其属性，然后连接其引脚，构建电气上有效的设计。

左侧的库选择器提供三个来源：**Standard**（标准库），用于访问随软件附带的库；**Online**（在线），用于搜索 TinyCAD.net；以及 **My Libraries**（我的库），用于访问你自己的库文件。

## 查找符号
{: #find-a-symbol}

### 使用随软件附带的库
{: #use-the-bundled-libraries}

选择 **Standard**，然后从 **Choose a standard library**（选择标准库）中选择一个集合。浏览其中的元件，或在 **Search libraries...**（搜索库...）中输入名称，以筛选所选集合。切换集合不会移除已放置在图纸中的符号。

[随软件附带的库](../Bundled-Libraries/)既包含建模的电路元件，也包含用于网络、嵌入式、音频、实验室、运动控制和太阳能布局的实体设备。TinyCAD 浏览器版和 Desktop App 均随附这些库；无需账户、单独下载或导入库。有关各集合的内容和用途，请参阅库指南。

### 在线搜索
{: #search-online}

如果随软件附带的库中没有所需内容，请选择 **Online**，然后在 **Search libraries...**（搜索库...）中输入元件名称或零件号。TinyCAD 会搜索 TinyCAD.net 符号库，并显示匹配符号及其图形预览。在线搜索需要互联网连接。

选择搜索结果可查看其预览和说明，然后将其图形拖到图纸中。无需事先下载单独的库。请确认引脚名称和编号与计划使用的元件及封装相符。

### 找不到所需的符号时
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**生成元件符号**

附上数据手册并注明准确的封装名称。请助手绘制符号并标注其引脚，然后在连接导线前检查引脚排列。

[连接 AI 助手](../AI-Setup/)
[根据数据手册创建符号](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

使用[自定义符号库](../Custom-symbol-libraries/)创建一个 `.tclib` 库，或打开已有的库。你可以通过选择器中的 **My Libraries** 访问自己的库。

你可以绘制新符号，也可以修改合适的现有符号副本；有关图形、引脚和属性，请参阅[编辑符号](../Editing-a-Symbol/)。你还可以[将符号从 KiCad 导入](../Importing-Symbols-from-KiCAD/)自定义库。随软件附带的库为只读，因此请将自己的定义保存在自定义库中。

## 放置所选符号
{: #place-the-chosen-symbol}

1. 选择 **Standard**、**Online** 或 **My Libraries**，然后浏览或搜索相应来源。
2. 选择搜索结果，查看较大的预览和说明。
3. 将符号图形从列表或预览中拖到图纸上，然后将其放置在网格上。
4. 完成放置副本后，按 **Escape** 或单击鼠标右键。

下面的视频演示了如何查找和放置符号。有关浏览和管理选择器的更多信息，请参阅[使用符号库](../Using-Symbol-Libraries/)。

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

## 编辑和移动符号文本
{: #editing-and-moving-symbol-text}

[编辑已放置的元件](../Component-properties/)可单独移动字段。

## 原理图中的符号属性
{: #symbol-attributes-in-a-schematic}

在生成物料清单之前，[设置数值、参考标号和封装信息](../Component-properties/#symbol-attributes-in-a-schematic)。

## 更改符号属性的字体和大小
{: #change-the-font-and-size-of-symbol-attributes}

[更改单个文本的大小或默认值](../Component-properties/#change-the-font-and-size-of-symbol-attributes)。

## 相关页面
{: #related-pages}

- [导线](../Wires/)
- [标签](../Labels/)
- [不连接](../No-Connects/)
- [编辑符号](../Editing-a-Symbol/)
