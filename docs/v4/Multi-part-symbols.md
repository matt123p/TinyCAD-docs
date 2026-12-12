---
layout: default
---

# Create multi-part components

## Multi-part symbols (parts per package)

TinyCAD supports devices with multiple logical units in one package (for
example, quad gates).

Two multi-part styles are used:

1. **Homogeneous** multi-part symbols:
	 - parts share the same outline,
	 - usually differ by pin numbers only.
2. **Heterogeneous** multi-part symbols:
	 - parts can have different outlines,
	 - parts can also have different pin sets/functions.

Use homogeneous when parts are interchangeable; use heterogeneous when each part
has a distinct function.

### Multi-part workflow

1. Decide homogeneous vs heterogeneous first.
2. Set the number of parts per package.

For homogeneous parts:
- The first part defines the shape of the symbol and the layout of the pins

For heterogeneous parts:
- You can draw a different shape per part

## Check the package

For a quad gate, draw one gate and use the manufacturer's table to assign the input and output numbers for each of the four parts. Check [supply pins](../Symbol-pins/#power-and-hidden-pins) against the same package diagram.

Save the library. Place the units in a test drawing, [check the references](../Annotate-Symbols/) and inspect the pin numbers in the [netlist](../Netlist-Editor/). Verify that the [parts list](../Bill-Of-Materials/) counts the physical package correctly.
