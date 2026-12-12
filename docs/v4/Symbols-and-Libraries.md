---
layout: default
---

# Creating and managing symbols

To change the value of just one resistor, [edit the placed component](../Component-properties/). To reuse different artwork, pins or default attributes in later drawings, edit a library.

## Where can I get a symbol?

- [Choose a library](../Using-Symbol-Libraries/) or [browse the supplied collections](../Bundled-Libraries/). If you find the part, [place it in your drawing](../Symbols/).
- Already have a file? [Open a TinyCAD library](../Custom-symbol-libraries/) or [import a KiCad symbol](../Importing-Symbols-from-KiCAD/). Choose a library as the import destination for reuse.
- Working from a datasheet? [Create a symbol](../Editing-a-Symbol/), [define its pins](../Symbol-pins/) and, if several gates share a package, [define the parts](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Generate a component symbol**

Attach the datasheet and name the exact package. Ask the assistant to draw the symbol and label its pins, then check the pinout before wiring it.

[Connect the AI assistant](../AI-Setup/)
[Create a symbol from a datasheet](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Keep your library available

[Create a custom library](../Custom-symbol-libraries/) and save your work. Place a test copy in a drawing and compare its pin numbers with the manufacturer's package diagram. For simulation, [check the model mapping](../Bundled-SPICE-Models/).

In Desktop, [organise your library list into folders](../Library-Folders/). To distribute the actual library with a design, [add its file to the project](../Projects/#project-libraries) and [share the folder](../Share-projects/).
