---
layout: default
---
# 创建或编辑符号
{: #create-or-edit-a-symbol}

## TinyCAD 中的符号如何工作
{: #how-symbols-work-in-tinycad}

使用常规图形工具绘制轮廓，并在需要连接导线的位置添加 **引脚** 。在符号内部用作图稿的导线或电源项没有电气功能。符号不能包含另一个符号。

将定义保存到 **.tclib** 库中以便重复使用。若要更改单张图纸上的值，请[编辑已放置的元件](../Component-properties/)。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**生成元件符号**

附上数据手册并注明确切的封装。请助手绘制符号并标注引脚，然后在布线前检查引脚排列。

[连接 AI 助手](../AI-Setup/)
[根据数据手册创建符号](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## 开始之前
{: #before-you-start}

本页假设你已打开一个库进行编辑。打开或创建库的步骤取决于你使用的是 TinyCAD Web 还是桌面应用程序，因此请先查看[自定义符号库](../Custom-symbol-libraries/)。

如果你要查找的是浏览和放置符号，而不是编辑，请参阅[使用符号库](../Using-Symbol-Libraries/)。

## 打开或创建符号
{: #open-or-create-the-symbol}

1. 打开库。
2. 若要编辑现有符号，请在库符号列表中单击该符号。
3. 若要创建新符号，请单击符号列表中的 `+` 按钮。
4. 所选符号或新符号将载入编辑器画布。

随后即可修改图形、引脚和符号属性。

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="演示如何编辑库的视频。"
%}

## 绘制符号形状（图形）
{: #drawing-the-symbol-shape-graphics}

使用标准绘图工具创建符号轮廓：

- 用线条/折线绘制主体边缘，
- 用矩形/椭圆/圆弧绘制常见封装轮廓，
- 使用文本添加可选的内部标记。

确保符号在原理图的常用缩放比例下清晰易读。简单的形状通常比
高度装饰性的图稿更实用。

## 添加引脚
{: #adding-pins}

[添加引脚并设置其电气类型](../Symbol-pins/)。例如，根据数据手册创建双引脚连接器时，先绘制其轮廓，在网格上添加两个无源引脚，并使引脚编号与连接器图示一致。清楚标注 1 号引脚，以便放置后检查方向。

## 多单元符号（每个封装的单元数）
{: #multi-part-symbols-parts-per-package}

对于共享同一封装的门电路或放大器，请[定义各单元并检查其编号](../Multi-part-symbols/)。

## 符号属性和特性
{: #symbol-attributes-and-properties}

你可以在 **底部面板** 的 **符号** 面板中编辑符号属性。

除图形和引脚外，还应仔细定义符号属性：

- 主符号名称（以及所用的别名），
- 默认 **参考标识符** 格式（例如 `U?`、`R?`、`C?`），
- 默认 **名称/值** ，
- 其他属性/参数（例如封装/PCB 封装、仿真
	模型字段或项目专用元数据）。

## 设置 SPICE 模型
{: #set-a-spice-model}

在可编辑的库中选择符号并打开其 **SPICE** 选项卡。选择 **Bundled → Find SPICE model…** 以链接模型并验证其引脚映射，或选择 **Custom** 以编辑实例模板和模型文本。保存库，即可将默认设置应用于之后放置的符号。有关选择器、模型选择和 Custom 副本，请参阅[捆绑的 SPICE 模型](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy)。

## 保存、复制、重命名、删除
{: #save-duplicate-rename-delete}

编辑库时常见的符号管理操作：

- **保存/更新** 当前符号以写入更改。
- **复制** 以创建变体（建议采用此方式，而不是破坏性地编辑基础符号
	）。
- **重命名** 以统一命名规范。
- **删除** 已废弃的符号（若误删，可撤销）。

对于图形相同但默认值不同的封装/数值变体，请使用复制。

## 发布符号前的验证清单
{: #validation-checklist-before-publishing-a-symbol}

在广泛使用符号之前，请检查：

1. 引脚位于网格上且易于布线。
2. 每个单元的引脚编号完整且唯一。
3. 所有引脚的电气类型均设置正确。
4. 电源/隐藏引脚的行为符合预期。
5. 多单元设置（如有）正确。
6. 名称/参考标识符默认值合理。
7. 符号在常用绘图缩放比例下清晰易读。

将符号放置到测试原理图中。在 Desktop 中，[运行设计规则检查](../Design-Rules-Check/)。

## 故障排除提示
{: #troubleshooting-tips}

- **导线未连接到符号：** 检查引脚端点位置和网格
	对齐情况。
- **出现意外的 DRC 错误：** 验证每个引脚的电气类型。
- **多单元符号的单元行为错误：** 重新检查各单元的选择和引脚
	编号。
- **电源未自动连接：** 确认电源引脚名称与预期网络
	名称一致。

## 相关页面
{: #related-pages}

- [自定义符号库](../Custom-symbol-libraries/)
- [使用符号库](../Using-Symbol-Libraries/)
- [符号](../Symbols/)
- [设计规则检查](../Design-Rules-Check/)

在新图纸中[放置一个测试副本](../Symbols/)。与数据手册对照检查[网络表视图](../Netlist-Editor/)中的引脚，然后再共享该库。
