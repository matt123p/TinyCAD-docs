---
layout: default
---
# 运行设计规则检查
{: #run-a-design-rules-check}

在 TinyCAD Desktop 中，使用 **设计规则检查（Design Rules Check）**，在生成网表或 VHDL 等输出之前查找连线和引脚类型问题。

它会检查连线和引脚类型组合中常见的电气错误（例如，将互相冲突的输出连接在一起）。它**不能**保证电路在功能上正确。

为其他工具生成文件之前，请检查每项结果。

在 TinyCAD Web 中，[检查实时网表](../Netlist-Editor/)，并[检查意外连接](../Connection-problems/)。

## 运行设计规则检查
{: #run-design-rules-check}

1. 打开你的设计。
2. 在 Desktop 中，选择 **工具 → 检查设计规则（Tools → Check Design Rules）**。
3. 在规则对话框中，启用或禁用所需的规则检查。
4. 选择 **确定（OK）** 运行检查。

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="演示如何运行和使用设计规则检查器的视频。"
%}

## 查看结果
{: #reading-the-results}

- 每个检测到的错误都会在原理图上用红色圆圈标记。
- 设计旁边会显示错误列表。
- 在列表中选择一项错误，绘图区域会居中显示该位置。
- 在[分层项目](../Hierarchical-Designs/)中，从父原理图运行检查。检查会沿着链接的图纸继续进行，并报告分层错误，例如文件缺失或端口不匹配。**文件/实例**列会标识错误来源。选择一项结果，即可打开受影响的图纸并跳转到报告的位置。

## 更正错误
{: #correct-an-error}

| 结果 | 编辑前的检查事项 |
| --- | --- |
| 引脚未连接 | 放大查看，并在引脚处重新连接导线。对于有意不使用的引脚，[添加不连接标记](../No-Connects/)。 |
| 输出冲突 | [高亮显示网络](../Netlist-Editor/)，并检查标签是否意外连接在一起。如果电路正确，请核对符号的[引脚类型](../Symbol-pins/)。 |
| 元件标号缺失或重复 | 检查整个图纸中的[编号](../Annotate-Symbols/)。 |
| 子文件或端口缺失 | [恢复链接并比较端口名称](../Hierarchical-Designs/#update-symbols-and-repair-links)。 |

## 清除并重新检查
{: #clear-and-re-check}

- 在错误列表中选择 **关闭（Close）**，移除所有当前错误标记。
- 错误圆圈是临时的检查标记：它们不会随设计一同保存。

更正图纸后，使用相同的规则再次运行 **工具 → 检查设计规则（Tools → Check Design Rules）**。关闭列表只会清除标记。导出之前，请[检查修复后的连接](../Netlist-Editor/)。
