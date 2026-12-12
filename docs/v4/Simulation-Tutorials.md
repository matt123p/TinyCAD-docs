---
layout: default
title: "Simulation tutorial downloads and resources"
---

# Tutorial downloads and resources

Use this page to find a recording or a specific drawing and its SPICE text. For lessons in order, [choose a course](../Tutorial-Start-Here/) and follow the [SPICE](../SPICE-Tutorial/) or [XSPICE](../XSPICE-Tutorial/) chapter list.

All these examples are bundled. Use **Open Example** in the browser or **File → Open Example** in Desktop, choose the course and drawing, then select **Open Drawing**. Use **Save As** to keep your changes.

- [Video walkthroughs](#video-walkthroughs)
- [Analogue drawings and netlists](#analogue-drawing-downloads)
- [Digital drawings and netlists](#xspice-drawing-downloads)

## Video walkthroughs

Five short videos demonstrate the steps where seeing the controls helps most.
The videos use TinyCAD in the browser with bundled ngspice. Play them in the
lesson's embedded player, or use these links in a Markdown viewer:

| Lesson | Demonstration |
| --- | --- |
| 1 | [Open, run and change a divider](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Source settings and waveform preview](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [RC charging, timestep and time constant](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [AC magnitude, dB, phase and cutoff](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Measure settled rectifier ripple](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

The videos supplement the written instructions and figures. Use the chapter
text for equations, assumptions and expected values. Desktop menus differ from the browser; use File → Open Example there.

## Digital examples
{: #xspice-and-digital-simulation}

XSPICE examples require TinyCAD Desktop's native engine. The ordinary SPICE
examples use analogue models, but numerical qualification of this bundle was
performed with bundled native ngspice 47. A successful native run is not a
claim that every browser/version combination has been tested.

Circuit figures are rendered from reopened TinyCAD drawings. Result figures
are plots of actual solver data, not hand-drawn expected waveforms. Captions
identify application screenshots separately. Small numerical differences from
the printed values are normal when model, temperature, timestep or engine
version changes.

## Manual reference

For current controls, models, analysis settings, charts and troubleshooting, see [Simulation](/v4/Simulation/) and [Bundled examples](/v4/Bundled-Examples/). Desktop access is **File → Open Example** and **View → View Explanation**.

## Analogue drawing downloads

Use the bundled example browser, or download a drawing here and open it in TinyCAD. Netlists are provided separately as text.

| Example | Drawing | Netlist |
| --- | --- | --- |
| amp-ac | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/divider.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [TinyCAD drawing](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [SPICE text](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## XSPICE drawing downloads

Use the bundled example browser, or download a drawing here and open it in TinyCAD. Netlists are provided separately as text.

| Example | Drawing | Netlist |
| --- | --- | --- |
| logic-buffer | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [TinyCAD drawing](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [SPICE text](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
