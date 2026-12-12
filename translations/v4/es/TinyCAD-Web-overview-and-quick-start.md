---
layout: default
---
# Iniciar TinyCAD Web
{: #start-tinycad-web}

TinyCAD para la Web se ejecuta en el navegador sin necesidad de instalarlo. Abre dibujos `.dsn` y `.dzn` comprimidos, así como bibliotecas `.tclib` compatibles con TinyCAD Desktop.

## Antes de empezar
{: #before-you-start}

Usa un navegador actualizado. Chrome o Edge permiten el acceso directo a archivos locales cuando el navegador lo admite; otros navegadores pueden usar el proceso de carga y descarga de archivos locales. Permite la ventana emergente de inicio de sesión del proveedor al conectar el almacenamiento en la nube. Lee los [Términos y condiciones](https://www.tinycad.net/TCs) y la [Política de privacidad](https://www.tinycad.net/Privacy).

## Abrir TinyCAD
{: #open-tinycad}

Ve a <https://online.tinycad.net/fs>. Puedes trabajar con un dibujo local o conectar Google Drive, Microsoft OneDrive o Dropbox en el mismo editor del navegador. No es necesario usar la dirección anterior `/ga` para elegir Google Drive.

La página de bienvenida ofrece **Nuevo dibujo** y **Abrir archivo…**. Los controles de proyecto estarán disponibles después de conectar un proveedor de almacenamiento en la nube. Para obtener ayuda, usa [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Guardar un dibujo local
{: #save-a-local-drawing}

Elige **Nuevo dibujo** o **Abrir archivo… → Archivo local**. Guarda mediante el selector de archivos del navegador cuando esté disponible; de lo contrario, descarga la copia guardada. No hace falta conectarse a la nube para trabajar con archivos locales individuales. La edición del navegador para archivos locales no crea un proyecto respaldado por el sistema de archivos.

## Guardar en el almacenamiento en la nube
{: #save-in-cloud-storage}

1. Abre **Conexiones en la nube** en la barra de título y elige un proveedor.
2. Lee la explicación sobre el acceso en el cuadro de diálogo de conexión y elige **Iniciar sesión**.
3. Completa el inicio de sesión y concede el consentimiento al proveedor; luego, vuelve a TinyCAD.
4. Usa **Archivo → Abrir** para seleccionar un archivo local o uno de un proveedor conectado. Guarda los archivos en la nube nuevamente en ese proveedor.
5. Haz clic en el nombre de la cuenta conectada para desconectarla o cambiar de proveedor. Al iniciar sesión en Google Drive también se solicita permiso para añadir **Abrir con TinyCAD** a Drive.

TinyCAD mantiene conectado un solo proveedor de almacenamiento en la nube a la vez. OneDrive y Dropbox están limitados a la carpeta especial de la aplicación TinyCAD y sus subcarpetas. Google Drive muestra los archivos que TinyCAD crea o carga, además de los archivos que abres explícitamente con TinyCAD. Para obtener más información sobre los permisos, consulta [Almacenamiento en la nube](../Cloud-storage/).

## Iniciar un proyecto
{: #start-a-project}

Después de conectarte, elige **Archivo → Abrir proyecto…**. Selecciona el proveedor en el cuadro de diálogo del proyecto, luego abre una carpeta existente o elige **Nuevo proyecto → Crear y abrir**. Los controles de proyecto están deshabilitados mientras el navegador esté desconectado. Consulta [Proyectos](../Projects/) para ver las operaciones con carpetas, las bibliotecas compartidas y los esquemas vinculados.

Mientras haya un proyecto abierto, **Abrir** y **Abrir recientes** mantienen los dibujos abiertos dentro de ese proyecto. Los archivos externos se abren en otra ventana o pestaña de TinyCAD, sin modificar el proyecto actual.

## Privacidad
{: #privacy}

La edición de dibujos locales no carga el dibujo a través de la integración de almacenamiento en la nube. Las operaciones en la nube transmiten temporalmente el contenido de los archivos y sus metadatos a través del backend de TinyCAD; TinyCAD no conserva copias de archivos en la nube en el servidor ni revisa manualmente su contenido. Las contraseñas de los proveedores nunca llegan a TinyCAD. Los tokens de autorización y los datos básicos del perfil se guardan en una cookie cifrada del navegador, no en la base de datos de cuentas de TinyCAD. Lee [Privacidad del almacenamiento en la nube](../Cloud-storage/#privacy-and-connection-cookies) y la [política de privacidad completa](https://www.tinycad.net/Privacy#cloud-storage).

Las búsquedas en línea, las analíticas, las cargas públicas y las funciones de IA opcionales tienen flujos de datos independientes. Elegir un archivo local no desactiva automáticamente esas funciones.

## Siguiente paso
{: #next-step}

Continúa con [Tu primer dibujo](../Your-first-drawing/) o vuelve a [Introducción](../Getting-started/).
