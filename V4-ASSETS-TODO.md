# TinyCAD v4 manual media backlog

## Open follow-up

- **Annotate Symbols** — TinyCAD Web v4.1.3 changed R1, R?, R? to R2, R3, R4 with Add References, Unnumbered references, start 0 and All Sheets. The selection test in `src/manipulators/updateDrawing.ts` computes `matching` but does not skip non-matches. After the behaviour is corrected, repeat this test, replace `number-after.png` and revise the warning. The separate All references capture produced R1, R2, R3.

## Captured for English review

The screenshots are in `docs/v4/Images/tasks/`. The two captioned, silent recordings and posters are in `docs/v4/videos/tasks/`. The original videos remain available for existing links. No translations were changed.

- **First circuit** uses the Analog library from the local TinyCAD library collection, Point-to-Point Wire and a browser download. The final close-up shows the actual exported PDF.
- **Auto-layout** uses `docs/v4/examples/Resistor-chain.dsn`. All seven nets had the same pin membership before and after layout and after Redo.
- **Other screenshots** cover the remaining rows below. The browser download came from localhost and the Workspace save used an isolated local server.

## Original capture brief

| Priority | Page | Requested asset | Acceptance check |
| --- | --- | --- | --- |
| High | Your-first-drawing | Replace or verify Video 2. Its current caption describes moving text. Show the complete battery, resistor and LED walkthrough through PDF export. | B1, R1 and D1 match the instructions and all three nets are visible. |
| High | Annotate-Symbols | Screenshot of Annotate Symbols with Add References, Unnumbered references, 0 and All Sheets. | Show R1 and two R? parts before, R1–R3 after. |
| High | Connection-problems | Pair of screenshots of a missed pin and the repaired net. | Highlight the same signal and show the change in the Symbols column. |
| High | PCB-Preparation | Placed Package attribute and matching exported reference and footprint. | Same component and package in both views. |
| High | Layout-Tidy-Up | Replace the Auto-layout video. The current amplifier example already looks tidy. Start with a working but crowded schematic with uneven spacing, awkward wire bends and hard-to-read labels. Show the scope and strength settings, run Auto-layout, then use Undo and Redo to compare. | Hold the same zoom and framing before and after. The improvements should be obvious at a glance, with all connections preserved. |
| Medium | Share-projects | Stereo project tree and reopened hierarchy. | Show relative child files and the shared library in a copied project. |
| Medium | Component-properties | Resistor with editable Name, Ref, Package and visibility controls. | Show the placed component and bottom panel together. |
| Medium | Symbol-pins and Multi-part-symbols | One connector pin and two units of one device in the library editor. | Pin numbers readable and physical package clear. |
| Medium | Prepare-simulation | Existing schematic beside SPICE properties and operating point setup. | Show ground 0 and selected model mapping. |
| Low | Presentation | Finished A4 example with title block, guides and print preview. | Verify current menu names and orientation against existing captures. |
| Low | Save-and-share | Local browser download and server-backed save examples. | Use fictitious files and no personal account details. |

Reuse the existing divider recording for First-simulation and the existing library and project recordings. Review captions and alt text when replacing assets. No translated captures are scheduled.
