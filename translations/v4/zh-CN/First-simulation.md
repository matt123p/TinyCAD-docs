---
layout: default
---
# 运行首次仿真
{: #run-your-first-simulation}

在 TinyCAD Web 或 Desktop 中使用准备好的分压器。两个阻值相同的电阻将 5 V 电源电压均分。预期 OUT 处的电压为 **2.5 V**。

## 测量中点
{: #measure-the-midpoint}

1. 在浏览器标题栏中选择 **打开示例 (Open Example)**，或在 Desktop 中选择 **文件 → 打开示例 (File → Open Example)**。
2. 选择 **SPICE 教程 → 分压器 → 打开图纸**。
3. 检查电路：一个 5 V 电源为两个串联的 1 kΩ 电阻供电。**OUT** 是它们的中点，底部导线接地，标记为 **0**。
4. 在工作表栏中选择 **divider 仿真工作表**。它的时钟状图标可将其与原理图工作表区分开。打开 **设置 (Setup)**，并保持选中 **工作点 (Operating Point)**。
5. 选择 **运行 (Run)**。运行完成后，打开 **历史记录 (History)** 并选择新完成的采集记录。
6. 打开 **数据 (Data)**。中点电压为 **2.5 V**。电源电流为 **−2.5 mA**，因为 ngspice 的电压源电流参考方向指向其正端；在此电路中，供电的电源电流为负值。
7. 在电路工作表上，将 R2 的 **值 (Value)** 设为 **2k**，并保持 R1 为 **1k**。返回仿真工作表。再次运行并选择新的采集记录。OUT 应升至约 **3.33 V**（5 × 2 / 3）。

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="打开捆绑的分压器，检查其设置，并在浏览器中运行一次新的 ngspice 采集。数据表确认 OUT 处的电压为 2.5 V，流经电源的电流为 −2.5 mA。" %}

此示例包含一条保留的参考采集记录。打开示例后立即看到结果，并不意味着已经运行了新的计算。**历史记录 (History)** 会将保存的结果与通过“运行”创建的采集记录区分开来。

如果数值没有变化，请检查 **历史记录 (History)** 中选中的运行记录以及电阻值。如果运行失败，请参阅[仿真故障排除](../Simulation-Troubleshooting/)。

使用 **另存为 (Save As)** 来[保留结果](../Simulation/#save-and-share-results)。继续学习[第一节 SPICE 课程](../SPICE-Tutorial-01/)以了解计算过程，或[准备自己的电路](../Prepare-simulation/)。
