---
layout: default
---
# Ejecutar una comprobación de reglas de diseño
{: #run-a-design-rules-check}

En TinyCAD Desktop, use **Design Rules Check (Comprobación de reglas de diseño)** para encontrar problemas de cableado y tipos de pin antes de
generar salidas como listas de redes o VHDL.

Comprueba las combinaciones de cableado y tipos de pin para detectar errores eléctricos habituales (por
ejemplo, salidas en conflicto conectadas entre sí). **No** garantiza que el
circuito funcione correctamente.

Revise cada resultado antes de generar archivos para otra herramienta.

En TinyCAD Web, [inspeccione la lista de redes en tiempo real](../Netlist-Editor/) y [compruebe las conexiones inesperadas](../Connection-problems/).

## Ejecutar Design Rules Check (Comprobación de reglas de diseño)
{: #run-design-rules-check}

1. Abra su diseño.
2. En Desktop, elija **Tools → Check Design Rules (Herramientas → Comprobar reglas de diseño)**.
3. En el cuadro de diálogo de reglas, active o desactive las comprobaciones que desee.
4. Seleccione **OK** para ejecutar la comprobación.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Recorrido en vídeo que muestra cómo ejecutar y utilizar el comprobador de reglas de diseño."
%}

## Interpretar los resultados
{: #reading-the-results}

- Cada error detectado se marca en el esquema con un círculo rojo.
- Aparece una lista de errores junto al diseño.
- Al seleccionar un error de la lista, el dibujo se centra en esa ubicación.
- En un [proyecto jerárquico](../Hierarchical-Designs/), ejecute la comprobación desde el esquema principal. Sigue los dibujos vinculados e informa de errores de jerarquía, como archivos que faltan o puertos que no coinciden. La columna **File / instance** identifica el origen. Seleccione un resultado para abrir el dibujo afectado e ir a la ubicación indicada.

## Corregir un error
{: #correct-an-error}

| Resultado | Qué comprobar antes de editar |
| --- | --- |
| Un pin está sin conectar | Acerque la vista y vuelva a conectar el cable al pin. Si un pin no se utiliza intencionalmente, [añada un marcador de no conexión](../No-Connects/). |
| Hay salidas en conflicto | [Resalte la red](../Netlist-Editor/) y compruebe si las etiquetas se han unido accidentalmente. Si el circuito es correcto, verifique los [tipos de pin](../Symbol-pins/) del símbolo. |
| Falta una referencia o está duplicada | [Compruebe la numeración](../Annotate-Symbols/) en todo el dibujo. |
| Falta un archivo hijo o un puerto | [Restablezca el vínculo y compare los nombres de los puertos](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Borrar y volver a comprobar
{: #clear-and-re-check}

- Seleccione **Close** en la lista de errores para quitar todos los marcadores de error actuales.
- Los círculos de error son marcadores temporales de revisión: no se guardan con el	diseño.

Después de corregir el dibujo, vuelva a ejecutar **Tools → Check Design Rules** con las mismas reglas. Cerrar la lista solo borra los marcadores. [Inspeccione la conexión reparada](../Netlist-Editor/) antes de exportar.
