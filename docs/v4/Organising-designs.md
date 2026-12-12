---
layout: default
---

# Organising larger designs

If a schematic is getting crowded, decide whether you need more drawing space, a place to keep related files, or a circuit you can use more than once.

| What you need | How to organise it |
| --- | --- |
| A single diagram you can send as one file | [Save a standalone drawing](../Save-and-share/). |
| More space for the same circuit | [Add sheets](../Multiple-Sheet-Drawings/). Identical net labels connect across those sheets. |
| Drawings, datasheets and libraries together | [Open a project folder](../Projects/). File tabs switch between documents and sheet tabs switch within a drawing. |
| A circuit block used in several places | [Place a child drawing in a parent](../Hierarchical-Designs/). Each placement has its own connections through named ports. |
| A portable design for another user | [Collect and check the project files](../Share-projects/). |
| A history of changes | [Use Git in TinyCAD Desktop](../Project-Source-Control/). |

A project can contain independent drawings. Putting two files in the same folder does not connect them electrically.

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Generate a reusable sub-block**

Ask the assistant to draw the circuit in a child schematic and label its connections. Match those labels to the pins you add on the hierarchical symbol.

[Connect the AI assistant](../AI-Setup/)
[Build and reuse a sub-block](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Try it with the stereo amplifier

[Open the stereo amplifier project](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) and expand **Hierarchy**. Open U1, then U2. Both use the same mono amplifier drawing. Compare their connections in the parent before changing the shared child.

Use Desktop, Workspace or a connected cloud provider for projects. In TinyCAD Web with local files only, you can still use multiple sheets.
