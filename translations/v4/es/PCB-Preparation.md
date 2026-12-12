---
layout: default
---
# Preparar un dibujo para el diseño de PCB
{: #prepare-a-drawing-for-pcb-layout}

Pregunta qué formato de lista de conexiones y qué nombres de huellas espera la herramienta de PCB de destino. TinyCAD exporta los datos de componentes y conexiones. La colocación de componentes en la placa y el trazado de pistas se realizan en el programa de PCB.

## Comprobar el esquema
{: #check-the-schematic}

1. Guarda el dibujo. En un [proyecto jerárquico](../Hierarchical-Designs/), abre el proyecto principal y resuelve cualquier hoja secundaria que falte.
2. [Asigna referencias (Assign references)](../Annotate-Symbols/). Comprueba si hay signos de interrogación e identificadores duplicados entre las hojas. Al revisar un diseño, mantén estables las referencias existentes de la placa.
3. [Selecciona cada componente colocado (Select each placed component)](../Component-properties/) y comprueba que su **Package** coincida con la biblioteca de huellas de destino. Compara los números de los pines físicos con los pads de la huella, incluidos los pines de alimentación ocultos y las unidades de componentes con varias partes.
4. [Inspecciona las redes (Inspect the nets)](../Netlist-Editor/). Sigue las conexiones de alimentación, los conectores y las señales que cruzan los límites entre hojas. En Desktop, [ejecuta la comprobación de reglas de diseño (run Design Rules Check)](../Design-Rules-Check/) y revisa todos los resultados.
5. [Genera la lista de conexiones para PCB (Generate the PCB netlist)](../Generate-Netlist/). Selecciona un formato compatible que acepte la herramienta de destino.

## Verificar la transferencia
{: #verify-the-transfer}

Abre la exportación en un editor de texto. Elige una señal conocida y compara los pares de componentes y pines con los de TinyCAD. En el ejemplo del divisor, **OUT** debe conectar **R1.2** y **R2.1**.

<details markdown="1">
<summary>Compara una resistencia colocada con su exportación PADS-PCB</summary>

Selecciona R1. El campo **Package** de este ejemplo contiene `R_0805_2012Metric`. Usa el nombre de huella que requiera tu propia biblioteca de PCB.

![R1 seleccionada en el esquema con Package establecido en R_0805_2012Metric](/v4/Images/tasks/package.png)

Busca R1 en la sección `*PART*` del archivo exportado. El nombre que aparece junto a ella debe coincidir exactamente con el campo Package.

![La exportación PADS-PCB asocia R1 con R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

Después de la importación, revisa si faltan huellas y si hay pads sin correspondencia. Compara los componentes físicos con la [lista de materiales](../Bill-Of-Materials/). Si falta una conexión, [corrígela en el dibujo](../Connection-problems/) y vuelve a generar el archivo para que las exportaciones futuras conserven la corrección.
