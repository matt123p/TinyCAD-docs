---
layout: default
---
# Proyectos
{: #projects}

El modo Proyecto mantiene tus dibujos, bibliotecas de símbolos y archivos auxiliares en una sola carpeta. Usa el panel **Archivos (Files)** para explorarlos, las pestañas de archivos para cambiar entre los archivos abiertos y **Jerarquía (Hierarchy)** para trabajar con esquemas vinculados.

El modo Proyecto está disponible en **TinyCAD v4 Desktop** para Windows, macOS y Linux, en **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox**, y en la edición Workspace respaldada por el sistema de archivos. Desktop también incluye [control de versiones con Git](../Project-Source-Control/). La edición local del navegador abre dibujos individuales. Consulta [Diferencias entre funciones](../Feature-Differences/).

## Cuándo usar un proyecto
{: #when-to-use-a-project}

- **Mantén juntos un diseño y sus referencias.** Coloca esquemas, hojas de datos, tablas de cableado, notas y exportaciones en una sola carpeta. Ábrelos junto al dibujo mientras trabajas.
- **Reutiliza un circuito en más de un lugar.** Coloca un circuito, como una fuente de alimentación o un canal amplificador, en su propio dibujo y, después, insértalo como bloque en un esquema principal. Consulta [Diseños jerárquicos](../Hierarchical-Designs/).
- **Haz seguimiento de los cambios con Git.** Revisa los archivos modificados, confirma revisiones y trabaja con ramas desde el [panel Control de versiones](../Project-Source-Control/). Git es opcional.

Para un dibujo individual, puedes usar **Archivo → Abrir (File → Open)**. Si solo necesitas más espacio dentro de ese dibujo, añade [más hojas](../Multiple-Sheet-Drawings/) al mismo archivo.

## Abrir, cambiar o cerrar un proyecto
{: #open-switch-or-close-a-project}

### Desktop
{: #desktop}

Crea una carpeta específica en el administrador de archivos o elige una carpeta existente. En TinyCAD, selecciona **Archivo → Abrir carpeta de proyecto… (File → Open Project Folder…)** y, después, selecciona la carpeta. Si el proyecto ya contiene un archivo `.tcproject`, también puedes abrirlo desde el administrador de archivos.

### Almacenamiento en la nube desde el navegador
{: #browser-cloud-storage}

Elige **Archivo → Abrir proyecto… (File → Open project…)** y selecciona un proveedor en el selector de proyectos. Si necesitas iniciar sesión, usa el botón **Conectar a (Connect to)** del proveedor en el selector. Consulta [Almacenamiento en la nube](../Cloud-storage/) para obtener información sobre los permisos de cuenta, los cambios de proveedor y la privacidad.

El cuadro de diálogo muestra las carpetas de nivel superior elegibles del almacenamiento accesible del proveedor seleccionado: **Mi unidad (My Drive)** en Google Drive, o la carpeta de aplicaciones de TinyCAD en OneDrive y Dropbox. Un proyecto puede contener subcarpetas, que podrás explorar desde **Archivos (Files)** después de abrir el proyecto.

- **Abrir un proyecto existente.** Selecciona una carpeta y elige **Abrir proyecto (Open project)**, o haz doble clic en la carpeta.
- **Crear un proyecto.** Elige **Nuevo proyecto (New project)**, escribe un nombre y selecciona **Crear y abrir (Create and open)**. TinyCAD crea la carpeta directamente en la raíz accesible seleccionada del proveedor.
- **Eliminar un proyecto.** Pasa el cursor sobre la fila de la carpeta o selecciónala con el teclado; después, selecciona el icono de la papelera. La confirmación sustituye la lista de carpetas. Escribe exactamente el nombre del proyecto y elige **Mover a la papelera (Move to Trash)** para enviar la carpeta y su contenido al área de elementos eliminados del proveedor. Usa **Atrás (Back)** para volver a la lista. Cierra el proyecto actual antes de eliminarlo.

Drive concede a TinyCAD acceso a elementos individuales. El selector de proyectos y el árbol de archivos muestran los elementos a los que TinyCAD puede acceder, incluidos los archivos que crea. Para llevar un conjunto de dibujos existente a un proyecto nuevo de Drive, descarga los archivos en tu computadora y suéltalos en **Archivos (Files)**. Consulta [Límites del acceso a la nube](../Cloud-storage/#which-files-can-tinycad-access).

### Edición Workspace
{: #workspace-edition}

Los proyectos de Workspace usan el sistema de archivos del servidor configurado, no una conexión a Google Drive, OneDrive o Dropbox. Abre o crea una carpeta de proyecto con el selector de proyectos de Workspace.

Usa el menú **Configuración (Settings)** de la barra de herramientas para elegir **Al iniciar, volver a abrir el proyecto reciente (At startup, reopen the recent project)** o **Al iniciar, abrir un diseño en blanco (At startup, open a blank design)**.

### Volver a un proyecto
{: #return-to-a-project}

En **Archivos (Files)**, selecciona un dibujo existente o usa **Archivo nuevo → Esquema (.dsn) (New File → Schematic (.dsn))** para empezar uno. Usa **Proyectos recientes (Recent projects)** en la página de bienvenida o en el menú **Archivo (File)** para volver a abrir un proyecto. En estas listas, los dibujos abiertos dentro de un proyecto se representan mediante el proyecto. La página de bienvenida y el menú Archivo también muestran los dibujos independientes recientes. En el modo Proyecto, puedes usar **Abrir carpeta de proyecto… (Open Project Folder…)** en la barra de herramientas izquierda para cambiar de proyecto.

**Archivo → Abrir (File → Open)** sigue disponible mientras hay un proyecto abierto. Los archivos del proyecto se abren en sus pestañas; los archivos externos se abren en otra ventana de TinyCAD o en otra pestaña del navegador, sin cerrar el proyecto. **Abrir recientes (Open Recent)** sigue la misma regla en las ediciones de navegador, Desktop y Workspace.

Antes de abrir otra carpeta de proyecto, guarda o cierra los archivos que tengan cambios sin guardar. TinyCAD impide el cambio mientras haya trabajo sin guardar abierto. Si el cambio se realiza correctamente, se cierran los archivos anteriores y se restauran las pestañas del nuevo proyecto si ya lo habías abierto antes.

Usa **Cerrar proyecto (Close project)** en la barra de herramientas izquierda para volver al editor de dibujos individuales. Guarda los archivos que quieras conservar antes de cerrar el proyecto.

### Recorrido en vídeo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Abre el amplificador incluido como proyecto, cambia entre su esquema y README y, después, cierra el proyecto." %}


## El espacio de trabajo del proyecto
{: #the-project-workspace}

![TinyCAD Desktop con el árbol de archivos del proyecto a la izquierda y las pestañas de archivo del amplificador y README sobre el editor](/v4/Images/projects/workspace.png)

*Archivos muestra todo el contenido de la carpeta del proyecto. Las pestañas de la parte superior muestran los archivos que tienes abiertos.*

La barra de herramientas izquierda permite cambiar entre estas vistas.

| Botón | Qué abre |
| --- | --- |
| **Archivos (Files)** | El árbol de carpetas del proyecto |
| **Git** | [Control de versiones](../Project-Source-Control/) en Desktop |
| **Bibliotecas (Libraries)** | El explorador de bibliotecas de símbolos, incluidas las bibliotecas personalizadas del proyecto |
| **Jerarquía (Hierarchy)** | La [jerarquía](../Hierarchical-Designs/) del dibujo activo y el selector **Archivos de diseños secundarios (Child Design files)**. Usa **+** en el encabezado del selector para [añadir una hoja de símbolos](../Hierarchical-Designs/#create-a-child-drawing). |

Las pestañas de archivo sobre el editor permiten cambiar entre los archivos abiertos. Las pestañas de hoja debajo de un esquema permiten cambiar entre las hojas de ese archivo. Un punto en una pestaña de archivo indica que hay cambios sin guardar. **Guardar (Save)** guarda el archivo activo. Usa **Guardar todo (Save All)** a la derecha de las pestañas de archivo para guardar los cambios de todos los archivos abiertos del proyecto.

## Panel Archivos
{: #files-panel}

Despliega las carpetas con las flechas junto a sus nombres. Haz clic en un archivo para obtener una vista previa. Otro archivo puede sustituir esa vista previa hasta que edites el archivo o hagas doble clic en él para mantener abierta su pestaña. Haz clic con el botón derecho en una pestaña para ver comandos como **Fijar (Pin)**, **Cerrar todos menos este (Close All but This)** y **Cerrar todo (Close All)**.

- **Archivo nuevo (New File)** crea un esquema, una biblioteca de símbolos, un archivo de texto u otro tipo de archivo compatible. **Carpeta nueva (New Folder)** crea una subcarpeta.
- Haz clic con el botón derecho en un archivo o una carpeta para ver comandos como **Cambiar nombre (Rename)**, **Cortar (Cut)**, **Copiar (Copy)**, **Pegar (Paste)** y **Eliminar (Delete)**. En Desktop, usa **Mostrar en el Explorador de archivos (Reveal in File Explorer)**, **Mostrar en Finder (Reveal in Finder)** o **Mostrar en el administrador de archivos (Reveal in File Manager)** para abrir la ubicación de un elemento. En el almacenamiento en la nube del navegador, haz clic con el botón derecho en un archivo y elige **Descargar (Download)** para guardar una copia local.
- Abre archivos PDF e imágenes junto al dibujo como referencia. Los archivos Markdown tienen pestañas **Vista previa (Preview)** y **Código fuente (Source)**. Los archivos CSV se abren en la vista **Tabla (Table)** y tienen una pestaña **Texto (Text)** para editarlos.
- Usa **Actualizar archivos (Refresh files)** si el árbol no ha detectado un cambio realizado fuera de TinyCAD.

### Añadir archivos arrastrándolos y soltándolos
{: #add-files-by-dragging-and-dropping}

1. Abre un proyecto y selecciona **Archivos (Files)** en su barra de herramientas izquierda.
2. En el administrador de archivos de tu computadora, selecciona uno o más archivos.
3. Suéltalos sobre la fila de una carpeta para copiarlos en esa carpeta, o en un espacio vacío del panel **Archivos (Files)** para copiarlos en la carpeta de nivel superior del proyecto. El destino se resalta mientras arrastras el elemento sobre él.

TinyCAD mantiene los archivos originales en su ubicación. Para copiar el contenido de una carpeta local, primero crea el destino en **Archivos (Files)**; después, abre la carpeta local y arrastra sus archivos. Para **mover** un archivo que ya esté en el proyecto, arrastra su fila dentro del panel **Archivos (Files)** hasta la carpeta de destino.

## Generar una lista de materiales
{: #generate-a-bill-of-materials}

Genera una [lista de materiales](../Bill-Of-Materials/#project-mode) a partir del esquema activo para abrir una pestaña CSV independiente y sin guardar. La lista de materiales de un esquema principal incluye piezas de los dibujos vinculados. Guarda el CSV para conservarlo en el proyecto y guarda el esquema para conservar la configuración de sus columnas.

## Bibliotecas del proyecto
{: #project-libraries}

Mantén los archivos `.tclib` compartidos dentro de la carpeta del proyecto para que puedan acompañar a los dibujos. En **Archivos (Files)**, haz clic con el botón derecho en una biblioteca y elige **Añadir a bibliotecas personalizadas (Add to Custom Libraries)**. También puedes abrir **Bibliotecas → Mis bibliotecas (Libraries → My Libraries)** y usar el comando para añadir una biblioteca. El selector de archivos se abre en la carpeta del proyecto.

TinyCAD registra la lista de bibliotecas personalizadas del proyecto en su archivo `.tcproject`. Guarda la lista inicial cuando editas el proyecto por primera vez y escribe los cambios cuando añades o quitas explícitamente una biblioteca. Las bibliotecas del proyecto se registran con rutas relativas; por tanto, conserva la misma estructura de carpetas al compartir el proyecto. Consulta [Bibliotecas personalizadas](../Custom-symbol-libraries/).
