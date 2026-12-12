---
layout: default
---
# Exportar SPICE y personalizar modelos
{: #export-spice-and-customise-models}

TinyCAD admite tanto la [simulación integrada con ngspice](../Simulation/) como la exportación de listas de conexiones SPICE para un simulador externo. Ambas dependen de las plantillas SPICE del componente y de la asignación de pines. La apariencia de un símbolo, por sí sola, no describe su comportamiento eléctrico.

Para elegir un modelo que ya esté incluido en TinyCAD, empieza por [Modelos SPICE incluidos](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**Asistente de IA · TinyCAD Desktop**

**Comprueba un modelo antes de exportar**

Pide al asistente que encuentre un modelo SPICE adecuado y compare el orden de sus terminales con los pines del símbolo. Verifica todas las asignaciones propuestas y señala cualquier supuesto antes de exportar.

**La IA puede equivocarse. No confíes en la IA para el diseño de circuitos críticos.**
{: .manual-ai-warning}

[Conectar el asistente de IA](../AI-Setup/)
[Buscar y comprobar un modelo SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modelos, plantillas y orden de pines
{: #models-templates-and-pin-order}

Una resistencia puede usar un elemento SPICE nativo. Un transistor puede necesitar un `.model`; un dispositivo más complejo puede usar un `.subckt`. La configuración SPICE de un símbolo colocado conecta sus números de pin físicos con los terminales que espera el modelo. Examina la pestaña **SPICE** en las propiedades del símbolo; los atributos de instancia pueden sobrescribir los valores predeterminados del símbolo.

Las plantillas usan:

- **`%(pin)`** para la red conectada al número de pin especificado de TinyCAD.
- **`$(attribute)`** para un atributo del componente.
- **`refnum`** como sufijo de referencia con tratamiento especial, para que se conserve el prefijo de dispositivo SPICE de la plantilla.

Por ejemplo, una plantilla de resistencia puede ser:

```text
R$(refnum) %(1) %(2) $(Value)
```

Para la referencia R3, las redes 7 y 9 y el valor `10k`, genera:

```spice
R3 7 9 10k
```

El atributo subyacente de plantilla del modelo es **`$$SPICE`**; el texto de prólogo es **`$$SPICE_PROLOG`**. Una plantilla puede reordenar los pines: no supongas que el pin 1 del esquema es el primer terminal de SPICE. Un elemento BJT espera **colector, base, emisor**. Si un símbolo numera la base como 1, el emisor como 2 y el colector como 3, la plantilla debe sustituir `%(3) %(1) %(2)` en ese orden. Un subcircuito usa el orden declarado en su línea `.subckt`, que puede diferir del de un encapsulado de dispositivo.

Lee conjuntamente el símbolo y el modelo reales. Los pines de alimentación, los pines ocultos, las variantes de transistores y los modelos de amplificadores operacionales son fuentes frecuentes de discrepancias. Un modelo conductual genérico de estilo 741 no es un macromodelo 741 completo cualificado por el fabricante.

## Usar un modelo en la simulación integrada
{: #use-a-model-in-integrated-simulation}

1. Empieza con un [modelo incluido](../Bundled-SPICE-Models/) o añade una plantilla Custom adecuada a tu símbolo. Confirma que la asignación de pines coincide con el orden de terminales del modelo.
2. TinyCAD resuelve automáticamente los modelos incluidos vinculados. Si un modelo Custom necesita texto externo, usa **Setup → SPICE models** para adjuntarlo con un nombre de archivo lógico como `part.lib`, `part.cir` o `part.mod`.
3. Resuelve las dependencias `.include` y `.lib` mediante esos archivos adjuntos. Guarda el dibujo para conservar con él las definiciones necesarias.
4. Conecta la tierra **0**, configura el análisis en **Setup**, y luego ejecútalo y examina los diagnósticos.

El motor gestionado no obtiene modelos de sitios web ni lee una ruta absoluta arbitraria de tu ordenador. Proporciona explícitamente las dependencias. Tampoco ejecuta comandos arbitrarios del shell, scripts `.control`, archivos de inicio, módulos nativos proporcionados externamente ni dependencias de dispositivos respaldadas por archivos. Puede ser necesario adaptar un modelo de fabricante que use sintaxis específica de un simulador; «compatible con SPICE» no garantiza dialectos idénticos.

La hoja Simulation integrada de TinyCAD controla los comandos de análisis y el `.end` final. **No se necesita un símbolo RUN heredado.** Al adaptar un dibujo orientado a la exportación, traslada la configuración antigua del análisis a Setup y elimina el símbolo RUN heredado. Elimina las instrucciones de análisis y `.end` de los atributos de cualquier componente que quede; esos comandos se rechazan en la ruta integrada de plantillas de componentes.

Comprueba la licencia de un modelo de fabricante antes de redistribuirlo. Examina el orden de pines documentado, las unidades, los supuestos del modelo y el simulador compatible. Conserva la documentación del fabricante junto con tus notas de modelado.

## Examinar y exportar una lista de conexiones SPICE
{: #inspect-and-export-a-spice-netlist}

Una lista de conexiones es una descripción textual de los dispositivos y los nodos que los conectan. La tierra se denomina `0`. El contenido típico incluye definiciones de modelos y configuración, líneas de componentes, directivas de análisis y un `.end` final. Algunas comprobaciones útiles:

- ¿Hace referencia cada componente al modelo y al valor previstos?
- ¿Comparten los pines conectados los nombres de red esperados?
- ¿Están presentes las redes de alimentación/retorno, incluida 0?
- ¿Es correcto el orden de terminales del semiconductor o subcircuito?
- ¿Están disponibles para el motor seleccionado todas las definiciones de modelos y el texto incluido?

Para la configuración integrada, abre **Simulation sheet → Diagnostics → Generate circuit text**, examina el circuito expandido y luego selecciona **Export circuit** para guardar `simulation.cir`. Esto incluye el análisis gestionado y puede hacer referencia a archivos de modelo independientes mediante `.include`. Un simulador externo necesita copias de esos archivos en las ubicaciones indicadas.

Para la exportación heredada basada en plantillas, usa el comando independiente **Generate Spice NetList** en el menú File del navegador o en el menú Tools de Desktop. Es distinto del cuadro de diálogo orientado a PCB [Generate Netlist](../Generate-Netlist/). Este comando incorpora las definiciones incluidas a las que se hace referencia. Proporciona las dependencias externas que usen las plantillas Custom y comprueba que las directivas de análisis y ejecución sean adecuadas para el motor externo. También se puede examinar directamente un archivo `.cir` de tutorial complementario. **Abre un dibujo `.dzn` en TinyCAD; una lista de conexiones `.cir` no es un archivo de dibujo de TinyCAD.**

### Plantillas de exportación heredadas
{: #legacy-export-templates}

El sistema de plantillas orientado a la exportación admite un cuerpo de modelo por instancia, además de prólogos y epílogos por símbolo. Los prólogos/epílogos idénticos se deduplican. Las prioridades van de 0 a 9: los prólogos se ejecutan de menor a mayor prioridad; los epílogos se ordenan dejando la prioridad 0 para el final.

Los dibujos antiguos pueden usar un símbolo **RUN** sin pines cuyo prólogo/epílogo proporciona las directivas de análisis y finalización de un circuito exportado. Esta es una convención de exportación, no una instrucción para añadir RUN a una hoja Simulation integrada. Revisa esas instrucciones antes de ejecutar el archivo exportado en un simulador independiente.

### Plantillas condicionales
{: #conditional-templates}

Para las plantillas Custom/orientadas a la exportación, se admiten las formas condicionales siguientes:

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Se pueden anidar condicionales. Examina el circuito expandido en lugar de juzgar una plantilla compleja únicamente por su texto de origen.

## Notación numérica y portabilidad
{: #numerical-notation-and-portability}

En el texto SPICE, **`M` significa mili**, igual que `m`; usa **`Meg`** para mega. `1k`, `100n` y `10u` son valores habituales. Usa parámetros y referencias de modelo explícitos en lugar de depender de valores predeterminados no especificados de un simulador.

La documentación de la línea de comandos de ngspice externo abarca un entorno más amplio que el motor integrado de TinyCAD. Para consultar la sintaxis completa de elementos, modelos, análisis y notas de compatibilidad, visita la [documentación oficial de ngspice](https://ngspice.sourceforge.io/docs.html) y el [manual del usuario](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Continúa con [cómo implementa TinyCAD SPICE](../SPICE-Tutorial-11/) para ver una explicación práctica de motores, símbolos y listas de conexiones.

Para la simulación integrada, [prepara un dibujo](../Prepare-simulation/). Para enviar una simulación a otro usuario de TinyCAD, [guarda el archivo .dzn](../Simulation/#save-and-share-results).
