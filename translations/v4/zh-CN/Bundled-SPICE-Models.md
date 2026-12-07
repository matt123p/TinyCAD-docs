---
layout: default
---
# 捆绑的 SPICE 模型
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[使用 AI 查找并附加 SPICE 模型](../AI-Assistant/#find-or-attach-a-spice-model)

准备电路以进行仿真时，请让 TinyCAD 助手将设计中的元件与捆绑的 SPICE 模型进行匹配。它可以检查端子映射并将模型附加到符号。还可以让它标记仍需要模型的元件。

</aside>

TinyCAD 包含一个离线 SPICE 模型目录。使用捆绑模型通过 ngspice 仿真元件、比较候选器件，或从已知可用的定义开始创建 Custom 模型。TinyCAD Web 和 Desktop App 均提供这些模型。应用加载后，选择器将在本地运行。

## 从带模型的符号开始
{: #start-with-a-modelled-symbol}

在侧边栏中打开 **Standard → SPICE essentials**，或使用工具栏上的 **Simulation → SPICE components**。选择 **More…** 浏览完整符号库。全部 29 个 SPICE essentials 符号均带有捆绑模型和预设引脚映射。大多数使用 **TinyCAD Basic** 模型。LM358 和 LM324 使用完整的 OpenJellyBean 封装模型。

放置符号，在图纸上选中它，然后打开底部 **Symbol** 面板中的 **SPICE**。**Bundled** 会显示已链接的模型及其来源。**Value**、**Wiper** 和 **Initial Voltage** 等普通符号字段仍可控制使用这些字段的 TinyCAD Basic 模型。例如，将电阻的 **Value** 设为 `10k`，即可使用默认的 **Ideal resistor** 模型仿真 10 kΩ。

![已放置符号的 SPICE 选项卡显示已选中 Bundled，并链接到 TinyCAD Basic 黄色 LED 模型。](/v4/Images/simulation/bundled-spice-properties.png)

若要在完整电路中尝试此操作，请选择 **Open Example → SPICE tutorial → divider**，然后选中其中一个电阻。其 **SPICE** 选项卡会显示 **Ideal resistor** 链接。更改电阻值，然后再次运行该示例的 Operating Point 设置。保留的结果表示编辑前的电路。

## 选择并附加模型
{: #choose-and-attach-a-model}

1. 打开符号的 **SPICE** 选项卡。选择 **Bundled**，然后选择 **Find SPICE model…**。
2. 输入零件编号、别名、模型 ID 或器件系列。清空搜索框即可查看该符号可用的选项。
3. 选择一行。表格下方的详细信息会显示模型说明、来源、端子顺序以及任何可调参数。展开 **View SPICE definition**，查看实例模板及其使用的模型卡或子电路。选择来源链接可查看原始定义，或查看上游归档及成员文件名。
4. 检查引脚映射并设置参数覆盖值。选择 **Select SPICE model**。在图纸中，这会更改选中的放置实例，且可以撤销。

![黄色 LED 的 Find SPICE model 对话框。所选 circsim 模型显示其来源，以及经过验证的阳极和阴极引脚编号。](/v4/Images/simulation/bundled-spice-picker.png)

**SPICE essentials 符号**仅列出已针对该符号引脚布局验证映射的模型。有些符号只有 Basic 默认模型。例如，黄色 LED 提供其 Basic 模型和 circsim 黄色 LED 模型。标准 NPN 晶体管可以使用通用模型，也可以使用其他模型，例如 OpenJellyBean 的 `2N3904_OJ`，集电极、基极和发射极已分别映射到引脚 3、1 和 2。

**其他符号**（包括缺少库标识的旧放置实例）可以浏览对应版本的完整目录。检查建议的匹配项，并为每个模型端子选择一个不同的物理引脚。包括电源引脚，即使它们在原理图中隐藏也不例外。使用符号经过验证的封装引脚排列以及模型的端子顺序。将模型未包含的物理引脚留在映射之外。引脚数量或功能不正确的临时符号必须先修正，才能用于表示该器件。

![自定义库中 741 符号的手动引脚映射，五个 circsim LM741 端子分配到物理引脚 3、2、6、7 和 4。](/v4/Images/simulation/bundled-spice-pin-mapping.png)

此示例使用引脚 3（同相）、2（反相）、6（输出）、7（正电源）和 4（负电源），将 circsim `LM741` 模型映射到 741 符号。该模型不包含调零引脚。对于多单元库符号，TinyCAD 会提供将使用该模板的各单元共用的引脚编号。如果符号和仿真需要完整封装，请选择完整封装模型。

如果选择器显示 **No models match this search**，请清空搜索内容或尝试更宽泛的搜索词。带标签的符号可能只提供已验证的选项。若要使用其他模型，请检查器件的引脚排列，并使用合适的[自定义库符号](../Custom-symbol-libraries/)或 Custom 定义。

## 选择合适的详细程度
{: #choose-the-right-level-of-detail}

| 想要了解的内容 | 建议开始使用的模型 |
| --- | --- |
| 检查分压器、RC 时间常数或基本电路行为 | 使用 TinyCAD Basic。当寄生效应和容差不属于要探究的问题时，理想模型很有用。 |
| 探究特定零件的偏置、增益、二极管正向压降或开关行为 | 搜索准确的零件型号或有文档记录的等效型号。根据电压、电流、温度和频率，检查说明和模型假设。 |
| 准确模型不可用时，探究替代器件 | 使用有文档记录的直接替换候选器件，或该器件系列的通用模型。另行验证封装引脚功能、电源极性和工作限值。记录近似模拟了哪些行为。 |
| 研究噪声、输入共模范围、热漂移或工艺角等限制 | 检查模型是否明确涵盖该效应。必要时，使用合适的制造商模型或工艺模型作为 [Custom 定义](../SPICE-output/#models-templates-and-pin-order)。 |

捆绑模型描述的是典型行为。例如，circsim 741 表示标称增益、带宽、转换速率、失调和电源电流。它使用高阻抗输入级。circsim 黄色 LED 模型针对 20 mA 时 2.10 V 的拟合值描述电气行为。光输出、器件额定值和最坏情况行为需要各自的依据。

## 设置库默认值或编辑 Custom 副本
{: #set-a-library-default-or-edit-a-custom-copy}

- **用于后续放置实例**：打开可编辑的 `.tclib` 库并选择符号。打开其 **SPICE** 选项卡，并使用相同的模型选择器。保存库。所选定义将成为以后从该条目放置实例时的默认值。现有放置实例保留其已保存的定义。
- **用于单个放置实例**：在原理图上选中该实例并更改其 **SPICE** 属性。这适用于在同一张图纸中并排比较两个模型。
- **编辑模型文本**：在已链接符号上选择 **Custom**。TinyCAD 会将实例模板和任何必需的定义复制到可编辑字段中，并应用已映射的引脚。对于带定义的模型，本地副本使用限定在该放置实例范围内的名称，因此可以与捆绑的原始模型同时运行。对于理想电阻，实例模板本身就足够。

切换回 **Bundled** 会恢复链接的模型。再次切换到 **Custom** 可取回你的编辑内容。所选模式决定使用哪个定义，并且两种设置在保存和重新打开后都会保留。**Remove attached model** 会移除链接；如果之前保存过模板，则会恢复该模板。

受支持的 [KiCad SPICE 导入](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols)会显示在 **Custom** 下。若要将导入的定义保留为以后放置实例时的默认值，请导入到可编辑库并保存。

## 运行、保存和共享
{: #run-save-and-share}

1. 连接已映射的引脚和电源，包括连接到 SPICE 地 **0**。
2. 创建或打开一个[仿真图纸](../Simulation/)，在 **Setup** 中选择分析类型，然后选择 **Run**。系统会自动解析当前启用的捆绑模型。使用 **Setup → SPICE models** 附加 Custom 模型所需的额外文件。
3. 打开 **Diagnostics → Generate circuit text**，检查展开后的实例行和模型引用。如果结果看起来不正确，请检查引脚顺序和电源网络。

图纸会保留每个模型的修订版本、映射引脚和参数设置，并为每个引用的模型包保存一份副本。保存图纸即可共享电路及其模型定义。仅适用于 Desktop 的 XSPICE 模型仍需使用 Desktop 引擎运行。**Generate Spice NetList** 会将引用的捆绑定义嵌入 SPICE 输出。有关导出选项以及仿真网表与图纸之间的区别，请参阅 [SPICE 模型与网表输出](../SPICE-output/#inspect-and-export-a-spice-netlist)。

## 目录内容和来源
{: #catalog-contents-and-sources}

TinyCAD Web 包含 97 个目录模型。Desktop App 还添加了三个需要原生 XSPICE 的定义。请使用每个模型详细信息中的链接查看准确的模型来源。TinyCAD 随模型包提供许可声明，这些声明也可在 **About TinyCAD** 中查看。

| 模型包 | 模型数 | 示例 |
| --- | ---: | --- |
| TinyCAD Basic | 20 | 理想电阻、电容和电感，独立源，电位器和变压器模板，通用半导体，741，以及谐振器 |
| OpenJellyBean | 42 | 双极结型晶体管、MOSFET、JFET、信号二极管和肖特基二极管、齐纳二极管、LED、运算放大器通道和封装，以及电位器 |
| circsim | 15 | LM741、黄色 LED、LM393、LM339、NE5532、NE555、光耦、稳压器和功率 MOSFET |
| Spice_Files | 14 | 通用二极管和 LED、整流桥、光耦、开关、继电器、16 MHz 晶体和 10:1 变压器 |
| ngspice 特殊模型 | 1 | ICL8038 波形发生器 |
| ngspice 特殊模型（Desktop） | 3 | LTC1044HV 电压反转器、LR8 稳压器及其辅助运算放大器 |
| SkyWater SKY130 | 1 | 带衬底端子的标称集成 PNP 晶体管 |
| GlobalFoundries GF180MCU | 3 | 标称 MIM 电容，电容密度分别为 1.0、1.5 和 2.0 fF/µm² |
| IHP SG13G2 | 1 | 标称 pnpMPA 集成 PNP 晶体管 |

晶圆厂条目是选定的标称模型。完整工艺套件提供独立的模型树、工艺角和仿真器设置。有关来源清单、许可和适用于 SPICE essentials 的已验证替代模型，请参阅[目录参考](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources)。

## 使用 Desktop AI 助手
{: #ask-the-desktop-ai-assistant}

明确请求 SPICE 支持时，[Desktop AI 助手](../AI-Assistant/)可以搜索本地目录、检查模型文本和来源，并检查模型到符号的映射。它可以将模型附加到已放置的元件，或在添加新的库元件时将模型保存为默认值。替换现有 Custom 模板前，它会先征求许可。对于普通的原理图或符号操作，它会保留提供的默认设置。

若要进行只读比较，请尝试：“为 Q1 查找捆绑的 SPICE 模型。比较其端子顺序和限制与预期零件的差异。保持图纸不变。”

若要请求编辑，请尝试：“在检查 Q1 的物理引脚映射后，将捆绑的 2N3904 模型附加到 Q1。向我显示来源和所有假设。”
