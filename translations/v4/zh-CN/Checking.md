---
layout: default
---
# 检查电路
{: #checking-your-circuit}

从电路中可以预测的连接开始。例如，在 [分压器示例](../Bundled-Examples/) 中，中点 **OUT** 应将 R1 的引脚 2 与 R2 的引脚 1 相连。

1. [为元件编号](../Annotate-Symbols/)，以便在报告中区分相似元件。
2. [检查网络](../Netlist-Editor/)。搜索 **OUT**，将鼠标悬停在该行上，并将高亮显示的导线和引脚列表与图纸进行比较。对电源和跨页信号重复此操作。
3. 在 TinyCAD Desktop 中，[运行设计规则检查 (Design Rules Check)](../Design-Rules-Check/)。选择一条结果以查找受影响的引脚或关联图纸。
4. [修正缺失或意外的连接](../Connection-problems/)，然后重复检查。

检查可以发现引脚类型冲突，但无法判断两个具有相同标签的信号是否是你有意连接的。在[生成输出](../Advanced/)或[运行仿真](../Prepare-simulation/)之前，请确认电路符合预期。
