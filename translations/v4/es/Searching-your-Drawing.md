---
layout: default
---
# Buscar y editar objetos
{: #find-and-edit-objects}

1. Abra **Buscar** (Search) en el panel inferior o pulse **Ctrl+F** mientras el dibujo tenga el foco.
2. Introduzca texto como **R1**. Seleccione un resultado y compruebe qué elemento se resalta.
3. Seleccione el componente en la hoja para [editar su valor o referencia](../Component-properties/). Vuelva a buscar para comprobar el texto nuevo.

Para seguir una señal a través de varios componentes, [busque en la vista de lista de redes (Netlist)](../Netlist-Editor/#find-a-net). Para un dibujo vinculado, use [Buscar jerarquía (Search hierarchy)](../Hierarchical-Designs/#browse-the-hierarchy).

Pruebe a buscar una referencia en el ejemplo descargable de abajo.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Recorrido en vídeo que muestra cómo buscar en un dibujo."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Descargar
	</a>
</p>

## Ocultar objetos temporalmente
{: #temporarily-hiding-objects}

Para acceder a objetos que están debajo de una zona abarrotada del dibujo:

1. Seleccione los objetos que desea apartar.
2. Abra el menú contextual del dibujo (haga clic con el botón derecho o mantenga pulsado en una pantalla táctil)
   y elija **Ocultar seleccionados** (Hide selected).
3. Cuando termine, abra el menú contextual y elija **Mostrar todos los objetos ocultos**
   para restaurar todos los objetos ocultos de la hoja actual.

No se pueden seleccionar objetos ocultos en el lienzo mientras estén ocultos. La ocultación es una
configuración temporal de vista: no elimina objetos ni guarda una marca de ocultación en el
archivo de dibujo. Los objetos ocultos siguen participando en la conectividad eléctrica y
las listas de redes, y siguen apareciendo en las salidas impresas y PDF.
