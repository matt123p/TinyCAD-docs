---
layout: default
---
# Abrir una carpeta de proyecto
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Mantén los dibujos, las bibliotecas y las hojas de datos juntos. Al volver a abrir el proyecto, se restauran los archivos con los que estabas trabajando.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}
{: #browser-cloud-storage}

#### Abrir un proyecto en la nube
{: #open-a-cloud-project}

1. Elige **Archivo → Abrir proyecto…**.
2. Selecciona Google Drive, OneDrive o Dropbox. Si se te solicita, elige **Conectar a** e inicia sesión.
3. Selecciona una carpeta y elige **Abrir proyecto**. Para empezar desde cero, elige **Nuevo proyecto**, introduce un nombre y selecciona **Crear y abrir**.

<details markdown="1">
<summary>¿Qué carpetas puede ver TinyCAD?</summary>

El cuadro de diálogo muestra las carpetas de nivel superior aptas en el almacenamiento accesible del proveedor seleccionado: **Mi unidad** para Google Drive, o la carpeta de aplicaciones de TinyCAD para OneDrive y Dropbox. Un proyecto puede contener subcarpetas, que puedes explorar desde **Archivos** una vez abierto el proyecto.

Drive concede a TinyCAD acceso a elementos individuales. El selector de proyectos y el árbol de archivos muestran los elementos a los que TinyCAD puede acceder, incluidos los archivos que crea. Para incorporar un conjunto de dibujos existente a un nuevo proyecto de Drive, descarga los archivos en tu ordenador y arrástralos a **Archivos**. Consulta [límites de acceso a la nube](../Cloud-storage/#which-files-can-tinycad-access).

Para archivos locales individuales, usa **Archivo → Abrir**. Consulta [almacenamiento en la nube](../Cloud-storage/) para obtener información sobre permisos de cuenta, cambio de cuenta y privacidad.

</details>

<details markdown="1">
<summary>Mover un proyecto en la nube a la papelera</summary>

Cierra primero el proyecto. Pasa el cursor sobre la fila de la carpeta o selecciónala con el teclado y, a continuación, selecciona el icono de la papelera. La confirmación reemplaza la lista de carpetas. Escribe exactamente el nombre del proyecto y elige **Mover a la papelera** para enviar la carpeta y su contenido a la zona de elementos eliminados del proveedor. Usa **Atrás** para volver a la lista.

</details>

### Aplicación de escritorio
{: #desktop-app}
{: #desktop}

#### Abrir un proyecto local
{: #open-a-local-project}

1. Crea una carpeta específica en el administrador de archivos o elige una existente.
2. En TinyCAD, elige **Archivo → Abrir carpeta de proyecto…** y selecciona la carpeta.

También puedes abrir un archivo **.tcproject** existente desde el administrador de archivos. La aplicación de escritorio admite proyectos en Windows, macOS y Linux.

### Espacio de trabajo
{: #workspace}
{: #workspace-edition}

#### Abrir un proyecto del espacio de trabajo
{: #open-a-workspace-project}

Los proyectos del espacio de trabajo usan el sistema de archivos del servidor configurado, no una conexión a Google Drive, OneDrive o Dropbox. Abre o crea una carpeta de proyecto mediante el selector de proyectos del espacio de trabajo.

Usa el menú **Configuración** de la barra de herramientas para elegir **Al iniciar, volver a abrir el proyecto reciente** o **Al iniciar, abrir un diseño en blanco**.

</div>

## Trabajar con archivos de proyecto
{: #work-with-project-files}
{: #the-project-workspace}

Usa **Archivos** para abrir un dibujo. Las pestañas situadas encima del editor permiten cambiar de archivo. Las pestañas debajo del dibujo permiten cambiar de hoja.

![TinyCAD Desktop con el árbol de archivos del proyecto a la izquierda y las pestañas de los archivos del amplificador y README encima del editor](/v4/Images/projects/workspace.png)

*Archivos muestra todo lo que hay en la carpeta del proyecto. Las pestañas de la parte superior muestran los archivos que tienes abiertos.*

La barra de herramientas izquierda permite cambiar entre estas vistas.

| Botón | Qué abre |
| --- | --- |
| **Archivos** | El árbol de carpetas del proyecto |
| **Git** | [Control de versiones](../Project-Source-Control/) en Desktop |
| **Bibliotecas** | El explorador de bibliotecas de símbolos, incluidas las bibliotecas personalizadas del proyecto |
| **Jerarquía** | La [jerarquía](../Hierarchical-Designs/) del dibujo activo y el selector **Archivos de diseño secundarios**. Usa **+** en el encabezado del selector para [añadir una hoja de símbolos](../Hierarchical-Designs/#create-a-child-drawing). |

Un punto en una pestaña de archivo indica que tiene cambios sin guardar. **Guardar** guarda el archivo activo. Usa **Guardar todo**, a la derecha de las pestañas de archivo, para guardar los cambios de todos los archivos de proyecto abiertos.

## Panel Archivos
{: #files-panel}

Despliega las carpetas con las flechas situadas junto a sus nombres. Haz clic en un archivo para obtener una vista previa. Otra vista previa puede sustituirla hasta que edites el archivo o hagas doble clic para mantener abierta la pestaña. Haz clic con el botón derecho en una pestaña para ver comandos como **Fijar**, **Cerrar todo excepto este** y **Cerrar todo**.

- **Nuevo archivo** crea un esquema, una biblioteca de símbolos, un archivo de texto u otro tipo compatible. **Nueva carpeta** crea una subcarpeta.
- Haz clic con el botón derecho en un archivo o una carpeta para ver comandos como **Cambiar nombre**, **Cortar**, **Copiar**, **Pegar** y **Eliminar**. En Desktop, usa **Mostrar en el Explorador de archivos**, **Mostrar en Finder** o **Mostrar en el administrador de archivos** para abrir la ubicación de un elemento. En el almacenamiento en la nube del navegador, haz clic con el botón derecho en un archivo y elige **Descargar** para guardar una copia local.
- Abre archivos PDF e imágenes junto al dibujo como referencia. Los archivos Markdown tienen pestañas **Vista previa** y **Código fuente**. Los archivos CSV se abren en la vista **Tabla** y tienen una pestaña **Texto** para editarlos.
- Usa **Actualizar archivos** si el árbol no ha detectado un cambio realizado fuera de TinyCAD.

### Añadir archivos mediante arrastrar y soltar
{: #add-files-by-dragging-and-dropping}

1. Abre un proyecto y selecciona **Archivos** en la barra de herramientas izquierda.
2. En el administrador de archivos de tu ordenador, selecciona uno o varios archivos.
3. Suéltalos en la fila de una carpeta para copiarlos en ella, o en un espacio vacío del panel **Archivos** para copiarlos en la carpeta de nivel superior del proyecto. El destino se resalta al arrastrar los archivos sobre él.

TinyCAD conserva los archivos originales en su ubicación. Para copiar el contenido de una carpeta local, primero crea el destino en **Archivos**, luego abre la carpeta local y arrastra sus archivos. Para **mover** un archivo que ya está en el proyecto, arrastra su fila dentro del panel **Archivos** hasta la carpeta de destino.

## Cambiar de proyecto, volver a abrirlo o cerrarlo
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

En **Archivos**, selecciona un dibujo existente o usa **Nuevo archivo → Esquema (.dsn)** para empezar uno. Usa **Proyectos recientes** en la página de bienvenida o en el menú **Archivo** para volver a abrir un proyecto. En estas listas, los dibujos abiertos dentro de un proyecto se representan mediante el proyecto. La página de bienvenida y el menú Archivo también muestran los dibujos independientes recientes. En el modo Proyecto, puedes usar **Abrir carpeta de proyecto…** en la barra de herramientas izquierda para cambiar de proyecto.

**Archivo → Abrir** sigue estando disponible mientras hay un proyecto abierto. Los archivos del proyecto se abren en sus pestañas; los archivos externos se abren en otra ventana de TinyCAD o en otra pestaña del navegador, sin cerrar el proyecto. **Abrir reciente** sigue la misma regla en las ediciones Navegador, Desktop y Espacio de trabajo.

Antes de abrir otra carpeta de proyecto, guarda o cierra los archivos con cambios sin guardar. TinyCAD bloquea el cambio mientras haya trabajo sin guardar abierto. Cuando el cambio se realiza correctamente, se cierran los archivos anteriores y se restauran las pestañas del nuevo proyecto si ya lo habías abierto antes.

Usa **Cerrar proyecto** en la barra de herramientas izquierda para volver al editor de un solo dibujo. Guarda los archivos que quieras conservar antes de cerrar el proyecto.

### Recorrido en vídeo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Abre el amplificador incluido como proyecto, alterna entre su esquema y README y, luego, cierra el proyecto." %}

## Generar una lista de materiales
{: #generate-a-bill-of-materials}

Genera una [lista de materiales](../Bill-Of-Materials/#project-mode) a partir del esquema activo para abrir una pestaña CSV independiente sin guardar. La lista de materiales de un esquema principal incluye los componentes de los dibujos vinculados. Guarda el CSV para conservarlo en el proyecto y guarda el esquema para conservar la configuración de las columnas.

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Busca componentes y precios para tu lista de materiales**

Abre el esquema que contiene los componentes y pide al asistente que investigue sus precios. Guarda cada dibujo editado y, a continuación, genera la lista de materiales combinada desde el esquema principal.

[Conectar el asistente de IA ](../AI-Setup/)
[Buscar precios de componentes y generar una lista de materiales](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Bibliotecas del proyecto
{: #project-libraries}

Guarda los archivos `.tclib` compartidos dentro de la carpeta del proyecto para que puedan trasladarse junto con los dibujos. En **Archivos**, haz clic con el botón derecho en una biblioteca y elige **Añadir a bibliotecas personalizadas**. También puedes abrir **Bibliotecas → Mis bibliotecas** y usar el comando para añadir bibliotecas. El selector de archivos se abre en la carpeta del proyecto.

TinyCAD registra la lista de bibliotecas personalizadas del proyecto en su archivo `.tcproject`. Guarda la lista inicial la primera vez que editas el proyecto y escribe los cambios cuando añades o eliminas explícitamente una biblioteca. Las bibliotecas dentro del proyecto se registran con rutas relativas, así que conserva la misma estructura de carpetas al compartir el proyecto. Consulta [Bibliotecas personalizadas](../Custom-symbol-libraries/).

## Cuándo usar un proyecto
{: #when-to-use-a-project}

- **Mantener juntos un diseño y sus referencias.** Guarda los esquemas, las hojas de datos, las tablas de cableado, las notas y las exportaciones en una misma carpeta. Ábrelos junto al dibujo mientras trabajas.
- **Reutilizar un circuito en más de un lugar.** Guarda un circuito, como una fuente de alimentación o un canal amplificador, en su propio dibujo y luego colócalo como bloque en un esquema principal. Consulta [Diseños jerárquicos](../Hierarchical-Designs/).
- **Mover un diseño existente o enviar una copia.** [Recopila los dibujos y las bibliotecas, y prueba la copia](../Share-projects/).
- **Hacer seguimiento de los cambios con Git.** Revisa los archivos modificados, confirma revisiones y trabaja con ramas desde el [panel Control de versiones](../Project-Source-Control/). Git es opcional.

Para un dibujo individual, puedes usar **Archivo → Abrir**. Si solo necesitas más espacio dentro de ese dibujo, añade [más hojas](../Multiple-Sheet-Drawings/) al mismo archivo.

[Comparar dibujos individuales, hojas y proyectos](../Organising-designs/) o [comparar ediciones](../Feature-Differences/).
