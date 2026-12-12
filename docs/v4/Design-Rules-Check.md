---
layout: default
---

# Run a design rules check

In TinyCAD Desktop, use **Design Rules Check** to find wiring and pin-type problems before
generating outputs such as netlists or VHDL.

It checks wiring and pin-type combinations for common electrical mistakes (for
example, conflicting outputs connected together). It does **not** guarantee the
circuit is functionally correct.

Review each result before generating files for another tool.

In TinyCAD Web, [inspect the live netlist](../Netlist-Editor/) and [check unexpected connections](../Connection-problems/).

## Run Design Rules Check

1. Open your design.
2. In Desktop, choose **Tools → Check Design Rules**.
3. In the rules dialog, enable or disable the rule checks you want.
4. Select **OK** to run the check.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Video walkthrough showing how to run and use the design rules checker."
%}

## Reading the results

- Each detected error is marked on the schematic with a red circle.
- An error list appears next to the design.
- Selecting an error in the list centers that location in the drawing.
- In a [hierarchical project](../Hierarchical-Designs/), run the check from the parent schematic. It follows linked drawings and reports hierarchy errors, such as missing files or unmatched ports. The **File / instance** column identifies the source. Select a result to open the affected drawing and go to the reported location.

## Correct an error

| Result | Check before editing |
| --- | --- |
| A pin is open | Zoom in and reconnect the wire at the pin. For an intentionally unused pin, [add a no-connect marker](../No-Connects/). |
| Outputs conflict | [Highlight the net](../Netlist-Editor/) and check labels for accidental joins. If the circuit is correct, verify the symbol's [pin types](../Symbol-pins/). |
| A reference is missing or duplicated | [Check numbering](../Annotate-Symbols/) across the drawing. |
| A child file or port is missing | [Restore the link and compare port names](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Clear and re-check

- Select **Close** in the error list to remove all current error markers.
- Error circles are temporary review markers: they are not saved with the
	design.

After correcting the drawing, run **Tools → Check Design Rules** again with the same rules. Closing the list only clears the markers. [Inspect the repaired connection](../Netlist-Editor/) before exporting.
