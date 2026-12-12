---
layout: default
---
# Corregir conexiones ausentes o inesperadas
{: #fix-missing-or-unexpected-connections}

Elige dos pines que deberían estar conectados. [Abre la vista de lista de conexiones (Netlist)](../Netlist-Editor/), busca la primera referencia de componente y localiza su pin en **Símbolos**. Pasa el cursor sobre esa fila. ¿El resaltado llega al segundo pin?

## Falta un pin o un cable
{: #a-pin-or-wire-is-missing}

| Lo que ves | Qué probar |
| --- | --- |
| Una línea llega a un pin, pero el pin no aparece en la red | Acércate con el zoom. Vuelve a dibujar el último segmento con [Cable (Wire)](../Wires/) y espera a que aparezca el indicador de ajuste al pin. Las líneas gráficas no transmiten señales. |
| Una ramificación termina cerca de un cable | Comprueba la unión y el [espaciado de la cuadrícula](../Snap-to-Grid/). Vuelve a conectar la ramificación en el punto previsto. |
| Dos señales con nombre siguen separadas | Comprueba la ortografía y la conexión de ambas [etiquetas](../Labels/). El texto normal no tiene efecto eléctrico. |
| Un bus parece continuo, pero falta una señal | Comprueba los cables etiquetados individuales en ambas [entradas del bus](../Buses/). El nombre del bus describe el grupo. |
| Falta una alimentación | Comprueba el [nombre de alimentación y los pines ocultos](../Power-symbols/). Para SPICE, comprueba también [el nodo 0](../Simulation/#ground-connections-and-models). |
| Un bloque muestra un signo de interrogación o un puerto ausente | [Repara el enlace al elemento hijo](../Hierarchical-Designs/#update-symbols-and-repair-links), haz coincidir los nombres de los pines con las etiquetas del elemento hijo y vuelve a cargar el símbolo. |

## Pines no relacionados comparten una red
{: #unrelated-pins-share-a-net}

1. Pasa el cursor sobre la red y busca un cable que termine en otro cable o pin. Mueve o vuelve a enrutar la conexión no deseada.
2. Comprueba [todas las hojas](../Multiple-Sheet-Drawings/) para encontrar etiquetas y nombres de alimentación repetidos. Cambia el nombre solo de la señal que debería estar separada.
3. Si el comprobador de Desktop informa de salidas en conflicto, compara las funciones de los pines con la hoja de datos antes de cambiar los [tipos de pin](../Symbol-pins/). Marca un pin como [sin usar](../No-Connects/) solo cuando el diseño permita dejarlo sin conectar.

## Verificar la reparación
{: #verify-the-repair}

En este ejemplo, sigue el cable resaltado desde R1.1. Termina justo encima del LED. La red 3 solo incluye R1.1, y D1.1 aparece en una fila aparte.

![La red 3 resaltada termina antes de D1.1 e incluye solo R1.1](/v4/Images/tasks/missed.png)

Vuelve a dibujar el último segmento para que se ajuste a D1.1. Pasa de nuevo el cursor sobre la red 3. Ahora el resaltado llega al LED y **Símbolos** muestra ambos pines.

![La misma red ahora llega al LED e incluye R1.1 y D1.1](/v4/Images/tasks/connected.png)

Comprueba que no queden pines no relacionados. En Desktop, [vuelve a ejecutar la comprobación de reglas de diseño](../Design-Rules-Check/). Regenera una lista de conexiones exportada o vuelve a ejecutar una simulación para ver el cambio en los resultados.
