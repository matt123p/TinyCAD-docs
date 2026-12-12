---
layout: default
---
# Conectar un proveedor y gestionar la privacidad
{: #connect-a-provider-and-manage-privacy}

Abre **Chat** en la barra de herramientas de TinyCAD Desktop. Antes de adjuntar un dibujo o una hoja de datos, revisa [qué se envía al proveedor](#settings-privacy-and-saving).

## Configurar una conexión
{: #set-up-a-connection}

### 1. Elegir un proveedor
{: #choose-a-provider}

1. Abre **Chat** en la barra de herramientas.
2. Haz clic en **Haz clic aquí para iniciar sesión y usar IA**, o en el engranaje de **Configuración de IA** en el encabezado del panel.
3. En **Paso 1 — Elegir proveedor**, selecciona un proveedor y haz clic en **Siguiente**.

![Configuración de IA que muestra el paso Proveedor](../Images/ai-assistant/setup-provider.png)

Puedes conectar un proveedor a la vez.

| Proveedor en TinyCAD | Qué necesitas |
| --- | --- |
| **ChatGPT** | Una cuenta de ChatGPT de pago que cumpla los requisitos y use **Iniciar sesión con ChatGPT**, o una clave de API de OpenAI mediante **Usar clave de API**. El inicio de sesión de la cuenta está disponible en la aplicación de escritorio. |
| **Anthropic Claude** | Una clave de API de la [Consola de Claude](https://platform.claude.com/settings/keys), con acceso a la API y facturación para los modelos que uses. |
| **Google Gemini** | Una clave de API de [Google AI Studio](https://aistudio.google.com/apikey). Algunos modelos tienen un nivel gratuito limitado de API; se aplican restricciones de disponibilidad y cuotas. |
| **Compatible con OpenAI** | La clave de API del servicio, la URL base de la API y un modelo que admita llamadas a herramientas. |
| **Ollama (alojado localmente)** | Un servidor local de Ollama en ejecución y un modelo instalado con compatibilidad con herramientas. Los modelos locales no requieren una clave de API. |

Una suscripción al sitio web de chat normal de un proveedor no incluye automáticamente facturación de API ni una clave de API. La opción explícita de inicio de sesión de ChatGPT es un método de conexión independiente. Para Gemini, el asistente usa una clave de API; iniciar sesión en el almacenamiento de Google Drive de TinyCAD no conecta su asistente de IA.

### 2. Conectar una cuenta o una clave de API
{: #connect-an-account-or-api-key}

#### Usar una cuenta de ChatGPT
{: #use-a-chatgpt-account}

En TinyCAD Desktop, elige **ChatGPT** y, en el paso 2, **Iniciar sesión con ChatGPT**.

1. Haz clic en **Iniciar sesión con ChatGPT**. Completa el inicio de sesión en el navegador externo.
2. Cuando se te solicite, autoriza el uso de tu plan de ChatGPT. Iniciar sesión sin habilitar el uso del plan no basta para enviar solicitudes de IA.
3. Vuelve a TinyCAD y elige un modelo cuando el asistente avance al paso 3.

Si se recuerda una cuenta, la pantalla ofrece **Continuar como …** o **Iniciar sesión con otra cuenta**. TinyCAD conserva una cuenta a la vez. Tras la conexión, aparecen **Usando el plan de ChatGPT** y **Gestionar uso** encima del cuadro de mensaje. El mensaje que se muestra la primera vez explica que las solicitudes utilizan el cupo de tu plan o los créditos disponibles.

![Configuración de IA de escritorio que ofrece Iniciar sesión con ChatGPT o Usar clave de API](../Images/ai-assistant/setup-chatgpt-desktop.png)

El inicio de sesión de ChatGPT requiere una cuenta de pago que cumpla los requisitos; siguen aplicándose los límites de la cuenta, el espacio de trabajo y la aplicación. No cambia silenciosamente a la facturación mediante clave de API si se rechaza una solicitud. Consulta la [documentación de OpenAI sobre Iniciar sesión con ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source) para obtener información sobre la conexión con el plan de la cuenta.

#### Usar una clave de API
{: #use-an-api-key}

1. Crea una clave mediante el enlace del proveedor que se muestra en el paso 2. Comprueba que el proyecto o la cuenta tengan acceso a los modelos que quieras usar.
2. Para **ChatGPT**, selecciona **Usar clave de API**. Los demás proveedores alojados muestran directamente la página para introducir la clave.
3. Pega la clave en **Clave de API**. Se oculta; **Mostrar clave de API** la revela mientras escribes si es necesario.
4. Para **Compatible con OpenAI**, introduce también la **URL base de la API** del servicio.
5. Haz clic en **Siguiente**. TinyCAD comprueba la conexión y recupera automáticamente los modelos disponibles.

![Introducción de la clave de API de ChatGPT con un campo de clave oculta e instrucciones del proveedor](../Images/ai-assistant/setup-api-key.png)

Si un endpoint no puede enumerar modelos, TinyCAD solicita un **ID de modelo** en el paso 2. Introduce el identificador exacto del proveedor y vuelve a hacer clic en **Siguiente**; un breve saludo lo comprobará. Estas comprobaciones pueden consumir cuota del proveedor. Si falla la conexión, se permanece en el paso 2 y se muestra el error.

Para Gemini, crea o selecciona un proyecto en Google AI Studio y copia su clave de API en TinyCAD. La [página de precios de la API de Gemini de Google](https://ai.google.dev/gemini-api/docs/pricing) explica qué modelos y usos cumplen los requisitos del nivel gratuito. Los modelos de pago o un uso superior pueden requerir facturación.

![Configuración de Google Gemini con el enlace a la clave de Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Elegir un modelo y el nivel de razonamiento
{: #pick-a-model-and-thinking-level}

Tras conectarte correctamente, elige un modelo en **Paso 3 — Elegir modelo**, ajusta **Razonamiento** y haz clic en **Finalizar**.

![Selección del modelo y control deslizante de Razonamiento en el paso final de configuración](../Images/ai-assistant/setup-model.png)

La lista de modelos de esta ilustración es un ejemplo; tu lista depende del proveedor, el endpoint y la cuenta. ChatGPT muestra los modelos Sol, Luna y Astra compatibles que devuelve tu conexión. Las versiones más recientes aparecen primero; las opciones anteriores están en **Más modelos** y se recuerdan hasta seis opciones recientes.

Elige un modelo que admita **herramientas** para que pueda inspeccionar y editar documentos de TinyCAD. Para interpretar imágenes de circuitos u hojas de datos que contengan diagramas, elige también un modelo que admita **visión**. Un endpoint de chat de texto general no basta para todas las tareas.

**Razonamiento** va de **Mínimo** a **Máximo** y comienza en **Medio**. Los niveles disponibles dependen del proveedor. Los ajustes más altos pueden tardar más y consumir más cupo; Máximo significa el ajuste más alto que admite el proveedor. Puedes cambiar el modelo y el nivel de razonamiento entre respuestas mediante el icono del modelo situado junto al cuadro de mensaje.

### Alternativa: usar Ollama local
{: #alternative-use-local-ollama}

1. [Instala Ollama](https://ollama.com/download) e inicia su servidor.
2. Descarga un modelo con [compatibilidad para llamadas a herramientas](https://docs.ollama.com/capabilities/tool-calling), usando `ollama pull MODEL_NAME` con el nombre real del modelo. Para tareas con imágenes/PDF, comprueba también que admita visión y su capacidad de contexto.
3. En el paso de proveedor de TinyCAD, elige **Ollama (alojado localmente)**.
4. Usa **URL de la API de Ollama**, normalmente `http://localhost:11434/v1`, y haz clic en **Siguiente** para enumerar los modelos instalados.
5. Elige un modelo y un nivel de razonamiento y haz clic en **Finalizar**.

![Configuración de Ollama que muestra la URL de la API local y las indicaciones sobre el origen del navegador](../Images/ai-assistant/setup-ollama.png)

La conexión de Ollama acepta URL de localhost/loopback. Para un servidor remoto, elige **Compatible con OpenAI**. Proporciona a un modelo local suficiente contexto para la conversación y las herramientas de TinyCAD; consulta la [configuración de contexto de Ollama](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Las solicitudes a Ollama local van directamente al servidor local. Elige un modelo que se ejecute localmente para inferencia local: los modelos en la nube configurados a través de un servidor Ollama pueden seguir utilizando un servicio en la nube.

Una vez conectado, [prueba un pequeño cambio en una copia de tu dibujo](../AI-Tasks/).

## Configuración, privacidad y almacenamiento
{: #settings-privacy-and-saving}

El engranaje de **Configuración de IA** muestra el proveedor y el método de conexión actuales, junto con los controles de modelo/razonamiento y **Guardar**. Si se usa una conexión con clave, ofrece **Borrar clave de API**; para una cuenta de ChatGPT, ofrece **Cerrar sesión**; para Ollama local, ofrece **Desconectar Ollama**. Desconéctate primero para configurar otro proveedor. **Cancelar** conserva la conexión y la configuración guardadas.

![Configuración de IA para una conexión existente mediante clave de API](../Images/ai-assistant/connection-settings.png)

Las claves de API y el historial de conversaciones permanecen en la memoria de la aplicación; las claves no se guardan con las preferencias ni los dibujos. Tendrás que volver a introducir una clave de API después de recargar o reiniciar. Se pueden recordar las preferencias no secretas del proveedor, el endpoint, el modelo y el razonamiento. La autorización de la cuenta de ChatGPT se gestiona por separado mediante el entorno de ejecución local y puede conservarse tras los reinicios; Desktop utiliza cifrado seguro del sistema operativo cuando está disponible.

En el caso de la IA alojada, se envían al proveedor seleccionado los mensajes, los archivos adjuntos y el contenido del documento o las vistas previas que soliciten sus herramientas. Las conexiones alojadas mediante clave de API envían las solicitudes directamente al endpoint seleccionado; TinyCAD no proporciona un servicio intermediario para proveedores. Los servicios compatibles deben permitir el acceso desde el navegador (CORS) y normalmente usar HTTPS; localhost es la excepción. Para un flujo de trabajo totalmente local, usa un modelo de Ollama local y documentos de referencia locales, y evita las búsquedas de símbolos en línea o los modelos en la nube.

Las piezas y los circuitos generados aún requieren una revisión de ingeniería. Comprueba las asignaciones exactas de pines del encapsulado, las potencias nominales, la tensión de alimentación, los niveles lógicos y los límites de funcionamiento con las hojas de datos reales. La validación estructural, las comprobaciones de reglas de diseño y las comprobaciones de conexiones del diseño de TinyCAD ayudan a encontrar errores; no demuestran que el circuito funcione, no sustituyen la simulación ni establecen que se haya probado el hardware.

## Solución de problemas
{: #troubleshooting}

| Síntoma | Qué comprobar |
| --- | --- |
| **Chat no está disponible o no aparece** | Usa una versión actual de TinyCAD v4. Abre el dibujo o la biblioteca deseados y busca Chat en su barra de herramientas. |
| **El inicio de sesión de la cuenta de ChatGPT no está disponible** | Usa TinyCAD Desktop. Si tu proveedor lo admite, también puedes conectarte con una clave de API. Permite la ventana de inicio de sesión externa y habilita el uso del plan de ChatGPT durante la autorización. |
| **No se puede avanzar desde el paso 2** | Lee el error de conexión. Comprueba la clave, el acceso a los modelos, la facturación/cuota de la API, la URL del endpoint y la conexión a Internet. TinyCAD realiza esta comprobación al hacer clic en Siguiente. |
| **No aparecen modelos** | Comprueba el acceso al proveedor. Para endpoints sin detección de modelos, introduce el ID de modelo solicitado. Instala un modelo compatible con herramientas antes de conectar Ollama. |
| **Ollama local no puede conectarse** | Inicia el servidor, comprueba la URL de la API local, permite el origen exacto de TinyCAD mediante OLLAMA_ORIGINS, reinicia Ollama y permite el acceso de la red local del navegador si se solicita. |
| **El asistente responde, pero no puede editar ni leer imágenes** | Comprueba la compatibilidad del modelo con herramientas y visión. Adjunta un recorte legible o menos páginas del PDF. |
| **Una herramienta indica que el dibujo ha cambiado** | Deja que el asistente vuelva a leer el estado actual e inténtalo de nuevo. Los cambios aplicados anteriormente siguen estando disponibles mediante Deshacer. |
| **Una respuesta se detiene al alcanzar un límite del proveedor** | Prueba una tarea más pequeña o un nivel de razonamiento más bajo. TinyCAD puede reintentar automáticamente las respuestas incompletas; los reintentos pueden consumir cupo adicional. Los cambios completados se pueden deshacer. |

Continúa con [bibliotecas de símbolos personalizadas](../Custom-symbol-libraries/), [edición de símbolos](../Editing-a-Symbol/), [mejora de la organización del diseño](../Layout-Tidy-Up/) o [simulación](../Simulation/).
