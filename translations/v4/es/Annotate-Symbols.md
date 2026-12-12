---
layout: default
---
# Numerar componentes
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Dos resistencias pueden ser ambas de **1 kΩ**. Sus referencias, como **R1** y **R2**, permiten distinguirlas en el dibujo, la lista de componentes y la netlist. **R?** significa que una resistencia aún necesita un número.

Usa **Anotar símbolos** para [completar los números que faltan](#fill-in-missing-numbers) en todo el dibujo o [usar el pintor de referencias](#use-the-reference-painter) para elegir tú mismo el orden.

TinyCAD numera los componentes de arriba abajo en cada hoja. Si los centros de los símbolos están a la misma altura, los recorre de izquierda a derecha. Cada prefijo tiene su propia secuencia, por lo que R1 y R2 pueden estar a ambos lados de C1.

## Completar los números que faltan
{: #fill-in-missing-numbers}

1. Guarda una copia si el dibujo ya tiene una lista de componentes o un diseño de PCB.
2. En TinyCAD Desktop, elige **Tools → Annotate Symbols**. En el navegador, elige **File → Annotate Symbols**.
3. Elige **Agregar referencias** y **Referencias sin numerar**. Deja **Valor inicial** en **0** para continuar desde el número más alto existente de cada prefijo.
4. Elige **Todas las hojas** para tener en cuenta los números de todo el dibujo. **Esta hoja** comprueba solo la hoja activa, por lo que puede reutilizar números de otras hojas.
5. Selecciona **OK**. Comprueba que hayan desaparecido los signos de interrogación y que las referencias existentes no hayan cambiado.

![Anotar símbolos con Add References, Start value 0, Unnumbered references y All Sheets seleccionados](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Mira cómo TinyCAD numera tres resistencias</summary>

La primera resistencia ya tiene una referencia. Las otras dos aún muestran **R?**.

![Tres resistencias marcadas R1, R? y R?](/v4/Images/tasks/number-before.png)

**Referencias sin numerar** conserva **R1** y asigna **R2** y **R3** a las otras dos.

![Las mismas tres resistencias marcadas R1, R2 y R3](/v4/Images/tasks/number-after.png)

</details>

## Usar el pintor de referencias
{: #use-the-reference-painter}

Usa el pintor cuando la numeración deba seguir un recorrido por el circuito. Por ejemplo, puedes numerar los componentes de la entrada a la salida aunque los hayas colocado en otro orden.

1. Abre **Anotar símbolos** desde **Tools** en Desktop o desde **File** en el navegador.
2. Establece **Valor inicial** en el número más bajo que quieras usar. Déjalo en **0** para empezar a numerar desde 1.
3. Selecciona **Asignar referencias con un clic**. El cursor se convierte en una cruz.
4. Haz **clic con el botón izquierdo** en cada símbolo en el orden que quieras. TinyCAD asigna un número inmediatamente, aunque el símbolo ya tenga uno. Haz **clic con el botón derecho** en un símbolo para borrar su número, por ejemplo, de **R10** a **R?**.
5. Pulsa <kbd>Esc</kbd> o selecciona **Terminar la asignación de referencias** en la barra de herramientas. Usa **Undo** o **Redo** para deshacer o repetir un cambio cada vez.

El pintor solo comprueba la **hoja actual**. Para cada prefijo, examina los demás símbolos y continúa después del número más alto, usando el valor inicial como mínimo. Si necesitas referencias únicas en todas las hojas, comprueba que no haya duplicados antes de exportar.

En este ejemplo, el valor inicial es **10**. Haz clic primero en la resistencia de la derecha para asignarle **R10** y, después, en la del centro para asignarle **R11**. La resistencia de la izquierda conserva **R1**.

![Pintor de referencias activo, con R1 a la izquierda, R11 en el centro y R10 a la derecha](/v4/Images/tasks/reference-painter.png)

Para [dispositivos de varias partes](../Multi-part-symbols/), las puertas intercambiables del mismo dispositivo pueden compartir un número de encapsulado. El pintor asigna la siguiente unidad disponible del último encapsulado antes de empezar otro. Las partes con contornos diferentes conservan la unidad seleccionada.

## Cambiar números existentes
{: #change-existing-numbers}

Para cambiar varias referencias a la vez, abre **Anotar símbolos**, elige la acción y el ámbito y, luego, selecciona **OK**.

| Objetivo | Opción |
| --- | --- |
| Renumerar todos los componentes del ámbito | Elige **Agregar referencias** y **Todas las referencias**. Los números existentes pueden cambiar. |
| Renumerar una familia | Elige **Agregar referencias** y **Referencias coincidentes**. Introduce un prefijo como **R?**. Comprueba si hay otros prefijos que también empiecen por R. |
| Empezar por un número determinado | Introduce un **Valor inicial** como **101**. Comprueba que no entre en conflicto con los números que conservas. |
| Borrar la numeración | Elige **Eliminar referencias** y revisa el ámbito antes de confirmar. Una referencia como **R12** vuelve a ser **R?**. |

Para asignar un número específico, [edita el campo Ref del componente](../Component-properties/).

Después de renumerar, [inspecciona las redes](../Netlist-Editor/) y vuelve a generar las [listas de componentes y los archivos de diseño afectados](../Advanced/). Compara las referencias con cualquier placa existente antes de entregar el diseño.
