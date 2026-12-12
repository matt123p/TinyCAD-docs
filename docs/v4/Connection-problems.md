---
layout: default
---

# Fix missing or unexpected connections

Pick two pins that should be connected. [Open the Netlist view](../Netlist-Editor/), search for the first component reference and find its pin in **Symbols**. Hover over that row. Does the highlight reach the second pin?

## A pin or wire is missing

| What you see | What to try |
| --- | --- |
| A line reaches a pin but the pin is absent from the net | Zoom in. Redraw the last segment with [Wire](../Wires/) and wait for the snap indicator at the pin. Graphic lines carry no signal. |
| A branch stops close to a wire | Check the junction and [grid spacing](../Snap-to-Grid/). Reconnect the branch at the intended point. |
| Two named signals stay separate | Check the spelling and attachment of both [labels](../Labels/). Plain text has no electrical effect. |
| A bus appears continuous but a signal is missing | Check the individual labelled wires at both [bus entries](../Buses/). A bus name describes the group. |
| A supply is missing | Check the [power name and hidden pins](../Power-symbols/). For SPICE also check [node 0](../Simulation/#ground-connections-and-models). |
| A block shows a question mark or missing port | [Repair the child link](../Hierarchical-Designs/#update-symbols-and-repair-links), match pin names to child labels and reload the symbol. |

## Unrelated pins share a net

1. Hover over the net and look for a wire ending on another wire or pin. Move or reroute the unintended connection.
2. Check [all sheets](../Multiple-Sheet-Drawings/) for repeated labels and power names. Rename only the signal that should be separate.
3. If the Desktop checker reports conflicting outputs, compare the pin functions with the datasheet before changing [pin types](../Symbol-pins/). Mark a pin [unused](../No-Connects/) only when the design permits leaving it open.

## Verify the repair

In this example, follow the highlighted wire from R1.1. It stops just above the LED. Net 3 lists only R1.1, and D1.1 appears on a separate row.

![Highlighted net 3 stops short of D1.1 and lists only R1.1](/v4/Images/tasks/missed.png)

Redraw the last segment so it snaps to D1.1. Hover over net 3 again. The highlight now reaches the LED and **Symbols** lists both pins.

![The same net now reaches the LED and lists R1.1 and D1.1](/v4/Images/tasks/connected.png)

Check that no unrelated pins remain. In Desktop, [repeat the design rules check](../Design-Rules-Check/). Regenerate an exported netlist or rerun a simulation to see the change in its results.
