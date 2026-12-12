---
layout: default
---
# Dibuja tu primer circuito
{: #draw-your-first-circuit}

Conecta una batería, una resistencia y un LED. Después, comprueba el cableado y guarda el dibujo como PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>El circuito terminado</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Descargar ejemplo (.dsn)</a>
  </div>
</div>

## Coloca los componentes
{: #place-the-components}
{: #symbol-libraries}

1. Elige **Nuevo dibujo (New drawing)** en la página de bienvenida.
2. Busca **batería** en el selector de símbolos. Arrastra **Batería multicelda (Multi Cell Battery)** a la hoja.
3. Busca **resistencia** y **LED**. Coloca uno de cada y luego pulsa <kbd>Esc</kbd>.

<details markdown="1">
<summary>Gira, voltea o cambia de posición un componente</summary>

Consulta [Buscar componentes](../Symbols/) si falta una pieza.

Usa los controles de giro y volteo de la barra de herramientas para orientar los símbolos:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Si cometes un error, usa Deshacer/Rehacer (Undo/Redo):

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

El dibujo debería tener un aspecto similar a este:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Cablea el circuito
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Selecciona la herramienta **Cable (Wire)**.
2. Haz clic en un terminal de la batería para iniciar un cable.
3. Ve hasta el terminal de la resistencia y vuelve a hacer clic para colocar el cable.
4. Conecta el otro terminal de la resistencia a una patilla del LED. Conecta la patilla restante del LED al terminal libre de la batería. Sigue la orientación del ejemplo.
5. Pulsa **Esc** para terminar el cableado.

Los cables se ajustan a los puntos de conexión válidos de los símbolos. Un círculo
rojo indica una ubicación de ajuste.

Consejo: pulsa `W` en el teclado para volver rápidamente al modo de cableado.

Después de cablear, debería tener un aspecto similar a este:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Establece los valores y las referencias
{: #set-values-and-references}
{: #annotating-the-drawing}

Los símbolos necesitan valores y referencias de componentes. En TinyCAD, suelen ser
los campos **Name** y **Ref** del símbolo.

1. Haz clic en la batería.
2. Ve al panel **Símbolo (Symbol)** de la parte inferior.
3. Cambia `BATTERY_2` a `9V`.
4. Cambia la referencia a `B1`. La biblioteca Analog empieza con `B?`.

Repite el proceso para las otras piezas:

- Resistencia: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Si un nombre o una referencia están ocultos, usa las casillas de verificación para mostrar u ocultar el texto
en el dibujo.

## Recorrido en vídeo
{: #video-walkthrough}

El vídeo usa la biblioteca Analog y [Cable de punto a punto (Point-to-Point Wire)](../Wires/#auto-routing) para trazar cada conexión automáticamente. Es posible que tu biblioteca use nombres de símbolos distintos.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Coloca y conecta B1, R1 y D1, comprueba las tres redes, vuelve a abrir el dibujo descargado y exporta un PDF." %}

## Comprueba las tres conexiones
{: #check-the-three-connections}

Quita la selección. En el panel inferior, cambia **Símbolos (Symbols)** por [Lista de redes (Netlist)](../Netlist-Editor/). Busca tres conexiones separadas. Pasa el cursor por cada fila y sigue el resaltado.

| Conexión | Componentes esperados |
| --- | --- |
| Batería a resistencia | B1 y R1 |
| Resistencia a LED | R1 y D1 |
| LED de vuelta a la batería | D1 y B1 |

Si falta un par o las tres piezas comparten un solo cable, [comprueba los extremos de los cables](../Connection-problems/). En Desktop también puedes [ejecutar la comprobación de reglas de diseño (Design Rules Check)](../Design-Rules-Check/).

## Cargar y guardar
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Archivos locales del navegador
{: #browser-local-files}

Elige **Guardar como (Save As)** o **Guardar (Save)** en la barra de herramientas. Si se te solicita, escribe **Primer dibujo (First Drawing)** y conserva la extensión sugerida por TinyCAD. Si el navegador descarga una copia, comprueba el nombre del archivo en Descargas. En el vídeo se vuelve a abrir la copia como **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Almacenamiento en la nube del navegador
{: #browser-cloud-storage}

Tu primer dibujo está terminado. Para cambiarle el nombre:

1. Haz clic en el nombre del dibujo de la parte superior (por ejemplo, `tCad1.dsn`).
2. Cámbiale el nombre a `First Drawing.dsn`.
3. Pulsa Enter.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Conecta Google Drive, Microsoft OneDrive o Dropbox desde el menú de la cuenta y, a continuación, usa el icono **Guardar (Save)**. OneDrive y Dropbox guardan dentro de la carpeta de la aplicación de TinyCAD. Usa **Archivo → Abrir (File → Open)** o **Abrir recientes (Open Recent)** para volver a abrir un dibujo. Consulta [Almacenamiento en la nube](../Cloud-storage/) para obtener información sobre permisos y carpetas de proyectos.

Después de iniciar sesión en Google Drive desde TinyCAD y conceder permiso para la integración del menú, puedes usar **Abrir con TinyCAD (Open with TinyCAD)** directamente desde Drive.

Para volver a cargarlo desde Google Drive:

1. Abre <https://drive.google.com/drive/>.
2. Busca el dibujo.
3. Haz clic con el botón derecho y elige **Abrir con → TinyCAD (Open with → TinyCAD)**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

También puedes cambiar el nombre y eliminar diseños de TinyCAD en Google Drive.

### Aplicación de escritorio
{: #desktop-app}

Tu primer dibujo está terminado. Para guardarlo desde la aplicación de escritorio:

1. Abre **Archivo → Guardar como (File → Save As)**.
2. Elige una carpeta de tu equipo.
3. Guarda el dibujo como `First Drawing.dsn`.

Para volver a cargarlo más adelante:

1. Abre **Archivo → Abrir (File → Open)**.
2. Ve a `First Drawing.dsn`.
3. Selecciona el archivo y ábrelo.

Tanto TinyCAD Desktop como TinyCAD Web abren el mismo archivo .dsn. Puedes descargar una copia del almacenamiento en la nube y abrirla en tu equipo.

</div>

## Vuelve a abrir el dibujo y crea un PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [Vuelve a abrir la copia guardada](../Save-and-share/) y comprueba que B1, R1 y D1 sigan teniendo los valores que estableciste.
2. Elige **Archivo → Exportar → Exportar a PDF (File → Export → Export to PDF)**. En el navegador, usa el visor de PDF para guardar una copia.
3. Abre el PDF. Comprueba que se puedan leer los tres valores y que el circuito quepa en la página. [Ajusta el tamaño de página](../Page-Size/) y vuelve a exportar si es necesario.

Conserva el dibujo para editarlo. A continuación, [dibuja un circuito más grande](../User-guide/), [explora un proyecto](../Organising-designs/) o [ejecuta una simulación con un divisor preparado](../First-simulation/).
