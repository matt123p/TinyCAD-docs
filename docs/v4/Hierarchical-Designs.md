---
layout: default
---

# Reuse circuits and repair links

A hierarchical schematic lets you draw a circuit once, save it in its own file, and use it as a block in another schematic. The **parent** is the drawing that shows the block and the wires around it. The **child** is the linked file containing the components and wires inside that block. The pins on the block define which child connections the parent can wire to.

Multi-file hierarchy, the **Hierarchy** panel and **Child Design files** are available in [Project mode](../Projects/) in **TinyCAD v4 Desktop**, the filesystem-backed Workspace edition, and **TinyCAD Web with Google Drive, Microsoft OneDrive or Dropbox**. The browser’s local-file edition supports [multiple sheets](../Multiple-Sheet-Drawings/) in a single drawing.

## What a hierarchy gives you

In the stereo amplifier example, the parent shows the two audio paths. Each path goes through a **MONO AMP** block. The two blocks, **U1** and **U2**, both point to `Mono amplifier.dsn`. The left input is wired to U1 and the right input to U2. If you change a resistor value in the mono drawing, both channels use the updated value. Their audio signals follow the separate wires drawn in the parent. A third block, **U3**, links to a separate power-supply drawing and feeds both channels.

![Stereo schematic with two MONO AMP blocks and the Hierarchy panel listing Mono amplifier.dsn twice as U1 and U2](/v4/Images/projects/hierarchy.png)

*The parent shows the whole system. The hierarchy tree identifies each linked drawing. The **+** in the **Child Design files** header adds a symbol sheet to the active drawing.*

When TinyCAD generates a netlist from the parent, it follows the links and includes the child components for each placement. A pin named `IN` on the child symbol connects the parent wire on that pin to the child net labelled `IN`. A child can link to another child in the same way when you need another level of detail.

## When to use it

| If you need to… | Use… |
| --- | --- |
| Fit one circuit onto several pages | [Multiple sheets](../Multiple-Sheet-Drawings/) in one drawing. Labels with matching names connect across those sheets. |
| Keep several independent drawings together | A project folder with ordinary drawings. Each drawing can be opened and edited on its own. |
| Repeat the same circuit or show a subsystem as a block | A hierarchical design. Give the subsystem its own drawing and define its connections with named pins. |

Hierarchy works well for repeated amplifier, sensor or driver channels. It also helps with one-off subsystems, such as a power supply, when a top-level drawing is easier to read with the circuit details on a separate drawing. You can combine multi-sheet drawings with a multi-file hierarchy. Both parent and child drawings can have several schematic sheets. For example, a parent can place linked sensor circuits on an Inputs sheet and a linked power supply on a Power sheet. Each child can use several sheets for its own circuit.

## Create a child drawing

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Generate a reusable sub-block**

Ask the assistant to draw the circuit in a child schematic and label its connections. Match those labels to the pins you add on the hierarchical symbol.

[Connect the AI assistant](../AI-Setup/)
[Build and reuse a sub-block](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Open or create the child's schematic inside the project folder. Draw the circuit on its ordinary schematic sheets.
2. Open the **Hierarchy** panel and select **+** in the **Child Design files** header. Its tooltip is **Add Hierarchical Symbol**. The button appears only when the active drawing has no symbol sheet. TinyCAD adds a **Hierarchical Symbol** sheet at the start of the drawing.
3. On that first sheet, draw an outline for the block and add a pin for each connection the parent needs. Give each pin a clear name, such as `IN`, `OUT` or `VCC`.
4. On the child's ordinary schematic sheets, attach a [net label](../Labels/) with the same name to each corresponding circuit connection. Match the pin **name** to the net label, including the spelling and case. Use **Save** so TinyCAD can link to the child file.

The symbol sheet defines what the parent sees. The ordinary schematic sheets define what is electrically inside the block. A circuit edit in the child applies to every placement. Signals in one placement connect to another placement only through the circuit's actual connections.

![The Hierarchical Symbol sheet of Mono amplifier.dsn showing the amplifier block and its named pins](/v4/Images/projects/child-symbol.png)

*The Hierarchical Symbol sheet defines the pins and artwork that appear on the parent. The other schematic sheet contains the components and wires.*

## Place the child in a parent

1. Open the parent drawing and select the schematic sheet where you want the block.
2. Select **Hierarchy** on the left toolbar. Under **Child Design files**, select the child filename to see its symbol preview.
3. Drag the preview onto the schematic. You can also click the preview and then click on the schematic to place the symbol. In **Files**, another route is to right-click the child drawing and choose **Insert as Hierarchical Symbol**.
4. Wire the new symbol's pins to the parent circuit and save. Place a second instance if you need another copy of the same circuit. Wire each instance to the nets it should use.

TinyCAD stores each link relative to the parent drawing and resolves it within the project folder. To move or share the design, copy the entire project folder and preserve its internal folder layout.

## Browse the hierarchy

Select a drawing, then open **Hierarchy** to see the tree or trees that contain it. Expand a row to see its children and click a filename to open that drawing. On the parent schematic, double-click a hierarchical symbol to open the linked drawing on its circuit sheet. If a child is used twice, it appears twice with its separate references. **Search hierarchy** filters the tree by filename, path or reference and also filters **Child Design files** by name or path. Clear the search to see all entries again.

The tree includes changes in drawings that are still open and unsaved. TinyCAD scans project drawings and reuses its index for unchanged files. In Desktop, the scan skips paths ignored by `.gitignore`. Use **Refresh hierarchy** after making changes outside TinyCAD. If the panel reports a scan limit, open a smaller project folder containing the relevant drawings.

## Update symbols and repair links

TinyCAD reloads linked symbols when the parent opens. After editing a child's symbol sheet, save the child and check the parent. To refresh a placement in an open parent, right-click it and choose **Reload Linked Schematic**. If you moved, renamed or removed a pin, verify that the parent's wires still meet the intended pins and that the child labels match.

| What you see | What to check |
| --- | --- |
| A **?** instead of a symbol | The linked file may be missing or unreadable, or its hierarchical symbol sheet may have been removed. Restore the file or its symbol sheet, or right-click the block and choose **Change Linked Schematic…** to select the correct drawing. |
| **Cycle detected** in the tree | A link returns to a drawing already on that branch. The tree stops at that link. Remove or replace a link to break the loop. Using the same child in two separate branches is valid. |
| A hierarchical pin has no matching label | Check the pin name on the symbol sheet and the label on the child's circuit net. |

Read link errors in the **Hierarchy** panel. In Desktop, you can also run [Design Rules Check](../Design-Rules-Check/) from the parent to find unresolved links and unmatched ports. [Generate Netlist](../Generate-Netlist/) stops if a link is unresolved. Fix the reported problems before generating the netlist again.

## Try the stereo amplifier project

Open [Bundled examples](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace or a connected browser cloud provider. Choose **Electronics → Stereo transistor headphone amplifier → Open project**. TinyCAD copies the example to a project folder and opens the stereo schematic.

In **Hierarchy**, expand **Stereo amplifier.dsn**. References **U1** and **U2** both open **Mono amplifier.dsn**, while **U3** opens **Power supply.dsn**. Compare the left and right wiring in the parent to see how one child design serves two independent channels.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Double-click a mono amplifier block to open its circuit, search for U2 in the tree, then use the plus button in Child Design files to add a symbol sheet to a new drawing." %}

Before sending the design, [test a copy of the whole project](../Share-projects/).
