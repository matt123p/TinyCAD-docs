---
layout: default
---
# Conectar el almacenamiento en la nube
{: #connect-cloud-storage}

El editor del navegador puede guardar dibujos y proyectos en **Google Drive**, **Microsoft OneDrive** o **Dropbox**. También puedes abrir y guardar archivos locales individuales sin conectar una cuenta en la nube. Las ediciones Desktop y Workspace usan el almacenamiento de su sistema de archivos; no ofrecen estas conexiones en la nube.

## Conectar un proveedor
{: #connect-a-provider}

Para abrir un archivo en la nube, elige **Archivo → Abrir** y selecciona un proveedor. Si ese proveedor no está conectado, TinyCAD te pedirá que inicies sesión y abrirá el selector de archivos después de que te conectes. También puedes conectarte desde la barra de herramientas en cualquier momento.

1. Abre [TinyCAD en tu navegador](https://online.tinycad.net/fs).
2. Abre **Conexiones en la nube** en la esquina superior derecha. Cuando haya una conexión activa, el mismo botón mostrará el proveedor y el nombre de tu cuenta. Haz clic en el nombre para ver las acciones directamente; no hay ningún submenú adicional.
3. Elige **Conectar con Google Drive**, **Conectar con Microsoft OneDrive** o **Conectar con Dropbox**.

   ![Menú de conexiones en la nube con opciones para conectar con Google Drive, Microsoft OneDrive o Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lee la explicación sobre el acceso y la [política de privacidad de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) enlazada; después, elige **Iniciar sesión**.

   ![El cuadro de diálogo «Conectar con Dropbox» de TinyCAD explica el acceso a la carpeta de la aplicación y muestra el botón «Iniciar sesión»](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Completa el inicio de sesión y el consentimiento del proveedor en la otra ventana. Permite las ventanas emergentes de inicio de sesión si el navegador las bloquea. Vuelve a TinyCAD cuando se complete la conexión.

Solo se puede conectar un proveedor de almacenamiento en la nube a TinyCAD a la vez. Al conectar otro proveedor, se cierran las demás conexiones de TinyCAD a la nube. Esto no cierra tu sesión en el sitio web del proveedor ni elimina tus archivos.

## ¿A qué archivos puede acceder TinyCAD?
{: #which-files-can-tinycad-access}

| Proveedor | Archivos accesibles |
| --- | --- |
| **Microsoft OneDrive** | La carpeta específica de TinyCAD para aplicaciones, normalmente en `Apps/<application name>`, y sus subcarpetas. TinyCAD no puede acceder a archivos fuera de esa carpeta. |
| **Dropbox** | La carpeta específica de la aplicación TinyCAD y sus subcarpetas. La integración usa el tipo de acceso **Carpeta de aplicaciones** de Dropbox, en lugar de **Dropbox completo**. No se puede acceder a los archivos que estén fuera de esa carpeta especial. |
| **Google Drive** | Archivos y carpetas creados o subidos por TinyCAD, además de los archivos que abras explícitamente con TinyCAD. TinyCAD no puede explorar tus otros archivos de Drive. Google Drive también conserva la configuración específica de la aplicación TinyCAD. |

En OneDrive y Dropbox, mueve o copia un dibujo existente a la carpeta especial de la aplicación con el administrador de archivos del proveedor. En Google Drive, crear una carpeta de proyecto no autoriza automáticamente el acceso a todos los archivos existentes que contenga. Puedes copiar dibujos locales a un proyecto arrastrándolos al panel **Archivos** de TinyCAD. Al iniciar sesión en Google Drive, TinyCAD te pide permiso para aparecer en el menú **Abrir con** de Drive. Una vez concedido, podrás abrir directamente desde Drive los archivos compatibles.

El cuadro de diálogo de inicio de sesión explica los permisos antes de que los autorices. Si Dropbox solicita acceso a **Dropbox completo** en lugar de a su carpeta de aplicaciones, cancela y ponte en contacto con el operador de TinyCAD; Dropbox configura esos tipos de acceso por separado.

## Proyectos y archivos normales
{: #projects-and-ordinary-files}

Elige **Archivo → Abrir proyecto…** y selecciona un proveedor en el selector de proyectos. Si necesitas iniciar sesión, usa el botón **Conectar con** del proveedor en el selector. Después de conectarte, podrás abrir un proyecto existente o crear uno nuevo.

El selector de proyectos muestra las carpetas de nivel superior del almacenamiento accesible del proveedor conectado. Los proyectos de Google Drive están directamente en **Mi unidad**; los de OneDrive y Dropbox están dentro de la carpeta de la aplicación TinyCAD. Los proyectos pueden contener subcarpetas. Consulta [Proyectos](../Projects/) para saber cómo crear, abrir y eliminar carpetas de proyectos.

![Cuadro de diálogo «Abrir proyecto» con Microsoft OneDrive seleccionado y la carpeta de ejemplo «Stereo amplifier» lista para abrir](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Archivo → Abrir** sigue estando disponible cuando hay un proyecto abierto. Un dibujo del proyecto se abre junto con los archivos del proyecto. Un archivo que esté fuera del proyecto se abre en otra ventana de TinyCAD o en otra pestaña del navegador, sin cerrar el proyecto actual ni perder el trabajo sin guardar. **Abrir recientes** sigue la misma regla. Este comportamiento también se aplica a las ediciones Desktop y Workspace, que usan sus propios sistemas de archivos.

Un pequeño indicador giratorio en la barra de título muestra que hay una operación en la nube en curso. No cubre ni bloquea el editor. Espera a que termine el guardado antes de cerrar la ventana.

## Desconectar
{: #disconnect}

Haz clic en el nombre de la cuenta y elige **Desconectar<provider>**. TinyCAD borra su cookie de conexión. Tus archivos en la nube permanecen en el proveedor. El consentimiento concedido al proveedor puede seguir vigente hasta que lo revoques por separado en la configuración de tu cuenta de ese proveedor.

## Privacidad y cookies de conexión
{: #privacy-and-connection-cookies}

El proveedor gestiona directamente el inicio de sesión. TinyCAD nunca recibe ni almacena la contraseña de tu proveedor. Sí recibe tokens de autorización y datos básicos de la cuenta, como tu nombre visible y el identificador de cuenta, para realizar las operaciones que solicites.

Estos datos se guardan en una cookie del navegador cifrada, Secure y HttpOnly, durante un máximo de 30 días desde la conexión. Una cookie independiente del flujo de inicio de sesión dura hasta 10 minutos. El backend descifra temporalmente la cookie para realizar solicitudes al proveedor; no guarda estas credenciales de la nube ni los perfiles en la base de datos de cuentas de TinyCAD.

El contenido y los metadatos de los archivos en la nube pasan temporalmente por el backend de TinyCAD para llevar a cabo las operaciones que solicites. TinyCAD no conserva copias de los archivos en la nube en sus servidores, no revisa manualmente su contenido ni los usa para análisis, publicidad o entrenamiento de modelos ajenos a estas operaciones. El proveedor conserva los archivos conforme a sus propias políticas. Es posible que el navegador conserve las rutas recientes, las preferencias del proveedor y el estado de la interfaz de proyectos hasta que borres sus datos almacenados.

Consulta la [política de privacidad de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) para obtener información sobre la conservación de datos, los registros y los flujos de datos independientes de las cargas públicas y las herramientas de IA opcionales.
