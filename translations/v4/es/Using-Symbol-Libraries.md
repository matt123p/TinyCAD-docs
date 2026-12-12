---
layout: default
---
# Elegir una biblioteca de símbolos
{: #choose-a-symbol-library}

## ¿Qué es una biblioteca de símbolos?
{: #what-is-a-symbol-library}

En el diseño de circuitos, una **biblioteca de símbolos** es una colección de símbolos esquemáticos almacenados en un único archivo. Cada símbolo representa un componente electrónico, como una resistencia, un condensador, un circuito integrado (CI), un conector, un transistor u otra pieza, mediante un gráfico normalizado con puntos de conexión eléctrica definidos.

Las bibliotecas de símbolos de TinyCAD usan el formato de archivo `.tclib`. Un único archivo de biblioteca puede contener decenas o cientos de símbolos relacionados, normalmente agrupados por categoría o finalidad. Por ejemplo, puedes tener una biblioteca para componentes pasivos, otra para CI lógicos y otra para conectores.

## ¿Para qué se usan las bibliotecas de símbolos?
{: #what-are-symbol-libraries-used-for}

Las bibliotecas de símbolos cumplen varias funciones importantes en la captura de esquemas:

- **Reutilización en distintos diseños.** Una vez definido un símbolo en una biblioteca, se puede colocar en cualquier esquema sin tener que volver a crearlo. Esto ahorra tiempo y garantiza la coherencia entre proyectos.
- **Representación normalizada.** Las bibliotecas imponen un estilo visual y una configuración de pines comunes para cada componente. Todas las instancias de un temporizador 555 o de un amplificador operacional tienen el mismo aspecto y las mismas definiciones de pines, lo que reduce las interpretaciones erróneas.
- **Corrección eléctrica.** Cada símbolo incluye información de los pines: nombres, números y tipos eléctricos (entrada, salida, alimentación, pasivo, etc.). Estos datos se usan en procesos posteriores, como la generación de listas de redes, las comprobaciones de las reglas de diseño y la exportación a herramientas de diseño de PCB.
- **Organización.** Agrupar los símbolos en bibliotecas por función, fabricante o proyecto facilita encontrar la pieza adecuada. TinyCAD permite cargar solo las bibliotecas que necesitas para un diseño determinado.
- **Intercambio y colaboración.** Los archivos de biblioteca se pueden compartir entre los miembros del equipo o descargar de la comunidad, para que todos trabajen con las mismas definiciones de símbolos verificadas.

## Bibliotecas integradas y personalizadas
{: #built-in-and-custom-libraries}

TinyCAD incluye [bibliotecas integradas](../Bundled-Libraries/) para esquemas de equipos y circuitos electrónicos modelados. Selecciona **Standard** en el selector de la izquierda y, a continuación, elige una colección en **Choose a standard library**. No es necesario importar una biblioteca por separado. Para las piezas que no estén incluidas, puedes:

- Crear tus propias [bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/)
- [Importar símbolos de bibliotecas de KiCad](../Importing-Symbols-from-KiCAD/)
- Descargar bibliotecas adicionales del sitio web TinyCAD.net

## Elegir una fuente
{: #choose-a-source}

| Si tienes… | Dónde buscar |
| --- | --- |
| Un componente común o una familia de dispositivos | Elige **Standard** y [selecciona una colección incluida](../Bundled-Libraries/). |
| Un número de pieza específico | Elige **Online** y busca en TinyCAD.net. Comprueba la vista previa y el encapsulado antes de colocarlo. |
| Tu propio archivo .tclib | [Añade la biblioteca](../Custom-symbol-libraries/) y, a continuación, selecciona **My Libraries**. |
| Una biblioteca de KiCad | [Importa sus símbolos](../Importing-Symbols-from-KiCAD/). |

[Busca, previsualiza y coloca un componente](../Symbols/) cuando hayas elegido una fuente. Al colocarlo, la definición de la biblioteca no cambia.

## Cambiar el tamaño del panel de bibliotecas
{: #resizing-the-library-panel}

Arrastra el borde derecho del panel de bibliotecas para hacerlo más ancho o más estrecho. Un panel más ancho
facilita la lectura de nombres de símbolos y descripciones largos. TinyCAD recuerda el ancho
en este dispositivo cuando el almacenamiento local está disponible.

## Ordenar símbolos
{: #sorting-symbols}

En **My Libraries**, usa el botón de ordenación situado junto a los controles de biblioteca para alternar
entre **orden de bibliotecas**, **A a Z** y **Z a A**. La información sobre herramientas del botón indica el modo actual.
La ordenación se aplica a los símbolos dentro de las bibliotecas y a los resultados de búsqueda, incluidos
los resultados en línea; no reorganiza los archivos ni las carpetas de tus bibliotecas. TinyCAD
recuerda el modo de ordenación en este dispositivo cuando el almacenamiento local está disponible.

El selector del navegador y de Desktop ofrece las pestañas **Standard**, **Online** y **My Libraries**. La fuente y la selección de la biblioteca estándar se recuerdan en este dispositivo.

Para gestionar colecciones grandes en Desktop, [agrupa las bibliotecas en carpetas](../Library-Folders/). Para cambiar una definición y reutilizarla, [edita el símbolo](../Editing-a-Symbol/).
