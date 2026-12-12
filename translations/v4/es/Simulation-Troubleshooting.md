---
layout: default
---
# Solución de problemas de simulaciones
{: #troubleshoot-simulations}

Lee el estado de adquisición y la salida de diagnóstico antes de cambiar la configuración. Distingue entre **una ejecución fallida**, **una ejecución válida con un comportamiento inesperado** y **una medición no disponible a partir del resultado seleccionado**. Cada caso requiere comprobaciones distintas.

## La simulación no se inicia
{: #the-simulation-will-not-start}

| Síntoma | Comprobación |
| --- | --- |
| Falta la tierra / circuito flotante | Conecta un símbolo de alimentación o una etiqueta con el valor **0**. Una etiqueta GND independiente no es automáticamente el nodo 0. Comprueba los retornos de las fuentes y los subcircuitos aislados. |
| Falta un modelo de componente | Selecciona el símbolo y comprueba **SPICE**. Usa una pieza de biblioteca con modelo o [adjunta una definición incluida o personalizada](../Bundled-SPICE-Models/). |
| Ningún modelo coincide con la búsqueda | Borra la búsqueda o prueba con un alias de pieza o una familia de dispositivos. Un símbolo de elementos esenciales de SPICE solo muestra sus modelos verificados. |
| Faltan atributos o la asignación de pines no es válida | Inspecciona las propiedades SPICE del componente y el orden real de los terminales del modelo. Las sustituciones de instancia pueden cambiar los valores predeterminados. |
| No se encuentra el modelo o el archivo incluido | Adjunta el texto del modelo y sus dependencias a la hoja Simulation usando nombres de archivo lógicos coincidentes. No se obtiene automáticamente un archivo de una ruta local absoluta ni de una URL web. |
| Directivas de análisis en un componente | Elimina `.op`, `.tran`, `.ac`, `.end` heredados y el texto de control de ejecución de los atributos del componente. La hoja Simulation integrada es la que controla la configuración del análisis. |
| El modelo XSPICE no está disponible en el navegador | Abre el dibujo en Desktop para realizar una nueva ejecución nativa. Aún es posible inspeccionar los resultados guardados en el navegador. |
| Fuente o intervalo no válidos | Comprueba los campos de forma de onda, que los tiempos PWL sean crecientes, los valores de inicio y fin, la dirección del barrido y que las cantidades de frecuencia y tiempo sean positivas. |

## El resultado es incorrecto o el solucionador no converge
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Inspecciona primero el circuito.** Una línea que sobrepasa el extremo de un cable o un zócalo sin usar puede crear una conexión accidental. Comprueba las uniones en T, los extremos reales de los pines, las etiquetas de red y las fuentes de alimentación ocultas. Una sonda de corriente o un medidor colocado en paralelo con una fuente puede cortocircuitarla. Usa la lista de conexiones generada para determinar qué recibió el simulador.

Comprueba la orientación y el orden del modelo: polaridad del diodo, colector/base/emisor del BJT, pines de alimentación del amplificador operacional y orden de los pines del subcircuito. Usa referencias únicas y descriptivas, y confirma que la referencia de fuente en una configuración de barrido/ruido/transferencia apunta a la fuente deseada.

Verifica la polarización de CC con el punto de operación antes de investigar el análisis de CA. Los bucles de fuentes ideales, los nodos flotantes, las transiciones ideales abruptas y los parámetros de modelo poco razonables pueden hacer que un circuito sea difícil o imposible de resolver. Añade resistencia justificada físicamente o tiempos de transición finitos cuando describan el experimento real. Reduce un circuito complejo a la sección más pequeña que falla antes de modificar las opciones numéricas.

Comprueba los sufijos numéricos: **1M en texto SPICE significa 1 miliunidad, no una megaunidad**; usa `1Meg` para mega. Revisa por separado la temperatura, el valor de CC de la fuente y la configuración transitoria/de CA. La amplitud transitoria de una fuente no se convierte automáticamente en su amplitud de CA de pequeña señal.

## La forma de onda parece incompleta
{: #the-waveform-looks-incomplete}

- Aumenta la duración del análisis transitorio si el arranque aún no se ha estabilizado o si el ciclo requerido queda fuera de la ejecución.
- Reduce el paso máximo para resolver flancos rápidos o pulsos estrechos. El zoom de visualización no puede recrear muestras ausentes.
- Comprueba la configuración seleccionada, la adquisición, la gráfica de resultados, la visibilidad de la leyenda, las unidades y el intervalo del eje.
- Para CA, usa suficientes puntos cerca de una resonancia estrecha y la relación correcta entre entrada y salida.
- Si la ejecución se detuvo o falló, inspecciona la disponibilidad real de los datos; una traza parcial no es un experimento completado.

## Las gráficas o lecturas de las sondas están desactualizadas
{: #charts-or-probe-readings-are-stale}

Editar el cableado, los valores, el texto del modelo o la configuración requiere otra **ejecución (Run)**. Las adquisiciones guardadas describen sus entradas originales. La selección del historial no revierte los cambios del dibujo. Un tutorial incluido puede abrirse con un resultado de referencia conservado antes de que ejecutes nada por tu cuenta.

Usa **Simulation → Show charts (Mostrar gráficas)** o, en Desktop, **View → Show Charts (Ver gráficas)** si el panel está oculto. Si eliminas una gráfica de sonda automática, seguirá eliminada hasta que la vuelvas a añadir explícitamente. Al cerrar una ventana emergente de una gráfica, esta vuelve al panel.

## Una medición no está disponible
{: #a-measurement-is-unavailable}

Comprueba su asociación de señal, unidad, ventana, umbral y niveles inicial y final explícitos. Las mediciones de tiempo requieren cruces/ciclos completos. Una medición de establecimiento debe terminar dentro de la banda final declarada. El corte requiere el cruce solicitado y una referencia de ganancia; el ancho de banda requiere dos cruces. Una resonancia en el límite del barrido no está resuelta. No se infieren los vectores de corriente/potencia de dispositivos no compatibles.

Un requisito no disponible no equivale a aprobar. Exporta las condiciones y el estado de fallo con los informes del estudio, y mantén visibles los casos de tolerancia que no convergen. Si un estudio no tiene requisitos evaluables, no tiene estimación de rendimiento.

## Guardar y reproducir una investigación
{: #saving-and-reproducing-an-investigation}

Mantén juntos el dibujo, los modelos adjuntos, la configuración del análisis, la configuración de las fuentes, la temperatura y la adquisición pertinente. Si guardaste sin resultados numéricos o los eliminaste para reducir el tamaño del archivo, vuelve a ejecutar la simulación para recuperar las gráficas. Las instantáneas conservadas de valores escalares o informes no recrean los arreglos de datos de forma de onda que faltan.

Un informe reproducible indica las hipótesis del modelo, el motor, la ventana de medición y las condiciones. Compara con los [valores esperados del tutorial](../Simulation-Tutorials/) y el [manual oficial de ngspice](https://ngspice.sourceforge.io/docs.html) para aislar un problema del lenguaje del simulador.
