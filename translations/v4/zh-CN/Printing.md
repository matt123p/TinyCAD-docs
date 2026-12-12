---
layout: default
---
# 打印或导出图纸
{: #print-or-export-a-drawing}
{: #print-or-export-pdf-and-svg}

打印选定的图页、保存为 PDF，或将当前图页导出为 SVG 插图。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### 浏览器
{: #browser}

#### 打印图纸
{: #print-a-drawing}

1. 在工具栏上打开 **文件 (File) → 打印 (Print)** 。
2. 在 **打印预览 (Print Preview)** 中检查页面，然后打印。

#### 保存为 PDF
{: #save-a-pdf}

1. 选择 **文件 (File) → 导出 (Export) → 导出为 PDF (Export to PDF)** 。
2. 在新标签页中，使用 PDF 查看器的 **保存 (Save)** 按钮。

### 桌面应用
{: #desktop-app}

选择 **文件 (File) → 打印 (Print)** 以打开 **打印预览 (Print Preview)** 。图纸显示在左侧，打印机设置显示在右侧。

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### 直接打印
{: #print-directly}

1. 如果图纸包含多个图页，请使用 **上一页 (Prev)** 和 **下一页 (Next)** 预览。初始时会选中所有图页。取消选中 **要打印的图页 (Sheets to Print)** 下不想打印的图页对应的复选框。
2. 选择一台 **打印机 (Printer)** ，或保留选中的 **系统默认打印机 (System default printer)** 。设置 **纸张大小 (Paper Size)** 、 **方向 (Orientation)** 、 **份数 (Copies)** 、 **颜色模式 (Colour mode)** 和 **双面打印 (Double-sided printing)** 。选择 **匹配图纸 (Match drawing)** 可采用第一个选定图页的方向。
3. 选择 **打印 (Print)** ，将选定的图页直接发送到打印机。若要下次继续使用这些设置，请在打印前选择 **保存打印机设置 (Save printer settings)** 。

打印预览中的 **纸张大小 (Paper Size)** 适用于打印作业。若要更改图纸的图页尺寸，请打开[页面大小 (Page Size)](../Page-Size/)，该选项位于 **设置 (Settings)** 菜单中。您可以用毫米或英寸输入尺寸。

#### 高级打印
{: #advanced-print}

选择 **高级打印… (Advanced Print…)** ，以按图纸尺寸创建选定图页的 PDF。在 Windows 和 macOS 上，TinyCAD 会在默认 PDF 查看器中打开 PDF。使用该查看器的打印控件选择打印机及其他选项。在 Linux 上，TinyCAD 会打开 PDF 并显示系统打印对话框。如果取消该对话框，PDF 会保持打开状态。

如果 TinyCAD 未找到打印机，也可以使用 **高级打印… (Advanced Print…)** 。若要保存 PDF 文件以供日后使用，请选择 **文件 (File) → 导出 (Export) → 导出为 PDF (Export to PDF)** 。

</div>

## 导出 SVG
{: #export-an-svg}
{: #svg-export}

选择 **文件 (File) → 导出 (Export) → 导出为 SVG (Export to SVG)** 。TinyCAD 仅导出当前图页。若要将其用作 DXF，请使用 SVG-to-DXF 转换器转换导出的文件。

## 导出前检查页面
{: #check-the-page-before-export}

- [设置图页大小和方向](../Page-Size/)。
- [添加标题栏](../Design-Details-box/)。
- [查看包含多个图页的图纸](../Multiple-Sheet-Drawings/)。
