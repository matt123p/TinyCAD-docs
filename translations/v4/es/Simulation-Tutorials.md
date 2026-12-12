---
layout: default
title: Simulation tutorial downloads and resources
---
# Descargas y recursos del tutorial
{: #tutorial-downloads-and-resources}

Use esta página para encontrar una grabación o un dibujo específico y su texto SPICE. Para seguir las lecciones en orden, [elija un curso](../Tutorial-Start-Here/) y siga la lista de capítulos de [SPICE](../SPICE-Tutorial/) o [XSPICE](../XSPICE-Tutorial/).

Todos estos ejemplos están incluidos. Use **Abrir ejemplo (Open Example)** en el navegador o **Archivo → Abrir ejemplo (File → Open Example)** en la aplicación de escritorio, elija el curso y el dibujo y, a continuación, seleccione **Abrir dibujo (Open Drawing)**. Use **Guardar como (Save As)** para conservar los cambios.

- [Recorridos en vídeo](#video-walkthroughs)
- [Dibujos analógicos y listas de conexiones](#analogue-drawing-downloads)
- [Dibujos digitales y listas de conexiones](#xspice-drawing-downloads)

## Recorridos en vídeo
{: #video-walkthroughs}

Cinco vídeos breves muestran los pasos en los que resulta más útil ver los controles.
Los vídeos usan TinyCAD en el navegador con ngspice incluido. Reprodúzcalos en el
reproductor integrado en la lección o use estos enlaces en un visor de Markdown:

| Lección | Demostración |
| --- | --- |
| 1 | [Abrir, ejecutar y modificar un divisor](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Configuración de la fuente y vista previa de la forma de onda](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [Carga RC, paso temporal y constante de tiempo](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [Magnitud de CA, dB, fase y frecuencia de corte](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Medir el rizado estabilizado del rectificador](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

Los vídeos complementan las instrucciones escritas y las figuras. Consulte el texto
del capítulo para ver las ecuaciones, las suposiciones y los valores esperados. Los menús de la aplicación de escritorio difieren de los del navegador; allí use Archivo → Abrir ejemplo.

## Ejemplos digitales
{: #digital-examples}
{: #xspice-and-digital-simulation}

Los ejemplos XSPICE requieren el motor nativo de TinyCAD Desktop. Los ejemplos SPICE
ordinarios usan modelos analógicos, pero la cualificación numérica de este paquete
se realizó con ngspice 47 nativo incluido. Que una ejecución nativa termine correctamente no
significa que se hayan probado todas las combinaciones de navegador y versión.

Las figuras de los circuitos se generan a partir de dibujos de TinyCAD reabiertos. Las figuras
de resultados son gráficas de datos reales del solucionador, no formas de onda esperadas
trazadas a mano. Los pies de figura identifican por separado las capturas de pantalla de la aplicación. Las
pequeñas diferencias numéricas respecto a los valores impresos son normales cuando cambian el modelo, la temperatura, el paso temporal o la versión del motor.

## Referencia del manual
{: #manual-reference}

Para consultar los controles actuales, los modelos, la configuración del análisis, los gráficos y la resolución de problemas, vea [Simulación](/v4/Simulation/) y [Ejemplos incluidos](/v4/Bundled-Examples/). En la aplicación de escritorio, acceda mediante **Archivo → Abrir ejemplo (File → Open Example)** y **Ver → Ver explicación (View → View Explanation)**.

## Descargas de dibujos analógicos
{: #analogue-drawing-downloads}

Use el navegador de ejemplos incluido o descargue aquí un dibujo y ábralo en TinyCAD. Las listas de conexiones se proporcionan por separado como texto.

| Ejemplo | Dibujo | Lista de conexiones |
| --- | --- | --- |
| amp-ac | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/divider.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Descargas de dibujos XSPICE
{: #xspice-drawing-downloads}

Use el navegador de ejemplos incluido o descargue aquí un dibujo y ábralo en TinyCAD. Las listas de conexiones se proporcionan por separado como texto.

| Ejemplo | Dibujo | Lista de conexiones |
| --- | --- | --- |
| logic-buffer | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [Dibujo de TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [Texto SPICE](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
