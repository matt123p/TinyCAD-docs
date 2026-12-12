---
layout: default
---
# Inspeccionar conexiones con el Editor de listas de conexiones
{: #inspect-connections-with-the-netlist-editor}

Use el **Editor de listas de conexiones** para comprobar qué pines comparten una conexión mientras dibuja. Para crear un archivo para software de PCB, [exporte una lista de conexiones para PCB](../Generate-Netlist/).

- [Buscar una señal y resaltar sus cables](#find-a-net).
- [Cambiar el color y el grosor de los cables](#how-to-assign-a-type-to-a-net) para todas las redes de un tipo.
- [Guardar atributos en un tipo de red](#how-to-add-attributes).

## Qué es la vista Lista de conexiones
{: #what-the-netlist-view-is}

El `Netlist Editor` es una lista dinámica de las redes del dibujo.

Una red es una conexión eléctrica. TinyCAD la determina a partir de sus:

- cables
- pines
- etiquetas
- símbolos de alimentación

La lista es dinámica y se actualiza automáticamente mientras edita el esquema.

## Cómo abrirla
{: #how-to-open-it}

1. Mire el panel inferior del editor.
2. Si aparece `Symbols`, use el botón de modo y cambie a `Netlist`.

Si hay otro panel abierto porque hay algo seleccionado, primero anule la selección.

![Vista Lista de conexiones debajo del esquema del divisor, con la fila OUT resaltada](../Images/netlist-editor/netlist-overview.png)

En este ejemplo de divisor incluido, la fila `OUT` conecta `R1.2` con `R2.1`.
Al pasar el cursor sobre esa fila, se resalta la conexión en el dibujo.

## Significado de cada columna
{: #what-each-column-means}

- `Net`: el nombre de la red o el número interno de la red
- `Sheet`: la hoja donde se encontró el elemento principal de esa fila
- `Connections`: el número de conexiones de pines de esa red
- `Labels`: las etiquetas encontradas en esa red
- `Type`: el tipo de lista de conexiones asignado a esa red
- `Symbols`: los componentes y pines conectados a esa red

## Cómo usar la vista Lista de conexiones
{: #how-to-use-the-netlist-view}

### Buscar una red
{: #find-a-net}

Use el cuadro de búsqueda para filtrar la lista.

Puede buscar por:

- nombre de red
- nombre de hoja
- texto de etiqueta
- referencia de símbolo
- nombre de tipo

### Resaltar una red en el dibujo
{: #highlight-a-net-in-the-drawing}

Pase el cursor sobre una fila.

TinyCAD resalta los elementos de red correspondientes en el esquema para que pueda ver dónde se encuentra esa red.

### Ir a una red en el dibujo
{: #jump-to-a-net-in-the-drawing}

Haga clic en una fila.

TinyCAD va al elemento relacionado en la hoja correcta.

Si falta un pin o se ilumina un cable que no corresponde, [investigue el problema](../Connection-problems/) antes de cambiar el estilo.

## Cambiar la apariencia de los cables conectados
{: #change-the-appearance-of-connected-wires}
{: #how-to-assign-a-type-to-a-net}

Seleccione un cable en el esquema y use **Propiedades del cable → Tipo de lista de conexiones** para cambiar el tipo de su red conectada. También puede abrir la vista **Lista de conexiones** y usar la lista **Tipo** de la fila resaltada. Para crear un tipo con su propio estilo de cable, abra **Tipos de lista de conexiones** y defina primero el estilo.

Un tipo de red es un conjunto reutilizable de estilos de dibujo. Asigne el mismo tipo a varias redes para darles la misma apariencia. Al editar ese tipo, se actualizan todas las redes que lo usan. También puede asignar colores propios a las etiquetas y los símbolos de alimentación de las redes de un tipo, o guardar notas como atributos. Los cambios de estilo modifican la apariencia del dibujo, pero conservan sus conexiones eléctricas.

## Ejemplo: poner en verde y aumentar el grosor del cable OUT del divisor
{: #example--make-the-dividers-out-wire-green-and-thicker}

Abra el dibujo `divider` incluido desde **Abrir ejemplo** → **Tutorial de SPICE** y amplíe el circuito. En el panel inferior, cambie de **Símbolos** a **Lista de conexiones**. La etiqueta **OUT** identifica la red entre los pines **R1.2** y **R2.1**. Inicialmente usa el tipo `default` y el grosor de cable normal.

![Divisor antes de aplicar el estilo, con el cable OUT azul y fino entre R1 y R2](../Images/netlist-editor/netlist-wire-before.png)

### Crear el estilo de cable
{: #create-the-wire-style}

1. Haga clic en **Tipos de lista de conexiones**, haga clic en **Agregar** y asigne al tipo nuevo el nombre `control`.
2. En la fila `control`, establezca **Grosor del cable** en `4`. El valor `1` corresponde al grosor de línea normal. Pulse **Tab** para confirmar el valor.
3. En la misma fila, haga clic en la celda **Color del cable**. Marque **Anular color** e introduzca `007F5F` en el campo **Hex** para el verde. La vista previa muestra el cable con ambos ajustes.
4. Haga clic en **Aceptar** en el selector de color. Compruebe la muestra verde y el valor del grosor en la fila `control` y, a continuación, haga clic en **Aceptar** en **Tipos de lista de conexiones** para guardar el tipo.

![Selector de color de cable para control, con Anular color marcado y el cable verde visible en la vista previa](../Images/netlist-editor/netlist-wire-colour.png)

![Tipos de lista de conexiones con la muestra verde de Color del cable y un Grosor del cable de 4 en la fila control](../Images/netlist-editor/netlist-wire-type.png)

### Aplicar el estilo a OUT
{: #apply-the-style-to-out}

1. Haga clic en el cable justo encima de **R2** en el esquema. TinyCAD resalta la fila **OUT** en el panel **Lista de conexiones**.
2. Abra la lista **Tipo** de la fila resaltada y elija `control`.
3. Haga clic en una zona vacía del esquema para anular la selección. El cable entre **R1.2** y **R2.1** ahora es verde y más grueso. Elija `default` en la lista **Tipo** para restaurar el estilo de cable normal.

![Cable OUT seleccionado en el esquema y su fila resaltada en Lista de conexiones con control seleccionado](../Images/netlist-editor/netlist-wire-assignment.png)

![Divisor después de aplicar el estilo, con el cable OUT más grueso y verde entre R1 y R2](../Images/netlist-editor/netlist-wire-after.png)

Use **Guardar como** para conservar la copia editada del ejemplo.

### Ver el tutorial
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Cambie a Lista de conexiones, cree un estilo de cable verde y haga clic en el cable OUT para localizar su fila y aplicar el estilo." %}

## Qué puede hacer en Tipos de lista de conexiones
{: #what-you-can-do-in-netlist-types}

En la ventana `Netlist Types` puede:

- agregar un tipo nuevo
- duplicar un tipo existente
- cambiar el nombre de un tipo
- eliminar un tipo
- cambiar el color del cable
- cambiar el color de la etiqueta
- cambiar el color del símbolo de alimentación
- cambiar el grosor del cable
- agregar atributos propios
- obtener una vista previa del resultado antes de guardarlo

## El tipo predeterminado
{: #the-default-type}

El tipo `default` tiene un nombre fijo y un grosor de cable de `1`. TinyCAD usa los colores de esta fila como colores normales de las redes del dibujo. Las redes sin un tipo asignado usan `default`.

## Cómo duplicar un tipo
{: #how-to-duplicate-a-type}

Esto resulta útil cuando quiere algo parecido a un tipo existente.

1. Seleccione la fila del tipo.
2. Haga clic en `Duplicate`.
3. Cambie el nombre de la copia y ajuste sus colores o grosor.
4. Haga clic en `OK`.

## Colores de etiquetas y símbolos de alimentación
{: #label-and-power-symbol-colours}

Use las pestañas **Cable**, **Etiqueta** y **Alimentación** del selector de color para editar cada color de forma independiente. Para un tipo personalizado, active **Anular color** en cada pestaña que quiera personalizar. Si se desactiva la anulación de una pestaña, se usa el color predeterminado del dibujo para ese elemento.

## Cómo agregar atributos
{: #how-to-add-attributes}

Los atributos son entradas sencillas de nombre/valor que se guardan con el tipo.

Para agregarlos:

1. Haga clic en la celda `Attributes` del tipo.
2. Haga clic en `Add Attribute` y, a continuación, introduzca el nombre y el valor del atributo. Repita el proceso para las entradas adicionales.
3. Guarde los atributos.
4. Haga clic en `OK` en el cuadro de diálogo principal.

![Editor de atributos con las entradas purpose y notes para el tipo control](../Images/netlist-editor/netlist-attributes.png)

Estas entradas de ejemplo describen el propósito del tipo y agregan una nota de cableado. Pertenecen al tipo y pueden compartirse con todas las redes que tenga asignadas.

Por ahora, estos atributos se guardan principalmente con el dibujo. Son útiles para conservar información adicional sobre el tipo, aunque todavía no todos los formatos de salida los utilicen.

## Páginas relacionadas
{: #related-pages}

- [Generar lista de conexiones](../Generate-Netlist/)
- [Lista de materiales](../Bill-Of-Materials/)
- [Comprobación de reglas de diseño](../Design-Rules-Check/)
- [Salida SPICE](../SPICE-output/)
- [Salida VHDL](../VHDL-output/)
