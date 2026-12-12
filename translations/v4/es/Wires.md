---
layout: default
---
# Conectar componentes con cables
{: #connect-components-with-wires}

Los cables son las conexiones eléctricamente activas de un esquema de TinyCAD.

Si necesita conectividad para DRC, la generación de listas de redes, la exportación a SPICE/PCB o la conexión entre hojas,
utilice objetos de cable (no líneas de anotación).

## Por qué son importantes los cables
{: #why-wires-matter}

- Los cables definen las redes eléctricas.
- Los cables se ajustan a los pines de los símbolos y a otros puntos de conexión válidos.
- TinyCAD utiliza la conectividad de los cables para comprobar reglas y generar resultados.

El uso de líneas de anotación en lugar de cables puede parecer correcto visualmente, pero las herramientas considerarán que el circuito está desconectado.

## Modos de trazado de cables
{: #wire-routing-modes}
{: #wire-routing-modes}

En TinyCAD v4.0.11, utilice el selector junto a Wire para elegir cómo se dibujarán los segmentos nuevos.

| Modo | Comportamiento |
|---|---|
| **90°** | Trazado horizontal y vertical. |
| **45°** | Trazado restringido a las direcciones de 45° de TinyCAD. |
| **Libre** | Segmentos rectos en cualquier ángulo. |

Al elegir un modo, se activa Wire y se conserva cualquier vista previa de cable activa. Puede cambiar de modo antes de colocar el siguiente segmento. El ajuste a la cuadrícula es una opción independiente. Para el trazado automático entre dos puntos de conexión, utilice la [herramienta Cable punto a punto (Point-to-Point Wire) adyacente](#auto-routing).

![Selector de la barra de herramientas de cables con las opciones 90°, 45° y Libre.](../Images/wire-routing-modes.png)

## Colocar cables
{: #placing-wires}
{: #placing-wires}

1. Seleccione la herramienta Wire.
2. Haga clic para comenzar desde un punto de conexión válido, aunque no es estrictamente necesario. Puede colocar un cable en cualquier lugar. Sabrá si el punto de conexión es válido porque un círculo rojo indicará la conexión.
3. Haga clic para colocar las esquinas o los segmentos necesarios.
4. Termine en otro punto de conexión válido O
5. Haga clic con el botón derecho para salir del modo de trazado de cables.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Vídeo explicativo sobre cómo colocar cables."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Descargar
	</a>
</p>

## Trazado automático con Cable punto a punto
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Cable punto a punto (Point-to-Point Wire)** elige una ruta entre dos puntos de conexión y coloca
los segmentos de cable por usted. Es práctico para el trabajo diario con el ratón y, especialmente,
en una pantalla táctil, donde tocar dos puntos finales es más fácil que colocar cada esquina.

1. Seleccione **Cable punto a punto (Point-to-Point Wire)**, junto al selector de modo Wire en la barra de herramientas.
2. Haga clic o toque el pin de símbolo inicial o un cable existente. Un círculo rojo marca
   un punto de conexión válido.
3. Desplace el puntero hasta el pin o cable de destino para obtener una vista previa de la ruta automática.
4. Haga clic o toque el destino para colocar la conexión completa. TinyCAD selecciona
   los nuevos segmentos de cable y sale de la herramienta de trazado. Seleccione **Cable punto a punto
   (Point-to-Point Wire)** de nuevo para realizar otra conexión.

A diferencia de la herramienta Wire normal, ambos extremos deben ser puntos de conexión válidos;
hacer clic en un espacio vacío no coloca una esquina. Haga clic con el botón derecho para cancelar una
ruta sin terminar. Si quiere elegir las esquinas usted mismo, utilice [Wire](#placing-wires).

Pruebe el [dibujo de ejemplo de trazado automático](../examples/Auto-route%20example.dsn).
La resistencia y el LED están en la cuadrícula, y la conexión entre ellos está abierta.

Primero, seleccione Cable punto a punto y elija el pin derecho de R1.

![1. Empiece con R1 y D1 desconectados. El círculo rojo marca el pin inicial de R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

A continuación, apunte al pin superior de D1. La vista previa muestra la ruta y su esquina antes
de confirmarla.

![2. Obtenga una vista previa de la ruta automática hasta D1. El círculo rojo marca el pin de destino.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Por último, haga clic o toque el pin de D1. TinyCAD coloca todos los segmentos en una sola operación.

![3. Confirme el destino para colocar la conexión completa, incluida su esquina.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

En una pantalla táctil, puede tocar directamente los dos puntos finales. Para pines pequeños o muy juntos,
use la [lupa](../Touch-controls/#precise-placement-with-the-loupe): apunte
a cada punto final y pulse **Hacer clic**. No es necesario arrastrar por la ruta ni
tocar sus esquinas. Compruebe la conexión terminada y ajuste sus segmentos si es necesario.

## Ajuste y uniones
{: #snapping-and-junctions}

- Los cables se atraen magnéticamente a los pines y a los cables existentes.
- Las uniones se añaden automáticamente cuando es necesario.
- Los cables que se cruzan no se conectan a menos que haya una unión.

## Ordenar un diseño existente
{: #tidying-an-existing-layout}

Utilice [Ordenar diseño (Auto-layout)](../Layout-Tidy-Up/) para reorganizar los componentes, los cables y las etiquetas existentes en toda una hoja o dentro de una selección. Cable punto a punto crea una conexión nueva; Auto-layout ordena las conexiones existentes.

## Editar cables
{: #editing-wires}

Para editar un cable, simplemente haga clic en él. Ahora puede arrastrar el segmento de cable completo arrastrando el propio cable, o mover sus extremos arrastrando los cuadros de desplazamiento.

[Comprobar los pines conectados](../Netlist-Editor/) o [solucionar una conexión que falta](../Connection-problems/). Para resaltar las alimentaciones, [cambiar el color y el grosor de la red](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
