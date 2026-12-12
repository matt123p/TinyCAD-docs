---
layout: default
---

# Generating parts lists and design files

[Check the circuit](../Checking/) first. Choose the output according to what the recipient needs.

| Recipient or task | What to produce |
| --- | --- |
| Order parts or estimate costs | [Generate a bill of materials](../Bill-Of-Materials/). Add vendor, part number and price fields, then save the CSV. |
| Transfer connections to a PCB tool | [Prepare references and packages](../PCB-Preparation/), then [export the netlist](../Generate-Netlist/) in the destination tool's format. |
| Run an external simulator | [Export a SPICE netlist](../SPICE-output/#inspect-and-export-a-spice-netlist) and check the model dependencies. |
| Describe digital hardware | [Prepare the symbols and generate VHDL](../VHDL-output/). |
| Put a circuit in a report | [Print or export PDF or SVG](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Look up parts and prices for your BOM**

With web search enabled, ask the assistant to find supplier codes and unit prices. Review the matches before it fills in the purchasing fields.

[Connect the AI assistant](../AI-Setup/)
[Price parts and generate a BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

To inspect which pins are joined while editing, use the [live Netlist view](../Netlist-Editor/). You can also [run a simulation inside TinyCAD](../Simulation/) without exporting a file.

Save the original drawing as well. A parts list or exported netlist cannot restore the layout of your schematic.
