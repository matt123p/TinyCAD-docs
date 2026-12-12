---
layout: default
---
# Usar la cuadrícula y el ajuste
{: #use-the-grid-and-snapping}

Ajustar a la cuadrícula (Snap to Grid) hace que la posición del ratón se ajuste al punto de cuadrícula más cercano mientras dibuja o coloca elementos. Esto mantiene alineados los símbolos y los cables, y ayuda a garantizar que las conexiones lleguen exactamente a puntos de conexión válidos.

## Por qué es importante
{: #why-it-matters}

- Mantiene conectados los extremos de los cables y los pines de los símbolos: si no utiliza Ajustar a la cuadrícula, corre el riesgo de que los cables no se conecten a los pines.
- Evita desalineaciones visuales que pueden parecer correctas, pero que las herramientas de TinyCAD interpretan como conexiones eléctricas inexistentes.

Para el trabajo habitual con esquemas, Ajustar a la cuadrícula debería permanecer activado.

## Mostrar la cuadrícula y activar el ajuste
{: #showing-the-grid-and-enabling-snapping}

Abra el menú de la barra de herramientas **Settings** (Configuración) y, a continuación, seleccione **Settings** (Configuración) para cambiar estas opciones independientes:

- **Show the grid** (Mostrar la cuadrícula) controla los puntos visibles de la cuadrícula. Desactivarla no desactiva el ajuste.
- **Snap to grid** (Ajustar a la cuadrícula) controla la alineación al colocar y mover objetos. Desactivarla no oculta la cuadrícula.

Es posible que los puntos de la cuadrícula no se muestren cuando el nivel de zoom sea demasiado bajo para verlos con claridad.

![Cuadro de diálogo Settings con casillas independientes para Show the grid y Snap to grid.](../Images/grid-settings.png)

Con objetos seleccionados, las teclas de flecha los mueven en incrementos del espaciado de la cuadrícula cuando el ajuste está activado. Si el ajuste está desactivado, se mueven en pequeños incrementos sin volver a alinearse con la cuadrícula. Mantenga pulsada la tecla **Ctrl** para moverlos en pequeños incrementos, independientemente de la configuración del ajuste. Si no hay nada seleccionado, las teclas de flecha desplazan la vista.

## Espaciado de la cuadrícula
{: #grid-spacing}

TinyCAD admite 3 modos de espaciado de la cuadrícula:

- **Normal grid spacing** (Espaciado normal de la cuadrícula): el más adecuado para la mayoría de las tareas de edición de esquemas.
- **Fine grid spacing** (Espaciado fino de la cuadrícula): mayor densidad de puntos (el doble de puntos), útil para anotaciones y para dibujar símbolos.
- **User grid spacing** (Espaciado personalizado de la cuadrícula): valor de espaciado personalizado introducido en el cuadro de diálogo de configuración, en mm o pulgadas según las unidades actuales.

Se recomienda utilizar **Fine grid** (Cuadrícula fina) en todos los dibujos.

Pruebe a [conectar dos pines](../Wires/). Si un cable solo parece conectado, [inspeccione sus extremos](../Connection-problems/).
