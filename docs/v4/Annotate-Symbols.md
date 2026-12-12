---
layout: default
---

# Number components
{: #number-components-automatically-with-annotate-symbols}

Two resistors can both be **1 kΩ**. Their references, such as **R1** and **R2**, tell them apart in the drawing, parts list and netlist. **R?** means a resistor still needs a number.

Use **Annotate Symbols** to [fill in missing numbers](#fill-in-missing-numbers) across a drawing or [use the reference painter](#use-the-reference-painter) to choose the order yourself.

TinyCAD numbers components from top to bottom on each sheet. When symbol centres are level, it works from left to right. Each prefix has its own sequence, so R1 and R2 can sit on either side of C1.

## Fill in missing numbers

1. Save a copy if the drawing already has a parts list or PCB layout.
2. In TinyCAD Desktop, choose **Tools → Annotate Symbols**. In the browser, choose **File → Annotate Symbols**.
3. Choose **Add References** and **Unnumbered references**. Leave **Start value** at **0** to continue from the highest existing number for each prefix.
4. Choose **All Sheets** to account for numbers throughout the drawing. **This sheet** checks only the active sheet, so it can reuse numbers from other sheets.
5. Select **OK**. Check that the question marks have gone and the existing references are unchanged.

![Annotate Symbols with Add References, start value 0, Unnumbered references and All Sheets selected](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>See how TinyCAD numbers three resistors</summary>

The first resistor already has a reference. The other two still show **R?**.

![Three resistors marked R1, R? and R?](/v4/Images/tasks/number-before.png)

**Unnumbered references** keeps **R1** and assigns **R2** and **R3** to the other two.

![The same three resistors marked R1, R2 and R3](/v4/Images/tasks/number-after.png)

</details>

## Use the reference painter

Use the painter when the numbering should follow a path through the circuit. For example, you can number parts from the input to the output even if you placed them in a different order.

1. Open **Annotate Symbols** from **Tools** in Desktop or **File** in the browser.
2. Set **Start value** to the lowest number you want to use. Leave it at **0** for numbering from 1.
3. Select **Use reference painter**. The cursor changes to a crosshair.
4. **Left-click** each symbol in the order you want. TinyCAD assigns a number immediately, even if the symbol already has one. **Right-click** a symbol to clear its number, for example from **R10** to **R?**.
5. Press <kbd>Esc</kbd> or select **Stop reference painter** on the toolbar. Use **Undo** or **Redo** to reverse or repeat one change at a time.

The painter checks the **current sheet** only. For each prefix, it looks at the other symbols and continues after the highest number, using the start value as a minimum. If you need unique references across sheets, check for duplicates before exporting.

In this example, the start value is **10**. Click the right resistor first to assign **R10**, then the middle one to assign **R11**. The resistor on the left keeps **R1**.

![Reference painter active with R1 on the left, R11 in the middle and R10 on the right](/v4/Images/tasks/reference-painter.png)

For [multi-part devices](../Multi-part-symbols/), interchangeable gates of the same device can share a package number. The painter assigns the next available unit in the last package before starting another. Parts with different outlines keep their selected unit.

## Change existing numbers

To change several references at once, open **Annotate Symbols**, choose the action and scope, then select **OK**.

| Goal | Choice |
| --- | --- |
| Renumber every component in scope | Choose **Add References** and **All references**. Existing numbers can change. |
| Renumber one family | Choose **Add References** and **References matching**. Enter a prefix such as **R?**. Check for other prefixes that also begin with R. |
| Begin at a chosen number | Enter a **Start value** such as **101**. Check for collisions with numbers you are keeping. |
| Clear numbering | Choose **Remove references** and review the scope before confirming. A reference such as **R12** returns to **R?**. |

To assign one specific number, [edit the component’s Ref field](../Component-properties/).

After renumbering, [inspect the nets](../Netlist-Editor/) and regenerate affected [parts lists and design files](../Advanced/). Compare references with any existing board before handing off the design.
