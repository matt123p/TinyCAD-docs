---
layout: default
---
# Bibliotecas de símbolos personalizadas
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[Añadir símbolos a bibliotecas con AI](../AI-Assistant/#build-a-reusable-library)

Abra una biblioteca personalizada para editarla e indique al asistente de TinyCAD qué componentes y encapsulados debe añadir. Suba sus hojas de datos o pídale que los busque mediante una conexión de ChatGPT con acceso a la web. Revise los símbolos generados y, a continuación, guarde la biblioteca.

</aside>

Esta página trata las tareas relacionadas con las bibliotecas: añadir bibliotecas a TinyCAD, abrirlas
para editarlas, crear archivos de biblioteca nuevos y realizar acciones sencillas de
gestión de símbolos, como añadir, duplicar, cambiar el nombre y eliminar.

Para explorar bibliotecas y colocar símbolos en un dibujo, consulte [Uso de bibliotecas
de símbolos](../Using-Symbol-Libraries/). Para dibujar o modificar el símbolo
en sí, incluidos los pines y las propiedades del símbolo, consulte [Edición de un
símbolo](../Editing-a-Symbol/).

Los archivos de biblioteca utilizan la extensión `.tclib` y pueden almacenarse en el ordenador o,
con una conexión a la nube, en Google Drive, Microsoft OneDrive o Dropbox. Las bibliotecas de OneDrive y Dropbox deben estar dentro de la carpeta de aplicaciones específica de TinyCAD. Son compatibles entre
la versión de escritorio de TinyCAD y la versión para navegador.

También puede cargar bibliotecas creadas con la versión heredada v3 de TinyCAD.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

#### Abrir una biblioteca existente desde un archivo local
{: #open-an-existing-library-from-a-local-file}

1. Abra otra pestaña/ventana de TinyCAD web.
2. Use **Abrir** para abrir un archivo de biblioteca `.tclib`.
3. Mantenga esa pestaña abierta mientras trabaja con la biblioteca.

Una vez abierta la biblioteca, puede explorarla o arrastrar símbolos desde esa ventana hasta
el dibujo, o editar las definiciones de símbolos de la biblioteca.

#### Hacer que una biblioteca de OneDrive o Dropbox esté disponible
{: #make-a-onedrive-or-dropbox-library-available}

Conecte el proveedor desde el menú de la cuenta. Copie el archivo `.tclib` en la carpeta de aplicaciones específica de TinyCAD o en una subcarpeta del proyecto y, a continuación, ábralo con **Archivo → Abrir**. No se puede acceder a las bibliotecas que estén fuera de la carpeta de aplicaciones. Para obtener información sobre las listas de bibliotecas específicas de cada proyecto, consulte [Proyectos](../Projects/).

#### Hacer que una biblioteca de Google Drive esté disponible
{: #make-a-google-drive-library-available}

Si ya tiene bibliotecas creadas con TinyCAD de escritorio, conceda a TinyCAD web
acceso a cada una de ellas:

1. En Google Drive, haga clic con el botón derecho en el archivo `.tclib`.
2. Elija **Abrir con -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Repita este proceso para **cada** biblioteca que quiera tener disponible.

Esta acción abre la biblioteca para editarla. Si solo necesita acceder a ella, puede
cerrar esa pestaña/ventana después.

**Nota:** A veces, Google Drive puede distinguir entre mayúsculas y minúsculas. Si `TinyCAD`
no aparece en **Abrir con**, asegúrese de que `.tclib` esté en minúsculas.

De vuelta en la sesión de dibujo:

1. Abra **Mis bibliotecas**.
2. Haga clic en **Actualizar**, junto a **Mis bibliotecas**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Después de actualizar, se mostrarán las bibliotecas:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Puede explorar las bibliotecas desplegándolas:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Crear una biblioteca nueva
{: #creating-a-new-library}

Use la opción de menú **Nueva biblioteca personalizada**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Editar una biblioteca
{: #edit-a-library}

Edite una biblioteca existente abriéndola en TinyCAD web con el botón **Editar** de la biblioteca.

### Aplicación de escritorio
{: #desktop-app}

#### Añadir o quitar bibliotecas
{: #add-or-remove-libraries}

Para poder utilizar símbolos de una biblioteca, primero hay que añadirla a la
lista de bibliotecas en **Mis bibliotecas**.

![Panel lateral de Mis bibliotecas](/v4/Images/media/image9.png)

Para añadir una biblioteca a esta lista, haga clic en **Añadir**. Aparecerá un cuadro de diálogo de selección de archivos.
Seleccione un archivo de biblioteca con la extensión `.tclib`.

Para quitar una biblioteca de la lista, haga clic en el icono de edición de la biblioteca para abrir
el cuadro de diálogo de la biblioteca y, a continuación, haga clic en **Quitar**. Esto no elimina el archivo, sino que
solo lo quita de la lista.

#### Editar una biblioteca
{: #edit-a-library-1}

Use el cuadro de diálogo de edición de bibliotecas para seleccionar la biblioteca y haga clic en **Editar**. Se abrirá una nueva
ventana con una vista en miniatura de la biblioteca.

![Editor de bibliotecas que muestra miniaturas de símbolos](/v4/Images/media/image10.png)

Use la ventana de edición de bibliotecas para:

- Ver miniaturas de los símbolos de la biblioteca
- Añadir símbolos nuevos a la biblioteca
- Eliminar, duplicar y cambiar el nombre de los símbolos de la biblioteca
- Editar los gráficos, los pines, los nombres y los atributos de un símbolo
- Mover símbolos de una biblioteca a otra

Seleccione un símbolo haciendo clic en él. Una vez seleccionado, puede editarlo en la ventana
principal o usar los controles para duplicarlo o eliminarlo.

Cuando termine de editar la biblioteca, guárdela con los comandos habituales **Guardar**
o **Guardar como**.

Para conocer el flujo de trabajo de edición de símbolos, consulte [Edición de un símbolo](../Editing-a-Symbol/).

#### Crear una biblioteca de símbolos nueva
{: #creating-a-new-symbol-library}

Use el botón **Nuevo** del panel de bibliotecas. Se abrirá una ventana nueva con una
biblioteca vacía.

</div>

- Volver a [Símbolos y bibliotecas](../Symbols-and-Libraries/)
- Volver a [Contenido de v4](../CONTENTS/)
