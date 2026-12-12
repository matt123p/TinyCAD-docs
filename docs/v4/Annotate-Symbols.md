---
layout: default
---

# Number components automatically with Annotate Symbols

A reference identifies a component in the drawing, parts list and netlist. For example, two resistors can both have the value **1 kΩ** while their references are **R1** and **R2**. A question mark in **R?** marks a reference awaiting a number.

## Fill in missing numbers

1. Save a copy first if the drawing already has a parts list or PCB layout.
2. Choose **Tools → Annotate Symbols** in TinyCAD Desktop or **File → Annotate Symbols** on the web toolbar.
3. Choose **Add References** and **Unnumbered references**. Leave **Start value** at **0** to use the default numbering.
4. Choose **All Sheets** to consider existing numbers across the drawing, or **This sheet** to limit the operation to the active sheet.
5. Select **OK**. Check a previously unnumbered part and an existing reference.

For example, with a single-part **R1** and two **R?** resistors, the default across all sheets gives the new resistors **R2** and **R3**. A sheet-only operation can reuse numbers from other sheets. Check the rest of the drawing afterwards.

## Change existing numbers

| Goal | Choice |
| --- | --- |
| Renumber every component in scope | Choose **All references**. Existing numbers can change. |
| Renumber one family | Choose **References matching** and enter a prefix such as **R?**. This matches references beginning with R. Check for other prefixes starting with the same letter. |
| Begin at a chosen number | Enter a **Start value** such as **101**. Check for collisions with numbers you are keeping. |
| Clear numbering | Choose **Remove references** and review the scope before confirming. Numbered references such as R12 return to R?. |

For a single correction, [edit the component's Ref field](../Component-properties/). Check [multi-part packages](../Multi-part-symbols/) together. Separate gates can belong to one physical component.

[Inspect the nets](../Netlist-Editor/) and regenerate affected [parts lists and design files](../Advanced/). Compare references with any existing board before handing off a renumbered design.
