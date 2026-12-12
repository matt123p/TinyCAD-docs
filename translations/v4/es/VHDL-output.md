---
layout: default
---
# Generar VHDL
{: #generate-vhdl}

TinyCAD utiliza la conectividad del esquema, las definiciones de pines de los símbolos y los símbolos orientados a VHDL para generar una descripción VHDL del diseño.

La exportación a VHDL está disponible en Desktop y TinyCAD Web. Desktop, Workspace y el almacenamiento en la nube conectado permiten elegir dónde guardar el archivo. El modo de archivos locales del navegador lo descarga.

## Para qué se utiliza VHDL
{: #what-vhdl-is-used-for}

VHDL significa Very High Speed Integrated Circuit Hardware Description Language (lenguaje de descripción de hardware para circuitos integrados de muy alta velocidad). Se utiliza para describir hardware digital, como puertas lógicas, contadores, máquinas de estados, buses y bloques reutilizables de mayor tamaño.

VHDL se utiliza habitualmente para:

- simular lógica digital antes de construir el hardware
- describir bloques de diseño reutilizables con entradas y salidas definidas
- crear diseños jerárquicos de FPGA o ASIC a partir de módulos más pequeños
- transferir un diseño a herramientas posteriores de síntesis o verificación

En la práctica, un diseño VHDL suele definir:

- una **entidad**: los puertos externos del bloque
- una **arquitectura**: la lógica o estructura interna

La compatibilidad de TinyCAD con VHDL resulta especialmente útil cuando se desea representar la estructura de un diseño digital mediante un esquema y exportar esa estructura en formato VHDL.

## Preparar el esquema
{: #preparing-the-schematic}

Para generar una salida VHDL, cree el esquema con símbolos de la biblioteca VHDL. Estos símbolos están diseñados para que TinyCAD pueda determinar qué pines son entradas, salidas y conexiones con nombre.

También puede encontrar símbolos orientados a VHDL en [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Utilice los símbolos como cualquier otro símbolo de TinyCAD, pero preste especial atención a los nombres:

- Para las entradas y salidas de nivel superior, utilice los símbolos de la biblioteca VHDL y asigne a cada uno el nombre de señal requerido.
- Los cables internos deben tener nombres coherentes en todos los lugares en los que deba conectarse la misma señal.
- Los nombres, las direcciones y los números de pin de los símbolos personalizados deben ser correctos.

TinyCAD asigna nombres automáticamente a los cables conectados, pero las etiquetas explícitas siguen siendo la forma más clara de controlar los nombres de señal exportados.

## Cómo empareja TinyCAD los símbolos con VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD permite crear diseños jerárquicos orientados a VHDL sin depender de la función de esquemas jerárquicos de varios archivos de TinyCAD.

El flujo de trabajo previsto es:

1. Cree o reúna los archivos VHDL que definen el comportamiento de los bloques reutilizables.
2. Cree símbolos de TinyCAD coincidentes para esos bloques en una biblioteca del proyecto.
3. Asigne a cada símbolo el mismo nombre que al archivo VHDL o a la unidad de diseño correspondiente.
4. Asegúrese de que cada pin del símbolo tenga el nombre, la dirección y un número de pin único correctos.

Cada vez que coloque uno de esos símbolos en el esquema, TinyCAD podrá emparejar la instancia del símbolo con el bloque VHDL que tenga el mismo nombre.

Esto permite crear diseños de mayor tamaño a partir de módulos más pequeños definidos en VHDL, y a la vez dibujar la estructura de nivel superior como un esquema.

## Trabajar con buses
{: #working-with-buses}

Para generar una salida VHDL, no utilice la función de dibujo de BUS de TinyCAD para definir lógicamente el bus. En su lugar, defina los buses asignando nombres directamente a los cables.

Ejemplos:

- `A(7:0)` define un bus de 8 bits llamado `A`
- `A(3)` hace referencia a un bit de ese bus
- `A(7:4)` hace referencia a una sección de ese bus

Utilice el mismo estilo de nombres en los símbolos de entrada y salida cuando representen buses.

Para los rangos de bus con el formato `A(i:j)`, mantenga `i` por encima de `j`.

Puede seguir dibujando una unión de bus para facilitar la lectura, pero para la exportación a VHDL lo importante son los nombres de los cables, no el dibujo visual del bus.

## Generar el archivo VHDL
{: #generating-the-vhdl-file}

Cuando el esquema esté listo, elija **Herramientas → Crear archivo VHDL (Tools → Create VHDL file)** en Desktop o **Archivo → Generar → Crear archivo VHDL (File → Generate → Create VHDL file)** en la barra de herramientas del navegador. Ejecute primero la [Comprobación de reglas de diseño (Design Rules Check)](../Design-Rules-Check/) para detectar problemas de cableado o de símbolos antes de generar la salida.

## Lista de comprobación práctica
{: #practical-checklist}

Antes de exportar, compruebe lo siguiente:

- las entradas y salidas de nivel superior tienen exactamente los nombres que desea utilizar en VHDL
- los símbolos personalizados tienen las direcciones de pin correctas
- los números de pin son únicos en cada símbolo
- las redes compartidas que deban conectarse tienen realmente el mismo nombre
- los buses tienen nombres con rangos al estilo VHDL, como `DATA(15:0)`

Si el VHDL generado no es el esperado, la causa suele ser una definición de pin incorrecta, la falta de un nombre de cable o nombres de bus incoherentes.

## Diseños de ejemplo
{: #example-designs}

El árbol de código fuente de TinyCAD incluye un pequeño ejemplo de VHDL basado en un diseño de procesador de 4 bits. Revisar esos archivos es una forma útil de comprender cómo deben ser los nombres de los símbolos y la estructura del proyecto.

El ejemplo está disponible en la [carpeta del repositorio de ejemplos VHDL de TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).
