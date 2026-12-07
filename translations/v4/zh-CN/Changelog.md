---
layout: default
---
# TinyCAD 更新日志
{: #tinycad-changelog}


## 尚未发布
{: #unreleased}

- 从账户菜单连接 [Google Drive、Microsoft OneDrive 或 Dropbox](../Cloud-storage/)。OneDrive 和 Dropbox 使用专用的 TinyCAD 应用文件夹；Google Drive 则按文件授权访问。从已断开连接的云服务提供商打开云文件时，TinyCAD 会提示您登录。您也可以直接从项目选择器登录。一次只能连接一个提供商。细微的活动指示器会显示待处理的云操作。
- 在项目中仍可使用 **文件 → 打开** 和 **打开最近使用的文件**。在浏览器版、桌面版和 Workspace 版中，项目外的文件会在单独的窗口或标签页中打开。
- 界面翻译涵盖所有九种受支持的语言，包括项目源代码管理、仿真和 AI 连接控件。

- [项目模式](../Projects/) 可在桌面版、Workspace 版以及连接 Google Drive、Microsoft OneDrive 或 Dropbox 时使用。将本地文件拖入项目浏览器，即可将其复制到项目或子文件夹。在浏览器云存储中，使用 **打开项目** 来打开、创建项目或将项目移至回收站。
- [欢迎页面](../Getting-started/#welcome-page) 和文件菜单将最近项目与独立图纸分开显示。欢迎页面还提供指南和社区帮助。
- [层次化设计](../Hierarchical-Designs/) 可以链接到项目内的图纸。浏览 **层次结构** 面板，并使用[设计规则检查](../Design-Rules-Check/) 定位链接文件中的错误。您可以在[立体声放大器示例](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project)中查看一个可运行的层次结构。
- 桌面版[源代码管理](../Project-Source-Control/) 包含分支图，以及用于创建、切换和合并分支的控件。
- 为选定的符号更改[符号属性的字体和字号](../Symbols/#change-the-font-and-size-of-symbol-attributes)，或设置整个图纸的默认值。使用[导线属性](../Netlist-Editor/) 更改所连接网络的类型。
- 使用 **另存为**，选择在桌面版、Workspace 版和已连接的云存储中保存[物料清单](../Bill-Of-Materials/)、[网表](../Generate-Netlist/) 和 [VHDL 文件](../VHDL-output/) 的位置。桌面版项目会记住每张原理图的导出目标位置。浏览器工具栏将 SVG 和 PDF 归入 **导出**，将网表、SPICE 和 VHDL 输出归入 **生成**。

## v4.1.2 — 2026 年 11 月 24 日
{: #v412--24-november-2026}
{: #v412}

此版本恢复了 Windows 上的直接打印功能，改进了标准库符号名称，并扩展了捆绑的 SPICE 模型目录。

### 打印和页面设置
{: #printing-and-page-setup}

- [桌面版打印预览](../Printing/) 可用于选择图纸页，并保存打印机、纸张大小、方向、份数、彩色模式和双面打印设置。**打印** 会将所选图纸页直接发送到指定打印机或系统默认打印机。
- **高级打印…** 会打开所选图纸页的 PDF。在 Linux 上，TinyCAD 也会打开系统打印对话框；如果您取消打印，PDF 仍会保持打开状态。从 GNOME Wayland 上的 VS Code Snap 等工具启动 TinyCAD 时，也支持直接打印。
- [纸张大小](../Page-Size/) 接受以毫米或英寸为单位的尺寸。

### 符号和示例
{: #symbols-and-examples}

- 新放置的标准库符号默认会显示可编辑的 **名称** 字段。其图形中已移除重复的名称标题。
- 捆绑的设备和网络图纸会在注释中演示 Markdown 格式。

### 仿真
{: #simulation}

- 可在符号编辑器中或已放置的元件上离线搜索[捆绑的 SPICE 模型](../Bundled-SPICE-Models/)。全部 29 个 SPICE essentials 符号都已关联模型并预设引脚映射，其中包括 LM358 和 LM324 的 OpenJellyBean 模型。
- 当您请求 SPICE 支持时，桌面版 [AI 助手](../AI-Assistant/) 可以搜索目录、检查模型文本和引脚映射，并附加或设置模型。
- [KiCad 符号导入](../Importing-Symbols-from-KiCAD/) 会将受支持的嵌入式或随附 SPICE 模型保留为可编辑的自定义定义，包括引脚映射和参数覆盖。
- SPICE 和 XSPICE 教程中的标准元件使用关联模型，并保留其原始仿真结果。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 2026 年 11 月 20 日
{: #v411--20-november-2026}
{: #v411}

- 通过捆绑 Electron 运行库并在 Wayland 桌面环境中使用 XWayland，修复了 Linux Snap 启动问题。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 2026 年 11 月 18 日
{: #v410--18-november-2026}
{: #v410}

### 新增
{: #added}

- [AI 辅助的符号、库和电路编辑](../AI-Assistant/)，包括附加的数据手册/图像、捆绑和在线符号搜索、直接编辑活动文档、可撤销的更改、提供商/模型设置以及本地 Ollama 连接。

- [集成仿真](../Simulation/)：在浏览器版和桌面版中使用本地 ngspice，支持工作点、瞬态、AC、DC 扫描、噪声、传递函数和极零点分析。桌面版支持[事件驱动 XSPICE](../XSPICE/)。
- [信号源、探针和虚拟仪器](../Simulation-Sources-and-Instruments/)，包括示波器、万用表、函数发生器和实验室电源。
- 用于调节、扫描、命名测量、要求、DC 叠加、容差研究、测试用例以及功率/应力分析的[电路浏览器](../Simulation-Charts-and-Measurements/)。
- [压缩的 `.dzn` 图纸](../Simulation/#dzn-simulation-drawings)，可将电路、模型、仿真设置和可选结果保存在一起。运行历史和结果导出支持比较与共享；不包含结果保存可创建更小的副本。
- [捆绑库](../Bundled-Libraries/)，涵盖网络布局、嵌入式电路板和智能家居模块、音频、实验室设备、电机/运动以及太阳能/电池规划，同时提供经过建模的 SPICE、逻辑、功能和传感器集合。可在库选择器的“标准”选项卡中选择这些库。
- [七个可编辑的图纸示例](../Bundled-Examples/)，涵盖原始晶体管放大器、办公网络、ESP32 温湿度/显示站、太阳能/电池住宅、播客录音室、实验台和电机控制实验台，均包含嵌入式符号和说明。
- [SPICE 和 XSPICE 教程](../Simulation-Tutorials/)：十一章模拟电路和六章数字电路，包含 28 个不同的可运行图纸、模型定义、分析设置以及保留的参考采集数据。
- 用于整张图纸或所选项目的[布局整理](../Layout-Tidy-Up/)，支持低/中/高强度、取消、连接检查和一步撤销。

### 更改
{: #changed}

- 浏览器标题栏中新增“打开示例”和“说明”。桌面版提供“文件 → 打开示例”和“视图 → 查看说明”。
- 桌面版的“视图”菜单包含“显示图表”；工具栏的“仿真”菜单保留其图表开关。
- 工具栏上的自动布局位于仿真旁边，也可从桌面版的“工具”菜单使用。

### 修复
{: #fixed}

- 恢复标准库、“我的库”和在线选择器搜索结果中可拖动的元件图形预览。
- 将嵌入式控制器、传感器和显示器图形缩小至适合实际页面布局的尺寸，同时保留引脚标识和布线位置。
- 防止布局更改在导线端点、弯折处或插座处产生意外连接；改进引脚引出并移除不必要的绕行。
- 移除实验室和运动控制符号中与文本重叠的小型端子标签框，并更新受影响的示例。
- 改进仿真错误报告和诊断、浏览器版放大器运行、弹出图表以及独立的示例说明面板。
- 隐藏标尺时仍应用页面背景颜色，并修复隐藏引脚选择导致的崩溃问题。

### 手册
{: #manual}

- 添加[图像指南](../Images/)，介绍复制和粘贴、文件导入和格式转换、固定宽高比、像素裁剪以及将图像与图纸一同保存。

- 添加完整的 [AI 助手指南](../AI-Assistant/)，介绍符号/库和电路创建、带屏幕截图的提供商设置、本地 Ollama、文档附件、示例提示词以及生成结果审阅。

- 添加有关查找和使用捆绑库与示例的指南，并以集成仿真工作流程取代仅介绍导出的 SPICE 说明。
- 添加分析、模型、仪器、图表、测量和故障排除参考，并附上 ngspice 和 XSPICE 官方文档链接。
- 纳入现有的完整课程、可下载的图纸/网表，以及涵盖库、示例、布局整理、多页连接和 SPICE 的十个视频演示。
- 澄清[功能差异](../Feature-Differences/)，包括 `.dzn` 和 Markdown 文本框兼容性以及浏览器版 XSPICE 支持。
- 更新所有八种受支持语言版本的手册，包括导航、新参考页面、教程文本和视频字幕。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

此版本新增格式化 Markdown 注释、矢量 SVG 输出和导线路由控制。

- [Markdown 文本框](../Text/#markdown-text-boxes)：支持列表、任务列表和代码块的格式化注释；图纸、SVG 导出和 PDF 使用相同的矢量渲染器。
- 实时源格式化会显示可编辑标记并遵循所选基准字体，同时匹配插入光标位置、选择和换行。
- [导线路由模式](../Wires/#wire-routing-modes)：紧凑的选择器，可选 90°、45° 和自由路由，并保留当前活动预览。
- 只有在绘图画布上执行触摸输入后，放大镜按钮才会出现。

## v4.0.10 — 2026 年 11 月 6 日
{: #v4010--6-november-2026}
{: #v4010}

- 当库面板或原理图面板需要更多垂直空间时，仍保持编辑器工具栏可见。

## v4.0.9 — 2026 年 11 月 4 日
{: #v409--4-november-2026}

### 新增
{: #added-1}

- [触控控制](../Touch-controls/)，包括直接编辑、双指平移和捏合缩放，以及带有“单击”、“拖放”、“菜单”和“关闭”控件的放大镜，便于精确放置。
- [可调整大小的库面板和符号排序](../Using-Symbol-Libraries/)，包括搜索结果的字母顺序排列。
- [临时隐藏所选对象](../User-guide/#temporarily-hiding-objects)，以及恢复当前图纸页上所有隐藏对象的命令。
- 添加波兰语界面翻译，并翻译“替换符号”对话框中的文本。

### 修复
{: #fixed-1}

- [网格可见性与吸附](../Snap-to-Grid/)彼此独立，且禁用吸附时键盘移动不受影响。
- 放置的库符号可正确渲染位图图像。
- [Escape 可取消绘图和放置操作](../Shortcuts/)，包括工具栏控件处于焦点时。
- 取消桌面版未保存更改提示时，会清除待处理的退出操作。
- 画布捏合缩放不再叠加浏览器页面缩放。
- 改进触控放大镜的位置、指针反馈、手势处理和拖动。
- 改进桌面版和 macOS“关于”对话框的行为。

### 打包和维护
{: #packaging-and-maintenance}

- 更新依赖项以修复安全漏洞。
- 移除 Linux ARMv7 软件包，因为 Electron 运行时支持 Linux x64 和 ARM64。Snap 软件包面向 x64；Debian 软件包面向 x64 和 ARM64。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [源代码更改](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 2026 年 5 月 3 日
{: #v408--3-may-2026}

- 修复了保存和重新打开图纸时电源符号的旋转问题。
- 保存和加载时保留导线网络类型，使导线颜色保持一致。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [源代码更改](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 2026 年 4 月 13 日
{: #v407--13-april-2026}

- 修复桌面应用程序中的打印问题。
- 改进捏合缩放行为，防止缩放失控。
- 添加库符号的服务器端渲染。
- 自动为生产构建添加标签并创建 GitHub 发行版。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [源代码更改](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 2026 年 3 月 29 日
{: #v406--29-march-2026}

此版本包含在 4.0.5 版本下完成的开发更改；没有单独的 4.0.5 标签或已发布的 GitHub 发行版。

### 新增
{: #added-2}

- 自动导线路由。
- “替换符号”功能，可将现有元件更换为另一个库符号。
- 在靠近图纸边缘拖动时自动滚动。
- 双击可选择完整导线，三击可选择越过节点和 T 形接头的部分。
- 添加关闭标签连接指示器的选项。

### 修复和改进
{: #fixed-and-improved}

- 库文件夹默认打开，并会在搜索时展开。
- 改进文本编辑、剪贴板快捷键、导航键以及图纸具有焦点时的键盘快捷键。
- 修复 Ctrl+单击选择、拖动多个已选对象以及微调控件的问题。
- 可双向拖动绘图和选区矩形。
- 修复 macOS 上的退出问题，并减少 macOS 上重复加载库的情况。
- 修复标签定位、颜色选择器翻译和网表后台处理问题。
- 更正 Windows 安装程序和 AppX 构建名称。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [源代码更改](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — 源代码标签，2026 年 3 月 19 日
{: #v404--source-tag-19-march-2026}

- 添加[库文件夹](../Library-Folders/)，以便整理符号库。
- 添加荷兰语界面翻译。
- 添加浏览器构建产物并部署到 GitHub Pages。
- 修复 Snap 打包问题。

[源代码更改](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — 源代码标签，2026 年 3 月 15 日
{: #v403--source-tag-15-march-2026}

- 调整 macOS 启动处理，以解决启动问题。

源代码标签为 4.0.3，但其软件包元数据仍报告 4.0.2。

[源代码更改](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 2026 年 3 月 14 日
{: #v402--14-march-2026}

- 修复 Linux 上的未保存更改关闭对话框。
- 在现有 ARM 构建之外，添加 x64 Debian 软件包。
- 更新构建工具和打包配置。

[发行版下载](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [源代码更改](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — 初始源代码标签，2026 年 3 月 13 日
{: #v401--initial-source-tag-13-march-2026}

第一个源代码快照已包含 TinyCAD 的重写版本，可在浏览器和桌面环境中使用，支持原理图编辑、符号库、现有 `.dsn` 和 `.tclib` 文件，以及导出工作流程。此代码库未记录更早的开发内容。

[初始源代码快照](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- 返回 [v4 目录](../CONTENTS/)
