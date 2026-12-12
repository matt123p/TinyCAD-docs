---
layout: default
---
# 整理较大的设计
{: #organising-larger-designs}

如果原理图变得拥挤，请判断您需要的是更多绘图空间、用于存放相关文件的位置，还是可以重复使用的电路。

| 您需要什么 | 如何整理 |
| --- | --- |
| 可作为单个文件发送的独立图纸 | [保存为独立图纸](../Save-and-share/)。 |
| 同一电路需要更多空间 | [添加图纸](../Multiple-Sheet-Drawings/)。相同的网络标签会跨图纸连接。 |
| 将图纸、数据手册和库放在一起 | [打开项目文件夹](../Projects/)。文件选项卡用于切换文档，图纸选项卡用于在一张图纸内切换。 |
| 在多个位置使用的电路模块 | [在父图纸中放置子图纸](../Hierarchical-Designs/)。每个实例都通过命名端口拥有自己的连接。 |
| 可移交给其他用户的便携式设计 | [收集并检查项目文件](../Share-projects/)。 |
| 变更历史 | [在 TinyCAD Desktop 中使用 Git](../Project-Source-Control/)。 |

一个项目可以包含彼此独立的图纸。将两个文件放在同一文件夹中并不会使它们在电气上连接。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**生成可重复使用的子模块**

请助手在子原理图中绘制电路并标注其连接。确保这些标签与您在层次符号上添加的引脚相匹配。

[连接 AI 助手](../AI-Setup/)
[构建并重复使用子模块](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## 通过立体声放大器示例进行尝试
{: #try-it-with-the-stereo-amplifier}

[打开立体声放大器项目](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project)并展开 **Hierarchy**。打开 U1，然后打开 U2。两者都使用相同的单声道放大器图纸。在更改共用的子图纸之前，请先比较它们在父图纸中的连接。

项目可以使用 Desktop、Workspace 或已连接的云服务提供商。在仅使用本地文件的 TinyCAD Web 中，您仍然可以使用多张图纸。
