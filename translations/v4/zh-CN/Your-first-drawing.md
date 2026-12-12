---
layout: default
---
# 绘制你的第一个电路
{: #draw-your-first-circuit}

连接一个电池、一个电阻和一个 LED。然后检查接线，并将绘图保存为 PDF。

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>完成后的电路</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> 下载示例 (.dsn)</a>
  </div>
</div>

## 放置元件
{: #place-the-components}
{: #symbol-libraries}

1. 在欢迎页面上选择 **新建绘图**。
2. 在符号选择器中搜索 **battery**。将 **Multi Cell Battery** 拖到图纸上。
3. 搜索 **resistor** 和 **LED**。各放置一个，然后按 <kbd>Esc</kbd>。

<details markdown="1">
<summary>旋转、翻转或重新放置元件</summary>

如果找不到元件，请参阅[查找元件](../Symbols/)。

使用工具栏上的旋转/翻转控件来调整符号方向：

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

如果操作有误，请使用撤销/重做：

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

你的绘图应类似于：

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## 连接电路
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. 选择 **导线** 工具。
2. 点击电池的一个端子以开始绘制导线。
3. 移到电阻端子并再次点击以放置导线。
4. 将电阻的另一个端子连接到 LED 的一个引脚。将 LED 的另一个引脚连接到电池空闲的端子。按照示例中的方向连接。
5. 按 **Esc** 结束布线。

导线会吸附到有效的符号连接点。红色圆圈表示吸附
位置。

提示：按键盘上的 `W` 可快速重新进入布线模式。

接线完成后，电路应类似于：

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## 设置值和参考标号
{: #set-values-and-references}
{: #annotating-the-drawing}

符号需要元件值和参考标号。在 TinyCAD 中，这些通常是
符号的 **Name** 和 **Ref** 字段。

1. 点击电池。
2. 转到底部的 **符号** 面板。
3. 将 `BATTERY_2` 更改为 `9V`。
4. 将参考标号更改为 `B1`。Analog 库中的参考标号以 `B?` 开头。

对其他元件重复上述操作：

- 电阻：Name `1K`，Ref `R1`
- LED：Name `Red Led`，Ref `D1`

如果名称/参考标号被隐藏，请使用复选框控件在绘图中显示或隐藏文本。

## 视频演示
{: #video-walkthrough}

视频使用 Analog 库和[点对点布线 (Point-to-Point Wire)](../Wires/#auto-routing) 自动布设每个连接。你的库可能使用不同的符号名称。

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="放置并连接 B1、R1 和 D1，检查全部三个网络，重新打开下载的绘图并导出 PDF。" %}

## 检查三处连接
{: #check-the-three-connections}

清除选中状态。在下方面板中，将 **符号** 切换为[网表](../Netlist-Editor/)。查找三条独立连接。将鼠标悬停在每一行上并跟随高亮显示。

| 连接 | 预期元件 |
| --- | --- |
| 电池到电阻 | B1 和 R1 |
| 电阻到 LED | R1 和 D1 |
| LED 回到电池 | D1 和 B1 |

如果缺少一对连接，或者三个元件都连接在同一根导线上，请[检查导线端点](../Connection-problems/)。在 Desktop 中，你也可以[运行设计规则检查](../Design-Rules-Check/)。

## 加载和保存
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器本地文件
{: #browser-local-files}

在工具栏上选择 **另存为** 或 **保存**。如果出现提示，请输入 **First Drawing**，并保留 TinyCAD 建议的扩展名。如果浏览器下载了副本，请在“下载”中检查文件名。视频中重新打开的副本名为 **First Drawing.dzn**。

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### 浏览器云存储
{: #browser-cloud-storage}

你的第一个绘图已完成。要重命名：

1. 点击顶部的绘图名称（例如 `tCad1.dsn`）。
2. 将其重命名为 `First Drawing.dsn`。
3. 按 Enter。

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

从帐户菜单连接 Google Drive、Microsoft OneDrive 或 Dropbox，然后使用 **保存** 图标。OneDrive 和 Dropbox 会将文件保存在 TinyCAD 的应用文件夹中。使用 **文件 → 打开** 或 **最近打开** 重新打开绘图。有关权限和项目文件夹，请参阅[云存储](../Cloud-storage/)。

在 TinyCAD 中登录 Google Drive 并授予菜单集成权限后，你可以直接在 Drive 中使用 **用 TinyCAD 打开**。

要从 Google Drive 再次加载绘图：

1. 打开 <https://drive.google.com/drive/>。
2. 找到绘图。
3. 右键点击并选择 **打开方式 → TinyCAD**。

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

你也可以在 Google Drive 中重命名和删除 TinyCAD 设计。

### 桌面应用
{: #desktop-app}

你的第一个绘图已完成。要从桌面应用保存：

1. 打开 **文件 → 另存为**。
2. 选择计算机上的文件夹。
3. 将绘图保存为 `First Drawing.dsn`。

以后要再次加载：

1. 打开 **文件 → 打开**。
2. 浏览到 `First Drawing.dsn`。
3. 选择文件并打开。

TinyCAD Desktop 和 TinyCAD Web 都可以打开同一个 .dsn 文件。你可以从云存储下载副本，并在计算机上打开它。

</div>

## 重新打开绘图并生成 PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [重新打开已保存的副本](../Save-and-share/)，并检查 B1、R1 和 D1 是否仍具有你设置的值。
2. 选择 **文件 → 导出 → 导出为 PDF**。在浏览器中，使用 PDF 查看器保存副本。
3. 打开 PDF。检查三个值是否都清晰可读，以及电路是否适合页面。如果需要，请[调整页面大小](../Page-Size/)后重新导出。

保留绘图以便编辑。接下来，可以[绘制更大的电路](../User-guide/)、[探索项目](../Organising-designs/)，或[使用已准备好的分压器运行仿真](../First-simulation/)。
