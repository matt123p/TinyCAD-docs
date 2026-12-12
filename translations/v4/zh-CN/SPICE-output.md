---
layout: default
---
# 导出 SPICE 并自定义模型
{: #export-spice-and-customise-models}

TinyCAD 支持 [集成 ngspice 仿真](../Simulation/) 和 SPICE 网表导出，以供外部仿真器使用。两者都依赖元件的 SPICE 模板和引脚映射。符号的外观本身并不能描述其电气行为。

若要选择 TinyCAD 中已包含的模型，请从 [内置 SPICE 模型](../Bundled-SPICE-Models/) 开始。

<aside class="manual-ai-callout" markdown="1">

**AI 助手 · TinyCAD Desktop**

**导出前检查模型**

请助手查找合适的 SPICE 模型，并将其端子顺序与符号引脚进行比较。导出前请验证所有建议的映射，并标明任何假设。

**AI 可能出错。请勿将 AI 用于关键电路设计。**
{: .manual-ai-warning}

[连接 AI 助手](../AI-Setup/)
[查找并检查 SPICE 模型](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## 模型、模板与引脚顺序
{: #models-templates-and-pin-order}

电阻可以使用原生 SPICE 元件。晶体管可能需要一个 `.model`；更复杂的器件可以使用 `.subckt`。已放置符号的 SPICE 设置会将其物理引脚编号连接到模型所需的端子。请检查符号属性中的 **SPICE** 选项卡；实例属性可以覆盖符号默认值。

模板使用：

- **`%(pin)`** 表示指定 TinyCAD 引脚编号所连接网络的名称。
- **`$(attribute)`** 表示元件属性。
- **`refnum`** 表示经过特殊处理的参考标号后缀，以便保留模板的 SPICE 器件前缀。

例如，电阻模板可以是：

```text
R$(refnum) %(1) %(2) $(Value)
```

对于参考标号 R3、网络 7 和 9，以及值 `10k`，它会生成：

```spice
R3 7 9 10k
```

底层模型模板属性是 **`$$SPICE`**；前导文本是 **`$$SPICE_PROLOG`**。模板可以重新排列引脚：不要假定原理图引脚 1 就是 SPICE 的第一个端子。BJT 元件要求端子顺序为 **集电极、基极、发射极**。如果某个符号将基极编号为 1、发射极编号为 2、集电极编号为 3，则模板必须按此顺序替换为 `%(3) %(1) %(2)`。子电路使用其 `.subckt` 行中声明的顺序，该顺序可能与器件封装不同。

应结合实际符号和模型进行检查。电源引脚、隐藏引脚、晶体管变体和运算放大器模型经常会导致不匹配。通用的 741 风格行为模型并不是经过制造商认证的完整 741 宏模型。

## 在集成仿真中使用模型
{: #use-a-model-in-integrated-simulation}

1. 从[内置模型](../Bundled-SPICE-Models/) 开始，或向符号添加合适的 Custom 模板。确认引脚映射与模型的端子顺序一致。
2. TinyCAD 会自动解析链接的内置模型。如果 Custom 模型需要外部文本，请使用 **Setup → SPICE models**，并通过类似 `part.lib`、`part.cir` 或 `part.mod` 的逻辑文件名附加该文本。
3. 通过这些附加文件解析 `.include` 和 `.lib` 依赖项。保存图纸，以便将所需定义与图纸一同保留。
4. 连接地 **0**，在 **Setup** 中设置分析，然后运行并检查诊断信息。

托管引擎不会从网站获取模型，也不会读取计算机上的任意绝对路径。请明确提供依赖项。它也不会执行任意 shell 命令、`.control` 脚本、启动文件、外部提供的原生模块或基于文件的器件依赖项。使用仿真器特定语法的供应商模型可能需要调整；“兼容 SPICE”并不保证方言完全相同。

TinyCAD 的集成 Simulation sheet 管理分析命令和最终的 `.end`。**不需要旧版 RUN 符号。** 将旧分析设置移入 Setup，并在调整以导出为目的的图纸时删除旧版 RUN 符号。从任何剩余的元件属性中删除分析语句和 `.end`；集成元件模板路径会拒绝这些命令。

重新分发供应商模型前，请检查其许可协议。检查文档中规定的引脚顺序、单位、模型假设和支持的仿真器。请将制造商文档与建模笔记一并保存。

## 检查并导出 SPICE 网表
{: #inspect-and-export-a-spice-netlist}

网表是对器件及其连接节点的文本描述。地的名称为 `0`。典型内容包括模型/设置定义、元件行、分析指令以及最终的 `.end`。可检查以下内容：

- 每个元件是否引用了预期的模型和值？
- 相连的引脚是否具有预期的网络名称？
- 电源/回路网络是否存在，包括 0？
- 半导体或子电路的端子顺序是否正确？
- 所有模型定义和包含的文本是否都可供所选引擎使用？

对于集成设置，请打开 **Simulation sheet → Diagnostics → Generate circuit text**，检查展开后的电路文本，然后选择 **Export circuit** 以保存 `simulation.cir`。该文件包含托管分析，并可能引用单独的模型文件 `.include`。外部仿真器需要在指定位置放置这些文件的副本。

对于旧版基于模板的导出，请使用浏览器 File 菜单或 Desktop Tools 菜单中的独立 **Generate Spice NetList** 命令。该命令与面向 PCB 的 [Generate Netlist](../Generate-Netlist/) 对话框不同。请提供 Custom 模板使用的所有外部依赖项，并检查分析和运行指令是否适用于外部引擎。也可以直接检查配套教程 `.cir` 文件。**在 TinyCAD 中打开 `.dzn` 图纸；`.cir` 网表不是 TinyCAD 图纸文件。**

### 旧版导出模板
{: #legacy-export-templates}

面向导出的模板系统支持按实例设置模型正文，以及按符号设置前导和尾随内容。相同的前导/尾随内容会被去重。优先级范围为 0 到 9：前导内容按优先级从低到高排列；尾随内容中优先级 0 排在最后。

旧图纸可能使用没有引脚的 **RUN** 符号，其前导/尾随内容为导出的电路文件提供分析指令和结束指令。这是一种导出约定，并不表示需要在集成 Simulation sheet 中添加 RUN。请在单独的仿真器中运行导出的文件之前检查这些语句。

### 条件模板
{: #conditional-templates}

对于面向导出的/自定义模板，支持的条件形式包括：

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

可以嵌套条件语句。请检查展开后的电路文件，不要仅根据复杂模板的源文本进行判断。

## 数值表示法与可移植性
{: #numerical-notation-and-portability}

在 SPICE 文本中，**`M` 表示毫**，与 `m` 一样；mega 应使用 **`Meg`**。`1k`、`100n` 和 `10u` 是常用值。请使用明确的模型参数和参考值，而不要依赖仿真器中未明确规定的默认值。

外部 ngspice 命令行文档涵盖的环境范围比 TinyCAD 的集成引擎更广。有关完整的元件语法、模型、分析和兼容性说明，请参阅官方 [ngspice 文档](https://ngspice.sourceforge.io/docs.html) 和[用户手册](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf)。接下来阅读 [TinyCAD 如何实现 SPICE](../SPICE-Tutorial-11/)，了解有关引擎、符号和网表的详细说明。

对于集成仿真，请[准备图纸](../Prepare-simulation/)。若要将仿真发送给另一位 TinyCAD 用户，请[保存 .dzn 文件](../Simulation/#save-and-share-results)。
