---
layout: default
---
# Organización de diseños grandes
{: #organising-larger-designs}

Si un esquema se está llenando, decide si necesitas más espacio de dibujo, un lugar donde guardar archivos relacionados o un circuito que puedas reutilizar.

| Qué necesitas | Cómo organizarlo |
| --- | --- |
| Un único diagrama que puedas enviar como un solo archivo | [Guardar un dibujo independiente](../Save-and-share/). |
| Más espacio para el mismo circuito | [Añadir hojas](../Multiple-Sheet-Drawings/). Las etiquetas de red idénticas se conectan entre esas hojas. |
| Dibujos, hojas de datos y bibliotecas juntos | [Abrir una carpeta de proyecto](../Projects/). Las pestañas de archivo permiten cambiar entre documentos y las pestañas de hoja, entre hojas de un dibujo. |
| Un bloque de circuito usado en varios lugares | [Colocar un dibujo hijo dentro de uno padre](../Hierarchical-Designs/). Cada instancia tiene sus propias conexiones mediante puertos con nombre. |
| Un diseño portátil para otro usuario | [Recopilar y comprobar los archivos del proyecto](../Share-projects/). |
| Un historial de cambios | [Usar Git en TinyCAD Desktop](../Project-Source-Control/). |

Un proyecto puede contener dibujos independientes. Guardar dos archivos en la misma carpeta no los conecta eléctricamente.

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Generar un subbloque reutilizable**

Pide al asistente que dibuje el circuito en un esquema hijo y etiquete sus conexiones. Haz coincidir esas etiquetas con los pines que añadas al símbolo jerárquico.

[Conectar el asistente de IA](../AI-Setup/)
[Crear y reutilizar un subbloque](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Pruébalo con el amplificador estéreo
{: #try-it-with-the-stereo-amplifier}

[Abrir el proyecto del amplificador estéreo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) y expandir **Jerarquía**. Abre U1 y luego U2. Ambos utilizan el mismo dibujo de amplificador mono. Compara sus conexiones en el dibujo padre antes de modificar el hijo compartido.

Usa Desktop, Workspace o un proveedor en la nube conectado para los proyectos. En TinyCAD Web con solo archivos locales, también puedes usar varias hojas.
