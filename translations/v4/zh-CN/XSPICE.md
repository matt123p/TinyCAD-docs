---
layout: default
---
# 仿真数字电路
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

在 TinyCAD Desktop 中使用 XSPICE 测试逻辑门、时钟以及组合模拟和数字信号的电路。

## 运行数字示例
{: #run-a-digital-example}
{: #run-the-digital-course}

1. 选择 **文件 → 打开示例 → XSPICE 和数字教程**。
2. 打开 **logic-hazard**，并选择其 Simulation 工作表。
3. 选择 **运行**。将输出脉冲与[时序示例](../XSPICE-Tutorial-03/)进行比较。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**检查数字模型的假设**

请助手指出模型中的门延迟和桥接阈值。如果缺少数据，请它给出清楚标注的估算值，然后使用不同数值重新运行电路。

**AI 可能出错。不要依赖 AI 进行关键电路设计。**
{: .manual-ai-warning}

[连接 AI 助手](../AI-Setup/)
[检查 XSPICE 假设](../AI-Tasks/#check-xspice-assumptions)

</aside>

**使用浏览器？** 您可以查看已保存的 XSPICE 结果。若要运行新的 XSPICE 仿真，请在 Desktop 中打开图纸。

## 选择合适的逻辑模型
{: #choose-the-right-logic-model}

| 方法 | 工作原理 | 适用场景 |
| --- | --- | --- |
| 内置的 **数字逻辑**和**功能模块** | 带有已配置电源和阈值的便携式模拟行为 SPICE 模型 | 浏览器和 Desktop 中的系统级研究 |
| XSPICE 教程符号/模型 | 事件驱动逻辑、延迟、存储以及显式模拟/数字桥接 | Desktop 原生混合信号仿真 |

因此，外观相似的逻辑门可能采用不同的建模约定。不要仅凭外观就用一种替代另一种。这两种方法都无法让 ESP32、Raspberry Pi 或 Arduino 板卡图片执行固件。TinyCAD 集成不是通用 HDL 或嵌入式软件执行环境。

## 模拟节点与数字节点
{: #analogue-and-digital-nodes}

模拟节点承载连续变化的电压/电流。数字事件节点承载状态。**ADC 桥**使用阈值将模拟输入映射为数字状态；**DAC 桥**则将数字状态映射回模拟输出电平。这些桥接描述的是仿真器域之间的转换，并不一定代表完整的物理 ADC/DAC 器件。

检查阈值、电源电平和输出负载。介于有效逻辑阈值之间的电压可能会产生未知状态。在时钟/复位条件确定状态之前，存储元件可能保持未知。未知状态是有用的诊断信息；若直接将其替换为假定的 0，可能会掩盖真实的时序或初始化问题。

传播延迟意味着时间因素不可忽略。即使静态真值表看起来正确，不同路径延迟的门也可能产生冒险。选择足够小的瞬态最大步长，以解析模拟响应和您要测量的时序。不要仅凭粗略的显示结果推断事件延迟。

## 探索数字课程
{: #explore-the-digital-course}

[六章 XSPICE 教程](../XSPICE-Tutorial/)涵盖桥接与首次运行、逻辑门与真值表、冒险、触发器、计数器以及混合信号滤波。教程包含电路图、求解器曲线图和可下载的配套资料。

使用 **视图 → 查看说明**查看课程笔记。每个示例都包含代码模型和已保存的运行结果。更改阈值、延迟、复位或时钟时序之前，请先保存副本。

## 上游参考资料
{: #upstream-reference}

XSPICE 通过代码模型和与模拟求解器协调的事件驱动仿真系统扩展了 ngspice。它适用于逻辑门、时钟、存储以及模拟/数字混合系统。有关上游架构，请参阅官方的 [XSPICE 概述](https://ngspice.sourceforge.io/xspice.html)。

代码模型语法和支持的端口，请参阅官方的 [ngspice 文档和手册](https://ngspice.sourceforge.io/docs.html)。[XSPICE HOWTO](https://ngspice.sourceforge.io/xspicehowto.html)介绍了代码模型的开发，而 [XSPICE 用法](https://ngspice.sourceforge.io/xspiceusage.html)提供了更多示例和背景信息。这些资源介绍的是整个 ngspice。TinyCAD 使用其内置的原生模块；它不会通过图纸附件加载用户提供的任意编译代码模型。
