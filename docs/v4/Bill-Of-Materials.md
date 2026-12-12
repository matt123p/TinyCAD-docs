---
layout: default
---

# Generate and cost a bill of materials

The Bill of Materials (BOM) lists the parts in a schematic, groups matching components, and totals the prices you enter. In [Project mode](../Projects/), generating a BOM from a parent schematic also includes components from its linked drawings.

[Check component numbering](../Annotate-Symbols/) first. After export, compare the quantities with the physical parts and check for missing prices before using the total.

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Look up parts and prices for your BOM**

With web search enabled, ask the assistant to find supplier codes and unit prices. Review the matches before it fills in the purchasing fields.

[Connect the AI assistant](../AI-Setup/)
[Price parts and generate a BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Add purchasing information to a symbol

Select a placed symbol and open **Add Attribute** in **Symbol Properties**. Choose a field from the menu, then enter its value in the properties table. Each field is optional.

| Symbol attribute | What to enter |
| --- | --- |
| **Manufacturer Part Number** | The part number assigned by the manufacturer. |
| **Purchasing Notes** | Ordering instructions, such as a minimum order quantity or an acceptable substitute. |
| **Vendor** | The supplier you plan to order from. |
| **SKU** | The supplier’s ordering code. |
| **Price** | The price for one part, using a decimal point, such as `0.08`. Use the same currency throughout the design. |
| **Web Link** | A link to the supplier’s listing or the manufacturer’s product page. |

![The Add Attribute menu in Symbol Properties with Purchasing Notes and Manufacturer Part Number](/v4/Images/bom/symbol-attributes.png)

## Choose columns and generate the BOM

1. In TinyCAD Desktop, choose **Tools → Bill of Materials** from the application menu. In TinyCAD Web or Workspace, choose **File → Bill of Materials** on the editor toolbar.
2. In **Choose BOM columns**, use **Add column** to include a field. Drag a row by the grip on its left to change the output order. You can also use the up and down arrows. Hover over a row or select it to reveal the arrows and the trash button, which removes that column.
3. Select **Generate BOM**. Save the schematic to keep the column selection and order in its `.dsn` or `.dzn` file.

![Choose BOM columns dialog with the Manufacturer Part Number row selected and its move and remove buttons visible](/v4/Images/bom/bom-columns.png)

The available columns are **Reference**, **Quantity**, **Name**, **Vendor**, **SKU**, **Manufacturer Part Number**, **Purchasing Notes**, **Unit Cost**, **Web Link**, and **Total Cost**. **Unit Cost** comes from the symbol’s **Price** attribute. **Total Cost** sums the prices of all parts on the row. The **Grand Total** at the bottom adds up the available prices, including prices from parts whose **Unit Cost** column is hidden. Missing prices leave the corresponding cost cells blank.

### How TinyCAD groups parts

Separate physical parts share a row when their values match in the selected detail columns. **Reference**, **Quantity**, and **Total Cost** are calculated for the group. For example, two identical resistors are listed as **R1, R2** with a quantity of **2**. If the resistors have different purchasing notes, showing **Purchasing Notes** gives each resistor its own row. Hiding that column lets them share a row when the other selected details match.

For a multipart symbol, TinyCAD counts the physical package once. If **U6A** and **U6B** differ only in purchasing notes, the BOM shows one **U6** row and labels the differing notes by unit when **Purchasing Notes** is selected. When another selected detail differs, TinyCAD shows separate rows in unit order, such as **U6A**, then **U6B**. Only the first row carries the quantity and cost.

## Normal mode (a standalone drawing)

The BOM opens as an extra **BOM** sheet in the drawing window. To keep a separate CSV, use **Save As** on the BOM toolbar. **Save** is available once TinyCAD remembers an export location. In the browser’s local-file mode, use **Download BOM**. Select **Close BOM** to return to the schematic.

![Standalone BOM sheet showing R1 and R2 grouped at a quantity of two, a total cost of 0.16, and the BOM toolbar](/v4/Images/bom/standalone-bom.png)

## Project mode

The BOM opens as a separate, unsaved **CSV** file tab alongside the schematic. The dot on the tab indicates unsaved changes. Use **Save** or **Save All** to keep the CSV in the project. The schematic and CSV are separate files, so save the schematic too if you want to retain the BOM settings.

![Project workspace with an unsaved Parts example CSV tab next to the source schematic and the BOM open in Table view](/v4/Images/bom/project-bom.png)

### View and resize CSV columns

CSV files open in **Table** view by default, with column headers that stay visible as you scroll. Switch to **Text** to edit the CSV contents.

Columns start at a content-based width capped at about 250 pixels. Drag the right edge of a column header to resize it, or focus the divider and use the Left and Right arrow keys. For a generated project BOM, resize its columns while the source schematic is open, then save the schematic to reuse those widths the next time you generate a BOM from it.
