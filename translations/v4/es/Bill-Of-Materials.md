---
layout: default
---
# Lista de materiales
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Completar los atributos de la lista de materiales con AI](../AI-Assistant/#attach-datasheets-and-circuit-images)

Con una conexión de ChatGPT habilitada para la web, pide al asistente de TinyCAD que investigue los componentes y actualice los atributos de la lista de materiales del esquema abierto. Indica el sitio web de tu proveedor preferido para que pueda consultar allí las referencias, los precios unitarios y los enlaces a los productos.

</aside>

La lista de materiales (BOM) enumera los componentes de un esquema, agrupa los componentes coincidentes y suma los precios que introduzcas. En [modo Proyecto](../Projects/), generar una lista de materiales a partir de un esquema principal también incluye los componentes de sus dibujos vinculados.

## Añadir información de compra a un símbolo
{: #add-purchasing-information-to-a-symbol}

Selecciona un símbolo colocado y abre **Añadir atributo** en **Propiedades del símbolo**. Elige un campo del menú y, a continuación, introduce su valor en la tabla de propiedades. Todos los campos son opcionales.

| Atributo del símbolo | Qué introducir |
| --- | --- |
| **Número de pieza del fabricante** | El número de pieza asignado por el fabricante. |
| **Notas de compra** | Instrucciones de pedido, como una cantidad mínima de pedido o un sustituto aceptable. |
| **Proveedor** | El proveedor al que tienes previsto hacer el pedido. |
| **SKU** | El código de pedido del proveedor. |
| **Precio** | El precio de una pieza, con un punto decimal, como `0.08`. Usa la misma moneda en todo el diseño. |
| **Enlace web** | Un enlace a la ficha del proveedor o a la página del producto del fabricante. |

![El menú Añadir atributo en Propiedades del símbolo, con Notas de compra y Número de pieza del fabricante](/v4/Images/bom/symbol-attributes.png)

## Elegir columnas y generar la lista de materiales
{: #choose-columns-and-generate-the-bom}

1. En TinyCAD Desktop, selecciona **Herramientas → Lista de materiales** en el menú de la aplicación. En TinyCAD Web o Workspace, selecciona **Archivo → Lista de materiales** en la barra de herramientas del editor.
2. En **Elegir columnas de la lista de materiales**, usa **Añadir columna** para incluir un campo. Arrastra una fila desde el control de arrastre de su izquierda para cambiar el orden de salida. También puedes usar las flechas arriba y abajo. Pasa el cursor sobre una fila o selecciónala para mostrar las flechas y el botón de la papelera, que elimina esa columna.
3. Selecciona **Generar lista de materiales**. Guarda el esquema para conservar la selección y el orden de las columnas en su archivo `.dsn` o `.dzn`.

![Cuadro de diálogo Elegir columnas de la lista de materiales, con la fila Número de pieza del fabricante seleccionada y los botones para moverla y eliminarla visibles](/v4/Images/bom/bom-columns.png)

Las columnas disponibles son **Referencia**, **Cantidad**, **Nombre**, **Proveedor**, **SKU**, **Número de pieza del fabricante**, **Notas de compra**, **Coste unitario**, **Enlace web** y **Coste total**. **Coste unitario** toma el valor del atributo **Precio** del símbolo. **Coste total** suma los precios de todas las piezas de la fila. El **Total general** de la parte inferior suma los precios disponibles, incluidos los de las piezas cuya columna **Coste unitario** esté oculta. Si falta algún precio, las celdas de coste correspondientes quedan vacías.

### Cómo agrupa TinyCAD los componentes
{: #how-tinycad-groups-parts}

Las piezas físicas independientes comparten una fila cuando sus valores coinciden en las columnas de detalle seleccionadas. **Referencia**, **Cantidad** y **Coste total** se calculan para el grupo. Por ejemplo, dos resistencias idénticas aparecen como **R1, R2** con una cantidad de **2**. Si las resistencias tienen distintas notas de compra, mostrar **Notas de compra** coloca cada resistencia en su propia fila. Si ocultas esa columna, pueden compartir una fila cuando coincidan los demás detalles seleccionados.

En el caso de un símbolo con varias unidades, TinyCAD cuenta una sola vez el encapsulado físico. Si **U6A** y **U6B** solo se diferencian en las notas de compra, la lista de materiales muestra una única fila **U6** y señala las notas distintas por unidad cuando se selecciona **Notas de compra**. Si difiere otro detalle seleccionado, TinyCAD muestra filas separadas en orden de unidad, como **U6A** y luego **U6B**. Solo la primera fila incluye la cantidad y el coste.

## Modo Normal (un dibujo independiente)
{: #normal-mode-a-standalone-drawing}

La lista de materiales se abre como una hoja adicional **BOM** en la ventana del dibujo. Para guardar un archivo CSV independiente, usa **Guardar como** en la barra de herramientas de BOM. **Guardar** está disponible una vez que TinyCAD recuerda una ubicación de exportación. En el modo de archivos locales del navegador, usa **Descargar BOM**. Selecciona **Cerrar BOM** para volver al esquema.

![Hoja BOM independiente que muestra R1 y R2 agrupadas en una cantidad de dos, un coste total de 0.16 y la barra de herramientas de BOM](/v4/Images/bom/standalone-bom.png)

## Modo Proyecto
{: #project-mode}

La lista de materiales se abre en una pestaña de archivo **CSV** independiente y sin guardar, junto al esquema. El punto de la pestaña indica que hay cambios sin guardar. Usa **Guardar** o **Guardar todo** para conservar el CSV en el proyecto. El esquema y el CSV son archivos independientes, así que guarda también el esquema si quieres conservar la configuración de la lista de materiales.

![Espacio de trabajo del proyecto con una pestaña CSV de Parts example sin guardar junto al esquema de origen y la lista de materiales abierta en la vista Tabla](/v4/Images/bom/project-bom.png)

### Ver y cambiar el tamaño de las columnas CSV
{: #view-and-resize-csv-columns}

Los archivos CSV se abren por defecto en la vista **Tabla**, con encabezados de columna que permanecen visibles al desplazarse. Cambia a **Texto** para editar el contenido del CSV.

El ancho inicial de las columnas se basa en el contenido y tiene un límite de unos 250 píxeles. Arrastra el borde derecho del encabezado de una columna para cambiar su tamaño o enfoca el separador y usa las teclas de flecha izquierda y derecha. Para una lista de materiales generada en un proyecto, cambia el tamaño de las columnas con el esquema de origen abierto y, después, guarda el esquema para reutilizar esos anchos la próxima vez que generes una lista de materiales a partir de él.

- Volver a [Dibujo](../User-guide/)
- Volver al [contenido de v4](../CONTENTS/)
