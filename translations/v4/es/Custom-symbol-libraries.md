---
layout: default
---
# Añadir y crear bibliotecas personalizadas
{: #add-and-create-custom-libraries}

Esta página trata las tareas relacionadas con las bibliotecas: añadir bibliotecas a TinyCAD, abrirlas para editarlas, crear archivos de biblioteca nuevos y realizar acciones sencillas de gestión de símbolos, como añadir, duplicar, cambiar el nombre y eliminar.

Para explorar bibliotecas y colocar símbolos en un dibujo, consulta [Uso de las bibliotecas de símbolos](../Using-Symbol-Libraries/). Para dibujar o modificar el símbolo en sí, incluidos los pines y las propiedades del símbolo, consulta [Edición de un símbolo](../Editing-a-Symbol/).

Los archivos de biblioteca usan la extensión `.tclib` y pueden almacenarse en tu equipo o, con una conexión a la nube, en Google Drive, Microsoft OneDrive o Dropbox. Las bibliotecas de OneDrive y Dropbox deben estar dentro de la carpeta de aplicación dedicada de TinyCAD. Son compatibles tanto con la versión de escritorio de TinyCAD como con la versión del navegador.

También puedes cargar bibliotecas creadas con la versión heredada v3 de TinyCAD.

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Genera símbolos para tu biblioteca**

Abre una biblioteca personalizada y adjunta las hojas de datos de los componentes. Pide al asistente que añada símbolos editables en lotes pequeños para que puedas comprobar cada encapsulado y número de pin.

[Conectar el asistente de IA](../AI-Setup/)
[Añadir símbolos a una biblioteca](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

#### Abrir una biblioteca existente desde un archivo local
{: #open-an-existing-library-from-a-local-file}

1. Abre otra pestaña o ventana de TinyCAD web.
2. Usa **Abrir** para abrir un archivo de biblioteca `.tclib`.
3. Mantén esa pestaña abierta mientras trabajas con la biblioteca.

Una vez abierta la biblioteca, puedes explorar los símbolos o arrastrarlos desde esa ventana hasta el dibujo, o editar las definiciones de los símbolos en la biblioteca.

#### Hacer que una biblioteca de OneDrive o Dropbox esté disponible
{: #make-a-onedrive-or-dropbox-library-available}

Conecta el proveedor desde el menú de la cuenta. Copia el archivo `.tclib` en la carpeta de aplicación dedicada de TinyCAD o en una subcarpeta del proyecto; después, ábrelo con **Archivo → Abrir**. No se puede acceder a las bibliotecas que estén fuera de la carpeta de la aplicación. Para consultar las listas de bibliotecas específicas de cada proyecto, consulta [Proyectos](../Projects/).

#### Hacer que una biblioteca de Google Drive esté disponible
{: #make-a-google-drive-library-available}

Si ya tienes bibliotecas creadas con TinyCAD de escritorio, concede a TinyCAD web acceso a cada una:

1. En Google Drive, haz clic con el botón derecho en el archivo `.tclib`.
2. Elige **Abrir con -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Repite este proceso con **todas** las bibliotecas que quieras tener disponibles.

Esta acción abre la biblioteca para editarla. Si solo necesitas acceder a ella, puedes cerrar esa pestaña o ventana después.

**Nota:** Google Drive puede distinguir entre mayúsculas y minúsculas en algunas ocasiones. Si `TinyCAD` no aparece en **Abrir con**, asegúrate de que `.tclib` esté en minúsculas.

De vuelta en la sesión de dibujo:

1. Abre **Mis bibliotecas**.
2. Haz clic en **Actualizar**, junto a **Mis bibliotecas**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Tras actualizar, se mostrarán las bibliotecas:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Puedes explorar las bibliotecas expandiéndolas:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Crear una biblioteca nueva
{: #creating-a-new-library}

Usa la opción de menú **Nueva biblioteca personalizada**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Editar una biblioteca
{: #edit-a-library}

Edita una biblioteca existente abriéndola en TinyCAD web mediante el botón **Editar** de la biblioteca.

### Aplicación de escritorio
{: #desktop-app}

#### Añadir o quitar bibliotecas
{: #add-or-remove-libraries}

Antes de poder usar símbolos de una biblioteca, hay que añadirla a la lista de bibliotecas, en **Mis bibliotecas**.

![Panel lateral de Mis bibliotecas](/v4/Images/media/image9.png)

Para añadir una biblioteca a esta lista, haz clic en **Añadir**. Aparecerá un cuadro de selección de archivos. Selecciona un archivo de biblioteca con la extensión `.tclib`.

Para quitar una biblioteca de la lista, haz clic en el icono de edición de la biblioteca para abrir el cuadro de diálogo de la biblioteca y, después, haz clic en **Quitar**. Esto no elimina el archivo; solo lo quita de la lista.

#### Editar una biblioteca
{: #edit-a-library-1}

Usa el cuadro de diálogo de edición de bibliotecas para seleccionar la biblioteca y haz clic en **Editar**. Se abrirá una ventana nueva con una vista en miniatura de la biblioteca.

![Editor de bibliotecas que muestra miniaturas de símbolos](/v4/Images/media/image10.png)

Usa la ventana de edición de bibliotecas para:

- Ver miniaturas de los símbolos de la biblioteca
- Añadir símbolos nuevos a la biblioteca
- Eliminar, duplicar y cambiar el nombre de los símbolos de la biblioteca
- Editar los gráficos, pines, nombres y atributos de un símbolo
- Mover símbolos de una biblioteca a otra

Selecciona un símbolo haciendo clic en él. Una vez seleccionado, puedes editarlo en la ventana principal o usar los controles para duplicarlo o eliminarlo.

Cuando termines de editar la biblioteca, guárdala con los comandos habituales **Guardar** o **Guardar como**.

Para conocer el flujo de trabajo de edición de símbolos, consulta [Edición de un símbolo](../Editing-a-Symbol/).

#### Crear una biblioteca de símbolos nueva
{: #creating-a-new-symbol-library}

Usa el botón **Nuevo** del panel de bibliotecas. Se abrirá una ventana nueva con una biblioteca vacía.

</div>

[Añadir la biblioteca a un proyecto](../Projects/#project-libraries) para compartirla con el dibujo. En Desktop, [organiza la lista de bibliotecas en carpetas](../Library-Folders/).
