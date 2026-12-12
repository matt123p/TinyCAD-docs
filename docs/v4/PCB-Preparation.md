---
layout: default
---

# Prepare a drawing for PCB layout

Ask which netlist format and footprint names the receiving PCB tool expects. TinyCAD exports component and connection data. Board placement and track routing happen in the PCB program.

## Check the schematic

1. Save the drawing. In a [hierarchical project](../Hierarchical-Designs/), open the parent and resolve any missing children.
2. [Assign references](../Annotate-Symbols/). Check for question marks and duplicate identifiers across sheets. Keep existing board references stable when revising a design.
3. [Select each placed component](../Component-properties/) and check its **Package** against the destination footprint library. Compare physical pin numbers with footprint pads, including hidden supply pins and multi-part units.
4. [Inspect the nets](../Netlist-Editor/). Trace supplies, connectors and signals crossing sheet boundaries. In Desktop, [run Design Rules Check](../Design-Rules-Check/) and review every result.
5. [Generate the PCB netlist](../Generate-Netlist/). Select a supported format accepted by the receiving tool.

## Verify the transfer

Open the export in a text editor. Pick a known signal and compare the component and pin pairs against TinyCAD. In the divider example, **OUT** should join **R1.2** and **R2.1**.

<details markdown="1">
<summary>Compare a placed resistor with its PADS-PCB export</summary>

Select R1. The **Package** field in this example contains `R_0805_2012Metric`. Use the footprint name required by your own PCB library.

![R1 selected on the schematic with Package set to R_0805_2012Metric](/v4/Images/tasks/package.png)

Find R1 in the exported file’s `*PART*` section. The name beside it should match the Package field exactly.

![The PADS-PCB export pairs R1 with R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

After import, review missing footprints and unmatched pads. Compare physical parts against the [bill of materials](../Bill-Of-Materials/). If a connection is missing, [correct it in the drawing](../Connection-problems/) and regenerate the file so future exports retain the fix.
