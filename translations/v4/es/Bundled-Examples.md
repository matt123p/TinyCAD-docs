---
layout: default
---
# Explorar dibujos de ejemplo
{: #explore-example-drawings}

Los ejemplos incluidos son dibujos editables que se proporcionan con TinyCAD. Muestran cómo usar las bibliotecas, explican las opciones de conexión y proporcionan circuitos para los [tutoriales de simulación](../Simulation-Tutorials/). No es necesario descargar sus símbolos por separado.

## Abrir un ejemplo
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

Elija **Open Example** a la derecha de la barra de título oscura. Después de abrir un ejemplo con instrucciones, aparecerá **Explanation** junto a él. Use ese botón para mostrar u ocultar el panel de explicación.

### Aplicación de escritorio
{: #desktop-app}

Elija **File → Open Example**. Use **View → View Explanation** para mostrar u ocultar las instrucciones del ejemplo actual. El comando no está disponible si el dibujo no tiene una explicación asociada.

</div>

1. Elija **Electronics**, **Schematics**, **SPICE tutorial** o **XSPICE and digital tutorial**.
2. Seleccione un ejemplo para ver su vista previa y descripción.
3. Para abrir un esquema individual, elija **Open drawing** y responda a cualquier aviso sobre cambios sin guardar.
4. Lea la explicación, inspeccione las conexiones y pruebe a hacer cambios. Use **Save As** para guardar su versión.

Elija **All groups** para volver a la lista de grupos.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Abra el ejemplo de red y muestre su explicación junto al dibujo." %}

## Ejemplos de equipos y diseños
{: #equipment-and-layout-examples}

Abra **Electronics** para ver el amplificador de transistores original y la estación ESP32. Abra **Schematics** para ver los demás dibujos de esta tabla.

| Dibujo | Qué muestra | Pruebas sugeridas |
| --- | --- | --- |
| **Amplificador de transistores** | El esquema del amplificador de transistores original AMP.dsn | Siga las rutas de polarización y de señal. Para ver una reconstrucción modelada y ejecutable, use el [capítulo 7 del tutorial de SPICE](../SPICE-Tutorial-07/). |
| **Red de oficina pequeña** | Router, switch PoE, panel de parcheo y panel ciego en un bastidor, con un terminal del ISP, un punto de acceso y un switch de escritorio | Siga el enlace ascendente del bastidor y los tendidos de cable de la oficina; añada otro panel 1U igual. |
| **Estación de clima y pantalla con ESP32** | Conexiones del controlador, el sensor y el módulo de pantalla | Siga los pines de alimentación y señal etiquetados y, después, adapte los módulos seleccionados. |
| **Plan de energía solar y baterías para el hogar** | Generación solar, almacenamiento y equipos de energía doméstica en una página A3 | Siga por separado las rutas de alimentación y las conexiones de supervisión/control. |
| **Estudio de pódcast para dos personas** | Micrófonos, mezclador/interfaz, ordenador de grabación y monitorización | Siga las entradas de micrófono, la salida de grabación y las conexiones de auriculares. |
| **Banco de carga de CC y formas de onda** | Conexiones de la fuente física, la carga, el generador de formas de onda, el osciloscopio y el medidor | Distinga los cables completos de los instrumentos de los conductores individuales. |
| **Banco de motor de CC y control de límites** | Un controlador de motor, un motorreductor, conexiones de control e interruptores de límite | Siga por separado la alimentación del motor y las señales PWM/dirección y de límite. |

Los seis diseños de equipos incluyen explicaciones sobre sus conexiones, supuestos y posibles ampliaciones. La red de oficina, el plan de energía solar y baterías y el estudio de pódcast también usan [Netlist Types](../Netlist-Editor/#what-you-can-do-in-netlist-types) editables para distinguir grupos de cables por color y grosor. Son dibujos físicos/de sistemas, sin modelos SPICE. El amplificador original también es un ejemplo de dibujo; abrirlo no lo convierte automáticamente en una simulación ejecutable.

Los conectores abiertos pueden ser intencionales. Los cables que tocan otros puntos finales o conectores forman conexiones reales, así que inspecciónelos con atención al adaptar un diseño. Los gráficos y pines incrustados hacen que estos ejemplos sean portátiles, pero no sustituyen la documentación de cableado del dispositivo real.

## Proyecto de amplificador de auriculares estéreo con transistores
{: #stereo-transistor-headphone-amplifier-project}

Este ejemplo está disponible en TinyCAD Desktop y TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox, y en la edición Workspace respaldada por el sistema de archivos. Guarde o cierre los archivos que no haya guardado y, después, elija **Electronics → Stereo transistor headphone amplifier → Open project**. En Desktop, elija un destino y TinyCAD creará allí una subcarpeta **Amplifier Example**. En el navegador, elija un proveedor al abrir el ejemplo como proyecto. TinyCAD ofrece un botón de conexión en el cuadro de diálogo del proyecto si necesita iniciar sesión. Google Drive crea la carpeta directamente en **My Drive**; OneDrive y Dropbox la crean dentro de la carpeta de la aplicación TinyCAD. Al volver a abrir el ejemplo, se crea una copia nueva con un nombre de carpeta único.

El esquema estéreo enlaza con dos instancias del mismo circuito mono y con una fuente de alimentación independiente. Use el [recorrido guiado por la jerarquía](../Hierarchical-Designs/#try-the-stereo-amplifier-project) para explorar los tres dibujos.

## Ejemplos de simulación
{: #simulation-examples}

### Tutorial de SPICE
{: #spice-tutorial}

Este grupo sigue el [curso de SPICE de once capítulos](../SPICE-Tutorial/). Comienza con un divisor de tensión y, luego, abarca fuentes, carga de circuitos RC, filtros de CA, rectificación con diodos, una reconstrucción de un amplificador de transistores e investigaciones de diseño. La entrada **Start here — using the tutorials** abre el primer divisor y explica el flujo de trabajo.

Los dibujos incorporan sus símbolos, texto de modelos, ajustes de análisis y resultados de referencia conservados. Por eso, es posible que ya se vea una forma de onda **antes de la primera ejecución**. Elija **Run** para realizar una nueva adquisición con el circuito y los ajustes actuales. Consulte los valores esperados del capítulo y haga los cambios sugeridos para ver por qué cambia el resultado.

### Tutorial de XSPICE y lógica digital
{: #xspice-and-digital-tutorial}

Use **TinyCAD Desktop** para este grupo. El [curso de XSPICE de seis capítulos](../XSPICE-Tutorial/) abarca tablas de verdad lógicas, retardo de propagación, riesgos, flip-flops, contadores, puentes analógico/digitales y estados desconocidos. XSPICE no es compatible con las versiones para navegador. Aun así, un navegador puede abrir para su consulta dibujos que contengan resultados de XSPICE guardados.

Hay 28 dibujos de simulación distintos entre los dos grupos de tutoriales. La entrada adicional «Start here» conduce al mismo divisor que se usa en el primer capítulo de SPICE. Cada lección enlaza con dibujos `.dzn` descargables y netlists `.cir` complementarias como alternativa a abrir la copia incluida. Abra los archivos `.dzn` en TinyCAD; los archivos `.cir` son texto que se puede inspeccionar o usar con un simulador externo compatible.

## Conservar los experimentos
{: #keep-your-experiments}

El original incluido no se modifica al editar la copia abierta. Al volver a abrir el mismo ejemplo incluido, se obtiene un punto de partida nuevo. Guarde su propio dibujo con otro nombre para conservar los cambios y guarde los resultados de simulación si desea mantener pruebas numéricas.

El panel **Explanation** y los **Simulation charts** son independientes. Cerrar uno no requiere cerrar el otro. En Desktop, los gráficos están disponibles mediante **View → Show Charts**; en ambos productos, use **Simulation → Show charts** en la barra de herramientas.

Al distribuir un dibujo guardado, incluya las notas adicionales que necesite quien lo reciba. La explicación incluida está asociada a la apertura del ejemplo; no dé por sentado que se volverá a mostrar al abrir de forma independiente una copia guardada. Las notas de texto incrustadas en el propio dibujo sí forman parte del archivo.

Continúe con [su primera simulación](../Simulation/#run-your-first-simulation) o con [la guía de inicio del tutorial](../Tutorial-Start-Here/).
