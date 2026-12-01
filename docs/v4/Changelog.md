---
layout: default
---

# TinyCAD Changelog


## Unreleased

- [GitHub cloud projects](../Cloud-storage/#github-repositories) open repositories without cloning and download files on demand. Use Source Control to stage, commit, browse history and manage branches. Unpublished edits are retained in the browser.

- Connect [Google Drive, Microsoft OneDrive or Dropbox](../Cloud-storage/) from the account menu. OneDrive and Dropbox use a dedicated TinyCAD app folder; Google Drive uses per-file access. Only one provider is connected at a time, and cloud project controls are disabled while disconnected. A subtle activity indicator shows pending cloud work.
- **File → Open** and **Open Recent** remain available inside a project. Files outside the project open in a separate window or tab in browser, Desktop and Workspace editions.
- Interface translations cover all nine supported languages, including project Source Control, simulation and AI connection controls.

- [Project mode](../Projects/) is available in Desktop, Workspace and with Google Drive, Microsoft OneDrive or Dropbox. Drop local files into the project explorer to copy them to the project or a subfolder. In browser cloud storage, use **Open Project** to open, create or move a project to Trash.
- The [welcome page](../Getting-started/#welcome-page) and File menus show recent projects separately from standalone drawings. The welcome page also includes guides and community help.
- [Hierarchical designs](../Hierarchical-Designs/) can link to drawings inside a project. Browse the **Hierarchy** panel and use [Design Rules Check](../Design-Rules-Check/) to locate errors in linked files. Explore a working hierarchy in the [stereo amplifier example](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Desktop [Source Control](../Project-Source-Control/) includes a branch graph and controls for creating, switching and merging branches.
- Change the [font and size of symbol attributes](../Symbols/#change-the-font-and-size-of-symbol-attributes) for selected symbols or set drawing-wide defaults. Use [Wire Properties](../Netlist-Editor/) to change the connected net’s type.
- Use **Save As** to choose where to save [bills of materials](../Bill-Of-Materials/), [netlists](../Generate-Netlist/) and [VHDL files](../VHDL-output/) in Desktop, Workspace and connected cloud storage. Desktop projects remember export destinations for each schematic. The browser toolbar groups SVG and PDF under **Export** and netlist, SPICE and VHDL output under **Generate**.

## v4.1.2 — 24 November 2026
{: #v412}

This release restores direct printing on Windows, improves standard library symbol names, and expands the bundled SPICE model catalog.

### Printing and page setup

- [Desktop Print Preview](../Printing/) lets you select sheets and save your printer, paper size, orientation, copies, colour mode and double-sided settings. **Print** sends the selected sheets directly to the chosen printer or the system default.
- **Advanced Print…** opens a PDF of the selected sheets. On Linux, TinyCAD also opens the system print dialog and keeps the PDF open if you cancel. Direct printing also works when launching TinyCAD from tools such as the VS Code Snap on GNOME Wayland.
- [Page Size](../Page-Size/) accepts dimensions in millimetres or inches.

### Symbols and examples

- Newly placed standard library symbols show their editable **Name** field by default. Duplicate name captions have been removed from their artwork.
- Bundled equipment and network drawings demonstrate Markdown formatting in their notes.

### Simulation

- Search [bundled SPICE models](../Bundled-SPICE-Models/) offline in the symbol editor or on a placed component. All 29 SPICE essentials symbols have linked models and preset pin mappings, including OpenJellyBean models for the LM358 and LM324.
- When asked for SPICE support, the desktop [AI assistant](../AI-Assistant/) can search the catalog, inspect model text and pin mappings, and attach or set a model.
- [KiCad symbol import](../Importing-Symbols-from-KiCAD/) preserves supported embedded or accompanying SPICE models as editable Custom definitions, including pin mappings and parameter overrides.
- Stock parts in the SPICE and XSPICE tutorials use linked models and retain their original simulation results.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 November 2026
{: #v411}

- Fixed Linux Snap startup by bundling the Electron runtime libraries and using XWayland on Wayland desktops.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 November 2026
{: #v410}

### Added

- [AI-assisted symbol, library and circuit editing](../AI-Assistant/), including attached datasheets/images, bundled and online symbol search, direct edits to the active document, undoable changes, provider/model settings and local Ollama connections.

- [Integrated simulation](../Simulation/) using local ngspice in the browser and Desktop, with operating-point, transient, AC, DC sweep, noise, transfer-function and pole-zero analyses. [Event-driven XSPICE](../XSPICE/) is supported in Desktop.
- [Sources, probes and virtual instruments](../Simulation-Sources-and-Instruments/), including oscilloscopes, multimeters, function generators and bench supplies.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) for tuning, sweeps, named measurements, requirements, DC overlays, tolerance studies, test cases and power/stress investigations.
- [Compressed `.dzn` drawings](../Simulation/#dzn-simulation-drawings) that keep the circuit, models, simulation settings and optional results together. Run history and result exports support comparison and sharing; Save without results creates a smaller copy.
- [Bundled libraries](../Bundled-Libraries/) for network layouts, embedded boards and smart-home modules, audio, laboratory equipment, motors/motion and solar/battery planning, alongside modelled SPICE, logic, functional and sensor collections. Choose them from the library picker's Standard tab.
- [Seven editable drawing examples](../Bundled-Examples/), covering the original transistor amplifier, office network, ESP32 climate/display station, solar/battery home, podcast studio, laboratory bench and motor-control bench, with embedded symbols and explanations.
- [SPICE and XSPICE tutorials](../Simulation-Tutorials/): eleven analogue and six digital chapters, with 28 distinct runnable drawings, model definitions, analysis settings and retained reference acquisitions.
- [Layout tidy-up](../Layout-Tidy-Up/) for whole sheets or selected items, with Low/Medium/High strength, cancellation, connection checks and one-step Undo.

### Changed

- Open Example and Explanation are in the browser title bar. Desktop provides File → Open Example and View → View Explanation.
- Desktop's View menu includes Show Charts; the toolbar's Simulation menu retains its chart toggle.
- Auto-layout sits beside Simulation on the toolbar and is also available under Desktop's Tools menu.

### Fixed

- Restore draggable component artwork previews in Standard, My Libraries and Online picker results.
- Reduce embedded-controller, sensor and display artwork to practical page-layout sizes while preserving pin identities and wiring positions.
- Prevent layout changes from creating unwanted connections at wire endpoints, bends or sockets; improve pin exits and remove unnecessary detours.
- Remove small terminal-label boxes that overlap text in laboratory and motion-control symbols, and update the affected examples.
- Improve simulation error reporting and diagnostics, browser amplifier runs, chart pop-outs and independent example-explanation panels.
- Apply page background colour when rulers are hidden and fix a hidden-pin selection crash.

### Manual

- Add an [Images guide](../Images/) covering copy and paste, file import and format conversion, fixed aspect ratio, pixel clipping and saving images with the drawing.

- Add a complete [AI assistant guide](../AI-Assistant/), covering symbol/library and circuit creation, provider setup with screenshots, local Ollama, document attachments, example prompts and review of generated results.

- Add guides to finding and using bundled libraries and examples, and replace the export-only SPICE description with the integrated simulation workflow.
- Add analysis, model, instrument, chart, measurement and troubleshooting references, with official ngspice and XSPICE documentation links.
- Include the complete existing courses, downloadable drawings/netlists and ten video walkthroughs covering libraries, examples, layout tidy-up, multi-sheet connections and SPICE.
- Clarify [feature differences](../Feature-Differences/), including `.dzn` and Markdown text-box compatibility and browser XSPICE support.
- Update the manual in all eight supported languages, including navigation, new reference pages, tutorial text and video captions.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}

This release adds formatted Markdown notes, vector SVG output and wire routing controls.

- [Markdown text boxes](../Text/#markdown-text-boxes): formatted notes with lists, task lists and code blocks; the same vector renderer for the drawing, SVG export and PDF.
- Live source formatting keeps editable markers visible and follows the chosen base font, with matching caret placement, selection and wrapping.
- [Wire routing modes](../Wires/#wire-routing-modes): a compact selector for 90°, 45° and Free routing, preserving an active preview.
- The loupe button appears only after touch input on the drawing canvas.

## v4.0.10 — 6 November 2026
{: #v4010}

- Keep the editor toolbar visible when library or schematic panels need more vertical space.

## v4.0.9 — 4 November 2026

### Added

- [Touch controls](../Touch-controls/), including direct editing, two-finger pan
  and pinch zoom, and a magnifying loupe with Click, Drag/Drop, Menu and Close
  controls for precise placement.
- [Resizable library panel and symbol sorting](../Using-Symbol-Libraries/),
  including alphabetical ordering of search results.
- [Temporary hiding of selected objects](../User-guide/#temporarily-hiding-objects)
  and a command to restore all hidden objects on the current sheet.
- Polish interface translation and translated text in the Replace Symbol dialog.

### Fixed

- [Grid visibility and snapping](../Snap-to-Grid/) work independently, and
  keyboard movement respects disabled snapping.
- Bitmap images render in placed library symbols.
- [Escape cancels drawing and placement actions](../Shortcuts/), including when
  toolbar controls have focus.
- Cancelling the desktop unsaved-changes prompt clears the pending quit.
- Canvas pinch zoom no longer compounds with browser page zoom.
- Improved touch-loupe positioning, pointer feedback, gesture handling and dragging.
- Improved desktop and macOS About dialog behavior.

### Packaging and maintenance

- Updated dependencies to address security vulnerabilities.
- Removed Linux ARMv7 packages because the Electron runtime supports Linux x64
  and ARM64. Snap packages target x64; Debian packages target x64 and ARM64.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Source changes](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 May 2026

- Fixed power-symbol rotation when saving and reopening a drawing.
- Preserved wire net types when saving and loading, keeping wire colours consistent.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Source changes](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 April 2026

- Fixed printing in the desktop application.
- Improved pinch-zoom behavior to prevent uncontrolled zooming.
- Added server-side rendering of library symbols.
- Automated tagging of production builds and creation of GitHub releases.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Source changes](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 March 2026

This release includes the development changes made under version 4.0.5; there is
no separate 4.0.5 tag or published GitHub release.

### Added

- Automatic wire routing.
- Replace Symbol for changing an existing component to another library symbol.
- Automatic scrolling while dragging near the edge of the drawing.
- Double-click selection of a complete wire and triple-click selection beyond
  junctions and tees.
- An option to turn off the label connection indicator.

### Fixed and improved

- Library folders open by default and expand when searching.
- Improved text editing, clipboard shortcuts, navigation keys and keyboard
  accelerators while the drawing has focus.
- Fixed Ctrl-click selection, dragging multiple selected objects, and spin controls.
- Drawing and selection rectangles can be dragged in either direction.
- Fixed quitting on macOS and reduced duplicate library loading on macOS.
- Fixed label positioning, colour-picker translation and netlist background processing.
- Corrected Windows installer and AppX build names.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Source changes](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — source tag, 19 March 2026

- Added [library folders](../Library-Folders/) to organise symbol libraries.
- Added Dutch interface translation.
- Added browser build artifacts and deployment to GitHub Pages.
- Fixed Snap packaging.

[Source changes](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — source tag, 15 March 2026

- Adjusted macOS startup handling to address a startup problem.

The source tag is 4.0.3, although its package metadata still reports 4.0.2.

[Source changes](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 March 2026

- Fixed the unsaved-changes close dialog on Linux.
- Added x64 Debian packages alongside the existing ARM builds.
- Updated build tooling and packaging configuration.

[Release downloads](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Source changes](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — initial source tag, 13 March 2026

The first source snapshot already contains the TinyCAD rewrite for browser and
desktop use, with schematic editing, symbol libraries, support for existing
`.dsn` and `.tclib` files, and export workflows. Earlier development is not
recorded in this repository.

[Initial source snapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Back to [v4 contents](../CONTENTS/)
