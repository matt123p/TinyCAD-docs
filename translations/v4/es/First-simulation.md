---
layout: default
---
# Ejecuta tu primera simulación
{: #run-your-first-simulation}

Usa el divisor de tensión preparado en TinyCAD Web o Desktop. Dos resistencias iguales dividen por igual la alimentación de 5 V. Se esperan **2.5 V** en OUT.

## Mide el punto medio
{: #measure-the-midpoint}

1. Elige **Abrir ejemplo (Open Example)** en la barra de título del navegador, o **Archivo → Abrir ejemplo (File → Open Example)** en Desktop.
2. Selecciona **Tutorial de SPICE → divisor → Abrir dibujo (SPICE tutorial → divider → Open drawing)**.
3. Inspecciona el circuito: una fuente de 5 V alimenta dos resistencias de 1 kΩ en serie. **OUT** es el punto medio entre ellas, y el cable inferior es tierra **0**.
4. Selecciona la **hoja de simulación divider** en la tira de hojas. Su icono con forma de reloj la distingue de una hoja esquemática. Abre **Configuración (Setup)** y deja seleccionada **Punto de funcionamiento (Operating Point)**.
5. Elige **Ejecutar (Run)**. Cuando termine, abre **Historial (History)** y selecciona la nueva adquisición completada.
6. Abre **Datos (Data)**. El punto medio está a **2.5 V**. La corriente de la fuente es **−2.5 mA** porque la referencia de corriente de la fuente de tensión de ngspice apunta hacia su terminal positivo; en este circuito, una fuente que suministra corriente tiene corriente negativa.
7. En la hoja del circuito, establece **Valor (Value)** de R2 en **2k**, dejando R1 en **1k**. Vuelve a la hoja de simulación. Ejecuta de nuevo y selecciona la nueva adquisición. OUT debería subir a unos **3.33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Abre el divisor incluido, inspecciona su configuración y ejecuta una nueva adquisición de ngspice en el navegador. La tabla Datos confirma 2.5 V en OUT y −2.5 mA a través de la fuente." %}

El ejemplo incluye una adquisición de referencia guardada. Ver un resultado inmediatamente después de abrirlo no significa que se haya ejecutado un cálculo nuevo. **Historial (History)** distingue esa evidencia guardada de la adquisición que creas con Ejecutar.

Si el valor no cambia, comprueba la ejecución seleccionada en **Historial (History)** y el valor de la resistencia. Consulta [solución de problemas de simulación](../Simulation-Troubleshooting/) si la ejecución falló.

Usa **Guardar como (Save As)** para [conservar tus resultados](../Simulation/#save-and-share-results). Continúa con [la primera lección de SPICE](../SPICE-Tutorial-01/) para el cálculo o [preparar tu propio circuito](../Prepare-simulation/).
