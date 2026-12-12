---
layout: default
---
# Buscar y adjuntar modelos SPICE
{: #find-and-attach-spice-models}

TinyCAD incluye un catálogo sin conexión de modelos SPICE. Use un modelo incluido para simular un componente con ngspice, comparar dispositivos candidatos o iniciar un modelo personalizado a partir de una definición conocida que funciona. Los modelos están disponibles tanto en TinyCAD Web como en la aplicación de escritorio. El selector funciona localmente una vez cargada la aplicación.

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Comparar modelos SPICE con IA**

Indique al asistente una referencia de componente y un número de pieza. Pregunte por la fuente del modelo, el orden de terminales y las limitaciones. Compare la asignación propuesta con la hoja de datos del encapsulado exacto.

**La IA puede equivocarse. No confíe en la IA para diseños de circuitos críticos.**
{: .manual-ai-warning}

[Conectar el asistente de IA](../AI-Setup/)
[Buscar y comprobar un modelo SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Empezar con un símbolo modelado
{: #start-with-a-modelled-symbol}

Abra **Estándar → Elementos básicos de SPICE** en el panel lateral, o use **Simulación → Componentes SPICE** en la barra de herramientas. Elija **Más…** para explorar la biblioteca completa de símbolos. Los 29 símbolos de elementos básicos de SPICE tienen un modelo incluido y una asignación de pines preestablecida. La mayoría usan un modelo **TinyCAD Basic**. El LM358 y el LM324 usan modelos completos de encapsulado OpenJellyBean.

Coloque un símbolo, selecciónelo en el dibujo y abra **SPICE** en el panel inferior **Símbolo**. **Incluido** muestra el modelo vinculado y su fuente. Los campos normales del símbolo, como **Valor**, **Cursor** y **Voltaje inicial**, siguen controlando los modelos TinyCAD Basic que usan esos campos. Por ejemplo, establezca el **Valor** de una resistencia en `10k` para simular 10 kΩ con su modelo predeterminado **Resistencia ideal**.

![La pestaña SPICE del símbolo colocado muestra Incluido seleccionado y enlaces al modelo TinyCAD Basic de LED amarillo.](/v4/Images/simulation/bundled-spice-properties.png)

Para probarlo en un circuito completo, elija **Abrir ejemplo → Tutorial de SPICE → divisor** y seleccione una de las resistencias. Su pestaña **SPICE** muestra el enlace **Resistencia ideal**. Cambie el valor de la resistencia y vuelva a ejecutar la configuración de Punto de operación del ejemplo. El resultado conservado representa el circuito antes de la edición.

## Elegir y adjuntar un modelo
{: #choose-and-attach-a-model}

1. Abra la pestaña **SPICE** del símbolo. Seleccione **Incluido** y, después, **Buscar modelo SPICE…**.
2. Introduzca un número de pieza, alias, ID de modelo o familia de dispositivos. Borre el campo de búsqueda para ver las opciones disponibles para ese símbolo.
3. Seleccione una fila. Los detalles debajo de la tabla muestran la descripción del modelo, la fuente, el orden de terminales y los parámetros ajustables, si los hay. Despliegue **Ver definición SPICE** para ver la plantilla de instancia y las tarjetas de modelo o subcircuitos que utiliza. Seleccione el enlace de la fuente para consultar la definición original o el archivo y nombre de miembro del archivo de origen ascendente.
4. Revise la asignación de pines y establezca las anulaciones de parámetros que necesite. Elija **Seleccionar modelo SPICE**. En un dibujo, esto modifica la colocación seleccionada y se puede deshacer.

![Cuadro de diálogo Buscar modelo SPICE para un LED amarillo. El modelo circsim seleccionado muestra su fuente y los números de pin verificados del ánodo y el cátodo.](/v4/Images/simulation/bundled-spice-picker.png)

Los **símbolos de elementos básicos de SPICE** solo muestran modelos con asignaciones verificadas para la disposición de pines de ese símbolo. Algunos solo tienen el modelo Basic predeterminado. Por ejemplo, un LED amarillo ofrece su modelo Basic y el LED amarillo circsim. Un transistor NPN estándar puede usar el modelo genérico o una alternativa como `2N3904_OJ` de OpenJellyBean, con el colector, la base y el emisor ya asignados a los pines 3, 1 y 2.

**Otros símbolos**, incluidas colocaciones antiguas sin la identidad de la biblioteca, pueden explorar el catálogo completo de su edición. Revise las coincidencias sugeridas y seleccione un pin físico distinto para cada terminal del modelo. Incluya los pines de alimentación, incluso si están ocultos en el esquema. Use la asignación de pines verificada del encapsulado del símbolo y el orden de terminales del modelo. Deje fuera de la asignación los pines físicos que el modelo omita. Un símbolo temporal con un número o una función de pines incorrectos debe corregirse antes de poder representar el dispositivo.

![Asignación manual de pines para un símbolo 741 de una biblioteca personalizada, con los cinco terminales circsim LM741 asignados a los pines físicos 3, 2, 6, 7 y 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

El ejemplo asigna el modelo circsim `LM741` a un símbolo 741 mediante los pines 3 (no inversor), 2 (inversor), 6 (salida), 7 (alimentación positiva) y 4 (alimentación negativa). El modelo omite los pines de ajuste de offset. En el caso de un símbolo de biblioteca con varias unidades, TinyCAD ofrece los números de pin compartidos por las unidades que usarán la plantilla. Elija un modelo completo de encapsulado cuando su símbolo y la simulación necesiten el encapsulado completo.

Si el selector muestra **No hay modelos que coincidan con esta búsqueda**, borre la búsqueda o pruebe un término más amplio. Un símbolo etiquetado puede ofrecer solo sus opciones verificadas. Para usar otro modelo, compruebe la asignación de pines del dispositivo y utilice un [símbolo de biblioteca personalizado](../Custom-symbol-libraries/) adecuado o una definición personalizada.

## Elegir el nivel de detalle adecuado
{: #choose-the-right-level-of-detail}

| Qué quiere averiguar | Con qué modelo empezar |
| --- | --- |
| Comprobar un divisor, una constante de tiempo RC o el comportamiento básico de un circuito | Use TinyCAD Basic. Los modelos ideales son útiles cuando las parasitarias y las tolerancias no son relevantes para la pregunta. |
| Explorar polarización, ganancia, caída directa de un diodo o conmutación con una pieza concreta | Busque la pieza exacta o un equivalente documentado. Revise la descripción y las hipótesis del modelo para su tensión, corriente, temperatura y frecuencia. |
| Explorar un sustituto cuando no se dispone de un modelo exacto | Use un candidato documentado intercambiable directamente o un modelo genérico de la familia de dispositivos. Verifique por separado las funciones de los pines del encapsulado, la polaridad de alimentación y los límites de funcionamiento. Anote qué comportamientos está aproximando. |
| Investigar un límite como el ruido, el rango de modo común de entrada, la deriva térmica o una esquina de proceso | Compruebe si el modelo cubre explícitamente el efecto. Cuando sea necesario, use un modelo de fabricante o de proceso adecuado como [definición personalizada](../SPICE-output/#models-templates-and-pin-order). |

Los modelos incluidos describen un comportamiento típico. Por ejemplo, el 741 circsim representa la ganancia nominal, el ancho de banda, la velocidad de respuesta, el offset y la corriente de alimentación. Utiliza una etapa de entrada de alta impedancia. El LED amarillo circsim modela el comportamiento eléctrico en torno a un ajuste de 2,10 V a 20 mA. La salida luminosa, los valores nominales del dispositivo y el comportamiento en las peores condiciones requieren evidencias propias.

## Establecer un valor predeterminado de biblioteca o editar una copia personalizada
{: #set-a-library-default-or-edit-a-custom-copy}

- **Para futuras colocaciones**, abra una biblioteca `.tclib` editable y seleccione el símbolo. Abra su pestaña **SPICE** y use el mismo selector de modelos. Guarde la biblioteca. La definición elegida se convierte en el valor predeterminado para futuras colocaciones de esa entrada. Las colocaciones existentes conservan sus definiciones guardadas.
- **Para una sola colocación**, selecciónela en el esquema y cambie sus propiedades de **SPICE**. Esto resulta útil para comparar dos modelos en paralelo en el mismo dibujo.
- **Para editar el texto del modelo**, seleccione **Personalizado** en un símbolo vinculado. TinyCAD copia la plantilla de instancia y las definiciones necesarias en campos editables con los pines asignados. En los modelos con definiciones, la copia local usa nombres cuyo ámbito se limita a la colocación, para que pueda ejecutarse junto con el original incluido. Para una resistencia ideal, la plantilla de instancia basta por sí sola.

Al volver a **Incluido**, se restaura el modelo vinculado. Cambie de nuevo a **Personalizado** para recuperar sus ediciones. El modo seleccionado determina qué definición se usa y ambas opciones se conservan al guardar y volver a abrir. **Quitar modelo adjunto** elimina el vínculo y restaura la plantilla anterior, si se había guardado una.

Una [importación de SPICE de KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) compatible aparece en **Personalizado**. Si quiere conservar esa definición importada para futuras colocaciones, impórtela en una biblioteca editable y guárdela.

## Ejecutar, guardar y compartir
{: #run-save-and-share}

1. Conecte los pines asignados y las alimentaciones, incluida una conexión a la tierra SPICE **0**.
2. Cree o abra una [hoja de simulación](../Simulation/), seleccione el análisis en **Configuración** y elija **Ejecutar**. Los modelos incluidos activos se resuelven automáticamente. Use **Configuración → Modelos SPICE** para adjuntar archivos adicionales que necesite un modelo personalizado.
3. Abra **Diagnósticos → Generar texto del circuito** para inspeccionar las líneas de instancia expandidas y las referencias a modelos. Compruebe el orden de pines y las redes de alimentación si un resultado parece incorrecto.

Los dibujos conservan la revisión de cada modelo, los pines asignados y los ajustes de parámetros, con una copia guardada de cada paquete referenciado. Guarde el dibujo para compartir el circuito y sus definiciones de modelo. Los modelos XSPICE exclusivos de Desktop requieren el motor de Desktop para ejecutarse. **Generar lista de conexiones Spice** incorpora las definiciones incluidas referenciadas en la salida SPICE. Consulte [Modelos SPICE y salida de lista de conexiones](../SPICE-output/#inspect-and-export-a-spice-netlist) para ver las opciones de exportación y la diferencia entre un archivo de simulación y un dibujo.

## Contenido y fuentes del catálogo
{: #catalog-contents-and-sources}

TinyCAD Web incluye 97 modelos de catálogo. La aplicación de escritorio añade tres definiciones que requieren XSPICE nativo. Use el enlace de los detalles de cada modelo para consultar su fuente exacta. TinyCAD incluye los avisos de licencia con los paquetes, y también están disponibles en **Acerca de TinyCAD**.

| Paquete | Modelos | Ejemplos |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Resistencias, condensadores e inductores ideales, fuentes independientes, plantillas de potenciómetro y transformador, semiconductores genéricos, 741 y resonadores |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diodos de señal y Schottky, zener, LED, canales y encapsulados de amplificadores operacionales y un potenciómetro |
| circsim | 15 | LM741, LED amarillo, LM393, LM339, NE5532, NE555, optoacopladores, reguladores y MOSFET de potencia |
| Spice_Files | 14 | Diodos y LED genéricos, puente rectificador, optoacopladores, interruptor, relé, cristal de 16 MHz y transformador 10:1 |
| Modelos especiales de ngspice | 1 | Generador de formas de onda ICL8038 |
| Modelos especiales de ngspice (Desktop) | 3 | Inversor de tensión LTC1044HV, regulador LR8 y su amplificador operacional auxiliar |
| SkyWater SKY130 | 1 | Transistor PNP integrado nominal con terminal de sustrato |
| GlobalFoundries GF180MCU | 3 | Condensadores MIM nominales de 1,0, 1,5 y 2,0 fF/µm² |
| IHP SG13G2 | 1 | Transistor PNP integrado pnpMPA nominal |

Las entradas de fundición son modelos nominales seleccionados. Los kits de proceso completos proporcionan árboles de modelos, esquinas y configuración del simulador independientes. Consulte la [referencia del catálogo](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) para ver el inventario de fuentes, las licencias y las alternativas verificadas para los elementos básicos de SPICE.

## Consultar al asistente de IA de Desktop
{: #ask-the-desktop-ai-assistant}

Cuando solicite explícitamente ayuda con SPICE, el [asistente de IA de Desktop](../AI-Assistant/) puede buscar en el catálogo local, inspeccionar el texto y las fuentes de los modelos y revisar la asignación a su símbolo. Puede adjuntar un modelo a un componente colocado o guardar un modelo como predeterminado al añadir una pieza nueva a la biblioteca. Pregunta antes de reemplazar una plantilla personalizada existente. Para el trabajo habitual con esquemas o símbolos, conserva los valores predeterminados proporcionados.

Para una comparación de solo lectura, pruebe: «Busca un modelo SPICE incluido para Q1. Compara el orden de sus terminales y sus limitaciones con la pieza prevista. No modifiques el dibujo».

Para solicitar una edición, pruebe: «Adjunta el modelo 2N3904 incluido a Q1 después de comprobar su asignación de pines físicos. Muéstrame la fuente y las hipótesis».
