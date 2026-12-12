---
layout: default
---
# 文件格式
{: #file-formats}

| 文件 | 内容 | 用途 |
| --- | --- | --- |
| **.dsn** | 普通 TinyCAD 原理图，包括其图纸页 | [打开并保存图纸](../Save-and-share/)。分享时请包含链接的子图。 |
| **.dzn** | 压缩的 v4 图纸，包含仿真内容及保留的结果 | [在 v4 中打开](../Simulation/#dzn-simulation-drawings)。即使保存时不包含结果，也请保留此扩展名。 |
| **.tcproject** | 项目配置，包括项目库路径 | 将其与其他文件一起保存在[项目文件夹](../Share-projects/)中。 |
| **.tclib** | 可重复使用的符号定义 | [添加或编辑库](../Custom-symbol-libraries/)。 |
| **.kicad_sym** | KiCad 符号库 | 将其[导入符号](../Importing-Symbols-from-KiCAD/)到设计或库中。 |
| **.csv** | 表格数据，例如物料清单 | [保存 BOM](../Bill-Of-Materials/)，或在电子表格中打开。 |
| **.net**, **.scr** | PCB 交换数据或 Eagle 脚本 | 导出前请[选择目标格式](../Generate-Netlist/)。 |
| **.cir** | 用于电路仿真器的 SPICE 文本 | [检查或导出 SPICE](../SPICE-output/)。使用配套图纸编辑原理图。 |
| **.vhdl** | 数字硬件描述 | [生成 VHDL](../VHDL-output/)。 |
| **.pdf**, **.svg** | 可打印页面或单页插图 | [导出副本](../Printing/)，并保留原始图纸以供编辑。 |

更改文件扩展名不会转换文件。与[较旧版本](../Feature-Differences/)交换文件时，请保留备份。
