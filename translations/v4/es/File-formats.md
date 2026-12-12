---
layout: default
---
# Formatos de archivo
{: #file-formats}

| Archivo | Qué contiene | Qué hacer con él |
| --- | --- | --- |
| **.dsn** | Esquema ordinario de TinyCAD, incluidas sus hojas | [Abra y guarde el dibujo](../Save-and-share/). Incluya los documentos secundarios vinculados al compartirlo. |
| **.dzn** | Dibujo comprimido de la versión 4 con contenido de simulación y los resultados conservados | [Ábralo en la versión 4](../Simulation/#dzn-simulation-drawings). Mantenga la extensión incluso al guardarlo sin resultados. |
| **.tcproject** | Configuración del proyecto, incluidas las rutas de las bibliotecas del proyecto | Guárdelo en la [carpeta del proyecto](../Share-projects/) junto con los demás archivos. |
| **.tclib** | Definiciones de símbolos reutilizables | [Añada o edite una biblioteca](../Custom-symbol-libraries/). |
| **.kicad_sym** | Biblioteca de símbolos de KiCad | [Importe símbolos](../Importing-Symbols-from-KiCAD/) a un diseño o una biblioteca. |
| **.csv** | Datos tabulares, como una lista de componentes | [Guarde una BOM](../Bill-Of-Materials/) o ábrala en una hoja de cálculo. |
| **.net**, **.scr** | Datos de intercambio de PCB o un script de Eagle | [Elija el formato de destino](../Generate-Netlist/) antes de exportar. |
| **.cir** | Texto SPICE para un simulador de circuitos | [Inspeccione o exporte SPICE](../SPICE-output/). Use el dibujo complementario para editar el esquema. |
| **.vhdl** | Descripción de hardware digital | [Genere VHDL](../VHDL-output/). |
| **.pdf**, **.svg** | Páginas imprimibles o una ilustración de una sola hoja | [Exporte una copia](../Printing/) y conserve el dibujo original para editarlo. |

Cambiar la extensión de un nombre de archivo no convierte el archivo. Conserve una copia de seguridad al intercambiar archivos con [versiones anteriores](../Feature-Differences/).
