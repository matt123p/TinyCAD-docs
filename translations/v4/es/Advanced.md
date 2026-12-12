---
layout: default
---
# Generar listas de materiales y archivos de diseño
{: #generating-parts-lists-and-design-files}

[Compruebe primero el circuito](../Checking/). Elija el formato de salida según las necesidades del destinatario.

| Destinatario o tarea | Qué generar |
| --- | --- |
| Pedir componentes o estimar costes | [Generar una lista de materiales](../Bill-Of-Materials/). Añada los campos de proveedor, número de pieza y precio; después, guarde el CSV. |
| Transferir conexiones a una herramienta de PCB | [Prepare las referencias y los encapsulados](../PCB-Preparation/) y, a continuación, [exporte la netlist](../Generate-Netlist/) en el formato de la herramienta de destino. |
| Ejecutar un simulador externo | [Exporte una netlist SPICE ](../SPICE-output/#inspect-and-export-a-spice-netlist) y compruebe las dependencias del modelo. |
| Describir hardware digital | [Prepare los símbolos y genere VHDL](../VHDL-output/). |
| Incluir un circuito en un informe | [Imprima o exporte un PDF o SVG](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Busque componentes y precios para su BOM**

Con la búsqueda web habilitada, pida al asistente que encuentre códigos de proveedor y precios unitarios. Revise las coincidencias antes de que complete los campos de compra.

[Conectar el asistente de IA](../AI-Setup/)
[Poner precio a los componentes y generar una BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Para inspeccionar qué pines están conectados mientras edita, use la [vista de netlist en tiempo real](../Netlist-Editor/). También puede [ejecutar una simulación dentro de TinyCAD](../Simulation/) sin exportar ningún archivo.

Guarde también el dibujo original. Una lista de materiales o una netlist exportada no puede recuperar la disposición del esquema.
