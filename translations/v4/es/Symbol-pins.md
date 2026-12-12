---
layout: default
---
# Definir pines y propiedades eléctricas
{: #define-pins-and-electrical-properties}

[Abra el símbolo de biblioteca](../Editing-a-Symbol/#open-or-create-the-symbol) y mantenga junto al editor el dibujo del encapsulado de la hoja de datos. Compruebe si muestra la vista superior o inferior.

## Añadir pines
{: #adding-pins}

Los pines son la única parte eléctricamente activa de un símbolo.

Para cada pin, configure:

- **Número de pin** (obligatorio y único dentro de una pieza),
- **Nombre del pin** (opcional, pero muy recomendable),
- **Tipo eléctrico** (obligatorio para un DRC preciso),
- **Estilo/forma del pin** (estilo visual),
- **Visibilidad** del texto del nombre/número del pin, según sea necesario.

Coloque los pines con cuidado sobre la cuadrícula para que el cableado del esquema resulte sencillo.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Vídeo explicativo que muestra cómo añadir pines."
%}

## Panel de pines
{: #pin-panel}

En el editor de bibliotecas, abra **Pins**. Haga coincidir el número situado junto a cada punto de conexión con el dibujo del encapsulado. En este ejemplo de DB9, el pin 1 es la conexión superior izquierda y su tipo eléctrico es **Passive**.

![Conector DB9 con el pin 1 en la parte superior izquierda y su número y tipo Passive en la tabla Pins](/v4/Images/tasks/db-pin.png)

Puede editar los pines en el panel **Pin** del área del **panel inferior**.

Las modificaciones del panel Pin son **inmediatas**: cada cambio de campo aplica una actualización del
pin de inmediato (no hay un paso independiente de Aceptar/Aplicar).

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
	- Campo numérico Longitud (`length`, intervalo de la interfaz de usuario 5..50)

Notas:

- La forma controla la apariencia del símbolo y algunos comportamientos visuales especiales.
- Las formas `Cross` y los tipos eléctricos `Not Connected` dibujan ambos una marca en forma de cruz.
- Los estilos de forma `Power` y `Hidden` se muestran usando el color de los pines ocultos.

## Tipos eléctricos de pin y comportamiento del DRC
{: #pin-electrical-types-and-drc-behavior}

Es esencial seleccionar el tipo eléctrico correcto. El DRC utiliza estos tipos para detectar
errores de conexión.

Valores actuales en el código fuente de TinyCAD v4 (`elec`):

- `0` Entrada
- `1` Salida
- `2` Triestado
- `3` Colector abierto
- `4` Pasivo
- `5` Entrada/Salida
- `6` Sin conexión
- `7` Libre
- `8` Sin especificar
- `9` Entrada de alimentación
- `10` Salida de alimentación
- `11` Emisor abierto

Orientación general:

- Marque las señales realmente impulsadas como **Salida**.
- Marque las señales que solo reciben como **Entrada**.
- Use **Entrada de alimentación/Salida de alimentación** cuando la semántica de accionamiento de alimentación sea relevante para el DRC.
- Use **Sin conexión** solo para pines que intencionadamente deban quedar sin conectar.
- Use **Libre**/**Sin especificar** con cautela y de forma coherente en toda una biblioteca.

Implicaciones prácticas para el DRC:

- Un tipo de pin incorrecto puede provocar errores DRC falsos (o hacer que no se detecten errores reales).
- Los nombres de los pines de alimentación deben coincidir con los nombres de alimentación previstos para que funcione el comportamiento automático.

## Pines de alimentación y ocultos
{: #power-and-hidden-pins}

Los pines de alimentación y los ocultos se muestran al editar el símbolo, pero normalmente
se ocultan al colocar el símbolo en un dibujo.

En particular, para los **pines de alimentación**:

- El nombre del pin actúa como nombre de la red de alimentación.
- La conectividad es automática cuando coinciden los nombres de alimentación.
- Normalmente no se dibujan cables directamente hasta estos pines de alimentación ocultos en la
	vista del símbolo colocado.

Para los **pines ocultos**:

- Siguen estando eléctricamente activos.
- Úselos cuando desee dibujar su propia forma de pin y sus etiquetas.

Coloque una copia de prueba y conecte cada pin visible. [Inspeccione los números de pin en la vista Netlist](../Netlist-Editor/), incluidas las alimentaciones. Vuelva a la [lista de comprobación de validación](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
