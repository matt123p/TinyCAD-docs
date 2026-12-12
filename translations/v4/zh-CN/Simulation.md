---
layout: default
---
# 电路仿真
{: #simulating-a-circuit}

TinyCAD 可以运行电子电路仿真、绘制结果图表并测量电路行为，无需离开原理图。集成引擎为 **ngspice** 。浏览器版和 Desktop App 都包含仿真引擎；使用集成工作流无需单独安装 ngspice。

## 选择起点
{: #choose-a-starting-point}

- **试用可运行的示例。** [运行分压器](../First-simulation/)，并检查其中点是否为 2.5 V。
- **测试自己的设计。** [准备现有原理图](../Prepare-simulation/)，或[新建仿真](#build-a-new-simulation)。
- **逐步学习。** 学习[模拟 SPICE 课程](../SPICE-Tutorial/)或[数字 XSPICE 课程](../XSPICE-Tutorial/)。

对于现有实验，[选择分析](../Simulation-Analyses/)、[比较测量结果](../Simulation-Charts-and-Measurements/)，或[保存并分享结果](#save-and-share-results)。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**为电路查找 SPICE 模型**

请助手搜索随附的目录、检查引脚映射并标出缺失的模型。如果它建议使用替代模型，请询问该模型近似了哪些行为，以及还有哪些未知之处。

**AI 可能出错。请勿依赖 AI 进行关键电路设计。**
{: .manual-ai-warning}

[连接 AI 助手](../AI-Setup/)
[查找并检查 SPICE 模型](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## 电路仿真器的计算内容
{: #what-a-circuit-simulator-calculates}

SPICE 是 *Simulation Program with Integrated Circuit Emphasis*（集成电路仿真程序）的缩写。仿真器会对互连电路的数学模型求解：电阻器描述电压与电流的关系，电容器和电感器储存能量，半导体模型则描述非线性行为。仿真器可以求出直流偏置、计算随时间变化的波形，并研究小信号频率响应。

原理图提供 **连接关系** ；SPICE 模型提供 **行为特性** ；分析指定 **要计算的内容** 。这三者都必须正确。放大器或处理器的逼真图示，并不代表其中包含仿真模型。反过来，一个简单的三角形或矩形也可以包含实用的行为模型。

仿真有助于验证想法、比较元件值并理解意外响应。仿真结果取决于你提供的模型和条件。理想导线没有意外的电阻或电感；通用晶体管模型并不等同于适用于每一种晶体管的完整规格。负载、电源阻抗、容差和温度，只有在所选模型有所体现时才会出现在仿真中。

## 浏览器版和 Desktop 引擎
{: #browser-and-desktop-engines}

| 功能 | 浏览器版 | Desktop App |
| --- | --- | --- |
| 模拟 SPICE、图表、测量和探索 | 在 worker 中运行随附的 WebAssembly ngspice | 通过辅助进程运行随附的原生 ngspice |
| 可移植的建模数字逻辑 / 功能块 / 传感器和接口库 | 是 | 是 |
| 事件驱动的 XSPICE 代码模型 | 不支持¹ | 支持，随附原生代码模型库 |
| 图表弹出窗口 | 是 | 是 |
| 虚拟仪器弹出窗口 | 否 | 是 |

¹ 浏览器版可以打开包含已保存 XSPICE 结果的图纸以供查看。执行 XSPICE 仿真需要使用 Desktop。

仿真计算在浏览器或 Desktop 引擎中本地运行。在线搜索库是独立功能。当前随附的引擎基于 ngspice 47；运行历史会标明采集所用的引擎/构建版本。检查模型语法或引擎差异时，请使用相应版本的上游手册。

## 运行首次仿真
{: #run-your-first-simulation}

[打开分压器并测量 OUT](../First-simulation/)，查看包含视频的完整示例。

## 新建仿真
{: #build-a-new-simulation}

1. 从 **Standard → SPICE essentials** 中放置带模型的元件，或使用工具栏中的 **Simulation → SPICE components** 子菜单。 **More…** 会打开完整的 SPICE essentials 集合。其符号已包含[随附模型和引脚映射](../Bundled-SPICE-Models/)。
2. 用导线连接引脚，并为重要节点添加易读的标签。确保真实连接到地 **0** ： **Simulation → SPICE → Insert Ground** 会放置正确的电源符号。
3. 使用 **Simulation → SPICE → Insert Source** 添加激励源。设置其电压/电流类型和波形。若要方便地绘制图表，请添加[探针](../Simulation-Sources-and-Instruments/#probes-and-ground)。
4. 选择 **Simulation → Simulate** ，以添加一张 **仿真工作表** 。
5. 在 **Setup** 中选择分析及其设置。根据电路需要设置参数或附加自定义模型文本。
6. 选择信号并运行，然后查看 **仿真图表** 面板，以及工作表的 **Data** 、 **History** 和 **Diagnostics** 视图。请先修正报告的连接或模型错误，再依赖仿真数值。

在仿真工作表上，主工具栏中会显示 **Run** 和 **Stop** 。工作表初始显示 **Setup** 。运行后会显示 **History** 和 **Diagnostics** ；有数值数据可用时会显示 **Measurements** 和 **Data** 。Circuit Explorer 工具位于 Setup 中分析设置的下方；通过 **Add tools** 仅添加所需工具。

图纸中的所有原理图工作表共同构成 **一个电路** 。每张仿真工作表都有独立的设置，包括分析、参数、附加模型、信号选择、指令和运行历史。添加第二张仿真工作表不会创建一个与原理图电路隔离的第二电路；它可以让你以另一种方式研究同一电路，例如在瞬态分析旁边进行 AC 分析。

每项研究请使用不同的设置名称。复制设置会复制其定义，但不会复制采集结果。一次只能运行一项采集；扫描和研究会依次运行各个测试用例。

## 地、连接和模型
{: #ground-connections-and-models}

SPICE 的电压参考节点为 **0** 。值恰好为 0 的电源符号或网络标签可建立该参考。单独使用 **GND** 这个词只是普通网络名称，除非也将其连接到节点 0。电路浮空、模型电源引脚未供电，以及源的返回端未连接，是首次运行时常见的问题。

导线必须连接到引脚的连接点。附近的文字不构成连接。导线接触另一条导线的端点或元件插座时，可能会形成节点，即使这并非你的本意。请使用[导线连接关系](../Wires/)和生成的网表来排查含糊不清的图纸。

每个参与仿真的元件都需要有效的模板、模型和引脚映射。请使用已放置元件的 **SPICE** 属性检查这些内容。附加供应商模型或调整仅用于绘图的符号前，请参阅[SPICE 模型和网表输出](../SPICE-output/)。

## Setup、Run 和 Stop
{: #setup-run-and-stop}

**Run** 会使用当前电路和设置启动新的数据采集。数据传入时，图表可以实时更新。 **Stop** 会终止采集并保留已收到的数据；运行状态和可用性会说明保留了哪些内容。它不是暂停/继续控制。要重新计算，请启动另一次运行。

修改电路、模型或设置后，先前的结果会成为历史结果。TinyCAD 会标记需要重新运行的结果，而不会将旧数值呈现为编辑后电路的测量结果。历史记录电路/设置的标识、后端、时间和运行结果。选择较早的采集记录只是查看较早的证据；这不会像撤销操作那样还原旧原理图。

## 保存和分享结果
{: #save-and-share-results}

保存图纸即可保留其中的电路、模型、设置和已采集结果。当图纸包含仿真元件、设置或结果时，TinyCAD 会自动使用 **`.dzn`** 。 **Save without results** 会保留仿真定义以及采集到的标量/报告元数据，但不包含数值波形数组；需要这些数组的图表随后必须重新采集数据。

每次运行保留的数值数据上限为 64 MiB，每张图纸为 256 MiB，每项设置最多保留 1,000 次运行。时间较长、时间步长较细的研究可能达到这些限制。请导出重要图表和 CSV 数据，并删除不再需要的结果。将模型附件与图纸一同保存，避免收件人依赖你的本地文件路径。

## `.dzn` 仿真图纸
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` 是 TinyCAD 的压缩图纸格式，自 TinyCAD v4 起受支持。** 它将原理图、嵌入的符号、仿真工作表、源设置、附加的模型文本以及保留的采集结果打包为一个基于 ZIP 的文件。数值波形数据（包括复数 AC 结果）以高效方式存储在容器中。通过常规的 **File → Open** 、 **Save** 和 **Save As** 命令即可打开和保存，无需手动解压。

普通图纸使用 XML 格式 **`.dsn`** 。存在仿真内容时，TinyCAD 会自动选择 `.dzn`；仿真内容包括源、探针、虚拟仪器、SPICE 属性、名为 `0` 的地、仿真工作表或结果。即使使用 **Save without results** ，只要保留仿真设置，仍会使用 `.dzn`：它会移除大型波形数组，而不会删除实验定义。

如果收件人可以重新运行仿真，可使用 **Save without results** 保存较小的共享副本。如果希望收件人无需重新运行即可查看你的采集结果、测量结果和引擎详情，请保留结果。已保存的采集结果描述的是运行当时的电路；编辑后不能用它代替重新运行。

TinyCAD v3 无法打开 `.dzn` 文件。将扩展名改为 `.dsn` 不会转换格式，也不会使新的仿真记录兼容 v3。与旧版 TinyCAD 用户交换设计时，请保留原始副本。`.cir` 导出内容是供仿真器使用的 SPICE 文本，与两种 TinyCAD 图纸格式都不同。

## 继续查阅参考资料
{: #continue-with-the-reference}

- [分析和设置](../Simulation-Analyses/) — DC、瞬态、AC、噪声、传递函数和极零分析。
- [源、探针和虚拟仪器](../Simulation-Sources-and-Instruments/) — 激励、测量连接和负载。
- [图表、测量和 Circuit Explorer](../Simulation-Charts-and-Measurements/) — 调优、扫描、要求和研究。
- [随附的 SPICE 模型](../Bundled-SPICE-Models/) — 查找、附加和自定义模型。
- [SPICE 模型和网表输出](../SPICE-output/) — 模板、模型文件和外部仿真。
- [XSPICE 和数字仿真](../XSPICE/) — Desktop 事件驱动和混合信号模型。
- [故障排查](../Simulation-Troubleshooting/) — 诊断连接、模型和数值问题。
- [教程](../Simulation-Tutorials/) — 完整的现有 SPICE 和 XSPICE 课程及可运行图纸。

如需查阅仿真器自身的语言和器件参考资料，请使用官方的 [ngspice 文档](https://ngspice.sourceforge.io/docs.html)、[用户手册 PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf)和[HTML 手册](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml)。该手册介绍的是完整的 ngspice；TinyCAD 提供的是此处所述的受支持集成工作流，而非不受限制的命令行环境。
