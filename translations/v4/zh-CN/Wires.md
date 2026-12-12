---
layout: default
---
# 用导线连接元件
{: #connect-components-with-wires}

导线是 TinyCAD 原理图中具有电气连接作用的连线。

如果需要用于 DRC、网表生成、SPICE/PCB 导出或跨图纸连接的电气连接关系，
请使用导线对象（而非注释线）。

## 导线为何重要
{: #why-wires-matter}

- 导线定义电气网络。
- 导线会吸附到符号引脚和其他有效连接点。
- TinyCAD 使用导线连接关系进行规则检查并生成输出。

使用注释线代替导线在视觉上可能看起来正确，但对工具而言，
电路将处于电气断开状态。

## 导线路由模式
{: #wire-routing-modes}
{: #wire-routing-modes}

在 TinyCAD v4.0.11 中，使用“导线”旁边的选择器来选择新线段的绘制方式。

| 模式 | 行为 |
|---|---|
| **90°** | 水平和垂直布线。 |
| **45°** | 布线方向限制为 TinyCAD 的 45° 方向。 |
| **自由** | 可按任意角度绘制直线段。 |

选择一种模式会启用“导线”，并保留当前活动的导线预览。放置下一段线之前，您可以更改模式。网格吸附仍是独立设置。要在两个连接点之间自动布线，请使用旁边的[点到点导线工具](#auto-routing)。

![显示 90°、45° 和“自由”选项的导线工具栏选择器。](../Images/wire-routing-modes.png)

## 放置导线
{: #placing-wires}
{: #placing-wires}

1. 选择“导线”工具。
2. 单击有效连接点以开始——不过这并非绝对必要。您可以在任意位置放置导线。有效连接点会以红色圆圈标示。
3. 根据需要单击以放置拐角/线段。
4. 在另一个有效连接点结束，或者
5. 右键单击以结束布线模式。

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="演示如何放置导线的视频讲解。"
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;下载
	</a>
</p>

## 使用点到点导线自动布线
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**点到点导线 (Point-to-Point Wire)** 会在两个连接点之间选择一条路径，并为您放置
导线线段。它适用于日常鼠标操作，在触摸屏上尤其方便，因为点击两个端点比逐一放置每个拐角更容易。

1. 在工具栏的导线模式选择器旁，选择**点到点导线 (Point-to-Point Wire)**。
2. 单击或轻触起始符号引脚或现有导线。有效连接点会以红色圆圈标示。
3. 将指针移至目标引脚或导线，预览自动生成的路径。
4. 单击或轻触目标位置以放置完整连接。TinyCAD 会选中新导线线段并退出布线工具。再次选择**点到点导线
   (Point-to-Point Wire)** 可创建另一条连接。

与普通“导线”工具不同，两个端点都必须是有效连接点；
单击空白处不会放置拐角。右键单击可取消尚未完成的路径。如果您想自行选择拐角，请使用[导线](#placing-wires)。

试试[自动布线示例图](../examples/Auto-route%20example.dsn)。
电阻和 LED 位于网格上，两者之间的连接尚未完成。

首先，选择“点到点导线”，然后选择 R1 的右侧引脚。

![1. 开始时 R1 和 D1 尚未连接。红色圆圈标示 R1 上的起始引脚。](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

接下来，将指针移至 D1 的顶部引脚。预览会显示路径及其拐角，供您确认后再放置。

![2. 预览到 D1 的自动布线路径。红色圆圈标示目标引脚。](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

最后，单击或轻触 D1 的引脚。TinyCAD 会一次性放置所有线段。

![3. 确认目标位置，以放置完整连接（包括拐角）。](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

在触摸屏上，您可以直接轻触两个端点。对于较小或较拥挤的引脚，请使用[放大镜](../Touch-controls/#precise-placement-with-the-loupe)：对准
每个端点并按**单击**。您无需沿路径拖动，也无需轻触拐角。检查完成的连接，并根据需要调整其线段。

## 吸附和连接点
{: #snapping-and-junctions}

- 导线会吸附到引脚和现有导线。
- 需要时会自动添加连接点。
- 交叉导线不会连接，除非存在连接点。

## 整理现有布局
{: #tidying-an-existing-layout}

使用[布局整理（自动布局）](../Layout-Tidy-Up/)，在整张图纸或所选区域内重新排列现有元件、导线和标签。点到点导线用于创建新连接；自动布局用于整理已有连接。

## 编辑导线
{: #editing-wires}

要编辑导线，只需单击它。然后，您可以拖动导线本身来移动整段导线，也可以拖动移动框来移动导线端点。

[检查已连接的引脚](../Netlist-Editor/) 或[修复缺失的连接](../Connection-problems/)。要突出显示电源，请[更改网络颜色和线宽](../Netlist-Editor/#how-to-assign-a-type-to-a-net)。
