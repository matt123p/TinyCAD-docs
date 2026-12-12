---
layout: default
---

# Run your first simulation

Use the prepared voltage divider in TinyCAD Web or Desktop. Two equal resistors split the 5 V supply equally. Expect **2.5 V** at OUT.

## Measure the midpoint

1. Choose **Open Example** in the browser title bar, or **File → Open Example** in Desktop.
2. Select **SPICE tutorial → divider → Open drawing**.
3. Inspect the circuit: a 5 V source supplies two 1 kΩ resistors in series. **OUT** is their midpoint, and the bottom wire is ground **0**.
4. Select the **divider Simulation sheet** in the sheet strip. Its clock-like icon distinguishes it from a schematic sheet. Open **Setup** and leave **Operating Point** selected.
5. Choose **Run**. When it finishes, open **History** and select the new completed acquisition.
6. Open **Data**. The midpoint is **2.5 V**. The source current is **−2.5 mA** because ngspice's voltage-source current reference points into its positive terminal; a supplying source has negative current in this circuit.
7. On the circuit sheet, set R2’s **Value** to **2k**, keeping R1 at **1k**. Return to the Simulation sheet. Run again and select the new acquisition. OUT should rise to about **3.33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Open the bundled divider, inspect its setup and run a fresh browser ngspice acquisition. The Data table confirms 2.5 V at OUT and −2.5 mA through the source." %}

The example includes a retained reference acquisition. Seeing a result immediately after opening it does not mean a new calculation has run. **History** separates that saved evidence from the acquisition you create with Run.

If the value is unchanged, check the selected run in **History** and the resistor value. See [simulation troubleshooting](../Simulation-Troubleshooting/) if the run failed.

Use **Save As** to [keep your results](../Simulation/#save-and-share-results). Continue with [the first SPICE lesson](../SPICE-Tutorial-01/) for the calculation or [prepare your own circuit](../Prepare-simulation/).
