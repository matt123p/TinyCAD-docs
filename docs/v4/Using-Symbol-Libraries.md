---
layout: default
---

# Choose a symbol library

## What is a symbol library?

In circuit design, a **symbol library** is a collection of schematic symbols stored in a single file. Each symbol represents an electronic component such as a resistor, capacitor, IC, connector, transistor, or any other part, as a standardised graphic with defined electrical connection points.

TinyCAD symbol libraries use the `.tclib` file format. A single library file can contain dozens or hundreds of related symbols, typically grouped by category or purpose. For example, you might have one library for passive components, another for logic ICs, and another for connectors.

## What are symbol libraries used for?

Symbol libraries serve several key purposes in schematic capture:

- **Reuse across designs.** Once a symbol is defined in a library, it can be placed in any schematic without recreating it. This saves time and ensures consistency across projects.
- **Standardised representation.** Libraries enforce a common visual style and pin configuration for each component. Every instance of a 555 timer or an op-amp looks the same and has the same pin definitions, reducing misinterpretation.
- **Electrical correctness.** Each symbol carries pin information — pin names, numbers, and electrical types (input, output, power, passive, etc.). This data drives downstream processes such as netlist generation, design rule checks, and export to PCB layout tools.
- **Organisation.** Grouping symbols into libraries by function, manufacturer, or project makes it easy to find the right part. TinyCAD lets you load only the libraries you need for a given design.
- **Sharing and collaboration.** Library files can be shared between team members or downloaded from the community, so everyone works with the same verified symbol definitions.

## Built-in and custom libraries

TinyCAD ships with [bundled libraries](../Bundled-Libraries/) for equipment layouts and modelled electronic circuits. Select **Standard** in the left-hand picker, then choose a collection from **Choose a standard library**. No separate library import is needed. For parts not included, you can:

- Create your own [custom symbol libraries](../Custom-symbol-libraries/)
- [Import symbols from KiCad](../Importing-Symbols-from-KiCAD/) libraries
- Download additional libraries from the TinyCAD.net website

## Choose a source

| If you have… | Where to look |
| --- | --- |
| A common part or device family | Choose **Standard** and [select a supplied collection](../Bundled-Libraries/). |
| A specific part number | Choose **Online** and search TinyCAD.net. Check the preview and package before placing it. |
| Your own .tclib file | [Add the library](../Custom-symbol-libraries/), then select **My Libraries**. |
| A KiCad library | [Import its symbols](../Importing-Symbols-from-KiCAD/). |

[Search, preview and place a component](../Symbols/) when you have chosen a source. Placing it leaves the library definition unchanged.

## Resizing the library panel

Drag the right edge of the library panel to make it wider or narrower. A wider
panel helps with long symbol names and descriptions. TinyCAD remembers the width
on this device when local storage is available.

## Sorting symbols

In **My Libraries**, use the sort button beside the library controls to cycle
through **library order**, **A to Z**, and **Z to A**. The button tooltip names the current mode.
Sorting applies to symbols within libraries and to search results, including
online results; it does not rearrange your library files or folders. TinyCAD
remembers the sort mode on this device when local storage is available.

The browser and Desktop picker provide **Standard**, **Online** and **My Libraries** tabs. The source and standard-library choice are remembered on this device.

To manage larger collections in Desktop, [group libraries into folders](../Library-Folders/). To change a definition for reuse, [edit the symbol](../Editing-a-Symbol/).
