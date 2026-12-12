---
layout: default
---

# Find and edit objects

1. Open **Search** in the bottom panel or press **Ctrl+F** while the drawing has focus.
2. Enter text such as **R1**. Select a result and check which item is highlighted.
3. Select the component on the sheet to [edit its value or reference](../Component-properties/). Search again to check the new text.

To trace a signal through several components, [search the Netlist view](../Netlist-Editor/#find-a-net) instead. For a linked drawing, use [Search hierarchy](../Hierarchical-Designs/#browse-the-hierarchy).

Try finding a reference in the downloadable example below.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Video walkthrough showing how to search a drawing."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Download
	</a>
</p>

## Temporarily hiding objects

To reach objects underneath a crowded part of a drawing:

1. Select the objects you want to put out of the way.
2. Open the drawing context menu (right-click, or long-press on a touchscreen)
   and choose **Hide selected**.
3. When finished, open the context menu and choose **Show all hidden objects**
   to restore every hidden object on the current sheet.

Hidden objects cannot be selected on the canvas while hidden. Hiding is a
temporary view setting: it does not delete objects or save a hidden flag in the
drawing file. Hidden objects still participate in electrical connectivity and
netlists, and still appear in printed and PDF output.
