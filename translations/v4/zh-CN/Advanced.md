---
layout: default
---
# 生成物料清单和设计文件
{: #generating-parts-lists-and-design-files}

[先检查电路](../Checking/)。根据接收者的需求选择输出内容。

| 接收者或任务 | 要生成的内容 |
| --- | --- |
| 订购元件或估算成本 | [生成物料清单](../Bill-Of-Materials/)。添加供应商、零件编号和价格字段，然后保存为 CSV。 |
| 将连接关系传输到 PCB 工具 | [准备元件标号和封装](../PCB-Preparation/)，然后以目标工具的格式[导出网表](../Generate-Netlist/)。 |
| 运行外部仿真器 | [导出 SPICE 网表](../SPICE-output/#inspect-and-export-a-spice-netlist)，并检查模型依赖项。 |
| 描述数字硬件 | [准备符号并生成 VHDL](../VHDL-output/)。 |
| 在报告中插入电路 | [打印或导出 PDF 或 SVG](../Printing/)。 |

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**为物料清单查询元件和价格**

启用网络搜索后，可让助手查找供应商代码和单价。请先查看匹配结果，再让它填写采购字段。

[连接 AI 助手](../AI-Setup/)
[查询元件价格并生成物料清单](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

编辑时若要检查哪些引脚彼此连接，请使用[实时网表视图](../Netlist-Editor/)。也可以[在 TinyCAD 中运行仿真](../Simulation/)，而无需导出文件。

同时保存原始图纸。物料清单或导出的网表无法还原原理图的布局。
