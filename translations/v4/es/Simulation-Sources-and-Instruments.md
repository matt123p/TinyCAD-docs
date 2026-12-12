---
layout: default
---
# Añadir fuentes, sondas e instrumentos
{: #add-sources-probes-and-instruments}

El menú **Simulación** de la barra de herramientas contiene herramientas de inserción **SPICE** y **Equipos de laboratorio**. Elija una herramienta y colóquela en un esquema. Haga clic con el botón derecho o pulse Escape para cancelar la colocación. Las herramientas seleccionadas desde una hoja de Simulación cambian a un esquema para su colocación; sus definiciones se incrustan en el dibujo.

## Fuentes independientes
{: #independent-sources}

Elija **Simulación → SPICE → Insertar fuente (Insert Source)**. Su editor se abre antes de colocarla. Seleccione tensión o corriente y un tipo de señal. Seleccione el cuerpo de una fuente ya colocada para volver a abrir su editor inferior.

| Tipo de señal | Útil para | Ajustes que conviene comprobar |
| --- | --- | --- |
| CC (DC) | Polarización y una alimentación constante | Valor de CC y polaridad |
| Sinusoidal (Sine) | Una entrada analógica periódica | Desplazamiento, amplitud de pico, frecuencia, fase, retardo y amortiguamiento |
| Cuadrada/impulso (Square/pulse) | Conmutación y temporización | Niveles bajo/alto, retardo, tiempos de subida/bajada, anchura del impulso y período |
| Triangular (Triangle) | Una rampa repetitiva | Niveles, período y temporización de la rampa |
| Lineal por tramos (PWL) | Una secuencia prescrita | Pares de tiempo/valor crecientes, un par por línea |
| Exponencial (Exponential) | Una transición conformada | Niveles, retardos y constantes de tiempo |
| FM | Modulación de frecuencia | Ajustes de portadora y modulación |

![Editor de fuente sinusoidal y vista previa de la forma de onda](../Images/simulation/source-settings.png)

La vista previa refleja los ajustes numéricos de la forma de onda. Úsela para detectar un desplazamiento, un pico o una temporización inesperados antes de ejecutar la simulación. Los ajustes no válidos impiden el inicio. El icono de una fuente cambia según su forma de onda, y una fuente de corriente conserva su flecha de dirección.

**La amplitud y la fase de CA son ajustes independientes** para el análisis de frecuencia de pequeña señal. Son independientes de la amplitud sinusoidal transitoria. También deben elegirse deliberadamente la polarización de CC de la fuente y la forma de onda transitoria. Consulte [análisis](../Simulation-Analyses/) y [el tutorial sobre fuentes](../SPICE-Tutorial-03/).

Las fuentes y sondas nuevas usan una separación compacta de terminales de 8 mm. Los controles grandes antiguos ofrecen **Usar símbolo compacto (Use compact symbol)** en su editor inferior. La conversión mantiene anclado el primer terminal y prolonga las conexiones existentes hasta los terminales redimensionados como una sola operación que se puede deshacer. Inspeccione esas conexiones después de cambiar el tamaño.

## Sondas y tierra
{: #probes-and-ground}

| Herramienta en **Simulación → SPICE** | Conexión | Significado |
| --- | --- | --- |
| **Insertar sonda (Insert Probe)** | Una punta en una red | Tensión respecto a tierra 0 |
| **Insertar sonda diferencial (Insert Differential Probe)** | + y − en dos redes | `V(+) − V(−)` |
| **Insertar sonda de corriente (Insert Current Probe)** | En serie con una rama | Corriente de + hacia − |
| **Insertar tierra (Insert Ground)** | En la red de referencia del circuito | Conecta el símbolo de alimentación Earth con el valor 0 |

La inserción de sondas/tierra se ajusta a un cable y lo divide en el punto de conexión. Compruebe la ubicación real de la punta y la polaridad. Una sonda de corriente es una **fuente ideal de tensión de cero voltios**: debe estar en serie. Colocarla en paralelo con una alimentación provoca un cortocircuito. Al insertar una medición en serie, elimine o interrumpa el cable paralelo original.

Los paneles de las sondas permiten seleccionar la adquisición y el modo de visualización. Las señales del punto de operación pueden mostrar lecturas escalares; los resultados complejos de CA pueden mostrar vistas de parte real, magnitud, dB y fase. Si el resultado requerido no está disponible o corresponde a un circuito editado, el panel explica por qué no está disponible o por qué es necesario volver a ejecutar la simulación.

### Fuentes controladas
{: #controlled-sources}

**Insertar fuente controlada (Insert Controlled Source)** ofrece una fuente de tensión controlada por tensión (**E**) o una fuente de corriente controlada por tensión (**G**). Los pines de salida son +/−, numerados 1/2; los pines de control son C+/C−, numerados 3/4. Conecte ambos lados de la entrada de control y compruebe la característica de transferencia en el editor. Un puerto de control no es un terminal de alimentación de salida.

## Equipos de laboratorio virtuales
{: #virtual-laboratory-equipment}

Elíjalos en **Simulación → Equipos de laboratorio (Lab Equipment)**. Son modelos operativos con controles de adquisición. Las imágenes con nombres similares de **Estándar → Prueba y medición (Standard → Test & Measurement)** sirven para dibujos de disposición de equipos físicos de banco y no realizan mediciones de simulación.

Para un circuito ya cableado, descargue [Virtual laboratory.dzn](../examples/simulation/virtual-laboratory.dzn) y use **Archivo → Abrir (File → Open)**. Este es un archivo de demostración complementario, no una entrada con nombre en el explorador de ejemplos incluido.

### Osciloscopio
{: #oscilloscope}

El osciloscopio tiene dos canales diferenciales: **1 A+**, **2 A−**, **3 B+**, **4 B−**. Conecte cada entrada negativa además de la positiva. La carga de entrada predeterminada es de **1 MΩ**; puede afectar a un circuito de alta impedancia.

Use tiempo/div y voltios/div con la pantalla de diez divisiones horizontales por ocho verticales. Los modos de disparo son **Automático (Auto)**, **Normal** y **Único (Single)**. **Adquirir (Acquire)** solicita diez divisiones de tiempo de datos transitorios con un paso máximo de aproximadamente tiempo/div dividido entre 100. Cambiar la escala de visualización después de una ejecución no genera una adquisición nueva ni resuelve la ausencia de flancos.

El acoplamiento CA elimina la media ponderada en el tiempo de la señal mostrada; no es un modelo físico de entrada analógica de paso alto. El acoplamiento GND muestra cero mientras la carga del instrumento permanece conectada. Los controles de tiempo/nivel del osciloscopio ayudan a examinar los datos; no convierten una ejecución con muestreo insuficiente en una medición de temporización válida.

### Multímetro
{: #multimeter}

Use **VΩ y COM** para tensión o resistencia, y **A y COM** para corriente. La medición de corriente debe hacerse en serie. La entrada de tensión predeterminada es de **10 MΩ**; el modo de corriente usa una **resistencia de carga de 1 Ω** y una fuente de detección de cero voltios. Por tanto, cambiar de modo modifica la carga del circuito y requiere una nueva ejecución.

CC muestra la magnitud constante/media correspondiente. CA usa el valor eficaz ponderado en el tiempo, sin CC. Un valor fuera de rango muestra **OL**. Estos son comportamientos modelados del instrumento, sin simulación de fallos térmicos ni de fusibles.

La prueba de resistencia es una prueba temporal independiente, sin alimentación. Las fuentes independientes se suprimen y las conexiones del instrumento se desconectan para la prueba. La red admitida consta de R/C/L y sondas: los condensadores se comportan como circuitos abiertos en CC y las bobinas como cortocircuitos. Los componentes activos o las plantillas no admitidas hacen que la prueba de resistencia no esté disponible. No la interprete como una lectura de resistencia en circuito de un dispositivo electrónico arbitrario alimentado.

### Generador de funciones
{: #function-generator}

El generador proporciona formas de onda sinusoidales, de impulso/cuadradas, triangulares y PWL, con controles de amplitud, desplazamiento, frecuencia y temporización. Su vista previa muestra la forma de onda **en circuito abierto**. Su **resistencia de salida predeterminada de 50 Ω** significa que una carga conectada puede reducir la amplitud en los terminales.

La salida desactivada aproxima un puerto abierto con una fuga de **1 TΩ**. La amplitud de CA de pequeña señal sigue siendo independiente de la amplitud transitoria. Compruebe si la amplitud requerida es de pico, pico a pico o eficaz antes de comparar la forma de onda programada con un valor medido.

### Fuente de alimentación de banco
{: #bench-supply}

Ajuste la tensión, el límite de corriente, la resistencia de salida, la activación y el tiempo de rampa opcional. El modelo usa un límite de corriente conductual suave y una resistencia finita; el panel indica los valores medidos de V/I y el funcionamiento **CV/CC**. Reducir el límite de corriente por debajo de la demanda de una carga reduce la tensión suministrada.

Puede suministrar o absorber corriente dentro del mismo límite. No es un modelo de fuente de alimentación conmutada de un fabricante ni un modelo térmico. La salida desactivada usa una aproximación de fuga de 1 TΩ. La rampa afecta al análisis transitorio; el punto de operación de CC usa la tensión programada final.

Las propiedades numéricas del generador y de la fuente de alimentación se pueden vincular al [Explorador de circuitos (Circuit Explorer)](../Simulation-Charts-and-Measurements/) para ajustes temporales o condiciones de prueba. En Desktop, los paneles de instrumentos se pueden abrir en ventanas separadas; las ventanas emergentes de gráficos están disponibles en ambos productos.

## La carga forma parte del experimento
{: #loading-is-part-of-the-experiment}

Una sonda de tensión ideal y una entrada de osciloscopio con carga no producen el mismo circuito. Antes de comparar resultados, tenga en cuenta la impedancia del generador, la carga del amperímetro, la carga de entrada del osciloscopio y los retornos compartidos. Use una medición diferencial cuando ninguno de los extremos de la señal esté conectado a tierra. Si la ejecución falla después de añadir un instrumento, inspeccione su cableado y modo antes de cambiar los ajustes del solucionador.
