---
layout: default
---
# Importar símbolos de KiCad
{: #import-symbols-from-kicad}

La importación de símbolos desde una biblioteca de símbolos de KiCad es una nueva función de TinyCAD v4.

## Información sobre KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) es un popular conjunto de herramientas de diseño electrónico de código abierto. Su editor de símbolos guarda los símbolos esquemáticos en archivos de bibliotecas de símbolos. En las versiones actuales de KiCad, esas bibliotecas de símbolos suelen usar el moderno formato basado en S-expressions `.kicad_sym`.

## Qué puede importar TinyCAD
{: #what-tinycad-can-import}

Actualmente, TinyCAD importa símbolos de:

- archivos `.kicad_sym`

El archivo debe ser un archivo de biblioteca de símbolos de KiCad con una raíz `kicad_symbol_lib`. En la práctica, esto significa:

- Compatible: bibliotecas de símbolos modernas de KiCad guardadas como `.kicad_sym`
- No compatible: bibliotecas de símbolos heredadas de KiCad `.lib`
- No compatible: huellas de KiCad, archivos PCB, proyectos, esquemas u otros archivos que no sean de símbolos

## Dónde está el comando en la interfaz
{: #where-the-command-is-in-the-ui}

El comando de importación se llama **Importar símbolos de KiCad (Import KiCad Symbols)**.

Según cómo esté ejecutando TinyCAD, lo encontrará en uno de estos lugares:

- Aplicación de escritorio (Electron): **Archivo > Importar > Símbolos de KiCad...**
- Modo de navegador/sistema de archivos: el menú **Archivo** de la barra de herramientas y, después, **Importar símbolos de KiCad**

Seleccione una biblioteca `.kicad_sym` y los archivos SPICE complementarios que necesite. TinyCAD lee la biblioteca y muestra el cuadro de diálogo de importación para el dibujo actual o el editor de bibliotecas.

## Dos modos de importación
{: #two-import-modes}

El comportamiento de la importación varía según esté editando un diseño o una biblioteca.

### Importar a un diseño
{: #import-into-a-design}

Use esta opción cuando quiera colocar un símbolo de KiCad en el esquema actual sin guardarlo primero en una biblioteca de TinyCAD.

Qué ocurre:

- TinyCAD abre el cuadro de diálogo **Importar símbolo (Import Symbol)**.
- Puede elegir un símbolo del archivo `.kicad_sym` seleccionado.
- Al hacer clic en **Insertar**, TinyCAD inserta el símbolo directamente en el dibujo actual.
- El símbolo se inserta en la posición actual del ratón.
- Esto **no** añade el símbolo a ninguna de sus bibliotecas `.tclib` externas.

Esta es la forma más rápida si solo necesita un símbolo para el diseño actual.

### Importar a una biblioteca
{: #import-into-a-library}

Use esta opción cuando quiera conservar los símbolos de KiCad importados como símbolos reutilizables de una biblioteca de TinyCAD.

Qué ocurre:

- Primero debe abrir una biblioteca de TinyCAD para editarla.
- TinyCAD abre el cuadro de diálogo **Importar símbolos de KiCad (Import KiCad Symbols)**.
- Todos los símbolos importados están preseleccionados.
- Puede marcar o desmarcar símbolos, o usar **Seleccionar todo (Select all)**.
- Al hacer clic en **Importar selección (Import selected)**, esos símbolos se incorporan a la biblioteca actual de TinyCAD.
- TinyCAD abre automáticamente en el editor de bibliotecas el último símbolo importado.
- Después, guarde la biblioteca como de costumbre.

Esta es la opción adecuada si quiere reutilizar los símbolos importados en varios dibujos.

## Paso a paso: importar a un diseño
{: #step-by-step-import-into-a-design}

1. Abra el diseño esquemático en el que quiere trabajar.
2. Ejecute **Importar símbolos de KiCad (Import KiCad Symbols)** desde el menú Archivo.
3. Elija un archivo `.kicad_sym` de KiCad.
4. En el cuadro de diálogo **Importar símbolo (Import Symbol)**, haga clic en el símbolo que quiera.
5. Revise la pequeña línea de metadatos que se muestra para cada símbolo:
   - el prefijo de referencia, como `U?`
   - el número de unidades, para los símbolos con varias unidades
6. Haga clic en **Insertar**.
7. El símbolo se coloca en el dibujo actual, en la posición actual del ratón.
8. Si es necesario, ajuste el texto, la visibilidad de los pines o los gráficos tras la importación.

## Paso a paso: importar a una biblioteca
{: #step-by-step-import-into-a-library}

1. Abra o cree una biblioteca de TinyCAD para editarla.
2. Si está usando la aplicación de escritorio, una forma habitual de hacerlo es:
   - abrir el panel **Bibliotecas**
   - usar **Añadir** para cargar una biblioteca existente, o **Nueva** para crear una
   - abrir esa biblioteca en modo de edición
3. Ejecute **Importar símbolos de KiCad (Import KiCad Symbols)**.
4. Elija un archivo `.kicad_sym` de KiCad.
5. En el cuadro de diálogo **Importar símbolos de KiCad (Import KiCad Symbols)**, deje todos los símbolos seleccionados o desmarque los que no quiera.
6. Haga clic en **Importar selección (Import selected)**.
7. Revise los símbolos importados en el editor de bibliotecas.
8. Guarde la biblioteca.

## Importar modelos SPICE con los símbolos
{: #import-spice-models-with-symbols}

TinyCAD lee los modelos SPICE compatibles incrustados en una biblioteca moderna de símbolos de KiCad. Para los modelos almacenados por separado, seleccione los archivos de modelo junto con el archivo `.kicad_sym` en el selector de archivos. Incluya también los archivos de modelo a los que haga referencia `.include`.

Si no se pudo importar una definición SPICE, el cuadro de diálogo muestra **Modelo SPICE omitido (SPICE model skipped)** e indica el motivo. Aun así, puede importar los gráficos y las propiedades del símbolo. Abra los ajustes **SPICE → Personalizado (Custom)** del símbolo importado para revisar la plantilla de instancia y cualquier texto del modelo en **Prólogo (Prologue)**. TinyCAD usa las asignaciones de pines y las anulaciones de parámetros de KiCad para construir la definición.

Entre las entradas compatibles se incluyen símbolos de una sola unidad con tarjetas de modelo o subcircuitos comunes, resistencias, condensadores e inductores ideales, y fuentes de tensión o corriente de CC. Si tiene una definición SPICE heredada de KiCad, ábrala y guárdela primero en una versión reciente de KiCad. Si necesita otro modelo, use el [selector de modelos incluido](../Bundled-SPICE-Models/).

## Funciones de símbolos compatibles
{: #supported-symbol-features}

Actualmente, TinyCAD importa estas funciones de los símbolos de KiCad:

- Nombres de símbolos, prefijos de referencia y descripciones
- Propiedades adicionales de los símbolos como atributos de TinyCAD
- Estado oculto o visible de campos comunes como Valor y Referencia
- Pines, incluidos nombres, números, longitud, tipo eléctrico y varias formas de pin
- Símbolos con varias unidades
- Símbolos heredados que usan el mecanismo `extends` de KiCad
- Variantes de estilo De Morgan, importadas como un símbolo independiente con ` (De Morgan)` añadido al nombre
- Gráficos básicos usados en los cuerpos de los símbolos:
  - rectángulos
  - círculos
  - polilíneas
  - arcos
  - curvas de Bézier
  - texto
- Estilos de línea y estados de relleno básicos cuando TinyCAD dispone de un equivalente

## Qué no funcionará o puede no coincidir exactamente
{: #what-will-not-work-or-may-not-match-exactly}

El importador es útil, pero no es un motor completo de conversión de KiCad a TinyCAD. Estas son las principales limitaciones de la implementación actual.

### Límites del formato de archivo
{: #file-format-limits}

- Solo se aceptan archivos `.kicad_sym`.
- Si el archivo está vacío, tiene un formato incorrecto o no es una biblioteca de símbolos de KiCad, la importación falla.

### Límites de los gráficos y el diseño
{: #graphics-and-layout-limits}

- Solo se importan las primitivas gráficas enumeradas anteriormente.
- Se ignora cualquier contenido de símbolos de KiCad que no forme parte de esas primitivas compatibles.
- Los símbolos de biblioteca importados se reubican para que queden en la página de TinyCAD con un margen y procurando alinearse con la cuadrícula de TinyCAD.
- Algunos elementos geométricos pueden verse ligeramente distintos porque KiCad y TinyCAD utilizan modelos de dibujo internos diferentes.
- Los arcos de KiCad se aproximan mediante puntos de curva de TinyCAD.

### Límites del texto y el estilo
{: #text-and-styling-limits}

- No se conserva la familia tipográfica; el texto importado usa los ajustes de fuente de TinyCAD.
- Los detalles precisos de disposición del texto, como la justificación, no se conservan por completo.
- La rotación del texto se reduce al modelo de orientación más sencillo de TinyCAD, en lugar de conservar todos los ángulos arbitrarios.
- No se conserva el color del texto de los pines.

### Diferencias en el comportamiento de los símbolos
{: #symbol-behavior-differences}

- Al importar a un diseño, el símbolo se inserta únicamente en el dibujo actual. No se crea ni se actualiza una entrada reutilizable de la biblioteca `.tclib`.
- Al importar a una biblioteca, se crean entradas reutilizables de la biblioteca TinyCAD, pero después tendrá que guardar la biblioteca.
- Si los nombres de los símbolos importados entran en conflicto con nombres existentes en la biblioteca de destino, TinyCAD cambia automáticamente los nombres de las entradas nuevas añadiendo un sufijo numérico.
- Si un símbolo de KiCad incluye una variante De Morgan, TinyCAD la importa como una entrada de símbolo independiente, en lugar de como un selector de estilo dinámico.

## Consejos prácticos
{: #practical-advice}

- Si solo necesita un símbolo una vez, impórtelo al diseño.
- Si prevé volver a usar el símbolo, impórtelo a una biblioteca.
- Empiece con una biblioteca `.kicad_sym` pequeña para poder comprobar cómo se ven los trazos, el texto y la ubicación de los pines en TinyCAD.
- Tras la importación, revise cuidadosamente las piezas con varias unidades y las variantes De Morgan.
- Si un símbolo no se ve bien, ábralo en el editor de bibliotecas de TinyCAD y corrija manualmente la ubicación del texto, los trazos o los atributos.

## Resumen
{: #summary}

La función de importación de KiCad de TinyCAD está pensada para incorporar rápidamente a TinyCAD bibliotecas modernas de símbolos de KiCad, especialmente símbolos esquemáticos estándar compuestos por pines, texto y primitivas gráficas sencillas. Funciona mejor con archivos `.kicad_sym` y resulta especialmente práctica cuando quiere:

- colocar un símbolo directamente en el dibujo actual, o
- migrar símbolos de KiCad seleccionados a una biblioteca de TinyCAD para reutilizarlos

Para cualquier elemento más avanzado, prevea dedicar un rato a realizar ajustes manuales después de la importación.

## Páginas relacionadas
{: #related-pages}

- [Editar un símbolo](../Editing-a-Symbol/)
- [Usar bibliotecas de símbolos](../Using-Symbol-Libraries/)
