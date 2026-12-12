---
layout: default
---
# Graficar, medir y comparar resultados
{: #plot-measure-and-compare-results}

Después de una [ejecución de simulación](../Simulation/), use gráficos para explorar la forma de onda y mediciones con nombre para registrar magnitudes reproducibles. Circuit Explorer añade ajuste temporal, ejecuciones repetidas, requisitos e informes de estudio.

Abra **Hoja de simulación → Configuración** y desplácese hasta **Circuit Explorer**. Use **Añadir herramientas** para añadir Mediciones, Ajustar / barrer, Requisitos, Superposición de CC o Laboratorio de análisis cuando sea necesario. Las herramientas configuradas aparecen en la lista de la izquierda. **Ocultar herramienta** oculta sus controles y conserva la configuración guardada. Los gráficos permanecen en el panel independiente de la derecha.

## Mostrar y organizar gráficos
{: #show-and-arrange-charts}

Tanto en el navegador como en Desktop, elija **Simulación → Mostrar gráficos** en la barra de herramientas. Desktop también ofrece **Ver → Mostrar gráficos**. Arrastre el borde izquierdo del panel derecho **Gráficos de simulación** para cambiar su tamaño. Seleccione una configuración y una adquisición; use **Ejecutar** o **Detener** sin salir del esquema.

Los gráficos de las sondas se añaden automáticamente. Si no hay sondas, la configuración recibe un gráfico de salida. Use **Añadir gráfico** para otra sonda o una vista personalizada y, después, **Elegir señales**. Los títulos de los gráficos se pueden editar. Un análisis con varios gráficos, como el análisis de ruido, tiene un selector de gráficos de resultados.

Haga clic en las entradas de la leyenda para ocultar trazas. La tensión, la corriente y otras unidades usan ejes con etiquetas; no lea una corriente en la escala de tensión. Los datos complejos de CA pueden mostrar las partes real e imaginaria, la magnitud, los dB o la fase. La magnitud de salida en dB no es automáticamente una ganancia de transferencia, a menos que la entrada esté normalizada de forma adecuada.

Use la rueda o el gesto de pellizco para ampliar, arrastre para desplazar, **Mayús-arrastrar** para seleccionar una región y **Ajustar** para restaurar la vista. Los cursores numéricos permiten inspeccionar posiciones de muestras. Los resultados grandes usan datos de visualización reducidos para ofrecer una vista general ágil; al ampliar, la vista se refina. Las líneas base fijadas compatibles aparecen como superposiciones discontinuas.

### Separar y exportar
{: #pop-out-and-export}

**Separar gráfico** abre una ventana independiente en ambos productos. Se pueden separar varios gráficos. Al cerrar una ventana separada, el gráfico vuelve al panel; × en un gráfico acoplado lo elimina. Los gráficos separados comparten los datos del resultado actual y no inician simulaciones independientes.

**Descargar CSV** exporta todas las muestras retenidas para las señales seleccionadas y su escala, incluidos los valores imaginarios. No depende del zoom de visualización ni del muestreo. Los gráficos principales también permiten descargar un **PNG**. Incluya en el informe la configuración, la adquisición y las unidades seleccionadas para que otros lectores sepan qué experimento describen los datos.

## Probar la investigación RC preparada
{: #try-the-prepared-rc-investigation}

Descargue [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn), ábralo mediante **Archivo → Abrir** y ejecútelo. Este archivo complementario es distinto del ejemplo de tutorial incluido, llamado **rc-ac**. Incluye definiciones preparadas de mediciones, requisitos y ajustes.

Con R1 = 1 kΩ y C = 1 µF, la frecuencia de corte nominal es de unos 159,15 Hz. **Mediciones** incluye la frecuencia de corte, la ganancia a 100 Hz y la fase en la frecuencia de corte ideal; **Requisitos** comprueba que la frecuencia de corte esté entre 150 y 170 Hz.

![Controles de ajuste de Circuit Explorer en el dibujo RC complementario](../Images/simulation/explorer-tuning.png)

## Ajustar sin modificar el circuito guardado
{: #tune-without-changing-the-saved-circuit}

En **Ajustar / barrer**, seleccione un componente y una propiedad numérica y, después, **Añadir control de ajuste**. Al seleccionar un componente del esquema, este queda preseleccionado en el selector. También puede vincular ajustes compatibles de fuentes e instrumentos y parámetros con nombre de la configuración. El texto arbitrario, las expresiones y el contenido de los archivos de modelo no se pueden controlar con deslizadores.

Los controles admiten unidades, límites, escalas lineales o logarítmicas y ajuste a valores preferidos E12/E24/E96. Tras un cambio, la ejecución se programa después de unos 500 ms. Los valores temporales son independientes de los valores guardados del componente.

- **Deshacer ajuste** vuelve a la anulación temporal anterior.
- **Restablecer** restaura los valores originales y la adquisición.
- **Aplicar** escribe las anulaciones en el dibujo como una única edición que se puede deshacer.

Una propiedad numérica solo afecta al circuito si la plantilla SPICE del componente realmente la utiliza. No suponga que cambiar un atributo no utilizado modifica el modelo.

### Barridos de una variable
{: #one-variable-sweeps}

Despliegue **Barrido de una variable** y elija un control. Use entre 2 y 100 puntos lineales o logarítmicos, o entre 1 y 100 valores explícitos separados por espacios o punto y coma. **Ejecutar barrido** ejecuta el análisis seleccionado para cada valor. **Cancelar** detiene la programación de más casos y conserva los resultados completados.

El archivo RC complementario prepara 1 kΩ, 2,2 kΩ, 4,7 kΩ, 6,8 kΩ y 10 kΩ. Sus frecuencias de corte ideales son aproximadamente 159,15, 72,34, 33,86, 23,41 y 15,92 Hz. Compare las superposiciones o una métrica con nombre con el valor del parámetro. Esto es distinto del [análisis de barrido de CC](../Simulation-Analyses/#dc-sweep), que varía una fuente independiente dentro de un análisis de CC.

Las definiciones del barrido, los valores, las unidades, el estado de ejecución y las métricas capturadas se guardan en `.dzn`. **Barrido guardado** permite volver a consultar un grupo. Al eliminar los resultados sin procesar se eliminan las superposiciones de formas de onda, pero pueden conservarse las tablas escalares capturadas y los metadatos del informe. Se conservan hasta 100 grupos de barrido, sujetos a los límites habituales de adquisición y datos.

## Definir mediciones con nombre
{: #define-named-measurements}

En **Mediciones**, añada un nombre, seleccione una señal o un componente y despliegue su configuración. Defina una ventana de tiempo o frecuencia significativa y los niveles o referencias necesarios. Los vínculos a componentes y sondas usan la identidad de la hoja junto con la referencia, para que puedan mantenerse al volver a abrir el archivo.

![Mediciones preparadas de frecuencia de corte, ganancia y fase](../Images/simulation/explorer-measurements.png)

| Medición | Interpretación |
| --- | --- |
| Valor, mínimo, máximo, pico a pico | Valor de una señal en una posición, o extremos dentro de la ventana elegida |
| Media, RMS, RMS de rizado | Magnitudes transitorias ponderadas en el tiempo; el RMS de rizado elimina la media |
| Integral | Área respecto al tiempo; integrar vatios da julios |
| Tiempo de subida/bajada | Primera transición completa del 10–90 % entre los niveles bajo/alto declarados |
| Período, frecuencia, ciclo de trabajo, anchura de pulso | Primer ciclo/pulso completo usando un umbral explícito o el nivel medio de la ventana |
| Retardo | Primer cruce ascendente de la salida menos el primer cruce de referencia, con el mismo umbral |
| Sobreimpulso/undershoot | Desviación respecto a los niveles inicial/final declarados y a la magnitud del escalón |
| Tiempo de establecimiento | Última entrada en la banda de tolerancia del valor final, medida desde el inicio de la ventana |
| Constante de tiempo | Primer cruce de inicial + (final − inicial) × (1 − 1/e), medido desde el inicio de la ventana |
| Ganancia/fase de CA | Relación compleja entre salida y entrada en la frecuencia elegida |
| Frecuencia de corte/ancho de banda | Cruces de media potencia, −3,0103 dB respecto a la referencia de ganancia elegida |
| Resonancia | Máximo interior de magnitud; un máximo en el límite no constituye una resonancia resuelta |
| Otras métricas de respuesta | Rizado de banda pasante, atenuación de banda eliminada, magnitud de impedancia del puerto y retardo de grupo |

La integración transitoria respeta los pasos de tiempo desiguales y los extremos de ventana interpolados. El RMS incluye CC; el RMS de rizado la elimina. El retardo puede ser negativo si el cruce de salida precede al de referencia. Las métricas temporales necesitan que una parte suficiente de la transición o el ciclo pertinente esté dentro de la ventana.

Declare los niveles inicial y final para las métricas de escalón. Un nivel final incorrecto hace que el tiempo de establecimiento y el sobreimpulso sean engañosos. Una muestra final no establecida, un cruce inexistente, un vínculo ambiguo, una unidad incompatible o una ventana no válida producen **no disponible**, no un cero inventado.

Para la frecuencia de corte, use una ganancia de referencia lineal explícita o **pico**. Una referencia unitaria es adecuada para el filtro RC sencillo, pero un amplificador con una ganancia de 20 necesita otra referencia. El ancho de banda requiere dos cruces válidos; la interpolación de frecuencia es logarítmica. Un pico arbitrario en el borde del barrido no confirma una resonancia.

## Requisitos y superposiciones de CC
{: #requirements-and-dc-overlays}

Use **Requisitos** para comprobar una medición con nombre frente a **como mínimo**, **como máximo** o un intervalo **entre** inclusivo. Las unidades deben coincidir. Los resultados son **correcto**, **fallido** o **no disponible**; una métrica no disponible no equivale a un requisito cumplido.

![El requisito de frecuencia de corte RC con un intervalo aceptable explícito](../Images/simulation/explorer-requirements.png)

Seleccione una medición disponible para inspeccionar sus datos justificativos y el resaltado aplicable en el esquema. Mantenga las definiciones de medición, las ventanas y los umbrales junto con los resultados exportados. El resaltado bidireccional general de sondas no está completo para todos los tipos de señales o modelos.

La superposición de CC en el esquema necesita una adquisición del punto de operación reciente y completada. La tensión es relativa a 0; la dirección de la corriente sigue el orden de terminales configurado. La potencia consumida es positiva, por lo que una fuente que suministra energía puede tener potencia negativa. La corriente ideal de una resistencia puede derivarse de V/R; las corrientes de dispositivos no compatibles se omiten en lugar de inventarse.

## Laboratorio de análisis
{: #analysis-lab}

![Flujos de trabajo del laboratorio de análisis en Circuit Explorer](../Images/simulation/analysis-lab.png)

### Respuesta en frecuencia y de amplificadores
{: #frequency-and-amplifier-response}

Elija entrada/salida, intervalo de frecuencias y frecuencia de lectura. Ejecute CA para inspeccionar la ganancia, la fase, la frecuencia de corte, el ancho de banda, la resonancia, el factor Q de paso de banda y el retardo de grupo. El factor Q de paso de banda significa `f₀ / half-power bandwidth`. Los cálculos de función de transferencia usan un estímulo con nombre explícito. La impedancia del puerto requiere una configuración deliberada de prueba de tensión/corriente; una relación arbitraria entre nodos no es una medición de ganancia de lazo.

### Tolerancias y esquinas
{: #tolerance-and-corners}

Un estudio de Monte Carlo repite ejecuciones con distribuciones de componentes configuradas: uniforme acotada ± tolerancia o distribución normal no acotada especificada mediante la desviación estándar. Defina una semilla aleatoria sin signo y entre 2 y 100 casos. Reutilizar la semilla y la configuración hace que el muestreo sea reproducible. Los grupos completamente correlacionados de forma positiva comparten una muestra estandarizada y deben usar un solo tipo de distribución.

Los valores muestreados no positivos de resistencia, capacitancia, inductancia o frecuencia físicas son casos fallidos. Inspeccione los fallos en lugar de excluirlos silenciosamente. La media, la desviación estándar muestral y los histogramas describen los resultados muestreados, no todas las piezas que podrían fabricarse.

La búsqueda de esquinas enumera hasta seis variables independientes, o 64 esquinas. Ignora los grupos de correlación de Monte Carlo. El peor resultado observado que se comunica no demuestra que sea el peor caso global entre las esquinas. El rendimiento es ilustrativo según las hipótesis de modelo/distribución introducidas; un estudio sin requisitos evaluables no tiene una estimación de rendimiento.

### Casos de prueba
{: #test-cases}

Capture un análisis, parámetros, definiciones y vínculos de trazas/mediciones/requisitos como un caso. Asigne a los casos distintas temperaturas o anulaciones de parámetros, estímulos y cargas y, después, ejecute el conjunto. Los casos comparten el **esquema y los modelos actuales**; no son revisiones históricas independientes del circuito. Cada ejecución registra la identidad de sus entradas.

Los informes JSON contienen condiciones, resultados e historial del estudio. Los estudios se ejecutan secuencialmente y se pueden cancelar; los casos fallidos o sin convergencia siguen visibles. Las definiciones, la semilla, las condiciones de los casos y las referencias de grupo persisten en `.dzn`. Se conservan los últimos 100 grupos de estudio, dentro de los límites habituales de resultados.

### Potencia, eficiencia y esfuerzo
{: #power-efficiency-and-stress}

Elija señales de potencia de componentes compatibles y límites explícitos para la tensión, la corriente o la potencia máximas. Las mediciones Media/RMS/Integral proporcionan potencia media, corriente RMS y energía. La eficiencia necesita un límite de entrada suministrada con el signo correcto y un límite de carga útil consumidora. Las corrientes de dispositivos no compatibles o ambiguas hacen que el resultado no esté disponible.

El análisis de CA de pequeña señal no es una prueba de esfuerzo de gran señal. Un límite numérico introducido en TinyCAD no añade un modelo térmico del encapsulado, una especificación de impulsos ni un mecanismo de protección. Use condiciones transitorias y modelos adecuados a la pregunta, y conserve sus hipótesis junto con el informe.

## Límites actuales
{: #current-limits}

Los flujos de trabajo implementados no incluyen análisis FFT/distorsión armónica, inyección automática de fallos, barridos multidimensionales sin restricciones, optimización automática ni colaboración Live/Pause. Al revisar los resultados, use el estado real de ejecución completada/detenida/fallida y la disponibilidad efectiva de los datos. Consulte [solución de problemas](../Simulation-Troubleshooting/) si una métrica o adquisición no está disponible.
