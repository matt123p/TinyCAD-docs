---
layout: default
---
# Mover y compartir proyectos
{: #move-and-share-projects}

Un dibujo principal puede depender de dibujos secundarios en otras carpetas. Mantén intactas las rutas relativas para que el mismo proyecto se abra en otro ordenador.

## Incorporar un dibujo existente a un proyecto
{: #bring-an-existing-drawing-into-a-project}

1. [Abre una carpeta de proyecto](../Projects/#open-switch-or-close-a-project). En **Archivos (Files)**, crea las subcarpetas que necesites.
2. Arrastra archivos locales desde el administrador de archivos hasta la carpeta de destino en **Archivos (Files)**. Para copiar el contenido de una carpeta, créala en TinyCAD y arrastra sus archivos. Conserva los originales hasta comprobar la copia.
3. Abre la copia desde **Archivos (Files)**. Un archivo abierto fuera del proyecto puede aparecer en una ventana o pestaña independiente.
4. Copia los archivos **.tclib** compartidos en el proyecto. Haz clic con el botón derecho en cada uno en **Archivos (Files)** y elige **Añadir a bibliotecas personalizadas (Add to Custom Libraries)**. [Bibliotecas del proyecto](../Projects/#project-libraries) explica cómo TinyCAD registra estas rutas.

## Preparar la entrega
{: #prepare-the-handover}

- Usa **Guardar todo (Save All)**. Incluye el dibujo principal, todos los dibujos secundarios vinculados, el archivo **.tcproject** del proyecto si existe, y las bibliotecas y los archivos auxiliares que necesite el destinatario. Al copiar, comprueba si hay archivos ocultos.
- Identifica el dibujo principal en un README breve. Enumera las dependencias externas e indica qué resultados o exportaciones están actualizados.
- Revisa la carpeta por si contiene notas privadas o material no relacionado. Para crear una instantánea, copia los archivos del proyecto con sus subcarpetas en una carpeta independiente y archívala. No incluyas el historial de Git salvo que quieras compartirlo. Para el trabajo continuo, consulta [control de versiones](../Project-Source-Control/).
- En el almacenamiento en la nube, respeta [los límites de acceso del proveedor](../Cloud-storage/#which-files-can-tinycad-access). Si descargas los archivos individualmente, recrea la estructura de carpetas antes de volver a abrir el proyecto.

## Comprobar la copia
{: #test-the-copy}

Abre la carpeta copiada como proyecto y, a continuación, abre el dibujo principal. Despliega **Jerarquía (Hierarchy)** y abre cada dibujo secundario. Si un símbolo muestra **?**, [repara el vínculo](../Hierarchical-Designs/#update-symbols-and-repair-links). Comprueba que aparezcan las bibliotecas personalizadas y compara la [BOM del dibujo principal](../Bill-Of-Materials/#project-mode) con la original antes de distribuir la copia.

![Proyecto estéreo copiado con Audio.tclib, el dibujo principal estéreo, Mono amplifier.dsn y Power supply.dsn en Archivos](/v4/Images/tasks/stereo-files.png)

En esta copia, el dibujo principal y los dos archivos secundarios están junto a la biblioteca compartida. **Jerarquía (Hierarchy)** muestra dos usos del mismo archivo del amplificador mono, U1 y U2. U3 está vinculado a la fuente de alimentación.

![El amplificador estéreo reabierto tiene dos instancias del amplificador mono y un dibujo secundario de fuente de alimentación](/v4/Images/tasks/stereo-tree.png)
