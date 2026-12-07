---
layout: default
---
# Diseños jerárquicos
{: #hierarchical-designs}

Un esquema jerárquico permite dibujar un circuito una vez, guardarlo en su propio archivo y usarlo como bloque en otro esquema. El **padre** es el dibujo que muestra el bloque y los cables que lo rodean. El **hijo** es el archivo vinculado que contiene los componentes y los cables dentro de ese bloque. Los pines del bloque definen a qué conexiones del hijo puede conectar cables el padre.

La jerarquía de varios archivos, el panel **Jerarquía** y los **archivos de diseño hijo** están disponibles en [modo Proyecto](../Projects/) en **TinyCAD v4 Desktop**, la edición Workspace respaldada por el sistema de archivos, y **TinyCAD Web con Google Drive, Microsoft OneDrive o Dropbox**. La edición del navegador con archivos locales admite [varias hojas](../Multiple-Sheet-Drawings/) en un solo dibujo.

## Qué ofrece una jerarquía
{: #what-a-hierarchy-gives-you}

En el ejemplo del amplificador estéreo, el padre muestra las dos rutas de audio. Cada ruta pasa por un bloque **MONO AMP**. Ambos bloques, **U1** y **U2**, apuntan a `Mono amplifier.dsn`. La entrada izquierda está conectada a U1 y la entrada derecha a U2. Si cambia el valor de una resistencia en el dibujo mono, ambos canales usan el valor actualizado. Sus señales de audio siguen los cables independientes dibujados en el padre. Un tercer bloque, **U3**, está vinculado a un dibujo independiente de la fuente de alimentación y alimenta ambos canales.

![Esquema estéreo con dos bloques MONO AMP y el panel Jerarquía, que muestra Mono amplifier.dsn dos veces como U1 y U2](/v4/Images/projects/hierarchy.png)

*El padre muestra todo el sistema. El árbol de jerarquía identifica cada dibujo vinculado. El **+** del encabezado **archivos de diseño hijo** añade una hoja de símbolos al dibujo activo.*


Cuando TinyCAD genera una lista de redes a partir del padre, sigue los vínculos e incluye los componentes del hijo para cada instancia. Un pin llamado `IN` en el símbolo hijo conecta el cable del padre en ese pin con la red del hijo etiquetada `IN`. Un hijo puede vincularse a otro hijo del mismo modo cuando se necesita otro nivel de detalle.

## Cuándo usarlo
{: #when-to-use-it}

| Si necesita… | Use… |
| --- | --- |
| Distribuir un circuito en varias páginas | [Varias hojas](../Multiple-Sheet-Drawings/) en un dibujo. Las etiquetas con nombres coincidentes conectan esas hojas entre sí. |
| Mantener juntos varios dibujos independientes | Una carpeta de proyecto con dibujos normales. Cada dibujo se puede abrir y editar por separado. |
| Repetir el mismo circuito o mostrar un subsistema como bloque | Un diseño jerárquico. Asigne al subsistema su propio dibujo y defina sus conexiones con pines con nombre. |

La jerarquía funciona bien con canales repetidos de amplificadores, sensores o controladores. También resulta útil para subsistemas únicos, como una fuente de alimentación, cuando un dibujo de nivel superior es más fácil de leer si los detalles del circuito están en otro dibujo. Puede combinar dibujos de varias hojas con una jerarquía de varios archivos. Tanto los dibujos padre como los hijos pueden tener varias hojas de esquema. Por ejemplo, un padre puede colocar circuitos de sensores vinculados en una hoja Inputs y una fuente de alimentación vinculada en una hoja Power. Cada hijo puede utilizar varias hojas para su propio circuito.

## Crear un dibujo hijo
{: #create-a-child-drawing}

1. Abra o cree el esquema del hijo dentro de la carpeta del proyecto. Dibuje el circuito en sus hojas de esquema normales.
2. Abra el panel **Jerarquía** y seleccione **+** en el encabezado **archivos de diseño hijo**. Su descripción emergente es **Añadir símbolo jerárquico** (Add Hierarchical Symbol). El botón aparece solo cuando el dibujo activo no tiene una hoja de símbolos. TinyCAD añade una hoja **Símbolo jerárquico** al principio del dibujo.
3. En esa primera hoja, dibuje un contorno para el bloque y añada un pin por cada conexión que necesite el padre. Asigne a cada pin un nombre claro, como `IN`, `OUT` o `VCC`.
4. En las hojas de esquema normales del hijo, añada una [etiqueta de red](../Labels/) con el mismo nombre a cada conexión correspondiente del circuito. Haga coincidir el **nombre** del pin con la etiqueta de red, incluidas la ortografía y las mayúsculas y minúsculas. Use **Guardar** para que TinyCAD pueda vincular el archivo hijo.

La hoja de símbolos define lo que ve el padre. Las hojas de esquema normales definen lo que hay eléctricamente dentro del bloque. Una modificación del circuito en el hijo se aplica a todas las instancias. Las señales de una instancia solo se conectan a las de otra instancia a través de las conexiones reales del circuito.

![La hoja Símbolo jerárquico de Mono amplifier.dsn, con el bloque amplificador y sus pines con nombre](/v4/Images/projects/child-symbol.png)

*La hoja Símbolo jerárquico define los pines y el diseño gráfico que aparecen en el padre. La otra hoja de esquema contiene los componentes y los cables.*

## Colocar el hijo en un padre
{: #place-the-child-in-a-parent}

1. Abra el dibujo padre y seleccione la hoja de esquema donde desea colocar el bloque.
2. Seleccione **Jerarquía** en la barra de herramientas izquierda. En **archivos de diseño hijo**, seleccione el nombre de archivo del hijo para ver la vista previa de su símbolo.
3. Arrastre la vista previa al esquema. También puede hacer clic en la vista previa y luego en el esquema para colocar el símbolo. En **Archivos**, otra opción es hacer clic con el botón derecho en el dibujo hijo y elegir **Insertar como símbolo jerárquico** (Insert as Hierarchical Symbol).
4. Conecte los pines del nuevo símbolo al circuito padre y guarde. Coloque una segunda instancia si necesita otra copia del mismo circuito. Conecte cada instancia a las redes que deba utilizar.

TinyCAD almacena cada vínculo en relación con el dibujo padre y lo resuelve dentro de la carpeta del proyecto. Para mover o compartir el diseño, copie toda la carpeta del proyecto y conserve su estructura interna de carpetas.

## Explorar la jerarquía
{: #browse-the-hierarchy}

Seleccione un dibujo y luego abra **Jerarquía** para ver el árbol o los árboles que lo contienen. Expanda una fila para ver sus hijos y haga clic en un nombre de archivo para abrir ese dibujo. En el esquema padre, haga doble clic en un símbolo jerárquico para abrir el dibujo vinculado en su hoja de circuito. Si un hijo se utiliza dos veces, aparece dos veces con sus referencias independientes. **Buscar jerarquía** filtra el árbol por nombre de archivo, ruta o referencia, y también filtra **archivos de diseño hijo** por nombre o ruta. Borre la búsqueda para volver a ver todas las entradas.

El árbol incluye los cambios de los dibujos que todavía están abiertos y sin guardar. TinyCAD analiza los dibujos del proyecto y reutiliza su índice para los archivos que no han cambiado. En Desktop, el análisis omite las rutas ignoradas por `.gitignore`. Use **Actualizar jerarquía** (Refresh hierarchy) después de realizar cambios fuera de TinyCAD. Si el panel indica que se alcanzó el límite de análisis, abra una carpeta de proyecto más pequeña que contenga los dibujos pertinentes.

## Actualizar símbolos y reparar vínculos
{: #update-symbols-and-repair-links}

TinyCAD vuelve a cargar los símbolos vinculados al abrir el padre. Después de editar la hoja de símbolos de un hijo, guárdelo y compruebe el padre. Para actualizar una instancia en un padre abierto, haga clic con el botón derecho en ella y elija **Volver a cargar esquema vinculado** (Reload Linked Schematic). Si movió, cambió de nombre o quitó un pin, compruebe que los cables del padre sigan conectados a los pines previstos y que las etiquetas del hijo coincidan.

| Lo que ve | Qué comprobar |
| --- | --- |
| Un **?** en lugar de un símbolo | Puede que falte el archivo vinculado o que no se pueda leer, o que se haya eliminado su hoja de símbolos jerárquicos. Restaure el archivo o su hoja de símbolos, o haga clic con el botón derecho en el bloque y elija **Cambiar esquema vinculado…** (Change Linked Schematic…) para seleccionar el dibujo correcto. |
| **Ciclo detectado** en el árbol | Un vínculo vuelve a un dibujo que ya está en esa rama. El árbol se detiene en ese vínculo. Quite o sustituya un vínculo para romper el ciclo. Es válido usar el mismo hijo en dos ramas independientes. |
| Un pin jerárquico no tiene una etiqueta coincidente | Compruebe el nombre del pin en la hoja de símbolos y la etiqueta en la red del circuito hijo. |

Consulte los errores de vínculo en el panel **Jerarquía**. En Desktop, también puede ejecutar [Comprobación de reglas de diseño](../Design-Rules-Check/) desde el padre para encontrar vínculos sin resolver y puertos que no coinciden. [Generar lista de redes](../Generate-Netlist/) se detiene si hay un vínculo sin resolver. Corrija los problemas indicados antes de volver a generar la lista de redes.

## Probar el proyecto del amplificador estéreo
{: #try-the-stereo-amplifier-project}

Abra [Ejemplos incluidos](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) en Desktop, Workspace o un proveedor de nube conectado desde el navegador. Elija **Electrónica → Amplificador estéreo de auriculares con transistores → Abrir proyecto**. TinyCAD copia el ejemplo en una carpeta de proyecto y abre el esquema estéreo.

En **Jerarquía**, expanda **Stereo amplifier.dsn**. Las referencias **U1** y **U2** abren ambas **Mono amplifier.dsn**, mientras que **U3** abre **Power supply.dsn**. Compare el cableado izquierdo y derecho en el padre para ver cómo un diseño hijo sirve a dos canales independientes.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Haga doble clic en un bloque de amplificador mono para abrir su circuito, busque U2 en el árbol y, a continuación, use el botón más de archivos de diseño hijo para añadir una hoja de símbolos a un dibujo nuevo." %}
