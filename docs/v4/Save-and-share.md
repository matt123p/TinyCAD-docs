---
layout: default
---

# Open, save and share drawings

Use **New drawing** for a blank sheet or **File → Open** for an existing file. To try changes without disturbing the original, choose **Save As** and give the copy a different name before editing.

## Where will the file go?

| Edition | Save a drawing | Return to it |
| --- | --- | --- |
| TinyCAD Desktop | Choose **File → Save As**, select a folder and enter a filename. Use **Save** for later edits. | Choose **File → Open** or select the drawing from recent files. |
| TinyCAD Web with local files | Use **Save** or **Save As**. Where direct file access is unavailable, the browser downloads a copy. | Choose **Open file… → Local file** and select the latest copy. Check the Downloads folder for numbered copies. |
| TinyCAD Web with cloud storage | [Connect a provider](../Cloud-storage/) and choose its destination when saving. | Open the file from the same account. Check the provider's accessible folders if it is missing. |
| Workspace | Save to the server filesystem available in your workspace. | Reopen the file or [project](../Projects/) in that workspace. |

Within a project, **Save** applies to the active file. **Save All** keeps edits across open files. Check the dots on the file tabs before switching projects.

<details markdown="1">
<summary>Compare a browser download with a Workspace save</summary>

**Local browser download**

When the browser downloads a copy, open the browser’s downloads list. Use the folder button beside the latest file to locate it. This example came from a local TinyCAD Web session.

![The browser downloads list shows LED.dzn and a button to open its folder](/v4/Images/tasks/download-list.png)

**Workspace**

Choose **Save As**, select the destination in **Workspace**, enter a filename and choose **Save**. Reopen the file from that workspace.

![Workspace Save File dialog with Indicator.dsn entered in the file name box](/v4/Images/tasks/workspace-save.png)

</details>

## Send a copy

1. Save the drawing. Reopen the saved file and check a recent change.
2. Send the **.dsn** or **.dzn** for editing. Keep the extension TinyCAD chose. For a smaller simulation file, see [saving without results](../Simulation/#save-and-share-results).
3. For linked drawings, [share the complete project](../Share-projects/). For a reader who only needs to view it, [export a PDF or SVG](../Printing/).

Keep a separate backup before replacing an existing design. [File formats](../File-formats/) explains which files TinyCAD can reopen.
