---
layout: default
---
# Control de versiones del proyecto
{: #project-source-control}

Seleccione **Git** en la barra de herramientas izquierda en [modo Proyecto](../Projects/) para abrir **Control de código fuente**. El panel usa Git para realizar un seguimiento de los cambios en los archivos reales de la carpeta del proyecto. Instale Git y agréguelo a la ruta del sistema para usar estos controles.

**Disponibilidad.** El panel **Git** está disponible en **modo Proyecto de TinyCAD v4 Desktop** en Windows, macOS y Linux. TinyCAD Web y TinyCAD v3 no tienen un panel integrado de Control de código fuente. Git también puede administrar archivos de dibujo locales guardados mediante un cliente Git externo. Consulte [Diferencias entre características](../Feature-Differences/).

![Panel de Control de código fuente junto a un esquema de amplificador, con la rama actual, los cambios guardados y los controles de confirmación](/v4/Images/projects/source-control.png)

*El panel muestra los archivos guardados en Cambios, los archivos preparados en Cambios preparados y la rama actual encima de ambos.*


## Comience con un repositorio existente o cree uno
{: #start-with-an-existing-repository-or-create-one}

- Abra una carpeta de proyecto que ya esté en un repositorio Git para ver la rama actual y los cambios.
- Elija **Inicializar repositorio (Initialize Repository)** para empezar a realizar un seguimiento de los cambios en la carpeta del proyecto abierta.
- Para trabajar desde un repositorio remoto existente, use **Acciones del repositorio → Clonar repositorio… (Repository actions → Clone Repository…)**. Introduzca el origen y el nombre de la nueva carpeta; luego elija dónde crearla. TinyCAD abrirá la carpeta clonada en modo Proyecto.

## Revisar y confirmar cambios
{: #review-and-commit-changes}

1. Guarde los archivos que quiera que Git detecte. Use **Guardar todo (Save All)** o **Guardar archivos de proyecto abiertos (Save open project files)** si hay cambios en varias pestañas.
2. En **Cambios**, use **Preparar (Stage)** junto a un archivo para incluirlo en la siguiente confirmación. Use **Quitar de preparación (Unstage)** en **Cambios preparados** para excluirlo de la confirmación y conservar los cambios guardados.
3. Introduzca un **Mensaje de confirmación**, elija **Revisar confirmación (Review Commit)**, revise los archivos preparados y elija **Confirmar (Commit)**.

La preparación y la confirmación utilizan las versiones guardadas de los archivos. Si una pestaña tiene más cambios, TinyCAD puede advertirle que aún no se han guardado. Una confirmación registra la instantánea preparada en el repositorio local. Use **Enviar (Push)** cuando quiera enviar sus confirmaciones al repositorio remoto.

### Recorrido en vídeo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Prepare un cambio guardado en README, revise la lista de archivos preparados y cree una confirmación local." %}


## Ramas, historial y repositorios remotos
{: #branches-history-and-remotes}

Seleccione **Rama actual** para abrir **Ramas**. El **Gráfico de ramas** muestra cómo se conectan los historiales de las ramas. En **Ramas locales**, seleccione una rama y elija **Cambiar a la seleccionada (Switch to selected)** o **Combinar la seleccionada con la actual (Merge selected into current)**. En **Crear una rama**, introduzca un nombre para partir de la rama actual. Guarde o cierre los archivos sin guardar antes de realizar operaciones que puedan reemplazar archivos en el disco, como cambiar de rama o extraer cambios. Si Git informa de un conflicto, resuélvalo antes de confirmar.

Use **Acciones del repositorio → Historial de confirmaciones (Repository actions → Commit History)** para revisar confirmaciones anteriores. El mismo menú incluye **Alijos… (Stashes…)**, **Árboles de trabajo… (Worktrees…)** y **Publicar rama… (Publish Branch…)** cuando corresponda al repositorio.

Abra **Sincronizar repositorio** junto a la rama actual para acceder a estas acciones.

| Acción | Qué hace |
| --- | --- |
| **Obtener (Fetch)** | Actualiza la vista de las ramas remotas sin cambiar los archivos de trabajo. |
| **Extraer (Pull)** | Incorpora los cambios de la rama de seguimiento a la rama local. |
| **Enviar (Push)** | Envía las confirmaciones locales a la rama remota de seguimiento. |
| **Sincronizar cambios (Sync Changes)** | Extrae y luego envía los cambios de la rama actual. |

Configure un repositorio remoto o publique la rama antes de usar acciones que requieran una rama de seguimiento. Extraer actualiza la rama local solo cuando es posible avanzar rápidamente. Si ambas ramas tienen confirmaciones nuevas, concílielas en Git antes de volver a intentarlo. Los recuentos de cambios entrantes y salientes abren las listas de confirmaciones correspondientes.
