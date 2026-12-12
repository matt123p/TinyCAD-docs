---
layout: default
---
# Registro de cambios de TinyCAD
{: #tinycad-changelog}

## Sin publicar
{: #unreleased}

- Conéctese a [Google Drive, Microsoft OneDrive o Dropbox](../Cloud-storage/) desde el menú de cuenta. OneDrive y Dropbox usan una carpeta dedicada de la aplicación TinyCAD; Google Drive utiliza acceso por archivo. TinyCAD le pedirá que inicie sesión cuando abra un archivo en la nube de un proveedor desconectado. También puede iniciar sesión directamente desde el selector de proyectos. Solo se puede conectar un proveedor a la vez. Un indicador de actividad discreto muestra las tareas pendientes en la nube.
- **Archivo → Abrir** y **Abrir recientes** siguen disponibles dentro de un proyecto. Los archivos ajenos al proyecto se abren en una ventana o pestaña independiente en las ediciones para navegador, Desktop y Workspace.
- Las traducciones de la interfaz abarcan los nueve idiomas admitidos, incluidos los controles de control de código fuente, simulación y conexión de IA de los proyectos.

- El [modo de proyecto](../Projects/) está disponible en Desktop, Workspace y con Google Drive, Microsoft OneDrive o Dropbox. Suelte archivos locales en el explorador del proyecto para copiarlos al proyecto o a una subcarpeta. En el almacenamiento en la nube del navegador, use **Abrir proyecto** para abrir, crear o mover un proyecto a la Papelera.
- La [página de bienvenida](../Getting-started/#welcome-page) y los menús Archivo muestran los proyectos recientes por separado de los dibujos independientes. La página de bienvenida también incluye guías y ayuda de la comunidad.
- Los [diseños jerárquicos](../Hierarchical-Designs/) pueden enlazar a dibujos dentro de un proyecto. Explore el panel **Jerarquía** y use [Comprobación de reglas de diseño](../Design-Rules-Check/) para localizar errores en los archivos enlazados. Explore una jerarquía funcional en el [ejemplo de amplificador estéreo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- El [control de código fuente](../Project-Source-Control/) de Desktop incluye un gráfico de ramas y controles para crear, cambiar y combinar ramas.
- Cambie la [fuente y el tamaño de los atributos de símbolos](../Component-properties/#change-the-font-and-size-of-symbol-attributes) de los símbolos seleccionados o establezca los valores predeterminados para todo el dibujo. Use [Propiedades del cable](../Netlist-Editor/) para cambiar el tipo de la red conectada.
- Use **Guardar como** para elegir dónde guardar [listas de materiales](../Bill-Of-Materials/), [netlists](../Generate-Netlist/) y [archivos VHDL](../VHDL-output/) en Desktop, Workspace y el almacenamiento en la nube conectado. Los proyectos de Desktop recuerdan los destinos de exportación de cada esquema. La barra de herramientas del navegador agrupa SVG y PDF en **Exportar**, y la salida de netlist, SPICE y VHDL en **Generar**.

## v4.1.2 — 24 de noviembre de 2026
{: #v412--24-november-2026}
{: #v412}

Esta versión restablece la impresión directa en Windows, mejora los nombres de los símbolos de la biblioteca estándar y amplía el catálogo de modelos SPICE incluidos.

### Impresión y configuración de página
{: #printing-and-page-setup}

- La [vista previa de impresión de Desktop](../Printing/) permite seleccionar hojas y guardar la impresora, el tamaño del papel, la orientación, el número de copias, el modo de color y la configuración a doble cara. **Imprimir** envía las hojas seleccionadas directamente a la impresora elegida o a la impresora predeterminada del sistema.
- **Impresión avanzada…** abre un PDF de las hojas seleccionadas. En Linux, TinyCAD también abre el cuadro de diálogo de impresión del sistema y mantiene abierto el PDF si se cancela. La impresión directa también funciona al iniciar TinyCAD desde herramientas como VS Code Snap en GNOME Wayland.
- [Tamaño de página](../Page-Size/) acepta dimensiones en milímetros o pulgadas.

### Símbolos y ejemplos
{: #symbols-and-examples}

- Los símbolos recién colocados de la biblioteca estándar muestran de forma predeterminada su campo editable **Nombre**. Se han eliminado de sus gráficos los rótulos de nombre duplicados.
- Los dibujos incluidos de equipos y redes demuestran el formato Markdown en sus notas.

### Simulación
{: #simulation}

- Busque [modelos SPICE incluidos](../Bundled-SPICE-Models/) sin conexión, en el editor de símbolos o en un componente colocado. Los 29 símbolos esenciales de SPICE tienen modelos enlazados y asignaciones de pines predefinidas, incluidos los modelos OpenJellyBean para el LM358 y el LM324.
- Cuando se le solicite asistencia con SPICE, el [asistente de IA](../AI-Assistant/) de escritorio puede buscar en el catálogo, inspeccionar el texto de los modelos y las asignaciones de pines, y adjuntar o establecer un modelo.
- La [importación de símbolos de KiCad](../Importing-Symbols-from-KiCAD/) conserva los modelos SPICE incrustados o adjuntos admitidos como definiciones personalizadas editables, incluidas las asignaciones de pines y las anulaciones de parámetros.
- Los componentes originales de los tutoriales de SPICE y XSPICE usan modelos enlazados y conservan sus resultados de simulación originales.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 de noviembre de 2026
{: #v411--20-november-2026}
{: #v411}

- Se corrigió el inicio de Linux Snap al incluir las bibliotecas de ejecución de Electron y usar XWayland en los escritorios Wayland.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 de noviembre de 2026
{: #v410--18-november-2026}
{: #v410}

### Añadido
{: #added}

- [Edición de símbolos, bibliotecas y circuitos asistida por IA](../AI-Assistant/), incluidos hojas de datos e imágenes adjuntas, búsqueda de símbolos incluida y en línea, edición directa del documento activo, cambios reversibles, configuración de proveedores y modelos, y conexiones locales de Ollama.

- [Simulación integrada](../Simulation/) mediante ngspice local en el navegador y Desktop, con análisis del punto de funcionamiento, transitorio, CA, barrido de CC, ruido, función de transferencia y polos y ceros. [XSPICE](../XSPICE/) basado en eventos es compatible con Desktop.
- [Fuentes, sondas e instrumentos virtuales](../Simulation-Sources-and-Instruments/), incluidos osciloscopios, multímetros, generadores de funciones y fuentes de alimentación de banco.
- [Explorador de circuitos](../Simulation-Charts-and-Measurements/) para ajustar parámetros, realizar barridos, mediciones con nombre, requisitos, superposiciones de CC, estudios de tolerancia, casos de prueba e investigaciones de potencia y esfuerzo.
- [Dibujos `.dzn` comprimidos](../Simulation/#dzn-simulation-drawings) que mantienen juntos el circuito, los modelos, la configuración de simulación y los resultados opcionales. El historial de ejecuciones y las exportaciones de resultados permiten comparar y compartir; Guardar sin resultados crea una copia más pequeña.
- [Bibliotecas incluidas](../Bundled-Libraries/) para distribuciones de red, placas integradas y módulos de hogar inteligente, audio, equipos de laboratorio, motores y movimiento, y planificación solar y de baterías, junto con colecciones modeladas de SPICE, lógica, funciones y sensores. Selecciónelas en la pestaña Estándar del selector de bibliotecas.
- [Siete ejemplos de dibujos editables](../Bundled-Examples/) que abarcan el amplificador de transistores original, una red de oficina, una estación de clima y pantalla ESP32, una vivienda solar con baterías, un estudio de pódcast, un banco de laboratorio y un banco de control de motores, con símbolos incrustados y explicaciones.
- [Tutoriales de SPICE y XSPICE](../Simulation-Tutorials/): once capítulos analógicos y seis digitales, con 28 dibujos ejecutables distintos, definiciones de modelos, configuración de análisis y adquisiciones de referencia conservadas.
- [Optimización de la distribución](../Layout-Tidy-Up/) de hojas completas o elementos seleccionados, con niveles de intensidad Bajo/Medio/Alto, cancelación, comprobaciones de conexiones y una acción Deshacer.

### Cambiado
{: #changed}

- Abrir ejemplo y Explicación están en la barra de título del navegador. Desktop ofrece Archivo → Abrir ejemplo y Ver → Ver explicación.
- El menú Ver de Desktop incluye Mostrar gráficos; el menú Simulación de la barra de herramientas conserva su control de gráficos.
- La distribución automática está junto a Simulación en la barra de herramientas y también está disponible en el menú Herramientas de Desktop.

### Corregido
{: #fixed}

- Se restablecieron las vistas previas arrastrables de gráficos de componentes en los resultados de los selectores Estándar, Mis bibliotecas y En línea.
- Se redujo el tamaño de los gráficos de controladores integrados, sensores y pantallas a dimensiones prácticas para la distribución de página, conservando la identidad de los pines y las posiciones del cableado.
- Se impidió que los cambios de distribución crearan conexiones no deseadas en los extremos de los cables, los codos o los conectores; se mejoraron las salidas de los pines y se eliminaron desvíos innecesarios.
- Se eliminaron los recuadros pequeños de etiquetas de terminal que se superponían al texto en los símbolos de laboratorio y control de movimiento, y se actualizaron los ejemplos afectados.
- Se mejoraron los informes y diagnósticos de errores de simulación, las ejecuciones de amplificadores en el navegador, las ventanas emergentes de gráficos y los paneles independientes de explicación de ejemplos.
- Se aplicó el color de fondo de la página cuando las reglas están ocultas y se corrigió un bloqueo al seleccionar pines ocultos.

### Manual
{: #manual}

- Se añadió una [guía de imágenes](../Images/) que abarca copiar y pegar, importar archivos y convertir formatos, mantener la relación de aspecto, recortar píxeles y guardar imágenes junto con el dibujo.

- Se añadió una [guía completa del asistente de IA](../AI-Assistant/) que abarca la creación de símbolos, bibliotecas y circuitos, la configuración de proveedores con capturas de pantalla, Ollama local, adjuntos a documentos, ejemplos de indicaciones y la revisión de los resultados generados.

- Se añadieron guías para encontrar y usar las bibliotecas y los ejemplos incluidos, y se sustituyó la descripción de SPICE, centrada únicamente en la exportación, por el flujo de trabajo de simulación integrada.
- Se añadieron referencias sobre análisis, modelos, instrumentos, gráficos, mediciones y resolución de problemas, con enlaces a la documentación oficial de ngspice y XSPICE.
- Se incluyeron los cursos existentes completos, dibujos y netlists descargables, y diez recorridos en vídeo sobre bibliotecas, ejemplos, optimización de la distribución, conexiones entre varias hojas y SPICE.
- Se aclararon las [diferencias entre funciones](../Feature-Differences/), incluida la compatibilidad de `.dzn` y los cuadros de texto Markdown, y la compatibilidad con XSPICE en el navegador.
- Se actualizó el manual en los ocho idiomas admitidos, incluida la navegación, las nuevas páginas de referencia, el texto de los tutoriales y los subtítulos de los vídeos.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Esta versión incorpora notas Markdown con formato, salida vectorial SVG y controles de trazado de cables.

- [Cuadros de texto Markdown](../Text/#markdown-text-boxes): notas con formato, listas, listas de tareas y bloques de código; el mismo motor de representación vectorial para el dibujo, la exportación SVG y PDF.
- El formato del código fuente en directo mantiene visibles los marcadores editables y sigue la fuente base elegida, con la posición del cursor, la selección y el ajuste de línea correspondientes.
- [Modos de trazado de cables](../Wires/#wire-routing-modes): selector compacto para el trazado de 90°, 45° y Libre, que conserva una vista previa activa.
- El botón de lupa aparece solo después de la entrada táctil en el lienzo de dibujo.

## v4.0.10 — 6 de noviembre de 2026
{: #v4010--6-november-2026}
{: #v4010}

- Se mantiene visible la barra de herramientas del editor cuando los paneles de bibliotecas o esquemas necesitan más espacio vertical.

## v4.0.9 — 4 de noviembre de 2026
{: #v409--4-november-2026}

### Añadido
{: #added-1}

- [Controles táctiles](../Touch-controls/), incluida la edición directa, el desplazamiento con dos dedos
  y el zoom de pellizco, y una lupa de aumento con controles Clic, Arrastrar/Soltar, Menú y Cerrar
  para una colocación precisa.
- [Panel de bibliotecas redimensionable y ordenación de símbolos](../Using-Symbol-Libraries/),
  incluido el orden alfabético de los resultados de búsqueda.
- [Ocultación temporal de objetos seleccionados](../Searching-your-Drawing/#temporarily-hiding-objects)
  y un comando para restaurar todos los objetos ocultos en la hoja actual.
- Se añadió la traducción de la interfaz al polaco y se tradujo el texto del cuadro de diálogo Reemplazar símbolo.

### Corregido
{: #fixed-1}

- [La visibilidad y el ajuste a la cuadrícula](../Snap-to-Grid/) funcionan de forma independiente, y
  el movimiento con el teclado respeta el ajuste desactivado.
- Las imágenes de mapa de bits se muestran en los símbolos de biblioteca colocados.
- [Escape cancela las acciones de dibujo y colocación](../Shortcuts/), incluso cuando
  los controles de la barra de herramientas tienen el foco.
- Cancelar la solicitud de cambios sin guardar de Desktop elimina la solicitud de salida pendiente.
- El zoom de pellizco del lienzo ya no se acumula con el zoom de página del navegador.
- Se mejoraron la posición de la lupa táctil, la respuesta del puntero, la gestión de gestos y el arrastre.
- Se mejoró el comportamiento de los cuadros de diálogo Acerca de de Desktop y macOS.

### Empaquetado y mantenimiento
{: #packaging-and-maintenance}

- Se actualizaron las dependencias para solucionar vulnerabilidades de seguridad.
- Se eliminaron los paquetes Linux ARMv7 porque el entorno de ejecución de Electron admite Linux x64
  y ARM64. Los paquetes Snap son para x64; los paquetes Debian, para x64 y ARM64.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 de mayo de 2026
{: #v408--3-may-2026}

- Se corrigió la rotación de los símbolos de alimentación al guardar y volver a abrir un dibujo.
- Se conservaron los tipos de red de los cables al guardar y cargar, manteniendo la coherencia de sus colores.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 de abril de 2026
{: #v407--13-april-2026}

- Se corrigió la impresión en la aplicación de escritorio.
- Se mejoró el comportamiento del zoom de pellizco para evitar ampliaciones incontroladas.
- Se añadió la representación de símbolos de biblioteca en el servidor.
- Se automatizaron el etiquetado de las compilaciones de producción y la creación de versiones de GitHub.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 de marzo de 2026
{: #v406--29-march-2026}

Esta versión incluye los cambios de desarrollo realizados bajo la versión 4.0.5; no existe
ninguna etiqueta 4.0.5 independiente ni una versión de GitHub publicada.

### Añadido
{: #added-2}

- Trazado automático de cables.
- Reemplazar símbolo permite cambiar un componente existente por otro símbolo de biblioteca.
- Desplazamiento automático al arrastrar cerca del borde del dibujo.
- Selección de un cable completo con doble clic y selección más allá de
  uniones y derivaciones con triple clic.
- Una opción para desactivar el indicador de conexión de etiquetas.

### Corregido y mejorado
{: #fixed-and-improved}

- Las carpetas de bibliotecas se abren de forma predeterminada y se expanden al buscar.
- Se mejoraron la edición de texto, los atajos del portapapeles, las teclas de navegación y los aceleradores del teclado
  cuando el dibujo tiene el foco.
- Se corrigieron la selección con Ctrl+clic, el arrastre de varios objetos seleccionados y los controles de giro.
- Los rectángulos de dibujo y selección se pueden arrastrar en cualquier dirección.
- Se corrigió el cierre en macOS y se redujo la carga duplicada de bibliotecas en macOS.
- Se corrigieron el posicionamiento de etiquetas, la traducción del selector de color y el procesamiento en segundo plano de netlists.
- Se corrigieron los nombres de las compilaciones del instalador de Windows y AppX.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — etiqueta de código fuente, 19 de marzo de 2026
{: #v404--source-tag-19-march-2026}

- Se añadieron [carpetas de bibliotecas](../Library-Folders/) para organizar las bibliotecas de símbolos.
- Se añadió la traducción de la interfaz al neerlandés.
- Se añadieron artefactos de compilación para el navegador y el despliegue en GitHub Pages.
- Se corrigió el empaquetado de Snap.

[Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — etiqueta de código fuente, 15 de marzo de 2026
{: #v403--source-tag-15-march-2026}

- Se ajustó la gestión del inicio de macOS para solucionar un problema de arranque.

La etiqueta de código fuente es 4.0.3, aunque los metadatos del paquete aún indican 4.0.2.

[Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 de marzo de 2026
{: #v402--14-march-2026}

- Se corrigió el cuadro de diálogo de cierre con cambios sin guardar en Linux.
- Se añadieron paquetes Debian x64 junto a las compilaciones ARM existentes.
- Se actualizaron las herramientas de compilación y la configuración del empaquetado.

[Descargas de la versión](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Cambios en el código fuente](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — etiqueta inicial de código fuente, 13 de marzo de 2026
{: #v401--initial-source-tag-13-march-2026}

La primera instantánea del código fuente ya incluye la reescritura de TinyCAD para su uso en navegador y
escritorio, con edición de esquemas, bibliotecas de símbolos, compatibilidad con los archivos
`.dsn` y `.tclib` existentes, y flujos de trabajo de exportación. El desarrollo anterior no
está registrado en este repositorio.

[Instantánea inicial del código fuente](https://github.com/matt123p/TinyCADv4/tree/4.0.1)
