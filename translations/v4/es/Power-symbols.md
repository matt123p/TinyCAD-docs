---
layout: default
---
# Añadir alimentación y tierra
{: #add-power-and-ground}

Los símbolos de alimentación indican la conexión a redes de alimentación con nombre, como `GND`, `+5V`,
`VCC` o `+3V3`.

Todos los símbolos de alimentación con el mismo nombre se consideran conectados eléctricamente.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Recorrido en vídeo que muestra cómo colocar símbolos de alimentación."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Descargar
	</a>
</p>

## Cómo funcionan los símbolos de alimentación
{: #how-power-symbols-work}

- La conectividad de la red se basa en el **nombre de alimentación**.
- La **forma** es solo visual y no modifica la conectividad.
- Las opciones de orientación y forma sirven para facilitar la lectura y definir el estilo de dibujo.

Use nombres coherentes en todo el diseño para evitar que las redes de alimentación queden divididas.

## Reglas de colocación
{: #placement-rules}

1. Seleccione la herramienta Alimentación.
2. Elija la orientación, la forma y el nombre.
3. Coloque el símbolo y conecte al extremo de su patilla.

Conecte los cables al extremo de la patilla del símbolo de alimentación (no solo cerca del gráfico) para que se
reconozca la conexión.

## Patillas de alimentación ocultas en los símbolos
{: #hidden-power-pins-on-symbols}

Algunos símbolos de biblioteca utilizan patillas de alimentación ocultas (por ejemplo, muchas familias lógicas).
Estas patillas se conectan automáticamente a las redes de alimentación con nombres coincidentes.

Use los mismos nombres que espera la biblioteca de símbolos (por ejemplo, `VCC`/`GND` cuando
sea necesario) para que las conexiones de alimentación automáticas funcionen correctamente.

## Edición y estilos
{: #editing-and-styles}

Puede cambiar la forma de un símbolo de alimentación seleccionándolo y, a continuación, eligiendo una forma nueva en
la barra de herramientas.

## Comportamiento en varias hojas
{: #multi-sheet-behavior}

Los nombres de las redes de alimentación son globales dentro del contexto de diseño utilizado para generar la lista de redes.
El uso de nombres coherentes en todas las hojas garantiza la conectividad de alimentación prevista.

[Compruebe las patillas de alimentación ocultas](../Symbol-pins/#power-and-hidden-pins) al crear un símbolo de biblioteca. Para la simulación, [conecte el nodo SPICE 0](../Simulation/#ground-connections-and-models). Una red llamada GND por sí sola no establece esa referencia.
