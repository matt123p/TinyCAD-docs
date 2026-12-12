---
layout: default
---
# Generar una lista de materiales
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Crea una lista de componentes a partir de tu esquema y guárdala como CSV. Incluye los precios unitarios para estimar el coste total.

## Generar la lista de componentes
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Abre tu esquema y [comprueba la numeración](../Annotate-Symbols/). Si el proyecto tiene dibujos vinculados, abre el **esquema principal** para incluir sus componentes secundarios.
2. Elige **Herramientas → Lista de materiales** en Desktop, o **Archivo → Lista de materiales** en TinyCAD Web y Workspace.
3. Selecciona **Añadir columna** para incluir los campos que necesitas. Arrastra las filas para ordenar las columnas.
4. Selecciona **Generar lista de materiales**. Comprueba las cantidades con el dibujo.

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Buscar componentes y precios para tu lista de materiales**

Con la búsqueda web habilitada, pide al asistente que busque códigos de proveedor y precios unitarios. Revisa las coincidencias antes de que complete los campos de compra.

[Conectar el asistente de IA](../AI-Setup/)
[Consultar precios de componentes y generar una lista de materiales](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Cuadro de diálogo para elegir las columnas de la lista de materiales, con la fila Número de pieza del fabricante seleccionada y visibles sus botones para moverla y eliminarla](/v4/Images/bom/bom-columns.png)

Usa las flechas arriba y abajo para reordenar las columnas, o el botón de papelera para eliminar una. Coloca el cursor sobre una fila o selecciónala para ver los controles. Guarda el dibujo para conservar la configuración de las columnas.

## Guardar el CSV
{: #save-the-csv}

### Dibujo independiente
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

La lista de materiales se abre como una hoja adicional **BOM** en la ventana del dibujo. Para guardar un CSV independiente, usa **Guardar como** en la barra de herramientas de la lista de materiales. **Guardar** estará disponible cuando TinyCAD recuerde una ubicación de exportación. En el modo de archivos locales del navegador, usa **Descargar lista de materiales**. Selecciona **Cerrar lista de materiales** para volver al esquema.

![Hoja de lista de materiales independiente que muestra R1 y R2 agrupados con una cantidad de dos, un coste total de 0.16 y la barra de herramientas de la lista de materiales](/v4/Images/bom/standalone-bom.png)

### Modo de proyecto
{: #project-mode}

La lista de materiales se abre como una pestaña de archivo **CSV** independiente y sin guardar, junto al esquema. El punto de la pestaña indica que hay cambios sin guardar. Usa **Guardar** o **Guardar todo** para conservar el CSV en el proyecto. El esquema y el CSV son archivos independientes, así que guarda también el esquema si quieres conservar la configuración de la lista de materiales.

![Espacio de trabajo del proyecto con una pestaña de CSV de ejemplo Parts sin guardar junto al esquema de origen y la lista de materiales abierta en la vista Tabla](/v4/Images/bom/project-bom.png)

#### Ver y cambiar el tamaño de las columnas del CSV
{: #view-and-resize-csv-columns}

Los archivos CSV se abren de forma predeterminada en la vista **Tabla**, con encabezados de columna que permanecen visibles al desplazarse. Cambia a **Texto** para editar el contenido del CSV.

Las columnas comienzan con un ancho basado en el contenido, limitado a unos 250 píxeles. Arrastra el borde derecho del encabezado de una columna para cambiar su tamaño, o enfoca el separador y usa las teclas de flecha izquierda y derecha. En una lista de materiales de proyecto generada, cambia el tamaño de las columnas mientras el esquema de origen está abierto y, a continuación, guarda el esquema para reutilizar esos anchos la próxima vez que generes una lista de materiales a partir de él.

## Añadir información de compra a un símbolo
{: #add-purchasing-information-to-a-symbol}

Selecciona un símbolo colocado y abre **Añadir atributo** en **Propiedades del símbolo**. Elige un campo en el menú e introduce su valor en la tabla de propiedades. Todos los campos son opcionales.

| Atributo del símbolo | Qué introducir |
| --- | --- |
| **Número de pieza del fabricante** | El número de pieza asignado por el fabricante. |
| **Notas de compra** | Instrucciones de pedido, como una cantidad mínima de pedido o un sustituto aceptable. |
| **Proveedor** | El proveedor al que tienes previsto hacer el pedido. |
| **SKU** | El código de pedido del proveedor. |
| **Precio** | El precio de una pieza, con un punto decimal, como `0.08`. Usa la misma moneda en todo el diseño. |
| **Enlace web** | Un enlace a la ficha del proveedor o a la página del producto del fabricante. |

![Menú Añadir atributo en Propiedades del símbolo, con Notas de compra y Número de pieza del fabricante](/v4/Images/bom/symbol-attributes.png)

## Comprobar el total
{: #check-the-total}

Las columnas disponibles son **Referencia**, **Cantidad**, **Nombre**, **Proveedor**, **SKU**, **Número de pieza del fabricante**, **Notas de compra**, **Coste unitario**, **Enlace web** y **Coste total**. **Coste unitario** se obtiene del atributo **Precio** del símbolo. **Coste total** suma los precios de todas las piezas de la fila. El **Total general** al final suma los precios disponibles, incluidos los de las piezas cuya columna **Coste unitario** está oculta. Si faltan precios, las celdas de coste correspondientes quedan en blanco.

Comprueba si hay precios en blanco y vuelve a generar la lista después de actualizar los campos de compra.

## Cómo agrupa TinyCAD los componentes
{: #how-tinycad-groups-parts}

Los componentes físicos independientes comparten una fila cuando sus valores coinciden en las columnas de detalle seleccionadas. **Referencia**, **Cantidad** y **Coste total** se calculan para el grupo. Por ejemplo, dos resistencias idénticas aparecen como **R1, R2** con una cantidad de **2**. Si las resistencias tienen distintas notas de compra, mostrar **Notas de compra** coloca cada resistencia en su propia fila. Si ocultas esa columna, pueden compartir una fila cuando coincidan los demás detalles seleccionados.

En un símbolo multiparte, TinyCAD cuenta el encapsulado físico una sola vez. Si **U6A** y **U6B** solo se diferencian en las notas de compra, la lista de materiales muestra una única fila **U6** y especifica las notas distintas por unidad cuando se selecciona **Notas de compra**. Si difiere otro detalle seleccionado, TinyCAD muestra filas separadas en orden de unidad, por ejemplo, primero **U6A** y después **U6B**. Solo la primera fila incluye la cantidad y el coste.
