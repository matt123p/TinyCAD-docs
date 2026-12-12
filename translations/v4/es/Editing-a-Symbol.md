---
layout: default
---
# Crear o editar un símbolo
{: #create-or-edit-a-symbol}

## Cómo funcionan los símbolos en TinyCAD
{: #how-symbols-work-in-tinycad}

Dibuja el contorno con las herramientas gráficas habituales y añade **pines** donde deban conectarse los cables. Un cable o elemento de alimentación utilizado como ilustración dentro de un símbolo no tiene ninguna función eléctrica. Un símbolo no puede contener otro símbolo.

Guarda la definición en una biblioteca **.tclib** para volver a utilizarla. Para cambiar un valor en un único dibujo, [edita el componente colocado](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Generar un símbolo de componente**

Adjunta la hoja de datos y especifica el encapsulado exacto. Pide al asistente que dibuje el símbolo y etiquete sus pines; después, comprueba la asignación de pines antes de conectarlos.

[Conectar el asistente de IA](../AI-Setup/)
[Crear un símbolo a partir de una hoja de datos](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Antes de empezar
{: #before-you-start}

Esta página presupone que ya tienes abierta una biblioteca para editarla. Los pasos para
abrir o crear una biblioteca dependen de si utilizas TinyCAD Web o
la aplicación de escritorio, así que empieza por [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/).

Si buscas cómo explorar y colocar símbolos en lugar de editarlos, consulta [Uso de bibliotecas de símbolos](../Using-Symbol-Libraries/).

## Abrir o crear el símbolo
{: #open-or-create-the-symbol}

1. Abre la biblioteca.
2. Para editar un símbolo existente, haz clic en él en la lista de símbolos de la biblioteca.
3. Para crear un símbolo nuevo, haz clic en el botón `+` de la lista de símbolos.
4. El símbolo seleccionado o nuevo se carga en el lienzo del editor.

A continuación, puedes modificar los gráficos, los pines y los atributos del símbolo.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Vídeo tutorial que muestra cómo editar una biblioteca."
%}

## Dibujar la forma del símbolo (gráficos)
{: #drawing-the-symbol-shape-graphics}

Utiliza las herramientas de dibujo estándar para crear el contorno del símbolo:

- líneas/polilíneas para los bordes del cuerpo,
- rectángulos/elipses/arcos para los contornos habituales de encapsulados,
- texto para las marcas internas opcionales.

Procura que el símbolo sea legible con el nivel de zoom normal del esquema. Las formas sencillas suelen funcionar
mejor que los dibujos muy decorativos.

## Añadir pines
{: #adding-pins}

[Añadir pines y configurar sus tipos eléctricos](../Symbol-pins/). Por ejemplo, al crear un conector de dos pines a partir de una hoja de datos, dibuja su contorno, añade dos pines pasivos en la cuadrícula y haz coincidir sus números con los del dibujo del conector. Etiqueta claramente el pin 1 para poder comprobar la orientación después de colocarlo.

## Símbolos multiparte (partes por encapsulado)
{: #multi-part-symbols-parts-per-package}

Para puertas lógicas o amplificadores que comparten un encapsulado, [define las partes y comprueba su numeración](../Multi-part-symbols/).

## Atributos y propiedades del símbolo
{: #symbol-attributes-and-properties}

Puedes editar los atributos del símbolo en el panel **Symbol** del **panel inferior**.

Además de los gráficos y los pines, define cuidadosamente los atributos del símbolo:

- Nombre principal del símbolo (y alias, si se utilizan),
- Formato predeterminado de **Ref** (por ejemplo, `U?`, `R?`, `C?`),
- **Name/Value** predeterminado,
- Atributos/parámetros adicionales (por ejemplo, encapsulado/huella, campos del
	modelo de simulación o metadatos específicos del proyecto).

## Configurar un modelo SPICE
{: #set-a-spice-model}

Selecciona el símbolo en una biblioteca editable y abre su pestaña **SPICE**. Elige **Bundled → Find SPICE model…** para vincular un modelo y verificar su asignación de pines, o **Custom** para editar la plantilla de instancia y el texto del modelo. Guarda la biblioteca para aplicar el valor predeterminado a las futuras colocaciones. Consulta [Modelos SPICE incluidos](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) para ver el selector, la selección de modelos y las copias personalizadas.

## Guardar, duplicar, cambiar el nombre y eliminar
{: #save-duplicate-rename-delete}

Acciones habituales para administrar símbolos al editar una biblioteca:

- **Guardar/actualizar** el símbolo actual para guardar los cambios.
- **Duplicar** para crear variantes (se recomienda en lugar de modificar de forma
	destructiva un símbolo base).
- **Cambiar nombre** para estandarizar la nomenclatura.
- **Eliminar** símbolos obsoletos (deshacer si se eliminan por accidente).

Utiliza la duplicación para variantes de encapsulado/valor que compartan los gráficos, pero tengan
valores predeterminados distintos.

## Lista de comprobación para validar un símbolo antes de publicarlo
{: #validation-checklist-before-publishing-a-symbol}

Antes de utilizar un símbolo de forma generalizada, comprueba lo siguiente:

1. Los pines están en la cuadrícula y son fáciles de conectar.
2. Los números de pin están completos y son únicos para cada parte.
3. Los tipos eléctricos están configurados correctamente para todos los pines.
4. El comportamiento de los pines de alimentación/ocultos es intencional.
5. La configuración multiparte (si existe) es correcta.
6. Los valores predeterminados de nombre/referencia son adecuados.
7. El símbolo es legible con el nivel de zoom normal del dibujo.

Coloca el símbolo en un esquema de prueba. En Desktop, [ejecuta la comprobación de reglas de diseño](../Design-Rules-Check/).

## Consejos para la resolución de problemas
{: #troubleshooting-tips}

- **Los cables no se conectan al símbolo:** comprueba la ubicación de los extremos de los pines y
	la alineación con la cuadrícula.
- **Errores inesperados de DRC:** verifica el tipo eléctrico de cada pin.
- **Comportamiento incorrecto de una parte en símbolos multiparte:** vuelve a comprobar la selección de la parte y la
	numeración de pines de cada parte.
- **La alimentación no se conecta automáticamente:** verifica que los nombres de los pines de alimentación coincidan con los nombres de red
	previstos.

## Páginas relacionadas
{: #related-pages}

- [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/)
- [Uso de bibliotecas de símbolos](../Using-Symbol-Libraries/)
- [Símbolos](../Symbols/)
- [Comprobación de reglas de diseño](../Design-Rules-Check/)

[Coloca una copia de prueba](../Symbols/) en un dibujo nuevo. Compara los pines en la [vista de la lista de redes](../Netlist-Editor/) con la hoja de datos antes de compartir la biblioteca.
