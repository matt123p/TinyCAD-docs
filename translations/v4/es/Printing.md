---
layout: default
---
# Imprimir o exportar un dibujo
{: #print-or-export-a-drawing}
{: #print-or-export-pdf-and-svg}

Imprima las hojas seleccionadas, guarde un PDF o exporte la hoja actual como ilustración SVG.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Navegador
{: #browser}

#### Imprimir un dibujo
{: #print-a-drawing}

1. Abra **Archivo → Imprimir** en la barra de herramientas.
2. Compruebe la página en **Vista previa de impresión** y, después, imprímala.

#### Guardar un PDF
{: #save-a-pdf}

1. Seleccione **Archivo → Exportar → Exportar a PDF**.
2. En la nueva pestaña, use el botón **Guardar** del visor de PDF.

### Aplicación de escritorio
{: #desktop-app}

Seleccione **Archivo → Imprimir** para abrir **Vista previa de impresión**. El dibujo aparece a la izquierda y la configuración de la impresora, a la derecha.

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### Imprimir directamente
{: #print-directly}

1. Si el dibujo contiene varias hojas, use **Anterior** y **Siguiente** para verlas en la vista previa. Inicialmente, todas las hojas están seleccionadas. Desmarque las casillas de **Hojas que se imprimirán** de las hojas que quiera omitir.
2. Elija una **Impresora** o deje seleccionada **Impresora predeterminada del sistema**. Configure **Tamaño de papel**, **Orientación**, **Copias**, **Modo de color** e **Impresión a doble cara**. Elija **Coincidir con el dibujo** para usar la orientación de la primera hoja seleccionada.
3. Seleccione **Imprimir** para enviar directamente a la impresora las hojas seleccionadas. Para volver a usar la configuración la próxima vez, seleccione **Guardar configuración de impresora** antes de imprimir.

El **Tamaño de papel** de Vista previa de impresión se aplica al trabajo de impresión. Para cambiar las dimensiones de la hoja del dibujo, abra [Tamaño de página](../Page-Size/) en el menú **Configuración**. Puede introducir las dimensiones en milímetros o pulgadas.

#### Impresión avanzada
{: #advanced-print}

Seleccione **Impresión avanzada…** para crear un PDF de las hojas seleccionadas con el tamaño de dibujo correspondiente. En Windows y macOS, TinyCAD abre el PDF en el visor de PDF predeterminado. Use los controles de impresión de ese visor para elegir la impresora y las opciones adicionales. En Linux, TinyCAD abre el PDF y muestra el cuadro de diálogo de impresión del sistema. Si cancela ese cuadro de diálogo, el PDF permanece abierto.

**Impresión avanzada…** también está disponible cuando TinyCAD no encuentra ninguna impresora. Para guardar un archivo PDF y usarlo más tarde, seleccione **Archivo → Exportar → Exportar a PDF**.

</div>

## Exportar un SVG
{: #export-an-svg}
{: #svg-export}

Seleccione **Archivo → Exportar → Exportar a SVG**. TinyCAD exporta solo la hoja actual. Para usarlo como DXF, convierta el archivo exportado con un conversor de SVG a DXF.

## Comprobar la página antes de exportar
{: #check-the-page-before-export}

- [Configurar el tamaño y la orientación de la hoja](../Page-Size/).
- [Añadir un cuadro de rotulación](../Design-Details-box/).
- [Revisar dibujos con varias hojas](../Multiple-Sheet-Drawings/).
