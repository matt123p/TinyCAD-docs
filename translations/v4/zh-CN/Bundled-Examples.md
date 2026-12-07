---
layout: default
---
# 捆绑示例
{: #bundled-examples}

捆绑示例是随 TinyCAD 提供的可编辑图纸。它们展示了如何使用库，说明连接方式的选择，并提供用于[仿真教程](../Simulation-Tutorials/)的电路。你无需单独下载这些示例的符号。

## 打开示例
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器
{: #browser}

选择深色标题栏右侧的 **打开示例（Open Example）**。打开带有说明的示例后，旁边会出现 **说明（Explanation）**。使用该按钮显示或隐藏说明面板。

### 桌面应用
{: #desktop-app}

选择 **文件（File）→ 打开示例（Open Example）**。使用 **视图（View）→ 查看说明（View Explanation）** 显示或隐藏当前示例的说明。如果图纸没有关联的说明，则此命令不可用。

</div>

1. 选择 **电子产品（Electronics）**、**原理图（Schematics）**、**SPICE 教程（SPICE tutorial）** 或 **XSPICE 和数字电路教程（XSPICE and digital tutorial）**。
2. 选择一个示例以查看其预览和描述。
3. 对于单张原理图，选择 **打开图纸（Open drawing）**，并根据提示处理未保存的更改。
4. 阅读说明，检查连接并尝试进行更改。使用 **另存为（Save As）** 保存你的版本。

选择 **所有分组（All groups）** 返回分组列表。

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="打开网络示例，并在图纸旁显示其说明。" %}

## 设备和布局示例
{: #equipment-and-layout-examples}

打开 **电子产品（Electronics）** 查看原始晶体管放大器和 ESP32 站点。打开 **原理图（Schematics）** 查看本表中的其他图纸。

| 图纸 | 演示内容 | 可以尝试的操作 |
| --- | --- | --- |
| **晶体管放大器** | 原始 AMP.dsn 晶体管放大器原理图 | 跟踪其偏置和信号路径。若要查看可运行的建模重建版本，请使用 [SPICE 教程第 7 章](../SPICE-Tutorial-07/)。 |
| **小型办公室网络** | 机架中的路由器、PoE 交换机、配线架和空白面板，以及 ISP 终端、接入点和桌面交换机 | 跟踪机架上行链路和办公室布线；添加另一个相同的 1U 面板。 |
| **ESP32 温湿度和显示站** | 控制器、传感器和显示模块的连接 | 跟踪已标记的电源和信号引脚，然后根据所选模块进行调整。 |
| **家庭太阳能和电池规划** | A3 页面上的太阳能发电、储能和家庭能源设备 | 将电源路径与监测/控制链路分开跟踪。 |
| **双人播客录音室** | 麦克风、调音台/音频接口、录音电脑和监听设备 | 跟踪麦克风输入、录音输出和耳机馈送。 |
| **直流负载和波形测试台** | 电源、负载、波形发生器、示波器和仪表的连接 | 区分完整的仪器线缆与单根导线。 |
| **直流电机和限位控制测试台** | 电机驱动器、减速电机、控制连接和限位开关 | 将电机电源与 PWM/方向信号及限位信号分开跟踪。 |

六种设备布局均附有连接说明、假设条件和可能的扩展方式。办公室网络、太阳能和电池规划以及播客录音室还使用可编辑的 [网络表类型（Netlist Types）](../Netlist-Editor/#what-you-can-do-in-netlist-types)，以不同颜色和线宽区分线缆组。它们是物理/系统图纸，不含 SPICE 模型。原始放大器也是一个图纸示例；打开它不会自动将其转换为可运行的仿真。

未连接的插座可能是有意设置的。接触其他端点或插座的导线会形成实际连接，因此在调整布局时应仔细检查。嵌入式图形和引脚使这些示例便于移植，但不能替代实际设备的接线文档。

## 立体声晶体管耳机放大器项目
{: #stereo-transistor-headphone-amplifier-project}

此示例可在 TinyCAD Desktop 和 TinyCAD Web 中使用，适用于 Google Drive、Microsoft OneDrive 或 Dropbox，以及由文件系统提供支持的 Workspace 版本。保存或关闭所有未保存的文件，然后选择 **电子产品（Electronics）→ 立体声晶体管耳机放大器（Stereo transistor headphone amplifier）→ 打开项目（Open project）**。在 Desktop 中，选择目标位置，TinyCAD 会在该位置创建一个 **Amplifier Example** 子文件夹。在浏览器中，以项目形式打开示例时，请选择一个提供商。如果需要登录，TinyCAD 会在项目对话框中提供连接按钮。Google Drive 会直接在 **我的云端硬盘（My Drive）** 中创建文件夹；OneDrive 和 Dropbox 则会在 TinyCAD 的应用文件夹中创建文件夹。再次打开该示例会创建一个带有唯一文件夹名称的新副本。

立体声原理图链接到同一单声道电路的两个实例以及一个独立电源。使用[层级结构演练](../Hierarchical-Designs/#try-the-stereo-amplifier-project)探索这三张图纸。

## 仿真示例
{: #simulation-examples}

### SPICE 教程
{: #spice-tutorial}

此分组遵循[十一章 SPICE 课程](../SPICE-Tutorial/)。课程从分压器开始，随后介绍信号源、RC 充电、交流滤波器、二极管整流、重建的晶体管放大器以及设计探究。**从这里开始 — 使用教程（Start here — using the tutorials）** 条目会打开第一个分压器，并说明工作流程。

图纸中嵌入了符号、模型文本、分析设置和保留的参考结果。因此，**首次运行之前**可能已经能看到波形。选择 **运行（Run）**，为当前电路和设置进行新的数据采集。按照本章给出的预期值操作，并进行建议的更改，观察结果为何变化。

### XSPICE 和数字电路教程
{: #xspice-and-digital-tutorial}

此分组请使用 **TinyCAD Desktop**。[六章 XSPICE 课程](../XSPICE-Tutorial/)涵盖逻辑真值表、传播延迟、冒险、触发器、计数器、模拟/数字桥接和未知状态。浏览器版本不支持 XSPICE。浏览器仍可打开包含已保存 XSPICE 结果的图纸以供查看。

两个教程分组中共有 28 张不同的仿真图纸。额外的“从这里开始”条目指向与 SPICE 第一章相同的分压器。每节课程都链接到可下载的 `.dzn` 图纸和配套的 `.cir` 网表，可替代打开捆绑副本。请在 TinyCAD 中打开 `.dzn` 文件；`.cir` 文件是文本，可用于查看或交由兼容的外部仿真器使用。

## 保留你的实验成果
{: #keep-your-experiments}

编辑打开的副本不会更改捆绑的原始文件。重新打开同一捆绑示例即可获得新的起始版本。将自己的图纸另存为新名称以保留更改；如果想保留数值证据，请保存仿真结果。

**说明（Explanation）** 面板和 **仿真图表（Simulation charts）** 相互独立。关闭其中一个无需关闭另一个。在 Desktop 中，可通过 **视图（View）→ 显示图表（Show Charts）** 打开图表；在两种产品中，均可使用工具栏上的 **仿真（Simulation）→ 显示图表（Show charts）**。

分发已保存的图纸时，请附上读者需要的任何独立说明。捆绑的说明与打开示例相关联；单独打开已保存的副本后，不要假定说明仍会显示。图纸自身嵌入的文本注释仍是文件的一部分。

继续学习[首次仿真](../Simulation/#run-your-first-simulation)或[教程入门指南](../Tutorial-Start-Here/)。
