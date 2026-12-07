---
layout: default
---
# Símbolos
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Generar un símbolo con AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Pide al asistente de TinyCAD que cree y coloque un símbolo editable para una pieza y un encapsulado específicos. Sube una hoja de datos o usa una conexión de ChatGPT con acceso web para pedirle que busque la hoja de datos del fabricante. Comprueba la asignación de pines antes de cablear el símbolo.

</aside>

Los símbolos son los elementos básicos de un esquema de TinyCAD. Coloca símbolos desde las bibliotecas, configura sus atributos y conecta sus pines para crear un diseño eléctricamente válido.

El selector de bibliotecas de la izquierda ofrece tres fuentes: **Standard** para las bibliotecas incluidas, **Online** para buscar en TinyCAD.net y **My Libraries** para tus propios archivos de biblioteca.

## Buscar un símbolo
{: #find-a-symbol}

### Usar las bibliotecas incluidas
{: #use-the-bundled-libraries}

Selecciona **Standard** y, a continuación, elige una colección en **Choose a standard library**. Explora sus componentes o escribe un nombre en **Search libraries...** para filtrar la colección seleccionada. Puedes cambiar de colección sin quitar los símbolos que ya hayas colocado en el dibujo.

Las [bibliotecas incluidas](../Bundled-Libraries/) contienen componentes de circuito modelados, así como equipos físicos para diseños de redes, sistemas embebidos, audio, laboratorio, control de movimiento y energía solar. Se incluyen con TinyCAD tanto en el navegador como en la aplicación de escritorio; no se necesita una cuenta, una descarga aparte ni importar bibliotecas. Consulta la guía de bibliotecas para conocer el contenido y la finalidad de cada colección.

### Buscar en línea
{: #search-online}

Si las colecciones incluidas no contienen lo que necesitas, selecciona **Online** e introduce el nombre de un componente o el número de pieza en **Search libraries...**. TinyCAD busca en la colección de símbolos de TinyCAD.net y muestra los símbolos coincidentes con vistas previas de sus gráficos. La búsqueda en línea requiere conexión a Internet.

Selecciona un resultado para consultar su vista previa y descripción y, a continuación, arrastra sus gráficos al dibujo. No es necesario descargar primero una biblioteca aparte. Comprueba que los nombres y números de los pines coincidan con el componente y el encapsulado que pretendes usar.

### Si no encuentras el símbolo que quieres
{: #if-you-cannot-find-the-symbol-you-want}

Usa [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/) para crear una biblioteca `.tclib` o abrir una que ya tengas. Tus bibliotecas están disponibles en **My Libraries**, en el selector.

Puedes dibujar un símbolo nuevo o adaptar una copia de uno existente que sea adecuado; consulta [Editar un símbolo](../Editing-a-Symbol/) para obtener información sobre sus gráficos, pines y propiedades. También puedes [importar símbolos de KiCad](../Importing-Symbols-from-KiCAD/) a una biblioteca personalizada. Las bibliotecas incluidas son de solo lectura, así que guarda tus propias definiciones en una biblioteca personalizada.

## Colocar el símbolo elegido
{: #place-the-chosen-symbol}

1. Elige **Standard**, **Online** o **My Libraries** y, a continuación, explora o busca en esa fuente.
2. Selecciona un resultado para consultar una vista previa ampliada y su descripción.
3. Arrastra los gráficos del símbolo desde la lista o la vista previa hasta el dibujo y, a continuación, colócalo en la cuadrícula.
4. Pulsa **Escape** o haz clic con el botón derecho cuando hayas terminado de colocar copias.

El vídeo siguiente muestra cómo buscar y colocar un símbolo. Para obtener más información sobre cómo explorar y administrar el selector, consulta [Usar bibliotecas de símbolos](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Tutorial en vídeo que muestra cómo buscar y colocar un símbolo."
%}



## Orientación durante la colocación
{: #orientation-while-placing}

Al colocar un símbolo, define su orientación con los botones de giro y volteo de la barra de herramientas.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Editar y mover el texto de los símbolos
{: #editing-and-moving-symbol-text}

Después de colocarlo, puedes mover el símbolo completo arrastrándolo.

También puedes mover los campos de texto del símbolo (por ejemplo, valor, nombre o referencia) por separado: selecciona el símbolo y arrastra cada campo a una ubicación más adecuada.

Puedes editar el texto haciendo clic en él.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Tutorial en vídeo que muestra cómo editar y reubicar el texto de un símbolo."
%}

## Atributos de los símbolos en un esquema
{: #symbol-attributes-in-a-schematic}

Los símbolos colocados suelen incluir estos atributos clave:

- **Name/Value**: qué es la pieza (por ejemplo, `10k`, `100nF`, tipo de dispositivo)
- **Reference**: designador único en la hoja o el proyecto (por ejemplo, `R1`, `U3`)
- **Package** (opcional): identificador de huella o encapsulado utilizado en los flujos de exportación posteriores

Los campos de referencia deben ser únicos. Las herramientas de TinyCAD pueden ayudar a generar automáticamente o volver a anotar las referencias cuando sea necesario.

Usa **Add Attribute** en **Symbol Properties** para añadir campos de compra, como **Purchasing Notes** y **Manufacturer Part Number**. La [guía de la lista de materiales](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) explica los campos disponibles y cómo incluirlos en la salida.

## Cambiar la fuente y el tamaño de los atributos de los símbolos
{: #change-the-font-and-size-of-symbol-attributes}

Selecciona uno o varios símbolos y abre **Text Size** en **Symbol Properties**. Define la fuente o el tamaño de un atributo visible, como **Ref**, **Name** o un atributo personalizado. **Reset** restaura los valores predeterminados del dibujo para el atributo. Cambiar la fuente o el tamaño conserva el valor y la posición del texto.

Elige **Defaults** en la misma pestaña para definir la fuente y el tamaño predeterminados de todas las hojas del dibujo. Los símbolos existentes y los que coloques posteriormente heredan estos ajustes, a menos que tengan una anulación individual.

## Páginas relacionadas
{: #related-pages}

- [Cables](../Wires/)
- [Etiquetas](../Labels/)
- [Sin conexión](../No-Connects/)
- [Editar un símbolo](../Editing-a-Symbol/)

- Volver a [Dibujo](../User-guide/)
- Volver al [índice de v4](../CONTENTS/)
