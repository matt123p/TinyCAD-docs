---
layout: default
---
# Editor de listas de redes
{: #netlist-editor}

`Netlist Editor` es una nueva función de TinyCAD v4.

Usa esta función cuando quieras:

- ver cómo TinyCAD ha agrupado los cables y las etiquetas en redes
- encontrar dónde se utiliza una red en el dibujo
- asignar un tipo a una red
- cambiar el aspecto de un grupo de redes en el esquema

## Qué es la vista Lista de redes
{: #what-the-netlist-view-is}

`Netlist Editor` es una lista dinámica de las redes del dibujo.

Una red es una conexión eléctrica. TinyCAD la determina a partir de:

- cables
- pines
- etiquetas
- símbolos de alimentación

La lista es dinámica y se actualiza automáticamente mientras editas el esquema.

## Cómo abrirla
{: #how-to-open-it}

1. Mira el panel inferior del editor.
2. Si ves `Symbols`, usa el botón de modo y cambia a `Netlist`.

Si hay otro panel abierto porque hay algo seleccionado, primero quita la selección.

![Vista Lista de redes debajo del esquema del divisor, con la fila OUT resaltada](../Images/netlist-editor/netlist-overview.png)

En este ejemplo de divisor incluido, la fila `OUT` conecta `R1.2` con `R2.1`.
Al pasar el cursor sobre esa fila, se resalta la conexión en el dibujo.

## Qué significa cada columna
{: #what-each-column-means}

- `Net`: el nombre de la red o su número interno
- `Sheet`: la hoja donde se encontró el elemento principal de esa fila
- `Connections`: el número de conexiones de pines de esa red
- `Labels`: las etiquetas encontradas en esa red
- `Type`: el tipo de lista de redes asignado a esa red
- `Symbols`: los componentes y pines conectados a esa red

## Cómo usar la vista Lista de redes
{: #how-to-use-the-netlist-view}

### Buscar una red
{: #find-a-net}

Usa el cuadro de búsqueda para filtrar la lista.

Puedes buscar por:

- nombre de red
- nombre de hoja
- texto de etiqueta
- referencia de símbolo
- nombre de tipo

### Resaltar una red en el dibujo
{: #highlight-a-net-in-the-drawing}

Coloca el cursor sobre una fila.

TinyCAD resalta los elementos de la red correspondiente en el esquema para que puedas ver dónde está esa red.

### Ir a una red en el dibujo
{: #jump-to-a-net-in-the-drawing}

Haz clic en una fila.

TinyCAD va al elemento relacionado en la hoja correspondiente.

## Cómo asignar un tipo a una red
{: #how-to-assign-a-type-to-a-net}

Selecciona un cable en el esquema y usa **Wire Properties → Netlist type** (Propiedades del cable → Tipo de lista de redes) para cambiar el tipo de la red conectada. También puedes abrir la vista **Netlist** (Lista de redes) y usar la lista **Type** (Tipo) de la fila resaltada. Para crear un tipo con su propio estilo de cable, abre **Netlist Types** (Tipos de lista de redes) y define primero el estilo.

Un tipo de red es un conjunto reutilizable de estilos de dibujo. Asigna el mismo tipo a varias redes para darles el mismo aspecto. Al editar ese tipo, se actualizan todas las redes que lo usan. También puedes asignar a las redes de un tipo sus propios colores para las etiquetas y los símbolos de alimentación, o guardar notas como atributos. Los cambios de estilo modifican el aspecto del dibujo sin alterar sus conexiones eléctricas.

## Ejemplo: cambiar a verde y aumentar el grosor del cable OUT del divisor
{: #example--make-the-dividers-out-wire-green-and-thicker}

Abre el dibujo `divider` incluido desde **Open Example** (Abrir ejemplo) → **SPICE tutorial** (Tutorial de SPICE) y amplía el circuito. En el panel inferior, cambia de **Symbols** (Símbolos) a **Netlist** (Lista de redes). La etiqueta **OUT** identifica la red entre los pines **R1.2** y **R2.1**. Al principio, tiene el tipo `default` y el grosor de cable normal.

![Divisor antes de aplicar el estilo, con el cable OUT azul y fino entre R1 y R2](../Images/netlist-editor/netlist-wire-before.png)

### Crear el estilo de cable
{: #create-the-wire-style}

1. Haz clic en **Netlist Types** (Tipos de lista de redes), haz clic en **Add** (Añadir) y asigna el nombre `control` al tipo nuevo.
2. En la fila `control`, establece **Wire thickness** (Grosor del cable) en `4`. El valor `1` corresponde al grosor de línea normal. Pulsa **Tab** para confirmar el valor.
3. En la misma fila, haz clic en la celda **Wire colour** (Color del cable). Marca **Override colour** (Anular color) e introduce `007F5F` en el campo **Hex** para obtener el color verde. La vista previa muestra el cable con ambos ajustes.
4. Haz clic en **OK** en el selector de color. Comprueba la muestra verde y el valor del grosor en la fila `control` y, luego, haz clic en **OK** en **Netlist Types** (Tipos de lista de redes) para guardar el tipo.

![Selector de color del cable de control, con Override colour marcado y el cable verde visible en la vista previa](../Images/netlist-editor/netlist-wire-colour.png)

![Tipos de lista de redes, con la muestra verde de Wire colour y Wire thickness establecido en 4 en la fila control](../Images/netlist-editor/netlist-wire-type.png)

### Aplicar el estilo a OUT
{: #apply-the-style-to-out}

1. Haz clic en el cable justo encima de **R2** en el esquema. TinyCAD resalta la fila **OUT** en el panel **Netlist** (Lista de redes).
2. Abre la lista **Type** (Tipo) de la fila resaltada y elige `control`.
3. Haz clic en una zona vacía del esquema para quitar la selección. El cable entre **R1.2** y **R2.1** ahora es verde y más grueso. Elige `default` en la lista **Type** (Tipo) para restablecer el estilo normal del cable.

![Cable OUT seleccionado en el esquema y su fila resaltada en la lista de redes, con control seleccionado](../Images/netlist-editor/netlist-wire-assignment.png)

![Divisor después de aplicar el estilo, con el cable OUT verde y más grueso entre R1 y R2](../Images/netlist-editor/netlist-wire-after.png)

Usa **Save As** (Guardar como) para conservar tu copia editada del ejemplo.

### Ver el tutorial en vídeo
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Cambia a Netlist (Lista de redes), crea un estilo de cable verde y, luego, haz clic en el cable OUT para encontrar su fila y aplicarle el estilo." %}

## Qué puedes hacer en Tipos de lista de redes
{: #what-you-can-do-in-netlist-types}

En la ventana `Netlist Types` puedes:

- añadir un tipo nuevo
- duplicar un tipo existente
- cambiar el nombre de un tipo
- eliminar un tipo
- cambiar el color del cable
- cambiar el color de las etiquetas
- cambiar el color de los símbolos de alimentación
- cambiar el grosor del cable
- añadir tus propios atributos
- obtener una vista previa del resultado antes de guardarlo

## El tipo predeterminado
{: #the-default-type}

El tipo `default` tiene un nombre fijo y un grosor de cable de `1`. TinyCAD usa los colores de esta fila como colores normales de las redes del dibujo. Las redes que no tienen un tipo asignado usan `default`.

## Cómo duplicar un tipo
{: #how-to-duplicate-a-type}

Esto es útil cuando quieres algo parecido a un tipo existente.

1. Selecciona la fila del tipo.
2. Haz clic en `Duplicate`.
3. Cambia el nombre de la copia y ajusta sus colores o grosor.
4. Haz clic en `OK`.

## Colores de etiquetas y símbolos de alimentación
{: #label-and-power-symbol-colours}

Usa las pestañas **Wire** (Cable), **Label** (Etiqueta) y **Power** (Alimentación) del selector de color para editar cada color por separado. Para un tipo personalizado, activa **Override colour** (Anular color) en cada pestaña que quieras personalizar. Si se desactiva la anulación en una pestaña, se usa el color predeterminado del dibujo para ese elemento.

## Cómo añadir atributos
{: #how-to-add-attributes}

Los atributos son entradas sencillas de nombre y valor que se guardan con el tipo.

Para añadirlos:

1. Haz clic en la celda `Attributes` del tipo.
2. Haz clic en `Add Attribute` y, a continuación, introduce el nombre y el valor del atributo. Repite el proceso para las entradas adicionales que quieras añadir.
3. Guarda los atributos.
4. Haz clic en `OK` en el cuadro de diálogo principal.

![Editor de atributos con las entradas purpose y notes para el tipo control](../Images/netlist-editor/netlist-attributes.png)

Estas entradas de ejemplo describen la finalidad del tipo y añaden una nota sobre el cableado. Forman parte del tipo y pueden compartirse con todas las redes que tengan asignado ese tipo.

Por el momento, estos atributos se guardan principalmente con el dibujo. Son útiles para conservar información adicional sobre los tipos, aunque todavía no los utilicen todos los formatos de salida.


## Páginas relacionadas
{: #related-pages}

- [Generate Netlist (Generar lista de redes)](../Generate-Netlist/)
- [Bill Of Materials (Lista de materiales)](../Bill-Of-Materials/)
- [Design Rules Check (Comprobación de reglas de diseño)](../Design-Rules-Check/)
- [SPICE output (Salida SPICE)](../SPICE-output/)
- [VHDL output (Salida VHDL)](../VHDL-output/)

- Volver a [Advanced (Avanzado)](../Advanced/)
- Volver a [v4 contents (Contenido de v4)](../)
