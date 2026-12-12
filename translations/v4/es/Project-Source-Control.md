---
layout: default
---
# Seguimiento de cambios con Git
{: #track-changes-with-git}

Selecciona **Git** en la barra de herramientas izquierda en [Modo Proyecto](../Projects/) para abrir **Control de código fuente**. El panel usa Git para realizar un seguimiento de los cambios en los archivos reales de la carpeta del proyecto. Instala Git y añádelo a la ruta del sistema para usar estos controles.

**Disponibilidad.** El panel **Git** está disponible en **Modo Proyecto de TinyCAD v4 Desktop** en Windows, macOS y Linux. TinyCAD Web y TinyCAD v3 no tienen un panel integrado de Control de código fuente. Git también puede gestionar archivos de dibujo locales guardados mediante un cliente Git externo. Consulta [Diferencias entre funciones](../Feature-Differences/).

![Panel de Control de código fuente junto a un esquema de amplificador, con la rama actual, los cambios guardados y los controles de confirmación](/v4/Images/projects/source-control.png)

*El panel muestra los archivos guardados en Cambios, los archivos preparados en Cambios preparados y la rama actual encima de ambos.*

## Empezar con un repositorio existente o crear uno
{: #start-with-an-existing-repository-or-create-one}

- Abre una carpeta de proyecto que ya esté en un repositorio Git para ver su rama actual y sus cambios.
- Selecciona **Inicializar repositorio** para empezar a realizar un seguimiento de los cambios en la carpeta del proyecto abierta.
- Para trabajar desde un repositorio remoto existente, usa **Acciones del repositorio → Clonar repositorio…**. Introduce el origen y el nombre de la nueva carpeta; después, selecciona dónde crearla. TinyCAD abre la carpeta clonada en Modo Proyecto.

## Revisar y confirmar cambios
{: #review-and-commit-changes}

1. Guarda los archivos que quieras que Git detecte. Usa **Guardar todo** o **Guardar archivos abiertos del proyecto** si hay cambios en varias pestañas.
2. En **Cambios**, usa **Preparar** junto a un archivo para incluirlo en la siguiente confirmación. Usa **Quitar de preparados** en **Cambios preparados** para excluirlo de la confirmación sin perder los cambios guardados.
3. Introduce un **Mensaje de confirmación**, selecciona **Revisar confirmación** y, a continuación, comprueba los archivos preparados y selecciona **Confirmar**.

La preparación y la confirmación usan las versiones guardadas de los archivos. Si una pestaña tiene cambios adicionales, TinyCAD puede avisar de que aún no se han guardado. Una confirmación registra la instantánea preparada en el repositorio local. Usa **Enviar (Push)** cuando quieras enviar tus confirmaciones al repositorio remoto.

### Recorrido en vídeo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Prepara un cambio guardado en README, revisa la lista de archivos preparados y crea una confirmación local." %}

## Ramas, historial y repositorios remotos
{: #branches-history-and-remotes}

Selecciona **Rama actual** para abrir **Ramas**. El **Gráfico de ramas** muestra cómo se conectan los historiales de las ramas. En **Ramas locales**, selecciona una rama y elige **Cambiar a la seleccionada** o **Fusionar la seleccionada con la actual**. En **Crear una rama**, introduce un nombre para partir de la rama actual. Guarda o cierra los archivos sin guardar antes de realizar operaciones que puedan reemplazar archivos en el disco, como cambiar de rama o descargar cambios. Si Git informa de un conflicto, resuélvelo antes de confirmar.

Usa **Acciones del repositorio → Historial de confirmaciones** para revisar confirmaciones anteriores. El mismo menú ofrece **Reservas…**, **Árboles de trabajo…** y **Publicar rama…** cuando corresponda al repositorio.

Abre **Sincronizar repositorio**, junto a la rama actual, para acceder a estas acciones.

| Acción | Qué hace |
| --- | --- |
| **Obtener (Fetch)** | Actualiza la vista de las ramas remotas sin modificar los archivos de trabajo. |
| **Descargar e integrar (Pull)** | Incorpora los cambios de la rama de seguimiento a la rama local. |
| **Enviar (Push)** | Envía las confirmaciones locales a la rama remota de seguimiento. |
| **Sincronizar cambios** | Descarga e integra los cambios y, después, envía la rama actual. |

Configura un repositorio remoto o publica la rama antes de usar acciones que requieran una rama de seguimiento. La descarga e integración actualiza la rama local solo si puede avanzar rápidamente. Si ambas ramas tienen confirmaciones nuevas, reconcilia los cambios en Git antes de volver a intentarlo. Los recuentos de cambios entrantes y salientes abren las listas correspondientes de confirmaciones.
