---
layout: default
---

# Ejemplos incluidos
{: #bundled-examples}

Los ejemplos incluidos son dibujos editables que se suministran con TinyCAD. Muestran cómo utilizar las bibliotecas, explican las opciones de conexión y proporcionan circuitos para los [tutoriales de simulación](../Simulation-Tutorials/). No es necesario descargar sus símbolos por separado.

## Abrir un ejemplo
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

Elige **Abrir ejemplo (Open Example)** a la derecha de la barra de título oscura para abrir la página de bienvenida. Después de abrir un ejemplo con instrucciones, aparecerá **Explicación (Explanation)** a su lado. Usa ese botón para mostrar u ocultar el panel de explicación.

### Aplicación de escritorio
{: #desktop-app}

Elige **Archivo → Abrir ejemplo (File → Open Example)**, debajo de **Abrir recientes (Open Recent)**, para abrir la página de bienvenida. Usa **Ver → Ver explicación (View → View Explanation)** para mostrar u ocultar las instrucciones del ejemplo actual. El comando no está disponible cuando el dibujo no tiene una explicación asociada.

</div>

1. En **Explorar ejemplos**, elige **Electronics**, **Schematics**, **SPICE tutorial** o **XSPICE and digital tutorial**.
2. Selecciona un dibujo para ver su vista previa y descripción. Esta selección aún no reemplaza el dibujo actual.
3. Elige **Abrir dibujo**. Si tienes cambios sin guardar, responde a la solicitud para guardarlos antes de continuar.
4. Lee la explicación, inspecciona las conexiones y modifica la copia editable. Usa **Guardar como (Save As)** para conservar tu versión.

Para explorar otro grupo, usa el botón de retroceso con el nombre del grupo actual y, después, elige **Todos los grupos**.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Descubre cómo funcionan en conjunto un dibujo de equipos y su explicación. Para abrir este ejemplo en v4.1.3, elige Schematics en la página de bienvenida." %}

## Ejemplos de equipos y distribución
{: #equipment-and-layout-examples}

Elige **Electronics** para el amplificador con transistores y la estación climática con ESP32. Elige **Schematics** para los otros cinco dibujos.

| Dibujo | Qué muestra | Pruebas que puedes hacer |
| --- | --- | --- |
| **Amplificador con transistores** | El esquema original del amplificador con transistores AMP.dsn | Sigue las trayectorias de polarización y señal. Para una reconstrucción modelada y ejecutable, consulta el [capítulo 7 del tutorial de SPICE](../SPICE-Tutorial-07/). |
| **Red de oficina pequeña** | En un bastidor, un enrutador, un conmutador PoE, un panel de conexiones y un panel vacío, con un terminal del ISP, un punto de acceso y un conmutador de escritorio | Sigue el enlace ascendente del bastidor y los tendidos de cables de la oficina; luego, prueba a añadir otro panel 1U del mismo tipo. |
| **Estación climática y de visualización con ESP32** | Conexiones del controlador, el sensor y el módulo de visualización | Sigue los pines de alimentación y señal etiquetados y, después, adapta los módulos elegidos. |
| **Plan de energía solar y baterías para el hogar** | Generación solar, almacenamiento y equipos de energía doméstica en una página A3 | Sigue por separado las trayectorias de alimentación y los enlaces de supervisión y control. |
| **Estudio de pódcast para dos personas** | Micrófonos, mezclador/interfaz, computadora de grabación y monitorización | Sigue las entradas de micrófono, la salida de grabación y las conexiones de auriculares. |
| **Banco de carga de CC y formas de onda** | Conexiones de una fuente de alimentación física, una carga, un generador de formas de onda, un osciloscopio y un medidor | Distingue los cables completos de los instrumentos de los conductores individuales. |
| **Banco de motor de CC y control de límites** | Un controlador de motor, un motorreductor, conexiones de control e interruptores de límite | Sigue la alimentación del motor por separado de las señales PWM/dirección y de límite. |

Los seis diseños de equipos incluyen explicaciones de sus conexiones, supuestos y posibles ampliaciones. Son dibujos físicos o de sistemas, sin modelos SPICE. El amplificador original también es un ejemplo de dibujo; abrirlo no lo convierte automáticamente en una simulación ejecutable.

La red de oficina pequeña, el plan de energía solar y baterías y el estudio de pódcast usan [Tipos de netlist](../Netlist-Editor/) para distinguir grupos de cables por color y grosor de línea. Selecciona un cable y abre **Tipos de netlist** para editar la apariencia de su tipo.

Los conectores sin conectar pueden ser intencionales. Los cables que tocan otros extremos o conectores forman conexiones reales, así que inspecciónalos detenidamente al adaptar un diseño. Los gráficos y pines incrustados hacen que estos ejemplos sean portátiles, pero no sustituyen la documentación de cableado del dispositivo real.

## Ejemplos de simulación
{: #simulation-examples}

### Tutorial de SPICE
{: #spice-tutorial}

Este grupo sigue el [curso de SPICE de once capítulos](../SPICE-Tutorial/). Comienza con un divisor de tensión y luego aborda fuentes, carga RC, filtros de CA, rectificación con diodos, un amplificador con transistor reconstruido e investigaciones de diseño. La entrada **Empiece aquí — uso de los tutoriales (Start here — using the tutorials)** abre el primer divisor y explica el flujo de trabajo.

Los dibujos incorporan sus símbolos, el texto de los modelos, la configuración de análisis y los resultados de referencia conservados. Por ello, es posible que se vea una forma de onda **antes de la primera ejecución**. Elija **Ejecutar (Run)** para obtener datos nuevos con el circuito y la configuración actuales. Consulte los valores previstos en el capítulo y realice los cambios sugeridos para ver por qué cambia el resultado.

### Tutorial de XSPICE y digital
{: #xspice-and-digital-tutorial}

Use **TinyCAD Desktop** para este grupo. El [curso de XSPICE de seis capítulos](../XSPICE-Tutorial/) aborda tablas de verdad lógica, retardo de propagación, riesgos, flip-flops, contadores, interfaces analógicas/digitales y estados desconocidos. XSPICE no es compatible con las versiones para navegador. Aun así, un navegador puede abrir dibujos que contengan resultados XSPICE guardados para visualizarlos.

Hay 28 dibujos de simulación distintos entre los dos grupos de tutoriales. La entrada adicional «Empiece aquí» lleva al mismo divisor utilizado en el primer capítulo de SPICE. Cada lección enlaza a dibujos descargables `.dzn` y a netlists complementarias `.cir` como alternativa a abrir la copia incluida. Abra los archivos `.dzn` en TinyCAD; los archivos `.cir` son texto para inspeccionarlos o utilizarlos con un simulador externo compatible.

## Conserve sus experimentos
{: #keep-your-experiments}

El original incluido no cambia cuando edita la copia abierta. Si vuelve a abrir el mismo ejemplo incluido, obtendrá un punto de partida nuevo. Guarde su propio dibujo con otro nombre para conservar los cambios y guarde los resultados de simulación si desea conservar pruebas numéricas.

El panel **Explicación (Explanation)** y los **Gráficos de simulación (Simulation charts)** son independientes. Cerrar uno no requiere cerrar el otro. En Desktop, puede acceder a los gráficos mediante **Ver → Mostrar gráficos (View → Show Charts)**; en ambos productos, use **Simulación → Mostrar gráficos (Simulation → Show charts)** en la barra de herramientas.

Al distribuir un dibujo guardado, incluya las notas aparte que necesiten sus lectores. La explicación incluida está asociada a la apertura del ejemplo; no dé por sentado que se restaurará al abrir una copia guardada de forma independiente. Las notas de texto incrustadas en el propio dibujo siguen formando parte del archivo.

Continúe con [su primera simulación](../Simulation/#run-your-first-simulation) o con [la guía de inicio del tutorial](../Tutorial-Start-Here/).
