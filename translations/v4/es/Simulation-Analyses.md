---
layout: default
---
# Elegir un análisis
{: #choose-an-analysis}

Elija un análisis en la pestaña **Setup** de una [hoja de simulación](../Simulation/). Selecciónelo según la pregunta que quiera responder. Una onda sinusoidal en el dominio del tiempo y un barrido de frecuencia de CA son experimentos diferentes, aunque utilicen el mismo símbolo de fuente.

| Análisis | Pregunta | Resultado principal |
| --- | --- | --- |
| **Operating Point** | ¿Cuáles son las tensiones y corrientes de polarización de CC? | Valores escalares |
| **Transient** | ¿Qué ocurre después de un cambio o durante ciclos repetidos? | Señales en función del tiempo |
| **AC** | ¿Cómo cambia una señal pequeña con la frecuencia? | Señales complejas en función de la frecuencia |
| **DC sweep** | ¿Cómo cambia el comportamiento de CC cuando varía una fuente independiente? | Señales en función del valor de la fuente |
| **Noise** | ¿Qué ruido llega a la salida elegida? | Gráficas de ruido espectral e integrado |
| **Transfer Function** | ¿Cuál es la transferencia de pequeña señal de CC desde una fuente con nombre? | Ganancia y resistencia de entrada/salida |
| **Pole-Zero** | ¿Dónde están los polos y ceros de la transferencia configurada? | Resultados complejos de polos y ceros |

## Punto de operación
{: #operating-point}

El punto de operación encuentra una solución de CC en estado estacionario. Los condensadores ideales son circuitos abiertos y los inductores ideales son cortocircuitos en CC. Los dispositivos no lineales, como diodos y transistores, se resuelven en sus condiciones de polarización. Compruebe este análisis antes de intentar obtener la respuesta en frecuencia de un amplificador con transistores: un transistor polarizado incorrectamente se linealizará alrededor del estado equivocado.

Use **Data** para consultar las tensiones de nodo y las corrientes de rama. La tensión se mide con respecto a tierra 0. El signo de la corriente sigue el orden de terminales declarado del dispositivo; una corriente de alimentación negativa puede significar simplemente que está suministrando potencia. El [tutorial de CC](../SPICE-Tutorial-02/) explica la tensión, la corriente y la potencia.

![Resultados escalares de tensión y corriente de una ejecución reciente del punto de operación del divisor](../Images/simulation/simulation-data.png)

## Transitorio: comportamiento en el tiempo
{: #transient-behaviour-over-time}

Establezca **Duration** lo bastante largo para incluir el evento y la parte de la respuesta que necesita medir. Establezca **Maximum step** lo bastante pequeño para resolver la característica significativa más rápida. En el caso de un pulso, puede ser su flanco y no su período de repetición. Una visualización de aspecto suave no puede recuperar transiciones que el solucionador no haya resuelto.

Para un circuito RC de carga, la constante de tiempo es `τ = R × C`. Unas cinco constantes de tiempo muestran la mayor parte de la respuesta de establecimiento de un sistema de primer orden. Para medir el rizado o el valor RMS, simule suficientes ciclos para alcanzar un estado estacionario y mida una ventana posterior, en lugar de incluir accidentalmente el arranque.

El solucionador utiliza pasos de tiempo adaptativos. Maximum step limita el tamaño del paso; no garantiza una cuadrícula de muestreo espaciada uniformemente. Los algoritmos de medición tienen en cuenta los tiempos de muestreo reales. El zoom del gráfico cambia la visualización, no el paso de adquisición.

De forma predeterminada, una ejecución transitoria primero calcula un punto de operación de CC. La opción de condiciones iniciales que omite este paso corresponde a **UIC** de SPICE. Úsela deliberadamente cuando el estado inicial especificado forme parte del experimento; no es una solución general para un circuito conectado incorrectamente. Consulte [carga de RC](../SPICE-Tutorial-04/) y [rectificación y rizado](../SPICE-Tutorial-06/).

## CA: respuesta en frecuencia de pequeña señal
{: #ac-small-signal-frequency-response}

El análisis de CA primero calcula el punto de operación, linealiza allí los dispositivos no lineales y calcula la respuesta a una pequeña perturbación sinusoidal. **No** barre una senoide transitoria de gran amplitud hasta el recorte. Use el análisis transitorio para estudiar el recorte, la distorsión y las excursiones de gran señal.

Establezca las frecuencias inicial y final, y los puntos por década. Un barrido logarítmico resulta útil al investigar varios órdenes de magnitud. Aumente la resolución en frecuencia alrededor de una resonancia estrecha o de frecuencias de corte muy próximas.

Establezca la **amplitud de CA** y la fase de la fuente por separado de sus ajustes de forma de onda transitoria. Una amplitud de CA de **1 V** con una fase de **0°** facilita la interpretación de la transferencia de tensión con una sola entrada. La amplitud de una senoide transitoria, por sí sola, no habilita una excitación de CA. Para una entrada general, calcule la relación compleja `V(out) / V(in)`; la tensión de salida por sí sola no siempre equivale a la ganancia.

![Ajustes del barrido de CA para el filtro RC incluido](../Images/simulation/ac-setup.png)

Para un filtro paso bajo de primer orden con R = 1 kΩ y C = 1 µF, `fc = 1 / (2πRC) ≈ 159.15 Hz`. A esa frecuencia, un filtro con banda pasante unitaria tiene una ganancia de aproximadamente 0,707, o −3,0103 dB, y una fase de aproximadamente −45°. El [tutorial de filtros](../SPICE-Tutorial-05/) muestra la magnitud, los dB y la fase.

![Resultados reales de CA de una ejecución reciente en el navegador del ejemplo RC](../Images/simulation/ac-charts.png)

## Barrido de CC
{: #dc-sweep}

Elija la **referencia de la fuente**, como `V1`, e introduzca los valores inicial, final y de paso. La referencia identifica una fuente independiente de tensión/corriente; no es una etiqueta de red. Elija un paso que avance desde el valor inicial hacia el final.

Un barrido de CC resuelve una sucesión de condiciones de polarización. Resulta útil para obtener una curva I–V de un diodo o una curva de transferencia estática de un amplificador. No modela la rapidez con la que cambia la fuente ni la carga almacenada durante una rampa. Para eso, proporcione una forma de onda variable en el tiempo y use el análisis transitorio.

Este análisis se diferencia de un **barrido de una variable de Circuit Explorer**, que ejecuta repetidamente un análisis seleccionado mientras cambia un componente numérico o un parámetro de configuración. Por ejemplo, barra R1 a través de cinco valores mientras repite un análisis de CA para comparar las frecuencias de corte del filtro.

## Ruido
{: #noise}

Especifique la fuente de entrada y los nodos de salida/referencia, y luego el intervalo de frecuencias y la resolución. La salida es una diferencia de tensión; compruebe la referencia elegida. El análisis de ruido utiliza las contribuciones de ruido de pequeña señal alrededor del punto de operación. Necesita modelos de dispositivos con capacidad de modelar ruido; un bloque ideal de comportamiento sin ruido no recibe automáticamente el espectro de ruido de un dispositivo físico.

Seleccione la gráfica de resultados correcta: la densidad **espectral** y el ruido **integrado** son magnitudes distintas. Tenga en cuenta las unidades representadas; una densidad de amplitud en V/√Hz no es una tensión hasta que se integra en un ancho de banda definido. Consulte [investigaciones de diseño](../SPICE-Tutorial-10/).

## Función de transferencia y polos y ceros
{: #transfer-function-and-pole-zero}

**Transfer Function** (`.tf`) utiliza una fuente independiente con nombre explícito y un puerto de salida para calcular la ganancia de CC de pequeña señal y la resistencia de entrada/salida. No es el barrido completo de frecuencias de un análisis de CA. Compruebe la referencia de la fuente y si la salida se mide con respecto al nodo correcto.

El análisis **Pole-Zero** estudia los polos y ceros de la transferencia de pequeña señal configurada. La elección del puerto y de la transferencia es importante: no busca todos los comportamientos posibles de un esquema. Interprete los resultados en el plano complejo junto con los resultados de CA y transitorios, en lugar de considerarlos un sustituto de un modelo correctamente polarizado.

## Temperatura, unidades y parámetros
{: #temperature-units-and-parameters}

La temperatura de configuración se expresa en **°C**. Afecta a los dispositivos cuyos modelos implementan dependencia de la temperatura; no añade física térmica a un componente ideal. Los parámetros de configuración con nombre permiten reutilizar un valor numérico en expresiones SPICE y vinculaciones de exploración compatibles.

Los controles numéricos aceptan notación de ingeniería, como `5ms`, `10us` y `1kHz`. En **texto SPICE**, los sufijos siguen las reglas de SPICE: `k` significa kilo, `u` micro, `n` nano y **`m` o `M` significa mili**. Escriba **`Meg`** para mega, como en `1Meg` para un megaohmio. No dé por hecho que `1M` significa un millón.

Un cálculo directo de la constante de tiempo o de la frecuencia de corte es una comprobación útil. No sustituye tener en cuenta la carga: la resistencia de salida de un generador, la resistencia de entrada de un medidor o la etapa siguiente pueden cambiar la respuesta real.

Para consultar la sintaxis completa de análisis y el comportamiento de los modelos, consulte el [manual oficial de ngspice](https://ngspice.sourceforge.io/docs.html). Para los controles de TinyCAD, continúe con [fuentes e instrumentos](../Simulation-Sources-and-Instruments/) o [gráficos y mediciones](../Simulation-Charts-and-Measurements/).
