---
layout: default
---

# Open a project and manage files

Project mode keeps your drawings, symbol libraries and supporting files in one folder. Use the **Files** panel to browse them, file tabs to switch between open files, and **Hierarchy** to work with linked schematics.

Project mode is available in **TinyCAD v4 Desktop** for Windows, macOS and Linux, in **TinyCAD Web with Google Drive, Microsoft OneDrive or Dropbox**, and in the filesystem-backed Workspace edition. Desktop also includes [Git source control](../Project-Source-Control/). The browser’s local-file edition opens individual drawings. See [Feature Differences](../Feature-Differences/).

[Compare single drawings, sheets and projects](../Organising-designs/) if you are deciding how to divide a circuit.

## When to use a project

- **Keep a design and its references together.** Put schematics, datasheets, wiring tables, notes and exports in one folder. Open them alongside the drawing while you work.
- **Reuse a circuit in more than one place.** Put a circuit such as a power supply or an amplifier channel in its own drawing, then place it as a block in a parent schematic. See [Hierarchical designs](../Hierarchical-Designs/).
- **Move an existing design or send a copy.** [Collect the drawings and libraries and test the copy](../Share-projects/).
- **Track changes with Git.** Review changed files, commit revisions and work with branches from the [Source Control panel](../Project-Source-Control/). Git is optional.

For an individual drawing, you can use **File → Open**. If you only need more room within that drawing, add [more sheets](../Multiple-Sheet-Drawings/) to the same file.

## Open, switch or close a project

### Desktop

Create a dedicated folder in your file manager, or choose an existing folder. In TinyCAD, select **File → Open Project Folder…**, then select the folder. If the project already has a `.tcproject` file, you can also open it from your file manager.

### Browser cloud storage

Choose **File → Open project…** and select a provider in the project picker. If you need to sign in, use the provider’s **Connect to** button in the picker. See [Cloud storage](../Cloud-storage/) for account permissions, switching and privacy.

The dialog lists eligible top-level folders in the selected provider’s accessible storage: **My Drive** for Google Drive, or TinyCAD’s app folder for OneDrive and Dropbox. A project can contain subfolders, and you can browse them from **Files** after opening the project.

- **Open an existing project.** Select a folder and choose **Open project**, or double-click the folder.
- **Create a project.** Choose **New project**, enter a name and select **Create and open**. TinyCAD creates the folder directly inside the selected provider’s accessible root.
- **Delete a project.** Hover over the folder row or focus it with the keyboard, then select the trash icon. The confirmation replaces the folder list. Type the project’s name exactly and choose **Move to Trash** to send the folder and its contents to the provider’s deleted-items area. Use **Back** to return to the list. Close the current project before deleting it.

Drive grants TinyCAD access to individual items. The project picker and file tree show items TinyCAD can access, including the files it creates. To bring an existing set of drawings into a new Drive project, download the files to your computer and drop them into **Files**. See [cloud access limits](../Cloud-storage/#which-files-can-tinycad-access).

### Workspace edition

Workspace projects use the configured server filesystem, not a Google Drive, OneDrive or Dropbox connection. Open or create a project folder using the workspace project picker.

Use the toolbar’s **Settings** menu to choose **At startup, reopen the recent project** or **At startup, open a blank design**.

### Return to a project

In **Files**, select an existing drawing or use **New File → Schematic (.dsn)** to start one. Use **Recent projects** on the welcome page or in the **File** menu to reopen a project. Drawings opened inside a project are represented by the project in these lists. The welcome page and File menu also list recent standalone drawings. In Project mode, you can use **Open Project Folder…** on the left toolbar to switch projects.

**File → Open** stays available while a project is open. Files inside the project open with its tabs; files outside it open in a separate TinyCAD window or browser tab without closing the project. **Open Recent** uses the same rule in browser, Desktop and Workspace editions.

Before opening another project folder, save or close files with unsaved changes. TinyCAD blocks the switch while unsaved work is open. A successful switch closes the previous files and restores the new project's tabs if you have opened it before.

Use **Close project** on the left toolbar to return to the single-drawing editor. Save the files you want to keep before closing the project.

### Video walkthrough

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Open the bundled amplifier as a project, switch between its schematic and README, then close the project." %}

## The project workspace

![TinyCAD Desktop with the project file tree at left and the amplifier and README file tabs above the editor](/v4/Images/projects/workspace.png)

*Files lists everything in the project folder. The tabs across the top show the files you currently have open.*

The left toolbar switches between these views.

| Button | What it opens |
| --- | --- |
| **Files** | The project folder tree |
| **Git** | [Source Control](../Project-Source-Control/) in Desktop |
| **Libraries** | The symbol library browser, including project custom libraries |
| **Hierarchy** | The active drawing's [hierarchy](../Hierarchical-Designs/) and the **Child Design files** picker. Use **+** in the picker header to [add a symbol sheet](../Hierarchical-Designs/#create-a-child-drawing). |

The file tabs above the editor switch between open files. The sheet tabs below a schematic switch between sheets within that file. A dot on a file tab means it has unsaved changes. **Save** saves the active file. Use **Save All** at the right of the file tabs to save changes across all open project files.

## Files panel

Expand folders with the arrows beside their names. Click a file to preview it. Another preview can take its place until you edit the file or double-click it to keep the tab open. Right-click a tab for commands such as **Pin**, **Close All but This** and **Close All**.

- **New File** creates a schematic, symbol library, text file or another supported type. **New Folder** creates a subfolder.
- Right-click a file or folder for commands such as **Rename**, **Cut**, **Copy**, **Paste** and **Delete**. In Desktop, use **Reveal in File Explorer**, **Reveal in Finder** or **Reveal in File Manager** to open an item’s location. In browser cloud storage, right-click a file and choose **Download** to save a local copy.
- Open PDFs and images alongside your drawing for reference. Markdown files have **Preview** and **Source** tabs. CSV files open in **Table** view and have a **Text** tab for editing.
- Use **Refresh files** if the tree has not picked up a change made outside TinyCAD.

### Add files by dragging and dropping

1. Open a project and select **Files** in its left toolbar.
2. In your computer’s file manager, select one or more files.
3. Drop them onto a folder row to copy them into that folder, or onto empty space in the **Files** panel to copy them into the project’s top-level folder. The destination is highlighted as you drag over it.

TinyCAD keeps the original files in place. To copy the contents of a local folder, first create the destination in **Files**, then open the local folder and drag its files over. To **move** a file already in the project, drag its row inside the **Files** panel onto the destination folder.

## Generate a bill of materials

Generate a [Bill of Materials](../Bill-Of-Materials/#project-mode) from the active schematic to open a separate, unsaved CSV tab. A parent schematic’s BOM includes parts from linked drawings. Save the CSV to keep it in the project, and save the schematic to keep its column settings.

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Look up parts and prices for your BOM**

Open the schematic that contains the parts and ask the assistant to research prices there. Save each edited drawing, then generate the combined BOM from the parent.

[Connect the AI assistant](../AI-Setup/)
[Price parts and generate a BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Project libraries

Keep shared `.tclib` files inside the project folder so they can travel with the drawings. In **Files**, right-click a library and choose **Add to Custom Libraries**. You can also open **Libraries → My Libraries** and use the add-library command. The file picker starts at the project folder.

TinyCAD records the project's custom library list in its `.tcproject` file. It saves the initial list when you first edit the project, and writes changes when you explicitly add or remove a library. Libraries inside the project are recorded with relative paths, so keep the same folder layout when sharing the project. See [Custom libraries](../Custom-symbol-libraries/).
