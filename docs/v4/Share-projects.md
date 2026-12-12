---
layout: default
---

# Move and share projects

A parent drawing can depend on child drawings in other folders. Keep the relative paths intact so the same project opens on another computer.

## Bring an existing drawing into a project

1. [Open a project folder](../Projects/#open-switch-or-close-a-project). In **Files**, create any subfolders you need.
2. Drag local files from your file manager onto the destination folder in **Files**. To copy a folder's contents, create the folder in TinyCAD and drag its files over. Keep the originals until you check the copy.
3. Open the copy from **Files**. A file opened outside the project can appear in a separate window or tab.
4. Copy shared **.tclib** files into the project. Right-click each in **Files** and choose **Add to Custom Libraries**. [Project libraries](../Projects/#project-libraries) explains how TinyCAD records these paths.

## Prepare the handover

- Use **Save All**. Include the parent, every linked child, the project's **.tcproject** file when present, and any libraries and supporting files the recipient needs. Check for hidden files when copying.
- Identify the parent drawing in a short README. List any external dependencies and say which results or exports are current.
- Review the folder for private notes and unrelated material. For a snapshot, copy the project files with their subfolders into a separate folder and archive it. Leave out Git history unless you intend to share it. For ongoing work, see [source control](../Project-Source-Control/).
- In cloud storage, observe [provider access limits](../Cloud-storage/#which-files-can-tinycad-access). If you download files individually, recreate the folder layout before reopening the project.

## Test the copy

Open the copied folder as a project, then open the parent. Expand **Hierarchy** and open each child. If a symbol shows **?**, [repair the link](../Hierarchical-Designs/#update-symbols-and-repair-links). Check that custom libraries appear and compare the [parent BOM](../Bill-Of-Materials/#project-mode) with the original before distributing the copy.

![Copied stereo project with Audio.tclib, the stereo parent, Mono amplifier.dsn and Power supply.dsn in Files](/v4/Images/tasks/stereo-files.png)

In this copy, the parent and both child files sit beside the shared library. **Hierarchy** shows two uses of the same mono amplifier file, U1 and U2. U3 links to the power supply.

![The reopened stereo amplifier has two mono amplifier instances and one power supply child](/v4/Images/tasks/stereo-tree.png)
