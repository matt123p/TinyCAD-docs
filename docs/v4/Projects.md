---
layout: default
---

# Projects

Project mode in TinyCAD Desktop opens a local folder as a workspace. It keeps your drawings, symbol libraries and supporting files together and lets you switch between them using file tabs. You can also link drawings into a hierarchy and use Git from the same workspace.

**Availability.** Project folders, file tabs, the Files panel and project-specific libraries are available in **TinyCAD v4 Desktop** for Windows, macOS and Linux. TinyCAD Web can open individual drawings and use symbol libraries. TinyCAD v3 has its own drawing and library tools. The Project workspace is a v4 Desktop feature. See [Feature Differences](../Feature-Differences/).

## When to use a project

- **Keep a design and its references together.** Put schematics, datasheets, wiring tables, notes and exports in one folder. Open them alongside the drawing while you work.
- **Reuse a circuit in more than one place.** Put a circuit such as a power supply or an amplifier channel in its own drawing, then place it as a block in a parent schematic. See [Hierarchical designs](../Hierarchical-Designs/).
- **Track changes with Git.** Review saved changes, commit revisions and work with branches from the [Source Control panel](../Project-Source-Control/). Git is optional.

For an individual drawing, you can use **File → Open**. If you only need more room within that drawing, add [more sheets](../Multiple-Sheet-Drawings/) to the same file.

## Open, switch or close a project

1. Create or choose a folder for your design. Use a dedicated folder so the file list and hierarchy scan stay focused on your project.
2. In TinyCAD Desktop, choose **File → Open Project Folder…** and select the folder. You can start with an empty folder or one containing existing drawings. TinyCAD opens the **Files** panel on the left.
3. Select a drawing in **Files**, or use **New File → Schematic (.dsn)** to start one.

Use **File → Recent Projects** to return to a folder you opened before. In Project mode, you can also use **Open Project Folder…** on the left toolbar. If TinyCAD has created a `.tcproject` file in the folder, you can open that file from your file manager to return to the project. The drawings remain separate files in the folder.

Before opening another project folder, save or close files with unsaved changes. TinyCAD blocks the switch while unsaved work is open. A successful switch closes the previous files and restores the new project's tabs if you have opened it before.

Choose **File → Close Project**, or use the **Close project** button on the left toolbar, to return to the single-drawing workspace. Save the files you want to keep before closing the project.

### Video walkthrough

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Open the bundled amplifier as a project, switch between its schematic and README, then close the project." %}


## The project workspace

![TinyCAD Desktop with the project file tree at left and the amplifier and README file tabs above the editor](/v4/Images/projects/workspace.png)

*Files lists everything in the project folder. The tabs across the top show the files you currently have open.*

The left toolbar switches between these views.

| Button | What it opens |
| --- | --- |
| **Files** | The project folder tree |
| **Git** | [Source Control](../Project-Source-Control/) |
| **Libraries** | The symbol library browser, including project custom libraries |
| **Hierarchy** | The active drawing's [hierarchy](../Hierarchical-Designs/) and the **Child Design files** picker. Use **+** in the picker header to [add a symbol sheet](../Hierarchical-Designs/#create-a-child-drawing). |

The file tabs above the editor switch between open files. The sheet tabs below a schematic switch between sheets within that file. A dot on a file tab means it has unsaved changes. **Save** saves the active file, while **Save All** saves changes across the open project files.

## Files panel

Expand folders with the arrows beside their names. Click a file to preview it. Another preview can take its place until you edit the file or double-click it to keep the tab open. Right-click a tab for commands such as **Pin**, **Close All but This** and **Close All**.

- **New File** creates a schematic, symbol library, text file or another supported type. **New Folder** creates a subfolder.
- Right-click a file or folder for commands such as **Rename**, **Cut**, **Copy**, **Paste** and **Delete**. To copy files into the project, open **Project file actions** (the three dots) and choose **Import Files…**. Use **Reveal in File Explorer**, **Reveal in Finder** or **Reveal in File Manager** to open an item's location outside TinyCAD.
- Open PDFs and images alongside your drawing for reference. Markdown and CSV files have a **Preview** tab and a **Source** tab for editing the original text.
- Use **Refresh files** if the tree has not picked up a change made outside TinyCAD.

## Project libraries

Keep shared `.tclib` files inside the project folder so they can travel with the drawings. In **Files**, right-click a library and choose **Add to Custom Libraries**. You can also open **Libraries → My Libraries** and use the add-library command. The file picker starts at the project folder.

TinyCAD records the project's custom library list in its `.tcproject` file. It saves the initial list when you first edit the project, and writes changes when you explicitly add or remove a library. Libraries inside the project are recorded with relative paths, so keep the same folder layout when sharing the project. See [Custom libraries](../Custom-symbol-libraries/).
