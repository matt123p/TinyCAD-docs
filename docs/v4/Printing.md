---
layout: default
---

# Print or export a drawing
{: #print-or-export-pdf-and-svg}

Print selected sheets, save a PDF or export the current sheet as an SVG illustration.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

#### Print a drawing

1. Open **File → Print** on the toolbar.
2. Check the page in **Print Preview**, then print it.

#### Save a PDF

1. Choose **File → Export → Export to PDF**.
2. In the new tab, use the PDF viewer's **Save** button.

### Desktop App

Choose **File → Print** to open **Print Preview**. The drawing appears on the left and the printer settings appear on the right.

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### Print directly

1. If the drawing contains multiple sheets, use **Prev** and **Next** to preview them. All sheets are selected initially. Clear the checkboxes under **Sheets to Print** for any sheets you want to omit.
2. Choose a **Printer**, or leave **System default printer** selected. Set **Paper Size**, **Orientation**, **Copies**, **Colour mode** and **Double-sided printing**. Choose **Match drawing** to use the orientation of the first selected sheet.
3. Select **Print** to send the selected sheets directly to the printer. To reuse your settings next time, select **Save printer settings** before printing.

The **Paper Size** in Print Preview applies to the print job. To change the drawing's sheet dimensions, open [Page Size](../Page-Size/) in the **Settings** menu. You can enter the dimensions in millimetres or inches.

#### Advanced Print

Select **Advanced Print…** to create a PDF of the selected sheets at their drawing sizes. On Windows and macOS, TinyCAD opens the PDF in your default PDF viewer. Use that viewer's print controls to choose the printer and any additional options. On Linux, TinyCAD opens the PDF and shows the system print dialog. If you cancel that dialog, the PDF stays open.

**Advanced Print…** is also available when TinyCAD finds no printers. To save a PDF file for later, use **File → Export → Export to PDF**.

</div>

## Export an SVG
{: #svg-export}

Choose **File → Export → Export to SVG**. TinyCAD exports only the current sheet. To use it as a DXF, convert the exported file with an SVG-to-DXF converter.

## Check the page before export

- [Set the sheet size and orientation](../Page-Size/).
- [Add a title block](../Design-Details-box/).
- [Review drawings with several sheets](../Multiple-Sheet-Drawings/).
