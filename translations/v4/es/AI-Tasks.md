---
layout: default
---
# Crear e inspeccionar diseños con IA
{: #create-and-inspect-designs-with-ai}

[Conecta un proveedor](../AI-Setup/) en TinyCAD Desktop. Abre el dibujo o la biblioteca que quieras modificar. Para un primer intento, guarda una copia de trabajo y pide al asistente que describa el circuito antes de editarlo.

## Usa el asistente mientras dibujas
{: #use-the-assistant-while-drawing}

Escribe una solicitud en el cuadro de mensaje y haz clic en **Enviar (Send)** o pulsa **Enter**. Usa **Shift+Enter** para pasar a otra línea. Empieza con una tarea acotada, inspecciona el resultado y luego pide el siguiente cambio.

![Panel de chat conectado con una solicitud de ejemplo lista para enviar](../Images/ai-assistant/chat-ready.png)

Especifica el objetivo: hoja, referencias, valores y conexiones. «Conecta la parte superior de R2 a OUT en la hoja Control» es más fácil de comprobar que «arregla el cable». Indica qué debe permanecer sin cambios al ampliar un circuito existente.

El asistente puede inspeccionar el contenido no guardado del editor. Guarda el dibujo o la biblioteca como lo harías normalmente después de revisar el trabajo. Los dibujos incorporan sus símbolos; guarda las definiciones reutilizables en una biblioteca personalizada cuando quieras volver a usarlas en otros proyectos.

**Working (En curso)** agrupa la actividad de las herramientas y las actualizaciones intermedias en una fila contraíble. Ábrela para ver detalles del progreso, resultados de las herramientas y las imágenes que inspeccionó el modelo. La respuesta final aparece por separado. Cuando la conexión lo permite, el asistente puede mostrar resúmenes del razonamiento proporcionados por el proveedor; esto no es una opción para revelar cada paso interno del razonamiento.

Usa **Stop (Detener)** para cancelar la solicitud actual. Los cambios ya aplicados permanecen en el documento. **Undo (Deshacer)** y **Redo (Rehacer)** funcionan con las ediciones de IA igual que con la edición normal; una solicitud de varios pasos puede generar varios cambios que se pueden deshacer. Si editas el dibujo mientras el asistente trabaja, es posible que se rechace una escritura posterior porque su origen está desactualizado. Pídele que vuelva a leer el dibujo y continúe.

El icono **New chat (Nuevo chat)** del encabezado borra la conversación, el borrador y los archivos adjuntos. No deshace los cambios en el dibujo. Al cambiar de modelo se conserva la conversación; al conectar otro proveedor o clave se inicia un chat nuevo.

### Adjunta hojas de datos e imágenes de circuitos
{: #attach-datasheets-and-circuit-images}

Usa **Import PDF/image (Importar PDF/imagen)** junto a los controles de mensaje para adjuntar archivos PDF, PNG, JPEG o WebP. Puedes adjuntar hasta **seis archivos que sumen 10 MiB**; también se aplican los límites del proveedor. Indica la variante exacta del componente, el encapsulado y las páginas pertinentes del PDF, y señala si el diagrama de pines es una vista superior o inferior.

En los endpoints compatibles y Ollama, **PDF pages (Páginas del PDF)** selecciona las páginas que se representarán localmente, por ejemplo `1-4,12`; déjalo en blanco para todas las páginas dentro del límite de conversión de 20 páginas. Elige menos páginas si las imágenes convertidas superan los 10 MiB. ChatGPT/OpenAI, Claude y Gemini reciben los PDF directamente. La capacidad para leer diagramas sigue dependiendo del modelo elegido.

La búsqueda en la biblioteca pública de símbolos de TinyCAD está disponible independientemente de la navegación web general. La investigación web nativa está disponible para las conexiones **Sign in with ChatGPT (Iniciar sesión con ChatGPT)** que cumplan los requisitos, cuando la política del modelo o la cuenta lo permita; las citas aparecen como enlaces en la respuesta. Las conexiones con clave de API y los demás proveedores no obtienen actualmente búsqueda web general a través de TinyCAD. Adjunta la hoja de datos o la imagen pertinente cuando el asistente no pueda abrir el sitio web del fabricante.

## Ejemplos de solicitudes
{: #example-prompts}

Úsalas como punto de partida. Sustituye el componente, el encapsulado, los números de pin y los requisitos de alimentación por los de tu proyecto.

### Crea un símbolo a partir de una hoja de datos
{: #create-a-symbol-from-a-datasheet}

1. Abre el dibujo en TinyCAD Desktop y selecciona **Chat**. Para una definición reutilizable, [abre una biblioteca para editarla](../Custom-symbol-libraries/) en su lugar.
2. Usa **Import PDF/image (Importar PDF/imagen)** para [adjuntar la hoja de datos](#attach-datasheets-and-circuit-images). Especifica el número de pieza exacto, el encapsulado y la página del diagrama de pines.
3. Pide un símbolo editable. Por ejemplo, prueba esto en un dibujo.

> Crea un símbolo compacto para el NE555P en el encapsulado PDIP de 8 pines a partir de esta hoja de datos. Verifica el número, el nombre y el tipo eléctrico de cada pin físico. Busca primero los símbolos existentes. Coloca los pines de alimentación arriba y tierra abajo, valida el símbolo y colócalo en este dibujo, listo para cablear. Identifica todo lo que no puedas verificar.

Compara cada número, nombre y tipo eléctrico de pin con el diagrama del encapsulado. Comprueba la orientación del dibujo y todos los pines de alimentación. [Corrige los pines](../Symbol-pins/) si es necesario y luego guarda el dibujo o la biblioteca.

Para un módulo físico, prueba esta solicitud.

> Usa el diagrama de pines adjunto de esta revisión exacta de la placa del sensor para crear un símbolo editable que muestre el contorno de la PCB y los contactos del conector, etiquetados en su orden físico. Hazlo lo bastante compacto para un esquema de cableado A4. Coloca puntos de conexión en las almohadillas del conector y usa un pequeño icono de temperatura para identificar su función.

### Crea una biblioteca reutilizable
{: #build-a-reusable-library}

Primero crea o abre una biblioteca personalizada `.tclib` para editarla:

> Añade una pequeña biblioteca de componentes de interfaz de una sola unidad: un PC817 en DIP-4, un ULN2003A en DIP-16 y un conector de terminales de 4 vías con paso de 2,54 mm. Usa las hojas de datos adjuntas para los mapas de pines de los circuitos integrados. Asigna a cada componente un nombre, una descripción y un prefijo de referencia claros, valídalo y añádelo a esta biblioteca abierta. Conserva el símbolo que estoy editando actualmente.

Continúa con otro grupo después de revisar el primero. Guarda normalmente la biblioteca `.tclib` o solicita explícitamente una biblioteca descargable si eso es lo que necesitas.

### Crea un circuito completo
{: #create-a-complete-circuit}

> En la hoja actual, dibuja un oscilador astable NE555 de 5 V con el componente PDIP-8. Apunta a unos 1 Hz. Incluye las resistencias y el condensador de temporización, la conexión de reset, el condensador del pin de control, el desacoplamiento de la alimentación y un LED de salida con una resistencia limitadora de corriente. Explica el cálculo de la temporización, comprueba las conexiones de los pines físicos y ordena el diseño. Enumera las suposiciones y cualquier problema de las reglas de diseño que no se haya resuelto.

Esto solicita un diseño editable y cálculos. Para establecer el comportamiento simulado, revisa los modelos y usa [Simulación](../Simulation/) por tu cuenta; una explicación convincente de la IA no equivale a una ejecución registrada del simulador.

### Genera un bloque de circuito
{: #generate-a-circuit-block}

Abre la hoja de destino en TinyCAD Desktop y elige **Chat**. Indica al asistente una ubicación, los nombres de las señales y una lista de todo lo que debe dejar intacto. Por ejemplo, en una hoja en blanco, prueba esta solicitud.

> Dibuja un filtro de paso bajo RC con una resistencia en serie de 1 kΩ entre IN y OUT y un condensador de 100 nF entre OUT y RETURN. Añade etiquetas de red a las tres conexiones. Usa componentes y cables editables. Indícame qué pines se conectan a OUT.

[Inspecciona OUT en la vista Netlist](../Netlist-Editor/). Debe unir un pin de la resistencia con un pin del condensador. En una hoja existente, comprueba si hay [nombres de etiquetas](../Labels/) repetidos antes de aceptar la edición. Usa **Undo (Deshacer)** si el bloque se ha conectado a una señal no relacionada.

### Crea un subbloque reutilizable
{: #create-a-reusable-sub-block}

1. En [modo Proyecto](../Projects/), elige **Files → New File → Schematic (.dsn)**. Guarda el nuevo dibujo como **Filter.dsn** y mantén activa su hoja esquemática normal.
2. Abre **Chat** en ese dibujo. Usa la [solicitud del filtro anterior](#generate-a-circuit-block) o describe tu propio subbloque y nombra cada conexión que necesite el diseño principal. Inspecciona el resultado y guarda el diseño secundario.
3. En **Hierarchy**, elige **+** junto a **Child Design files** para [añadir un símbolo jerárquico](../Hierarchical-Designs/#create-a-child-drawing). Dibuja su contorno y añade pines llamados **IN**, **OUT** y **RETURN** que coincidan exactamente con las etiquetas del diseño secundario. Vuelve a guardar.
4. Abre el diseño principal, [coloca el diseño secundario](../Hierarchical-Designs/#place-the-child-in-a-parent) y conecta sus pines. Coloca una segunda copia si hace falta. Ejecuta [Design Rules Check (Comprobación de reglas de diseño)](../Design-Rules-Check/) desde el diseño principal y resuelve los puertos no emparejados.

Cada copia utiliza el mismo dibujo secundario. Al editar el filtro, cambian todas las instancias. Para anidar el filtro dentro de otro bloque, colócalo en el dibujo de ese bloque y expón las conexiones que necesite el siguiente diseño principal.

### Busca o adjunta un modelo SPICE
{: #find-or-attach-a-spice-model}

Abre el dibujo en TinyCAD Desktop y elige **Chat**. Nombra el componente, el encapsulado y el comportamiento que quieras investigar. El asistente puede buscar en el [catálogo de SPICE incluido](../Bundled-SPICE-Models/) sin acceso a la web.

> Busca un modelo SPICE incluido para Q1, un 2N3904. Muestra el origen, el orden de los terminales y la asignación propuesta a los pines del símbolo. Si no hay una coincidencia exacta, explica qué puede aproximar una alternativa y qué aspectos deja sin verificar. No modifiques el dibujo.

1. Compara el modelo propuesto con la hoja de datos del fabricante para la pieza y el encapsulado exactos. Comprueba el orden de los terminales con los números de pin físicos, incluidos los pines de alimentación.
2. Pide al asistente que distinga los valores tomados del modelo o de la hoja de datos de las suposiciones. Para una ejecución exploratoria, solicita un rango de valores plausibles y el motivo de cada estimación.
3. Una vez que hayas verificado la asignación, pide al asistente que adjunte el modelo a Q1. Para un componente de biblioteca reutilizable, puedes pedirle que guarde un modelo incluido o personalizado como predeterminado.
4. [Ejecuta la simulación](../Prepare-simulation/) y varía los valores inciertos. Si cambia la conclusión, obtén mejores datos antes de utilizarlos.

**La IA puede equivocarse. No confíes en la IA para el diseño de circuitos críticos.**
{: .manual-ai-warning}

### Comprueba las suposiciones de XSPICE
{: #check-xspice-assumptions}

En TinyCAD Desktop, abre **File → Open Example → XSPICE and digital tutorial → logic-hazard**. Guarda una copia, abre **Chat** y pregunta por la temporización de las dos rutas.

> Explica por qué puede producirse un pulso en la salida aunque el resultado lógico estabilizado sea cero. Identifica los retardos de puerta especificados en el modelo. Predice qué podría cambiar si reduzco a la mitad el retardo del inversor. Señala todas las suposiciones y no modifiques el dibujo.

[Ejecuta el ejemplo original](../XSPICE-Tutorial-03/) y mide el pulso. Cambia el retardo del inversor en la copia, vuelve a ejecutar la simulación y compara las formas de onda. En un circuito de señal mixta, comprueba también los [umbrales del puente y los niveles de salida](../XSPICE/#analogue-and-digital-nodes). Solicita valores estimados solo cuando falten datos y mantén visibles los estados lógicos desconocidos.

**La IA puede equivocarse. No confíes en la IA para el diseño de circuitos críticos.**
{: .manual-ai-warning}

Verifica el modelo y la temporización con especificaciones y mediciones independientes. Una simulación puede reproducir las suposiciones de un modelo aunque estas no representen correctamente el hardware.

### Añade componentes sin volver a dibujar el circuito
{: #add-parts-without-redrawing-the-circuit}

> Añade un condensador de desacoplamiento de 100 nF entre la alimentación y tierra de U1, cerca de U1. Identifica sus pines de alimentación reales antes de conectarlo. Mantén sin cambios el resto del circuito, las referencias y los valores; luego comprueba las redes afectadas.

> Añade un conector etiquetado de 4 pines para +3V3, GND, SDA y SCL en la hoja Sensors. Conecta SDA y SCL a las redes etiquetadas existentes. Usa las resistencias pull-up existentes, si las hay, e indícame si hacen falta más antes de añadir ninguna.

### Reconstruye un diagrama adjunto
{: #reconstruct-an-attached-diagram}

> Reproduce el circuito de la página 3 del PDF adjunto como componentes y cables editables de TinyCAD en una hoja nueva. Conserva los valores y las etiquetas mostrados. Pregunta por los valores ilegibles o los cruces de cables ambiguos en vez de hacer conjeturas. Compara las redes reconstruidas con la imagen y ordena la hoja terminada.

### Explica, inspecciona o mejora un dibujo existente
{: #explain-inspect-or-improve-an-existing-drawing}

> Explica la ruta de señal desde J1 hasta U2 y enumera los componentes y pines físicos conectados a OUT. No modifiques el dibujo.

> Comprueba si hay pines obligatorios sin conectar, salidas en conflicto y etiquetas de alimentación incoherentes en el dibujo actual. Indica la hoja y la referencia de cada problema y propone cambios antes de aplicarlos.

> Ordena únicamente el bloque del controlador del motor alrededor de U3 y J4. Conserva sus conexiones y valores y deja el bloque de entrada de alimentación donde está.

### Investiga componentes para una lista de materiales
{: #research-parts-for-a-bill-of-materials}

1. Abre el esquema en TinyCAD Desktop y elige **Chat**. Para consultar precios actualizados, usa [Sign in with ChatGPT](../AI-Setup/#use-a-chatgpt-account) con la búsqueda web disponible. Con otras conexiones, [adjunta un presupuesto del proveedor](#attach-datasheets-and-circuit-images) o pega los detalles del anuncio.
2. Especifica el proveedor, la cantidad y la moneda. Pide una lista breve antes de cambiar cualquier campo.

    > Busca R1 y R2 en [nombre del proveedor] para un lote de 25 placas. Comprueba la resistencia, la tolerancia, la potencia nominal y el encapsulado. Muestra el número de pieza del fabricante, el SKU del proveedor, el enlace al producto y el precio unitario en GBP para la cantidad requerida. Señala los pedidos mínimos y las coincidencias inciertas. Por ahora, no modifiques el dibujo.

3. Comprueba los anuncios y los precios. Indica al asistente qué coincidencias debe usar. Por ejemplo, envía este mensaje de seguimiento después de aprobar R1.

    > Actualiza únicamente R1 con el número de pieza del fabricante, el proveedor, el SKU, el enlace web y el precio aprobados. Usa un precio unitario decimal sin símbolo de moneda. Indica el tramo de cantidad en las notas de compra. Deja vacíos los campos que no se hayan verificado.

4. Comprueba los [atributos de compra](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) y guarda el esquema. En un proyecto, repite el proceso para los componentes de los dibujos vinculados y luego abre el diseño principal.
5. Elige **Tools → Bill of Materials**. Incluye **Quantity**, **SKU**, **Unit Cost** y **Total Cost**; luego [genera y guarda la lista de materiales](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Compara las cantidades con tu pedido y comprueba si hay precios en blanco.

La lista de materiales cuenta los componentes del diseño. Un precio por volumen para 25 placas cambia el precio unitario que introduces. No multiplica por 25 las cantidades del dibujo.

## Revisa una edición
{: #review-an-edit}

[Inspecciona las conexiones](../Checking/), compara los números de pin con la hoja de datos original y vuelve a ejecutar las simulaciones afectadas. Usa **Undo (Deshacer)** para revertir los cambios no deseados. Guarda el dibujo o la biblioteca cuando estés conforme.
