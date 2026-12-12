---
layout: default
---
# Ordenar automáticamente un circuito
{: #tidy-up-a-circuit-automatically}

**Auto-layout** ordena un esquema existente ajustando la posición de los componentes, los cables y las etiquetas. Úselo para facilitar la lectura de un circuito saturado, reducir los codos innecesarios o mejorar el espaciado de las referencias y los valores.

Funciona en la **hoja de esquema actual**, tanto en el navegador como en Desktop App. Conserva las conexiones eléctricas existentes; no deduce qué conexiones pretendía dibujar ni crea un circuito desde cero.

## Abrir Auto-layout
{: #open-auto-layout}

En cualquiera de los dos productos, elija **Auto-layout** en la barra de herramientas, justo al lado de **Simulation**. En Desktop también puede elegir **Tools → Auto-layout**.

Seleccione primero una hoja de esquema. La herramienta no está disponible mientras edita una biblioteca o consulta una hoja de Simulation.

## Elegir qué ordenar
{: #choose-what-to-tidy}

La opción **Apply to** del cuadro de diálogo ofrece lo siguiente:

- **Whole sheet** — ordena los elementos de circuito compatibles de la hoja actual.
- **Selected Items** — ordena solo los elementos de circuito seleccionados, mantiene fijos los elementos fuera de la selección y conserva las conexiones en sus límites.

Para trabajar en una zona pequeña, seleccione sus componentes junto con los cables y las etiquetas que quiera ajustar antes de abrir el cuadro de diálogo. Selected Items es la opción predeterminada cuando la selección contiene un elemento de circuito compatible. Se desactiva si la selección contiene solo objetos no compatibles, como cuadros de notas o formas de dibujo, o si no hay nada seleccionado.

Una selección puede incluir símbolos, cables, etiquetas de red, símbolos de alimentación, marcadores de sin conexión y uniones. Un componente fuera de la selección no se mueve solo por estar conectado a un componente seleccionado.

## Elegir la intensidad
{: #choose-the-strength}

**Strength** controla cuánto puede cambiar la ubicación de los componentes:

| Intensidad | Qué puede cambiar |
| --- | --- |
| **Low** | Mantiene fijos los componentes grandes; los componentes más pequeños, los cables y las etiquetas aún pueden moverse. |
| **Medium** | Permite mover hasta dos componentes grandes, además de los más pequeños, los cables y las etiquetas. Es la opción predeterminada. |
| **High** | Permite mover todos los componentes aptos, junto con los cables y las etiquetas. |

Empiece con Low si quiere conservar la disposición principal. Use Medium o High cuando el circuito necesite más espacio para reorganizarse. Low no es una opción solo para etiquetas: también puede cambiar la posición de los componentes pequeños y las rutas de los cables.

El tamaño «grande» se determina a partir de la geometría del símbolo y del número de pines, no de su importancia eléctrica. Cambiar la intensidad no rota, redimensiona ni sustituye los componentes, ni modifica sus referencias, valores o ajustes de modelo.

## Ejecutar y revisar el resultado
{: #run-and-review-the-result}

1. Abra un dibujo o una copia editable de un [ejemplo incluido](../Bundled-Examples/).
2. Seleccione la zona que quiera ordenar si desea limitar la operación.
3. Abra **Auto-layout**, elija **Apply to** y **Strength** y, a continuación, seleccione **Apply**.
4. Espere mientras se muestra **Arranging layout…**. Si el resultado es satisfactorio, se aplica de inmediato y el cuadro de diálogo se cierra.
5. Revise el resultado. Use **Undo** para revertir toda la operación de ordenación de una vez si prefiere la disposición original.

[Descargue la cadena de resistencias desordenada](/v4/examples/Resistor-chain.dsn) para probar los mismos pasos. Elija **Whole sheet** y **High**. Compare los pares de pines en el panel Netlist antes y después de ordenar los cables.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Acorte los desvíos de cable entre seis resistencias. Use Undo y Redo para comparar el trazado con el mismo nivel de zoom." %}

**Cancel** detiene el cálculo y cierra el cuadro de diálogo sin aplicar los cambios. Si la hoja cambia mientras la herramienta se está ejecutando, se descarta el resultado; vuelva a ejecutarla para la hoja actual.

**No layout improvements were found** significa que la herramienta no encontró cambios aceptables dentro del ámbito y la intensidad elegidos. El dibujo permanece sin cambios. Puede cerrar el cuadro de diálogo, seleccionar otra zona, probar con otra intensidad o hacer un ajuste manual.

## Qué mejora la herramienta
{: #what-the-tool-improves}

Auto-layout busca varios tipos de mejora:

- Posiciones más legibles para el texto de referencia y valor de los componentes, manteniendo juntos los campos y despejados de los gráficos cercanos, los cables y otros textos.
- Mejores posiciones para las etiquetas de red sencillas a lo largo de los cables que las sostienen, alineando las etiquetas relacionadas cuando sea posible.
- Rutas de cables ortogonales más sencillas, desvíos innecesarios más cortos y salidas más claras desde los pines de los componentes.
- Ubicación más compacta de los componentes conectados y espaciado regular de los componentes repetidos.
- Rutas paralelas ordenadas para cables relacionados cuando sus conexiones y el espacio disponible lo permiten.

No rediseña cuadros de notas, buses, indicadores de puerto con forma, gráficos de biblioteca ni elementos de página. Algunos símbolos densos o inusuales aún requieren ajustes manuales. Un cable más largo puede ser el mejor resultado si deja espacio para una etiqueta o mantiene despejada una conexión.

## Comprobar las conexiones antes de ordenar
{: #check-connections-before-tidying}

Auto-layout toma la **conectividad existente del dibujo como punto de partida**. Comprueba tanto la pertenencia a la red eléctrica como las conexiones físicas de los cables antes de aceptar los cambios. En esas comprobaciones, las etiquetas de red con nombre no pueden ocultar un cable físicamente desconectado.

Un cable que pasa por el extremo de otro cable o por un conector puede establecer una conexión eléctrica incluso sin un punto de unión visible. Si ese contacto es accidental, corríjalo antes de ejecutar Auto-layout: la herramienta no puede determinar que una conexión existente se deba a un error de dibujo. No mueve uniones ambiguas para unir redes que antes estaban separadas.

Después de ordenar, revise las derivaciones, las conexiones de los pines y las rutas alrededor de los conectores sin usar. Use [Design Rules Check](../Design-Rules-Check/) cuando corresponda y compare el circuito con las conexiones previstas. Si un dibujo de simulación aparece marcado como modificado, [vuelva a ejecutarla](../Simulation/) antes de considerar que los resultados anteriores son mediciones del dibujo actual.

## ¿Auto-layout o Point-to-Point Wire?
{: #auto-layout-or-point-to-point-wire}

Use **Auto-layout** para ordenar la geometría que ya existe en el esquema. Use [Point-to-Point Wire](../Wires/#auto-routing) cuando quiera crear una nueva conexión trazada entre dos extremos. La [herramienta Wire](../Wires/#placing-wires) habitual le permite elegir usted mismo cada esquina.

Consulte también [Snap to Grid](../Snap-to-Grid/), [Labels](../Labels/) y [Page Size](../Page-Size/).
