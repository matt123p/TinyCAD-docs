---
layout: default
---

# Draw your first circuit

Choose **New drawing** on the welcome page. You will place three components, connect them in a loop, check each connection and save an editable drawing and a PDF.

## Example circuit

Here is a simple circuit to draw:

<img src="/v4/Images/media/image1.png" alt="Simple battery, resistor, and LED circuit used in the tutorial" style="width: 2.13542in; height: 1.13542in;" />

<p>
	<a href="/v4/examples/First%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Download
	</a>
</p>

## Video walkthrough

{% include video-player.html
	src="/v4/Images/video/Video 2.mp4"
	width=1618
	height=922
	caption="Video walkthrough showing how to edit and reposition symbol text."
%}

## Place the components
{: #symbol-libraries}

1. Type `battery` in the search box.
2. Select **Multi Cell Battery**.
3. Drag the symbol from the symbol panel onto the drawing.

Repeat the search for `resistor` and `LED`. Drag one of each onto the sheet. Press **Esc** to finish placing copies. See [finding components](../Symbols/) if a part is missing.

Use the toolbar rotate/flip controls to orient symbols:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

If you make a mistake, use Undo/Redo:

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Your drawing should look similar to:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

## Wiring up a circuit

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

## Annotating the drawing

Symbols need component values and references. In TinyCAD these are typically
the symbol **Name** and **Ref** fields.

1. Click the battery.
2. Go to the **Symbol** panel at the bottom.
3. Change `BATTERY_2` to `9V`.
4. Change reference `Z?` to `B1`.

Repeat for the other parts:

- Resistor: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

If a name/reference is hidden, use the checkbox controls to show or hide text
on the drawing.

## Check the three connections

Clear the selection. In the lower panel, switch **Symbols** to [Netlist](../Netlist-Editor/). Look for three separate connections. Hover over each row and follow the highlight.

| Connection | Expected components |
| --- | --- |
| Battery to resistor | B1 and R1 |
| Resistor to LED | R1 and D1 |
| LED back to battery | D1 and B1 |

If a pair is missing or all three parts share one wire, [check the wire endpoints](../Connection-problems/). In Desktop you can also [run Design Rules Check](../Design-Rules-Check/).

## Loading and saving

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser Local Files

Choose **Save As** or **Save** on the toolbar. Name the file **First Drawing.dsn**. If your browser downloads a copy, check its location before reopening it.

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
