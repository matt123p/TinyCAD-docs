---
layout: default
---

# Working with the AI assistant

TinyCAD's AI assistant turns written instructions, datasheets and circuit images into editable symbols and drawings. It works alongside the normal editor: you can ask it to create a circuit, add parts to the drawing already open, build a symbol library, or explain an existing connection.

**Desktop only:** The AI assistant (chatbot) is only available in the TinyCAD Desktop App. It is not available in the browser build.

Open **Chat** on the toolbar in the Desktop App to use it. [Connect a provider](../AI-Setup/), then [try a drawing or library task](../AI-Tasks/).

## What it can do

| Task | How the assistant helps |
| --- | --- |
| **Create a component symbol** | Generate editable artwork, physical pin numbers, pin names and electrical types from a specified component and package. Attach the manufacturer's datasheet when the pinout matters. |
| **Create or extend a symbol library** | Add several reusable components to the `.tclib` library open for editing, including names, descriptions and pin mappings. Larger collections can be built in successive batches. |
| **Draw a circuit** | Find suitable symbols, place parts, set values and references, connect pins with wires and labels, and add explanatory notes. |
| **Extend an existing drawing** | Add a connector, decoupling capacitor, sensor, driver or another functional block while keeping the rest of the drawing. |
| **Explain or inspect a circuit** | Read the current drawing and netlist, describe signal paths, identify the pins on a net, and investigate connectivity or design-rule errors. |
| **Reconstruct a drawing from a document** | Read an attached PDF or circuit image and create an editable starting point, asking about unclear parts or connections. |
| **Tidy up a layout** | Rearrange a whole sheet or a specified part of it, using TinyCAD's layout and connection checks. |
| **Export a result** | Produce a downloadable drawing or symbol library when you explicitly ask for a file. |

The results are TinyCAD objects that you can select, edit, wire and save. In a drawing, newly created symbols are placed ready to connect. In a library, new components become entries in that library. You do not have to copy XML from the conversation or configure a separate MCP server.

The assistant looks in the [bundled libraries](../Bundled-Libraries/) first, then searches the public TinyCAD.net collection if needed. It can search bundled collections that are not currently selected in the library picker. Public symbol search needs an internet connection, including when you use a local AI model.

For reusable parts, first [create or open a custom library for editing](../Custom-symbol-libraries/), then open Chat in that library window. For a circuit, keep the intended drawing window active. Tell the assistant which sheet, component references or functional block you mean. Current AI symbol retrieval and placement supports **single-unit symbols**; use the normal symbol editor for multi-unit parts that the assistant cannot import.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Create a symbol from a datasheet in TinyCAD Desktop. AI processing waits are shown at 12× speed and marked on screen; interaction and results are shown at normal speed." %}

## Set up a connection

[Choose your provider and connect it](../AI-Setup/). See [privacy and saving](../AI-Setup/#settings-privacy-and-saving) before uploading files.

## Choose your next task

- [Attach datasheets and circuit images](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Generate a circuit block](../AI-Tasks/#generate-a-circuit-block) or [reuse a sub-block in a project](../AI-Tasks/#create-a-reusable-sub-block).
- [Draw a circuit](../AI-Tasks/#create-a-complete-circuit) or [extend a drawing](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Create a component from a datasheet](../AI-Tasks/#create-a-symbol-from-a-datasheet) or [build a library](../AI-Tasks/#build-a-reusable-library).
- [Find a SPICE model](../AI-Tasks/#find-or-attach-a-spice-model) or [check XSPICE assumptions](../AI-Tasks/#check-xspice-assumptions).
- [Research purchasing information](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Review changes](../AI-Tasks/#review-an-edit) or [troubleshoot a connection](../AI-Setup/#troubleshooting).
