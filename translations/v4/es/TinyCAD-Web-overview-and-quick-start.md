---
layout: default
---
# Inicio rápido de TinyCAD Web
{: #tinycad-web-quick-start}

TinyCAD para la Web se ejecuta en el navegador sin necesidad de instalarlo. Abre dibujos `.dsn` y `.dzn` comprimidos, así como bibliotecas `.tclib` compatibles con TinyCAD Desktop.

## Antes de empezar
{: #before-you-start}

Utilice un navegador actualizado. Chrome o Edge permiten el acceso directo a archivos locales cuando el navegador lo admite; otros navegadores pueden usar el flujo de carga y descarga de archivos locales. Permita la ventana emergente de inicio de sesión del proveedor al conectar el almacenamiento en la nube. Lea los [Términos y condiciones](https://www.tinycad.net/TCs) y la [Política de privacidad](https://www.tinycad.net/Privacy).

## Abrir TinyCAD
{: #open-tinycad}

Vaya a <https://online.tinycad.net/fs>. Puede trabajar con un dibujo local o conectar Google Drive, Microsoft OneDrive o Dropbox en el mismo editor del navegador. No es necesario usar la dirección anterior `/ga` para elegir Google Drive.

La página de bienvenida ofrece **Nuevo dibujo** y **Abrir archivo…**. Los controles de proyecto estarán disponibles después de conectar un proveedor de nube. Para obtener ayuda, use [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Guardar un dibujo local
{: #save-a-local-drawing}

Elija **Nuevo dibujo** o **Abrir archivo… → Archivo local**. Guarde mediante el selector de archivos del navegador cuando esté disponible; de lo contrario, descargue la copia guardada. No se necesita una conexión a la nube para archivos locales individuales. La edición del navegador para archivos locales no crea proyectos respaldados por el sistema de archivos.

## Guardar en el almacenamiento en la nube
{: #save-in-cloud-storage}

1. Abra **Conexiones en la nube** en la barra de título y elija un proveedor.
2. Lea la explicación de acceso del diálogo de conexión y elija **Iniciar sesión**.
3. Complete el inicio de sesión y otorgue el consentimiento al proveedor; después, vuelva a TinyCAD.
4. Use **Archivo → Abrir** para seleccionar un archivo local o un proveedor conectado. Guarde los archivos en la nube de nuevo en ese proveedor.
5. Haga clic en el nombre de la cuenta conectada para desconectarla o cambiar de proveedor. El inicio de sesión de Google Drive también solicita permiso para añadir **Abrir con TinyCAD** a Drive.

TinyCAD mantiene conectado un solo proveedor de nube a la vez. OneDrive y Dropbox están limitados a la carpeta especial de la aplicación TinyCAD y sus subcarpetas. Google Drive muestra los archivos que TinyCAD crea o carga, además de los archivos que abre explícitamente con TinyCAD. Para obtener información sobre los permisos, consulte [Almacenamiento en la nube](../Cloud-storage/).

## Iniciar un proyecto
{: #start-a-project}

Después de conectar un proveedor, elija **Archivo → Abrir proyecto…**. Seleccione el proveedor en el diálogo del proyecto y, a continuación, abra una carpeta existente o elija **Nuevo proyecto → Crear y abrir**. Los controles del proyecto están deshabilitados mientras el navegador esté desconectado. Consulte [Proyectos](../Projects/) para conocer las operaciones con carpetas, las bibliotecas compartidas y los esquemas vinculados.

Mientras haya un proyecto abierto, **Abrir** y **Abrir recientes** mantendrán dentro del proyecto los dibujos que pertenezcan a él. Los archivos externos se abrirán en otra ventana o pestaña de TinyCAD, preservando el proyecto actual.

## Privacidad
{: #privacy}

La edición de dibujos locales no los carga mediante la integración de almacenamiento en la nube. Las operaciones en la nube transmiten temporalmente el contenido y los metadatos de los archivos a través del backend de TinyCAD; TinyCAD no conserva copias de los archivos en la nube en sus servidores ni revisa manualmente su contenido. Las contraseñas de los proveedores nunca llegan a TinyCAD. Los tokens de autorización y los datos básicos del perfil se guardan en una cookie cifrada del navegador, no en la base de datos de cuentas de TinyCAD. Lea [Privacidad del almacenamiento en la nube](../Cloud-storage/#privacy-and-connection-cookies) y la [política de privacidad completa](https://www.tinycad.net/Privacy#cloud-storage).

Las búsquedas en línea, las analíticas, las cargas públicas y las funciones de IA opcionales tienen flujos de datos independientes. Elegir un archivo local no desactiva automáticamente esas funciones.

## Siguiente paso
{: #next-step}

Continúe con [Su primer dibujo](../Your-first-drawing/) o vuelva a [Introducción](../Getting-started/).
