---
layout: default
---

# Create or edit a symbol

## How symbols work in TinyCAD

Draw the outline with the usual graphic tools and add **pins** where wires should connect. A wire or power item used as artwork inside a symbol has no electrical function. A symbol cannot contain another symbol.

Save the definition in a **.tclib** library for reuse. To change a value on a single drawing, [edit the placed component](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Generate a component symbol**

Attach the datasheet and name the exact package. Ask the assistant to draw the symbol and label its pins, then check the pinout before wiring it.

[Connect the AI assistant](../AI-Setup/)
[Create a symbol from a datasheet](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Before you start

This page assumes you already have a library open for editing. The steps for
opening or creating a library depend on whether you are using TinyCAD Web or
the desktop application, so start with [Custom Symbol Libraries](../Custom-symbol-libraries/).

If you are looking for browsing and placement rather than editing, see [Using Symbol Libraries](../Using-Symbol-Libraries/).

## Open or create the symbol

1. Open the library.
2. To edit an existing symbol, click it in the library symbol list.
3. To create a new symbol, click the `+` button in the symbol list.
4. The selected or new symbol loads into the editor canvas.

You can then modify the graphics, pins, and symbol attributes.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Video walkthrough showing how to edit a library."
%}

## Drawing the symbol shape (graphics)

Use standard drawing tools to create the symbol outline:

- lines/polylines for body edges,
- rectangles/ellipses/arcs for common package outlines,
- text for optional internal markings.

Keep the symbol readable at normal schematic zoom. Simple shapes usually work
better than highly decorative artwork.

## Adding pins

[Add pins and set their electrical types](../Symbol-pins/). For example, when creating a two-pin connector from a datasheet, draw its outline, add two passive pins on the grid and match their numbers to the connector drawing. Label pin 1 clearly so the orientation can be checked after placement.

## Multi-part symbols (parts per package)

For gates or amplifiers sharing one package, [define the parts and check their numbering](../Multi-part-symbols/).

## Symbol attributes and properties

You can edit the symbol's attributes in the **Symbol** panel in the **bottom panel**.

In addition to graphics and pins, define symbol attributes carefully:

- Primary symbol name (and aliases if used),
- Default **Ref** format (for example `U?`, `R?`, `C?`),
- Default **Name/Value**,
- Additional attributes/parameters (for example package/footprint, simulation
	model fields, or project-specific metadata).

## Set a SPICE model

Select the symbol in an editable library and open its **SPICE** tab. Choose **Bundled → Find SPICE model…** to link a model and verify its pin mapping, or **Custom** to edit the instance template and model text. Save the library to apply the default to future placements. See [Bundled SPICE models](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) for the picker, model selection and Custom copies.

## Save, duplicate, rename, delete

Common symbol management actions in library editing:

- **Save/update** the current symbol to write changes.
- **Duplicate** to create variants (recommended instead of editing a base symbol
	destructively).
- **Rename** when standardizing naming.
- **Delete** obsolete symbols (undo if deleted accidentally).

Use duplication for package/value variants that share graphics but differ in
defaults.

## Validation checklist before publishing a symbol

Before using a symbol broadly, check:

1. Pins are on-grid and easy to wire.
2. Pin numbers are complete and unique per part.
3. Electrical types are set correctly for all pins.
4. Power/hidden pin behavior is intentional.
5. Multi-part setup (if any) is correct.
6. Name/reference defaults are sensible.
7. Symbol appearance is readable at normal drawing zoom.

Place the symbol in a test schematic. In Desktop, [run Design Rules Check](../Design-Rules-Check/).

## Troubleshooting tips

- **Wires do not connect to symbol:** check pin endpoint placement and grid
	alignment.
- **Unexpected DRC errors:** verify electrical type on every pin.
- **Wrong part behavior in multi-part symbols:** re-check part selection and pin
	numbering for each part.
- **Power not auto-connecting:** verify supply pin names match intended net
	names.

## Related pages

- [Custom symbol libraries](../Custom-symbol-libraries/)
- [Using Symbol Libraries](../Using-Symbol-Libraries/)
- [Symbols](../Symbols/)
- [Design Rules Check](../Design-Rules-Check/)

[Place a test copy](../Symbols/) in a new drawing. Compare the pins in the [Netlist view](../Netlist-Editor/) with the datasheet before sharing the library.
