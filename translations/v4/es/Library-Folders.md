---
layout: default
---
# Organizar bibliotecas en carpetas
{: #organise-libraries-into-folders}

En **TinyCAD Desktop**, agrupa las bibliotecas en **Mis bibliotecas (My Libraries)** para que sea más fácil encontrarlas. Estos grupos organizan el selector. Para mover archivos de biblioteca junto con un diseño, consulta [bibliotecas del proyecto](../Projects/#project-libraries).

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

La versión de TinyCAD para navegador no admite carpetas de bibliotecas.

### Aplicación de escritorio
{: #desktop-app}

Las carpetas se guardan junto con la lista de bibliotecas, por lo que la estructura se conserva la próxima vez que abras TinyCAD.

Las carpetas de bibliotecas solo están disponibles en la aplicación de escritorio.

Los modos basados en navegador siguen mostrando Mis bibliotecas donde se admite, pero no permiten crear carpetas, agruparlas ni arrastrarlas y soltarlas.

![Mis bibliotecas en la aplicación de escritorio, con Componentes de circuito expandida, una carpeta Sensores y módulos vacía y bibliotecas Sin clasificar.](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### Qué puedes hacer
{: #what-you-can-do}

- Crear carpetas para agrupar bibliotecas relacionadas
- Cambiar el nombre de las carpetas
- Eliminar carpetas
- Reordenar carpetas arrastrándolas y soltándolas
- Mover bibliotecas entre carpetas arrastrándolas y soltándolas
- Añadir varios archivos de biblioteca existentes en una sola operación
- Añadir bibliotecas directamente a la carpeta seleccionada

Las bibliotecas que no están asignadas a una carpeta aparecen en la sección Sin clasificar.

#### Crear una carpeta
{: #create-a-folder}

1. Abre el panel Bibliotecas.
2. Cambia a Mis bibliotecas (My Libraries).
3. Selecciona el botón de carpeta en el encabezado del panel.
4. Escribe un nombre para la nueva carpeta, como `Project libraries`.
5. Elige **Añadir (Add)**.

![Cuadro de diálogo Crear carpeta con Bibliotecas del proyecto escrito y el botón Añadir listo para confirmar.](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

La nueva carpeta aparece en la lista de bibliotecas y se puede seleccionar de inmediato.

#### Seleccionar una carpeta
{: #select-a-folder}

Haz clic en una fila de carpeta para seleccionarla.

La carpeta seleccionada se utilizará al añadir bibliotecas existentes.

Si haces clic en una biblioteca, TinyCAD selecciona automáticamente la carpeta a la que pertenece. Así queda claro dónde se colocarán las bibliotecas que se añadan.

#### Añadir bibliotecas a una carpeta
{: #add-libraries-to-a-folder}

1. Selecciona la carpeta de destino en Mis bibliotecas (My Libraries).
2. Selecciona Añadir (Add).
3. Elige uno o varios archivos de biblioteca existentes.

Las bibliotecas seleccionadas se añaden a la carpeta seleccionada.

![Bibliotecas del proyecto seleccionadas en Mis bibliotecas, con un área de colocación vacía y el botón para añadir bibliotecas en el encabezado.](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

Si no seleccionas una carpeta personalizada, las bibliotecas se añaden a Sin clasificar.

#### Mover bibliotecas entre carpetas
{: #move-libraries-between-folders}

Arrastra una biblioteca desde su ubicación actual y suéltala en otra carpeta.

También puedes soltar una biblioteca en Sin clasificar para quitarla de una carpeta personalizada.

Si una carpeta está vacía, TinyCAD muestra un área de colocación para que puedas mover bibliotecas a ella.

![Interfaces de sensores movidas desde Sin clasificar a Sensores y módulos, con los controles para reordenar, cambiar el nombre y quitar visibles para la carpeta seleccionada.](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### Reordenar carpetas
{: #reorder-folders}

Las carpetas se pueden reordenar directamente en el panel.

1. Coloca el cursor sobre la carpeta que quieres mover.
2. Arrastra el controlador de reordenación.
3. Suelta la carpeta en la posición de destino.

El nuevo orden se guarda automáticamente.

#### Cambiar el nombre o eliminar una carpeta
{: #rename-or-delete-a-folder}

Los botones de acción de la carpeta aparecen al pasar el cursor sobre ella o seleccionarla.

- Selecciona **Cambiar nombre de carpeta (Rename folder)** (el icono del lápiz) para cambiar el nombre de la carpeta. Escribe el nuevo nombre y elige **Cambiar nombre (Rename)**.
- Selecciona **Quitar carpeta (Remove folder)** (el icono de la papelera) para quitar la carpeta. Confirma con **Eliminar (Delete)**.

![Cuadro de diálogo Cambiar nombre de carpeta, que cambia Sensores y módulos por Sensores y pantallas.](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

Al eliminar una carpeta, las bibliotecas que contiene se mueven a Sin clasificar. Los archivos de biblioteca no se eliminan de TinyCAD.

#### Bibliotecas sin clasificar
{: #unfiled-libraries}

Sin clasificar es la ubicación predeterminada para las bibliotecas que no están asignadas a una carpeta personalizada.

- Las bibliotecas nuevas se guardan en Sin clasificar si no hay ninguna carpeta personalizada seleccionada
- Las bibliotecas de una carpeta eliminada se mueven a Sin clasificar
- Puedes arrastrar bibliotecas desde Sin clasificar a cualquier carpeta personalizada

Si no hay carpetas personalizadas, TinyCAD muestra la lista de bibliotecas sin un encabezado Sin clasificar.

#### Notas
{: #notes}

- Los cambios en la organización de las carpetas se guardan con la configuración de bibliotecas guardada
- Se admite añadir varias bibliotecas a la vez al elegir archivos de biblioteca existentes
- El orden de las carpetas y las asignaciones de bibliotecas a carpetas se conservan entre sesiones

</div>

Para incluir los archivos reales con un dibujo, usa [bibliotecas del proyecto](../Projects/#project-libraries).
