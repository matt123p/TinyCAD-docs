---
layout: default
---
# Comprobar el circuito
{: #checking-your-circuit}

Empiece con una conexión que pueda predecir a partir del circuito. Por ejemplo, en el [ejemplo del divisor](../Bundled-Examples/), el punto medio **OUT** debería unir el pin 2 de R1 con el pin 1 de R2.

1. [Numere los componentes](../Annotate-Symbols/) para poder distinguir las piezas similares en los informes.
2. [Inspeccione la red](../Netlist-Editor/). Busque **OUT**, pase el cursor sobre la fila y compare los cables resaltados y la lista de pines con el dibujo. Repita el proceso con las alimentaciones y las señales que atraviesan hojas.
3. En TinyCAD Desktop, [ejecute la comprobación de reglas de diseño (Design Rules Check)](../Design-Rules-Check/). Seleccione un resultado para encontrar el pin afectado o el dibujo vinculado.
4. [Corrija las conexiones que falten o sean inesperadas](../Connection-problems/) y repita las comprobaciones.

Una comprobación puede detectar tipos de pin incompatibles. No puede determinar si pretendía conectar dos señales con la misma etiqueta. Verifique que el circuito sea el previsto antes de [generar la salida](../Advanced/) o [ejecutar una simulación](../Prepare-simulation/).
