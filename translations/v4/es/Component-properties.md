---
layout: default
---
# Cambiar valores, referencias y atributos
{: #change-values-references-and-attributes}

Selecciona un componente del esquema. Los cambios que hagas aquí se aplican a esta instancia. Para cambiar lo que puedes colocar en futuros dibujos, [edit the library symbol](../Editing-a-Symbol/).

## Cambiar una resistencia
{: #change-one-resistor}

1. Selecciona la resistencia y busca **Name** y **Ref** en el panel inferior **Symbol**.
2. Establece **Name** en `10k` y **Ref** en una referencia que no esté en uso, como `R3`. Usa los controles de visibilidad para mostrarlos.
3. Quita la selección. Comprueba que el texto sea legible y [search for R3](../Searching-your-Drawing/) para volver a encontrarla.

![Resistencia seleccionada con Ref R3, Name 10k, Package y las casillas Show en Symbol Properties](/v4/Images/tasks/resistor.png)

## Editar y mover el texto de los símbolos
{: #editing-and-moving-symbol-text}

Después de colocar un símbolo, puedes moverlo entero arrastrándolo.

También puedes mover los campos de texto del símbolo (por ejemplo, valor/nombre/referencia) de forma independiente. Para ello, selecciona el símbolo y arrastra cada campo a una ubicación más adecuada.

Puedes editar el texto haciendo clic en él.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Tutorial en vídeo que muestra cómo editar y cambiar de posición el texto de los símbolos."
%}

## Atributos de los símbolos en un esquema
{: #symbol-attributes-in-a-schematic}

Los símbolos colocados suelen incluir estos atributos clave:

- **Name/Value**: qué es el componente (por ejemplo, `10k`, `100nF`, tipo de dispositivo)
- **Reference**: designador único en la hoja/el proyecto (por ejemplo, `R1`, `U3`)
- **Package** (opcional): identificador de huella/encapsulado utilizado en los procesos de exportación posteriores

[Fill in missing references](../Annotate-Symbols/#fill-in-missing-numbers) en todo el dibujo o [use the reference painter](../Annotate-Symbols/#use-the-reference-painter) para numerar los componentes en el orden en que hagas clic. Comprueba **Package** en cada componente colocado antes de [PCB export](../PCB-Preparation/).

Usa **Add Attribute** en **Symbol Properties** para añadir campos de compra como **Purchasing Notes** y **Manufacturer Part Number**. La [Bill of Materials guide](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) explica los campos disponibles y cómo incluirlos en el archivo de salida.

## Cambiar la fuente y el tamaño de los atributos de los símbolos
{: #change-the-font-and-size-of-symbol-attributes}

Selecciona uno o más símbolos y abre **Text Size** en **Symbol Properties**. Establece la fuente o el tamaño de un atributo visible, como **Ref**, **Name** o un atributo personalizado. **Reset** restaura el valor predeterminado del dibujo para el atributo. Al cambiar la fuente o el tamaño, se conservan el valor y la posición del texto.

Elige **Defaults** en la misma pestaña para establecer los valores predeterminados de fuente y tamaño para todas las hojas del dibujo. Los símbolos existentes y los que se coloquen más adelante heredan estos ajustes, salvo que tengan una anulación individual.
