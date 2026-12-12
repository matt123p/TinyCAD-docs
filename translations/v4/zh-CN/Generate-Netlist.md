---
layout: default
---
# 导出 PCB 网表
{: #export-a-pcb-netlist}

TinyCAD 可以生成网表文件，供 PCB 布局及其他下游工具使用。

网表是对以下两项内容的文本描述：

- 设计中有哪些元件实例
- 每个网络上哪些引脚彼此相连

TinyCAD 会读取图纸中的原理图连通关系，并按照你选择的输出格式写入这些信息。

## 生成的网表用途
{: #what-a-generated-netlist-is-for}

生成的网表主要用于将已完成的原理图导入其他工具，尤其是 PCB 布局程序。

常见用途包括：

- 将电路导入 PCB 工具
- 检查 PCB 连通性是否与原理图一致
- 以纯文本格式查看元件位号和网络名称

TinyCAD 不会为你布局 PCB。它会导出连通性数据，供其他工具使用。

## 生成网表之前
{: #before-generating-the-netlist}

[检查元件位号、封装和引脚映射](../PCB-Preparation/) 是否与目标 PCB 工具相符。

网表导出依赖于原理图是否按照 TinyCAD 的预期实现了电气连接。建议先运行[设计规则检查（Design Rules Check）](../Design-Rules-Check/)。

## `Package` 属性
{: #the-package-attribute}

对于 PCB 导出，许多目标工具都需要每个元件带有封装或封装名称。

在 TinyCAD 中，这通常存储为名为 `Package` 的符号属性。

导出网表时，TinyCAD 会将该属性写入输出文件，以便 PCB 程序将原理图符号映射到正确的封装。

同一符号在设计的不同部分可能使用不同的封装值，因此请检查已放置元件上的属性，而不只是库中的默认值。

## 如何生成网表
{: #how-to-generate-the-netlist}

1. 打开要导出的设计。
2. 在桌面版中选择 **工具（Tools）→ 生成网表（Generate Netlist）**，或在浏览器工具栏中选择 **文件（File）→ 生成（Generate）→ 生成网表（Generate Netlist）**。
3. 选择目标工具所需的输出格式。
4. 在桌面版中使用 **另存为（Save As）**，选择文件名及 Desktop、Workspace 或已连接云存储中的目标位置。在浏览器的本地文件模式下，选择 **下载（Download）**。

## “生成网表”对话框中的格式
{: #formats-in-the-generate-netlist-dialog}

该对话框目前提供以下格式：

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## 格式说明
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

创建 PADS 风格的网表文件。

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

创建 PADS 风格的网表文件，并在可用时包含元件值。

### Eagle SCR
{: #eagle-scr}

创建 Eagle 脚本文件。

### Protel
{: #protel}

创建 Protel 风格的网表文件。

### gEDA PCB
{: #geda-pcb}

创建 gEDA PCB 网表文件。

## SPICE 和 VHDL
{: #spice-and-vhdl}

SPICE 和 VHDL 导出与主 `Generate Netlist` 对话框分开处理。

如需使用这些功能，请选择：

- [生成 Spice 网表（Generate Spice NetList）](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [创建 VHDL 文件（Create VHDL File）](../VHDL-output/)

这些命令仍会先生成网表数据，但使用各自专用的导出器。

## 使用的文件名
{: #what-file-name-is-used}

TinyCAD 使用当前图纸名称，并将文件扩展名更改为与导出格式相匹配的扩展名。

示例：

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## 导出后检查事项
{: #what-to-check-after-export}

由于网表是文本文件，因此可以轻松使用文本编辑器查看。

至少检查以下各项：

- 元件位号均已列出且彼此唯一
- 文件中包含预期的网络名称
- 在需要的地方包含封装或封装值
- 没有明显缺失的元件或连接

如果结果看起来不正确，原因通常出在原理图数据，而不是导出步骤本身。

## 网表不正确的常见原因
{: #common-causes-of-incorrect-netlists}

- 使用了绘图线而不是导线
- 导线停在引脚附近，但实际上没有吸附到引脚上
- 元件缺少位号
- 缺少必需的 `Package` 属性，或该属性不一致
- 原本应连接的标签并不完全匹配

## 相关页面
{: #related-pages}

- [网表编辑器（Netlist Editor）](../Netlist-Editor/)
- [设计规则检查（Design Rules Check）](../Design-Rules-Check/)
- [SPICE 输出（SPICE output）](../SPICE-output/)
