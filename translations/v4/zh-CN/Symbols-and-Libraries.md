---
layout: default
---
# 创建和管理符号
{: #creating-and-managing-symbols}

要更改单个电阻的值，请[编辑已放置的元件](../Component-properties/)。若要在后续绘图中重复使用不同的图形、引脚或默认属性，请编辑库。

## 我可以从哪里获取符号？
{: #where-can-i-get-a-symbol}

- [选择一个库](../Using-Symbol-Libraries/)，或[浏览随附的符号集合](../Bundled-Libraries/)。找到所需元件后，[将其放置到绘图中](../Symbols/)。
- 已经有文件？[打开 TinyCAD 库](../Custom-symbol-libraries/)，或[导入 KiCad 符号](../Importing-Symbols-from-KiCAD/)。选择一个库作为导入目标，以便重复使用。
- 正在根据数据手册绘制？[创建符号](../Editing-a-Symbol/)、[定义其引脚](../Symbol-pins/)；如果一个封装中有多个门，还要[定义各个部件](../Multi-part-symbols/)。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**生成元件符号**

附上数据手册并注明确切的封装名称。请助手绘制符号并标注引脚，然后在连接电路前检查引脚排列。

[连接 AI 助手](../AI-Setup/)
[根据数据手册创建符号](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## 确保库可用
{: #keep-your-library-available}

[创建自定义库](../Custom-symbol-libraries/)并保存工作。将测试副本放入绘图中，并将其引脚编号与制造商的封装示意图进行比较。对于仿真，[检查模型映射](../Bundled-SPICE-Models/)。

在 Desktop 中，[将库列表整理到文件夹中](../Library-Folders/)。若要随设计分发实际库文件，[将其文件添加到项目中](../Projects/#project-libraries)并[共享该文件夹](../Share-projects/)。
