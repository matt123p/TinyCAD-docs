---
layout: default
---
# Agrupar señales con buses
{: #group-signals-with-buses}

Un bus es una ayuda de dibujo esquemático que permite mostrar grupos de señales relacionadas. Los buses mejoran la legibilidad, especialmente cuando muchos cables similares van juntos.

En TinyCAD, la conectividad eléctrica real se establece mediante **cables y etiquetas de red**. Un bus por sí solo no conecta eléctricamente las señales.

## Dibujo de ejemplo
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Descargar
	</a>
</p>

## Flujo de trabajo con buses
{: #bus-workflow}

1. Dibuje la línea del bus por donde deban ir las señales agrupadas.
2. Coloque entradas de bus donde las señales individuales se ramifiquen.
3. Dibuje cables desde cada entrada de bus hasta los pines de los símbolos o los puntos de conexión.
4. Coloque etiquetas en esos cables (por ejemplo, `D0`, `D1`, `D2`...).
5. Repita las etiquetas y los cables en el bus de destino, usando los mismos nombres.

Cuando las etiquetas coinciden, esas redes quedan conectadas.

## Objetos de bus en TinyCAD
{: #bus-objects-in-tinycad}

- **Bus**: recorrido principal agrupado; útil para organizar muchas conexiones.
- **Entrada de bus (Bus Entry)**: entrada o salida visual del bus a un único cable.
- **Nombre del bus (Bus Name)**: texto sobre un bus (por ejemplo, `Data Bus` o el número de conductores).

Los nombres de bus describen la intención para las personas; las etiquetas de los cables proporcionan a las herramientas la identidad eléctrica de la red.

## Consejos sobre nombres y repetición
{: #naming-and-repeat-tips}

- Mantenga las etiquetas de las señales del bus coherentes de un extremo a otro (`A0..A15`, `D0..D7`, etc.).
- Use las opciones de repetición para agilizar la colocación de entradas y la asignación de etiquetas secuenciales.
- El orden de los nombres de las señales puede diferir en cada extremo, siempre que los nombres coincidan.

## Uniones
{: #junctions}

Los buses no requieren puntos de unión en la propia línea del bus.

## Buses y dibujos con varias hojas
{: #buses-and-multi-sheet-drawings}

En distintas hojas, reutilice las mismas etiquetas de señal para conectar las redes correspondientes.
Los gráficos y nombres de los buses mejoran la legibilidad, mientras que los nombres de las etiquetas definen la conectividad para la generación de listas de redes y la comprobación de reglas de diseño (DRC).

[Compruebe las etiquetas de señal](../Labels/) en cada [hoja](../Multiple-Sheet-Drawings/) y, a continuación, [resalte cada red](../Netlist-Editor/) para verificar los puntos finales.
