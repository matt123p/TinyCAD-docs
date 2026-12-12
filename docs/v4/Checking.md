---
layout: default
---

# Checking your circuit

Start with a connection you can predict from the circuit. For example, in the [divider example](../Bundled-Examples/), the midpoint **OUT** should join R1 pin 2 to R2 pin 1.

1. [Number the components](../Annotate-Symbols/) so you can distinguish similar parts in reports.
2. [Inspect the net](../Netlist-Editor/). Search for **OUT**, hover over the row and compare the highlighted wires and pin list with the drawing. Repeat for supplies and signals that cross sheets.
3. In TinyCAD Desktop, [run Design Rules Check](../Design-Rules-Check/). Select a result to find the affected pin or linked drawing.
4. [Correct missing or unexpected connections](../Connection-problems/) and repeat the checks.

A check can find conflicting pin types. It cannot tell whether you meant two signals with the same label to be connected. Verify the intended circuit before [generating output](../Advanced/) or [running a simulation](../Prepare-simulation/).
