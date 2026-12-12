---
layout: default
---
# Creación y gestión de símbolos
{: #creating-and-managing-symbols}

Para cambiar el valor de una sola resistencia, [edite el componente colocado](../Component-properties/). Para reutilizar gráficos, pines o atributos predeterminados diferentes en dibujos posteriores, edite una biblioteca.

## ¿Dónde puedo conseguir un símbolo?
{: #where-can-i-get-a-symbol}

- [Elija una biblioteca](../Using-Symbol-Libraries/) o [explore las colecciones incluidas](../Bundled-Libraries/). Si encuentra el componente, [colóquelo en su dibujo](../Symbols/).
- ¿Ya tiene un archivo? [Abra una biblioteca de TinyCAD](../Custom-symbol-libraries/) o [importe un símbolo de KiCad](../Importing-Symbols-from-KiCAD/). Elija una biblioteca como destino de importación para poder reutilizarlo.
- ¿Está trabajando a partir de una hoja de datos? [Cree un símbolo](../Editing-a-Symbol/), [defina sus pines](../Symbol-pins/) y, si varias puertas comparten un encapsulado, [defina las partes](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Generar un símbolo de componente**

Adjunte la hoja de datos e indique el número de modelo exacto del encapsulado. Pida al asistente que dibuje el símbolo y etiquete sus pines; después, compruebe la disposición de los pines antes de conectarlo.

[Conectar el asistente de IA](../AI-Setup/)
[Crear un símbolo a partir de una hoja de datos](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Mantenga su biblioteca disponible
{: #keep-your-library-available}

[Cree una biblioteca personalizada](../Custom-symbol-libraries/) y guarde su trabajo. Coloque una copia de prueba en un dibujo y compare sus números de pin con el diagrama del encapsulado del fabricante. Para la simulación, [compruebe la correspondencia del modelo](../Bundled-SPICE-Models/).

En Desktop, [organice la lista de bibliotecas en carpetas](../Library-Folders/). Para distribuir la biblioteca propiamente dicha junto con un diseño, [añada su archivo al proyecto](../Projects/#project-libraries) y [comparta la carpeta](../Share-projects/).
