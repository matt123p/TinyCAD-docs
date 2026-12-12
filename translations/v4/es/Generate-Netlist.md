---
layout: default
---
# Exportar una lista de conexiones para PCB
{: #export-a-pcb-netlist}

TinyCAD puede generar un archivo de lista de conexiones para usarlo en el diseño de PCB y en otras herramientas posteriores.

Una lista de conexiones es una descripción de texto de dos aspectos principales:

- qué instancias de componentes hay en el diseño
- qué pines están conectados entre sí en cada red

TinyCAD lee la conectividad del esquema de su dibujo y escribe esa información en el formato de salida que elija.

## Para qué sirve una lista de conexiones generada
{: #what-a-generated-netlist-is-for}

La lista de conexiones generada se usa principalmente para transferir un esquema terminado a otra herramienta, especialmente a un programa de diseño de PCB.

Entre los usos habituales se incluyen:

- importar el circuito en una herramienta de PCB
- comprobar que la conectividad de la PCB coincide con el esquema
- revisar las referencias de componentes y los nombres de las redes en formato de texto sin formato

TinyCAD no diseña la PCB por usted. Exporta los datos de conectividad para que otra herramienta pueda utilizarlos.

## Antes de generar la lista de conexiones
{: #before-generating-the-netlist}

[Compruebe las referencias de los componentes, las huellas y las asignaciones de pines](../PCB-Preparation/) en la herramienta de PCB de destino.

La exportación de la lista de conexiones depende de que el esquema esté conectado eléctricamente de la manera que TinyCAD espera. Es recomendable ejecutar primero [Comprobación de las reglas de diseño](../Design-Rules-Check/).

## El atributo `Package`
{: #the-package-attribute}

Para la exportación a PCB, muchas herramientas de destino requieren que cada componente tenga asignado un nombre de huella o encapsulado.

En TinyCAD, esto suele almacenarse como un atributo de símbolo llamado `Package`.

Al exportar la lista de conexiones, TinyCAD escribe ese atributo en el archivo de salida para que el programa de PCB pueda asignar al símbolo del esquema la huella correcta.

El mismo símbolo puede usar distintos valores de encapsulado en diferentes partes de un diseño, así que compruebe el atributo en el componente colocado, no solo en el valor predeterminado de la biblioteca.

## Cómo generar la lista de conexiones
{: #how-to-generate-the-netlist}

1. Abra el diseño que desea exportar.
2. En Desktop, elija **Herramientas → Generar lista de conexiones (Generate Netlist)**; en la barra de herramientas del navegador, elija **Archivo → Generar → Generar lista de conexiones (Generate Netlist)**.
3. Elija el formato de salida que necesita la herramienta de destino.
4. Use **Guardar como (Save As)** para elegir el nombre de archivo y el destino en Desktop, Workspace o el almacenamiento en la nube conectado. En el modo de archivos locales del navegador, elija **Descargar (Download)**.

## Formatos del cuadro de diálogo Generar lista de conexiones
{: #formats-in-the-generate-netlist-dialog}

Actualmente, el cuadro de diálogo ofrece estos formatos:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Qué significan los formatos
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Crea un archivo de lista de conexiones de estilo PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Crea un archivo de lista de conexiones de estilo PADS e incluye también el valor del componente cuando está disponible.

### Eagle SCR
{: #eagle-scr}

Crea un archivo de script de Eagle.

### Protel
{: #protel}

Crea un archivo de lista de conexiones de estilo Protel.

### gEDA PCB
{: #geda-pcb}

Crea un archivo de lista de conexiones para gEDA PCB.

## SPICE y VHDL
{: #spice-and-vhdl}

Las exportaciones SPICE y VHDL se gestionan por separado del cuadro de diálogo principal `Generate Netlist`.

Si las necesita, use:

- [Generar lista de conexiones Spice (Generate Spice NetList)](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [Crear archivo VHDL (Create VHDL File)](../VHDL-output/)

Estos comandos siguen generando primero los datos de red, pero utilizan sus propios exportadores específicos.

## Qué nombre de archivo se utiliza
{: #what-file-name-is-used}

TinyCAD utiliza el nombre actual del dibujo y cambia la extensión del archivo para que coincida con el formato de exportación.

Ejemplos:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## Qué comprobar después de la exportación
{: #what-to-check-after-export}

Como las listas de conexiones son archivos de texto, es fácil inspeccionarlas en un editor de texto.

Revise al menos estos puntos:

- las referencias de componentes están presentes y son únicas
- los nombres de red esperados aparecen en el archivo
- los valores de encapsulado o huella están presentes cuando se requieren
- no faltan componentes ni conexiones evidentes

Si el resultado parece incorrecto, la causa suele estar en los datos del esquema y no en el proceso de exportación en sí.

## Causas habituales de listas de conexiones incorrectas
{: #common-causes-of-incorrect-netlists}

- se ha usado una línea de dibujo en lugar de un cable
- un cable termina cerca de un pin, pero no está realmente conectado a él
- falta la referencia de un componente
- falta un atributo `Package` requerido o es incoherente
- las etiquetas que debían conectarse no coinciden exactamente

## Páginas relacionadas
{: #related-pages}

- [Editor de listas de conexiones (Netlist Editor)](../Netlist-Editor/)
- [Comprobación de las reglas de diseño (Design Rules Check)](../Design-Rules-Check/)
- [Salida SPICE (SPICE output)](../SPICE-output/)
