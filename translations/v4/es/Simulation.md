---
layout: default
---
# Simulación de un circuito
{: #simulating-a-circuit}

TinyCAD puede ejecutar simulaciones de circuitos electrónicos, trazar los resultados y medir el comportamiento del circuito sin salir del dibujo. El motor integrado es **ngspice**. Tanto el navegador como la aplicación de escritorio incluyen un motor; no necesita instalar ngspice por separado para el flujo de trabajo integrado.

## Elija un punto de partida
{: #choose-a-starting-point}

- **Pruebe un ejemplo funcional.** [Ejecute el divisor](../First-simulation/) y compruebe que hay 2,5 V en su punto medio.
- **Pruebe su propio diseño.** [Prepare un esquema existente](../Prepare-simulation/) o [cree una simulación nueva](#build-a-new-simulation).
- **Aprenda paso a paso.** Siga el [curso de SPICE analógico](../SPICE-Tutorial/) o el [curso de XSPICE digital](../XSPICE-Tutorial/).

Para un experimento existente, [elija un análisis](../Simulation-Analyses/), [compare mediciones](../Simulation-Charts-and-Measurements/) o [guarde y comparta los resultados](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Busque modelos SPICE para su circuito**

Pida al asistente que busque en el catálogo incluido, compruebe las asignaciones de pines y señale los modelos que faltan. Si sugiere un sustituto, pregúntele qué comportamientos aproxima y qué aspectos siguen siendo desconocidos.

**La IA puede equivocarse. No confíe en la IA para diseños de circuitos críticos.**
{: .manual-ai-warning}

[Conecte el asistente de IA](../AI-Setup/)
[Busque y compruebe un modelo SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Qué calcula un simulador de circuitos
{: #what-a-circuit-simulator-calculates}

SPICE significa *Simulation Program with Integrated Circuit Emphasis* (programa de simulación con énfasis en circuitos integrados). Un simulador resuelve un modelo matemático de un circuito conectado: las resistencias relacionan tensión y corriente, los condensadores e inductores almacenan energía, y los modelos de semiconductores describen comportamientos no lineales. Puede determinar la polarización en CC, calcular formas de onda en el tiempo e investigar la respuesta en frecuencia de pequeña señal.

Un esquema proporciona la **conectividad**; un modelo SPICE proporciona el **comportamiento**; un análisis especifica **qué se debe calcular**. Los tres deben ser correctos. Una representación realista de un amplificador o procesador no implica que contenga un modelo de simulación. A la inversa, un triángulo o rectángulo sencillo puede contener un modelo de comportamiento útil.

La simulación es útil para comprobar una idea, comparar valores de componentes y comprender una respuesta inesperada. El resultado depende del modelo y de las condiciones que se proporcionen. Los cables ideales no tienen resistencia ni inductancia parásitas; un modelo genérico de transistor no es una especificación completa de todos los transistores. Los efectos de carga, la impedancia de alimentación, las tolerancias y la temperatura solo aparecen en la medida en que los representen los modelos elegidos.

## Motores del navegador y de la aplicación de escritorio
{: #browser-and-desktop-engines}

| Capacidad | Navegador | Aplicación de escritorio |
| --- | --- | --- |
| SPICE analógico, gráficos, mediciones y exploración | ngspice WebAssembly incluido, ejecutado en un proceso de trabajo | ngspice nativo incluido, mediante un proceso auxiliar |
| Bibliotecas portátiles de lógica digital modelada / bloques funcionales / sensores e interfaces | Sí | Sí |
| Modelos de código XSPICE controlados por eventos | No compatible¹ | Sí, bibliotecas nativas de modelos de código incluidas |
| Ventanas emergentes de gráficos | Sí | Sí |
| Ventanas emergentes de instrumentos virtuales | No | Sí |

¹ Las compilaciones para navegador pueden abrir un dibujo que contenga resultados XSPICE guardados para visualizarlos. La ejecución de XSPICE requiere la aplicación de escritorio.

Los cálculos se ejecutan localmente en el navegador o en el motor de la aplicación de escritorio. La búsqueda en línea de bibliotecas es una función independiente. El motor incluido actualmente se basa en ngspice 47; el historial de ejecuciones identifica el motor y la compilación utilizados para una adquisición. Consulte el manual correspondiente del proyecto original al comprobar la sintaxis de modelos o las diferencias entre motores.

## Ejecute su primera simulación
{: #run-your-first-simulation}

[Abra el divisor y mida OUT](../First-simulation/) para ver un ejemplo práctico con vídeo.

## Cree una simulación nueva
{: #build-a-new-simulation}

1. Coloque componentes modelados desde **Estándar → Elementos esenciales de SPICE (Standard → SPICE essentials)** o use el submenú **Simulación → Componentes SPICE (Simulation → SPICE components)** de la barra de herramientas. **Más… (More…)** abre la colección completa de elementos esenciales de SPICE. Sus símbolos ya tienen un [modelo incluido y una asignación de pines](../Bundled-SPICE-Models/).
2. Conecte los pines con cables y asigne etiquetas legibles a los nodos importantes. Incluya una conexión real a tierra **0**: **Simulación → SPICE → Insertar tierra (Simulation → SPICE → Insert Ground)** proporciona el símbolo de alimentación correcto.
3. Añada una señal de excitación con **Simulación → SPICE → Insertar fuente (Simulation → SPICE → Insert Source)**. Configure su tipo de tensión/corriente y su forma de onda. Añada [sondas](../Simulation-Sources-and-Instruments/#probes-and-ground) si quiere gráficos prácticos.
4. Elija **Simulación → Simular (Simulation → Simulate)** para añadir una **hoja de simulación**.
5. Seleccione un análisis y sus ajustes en **Configuración (Setup)**. Defina parámetros o adjunte texto de modelo personalizado si el circuito lo necesita.
6. Elija señales, ejecute la simulación e inspeccione el panel **Gráficos de simulación (Simulation charts)** y las vistas **Datos (Data)**, **Historial (History)** y **Diagnósticos (Diagnostics)** de la hoja. Corrija los errores de cableado o de modelo indicados antes de confiar en los valores.

En una hoja de simulación, **Ejecutar (Run)** y **Detener (Stop)** aparecen en la barra de herramientas principal. La hoja se inicia con **Configuración (Setup)**. **Historial (History)** y **Diagnósticos (Diagnostics)** aparecen cuando hay una ejecución; **Mediciones (Measurements)** y **Datos (Data)** aparecen cuando hay datos numéricos disponibles. Las herramientas de Explorador de circuitos están debajo de los ajustes de análisis en Configuración; añada solo las que necesite mediante **Añadir herramientas (Add tools)**.

Todas las hojas de esquema de un dibujo forman **un solo circuito**. Cada hoja de simulación tiene una configuración independiente: análisis, parámetros, modelos adjuntos, selecciones de señales, instrucciones e historial de ejecuciones. Añadir una segunda hoja de simulación no crea un segundo circuito de esquema aislado. Permite investigar el mismo circuito de otra manera, por ejemplo, con un análisis de CA junto a un análisis transitorio.

Use un nombre de configuración distinto para cada investigación. Al duplicar una configuración se copian sus definiciones, pero no sus adquisiciones. Solo se ejecuta una adquisición a la vez; los barridos y estudios ejecutan sus casos secuencialmente.

## Tierra, conexiones y modelos
{: #ground-connections-and-models}

La referencia de tensión de SPICE es el nodo **0**. Un símbolo de alimentación o una etiqueta de red con ese valor exacto establece la referencia. La palabra **GND** por sí sola es un nombre de red ordinario, a menos que también la conecte al nodo 0. Los circuitos flotantes, los pines de alimentación de modelos sin alimentar y los retornos de fuentes sin conectar son problemas comunes en la primera ejecución.

Los cables deben llegar a los pines por sus puntos de conexión. El texto cercano no constituye una conexión. Un cable que toque el extremo de otro cable o el terminal de un componente puede crear una unión aunque no fuera su intención. Use [la conectividad de cables](../Wires/) y la lista de conexiones generada para resolver dibujos ambiguos.

Cada componente simulado necesita una plantilla, un modelo y una asignación de pines válidos. Use las propiedades **SPICE** del componente colocado para inspeccionarlos. Consulte [Modelos SPICE y salida de la lista de conexiones](../SPICE-output/) antes de adjuntar modelos de proveedores o adaptar un símbolo destinado solo al dibujo.

## Configuración, ejecución y detención
{: #setup-run-and-stop}

**Ejecutar (Run)** inicia una adquisición nueva con el circuito y la configuración actuales. Los gráficos pueden actualizarse a medida que llegan los datos. **Detener (Stop)** termina la adquisición y conserva los datos que ya han llegado; el estado y la disponibilidad de la ejecución indican qué se ha conservado. No es un control para pausar y reanudar. Inicie otra ejecución para volver a calcular.

Las modificaciones en el circuito, los modelos o la configuración convierten el resultado anterior en un dato histórico. TinyCAD marca los resultados que requieren volver a ejecutarse, en vez de presentar valores antiguos como mediciones del circuito modificado. El historial registra la identidad del circuito y de la configuración, el motor, la hora y el resultado. Al seleccionar una adquisición anterior se seleccionan pruebas anteriores; esto no restaura el esquema antiguo como una operación de deshacer.

## Guarde y comparta los resultados
{: #save-and-share-results}

Guarde el dibujo para conservar su circuito, modelos, configuraciones y resultados adquiridos. TinyCAD usa automáticamente **`.dzn`** cuando un dibujo contiene componentes, ajustes o resultados de simulación. **Guardar sin resultados (Save without results)** conserva las definiciones de simulación y los metadatos capturados de escalares e informes, pero omite las matrices numéricas de formas de onda; los gráficos que requieran esas matrices necesitarán una nueva adquisición.

Los datos numéricos conservados están limitados a 64 MiB por ejecución y 256 MiB por dibujo, con hasta 1.000 ejecuciones por configuración. Los estudios largos con pasos de tiempo pequeños pueden alcanzar estos límites. Exporte los gráficos importantes y los datos CSV, y elimine los resultados que ya no necesite. Guarde los modelos adjuntos con el dibujo para que quien lo reciba no necesite sus rutas de archivos locales.

## Dibujos de simulación `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` es el formato de dibujo comprimido de TinyCAD, compatible desde TinyCAD v4.** Incluye el esquema, los símbolos incrustados, las hojas de simulación, los ajustes de las fuentes, el texto de los modelos adjuntos y las adquisiciones conservadas en un solo archivo basado en ZIP. Los datos numéricos de formas de onda se almacenan de manera eficiente en el contenedor, incluidos los resultados complejos de CA. Se abre y guarda con los comandos habituales **Archivo → Abrir (File → Open)**, **Guardar (Save)** y **Guardar como (Save As)**; no es necesario extraer los archivos manualmente.

Los dibujos normales usan el formato XML **`.dsn`**. TinyCAD elige automáticamente `.dzn` cuando hay contenido de simulación, incluidas fuentes, sondas, instrumentos virtuales, atributos SPICE, una tierra llamada `0`, hojas de simulación o resultados. **Guardar sin resultados (Save without results)** sigue usando `.dzn` cuando conserva la configuración de simulación: elimina las grandes matrices de formas de onda, no las definiciones del experimento.

Use **Guardar sin resultados (Save without results)** para crear una copia más pequeña para compartir cuando quien la reciba pueda volver a ejecutar la simulación. Conserve los resultados si quiere que pueda inspeccionar su adquisición, mediciones y detalles del motor sin volver a ejecutarla. Una adquisición guardada describe el circuito en el momento en que se ejecutó; no sustituye a una nueva ejecución después de una modificación.

TinyCAD v3 no puede abrir archivos `.dzn`. Cambiar la extensión a `.dsn` no convierte el formato ni hace que los nuevos registros de simulación sean compatibles con v3. Conserve una copia original cuando intercambie un diseño con una versión anterior de TinyCAD. Una exportación `.cir` es texto SPICE para un simulador; es diferente de ambos formatos de dibujo de TinyCAD.

## Continúe con la referencia
{: #continue-with-the-reference}

- [Análisis y ajustes](../Simulation-Analyses/) — CC, transitorio, CA, ruido, función de transferencia y polos y ceros.
- [Fuentes, sondas e instrumentos virtuales](../Simulation-Sources-and-Instruments/) — señales de excitación, conexiones de medición y carga.
- [Gráficos, mediciones y Explorador de circuitos](../Simulation-Charts-and-Measurements/) — ajuste, barridos, requisitos y estudios.
- [Modelos SPICE incluidos](../Bundled-SPICE-Models/) — buscar, adjuntar y personalizar un modelo.
- [Modelos SPICE y salida de la lista de conexiones](../SPICE-output/) — plantillas, archivos de modelos y simulación externa.
- [XSPICE y simulación digital](../XSPICE/) — modelos de escritorio controlados por eventos y de señal mixta.
- [Solución de problemas](../Simulation-Troubleshooting/) — diagnosticar problemas de conectividad, modelos y cálculo numérico.
- [Tutoriales](../Simulation-Tutorials/) — los cursos completos existentes de SPICE y XSPICE con dibujos ejecutables.

Para consultar la referencia de lenguaje y dispositivos del simulador, use la [documentación oficial de ngspice](https://ngspice.sourceforge.io/docs.html), el [manual del usuario en PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) y el [manual HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). El manual describe ngspice en su conjunto; TinyCAD ofrece los flujos de trabajo integrados compatibles que se describen aquí, no un intérprete de comandos sin restricciones.
