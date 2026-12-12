---
layout: default
---
# 使用 AI 助手
{: #working-with-the-ai-assistant}

TinyCAD 的 AI 助手可将书面指令、数据手册和电路图像转换为可编辑的符号和图纸。它与常规编辑器协同工作：您可以让它创建电路、向当前打开的图纸添加元件、构建符号库，或解释现有连接。

**仅限桌面版：** AI 助手（聊天机器人）仅可在 TinyCAD 桌面应用中使用。浏览器版不可用。

在桌面应用的工具栏中打开 **聊天** 即可使用。 [连接服务提供商](../AI-Setup/)，然后 [尝试绘图或库任务](../AI-Tasks/)。

## 功能
{: #what-it-can-do}

| 任务 | 助手可提供的帮助 |
| --- | --- |
| **创建元件符号** | 根据指定的元件和封装生成可编辑图形、物理引脚编号、引脚名称和电气类型。若引脚排列很重要，请附上制造商的数据手册。 |
| **创建或扩展符号库** | 将多个可重复使用的元件添加到正在编辑的 `.tclib` 库中，包括名称、说明和引脚映射。较大的集合可以分批逐步构建。 |
| **绘制电路** | 查找合适的符号、放置元件、设置数值和参考标号、用导线和标签连接引脚，并添加说明性注释。 |
| **扩展现有图纸** | 添加连接器、去耦电容器、传感器、驱动器或其他功能模块，同时保留图纸的其余部分。 |
| **解释或检查电路** | 读取当前图纸和网表，描述信号路径，识别网络上的引脚，并检查连接性或设计规则错误。 |
| **根据文档重建图纸** | 读取附加的 PDF 或电路图像并创建可编辑的初稿；遇到不清楚的元件或连接时会询问您。 |
| **整理布局** | 使用 TinyCAD 的布局和连接检查功能，重新排列整张图纸或指定部分。 |
| **导出结果** | 仅在您明确要求生成文件时，生成可下载的图纸或符号库。 |

生成的结果是 TinyCAD 对象，您可以选择、编辑、布线并保存。在图纸中，新创建的符号会放置在图纸上，等待连接。在库中，新元件会成为该库中的条目。您无需从对话中复制 XML，也无需配置单独的 MCP 服务器。

助手会先在[随附库](../Bundled-Libraries/)中查找，然后在需要时搜索 TinyCAD.net 公共集合。它可以搜索当前未在库选择器中选中的随附集合。公共符号搜索需要互联网连接，即使您使用的是本地 AI 模型也不例外。

若要使用可重复的元件，请先[创建或打开自定义库以进行编辑](../Custom-symbol-libraries/)，然后在该库窗口中打开聊天。若要绘制电路，请让目标图纸窗口保持激活状态。请告知助手您指的是哪张图纸、哪些元件参考标号或哪个功能模块。目前 AI 符号检索和放置支持**单单元符号**；对于助手无法导入的多单元元件，请使用常规符号编辑器。

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="在 TinyCAD 桌面版中根据数据手册创建符号。AI 处理等待过程以 12 倍速显示并在屏幕上标示；交互和结果则以正常速度显示。" %}

## 设置连接
{: #set-up-a-connection}

[选择服务提供商并连接](../AI-Setup/)。上传文件前，请参阅[隐私和保存](../AI-Setup/#settings-privacy-and-saving)。

## 选择下一项任务
{: #choose-your-next-task}

- [附加数据手册和电路图像](../AI-Tasks/#attach-datasheets-and-circuit-images)。
- [生成电路模块](../AI-Tasks/#generate-a-circuit-block)或[在项目中重复使用子模块](../AI-Tasks/#create-a-reusable-sub-block)。
- [绘制电路](../AI-Tasks/#create-a-complete-circuit)或[扩展图纸](../AI-Tasks/#add-parts-without-redrawing-the-circuit)。
- [根据数据手册创建元件](../AI-Tasks/#create-a-symbol-from-a-datasheet)或[构建库](../AI-Tasks/#build-a-reusable-library)。
- [查找 SPICE 模型](../AI-Tasks/#find-or-attach-a-spice-model)或[检查 XSPICE 假设](../AI-Tasks/#check-xspice-assumptions)。
- [查询采购信息](../AI-Tasks/#research-parts-for-a-bill-of-materials)。
- [审查更改](../AI-Tasks/#review-an-edit)或[排查连接问题](../AI-Setup/#troubleshooting)。
