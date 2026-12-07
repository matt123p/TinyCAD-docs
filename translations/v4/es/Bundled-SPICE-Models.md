---
layout: default
---
# Modelos SPICE incluidos
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[Buscar y adjuntar modelos SPICE con AI](../AI-Assistant/#find-or-attach-a-spice-model)

Al preparar un circuito para simularlo, pide al asistente de TinyCAD que busque coincidencias entre los componentes de tu diseño y los modelos SPICE incluidos. Puede comprobar la asignación de terminales y adjuntar los modelos a los símbolos. Pídele que señale los componentes que aún necesitan un modelo.

</aside>

TinyCAD incluye un catálogo sin conexión de modelos SPICE. Usa un modelo incluido para simular un componente con ngspice, comparar dispositivos candidatos o iniciar un modelo personalizado (Custom) a partir de una definición conocida y funcional. Los modelos están disponibles tanto en TinyCAD Web como en la aplicación de escritorio. El selector se ejecuta localmente una vez cargada la aplicación.

## Empezar con un símbolo modelado
{: #start-with-a-modelled-symbol}

Abre **Estándar → Elementos SPICE esenciales (SPICE essentials)** en el panel lateral, o usa **Simulación → Componentes SPICE (SPICE components)** en la barra de herramientas. Elige **Más…** para explorar la biblioteca completa de símbolos. Los 29 símbolos de elementos SPICE esenciales tienen un modelo incluido y una asignación de pines preestablecida. La mayoría usa un modelo **TinyCAD Basic**. LM358 y LM324 usan modelos completos de encapsulado de OpenJellyBean.

Coloca un símbolo, selecciónalo en el dibujo y abre **SPICE** en el panel inferior **Símbolo**. **Incluido (Bundled)** muestra el modelo vinculado y su origen. Los campos habituales del símbolo, como **Valor**, **Cursor** y **Tensión inicial**, siguen controlando los modelos TinyCAD Basic que usan esos campos. Por ejemplo, establece el **Valor** de una resistencia en `10k` para simular 10 kΩ con su modelo predeterminado **Resistencia ideal**.

![La pestaña SPICE del símbolo colocado muestra «Incluido» seleccionado y enlaces al modelo de LED amarillo TinyCAD Basic.](/v4/Images/simulation/bundled-spice-properties.png)

Para probarlo en un circuito completo, elige **Abrir ejemplo → Tutorial de SPICE → divisor** y selecciona una de las resistencias. Su pestaña **SPICE** muestra el enlace **Resistencia ideal**. Cambia el valor de la resistencia y vuelve a ejecutar el análisis de punto de operación del ejemplo. El resultado conservado representa el circuito antes de la edición.

## Elegir y adjuntar un modelo
{: #choose-and-attach-a-model}

1. Abre la pestaña **SPICE** del símbolo. Selecciona **Incluido (Bundled)** y, a continuación, **Buscar modelo SPICE…**.
2. Introduce un número de pieza, alias, ID del modelo o familia de dispositivos. Borra el campo de búsqueda para ver las opciones disponibles para ese símbolo.
3. Selecciona una fila. Los detalles debajo de la tabla muestran la descripción y el origen del modelo, el orden de los terminales y cualquier parámetro ajustable. Despliega **Ver definición SPICE** para ver la plantilla de instancia y las tarjetas de modelo o subcircuitos que utiliza. Selecciona el enlace de origen para consultar la definición original o el archivo y el nombre del miembro del archivo ascendente.
4. Revisa la asignación de pines y establece cualquier sustitución de parámetros. Elige **Seleccionar modelo SPICE**. En un dibujo, esto cambia la colocación seleccionada y se puede deshacer.

![Cuadro de diálogo «Buscar modelo SPICE» para un LED amarillo. El modelo circsim seleccionado muestra su origen y los números verificados de los pines de ánodo y cátodo.](/v4/Images/simulation/bundled-spice-picker.png)

**Los símbolos de elementos SPICE esenciales** solo muestran modelos con asignaciones verificadas para la disposición de pines de ese símbolo. Algunos símbolos solo tienen el modelo Basic predeterminado. Por ejemplo, un LED amarillo ofrece su modelo Basic y el LED amarillo circsim. Un transistor NPN estándar puede usar el modelo genérico o una alternativa como `2N3904_OJ` de OpenJellyBean, con el colector, la base y el emisor ya asignados a los pines 3, 1 y 2.

**Otros símbolos**, incluidos los colocados anteriormente que no tienen la identidad de biblioteca, pueden explorar el catálogo completo de su edición. Revisa las coincidencias sugeridas y selecciona un pin físico distinto para cada terminal del modelo. Incluye los pines de alimentación, incluso si están ocultos en el esquema. Usa el pinout de encapsulado verificado del símbolo y el orden de terminales del modelo. Deja fuera de la asignación los pines físicos omitidos por el modelo. Un símbolo temporal con un número o una función de pines incorrectos debe corregirse antes de que pueda representar el dispositivo.

![Asignación manual de pines para un símbolo 741 de una biblioteca personalizada, con los cinco terminales circsim LM741 asignados a los pines físicos 3, 2, 6, 7 y 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

El ejemplo asigna el modelo `LM741` de circsim a un símbolo 741 usando los pines 3 (no inversor), 2 (inversor), 6 (salida), 7 (alimentación positiva) y 4 (alimentación negativa). El modelo omite los pines de ajuste de offset. Para un símbolo de biblioteca multiparte, TinyCAD ofrece los números de pin compartidos por las partes que usarán la plantilla. Elige un modelo de encapsulado completo cuando el símbolo y la simulación necesiten el encapsulado completo.

Si el selector muestra **No hay modelos que coincidan con esta búsqueda**, borra la búsqueda o prueba un término más amplio. Un símbolo etiquetado puede ofrecer solo sus opciones verificadas. Para usar otro modelo, comprueba el pinout del dispositivo y usa un [símbolo de biblioteca personalizado](../Custom-symbol-libraries/) adecuado o una definición Custom.

## Elegir el nivel de detalle adecuado
{: #choose-the-right-level-of-detail}

| Qué quieres averiguar | Con qué modelo empezar |
| --- | --- |
| Comprobar un divisor, una constante de tiempo RC o el comportamiento básico del circuito | Usa TinyCAD Basic. Los modelos ideales son útiles cuando las parasitaciones y tolerancias no forman parte de lo que se desea estudiar. |
| Explorar la polarización, la ganancia, la caída directa de un diodo o la conmutación con una pieza concreta | Busca la pieza exacta o un equivalente documentado. Revisa la descripción y las hipótesis del modelo para la tensión, corriente, temperatura y frecuencia de interés. |
| Explorar un sustituto cuando no hay un modelo exacto disponible | Usa un candidato documentado intercambiable directamente o un modelo genérico para la familia de dispositivos. Verifica por separado las funciones de los pines del encapsulado, la polaridad de alimentación y los límites de funcionamiento. Anota qué comportamientos estás aproximando. |
| Investigar un límite, como el ruido, el rango de modo común de entrada, la deriva térmica o una esquina de proceso | Comprueba si el modelo cubre explícitamente el efecto. Cuando sea necesario, usa un modelo adecuado del fabricante o del proceso como [definición Custom](../SPICE-output/#models-templates-and-pin-order). |

Los modelos incluidos describen el comportamiento típico. Por ejemplo, el 741 de circsim representa la ganancia, el ancho de banda, la velocidad de subida, el offset y la corriente de alimentación nominales. Usa una etapa de entrada de alta impedancia. El LED amarillo de circsim modela el comportamiento eléctrico en torno a un ajuste de 2,10 V a 20 mA. La salida luminosa, las especificaciones nominales del dispositivo y el comportamiento en las peores condiciones requieren sus propias pruebas.

## Establecer un valor predeterminado de biblioteca o editar una copia Custom
{: #set-a-library-default-or-edit-a-custom-copy}

- **Para futuras colocaciones**, abre una biblioteca `.tclib` editable y selecciona el símbolo. Abre su pestaña **SPICE** y usa el mismo selector de modelos. Guarda la biblioteca. La definición elegida se convierte en la predeterminada para las futuras colocaciones de esa entrada. Las colocaciones existentes conservan sus definiciones guardadas.
- **Para una sola colocación**, selecciónala en el esquema y cambia sus propiedades **SPICE**. Esto resulta útil para comparar dos modelos en paralelo en el mismo dibujo.
- **Para editar el texto del modelo**, selecciona **Custom** en un símbolo vinculado. TinyCAD copia la plantilla de instancia y las definiciones necesarias en campos editables con los pines asignados. En los modelos con definiciones, la copia local usa nombres cuyo ámbito está limitado a la colocación, de modo que pueda ejecutarse junto con el original incluido. Para una resistencia ideal, basta con la plantilla de instancia.

Al volver a **Incluido (Bundled)** se restaura el modelo vinculado. Vuelve a **Custom** para recuperar tus ediciones. El modo seleccionado determina qué definición se usa, y ambos ajustes se conservan al guardar y volver a abrir. **Quitar modelo adjunto** elimina el vínculo y restaura la plantilla anterior, si se había guardado una.

Una [importación SPICE de KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) compatible aparece en **Custom**. Si quieres conservar esa definición importada para futuras colocaciones, impórtala en una biblioteca editable y guárdala.

## Ejecutar, guardar y compartir
{: #run-save-and-share}

1. Conecta los pines asignados y las alimentaciones, incluida una conexión a tierra SPICE **0**.
2. Crea o abre una [hoja de simulación](../Simulation/), selecciona el análisis en **Configuración** y elige **Ejecutar**. Los modelos incluidos activos se resuelven automáticamente. Usa **Configuración → Modelos SPICE** para adjuntar archivos adicionales que requiera un modelo Custom.
3. Abre **Diagnósticos → Generar texto del circuito** para inspeccionar las líneas de instancia expandidas y las referencias a modelos. Comprueba el orden de los pines y las redes de alimentación si un resultado parece incorrecto.

Los dibujos conservan la revisión de cada modelo, los pines asignados y los ajustes de parámetros, con una copia guardada de cada paquete al que se hace referencia. Guarda el dibujo para compartir el circuito y sus definiciones de modelo. Los modelos XSPICE exclusivos de escritorio siguen necesitando el motor de escritorio para ejecutarse. **Generar lista de conexiones Spice** incorpora las definiciones incluidas referenciadas a la salida SPICE. Consulta [Modelos SPICE y salida de la lista de conexiones](../SPICE-output/#inspect-and-export-a-spice-netlist) para conocer las opciones de exportación y la diferencia entre un archivo de simulación y un dibujo.

## Contenido y fuentes del catálogo
{: #catalog-contents-and-sources}

TinyCAD Web incluye 97 modelos de catálogo. La aplicación de escritorio añade tres definiciones que requieren XSPICE nativo. Usa el enlace de los detalles de cada modelo para consultar la fuente exacta. TinyCAD incluye los avisos de licencia con los paquetes, y también están disponibles en **Acerca de TinyCAD**.

| Paquete | Modelos | Ejemplos |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Resistencias, condensadores e inductores ideales, fuentes independientes, plantillas de potenciómetros y transformadores, semiconductores genéricos, 741 y resonadores |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diodos de señal y Schottky, zener, LED, canales y encapsulados de amplificadores operacionales y un potenciómetro |
| circsim | 15 | LM741, LED amarillo, LM393, LM339, NE5532, NE555, optoacopladores, reguladores y MOSFET de potencia |
| Spice_Files | 14 | Diodos y LED genéricos, puente rectificador, optoacopladores, interruptor, relé, cristal de 16 MHz y transformador 10:1 |
| modelos especiales de ngspice | 1 | Generador de formas de onda ICL8038 |
| modelos especiales de ngspice (escritorio) | 3 | Inversor de tensión LTC1044HV, regulador LR8 y su amplificador operacional auxiliar |
| SkyWater SKY130 | 1 | Transistor PNP integrado nominal con terminal de sustrato |
| GlobalFoundries GF180MCU | 3 | Condensadores MIM nominales de 1,0, 1,5 y 2,0 fF/µm² |
| IHP SG13G2 | 1 | Transistor PNP integrado pnpMPA nominal |

Las entradas de fundición son modelos nominales seleccionados. Los kits de proceso completos proporcionan árboles de modelos, esquinas y configuración del simulador por separado. Consulta la [referencia del catálogo](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) para ver el inventario de fuentes, las licencias y las alternativas verificadas para los elementos SPICE esenciales.

## Preguntar al asistente de IA de escritorio
{: #ask-the-desktop-ai-assistant}

Cuando solicites explícitamente ayuda con SPICE, el [asistente de IA de escritorio](../AI-Assistant/) puede buscar en el catálogo local, inspeccionar el texto y las fuentes de los modelos y revisar la asignación a tu símbolo. Puede adjuntar un modelo a un componente colocado o guardar un modelo como predeterminado al añadir una pieza nueva a la biblioteca. Pregunta antes de reemplazar una plantilla Custom existente. Para el trabajo habitual con esquemas o símbolos, conserva los valores predeterminados suministrados.

Para una comparación de solo lectura, prueba: «Busca un modelo SPICE incluido para Q1. Compara el orden de sus terminales y sus limitaciones con la pieza prevista. Deja el dibujo tal como está».

Para solicitar una edición, prueba: «Adjunta el modelo 2N3904 incluido a Q1 después de comprobar la asignación de sus pines físicos. Muéstrame la fuente y las hipótesis».
