---
layout: default
---
# Simular circuitos digitales
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Use XSPICE en TinyCAD Desktop para probar puertas lógicas, relojes y circuitos que combinan señales analógicas y digitales.

## Ejecutar un ejemplo digital
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Elija **Archivo → Abrir ejemplo → Tutorial de XSPICE y circuitos digitales**.
2. Abra **logic-hazard** y seleccione su hoja Simulation.
3. Elija **Ejecutar**. Compare el pulso de salida con el [ejemplo de temporización](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Comprobar las hipótesis de un modelo digital**

Pida al asistente que identifique los retardos de las puertas y los umbrales de los puentes de su modelo. Si faltan datos, solicite estimaciones claramente etiquetadas y vuelva a ejecutar el circuito con valores diferentes.

**La IA puede equivocarse. No confíe en la IA para el diseño de circuitos críticos.**
{: .manual-ai-warning}

[Conectar el asistente de IA](../AI-Setup/)
[Comprobar las hipótesis de XSPICE](../AI-Tasks/#check-xspice-assumptions)

</aside>

**¿Usa un navegador?** Puede ver los resultados guardados de XSPICE. Para ejecutar una nueva simulación de XSPICE, abra el dibujo en Desktop.

## Elegir el modelo lógico adecuado
{: #choose-the-right-logic-model}

| Enfoque | Cómo funciona | Dónde usarlo |
| --- | --- | --- |
| **Digital logic** y **Functional blocks** incluidos | Modelos SPICE analógicos conductuales portátiles con fuentes de alimentación y umbrales configurados | Estudios a nivel de sistema en el navegador y en Desktop |
| Símbolos/modelos del tutorial de XSPICE | Lógica basada en eventos, retardos, almacenamiento y puentes analógico/digitales explícitos | Simulación nativa de señales mixtas en Desktop |

Por lo tanto, dos puertas visualmente similares pueden tener contratos de modelado diferentes. No sustituya una por otra basándose únicamente en su aspecto. Ninguno de los enfoques hace que la imagen de una placa ESP32, Raspberry Pi o Arduino ejecute firmware. La integración de TinyCAD no es un entorno general de ejecución de HDL o software integrado.

## Nodos analógicos y digitales
{: #analogue-and-digital-nodes}

Los nodos analógicos transportan tensiones/corrientes de valor continuo. Los nodos de eventos digitales transportan estados. Un **puente ADC** aplica umbrales para convertir una entrada analógica en estados digitales; un **puente DAC** convierte un estado digital en un nivel de salida analógico. Estos puentes describen la conversión entre dominios del simulador, no necesariamente un dispositivo ADC/DAC físico completo.

Compruebe los umbrales, los niveles de alimentación y la carga de salida. Una tensión entre los umbrales lógicos válidos puede producir un estado desconocido. El almacenamiento puede permanecer en estado desconocido hasta que las condiciones de reloj/restablecimiento lo definan. Un estado desconocido es información de diagnóstico útil; sustituirlo por un 0 supuesto puede ocultar un problema real de temporización o inicialización.

El retardo de propagación hace que el tiempo importe. Las puertas con distintos retardos de trayectoria pueden producir un hazard aunque la tabla de verdad estática parezca correcta. Elija un paso máximo transitorio que permita resolver la respuesta analógica y la temporización que desea medir. No deduzca el retardo de un evento basándose únicamente en una visualización poco detallada.

## Explorar el curso de circuitos digitales
{: #explore-the-digital-course}

El [tutorial de XSPICE de seis capítulos](../XSPICE-Tutorial/) abarca los puentes y la primera ejecución, las puertas y las tablas de verdad, los hazards, los flip-flops, los contadores y el filtrado de señales mixtas. Incluye diagramas de circuitos, gráficas del solucionador y archivos complementarios descargables.

Use **Ver → Ver explicación** para consultar las notas de la lección. Cada ejemplo incluye los modelos de código y una ejecución guardada. Guarde una copia antes de cambiar los umbrales, los retardos o la temporización del restablecimiento o del reloj.

## Referencia del proyecto original
{: #upstream-reference}

XSPICE amplía ngspice con modelos de código y un sistema de simulación basado en eventos coordinado con el solucionador analógico. Es útil para puertas, relojes, almacenamiento y sistemas mixtos analógico/digitales. Consulte la [descripción general oficial de XSPICE](https://ngspice.sourceforge.io/xspice.html) para conocer la arquitectura del proyecto original.

Use la [documentación y el manual oficiales de ngspice](https://ngspice.sourceforge.io/docs.html) para consultar la sintaxis de los modelos de código y los puertos admitidos. El [HOWTO de XSPICE](https://ngspice.sourceforge.io/xspicehowto.html) trata sobre el desarrollo de modelos de código, y el [uso de XSPICE](https://ngspice.sourceforge.io/xspiceusage.html) ofrece más ejemplos e información de contexto. Estos recursos describen ngspice en su conjunto. TinyCAD utiliza sus módulos nativos incluidos; no carga modelos de código compilados arbitrarios proporcionados por el usuario mediante un archivo adjunto al dibujo.
