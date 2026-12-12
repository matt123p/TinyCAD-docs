---
layout: default
---
# Simular un circuito existente
{: #simulate-an-existing-circuit}

Guarde una copia del dibujo. Identifique qué desea medir, como la tensión en el punto medio de un divisor. [Compruebe la conectividad](../Checking/) y asigne un nombre al nodo con una [etiqueta](../Labels/).

## Compruebe cada componente
{: #check-each-part}

Seleccione cada componente y examine sus propiedades de **SPICE**. Un símbolo esquemático puede tener ilustración y pines, pero carecer de modelo. [Asocie un modelo](../Bundled-SPICE-Models/) y compare los terminales del modelo con los números de los pines físicos. Si es necesario, compruebe las [plantillas personalizadas](../SPICE-output/).

En el ejemplo del divisor, seleccione R1 y abra **SPICE → Ver definición de SPICE (View SPICE definition)**. La plantilla de resistencia ideal utiliza los pines 1 y 2. La ruta de retorno se conecta al nodo 0.

![Divisor de tensión con la tierra 0 y R1 seleccionada, que muestra los pines 1 y 2 en la plantilla de resistencia ideal](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Completar una configuración de simulación**

Pida al asistente que busque un modelo para cada componente sin modelar. Pídale que enumere por separado los valores supuestos y los valores de las hojas de datos, para que pueda probar cómo afectan al resultado.

**La IA puede equivocarse. No confíe en la IA para el diseño de circuitos críticos.**
{: .manual-ai-warning}

[Conectar el asistente de IA](../AI-Setup/)
[Buscar y comprobar un modelo de SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Configurar un experimento
{: #set-up-an-experiment}

1. [Conecte la tierra al nodo 0](../Simulation/#ground-connections-and-models). Compruebe los pines de alimentación y la ruta de retorno.
2. Compruebe que una fuente excite el circuito. Si es necesario, use **Simulación → SPICE → Insertar fuente (Insert Source)**. [Añada una sonda](../Simulation-Sources-and-Instruments/#probes-and-ground) en el punto que desea medir.
3. Elija **Simulación → Simular (Simulate)** para añadir una hoja de simulación o abrir una configuración existente. Para una tensión de CC estable, elija **Punto de operación (Operating Point)**. Para señales variables, [elija un análisis](../Simulation-Analyses/) que responda a su pregunta.
4. Seleccione las señales, elija **Ejecutar (Run)** y abra la adquisición completada más reciente en **Historial (History)**. Compare **Datos (Data)** o [gráficos](../Simulation-Charts-and-Measurements/) con su predicción.

![Configuración en la hoja de simulación del divisor con Measure DC — Operating Point seleccionado](/v4/Images/tasks/op-setup.png)

Si la ejecución falla, empiece por **Diagnósticos (Diagnostics)** y [compruebe el problema indicado](../Simulation-Troubleshooting/). Después de editar, vuelva a ejecutar antes de comparar los resultados. [Guarde el experimento](../Simulation/#save-and-share-results) como un dibujo .dzn.
