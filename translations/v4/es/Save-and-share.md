---
layout: default
---
# Abrir, guardar y compartir dibujos
{: #open-save-and-share-drawings}

Usa **Dibujo nuevo (New drawing)** para una hoja en blanco o **Archivo → Abrir (File → Open)** para abrir un archivo existente. Para probar cambios sin modificar el original, elige **Guardar como (Save As)** y asigna otro nombre a la copia antes de editarla.

## ¿Dónde se guardará el archivo?
{: #where-will-the-file-go}

| Edición | Guardar un dibujo | Volver a abrirlo |
| --- | --- | --- |
| TinyCAD Desktop | Elige **Archivo → Guardar como (File → Save As)**, selecciona una carpeta e introduce un nombre de archivo. Usa **Guardar (Save)** para las ediciones posteriores. | Elige **Archivo → Abrir (File → Open)** o selecciona el dibujo en los archivos recientes. |
| TinyCAD Web con archivos locales | Usa **Guardar (Save)** o **Guardar como (Save As)**. Si no se puede acceder directamente a los archivos, el navegador descargará una copia. | Elige **Abrir archivo… → Archivo local (Open file… → Local file)** y selecciona la copia más reciente. Busca copias numeradas en la carpeta Descargas. |
| TinyCAD Web con almacenamiento en la nube | [Conecta un proveedor](../Cloud-storage/) y elige el destino al guardar. | Abre el archivo desde la misma cuenta. Si no aparece, comprueba las carpetas accesibles del proveedor. |
| Espacio de trabajo | Guarda en el sistema de archivos del servidor disponible en tu espacio de trabajo. | Vuelve a abrir el archivo o el [proyecto](../Projects/) en ese espacio de trabajo. |

Dentro de un proyecto, **Guardar (Save)** se aplica al archivo activo. **Guardar todo (Save All)** conserva las ediciones de todos los archivos abiertos. Comprueba los puntos de las pestañas de archivo antes de cambiar de proyecto.

<details markdown="1">
<summary>Comparar una descarga del navegador con un guardado en el espacio de trabajo</summary>

**Descarga local del navegador**

Cuando el navegador descargue una copia, abre la lista de descargas del navegador. Usa el botón de carpeta junto al archivo más reciente para localizarlo. Este ejemplo procede de una sesión local de TinyCAD Web.

![La lista de descargas del navegador muestra LED.dzn y un botón para abrir su carpeta](/v4/Images/tasks/download-list.png)

**Espacio de trabajo**

Elige **Guardar como (Save As)**, selecciona el destino en **Espacio de trabajo (Workspace)**, introduce un nombre de archivo y elige **Guardar (Save)**. Vuelve a abrir el archivo desde ese espacio de trabajo.

![El cuadro de diálogo Guardar archivo del espacio de trabajo muestra Indicator.dsn en el campo del nombre de archivo](/v4/Images/tasks/workspace-save.png)

</details>

## Enviar una copia
{: #send-a-copy}

1. Guarda el dibujo. Vuelve a abrir el archivo guardado y comprueba un cambio reciente.
2. Envía el archivo **.dsn** o **.dzn** para editarlo. Conserva la extensión que TinyCAD haya elegido. Para obtener un archivo de simulación más pequeño, consulta [guardar sin resultados](../Simulation/#save-and-share-results).
3. Para dibujos vinculados, [comparte el proyecto completo](../Share-projects/). Si el destinatario solo necesita verlo, [exporta un PDF o SVG](../Printing/).

Guarda una copia de seguridad aparte antes de reemplazar un diseño existente. [Formatos de archivo](../File-formats/) explica qué archivos puede volver a abrir TinyCAD.
