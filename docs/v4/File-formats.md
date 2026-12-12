---
layout: default
---

# File formats

| File | What it contains | What to do with it |
| --- | --- | --- |
| **.dsn** | Ordinary TinyCAD schematic, including its sheets | [Open and save the drawing](../Save-and-share/). Include linked children when sharing. |
| **.dzn** | Compressed v4 drawing with simulation content and any retained results | [Open in v4](../Simulation/#dzn-simulation-drawings). Keep the extension even when saving without results. |
| **.tcproject** | Project configuration, including project library paths | Keep it in the [project folder](../Share-projects/) with the other files. |
| **.tclib** | Reusable symbol definitions | [Add or edit a library](../Custom-symbol-libraries/). |
| **.kicad_sym** | KiCad symbol library | [Import symbols](../Importing-Symbols-from-KiCAD/) into a design or library. |
| **.csv** | Tabular data, such as a parts list | [Save a BOM](../Bill-Of-Materials/) or open it in a spreadsheet. |
| **.net**, **.scr** | PCB interchange data or an Eagle script | [Choose the destination format](../Generate-Netlist/) before export. |
| **.cir** | SPICE text for a circuit simulator | [Inspect or export SPICE](../SPICE-output/). Use the companion drawing to edit the schematic. |
| **.vhdl** | Digital hardware description | [Generate VHDL](../VHDL-output/). |
| **.pdf**, **.svg** | Printable pages or a single-sheet illustration | [Export a copy](../Printing/) and retain the original drawing for editing. |

Changing a filename extension does not convert a file. Keep a backup when exchanging files with [older versions](../Feature-Differences/).
