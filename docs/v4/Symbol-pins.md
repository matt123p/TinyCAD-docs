---
layout: default
---

# Define pins and electrical properties

[Open the library symbol](../Editing-a-Symbol/#open-or-create-the-symbol) and keep the package drawing from the datasheet alongside the editor. Check whether it shows the top or bottom view.

## Adding pins

Pins are the only electrically active part of a symbol.

For each pin, set:

- **Pin number** (required and unique within a part),
- **Pin name** (optional but strongly recommended),
- **Electrical type** (required for accurate DRC),
- **Pin style/shape** (visual style),
- **Visibility** for pin name/number text as needed.

Place pins carefully on-grid so wiring in the schematic is straightforward.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Video walkthrough showing how to add pins."
%}

## Pin panel

In the library editor, open **Pins**. Match the number beside each connection point to the package drawing. In this DB9 example, pin 1 is the top left connection and its electrical type is **Passive**.

![DB9 connector with pin 1 at the top left and its number and Passive type in the Pins table](/v4/Images/tasks/db-pin.png)

You can edit pins in the **Pin** panel in the **bottom panel** area.

The Pin panel edits are **live**: every field change dispatches an immediate
pin update action (no separate OK/Apply step).

Pin panel sections:

1. **Name**
	- Show checkbox (`show_name`)
	- Name text field (`name`)
	- Centre on pin checkbox (`centre_name`)
2. **Number**
	- Show checkbox (`show_number`)
	- Number text field (`number`)
	- Offset numeric field (`number_pos`)
3. **Type**
	- Shape dropdown (`which`)
	- Electrical dropdown (`elec`)
	- Length numeric field (`length`, UI range 5..50)

Notes:

- Shape controls symbol appearance and some special visual behaviors.
- `Cross` shape and `Not Connected` electrical type both draw a cross marker.
- `Power` and `Hidden` shape styles are rendered using hidden-pin coloring.

## Pin electrical types and DRC behavior

Selecting correct electrical type is essential. DRC uses these types to detect
connection mistakes.

Current values in TinyCAD v4 source (`elec`):

- `0` Input
- `1` Output
- `2` Tristate
- `3` Open Collector
- `4` Passive
- `5` Input/Output
- `6` Not Connected
- `7` Free
- `8` Unspecified
- `9` Power Input
- `10` Power Output
- `11` Open Emitter

General guidance:

- Mark real driven signals as **Output**.
- Mark receiver-only signals as **Input**.
- Use **Power Input/Power Output** where power-drive semantics matter for DRC.
- Use **Not Connected** only for intentionally unconnected pin semantics.
- Use **Free**/**Unspecified** cautiously and consistently across a library.

Practical DRC implications:

- Incorrect pin typing can cause false DRC errors (or hide real ones).
- Power pin names must match intended supply names for automatic behavior.

## Power and hidden pins

Power and hidden pins are shown while editing the symbol, but are typically
hidden when the symbol is placed in a drawing.

For **power pins** specifically:

- The pin name acts as the supply net name.
- Connectivity is automatic when supply names match.
- Wires are normally not drawn directly to these hidden power pins in the
	placed symbol view.

For **hidden pins**:

- They are still electrically active.
- Use them where you wish to draw your own pin shape and pin labels.

Place a test copy and wire each visible pin. [Inspect the pin numbers in the Netlist view](../Netlist-Editor/), including the supplies. Return to the [validation checklist](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
