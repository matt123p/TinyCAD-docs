---
layout: default
---
# Dibujos con varias hojas
{: #multiple-sheet-drawings}

Un dibujo de TinyCAD puede contener varias hojas esquemáticas en **un solo archivo**. Cada hoja tiene su propia área de dibujo y una pestaña debajo del lienzo. Use las pestañas para trabajar en una hoja a la vez; en conjunto, las hojas esquemáticas describen un circuito.

## ¿Por qué usar varias hojas?
{: #why-use-multiple-sheets}

Las hojas múltiples permiten organizar un diseño en secciones comprensibles, en lugar de reducirlo todo para que quepa en una página abarrotada. Por ejemplo:

| Hoja | Qué podría contener |
| --- | --- |
| **Alimentación** | Conector de entrada, protección, reguladores y líneas de alimentación |
| **Control** | Procesador, reloj, reinicio y conexiones de programación |
| **Sensores** | Entradas de medición y sus circuitos de interfaz |
| **Salidas** | Controladores, relés, motores, pantallas o conectores externos |

Así, cada sección resulta más fácil de dibujar, revisar e imprimir con un tamaño legible. Puede mantener juntos los componentes relacionados, asignar a cada página un propósito claro y ordenar las páginas siguiendo una secuencia de lectura útil. Para un diseño pequeño, una sola hoja puede resultar más clara.

Una hoja forma parte del dibujo actual. En el modo Proyecto, puede combinar varias hojas con [diseños jerárquicos](../Hierarchical-Designs/). Coloque dibujos secundarios vinculados en cualquier hoja esquemática del dibujo principal. Cada dibujo secundario también puede tener varias hojas.

## Crear y cambiar de hoja
{: #create-and-switch-sheets}

1. Abra el dibujo y busque las pestañas de las hojas debajo del lienzo.
2. Seleccione **+**, junto a las pestañas. Su información emergente es **Add new sheet** (Añadir nueva hoja).
3. Introduzca un **Sheet Name** (Nombre de hoja), como `Control`, y seleccione **Add** (Añadir).
4. La nueva hoja pasa a ser la hoja activa. Coloque allí componentes y cables, o mueva elementos seleccionados desde otra hoja mediante Cortar y Pegar.
5. Seleccione la pestaña de cualquier hoja para volver a ella. Cambiar de hoja no descarta su contenido.

Use nombres distintos y descriptivos para que quien lea el esquema pueda encontrar la sección que necesita.

## Cambiar el nombre de una hoja
{: #rename-a-sheet}

1. Seleccione la pestaña de la hoja.
2. Abra el pequeño menú de flecha junto a su nombre.
3. Seleccione **Rename** (Cambiar nombre), introduzca el nuevo **Sheet Name** (Nombre de hoja) y, a continuación, seleccione **Rename** (Cambiar nombre) en el cuadro de diálogo.

Cambiar el nombre modifica el nombre de la página. No cambia los designadores de los componentes ni las etiquetas de red, y tampoco modifica las conexiones eléctricas.

## Cambiar el orden de las hojas
{: #change-the-sheet-order}

Arrastre la pestaña de una hoja sobre otra para moverla a esa posición. También puede seleccionar una pestaña, abrir su menú de flecha y seleccionar **Move left** (Mover a la izquierda) o **Move right** (Mover a la derecha) para moverla una posición cada vez.

Reordenar cambia la secuencia de las páginas, no los componentes ni las conexiones del circuito. Úselo para colocar primero la sección de alimentación, agrupar funciones relacionadas o situar las páginas complementarias después del circuito principal. Arrastre la **pestaña** cuando quiera reordenar las páginas; al arrastrar un componente, se mueve ese componente.

## Vídeo: organizar hojas y conectarlas con etiquetas
{: #video-organise-sheets-and-connect-them-with-labels}

El recorrido comienza con **Open Example → SPICE tutorial → divider** (Abrir ejemplo → Tutorial de SPICE → Divisor). Cambia el nombre de la hoja Circuit a Power, crea Control, reordena las pestañas y luego mueve R2 a Control. Las etiquetas OUT coincidentes y las conexiones a tierra llamadas 0 vuelven a conectar el divisor a través de las dos hojas esquemáticas. La vista Netlist confirma que R1 y R2 comparten la red OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Cree, cambie el nombre y reordene las hojas; luego use etiquetas coincidentes para conectar un divisor entre Power y Control." %}

El ejemplo también contiene una hoja Simulation marcada con un reloj. Esa hoja almacena los ajustes y los resultados del análisis; es distinta de una página esquemática. Todas las hojas esquemáticas siguen contribuyendo al mismo circuito simulado.

## Crear conexiones entre hojas
{: #make-connections-between-sheets}

Un cable no puede continuar físicamente en otra página. En su lugar, use **etiquetas eléctricamente activas con el mismo nombre** en los puntos que quiera conectar. TinyCAD trata esos puntos como una sola red en todas las hojas esquemáticas del dibujo.

Por ejemplo, una salida de regulador etiquetada como `+3V3` en Power puede alimentar una entrada de procesador etiquetada como `+3V3` en Control. Una señal etiquetada como `RESET` puede conectar un circuito de reinicio en una hoja con un procesador en otra. Las etiquetas deben estar conectadas a los cables o pines previstos.

### Colocar una etiqueta de red compartida
{: #place-a-shared-net-label}

1. En la primera hoja, dibuje el cable local hasta el pin del componente como de costumbre.
2. Seleccione la herramienta **Label** (Etiqueta) y coloque su punto de conexión eléctrica sobre ese cable o pin. No basta con escribir texto cerca.
3. Edite el texto de la etiqueta para asignarle un nombre claro, como `RESET` o `I2C_SDA`. Seleccione el texto de la etiqueta para editarlo; sustituya el texto predeterminado `Label`.
4. Cambie a la otra hoja y coloque otra etiqueta Label en el cable o pin que deba unirse a la misma red.
5. Introduzca el **mismo nombre exacto**, con la misma ortografía, los mismos espacios y las mismas mayúsculas y minúsculas.
6. Repita el proceso en las demás hojas donde necesite esa misma red eléctrica.

Use la [herramienta Label](../Labels/), no la [herramienta Text](../Text/). Una nota que diga RESET documenta el dibujo; una etiqueta Label que diga RESET crea una conexión eléctrica.

### Ejemplo práctico: un divisor en dos hojas
{: #worked-example-a-divider-on-two-sheets}

Divida el divisor habitual de 5 V en una sección de alimentación y una sección de carga:

| Hoja | Componentes | Conexiones compartidas |
| --- | --- | --- |
| **Power** | V1 = 5 V y R1 = 1 kΩ | El cable de salida de R1 lleva la etiqueta **OUT**; el retorno de V1 se conecta a tierra **0**. |
| **Control** | R2 = 1 kΩ | El pin superior de R2 lleva la etiqueta **OUT** y el inferior se conecta a un símbolo de alimentación de tierra llamado **0**. |

OUT conecta R1 con R2 entre las hojas. Los nombres de tierra coincidentes conectan el retorno de R2 con la tierra 0 de Power. No hay ningún cable dibujado entre las páginas, pero el circuito eléctrico sigue siendo V1 → R1 → R2 → retorno. Con los valores originales, la salida del punto de operación sigue siendo 2.5 V.

El vídeo mueve R2 mediante **Cut and Paste** (Cortar y Pegar), conservando su designador en lugar de crear un segundo R2. Al añadir más componentes, mantenga designadores únicos en todo el dibujo para que las listas de redes y los informes identifiquen el componente previsto.

## Los nombres de las etiquetas se aplican a todo el dibujo
{: #label-names-apply-to-the-whole-drawing}

Los nombres compartidos son útiles, pero también facilitan la conexión accidental de secciones no relacionadas. Una etiqueta llamada `OUT` en tres hojas distintas conecta las tres ubicaciones; no es local a cada página. Use nombres más específicos, como `SENSOR_OUT` y `AUDIO_OUT`, cuando las señales deban permanecer separadas.

Los nombres de las hojas y el orden de las pestañas no proporcionan aislamiento eléctrico. La forma de una etiqueta también es solo una convención visual: los estilos de etiqueta simple, de entrada, de salida y bidireccional con el mismo nombre pertenecen a la misma red. Elija las formas para ayudar a los lectores a seguir la dirección prevista de la señal, y los nombres para definir la conectividad.

[Los símbolos de alimentación](../Power-symbols/) también proporcionan conexiones de alimentación compartidas y con nombre. Mantenga la coherencia de los nombres: `+3V3` y `3V3` son nombres distintos. Para SPICE, use una conexión real al nodo **0**; una red independiente llamada GND no se convierte automáticamente en la referencia de tierra del simulador.

## Comprobar las conexiones entre hojas
{: #check-the-cross-sheet-connections}

Use el menú de modo del panel de lista inferior para cambiar de **Symbols** (Símbolos) a **Netlist** (Lista de redes). Busque la etiqueta compartida e inspeccione los designadores de los componentes y los números de pin conectados. La columna Sheet indica el elemento principal representado por la fila; la columna Symbols puede incluir componentes de otras hojas conectados a esa misma red. En el ejemplo, OUT incluye tanto R1 como R2.

Si falta la conexión, compruebe el punto de conexión de la etiqueta y que el texto sea exactamente igual en ambas páginas. Si componentes no relacionados comparten una red, busque en otras partes del dibujo un nombre de etiqueta reutilizado. [Design Rules Check](../Design-Rules-Check/) puede ayudar a identificar problemas eléctricos, pero no puede determinar si quería que dos redes con el mismo nombre estuvieran separadas.

Consulte [Netlist Editor](../Netlist-Editor/) y [Labels](../Labels/) para obtener más información. En un dibujo de simulación, vuelva a ejecutar el análisis después de cambiar el circuito para que el resultado refleje todas las hojas esquemáticas actuales.

## Guardar el dibujo completo
{: #save-the-complete-drawing}

**Save** (Guardar) guarda todas las hojas juntas. Los dibujos normales usan `.dsn`; los dibujos que contienen contenido de simulación usan [`.dzn`](../Simulation/#dzn-simulation-drawings). No es necesario guardar cada hoja por separado.

- Volver a [Dibujo](../User-guide/)
