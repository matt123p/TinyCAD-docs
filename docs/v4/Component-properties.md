---
layout: default
---

# Change values, references and attributes

Select a component on the schematic. Changes here apply to this placement. To change what you can place in future drawings, [edit the library symbol](../Editing-a-Symbol/).

## Change one resistor

1. Select the resistor and find **Name** and **Ref** in the bottom **Symbol** panel.
2. Set **Name** to `10k` and **Ref** to an unused reference such as `R3`. Use the visibility controls to display them.
3. Clear the selection. Check that the text is legible and [search for R3](../Searching-your-Drawing/) to find it again.

![Selected resistor with Ref R3, Name 10k, Package and the Show checkboxes in Symbol Properties](/v4/Images/tasks/resistor.png)

## Editing and moving symbol text

After placement, you can move the entire symbol by dragging it.

You can also move symbol text fields (for example value/name/reference) independently by selecting the symbol and dragging each field to a better location.

You can edit the text by clicking on it.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Video walkthrough showing how to edit and reposition symbol text."
%}

## Symbol attributes in a schematic

Placed symbols usually include these key attributes:

- **Name/Value**: what the part is (for example `10k`, `100nF`, device type)
- **Reference**: unique designator in the sheet/project (for example `R1`, `U3`)
- **Package** (optional): footprint/package identifier used in downstream export flows

[Fill in missing references](../Annotate-Symbols/#fill-in-missing-numbers) across the drawing or [use the reference painter](../Annotate-Symbols/#use-the-reference-painter) to number parts in click order. Check **Package** on each placed part before [PCB export](../PCB-Preparation/).

Use **Add Attribute** in **Symbol Properties** to add purchasing fields such as **Purchasing Notes** and **Manufacturer Part Number**. The [Bill of Materials guide](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) explains the available fields and how to include them in the output.

## Change the font and size of symbol attributes

Select one or more symbols and open **Text Size** in **Symbol Properties**. Set the font or size for a visible attribute such as **Ref**, **Name** or a custom attribute. **Reset** returns the attribute to the drawing default. Changing the font or size keeps the text value and position.

Choose **Defaults** in the same tab to set font and size defaults for all sheets in the drawing. Existing and newly placed symbols inherit these settings unless they have an individual override.
