---
layout: default
---
# Almacenamiento en la nube
{: #cloud-storage}

El editor del navegador puede guardar dibujos y proyectos en **Google Drive**, **Microsoft OneDrive** o **Dropbox**. También puedes abrir y guardar archivos locales individuales sin conectar una cuenta en la nube. Las ediciones Desktop y Workspace utilizan el almacenamiento del sistema de archivos; no ofrecen estas conexiones en la nube.

## Conectar un proveedor
{: #connect-a-provider}

Para abrir un archivo en la nube, elige **Archivo → Abrir** y selecciona un proveedor. Si no está conectado, TinyCAD te pedirá que inicies sesión y abrirá el selector de archivos después de que te conectes. También puedes conectarte desde la barra de herramientas en cualquier momento.

1. Abre [TinyCAD en tu navegador](https://online.tinycad.net/fs).
2. Abre **Conexiones en la nube** en la esquina superior derecha. Cuando estés conectado, el mismo botón mostrará el proveedor y el nombre de tu cuenta. Haz clic en el nombre para ver directamente las acciones; no hay ningún submenú adicional.
3. Elige **Conectar a Google Drive**, **Conectar a Microsoft OneDrive** o **Conectar a Dropbox**.

   ![Menú Conexiones en la nube con opciones para conectarse a Google Drive, Microsoft OneDrive o Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lee la explicación del acceso y la [política de privacidad de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) enlazada; luego elige **Iniciar sesión**.

   ![El cuadro de diálogo Conectar a Dropbox de TinyCAD explica el acceso a la carpeta de la aplicación y muestra el botón Iniciar sesión](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Completa el inicio de sesión y el consentimiento del proveedor en la otra ventana. Permite las ventanas emergentes de inicio de sesión si el navegador las bloquea. Vuelve a TinyCAD cuando se complete la conexión.

TinyCAD solo puede estar conectado a un proveedor de almacenamiento en la nube a la vez. Al conectar otro proveedor, se desconectan las demás conexiones de TinyCAD a la nube. Esto no cierra tu sesión en el sitio web del proveedor ni elimina tus archivos.

## ¿A qué archivos puede acceder TinyCAD?
{: #which-files-can-tinycad-access}

| Proveedor | Archivos accesibles |
| --- | --- |
| **Microsoft OneDrive** | La carpeta exclusiva de la aplicación TinyCAD, normalmente dentro de `Apps/<application name>`, y sus subcarpetas. TinyCAD no puede acceder a archivos fuera de esa carpeta. |
| **Dropbox** | La carpeta exclusiva de la aplicación TinyCAD y sus subcarpetas. La integración utiliza el tipo de acceso **Carpeta de la aplicación** de Dropbox, en lugar de **Dropbox completo**. No se puede acceder a los archivos que estén fuera de la carpeta especial. |
| **Google Drive** | Archivos y carpetas creados o subidos por TinyCAD, además de los archivos que abras explícitamente con TinyCAD. TinyCAD no puede explorar los demás archivos de tu Drive. Google Drive también guarda los ajustes específicos de la aplicación TinyCAD. |

En OneDrive y Dropbox, mueve o copia un dibujo existente a la carpeta especial de la aplicación mediante el propio gestor de archivos del proveedor. En Google Drive, crear una carpeta de proyecto no autoriza automáticamente todos los archivos existentes que contenga. Puedes copiar dibujos locales a un proyecto arrastrándolos al panel **Archivos** de TinyCAD. Cuando inicies sesión en Google Drive, TinyCAD te pedirá permiso para aparecer en el menú **Abrir con** de Drive. Una vez concedido, podrás abrir archivos compatibles directamente desde Drive.

El cuadro de diálogo de inicio de sesión explica los permisos antes de que los autorices. Si Dropbox solicita acceso a **Dropbox completo** en lugar de a su carpeta de la aplicación, cancela y ponte en contacto con el operador de TinyCAD; Dropbox configura por separado esos tipos de acceso.

## Proyectos y archivos normales
{: #projects-and-ordinary-files}

Elige **Archivo → Abrir proyecto…** y selecciona un proveedor en el selector de proyectos. Si necesitas iniciar sesión, usa el botón **Conectar a** del proveedor en el selector. Después de conectarte, podrás abrir un proyecto existente o crear uno nuevo.

El selector de proyectos muestra las carpetas de nivel superior del almacenamiento accesible del proveedor conectado. Los proyectos de Google Drive están directamente dentro de **Mi unidad**; los de OneDrive y Dropbox están dentro de la carpeta de la aplicación TinyCAD. Los proyectos pueden contener subcarpetas. Consulta [Proyectos](../Projects/) para obtener información sobre cómo crear, abrir y eliminar carpetas de proyectos.

![Cuadro de diálogo Abrir proyecto con Microsoft OneDrive seleccionado y la carpeta de ejemplo Stereo amplifier lista para abrir](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Archivo → Abrir** sigue estando disponible cuando hay un proyecto abierto. Un dibujo que esté dentro del proyecto se abre con los archivos del proyecto. Un archivo que esté fuera del proyecto se abre en otra ventana de TinyCAD o pestaña del navegador, dejando intactos el proyecto actual y el trabajo sin guardar. **Abrir recientes** sigue la misma regla. Este comportamiento también se aplica a las ediciones Desktop y Workspace, que utilizan sus sistemas de archivos.

Un pequeño indicador giratorio en la barra de título muestra que hay una operación en la nube en curso. No cubre ni bloquea el editor. Espera a que termine el guardado antes de cerrar la ventana.

## Desconectar
{: #disconnect}

Haz clic en el nombre de la cuenta y elige **Desconectar<provider>**. TinyCAD elimina la cookie de conexión. Tus archivos en la nube permanecen con el proveedor. El consentimiento del proveedor puede seguir vigente hasta que lo revoques por separado en los ajustes de tu cuenta de ese proveedor.

## Privacidad y cookies de conexión
{: #privacy-and-connection-cookies}

El proveedor gestiona el inicio de sesión directamente. TinyCAD nunca recibe ni almacena la contraseña de tu proveedor. Sí recibe tokens de autorización y datos básicos de la cuenta, como el nombre que se muestra y el identificador de la cuenta, para realizar las operaciones que solicites.

Estos datos se guardan en una cookie del navegador cifrada, Secure y HttpOnly, durante un máximo de 30 días desde la conexión. Una cookie independiente del flujo de inicio de sesión dura hasta 10 minutos. El backend descifra temporalmente la cookie para realizar solicitudes al proveedor; no guarda estas credenciales ni perfiles en la base de datos de cuentas de TinyCAD.

El contenido y los metadatos de los archivos en la nube pasan temporalmente por el backend de TinyCAD para realizar las operaciones que solicites. TinyCAD no conserva copias de los archivos en la nube en sus servidores, no revisa manualmente su contenido ni los utiliza para análisis, publicidad o entrenamiento de modelos sin relación con esas operaciones. El proveedor conserva los archivos conforme a sus propias políticas. El navegador puede conservar rutas recientes, preferencias del proveedor y el estado de la interfaz de proyectos hasta que borres sus datos.

Consulta la [política de privacidad de TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) para obtener información sobre la conservación de datos, el registro y los flujos de datos independientes para las cargas públicas y las herramientas de IA opcionales.
