---
layout: default
---
# Conectar señales con etiquetas
{: #connect-signals-with-labels}

Las etiquetas son nombres de red eléctricamente activos. Todos los cables con el mismo nombre de etiqueta
se consideran conectados, aunque no haya ningún cable físico dibujado entre ellos.

Use etiquetas para:

- conectar puntos muy distantes entre sí en la misma hoja,
- reducir el desorden visual en esquemas densos,
- conectar redes entre hojas del mismo dibujo,
- enlazar pines de símbolos jerárquicos con redes internas.

## Cómo funcionan las etiquetas
{: #how-labels-work}

- Una etiqueta se conecta al cable que hay debajo.
- La conectividad se basa en el **texto de la etiqueta**, no en su ubicación.
- La **forma** de la etiqueta es solo un estilo visual y no modifica la conectividad,
	la generación de listas de redes ni el comportamiento de DRC.
- Use el mismo nombre en todos los lugares donde quiera una única red eléctrica.

## Pautas para asignar nombres a las etiquetas
{: #label-naming-guidelines}

- Use nombres de red claros, como `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Mantenga una nomenclatura coherente en todo el diseño.
- Evite variaciones accidentales (`GND` frente a `GN D`, `CLK` frente a `Clk`), porque crean redes distintas.
- Si la nomenclatura incluye números, la colocación repetida puede incrementar o disminuir
	los sufijos numéricos mediante las opciones de nombre Repeat Direction (Dirección de repetición).

## Formas de las etiquetas y motivos para usarlas
{: #label-shapes-and-why-to-use-them}

TinyCAD ofrece varias formas de etiqueta en las opciones de la herramienta de etiquetas. Elija la forma
por legibilidad y estilo de dibujo; todas las formas son eléctricamente equivalentes.

Motivos habituales para usar distintas formas:

- distinguir las redes que se reutilizan con frecuencia de las redes locales de uso puntual,
- destacar visualmente las conexiones fuera de hoja o entre bloques,
- indicar la dirección o la finalidad de la señal a quienes consulten el esquema,
- adaptarse al estilo de esquemas de su equipo o empresa.

Regla práctica: elija un conjunto reducido de formas y úselas de manera coherente para que quienes consulten el diagrama
puedan examinarlo rápidamente.

## Colocar y editar etiquetas
{: #placing-and-editing-labels}

1. Seleccione la herramienta Etiqueta (Label).
2. Introduzca el nombre de la red.
3. Elija la orientación y la forma según sea necesario.
4. Coloque la etiqueta sobre el cable correspondiente.
5. Repita el proceso en cada ubicación que deba conectarse a esa red.

## Etiquetas en dibujos de varias hojas
{: #labels-with-multi-sheet-drawings}

En un archivo de dibujo de varias hojas, las etiquetas son el método habitual para conectar redes entre
hojas. Consulte [Dibujos de varias hojas](../Multiple-Sheet-Drawings/) para ver un ejemplo práctico y un vídeo sobre la gestión de hojas y las etiquetas entre hojas.

- El mismo nombre de etiqueta en distintas hojas representa la misma red eléctrica.
- Este enlace entre hojas se utiliza al generar listas de redes.
- Use nombres estables e inequívocos para las redes compartidas (`+3V3`, `GND`, `I2C_SDA`,
	`I2C_SCL`, etc.).

Flujo de trabajo recomendado:

1. Defina de antemano los nombres de las redes comunes.
2. Reutilice exactamente esos nombres en cada hoja.
3. [Inspeccione la red](../Netlist-Editor/) y compare la lista de pines con las conexiones previstas.
