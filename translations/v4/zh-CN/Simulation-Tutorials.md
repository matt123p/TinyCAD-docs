---
layout: default
title: Simulation tutorial downloads and resources
---
# 教程下载与资源
{: #tutorial-downloads-and-resources}

使用此页面查找录制视频或特定图纸及其 SPICE 文本。若要按顺序学习课程，请[选择一门课程](../Tutorial-Start-Here/)，并按照 [SPICE](../SPICE-Tutorial/) 或 [XSPICE](../XSPICE-Tutorial/) 章节列表学习。

所有这些示例都已打包。请在浏览器中使用 **打开示例**，或在桌面版中选择 **文件 → 打开示例**，然后选择课程和图纸，再选择 **打开图纸**。使用 **另存为** 保存所做的更改。

- [视频演示](#video-walkthroughs)
- [模拟电路图纸和网表](#analogue-drawing-downloads)
- [数字电路图纸和网表](#xspice-drawing-downloads)

## 视频演示
{: #video-walkthroughs}

五段简短视频演示了最适合通过观看控件操作来学习的步骤。
视频使用浏览器中的 TinyCAD 和打包的 ngspice。请在
课程内嵌播放器中播放，或在 Markdown 查看器中使用以下链接：

| 课程 | 演示内容 |
| --- | --- |
| 1 | [打开、运行并更改分压器](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [源设置和波形预览](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [RC 充电、时间步长和时间常数](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [交流幅值、dB、相位和截止频率](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [测量整流器稳定后的纹波](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

视频是对书面说明和图示的补充。方程、假设和预期值请参阅章节
正文。桌面版菜单与浏览器版不同；在桌面版中使用“文件 → 打开示例”。

## 数字示例
{: #digital-examples}
{: #xspice-and-digital-simulation}

XSPICE 示例需要 TinyCAD Desktop 的原生引擎。普通 SPICE
示例使用模拟模型，但此资源包的数值验证使用了随附的原生 ngspice 47
完成。原生运行成功并不意味着已测试所有浏览器/版本组合。

电路图由重新打开的 TinyCAD 图纸渲染而成。结果图是求解器实际
数据的绘图，而非手绘的预期波形。图注会单独标明应用程序截图。
模型、温度、时间步长或引擎版本发生变化时，数值与
印刷值略有差异属于正常现象。

## 手册参考
{: #manual-reference}

有关当前控件、模型、分析设置、图表和故障排除，请参阅 [仿真](/v4/Simulation/) 和 [打包示例](/v4/Bundled-Examples/)。桌面版中的访问路径为 **文件 → 打开示例** 和 **视图 → 查看说明**。

## 模拟电路图纸下载
{: #analogue-drawing-downloads}

使用打包的示例浏览器，或在此处下载图纸并在 TinyCAD 中打开。网表以文本形式单独提供。

| 示例 | 图纸 | 网表 |
| --- | --- | --- |
| amp-ac | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/divider.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [TinyCAD 图纸](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## XSPICE 图纸下载
{: #xspice-drawing-downloads}

使用打包的示例浏览器，或在此处下载图纸并在 TinyCAD 中打开。网表以文本形式单独提供。

| 示例 | 图纸 | 网表 |
| --- | --- | --- |
| logic-buffer | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [TinyCAD 图纸](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [SPICE 文本](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
