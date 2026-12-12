---
layout: default
---
# 创建多单元元件
{: #create-multi-part-components}

## 多单元符号（每封装多个单元）
{: #multi-part-symbols-parts-per-package}

TinyCAD 支持在一个封装中包含多个逻辑单元的器件（例如，四路逻辑门）。

有两种多单元符号样式：

1. **同质型**多单元符号：
	 - 各单元共用相同的外形，
	 - 通常仅引脚编号不同。
2. **异质型**多单元符号：
	 - 各单元可以具有不同的外形，
	 - 各单元也可以具有不同的引脚组/功能。

各单元可以互换时使用同质型；各单元功能不同时使用异质型。

### 多单元工作流程
{: #multi-part-workflow}

1. 首先确定使用同质型还是异质型。
2. 设置每个封装包含的单元数。

对于同质型单元：
- 第一个单元定义符号的形状和引脚布局

对于异质型单元：
- 可以为每个单元绘制不同的形状

## 检查封装
{: #check-the-package}

对于四路逻辑门，绘制一个逻辑门，然后使用制造商的引脚表为四个单元分别分配输入和输出编号。对照同一封装图检查[电源引脚](../Symbol-pins/#power-and-hidden-pins)。

<details markdown="1">
<summary>对比 14 引脚封装中的两个逻辑门</summary>

选择 **Part A**。第一个逻辑门的输入使用引脚 1 和 2，输出使用引脚 3。

![四路 NAND 门的 Part A，包含引脚 1、2 和 3，以及共用的电源引脚 7 和 14](/v4/Images/tasks/unit-a.png)

选择 **Part B**。第二个逻辑门的输入使用引脚 4 和 5，输出使用引脚 6。两个逻辑门属于同一器件。

![在同一个库元件中选中的 Part B，包含引脚编号 4、5 和 6](/v4/Images/tasks/unit-b.png)

</details>

保存库。在测试图纸中放置各个单元，[检查位号](../Annotate-Symbols/)并检查[网表](../Netlist-Editor/)中的引脚编号。确认[物料清单](../Bill-Of-Materials/)正确统计了物理封装数量。
