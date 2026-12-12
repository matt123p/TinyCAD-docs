---
layout: default
---

# Create and inspect designs with AI

[Connect a provider](../AI-Setup/) in TinyCAD Desktop. Open the drawing or library you want to change. For a first attempt, save a working copy and ask the assistant to describe the circuit before editing it.

## Use the assistant while drawing

Type a request in the message box and click **Send**, or press **Enter**. Use **Shift+Enter** for another line. Start with a bounded task, inspect the result, then ask for the next change.

![Connected chat panel with an example request ready to send](../Images/ai-assistant/chat-ready.png)

Be specific about the target sheet, references, values and connections. “Connect the top of R2 to OUT on the Control sheet” is easier to check than “fix the wire”. State what should remain unchanged when extending an existing circuit.

The assistant can inspect unsaved editor contents. Save the drawing or library normally after reviewing its work. Drawings embed their symbols; save reusable definitions in a custom library when you want to use them again in other projects.

**Working** groups tool activity and intermediate updates into a collapsible row. Open it for progress details, tool results and any images the model inspected. The final answer appears separately. When a connection supports it, the assistant can show provider-supplied thinking summaries; this is not a setting that reveals every internal reasoning step.

Use **Stop** to cancel the current request. Changes already applied remain in the document. **Undo** and **Redo** work with AI edits as with normal editing; a multi-step request can create several undoable changes. If you edit the drawing while the assistant works, a later write may be rejected because its source is out of date. Ask it to reread the drawing and continue.

The header's **New chat** icon clears the conversation, draft and attachments. It does not undo changes to the drawing. Switching models keeps the conversation; connecting another provider or key starts a new chat.

### Attach datasheets and circuit images

Use **Import PDF/image** beside the message controls to attach PDF, PNG, JPEG or WebP files. You can attach up to **six files totalling 10 MiB**; provider limits also apply. Ask for the exact component variant, package and relevant PDF pages, and point out whether a pin diagram is a top or bottom view.

For compatible endpoints and Ollama, **PDF pages** selects pages to render locally, for example `1-4,12`; leave it blank for all pages within the 20-page conversion limit. Choose fewer pages if the converted images exceed 10 MiB. ChatGPT/OpenAI, Claude and Gemini receive PDFs directly. Diagram-reading capability still depends on the chosen model.

Search of TinyCAD's public symbol library is available independently of general web browsing. Native web research is available to eligible **Sign in with ChatGPT** connections when the model/account policy permits it; citations appear as links in the response. API-key connections and the other providers do not currently gain general web search through TinyCAD. Attach the datasheet or relevant image when the assistant cannot open a manufacturer's website.

## Example prompts

Use these as starting points. Replace the component, package, pin numbers and supply requirements with those for your project.

### Create a symbol from a datasheet

1. Open the drawing in TinyCAD Desktop and select **Chat**. For a reusable definition, [open a library for editing](../Custom-symbol-libraries/) instead.
2. Use **Import PDF/image** to [attach the datasheet](#attach-datasheets-and-circuit-images). Specify the exact part number, package and pin diagram page.
3. Ask for an editable symbol. For example, try this in a drawing.

> Create a compact symbol for the NE555P in the 8-pin PDIP package from this datasheet. Verify every physical pin number, name and electrical type. Search existing symbols first. Put supply pins at the top and ground at the bottom, validate the symbol, and place it in this drawing ready to wire. Identify anything you cannot verify.

Compare every pin number, name and electrical type with the package diagram. Check the drawing orientation and any supply pins. [Correct the pins](../Symbol-pins/) if needed, then save the drawing or library.

For a physical module, try this request.

> Using the attached pin diagram for this exact sensor-board revision, create an editable symbol showing the PCB outline and labelled header contacts in their physical order. Keep it compact enough for an A4 wiring plan. Put connection points on the header pads and use a small temperature icon to identify its function.

### Build a reusable library

First create or open a custom `.tclib` for editing:

> Add a small library of single-unit interface components: a PC817 in DIP-4, a ULN2003A in DIP-16, and a 4-way 2.54 mm terminal connector. Use the attached datasheets for the IC pin maps. Give each component a clear name, description and reference prefix, validate it, and add it to this open library. Preserve the symbol I am currently editing.

Continue with another batch after checking the first. Save the `.tclib` normally, or explicitly request a downloadable library if that is the result you need.

### Create a complete circuit

> On the current sheet, draw a 5 V NE555 astable oscillator using the PDIP-8 part. Aim for about 1 Hz. Include the timing resistors and capacitor, reset connection, control-pin capacitor, supply decoupling and an output LED with a current-limiting resistor. Explain the calculated timing, check the physical pin connections, and tidy the layout. List assumptions and any unresolved design-rule issues.

This asks for an editable design and calculations. To establish simulated behaviour, review the models and use [Simulation](../Simulation/) yourself; a confident AI explanation is not a recorded simulator run.

### Generate a circuit block

Open the target sheet in TinyCAD Desktop and choose **Chat**. Give the assistant a location, the signal names and a list of anything it must leave alone. For example, on a blank sheet, try this request.

> Draw an RC low-pass filter with a 1 kΩ series resistor from IN to OUT and a 100 nF capacitor from OUT to RETURN. Attach net labels to all three connections. Use editable components and wires. Show me which pins connect to OUT.

[Inspect OUT in the Netlist view](../Netlist-Editor/). It should join one resistor pin to one capacitor pin. On an existing sheet, check for reused [label names](../Labels/) before accepting the edit. Use **Undo** if the block joined an unrelated signal.

### Create a reusable sub-block

1. In [Project mode](../Projects/), choose **Files → New File → Schematic (.dsn)**. Save the new drawing as **Filter.dsn** and keep its ordinary schematic sheet active.
2. Open **Chat** in that drawing. Use the [filter request above](#generate-a-circuit-block) or describe your own sub-block and name every connection the parent needs. Inspect the result and save the child.
3. In **Hierarchy**, choose **+** beside **Child Design files** to [add a hierarchical symbol](../Hierarchical-Designs/#create-a-child-drawing). Draw its outline and add pins named **IN**, **OUT** and **RETURN** to match the child labels exactly. Save again.
4. Open the parent, [place the child](../Hierarchical-Designs/#place-the-child-in-a-parent) and wire its pins. Place a second copy if needed. Run [Design Rules Check](../Design-Rules-Check/) from the parent and resolve any unmatched ports.

Each copy uses the same child drawing. Editing the filter changes every instance. To nest the filter inside another block, place it in that block's drawing and expose the connections needed by the next parent.

### Find or attach a SPICE model

Open the drawing in TinyCAD Desktop and choose **Chat**. Name the component, package and behaviour you want to investigate. The assistant can search the [bundled SPICE catalogue](../Bundled-SPICE-Models/) without web access.

> Find a bundled SPICE model for Q1, a 2N3904. Show the source, terminal order and proposed mapping to the symbol pins. If there is no exact match, explain what an alternative can approximate and what it leaves unverified. Keep the drawing unchanged.

1. Compare the proposed model with the manufacturer's datasheet for the exact part and package. Check the terminal order against the physical pin numbers, including supply pins.
2. Ask the assistant to distinguish values taken from the model or datasheet from assumptions. For an exploratory run, ask for a range of plausible values and the reason for each estimate.
3. Once you have verified the mapping, ask the assistant to attach the model to Q1. For a reusable library component, you can ask it to save a bundled or Custom model as the default.
4. [Run the simulation](../Prepare-simulation/) and vary the uncertain values. If the conclusion changes, obtain better data before using it.

**AI can be wrong. Do not rely on AI for critical circuit design.**
{: .manual-ai-warning}

### Check XSPICE assumptions

In TinyCAD Desktop, open **File → Open Example → XSPICE and digital tutorial → logic-hazard**. Save a copy, open **Chat** and ask about the timing of the two paths.

> Explain why the output can pulse even though the settled logic result is zero. Identify the gate delays specified in the model. Predict what might change if I halve the inverter delay. Label any assumptions and leave the drawing unchanged.

[Run the original example](../XSPICE-Tutorial-03/) and measure the pulse. Change the inverter delay in the copy, run again and compare the waveforms. For a mixed-signal circuit, also check the [bridge thresholds and output levels](../XSPICE/#analogue-and-digital-nodes). Ask for estimated values only where data is missing, and keep unknown logic states visible.

**AI can be wrong. Do not rely on AI for critical circuit design.**
{: .manual-ai-warning}

Verify the model and timing against independent specifications and measurements. A simulation can reproduce the assumptions in a model even when those assumptions misrepresent the hardware.

### Add parts without redrawing the circuit

> Add a 100 nF decoupling capacitor between U1's supply and ground, close to U1. Identify its actual supply pins before wiring. Keep the rest of the circuit, references and values unchanged, then check the affected nets.

> Add a labelled 4-pin connector for +3V3, GND, SDA and SCL on the Sensors sheet. Connect SDA and SCL to the existing labelled nets. Use the existing pull-ups if present and tell me if additional pull-ups are needed before adding any.

### Reconstruct an attached diagram

> Recreate the circuit on page 3 of the attached PDF as editable TinyCAD components and wires on a new sheet. Preserve the shown values and labels. Ask about unreadable values or ambiguous wire crossings instead of guessing. Compare the reconstructed nets with the image and tidy the finished sheet.

### Explain, inspect or improve an existing drawing

> Explain the signal path from J1 to U2 and list the parts and physical pins connected to OUT. Do not change the drawing.

> Check the current drawing for unconnected required pins, conflicting outputs and inconsistent power labels. Report the sheet and reference for each issue, and propose changes before applying them.

> Tidy only the motor-driver block around U3 and J4. Keep its connections and values unchanged and leave the power-input block where it is.

### Research parts for a bill of materials

1. Open the schematic in TinyCAD Desktop and choose **Chat**. For live prices, use [Sign in with ChatGPT](../AI-Setup/#use-a-chatgpt-account) with web search available. With other connections, [attach a supplier quote](#attach-datasheets-and-circuit-images) or paste the listing details.
2. Specify the supplier, quantity and currency. Ask for a shortlist before changing any fields.

    > Look up R1 and R2 at [supplier name] for a batch of 25 boards. Check the resistance, tolerance, power rating and package. Show the manufacturer part number, supplier SKU, product link and GBP unit price at the required quantity. Flag minimum orders and uncertain matches. Leave the drawing unchanged for now.

3. Check the listings and prices. Tell the assistant which matches to use. For example, send this follow-up after approving R1.

    > Update only R1 with the approved Manufacturer Part Number, Vendor, SKU, Web Link and Price. Use a decimal unit price without a currency symbol. Put the quantity break in Purchasing Notes. Leave unverified fields blank.

4. Check the [purchasing attributes](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) and save the schematic. In a project, repeat for parts in linked drawings, then open the parent.
5. Choose **Tools → Bill of Materials**. Include **Quantity**, **SKU**, **Unit Cost** and **Total Cost**, then [generate and save the BOM](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Compare the quantities with your order and check for blank prices.

The BOM counts parts in the design. A price break for 25 boards changes the unit price you enter. It does not multiply the drawing's quantities by 25.

## Review an edit

[Inspect the connections](../Checking/), compare pin numbers with the original datasheet and rerun affected simulations. Use **Undo** for unwanted changes. Save the drawing or library when you are satisfied.
