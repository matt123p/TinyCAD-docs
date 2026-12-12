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

**Check existing references before saving.** In the tested v4.1.3 web build, **Unnumbered references** also changed an existing R1. If existing numbers must stay fixed, [edit the missing references individually](../Component-properties/).

![Annotate Symbols with Add References, a start value of 0, Unnumbered references and All Sheets selected](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Compare the results on three resistors</summary>

Start with one numbered resistor and two unnumbered ones.

![Three resistors marked R1, R? and R?](/v4/Images/tasks/number-before.png)

With **Unnumbered references**, the tested build started at R2 and renumbered all three.

![The original R1 is now R2 and the other two are R3 and R4](/v4/Images/tasks/number-after.png)

Starting again from the original copy, **All references** with a start value of **0** produced this sequence. This option can change every number in scope.

![All references produces R1, R2 and R3 in this example](/v4/Images/tasks/number-all.png)

</details>

## Change existing numbers

| Goal | Choice |
| --- | --- |
| Renumber every component in scope | Choose **All references**. Existing numbers can change. |
| Renumber one family | Choose **References matching** and enter a prefix such as **R?**. This matches references beginning with R. Check for other prefixes starting with the same letter. |
| Begin at a chosen number | Enter a **Start value** such as **101**. Check for collisions with numbers you are keeping. |
| Clear numbering | Choose **Remove references** and review the scope before confirming. Numbered references such as R12 return to R?. |

For a single correction, [edit the component's Ref field](../Component-properties/). Check [multi-part packages](../Multi-part-symbols/) together. Separate gates can belong to one physical component.

[Inspect the nets](../Netlist-Editor/) and regenerate affected [parts lists and design files](../Advanced/). Compare references with any existing board before handing off a renumbered design.
