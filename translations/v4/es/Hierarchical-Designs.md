---
layout: default
---
# Reutilizar circuitos y reparar enlaces
{: #reuse-circuits-and-repair-links}

Un esquema jerárquico permite dibujar un circuito una sola vez, guardarlo en su propio archivo y usarlo como bloque en otro esquema. El **padre** es el dibujo que muestra el bloque y los cables que lo rodean. El **hijo** es el archivo enlazado que contiene los componentes y cables dentro de ese bloque. Los pines del bloque definen a qué conexiones del hijo puede conectar el padre.

La jerarquía de varios archivos, el panel **Jerarquía (Hierarchy)** y **Archivos de diseño hijo (Child Design files)** están disponibles en [modo Proyecto](../Projects/) en **TinyCAD v4 Desktop**, la edición Workspace respaldada por el sistema de archivos, y **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox**. La edición del navegador con archivos locales admite [varias hojas](../Multiple-Sheet-Drawings/) en un mismo dibujo.

## Qué ofrece una jerarquía
{: #what-a-hierarchy-gives-you}

En el ejemplo del amplificador estéreo, el padre muestra las dos rutas de audio. Cada ruta pasa por un bloque **MONO AMP**. Ambos bloques, **U1** y **U2**, apuntan a `Mono amplifier.dsn`. La entrada izquierda está conectada a U1 y la entrada derecha a U2. Si cambias el valor de una resistencia en el dibujo mono, ambos canales usan el valor actualizado. Sus señales de audio siguen los cables independientes dibujados en el padre. Un tercer bloque, **U3**, enlaza con un dibujo independiente de la fuente de alimentación y alimenta ambos canales.

![Esquema estéreo con dos bloques MONO AMP y el panel Jerarquía, que muestra Mono amplifier.dsn dos veces, como U1 y U2](/v4/Images/projects/hierarchy.png)

*El padre muestra el sistema completo. El árbol de jerarquía identifica cada dibujo enlazado. El **+** del encabezado **Archivos de diseño hijo (Child Design files)** añade una hoja de símbolos al dibujo activo.*

Cuando TinyCAD genera una lista de conexiones a partir del padre, sigue los enlaces e incluye los componentes hijo de cada instancia. Un pin llamado `IN` en el símbolo hijo conecta el cable del padre en ese pin con la red hijo etiquetada como `IN`. Un hijo puede enlazar a otro hijo de la misma manera cuando se necesita otro nivel de detalle.

## Cuándo utilizarlo
{: #when-to-use-it}

| Si necesitas… | Utiliza… |
| --- | --- |
| Distribuir un circuito en varias páginas | [Varias hojas](../Multiple-Sheet-Drawings/) en un mismo dibujo. Las etiquetas con nombres coincidentes se conectan entre esas hojas. |
| Mantener juntos varios dibujos independientes | Una carpeta de proyecto con dibujos normales. Cada dibujo se puede abrir y editar por separado. |
| Repetir el mismo circuito o mostrar un subsistema como bloque | Un diseño jerárquico. Asigna al subsistema su propio dibujo y define sus conexiones con pines con nombre. |

La jerarquía es adecuada para canales repetidos de amplificador, sensor o controlador. También resulta útil para subsistemas únicos, como una fuente de alimentación, cuando es más fácil leer un dibujo de nivel superior si los detalles del circuito están en otro dibujo. Puedes combinar dibujos de varias hojas con una jerarquía de varios archivos. Tanto los dibujos padre como los hijo pueden tener varias hojas de esquema. Por ejemplo, un padre puede colocar circuitos de sensores enlazados en una hoja Entradas y una fuente de alimentación enlazada en una hoja Alimentación. Cada hijo puede utilizar varias hojas para su propio circuito.

## Crear un dibujo hijo
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Generar un subbloque reutilizable**

Pide al asistente que dibuje el circuito en un esquema hijo y etiquete sus conexiones. Haz coincidir esas etiquetas con los pines que añadas al símbolo jerárquico.

[Conectar el asistente de IA](../AI-Setup/)
[Crear y reutilizar un subbloque](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Abre o crea el esquema hijo dentro de la carpeta del proyecto. Dibuja el circuito en sus hojas de esquema normales.
2. Abre el panel **Jerarquía (Hierarchy)** y selecciona **+** en el encabezado **Archivos de diseño hijo (Child Design files)**. La información sobre herramientas dice **Añadir símbolo jerárquico (Add Hierarchical Symbol)**. El botón solo aparece cuando el dibujo activo no tiene una hoja de símbolos. TinyCAD añade una hoja **Símbolo jerárquico (Hierarchical Symbol)** al inicio del dibujo.
3. En esa primera hoja, dibuja el contorno del bloque y añade un pin por cada conexión que necesite el padre. Asigna a cada pin un nombre claro, como `IN`, `OUT` o `VCC`.
4. En las hojas de esquema normales del hijo, añade una [etiqueta de red](../Labels/) con el mismo nombre a cada conexión de circuito correspondiente. Haz coincidir el **nombre** del pin con la etiqueta de red, incluida la ortografía y las mayúsculas y minúsculas. Usa **Guardar (Save)** para que TinyCAD pueda enlazar el archivo hijo.

La hoja de símbolos define lo que ve el padre. Las hojas de esquema normales definen el contenido eléctrico del bloque. Una modificación del circuito hijo se aplica a cada instancia. Las señales de una instancia solo se conectan a las de otra instancia a través de las conexiones reales del circuito.

![Hoja Símbolo jerárquico de Mono amplifier.dsn, que muestra el bloque amplificador y sus pines con nombre](/v4/Images/projects/child-symbol.png)

*La hoja Símbolo jerárquico define los pines y el gráfico que aparecen en el padre. La otra hoja de esquema contiene los componentes y los cables.*

## Colocar el hijo en un padre
{: #place-the-child-in-a-parent}

1. Abre el dibujo padre y selecciona la hoja de esquema donde quieras colocar el bloque.
2. Selecciona **Jerarquía (Hierarchy)** en la barra de herramientas izquierda. En **Archivos de diseño hijo (Child Design files)**, selecciona el nombre de archivo del hijo para ver una vista previa de su símbolo.
3. Arrastra la vista previa al esquema. También puedes hacer clic en la vista previa y luego hacer clic en el esquema para colocar el símbolo. En **Archivos (Files)**, otra opción es hacer clic con el botón derecho en el dibujo hijo y elegir **Insertar como símbolo jerárquico (Insert as Hierarchical Symbol)**.
4. Conecta los pines del nuevo símbolo al circuito padre y guarda. Coloca una segunda instancia si necesitas otra copia del mismo circuito. Conecta cada instancia a las redes correspondientes.

TinyCAD guarda cada enlace con una ruta relativa al dibujo padre y lo resuelve dentro de la carpeta del proyecto. Para mover o compartir el diseño, copia la carpeta del proyecto completa y conserva su estructura interna de carpetas.

## Explorar la jerarquía
{: #browse-the-hierarchy}

Selecciona un dibujo y abre **Jerarquía (Hierarchy)** para ver el árbol o los árboles que lo contienen. Expande una fila para ver sus hijos y haz clic en un nombre de archivo para abrir ese dibujo. En el esquema padre, haz doble clic en un símbolo jerárquico para abrir el dibujo enlazado en su hoja de circuito. Si un hijo se utiliza dos veces, aparece dos veces con sus referencias independientes. **Buscar en la jerarquía (Search hierarchy)** filtra el árbol por nombre de archivo, ruta o referencia, y también filtra **Archivos de diseño hijo (Child Design files)** por nombre o ruta. Borra la búsqueda para volver a ver todas las entradas.

El árbol incluye los cambios de dibujos que siguen abiertos y sin guardar. TinyCAD analiza los dibujos del proyecto y reutiliza su índice para los archivos que no han cambiado. En Desktop, el análisis omite las rutas ignoradas por `.gitignore`. Usa **Actualizar jerarquía (Refresh hierarchy)** después de realizar cambios fuera de TinyCAD. Si el panel indica que se alcanzó el límite de análisis, abre una carpeta de proyecto más pequeña que contenga los dibujos pertinentes.

## Actualizar símbolos y reparar enlaces
{: #update-symbols-and-repair-links}

TinyCAD vuelve a cargar los símbolos enlazados al abrir el padre. Después de editar la hoja de símbolos de un hijo, guarda el hijo y comprueba el padre. Para actualizar una instancia en un padre abierto, haz clic con el botón derecho en ella y elige **Volver a cargar el esquema enlazado (Reload Linked Schematic)**. Si has movido, cambiado de nombre o quitado un pin, verifica que los cables del padre sigan conectados a los pines previstos y que las etiquetas del hijo coincidan.

| Lo que ves | Qué comprobar |
| --- | --- |
| Un **?** en lugar de un símbolo | Es posible que falte el archivo enlazado, que no se pueda leer o que se haya quitado su hoja de símbolos jerárquicos. Restaura el archivo o su hoja de símbolos, o haz clic con el botón derecho en el bloque y elige **Cambiar esquema enlazado… (Change Linked Schematic…)** para seleccionar el dibujo correcto. |
| **Ciclo detectado (Cycle detected)** en el árbol | Un enlace vuelve a un dibujo que ya está en esa rama. El árbol se detiene en ese enlace. Quita o sustituye un enlace para romper el ciclo. Es válido utilizar el mismo hijo en dos ramas distintas. |
| Un pin jerárquico no tiene una etiqueta coincidente | Comprueba el nombre del pin en la hoja de símbolos y la etiqueta en la red del circuito hijo. |

Consulta los errores de enlace en el panel **Jerarquía (Hierarchy)**. En Desktop, también puedes ejecutar [Comprobación de reglas de diseño](../Design-Rules-Check/) desde el padre para encontrar enlaces sin resolver y puertos sin correspondencia. [Generar lista de conexiones](../Generate-Netlist/) se detiene si hay un enlace sin resolver. Corrige los problemas indicados antes de volver a generar la lista de conexiones.

## Probar el proyecto del amplificador estéreo
{: #try-the-stereo-amplifier-project}

Abre [Ejemplos incluidos](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) en Desktop, Workspace o un proveedor de nube conectado en el navegador. Elige **Electrónica → Amplificador de auriculares estéreo con transistores → Abrir proyecto**. TinyCAD copia el ejemplo a una carpeta de proyecto y abre el esquema estéreo.

En **Jerarquía (Hierarchy)**, expande **Stereo amplifier.dsn**. Las referencias **U1** y **U2** abren **Mono amplifier.dsn**, mientras que **U3** abre **Power supply.dsn**. Compara el cableado izquierdo y derecho en el padre para ver cómo un único diseño hijo sirve a dos canales independientes.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Haz doble clic en un bloque de amplificador mono para abrir su circuito, busca U2 en el árbol y, a continuación, usa el botón más de Archivos de diseño hijo para añadir una hoja de símbolos a un dibujo nuevo." %}

Antes de enviar el diseño, [prueba una copia del proyecto completo](../Share-projects/).
