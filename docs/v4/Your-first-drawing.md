---
layout: default
---

# Draw your first circuit

Connect a battery, a resistor and an LED. Then check the wiring and save your drawing as a PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>The finished circuit</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Download example (.dsn)</a>
  </div>
</div>

## Place the components
{: #symbol-libraries}

1. Choose **New drawing** on the welcome page.
2. Search for **battery** in the symbol picker. Drag **Multi Cell Battery** onto the sheet.
3. Search for **resistor** and **LED**. Place one of each, then press <kbd>Esc</kbd>.

<details markdown="1">
<summary>Rotate, flip or reposition a component</summary>

See [finding components](../Symbols/) if a part is missing.

Use the toolbar rotate/flip controls to orient symbols:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

If you make a mistake, use Undo/Redo:

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Your drawing should look similar to:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Wire the circuit
{: #wiring-up-a-circuit}

1. Select the **Wire** tool.
2. Click a battery terminal to start a wire.
3. Move to the resistor terminal and click again to place the wire.
4. Connect the other resistor terminal to one LED pin. Connect the remaining LED pin to the free battery terminal. Follow the orientation in the example.
5. Press **Esc** to finish wiring.

Wires snap to valid symbol connection points. A red circle indicates a snap
location.

Tip: press `W` on the keyboard to re-enter wire mode quickly.

After wiring, it should look similar to:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Set values and references
{: #annotating-the-drawing}

Symbols need component values and references. In TinyCAD these are typically
the symbol **Name** and **Ref** fields.

1. Click the battery.
2. Go to the **Symbol** panel at the bottom.
3. Change `BATTERY_2` to `9V`.
4. Change the reference to `B1`. The Analog library starts with `B?`.

Repeat for the other parts:

- Resistor: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

If a name/reference is hidden, use the checkbox controls to show or hide text
on the drawing.

## Video walkthrough

The video uses the Analog library and [Point-to-Point Wire](../Wires/#auto-routing) to route each connection automatically. Your library may use different symbol names.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Place and connect B1, R1 and D1, check all three nets, reopen the downloaded drawing and export a PDF." %}

## Check the three connections

Clear the selection. In the lower panel, switch **Symbols** to [Netlist](../Netlist-Editor/). Look for three separate connections. Hover over each row and follow the highlight.

| Connection | Expected components |
| --- | --- |
| Battery to resistor | B1 and R1 |
| Resistor to LED | R1 and D1 |
| LED back to battery | D1 and B1 |

If a pair is missing or all three parts share one wire, [check the wire endpoints](../Connection-problems/). In Desktop you can also [run Design Rules Check](../Design-Rules-Check/).

## Loading and saving

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser Local Files

Choose **Save As** or **Save** on the toolbar. If asked, enter **First Drawing** and keep the extension TinyCAD suggests. If the browser downloads a copy, check the filename in Downloads. The video reopens the copy as **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Browser cloud storage

Your first drawing is complete. To rename it:

1. Click the drawing name at the top (for example `tCad1.dsn`).
2. Rename it to `First Drawing.dsn`.
3. Press Enter.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Connect Google Drive, Microsoft OneDrive or Dropbox from the account menu, then use the **Save** icon. OneDrive and Dropbox save inside TinyCAD’s app folder. Use **File → Open** or **Open Recent** to reopen a drawing. See [Cloud storage](../Cloud-storage/) for permissions and project folders.

After you sign in to Google Drive in TinyCAD and grant permission for the menu integration, you can use **Open with TinyCAD** directly from Drive.

To load it again from Google Drive:

1. Open <https://drive.google.com/drive/>.
2. Find the drawing.
3. Right-click and choose **Open with → TinyCAD**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

You can also rename and delete TinyCAD designs in Google Drive.

### Desktop App

Your first drawing is complete. To save it from the desktop app:

1. Open **File → Save As**.
2. Choose a folder on your computer.
3. Save the drawing as `First Drawing.dsn`.

To load it again later:

1. Open **File → Open**.
2. Browse to `First Drawing.dsn`.
3. Select the file and open it.

TinyCAD Desktop and TinyCAD Web both open the same .dsn file. You can download a copy from cloud storage and open it on your computer.

</div>

## Reopen the drawing and make a PDF

1. [Reopen the saved copy](../Save-and-share/) and check that B1, R1 and D1 still have the values you set.
2. Choose **File → Export → Export to PDF**. In the browser, use the PDF viewer to save a copy.
3. Open the PDF. Check that all three values are readable and the circuit fits on the page. [Adjust the page size](../Page-Size/) and export again if needed.

Keep the drawing for editing. Next, [draw a larger circuit](../User-guide/), [explore a project](../Organising-designs/) or [run a simulation with a prepared divider](../First-simulation/).
