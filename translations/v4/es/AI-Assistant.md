---
layout: default
---
# Trabajar con el asistente de IA
{: #working-with-the-ai-assistant}

El asistente de IA de TinyCAD convierte instrucciones escritas, hojas de datos e imágenes de circuitos en símbolos y dibujos editables. Trabaja junto con el editor normal: puedes pedirle que cree un circuito, añada componentes al dibujo que ya está abierto, cree una biblioteca de símbolos o explique una conexión existente.

**Solo para escritorio:** El asistente de IA (chatbot) solo está disponible en la aplicación de escritorio de TinyCAD. No está disponible en la versión para navegador.

Abre **Chat** en la barra de herramientas de la aplicación de escritorio para usarlo. [Conecta un proveedor](../AI-Setup/) y, después, [prueba una tarea de dibujo o de biblioteca](../AI-Tasks/).

## Qué puede hacer
{: #what-it-can-do}

| Tarea | Cómo ayuda el asistente |
| --- | --- |
| **Crear el símbolo de un componente** | Generar gráficos editables, números físicos de pin, nombres de pin y tipos eléctricos a partir de un componente y encapsulado especificados. Adjunta la hoja de datos del fabricante cuando la asignación de pines sea importante. |
| **Crear o ampliar una biblioteca de símbolos** | Añadir varios componentes reutilizables a la biblioteca `.tclib` abierta para su edición, incluidos nombres, descripciones y asignaciones de pines. Se pueden crear colecciones más grandes en varias tandas sucesivas. |
| **Dibujar un circuito** | Buscar símbolos adecuados, colocar componentes, asignar valores y referencias, conectar pines con cables y etiquetas, y añadir notas explicativas. |
| **Ampliar un dibujo existente** | Añadir un conector, un condensador de desacoplamiento, un sensor, un controlador u otro bloque funcional, conservando el resto del dibujo. |
| **Explicar o inspeccionar un circuito** | Leer el dibujo y la lista de redes actuales, describir las rutas de señal, identificar los pines de una red e investigar errores de conectividad o de las reglas de diseño. |
| **Reconstruir un dibujo a partir de un documento** | Leer un PDF adjunto o una imagen de un circuito y crear un punto de partida editable, consultando sobre las partes o conexiones que no estén claras. |
| **Ordenar una disposición** | Reorganizar una hoja entera o una parte especificada de ella mediante las comprobaciones de disposición y conexión de TinyCAD. |
| **Exportar un resultado** | Crear un dibujo o una biblioteca de símbolos descargables cuando pidas explícitamente un archivo. |

Los resultados son objetos de TinyCAD que puedes seleccionar, editar, cablear y guardar. En un dibujo, los símbolos recién creados quedan colocados y listos para conectarse. En una biblioteca, los componentes nuevos pasan a formar parte de ella. No tienes que copiar XML de la conversación ni configurar un servidor MCP independiente.

El asistente busca primero en las [bibliotecas incluidas](../Bundled-Libraries/) y, si hace falta, consulta la colección pública de TinyCAD.net. Puede buscar en colecciones incluidas que no estén seleccionadas actualmente en el selector de bibliotecas. La búsqueda de símbolos públicos requiere conexión a Internet, incluso cuando utilizas un modelo de IA local.

Para las piezas reutilizables, primero [crea o abre una biblioteca personalizada para editarla](../Custom-symbol-libraries/) y, después, abre Chat en la ventana de esa biblioteca. Para un circuito, mantén activa la ventana del dibujo que quieras usar. Indica al asistente a qué hoja, referencias de componentes o bloque funcional te refieres. La recuperación y colocación actuales de símbolos mediante IA admiten **símbolos de una sola unidad**; para componentes de varias unidades que el asistente no pueda importar, utiliza el editor de símbolos habitual.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Crear un símbolo a partir de una hoja de datos en TinyCAD Desktop. Las esperas durante el procesamiento de IA se muestran a una velocidad de 12× y se marcan en pantalla; la interacción y los resultados se muestran a velocidad normal." %}

## Configurar una conexión
{: #set-up-a-connection}

[Elige tu proveedor y conéctate](../AI-Setup/). Consulta [privacidad y guardado](../AI-Setup/#settings-privacy-and-saving) antes de subir archivos.

## Elige tu siguiente tarea
{: #choose-your-next-task}

- [Adjuntar hojas de datos e imágenes de circuitos](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Generar un bloque de circuito](../AI-Tasks/#generate-a-circuit-block) o [reutilizar un subbloque en un proyecto](../AI-Tasks/#create-a-reusable-sub-block).
- [Dibujar un circuito](../AI-Tasks/#create-a-complete-circuit) o [ampliar un dibujo](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Crear un componente a partir de una hoja de datos](../AI-Tasks/#create-a-symbol-from-a-datasheet) o [crear una biblioteca](../AI-Tasks/#build-a-reusable-library).
- [Buscar un modelo SPICE ](../AI-Tasks/#find-or-attach-a-spice-model) o [comprobar las suposiciones de XSPICE ](../AI-Tasks/#check-xspice-assumptions).
- [Investigar información de compra](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Revisar los cambios](../AI-Tasks/#review-an-edit) o [solucionar problemas de una conexión](../AI-Setup/#troubleshooting).
