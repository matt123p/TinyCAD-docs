---
layout: default
---
# Comprobación de reglas de diseño
{: #design-rules-check}

Use la comprobación de reglas de diseño para detectar problemas graves de conectividad en el esquema antes de generar salidas, como listas de conexiones o VHDL.

Comprueba el cableado y las combinaciones de tipos de pines para detectar errores eléctricos comunes (por ejemplo, salidas incompatibles conectadas entre sí). **No** garantiza que el circuito funcione correctamente.

Procure que no haya errores de diseño para aumentar la confianza en la corrección del esquema.

## Ejecutar la comprobación de reglas de diseño
{: #run-design-rules-check}

1. Abra el diseño.
2. En Desktop, elija **Tools → Check Design Rules**.
3. En el cuadro de diálogo de reglas, active o desactive las comprobaciones que desee.
4. Seleccione **OK** para ejecutar la comprobación.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Tutorial en vídeo que muestra cómo ejecutar y utilizar el comprobador de reglas de diseño."
%}


## Interpretar los resultados
{: #reading-the-results}

- Cada error detectado se marca en el esquema con un círculo rojo.
- Junto al diseño aparece una lista de errores.
- Al seleccionar un error de la lista, se centra esa ubicación en el dibujo.
- En un [proyecto jerárquico](../Hierarchical-Designs/), ejecute la comprobación desde el esquema principal. La comprobación recorre los dibujos vinculados e informa de errores de jerarquía, como archivos ausentes o puertos que no coinciden. La columna **File / instance** identifica el origen. Seleccione un resultado para abrir el dibujo afectado e ir a la ubicación indicada.

## Borrar errores y volver a comprobar
{: #clear-and-re-check}

- Seleccione **Close** en la lista de errores para quitar todos los marcadores de error actuales.
- Los círculos de error son marcadores temporales de revisión: no se guardan con el diseño.

- Volver a [Advanced](../Advanced/)
- Volver a [contenido de v4](../CONTENTS/)
