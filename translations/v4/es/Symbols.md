---
layout: default
---
# Buscar y colocar componentes
{: #find-and-place-components}

Los símbolos son los bloques fundamentales de un esquema de TinyCAD. Coloque símbolos desde las bibliotecas, configure sus atributos y conecte sus pines con cables para crear un diseño eléctricamente válido.

El selector de bibliotecas de la izquierda ofrece tres fuentes: **Estándar** para las bibliotecas incluidas, **En línea** para buscar en TinyCAD.net y **Mis bibliotecas** para sus propios archivos de biblioteca.

## Buscar un símbolo
{: #find-a-symbol}

### Usar las bibliotecas incluidas
{: #use-the-bundled-libraries}

Seleccione **Estándar** y, a continuación, elija una colección en **Elegir una biblioteca estándar**. Explore sus componentes o escriba un nombre en **Buscar bibliotecas...** para filtrar la colección seleccionada. Puede cambiar de colección sin quitar los símbolos que ya haya colocado en el dibujo.

Las [bibliotecas incluidas](../Bundled-Libraries/) contienen componentes de circuitos modelados, así como equipos físicos para diseños de redes, sistemas integrados, audio, laboratorio, control de movimiento y energía solar. Se incluyen con TinyCAD tanto en el navegador como en Desktop App; no se necesita una cuenta, una descarga independiente ni importar bibliotecas. Consulte la guía de bibliotecas para conocer el contenido y el propósito de cada colección.

### Buscar en línea
{: #search-online}

Si las colecciones incluidas no contienen lo que necesita, seleccione **En línea** e introduzca el nombre de un componente o el número de pieza en **Buscar bibliotecas...**. TinyCAD busca en la colección de símbolos de TinyCAD.net y muestra los símbolos coincidentes con vistas previas de sus ilustraciones. La búsqueda en línea requiere conexión a Internet.

Seleccione un resultado para revisar su vista previa y descripción; luego, arrastre su ilustración al dibujo. No es necesario descargar primero una biblioteca independiente. Compruebe que los nombres y números de los pines coincidan con el componente y el encapsulado que pretende utilizar.

### Si no encuentra el símbolo que busca
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Generar un símbolo de componente**

Adjunte la hoja de datos e indique el encapsulado exacto. Pida al asistente que dibuje el símbolo y etiquete sus pines; luego compruebe la asignación de pines antes de conectarlos.

[Conectar el asistente de IA](../AI-Setup/)
[Crear un símbolo a partir de una hoja de datos](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Use [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/) para crear una biblioteca `.tclib` o abrir una que ya tenga. Sus bibliotecas están disponibles en **Mis bibliotecas**, dentro del selector.

Puede dibujar un símbolo nuevo o adaptar una copia de uno existente que sea adecuado; consulte [Editar un símbolo](../Editing-a-Symbol/) para obtener información sobre sus gráficos, pines y propiedades. También puede [importar símbolos desde KiCad](../Importing-Symbols-from-KiCAD/) a una biblioteca personalizada. Las bibliotecas incluidas son de solo lectura, así que guarde sus propias definiciones en una biblioteca personalizada.

## Colocar el símbolo elegido
{: #place-the-chosen-symbol}

1. Elija **Estándar**, **En línea** o **Mis bibliotecas** y, a continuación, explore o busque en esa fuente.
2. Seleccione un resultado para revisar su vista previa ampliada y descripción.
3. Arrastre la ilustración del símbolo desde la lista o la vista previa hasta el dibujo y colóquela en la cuadrícula.
4. Pulse **Escape** o haga clic con el botón derecho cuando haya terminado de colocar copias.

El siguiente video muestra cómo buscar y colocar un símbolo. Para obtener más información sobre cómo explorar y administrar el selector, consulte [Usar bibliotecas de símbolos](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Recorrido en video que muestra cómo buscar y colocar un símbolo."
%}

## Orientación durante la colocación
{: #orientation-while-placing}

Al colocar un símbolo, defina su orientación mediante los botones de rotación y volteo de la barra de herramientas.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Editar y mover el texto de los símbolos
{: #editing-and-moving-symbol-text}

[Editar un componente colocado](../Component-properties/) para mover los campos por separado.

## Atributos de los símbolos en un esquema
{: #symbol-attributes-in-a-schematic}

[Definir valores, referencias e información del encapsulado](../Component-properties/#symbol-attributes-in-a-schematic) antes de generar una lista de materiales.

## Cambiar la fuente y el tamaño de los atributos de los símbolos
{: #change-the-font-and-size-of-symbol-attributes}

[Cambiar el tamaño de textos individuales o los valores predeterminados](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Páginas relacionadas
{: #related-pages}

- [Cables](../Wires/)
- [Etiquetas](../Labels/)
- [Sin conexión](../No-Connects/)
- [Editar un símbolo](../Editing-a-Symbol/)
