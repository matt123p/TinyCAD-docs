---
layout: default
---
# 仿真现有电路
{: #simulate-an-existing-circuit}

保存一份图纸副本。确定要测量的内容，例如分压器中点的电压。[检查连接](../Checking/)，并使用[标签](../Labels/)为节点命名。

## 检查每个元件
{: #check-each-part}

选择每个元件并检查其 **SPICE** 属性。原理图符号可能包含图形和引脚，但没有模型。[附加模型](../Bundled-SPICE-Models/)，并将模型端子与实际引脚编号进行比较。必要时检查[自定义模板](../SPICE-output/)。

在分压器示例中，选择 R1 并打开 **SPICE → 查看 SPICE 定义（View SPICE definition）**。理想电阻模板使用引脚 1 和 2。回流路径连接到节点 0。

![带有接地节点 0 且选中 R1 的分压器，显示理想电阻模板中的引脚 1 和 2](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**补全仿真设置**

请助手为每个未建模元件查找模型。让它将所有假设值与数据手册值分开列出，以便你测试这些值对结果的影响。

**AI 可能出错。切勿依赖 AI 进行关键电路设计。**
{: .manual-ai-warning}

[连接 AI 助手](../AI-Setup/)
[查找并检查 SPICE 模型](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## 设置实验
{: #set-up-an-experiment}

1. [将地连接到节点 0](../Simulation/#ground-connections-and-models)。检查电源引脚和回流路径。
2. 检查是否有信号源驱动电路。如有需要，使用 **仿真 → SPICE → 插入信号源（Insert Source）**。在要测量的位置[添加探针](../Simulation-Sources-and-Instruments/#probes-and-ground)。
3. 选择 **仿真 → 仿真（Simulate）**，添加仿真图纸或打开现有设置。要获取稳定的直流电压，请选择 **工作点（Operating Point）**。对于变化的信号，请[选择能够解答你问题的分析类型](../Simulation-Analyses/)。
4. 选择信号，点击 **运行（Run）**，然后在 **历史记录（History）** 中打开最新完成的采集结果。将 **数据（Data）** 或[图表](../Simulation-Charts-and-Measurements/)与预测结果进行比较。

![分压器仿真图纸上的设置，已选择“测量直流 — 工作点”](/v4/Images/tasks/op-setup.png)

如果运行失败，请先查看 **诊断（Diagnostics）**，然后[检查报告的问题](../Simulation-Troubleshooting/)。编辑后，请重新运行再比较结果。[将实验保存](../Simulation/#save-and-share-results)为 .dzn 图纸。
