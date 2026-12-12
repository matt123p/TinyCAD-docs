---
layout: default
---
# Añadir logotipos e imágenes
{: #add-logos-and-images}

Añada imágenes a un dibujo para incluir logotipos, imágenes de referencia o diagramas escaneados. Puede pegar una imagen desde el portapapeles o seleccionar un archivo con **Archivo → Importar → Imagen…** tanto en TinyCAD Desktop como en la aplicación del navegador.

Las imágenes son elementos gráficos de la hoja. No crean componentes, pines ni conexiones eléctricas. Para convertir la imagen de un circuito en símbolos y cables editables, use el [asistente de IA](../AI-Assistant/) de Desktop.

## Copiar y pegar
{: #copy-and-paste}

1. En otra aplicación, copie la imagen en sí, no el nombre del archivo ni un enlace. Por ejemplo, use **Copiar imagen** en un navegador o copie una selección en un editor de imágenes.
2. Vuelva a TinyCAD y haga clic en el área de dibujo para asegurarse de que no está editando un campo de texto.
3. Pulse **Ctrl+V** (**Cmd+V** en macOS).
4. Seleccione la imagen pegada y arrástrela a la posición deseada.

Se admiten imágenes del portapapeles en formato PNG o JPEG. Si no se puede pegar una imagen, guárdela como archivo y use Importar. También puede copiar y pegar imágenes que ya estén colocadas en un dibujo de TinyCAD.

## Importar desde un archivo
{: #import-from-a-file}

1. Abra **Archivo → Importar → Imagen…**. En la aplicación del navegador, abra el menú **Archivo** mediante el icono del documento en la barra de herramientas.
2. Seleccione un archivo de imagen y confirme el selector de archivos.
3. La imagen aparece en la hoja actual. Selecciónela para moverla, cambiar su tamaño o recortarla.

Los archivos PNG y JPEG se incrustan directamente. Otros formatos que el navegador puede decodificar, como GIF, WebP, BMP y SVG, se convierten a PNG. Las imágenes importadas siguen siendo imágenes estáticas; no se conserva la animación. La compatibilidad con los formatos depende del navegador o del motor del navegador incluido con TinyCAD Desktop. Si un archivo no se puede leer o no es compatible, se produce un error.

También puede arrastrar un archivo PNG o JPEG al dibujo para colocarlo en la posición donde lo suelte.

## Mover y cambiar el tamaño
{: #move-and-resize}

Haga clic en una imagen para seleccionarla. Arrastre su cuerpo para moverla o arrastre un controlador de esquina o borde para cambiar su tamaño.

La barra de propiedades inferior muestra una sección **Imagen** cuando hay una imagen seleccionada. Active **Proporción fija** para conservar la proporción actual entre el ancho y la altura al cambiar el tamaño. Desactívela para cambiar el ancho y la altura de forma independiente. Mover la imagen no modifica sus proporciones.

**Restablecer proporción** restaura las proporciones originales de la imagen visible, teniendo en cuenta cualquier recorte. Conserva el ancho y la posición superior izquierda actuales, y ajusta la altura. La casilla Proporción fija mantiene su configuración actual. Puede deshacer el restablecimiento.

## Recortar los bordes
{: #clip-the-edges}

Use **Recorte izquierdo (px)**, **Recorte derecho (px)**, **Recorte superior (px)** y **Recorte inferior (px)** en las propiedades de Imagen para ocultar bordes o partes no deseados de una imagen.

- Los valores son píxeles enteros medidos en la imagen original, independientemente de su tamaño en pantalla o de la cuadrícula del dibujo.
- Por ejemplo, al establecer **Recorte izquierdo (px)** en **20**, se ocultan los 20 píxeles más a la izquierda de la imagen de origen.
- El recorte conserva la escala y la posición actuales de los píxeles restantes; el límite visible se desplaza hacia dentro en vez de estirar la imagen.
- Debe quedar al menos un píxel en cada dirección. Los controles limitan cada borde en consecuencia.
- Vuelva a establecer un borde en **0** para restaurarlo. El recorte no elimina píxeles del original incrustado.

**Deshacer** y **Rehacer** se aplican a la inserción de imágenes y a los cambios de propiedades, así como a los movimientos y cambios de tamaño.

## Guardar y exportar
{: #saving-and-output}

Las imágenes se incrustan en el archivo de dibujo, por lo que no es necesario que el archivo original permanezca en su ubicación de importación. Guarde el dibujo como de costumbre para conservar las imágenes, la configuración de proporción fija y los recortes. Esta configuración se conserva al volver a abrir el archivo y también en los dibujos comprimidos `.dzn`.

El recorte es propio de cada imagen colocada, por lo que distintas copias pueden mostrar partes diferentes de la misma imagen. La imagen visible se incluye en las impresiones y en la salida PDF y SVG.
