---
layout: default
---
# 查找和编辑对象
{: #find-and-edit-objects}

1. 在底部面板中打开 **搜索（Search）**，或在绘图获得焦点时按 **Ctrl+F**。
2. 输入文本，例如 **R1**。选择一个结果，查看高亮的是哪个项目。
3. 在图纸上选择该元件，以[编辑其数值或参考标号](../Component-properties/)。再次搜索，检查新文本。

要通过多个元件追踪信号，请改为[搜索网表视图](../Netlist-Editor/#find-a-net)。对于关联图纸，请使用[搜索层级](../Hierarchical-Designs/#browse-the-hierarchy)。

尝试在下面可下载的示例中查找一个参考标号。

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="演示如何搜索绘图的视频。"
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;下载
	</a>
</p>

## 临时隐藏对象
{: #temporarily-hiding-objects}

要访问绘图中拥挤区域下方的对象：

1. 选择要暂时移开的对象。
2. 打开绘图的上下文菜单（右键单击，或在触摸屏上长按），然后选择 **隐藏所选（Hide selected）**。
3. 完成后，打开上下文菜单并选择 **显示所有隐藏对象（Show all hidden objects）**，以恢复当前图纸上所有隐藏的对象。

对象隐藏时，无法在画布上选中。隐藏是一种临时视图设置：它不会删除对象，也不会在绘图文件中保存隐藏标记。隐藏的对象仍参与电气连接和网表生成，也仍会出现在打印输出和 PDF 输出中。
