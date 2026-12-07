---
layout: default
---
# Editar un símbolo
{: #editing-a-symbol}

<aside class="manual-ai-callout" markdown="1">

[Inicie un símbolo con AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Pida al asistente de TinyCAD que cree un símbolo editable para su componente y encapsulado. Adjunte una hoja de datos o pídale que busque una mediante una conexión de ChatGPT con acceso a la web; después, utilice las herramientas de esta página para perfeccionar el símbolo.

</aside>

## Cómo funcionan los símbolos en TinyCAD
{: #how-symbols-work-in-tinycad}

Los símbolos se crean a partir de objetos normales de la barra de herramientas. Pueden contener
cualquiera de estos objetos, excepto otros símbolos.

Si el símbolo contiene objetos con funciones especiales (como un elemento de alimentación
o un cable), estos se tratarán como anotaciones.

Todas sus funciones especiales se pierden al usarlos en un símbolo. Solo los **pines** definen
los puntos de conexión eléctrica.

Resumen:
- un símbolo es un gráfico reutilizable más atributos
- la conectividad eléctrica se define mediante **pines**
- y los símbolos se almacenan en **bibliotecas** (`.tclib`)

## Antes de empezar
{: #before-you-start}

Esta página presupone que ya tiene abierta una biblioteca para editar. Los pasos para
abrir o crear una biblioteca dependen de si usa TinyCAD Web o la aplicación de escritorio,
así que empiece por [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/).

Si busca explorar y colocar símbolos en lugar de editarlos, consulte [Uso de bibliotecas de símbolos](../Using-Symbol-Libraries/).

## Abrir o crear el símbolo
{: #open-or-create-the-symbol}

1. Abra la biblioteca.
2. Para editar un símbolo existente, haga clic en él en la lista de símbolos de la biblioteca.
3. Para crear un símbolo, haga clic en el botón `+` de la lista de símbolos.
4. El símbolo seleccionado o nuevo se carga en el lienzo del editor.

A continuación, puede modificar los gráficos, los pines y los atributos del símbolo.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Vídeo explicativo que muestra cómo editar una biblioteca."
%}


## Dibujar la forma del símbolo (gráficos)
{: #drawing-the-symbol-shape-graphics}

Use las herramientas de dibujo estándar para crear el contorno del símbolo:

- líneas/polilíneas para los bordes del cuerpo,
- rectángulos/elipses/arcos para los contornos habituales de encapsulados,
- texto para marcas internas opcionales.

Procure que el símbolo sea legible con el nivel de zoom normal del esquema. Las formas sencillas suelen funcionar
mejor que los gráficos muy ornamentados.

## Añadir pines
{: #adding-pins}

Los pines son la única parte eléctricamente activa de un símbolo.

Para cada pin, establezca:

- **Número de pin** (obligatorio y único dentro de un componente),
- **Nombre del pin** (opcional, pero muy recomendable),
- **Tipo eléctrico** (necesario para una DRC precisa),
- **Estilo/forma del pin** (estilo visual),
- **Visibilidad** del texto del nombre/número del pin según sea necesario.

Coloque los pines cuidadosamente en la cuadrícula para que el cableado del esquema resulte sencillo.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Vídeo explicativo que muestra cómo añadir pines."
%}


## Panel de pines
{: #pin-panel}

Puede editar los pines en el panel **Pin**, en el área del **panel inferior**.

Los cambios en el panel Pin se aplican **en tiempo real**: cada cambio de campo envía de inmediato
una acción para actualizar el pin (no hay que pulsar Aceptar/Aplicar por separado).

Secciones del panel Pin:

1. **Nombre**
	- Casilla Mostrar (`show_name`)
	- Campo de texto Nombre (`name`)
	- Casilla Centrar en el pin (`centre_name`)
2. **Número**
	- Casilla Mostrar (`show_number`)
	- Campo de texto Número (`number`)
	- Campo numérico Desplazamiento (`number_pos`)
3. **Tipo**
	- Menú desplegable Forma (`which`)
	- Menú desplegable Eléctrico (`elec`)
	- Campo numérico Longitud (`length`, intervalo de la interfaz: 5..50)

Notas:

- La forma controla la apariencia del símbolo y algunos comportamientos visuales especiales.
- Tanto la forma `Cross` como el tipo eléctrico `Not Connected` dibujan una marca en forma de cruz.
- Los estilos de forma `Power` y `Hidden` se representan con el color de los pines ocultos.

## Tipos eléctricos de pin y comportamiento de DRC
{: #pin-electrical-types-and-drc-behavior}

Es esencial seleccionar el tipo eléctrico correcto. La DRC utiliza estos tipos para detectar
errores de conexión.

Valores actuales en el código fuente de TinyCAD v4 (`elec`):

- `0` Entrada
- `1` Salida
- `2` Tres estados
- `3` Colector abierto
- `4` Pasivo
- `5` Entrada/Salida
- `6` Sin conectar
- `7` Libre
- `8` Sin especificar
- `9` Entrada de alimentación
- `10` Salida de alimentación
- `11` Emisor abierto

Orientación general:

- Marque las señales controladas realmente como **Salida**.
- Marque las señales que solo reciben como **Entrada**.
- Use **Entrada de alimentación/Salida de alimentación** cuando la semántica de alimentación sea relevante para la DRC.
- Use **Sin conectar** solo para pines que deban quedar intencionadamente sin conexión.
- Use **Libre**/**Sin especificar** con prudencia y de manera coherente en toda la biblioteca.

Implicaciones prácticas para la DRC:

- Un tipo de pin incorrecto puede provocar errores de DRC falsos (o esconder errores reales).
- Los nombres de los pines de alimentación deben coincidir con los nombres de alimentación previstos para que el comportamiento automático funcione.

## Pines de alimentación y pines ocultos
{: #power-and-hidden-pins}

Los pines de alimentación y los pines ocultos se muestran al editar el símbolo, pero normalmente
se ocultan cuando el símbolo se coloca en un dibujo.

En el caso concreto de los **pines de alimentación**:

- El nombre del pin actúa como nombre de la red de alimentación.
- La conectividad se establece automáticamente cuando coinciden los nombres de alimentación.
- Normalmente no se dibujan cables directamente hasta estos pines de alimentación ocultos en la
	vista del símbolo colocado.

En el caso de los **pines ocultos**:

- Siguen estando eléctricamente activos.
- Úselos cuando quiera dibujar su propia forma de pin y sus etiquetas.

## Símbolos multiparte (componentes por encapsulado)
{: #multi-part-symbols-parts-per-package}

TinyCAD admite componentes con varias unidades lógicas en un mismo encapsulado (por
ejemplo, puertas cuádruples).

Se usan dos estilos de símbolos multiparte:

1. Símbolos multiparte **homogéneos**:
	 - las partes comparten el mismo contorno,
	 - normalmente solo se diferencian por los números de pin.
2. Símbolos multiparte **heterogéneos**:
	 - las partes pueden tener contornos diferentes,
	 - las partes también pueden tener conjuntos de pines/funciones diferentes.

Use la opción homogénea cuando las partes sean intercambiables; use la heterogénea cuando cada parte
tenga una función distinta.

### Flujo de trabajo multiparte
{: #multi-part-workflow}

1. Decida primero si usará un símbolo homogéneo o heterogéneo.
2. Establezca el número de partes por encapsulado.

Para las partes homogéneas:
- La primera parte define la forma del símbolo y la disposición de los pines

Para las partes heterogéneas:
- Puede dibujar una forma diferente para cada parte

## Atributos y propiedades del símbolo
{: #symbol-attributes-and-properties}

Puede editar los atributos del símbolo en el panel **Symbol**, en el **panel inferior**.

Además de los gráficos y los pines, defina cuidadosamente los atributos del símbolo:

- Nombre principal del símbolo (y alias, si se utilizan),
- Formato predeterminado de **Ref** (por ejemplo, `U?`, `R?`, `C?`),
- **Nombre/Valor** predeterminado,
- Atributos/parámetros adicionales (por ejemplo, encapsulado/huella, campos del
	modelo de simulación o metadatos específicos del proyecto).

## Configurar un modelo SPICE
{: #set-a-spice-model}

Seleccione el símbolo en una biblioteca editable y abra su pestaña **SPICE**. Elija **Bundled → Find SPICE model…** para vincular un modelo y verificar su asignación de pines, o **Custom** para editar la plantilla de instancia y el texto del modelo. Guarde la biblioteca para aplicar el valor predeterminado a futuras colocaciones. Consulte [Modelos SPICE incluidos](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) para obtener información sobre el selector, la selección de modelos y las copias personalizadas.

## Guardar, duplicar, cambiar el nombre y eliminar
{: #save-duplicate-rename-delete}

Acciones habituales de administración de símbolos al editar una biblioteca:

- **Guardar/actualizar** el símbolo actual para guardar los cambios.
- **Duplicar** para crear variantes (se recomienda en lugar de modificar de forma
	destructiva un símbolo base).
- **Cambiar el nombre** para estandarizar la nomenclatura.
- **Eliminar** símbolos obsoletos (deshaga la acción si elimina uno por accidente).

Use la duplicación para variantes de encapsulado/valor que compartan los gráficos, pero difieran en
los valores predeterminados.

## Lista de comprobación para validar un símbolo antes de publicarlo
{: #validation-checklist-before-publishing-a-symbol}

Antes de usar un símbolo de forma generalizada, compruebe lo siguiente:

1. Los pines están en la cuadrícula y son fáciles de cablear.
2. Los números de pin están completos y son únicos en cada parte.
3. Los tipos eléctricos están correctamente asignados a todos los pines.
4. El comportamiento de los pines de alimentación/ocultos es intencionado.
5. La configuración multiparte (si existe) es correcta.
6. Los valores predeterminados de nombre/referencia son adecuados.
7. El símbolo es legible con el nivel de zoom normal del dibujo.

A continuación, coloque el símbolo en un esquema de prueba y ejecute la DRC.

## Consejos para solucionar problemas
{: #troubleshooting-tips}

- **Los cables no se conectan al símbolo:** compruebe la ubicación de los extremos de los pines y
	la alineación con la cuadrícula.
- **Errores de DRC inesperados:** verifique el tipo eléctrico de cada pin.
- **Comportamiento incorrecto de una parte en símbolos multiparte:** vuelva a comprobar la selección de parte y la
	numeración de los pines de cada parte.
- **La alimentación no se conecta automáticamente:** compruebe que los nombres de los pines de alimentación coincidan con los
	nombres de red previstos.

## Páginas relacionadas
{: #related-pages}

- [Bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/)
- [Uso de bibliotecas de símbolos](../Using-Symbol-Libraries/)
- [Símbolos](../Symbols/)
- [Comprobación de reglas de diseño](../Design-Rules-Check/)

- Volver a [Símbolos y bibliotecas](../Symbols-and-Libraries/)
- Volver al [índice de v4](../CONTENTS/)
