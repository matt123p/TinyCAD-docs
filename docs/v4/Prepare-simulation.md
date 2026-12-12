---
layout: default
---

# Simulate an existing circuit

Save a copy of the drawing. Identify what you want to measure, such as the voltage at a divider midpoint. [Check connectivity](../Checking/) and name the node with a [label](../Labels/).

## Check each part

Select each component and inspect its **SPICE** properties. A schematic symbol may have artwork and pins but no model. [Attach a model](../Bundled-SPICE-Models/) and compare the model terminals with physical pin numbers. Check [custom templates](../SPICE-output/) if necessary.

<aside class="manual-ai-callout" markdown="1">

**AI assistant · TinyCAD Desktop**

**Fill gaps in a simulation setup**

Ask the assistant to find a model for each unmodelled part. Have it list any assumed values separately from datasheet values so you can test how they affect the result.

**AI can be wrong. Do not rely on AI for critical circuit design.**
{: .manual-ai-warning}

[Connect the AI assistant](../AI-Setup/)
[Find and check a SPICE model](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Set up an experiment

1. [Connect ground to node 0](../Simulation/#ground-connections-and-models). Check supply pins and the return path.
2. Check that a source drives the circuit. If needed, use **Simulation → SPICE → Insert Source**. [Add a probe](../Simulation-Sources-and-Instruments/#probes-and-ground) at the point you want to measure.
3. Choose **Simulation → Simulate** to add a Simulation sheet or open an existing setup. For a steady DC voltage choose **Operating Point**. For changing signals [choose an analysis](../Simulation-Analyses/) that answers your question.
4. Select the signals, choose **Run** and open the latest completed acquisition in **History**. Compare **Data** or [charts](../Simulation-Charts-and-Measurements/) with your prediction.

If the run fails, start with **Diagnostics** and [check the reported problem](../Simulation-Troubleshooting/). After an edit, rerun before comparing results. [Save the experiment](../Simulation/#save-and-share-results) as a .dzn drawing.
