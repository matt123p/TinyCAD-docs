---
layout: default
---
# Explorar las bibliotecas incluidas
{: #explore-the-supplied-libraries}

Las bibliotecas incluidas son colecciones de símbolos listos para colocar que TinyCAD proporciona tanto en el navegador como en la aplicación de escritorio. Abarcan distribuciones de equipos y circuitos electrónicos. Puedes usarlas sin iniciar sesión, descargar un archivo de biblioteca ni configurar una carpeta de bibliotecas.

## Buscar y colocar un componente
{: #find-and-place-a-component}

1. Abre el panel de bibliotecas de la izquierda. Si está contraído, usa el botón para expandirlo.
2. Selecciona **Standard**. **Online** busca en la colección en línea; **My Libraries** contiene tus propios archivos de biblioteca.
3. Usa **Choose a standard library** para seleccionar una colección. TinyCAD carga una biblioteca estándar a la vez y recuerda tu elección en este dispositivo.
4. Explora la lista o escribe un nombre o una descripción en **Search libraries...**. Cada resultado incluye una vista previa de la ilustración. Selecciona un resultado para ver una vista previa más grande y su descripción.
5. Arrastra la vista previa del componente al dibujo. Colócalo en la cuadrícula; pulsa **Escape** o haz clic con el botón derecho cuando hayas terminado de colocar copias.

Cambiar la biblioteca seleccionada no elimina los componentes ya colocados. Sus definiciones están integradas en el dibujo, así que quien lo abra no necesita cargar las mismas bibliotecas. Las bibliotecas estándar son de solo lectura; usa [bibliotecas personalizadas](../Custom-symbol-libraries/) cuando quieras mantener tus propias definiciones de símbolos.

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Elige una biblioteca incluida, busca un conmutador de ocho puertos y arrástralo a un dibujo." %}

## Bibliotecas de equipos y distribución
{: #equipment-and-layout-libraries}

Estas bibliotecas muestran la disposición física de equipos, placas, terminales y conectores. Te ayudan a explicar **qué se conecta con qué**. No incluyen firmware ejecutable, simulación mecánica ni modelos SPICE.

| Biblioteca | Contenido | Uso habitual |
| --- | --- | --- |
| **Network layout** — 47 símbolos | Enrutadores, conmutadores y puntos de acceso de consumo; conmutadores de rack de 19 pulgadas, enrutadores, cortafuegos, paneles de conexión y paneles ciegos a juego | Cableado de oficinas, redes domésticas y planos de racks |
| **Embedded processors and smart home** — 44 símbolos | Diez placas de controlador, 26 módulos de sensor/actuador y ocho pantallas | Prototipado de una estación de sensores, domótica o un proyecto integrado |
| **Audio & Music** — 99 símbolos | Micrófonos, mezcladores, interfaces, instrumentos, MIDI, ordenadores, conectores, auriculares, altavoces, amplificadores y equipos de escenario | Actuaciones, estudios, pódcasts, grabación doméstica, iglesias y escuelas |
| **Test & Measurement** — 78 símbolos | Fuentes de alimentación, cargas, osciloscopios, medidores, instrumentos de RF, sondas, adquisición de datos, calefactores, relés, controles, bombas y aparatos de laboratorio | Conexiones de laboratorio y montajes experimentales |
| **Motors & Motion** — 66 símbolos | Motores de CC y sin escobillas, motores paso a paso, servos, placas de controladores, codificadores, interruptores de fin de carrera, solenoides, actuadores eléctricos/neumáticos y piezas mecánicas | Robótica, automatización y cableado de control de movimiento |
| **Solar power and batteries** — 52 símbolos | Paneles, conjuntos, inversores, baterías, cargadores de vehículos eléctricos, equipos de respaldo, protección, monitorización y cargas domésticas | Un sistema conceptual de energía doméstica y sus conexiones de alimentación/control |

### Network layout
{: #network-layout}

Los puntos de conexión Ethernet están centrados en los conectores. Un punto representa un **cable completo**, no ocho conductores Ethernet individuales. Los conmutadores de sobremesa abarcan 4, 5, 8, 16 y 24 puertos de cobre, incluidas opciones PoE y combinadas de cobre/fibra. Las distribuciones de rack incluyen configuraciones de 8/16/24/48 puertos con enlaces ascendentes SFP+ de dos o cuatro jaulas, además de distribuciones genéricas adicionales para planificación con 10 y 32 puertos de cobre. Interprétalas como opciones de símbolos disponibles, no como una afirmación de que todas las distribuciones sean igual de habituales. Lee el nombre del símbolo y las etiquetas del panel frontal para elegir el número de puertos y la configuración de enlaces ascendentes que necesites.

Los paneles de 19 pulgadas y 1U comparten un tamaño común. Mantén su escala predeterminada y apílalos verticalmente a **120 unidades de dibujo** para formar un rack. El [ejemplo de red de oficina pequeña](../Bundled-Examples/#equipment-and-layout-examples) muestra cuatro paneles a juego y tendidos más largos hacia un punto de acceso y un conmutador de escritorio. Dibuja cada latiguillo hasta el punto de conexión de su conector; la ilustración del panel no conecta automáticamente entre sí los distintos conectores.

### Embedded processors and smart home
{: #embedded-processors-and-smart-home}

Las placas de controlador incluyen ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 y variantes Arduino Uno/Nano/Mega. Los módulos de sensores incluyen detección de temperatura, humedad, luz, presión, tacto e infrarrojos pasivos, junto con salidas como zumbadores. La PCB, los pads de los cabezales y las etiquetas de los pines permanecen visibles; un pequeño icono de función identifica el sensor en lugar de un rectángulo de chip anónimo.

Las opciones de pantalla incluyen una LCD1602 I2C y una OLED de 128×64, una LCD SPI Waveshare de 1,8 pulgadas y una LCD táctil capacitiva de 2,8 pulgadas, una pantalla táctil UART Nextion de 2,8 pulgadas y conjuntos de tinta electrónica Waveshare de 2,13/2,9/4,2 pulgadas. Cada símbolo combina dos vistas de **un dispositivo**: la cara de la pantalla a la izquierda y los contactos traseros/de cabezal a la derecha. Solo los contactos traseros son puntos de conexión eléctrica. Los cabezales repetidos pueden exponer las mismas señales de hardware; no son canales independientes adicionales. Sigue las etiquetas y la revisión indicada.

Comprueba la revisión de la placa indicada antes de cablearla. En los cabezales Raspberry Pi, **los números de pin físicos y los nombres GPIO BCM son sistemas de numeración distintos**. Las posiciones de los pines de la placa sirven para un diagrama de cableado, pero la ilustración no es una huella de PCB ni un plano de fabricación. Aun así, hay que comprobar los rieles de alimentación, los niveles lógicos, los límites de corriente y las resistencias pull-up en la documentación del módulo real.

### Conexiones de audio, laboratorio y movimiento
{: #audio-laboratory-and-motion-connections}

En los diagramas de audio, la mayoría de los conectores representan cables completos. Etiqueta las rutas de micrófono, línea, altavoz, auriculares y MIDI para que su propósito quede claro. Dibujar un conector no garantiza que dos dispositivos tengan niveles compatibles, cableado equilibrado o requisitos compatibles de alimentación phantom.

Los símbolos de laboratorio y movimiento distinguen entre conductores eléctricos individuales, cables completos y mangueras de fluido. Por ejemplo, las conexiones BNC/USB representan cables, mientras que los terminales de alimentación, lógica y motor de un controlador de motor son conductores separados. Las piezas exclusivamente mecánicas pueden no tener terminales eléctricos. Usa las etiquetas de los pines y la descripción del símbolo en lugar de suponer que cada elemento visible es una conexión.

**Los símbolos de equipos de Test & Measurement son ilustraciones para un diagrama de montaje.** Para los instrumentos que adquieren señales simuladas, usa **Simulación → Equipo de laboratorio (Simulation → Lab Equipment)**; consulta [fuentes e instrumentos virtuales](../Simulation-Sources-and-Instruments/).

Los símbolos solares representan cables completos o enlaces lógicos. Describen la arquitectura del sistema; no especifican terminales de instalación individuales, capacidades nominales de los cables ni un esquema de protección completo.

## Bibliotecas con modelos de simulación
{: #libraries-with-simulation-models}

Usa estas colecciones cuando quieras [ejecutar una simulación de circuito](../Simulation/).

| Biblioteca | Contenido | Propósito del modelado |
| --- | --- | --- |
| **SPICE essentials** — 29 símbolos | Componentes pasivos, fuentes, diodos, LED, transistores, transformador, resonadores, 741, LM358 y LM324 | Componentes analógicos con un [modelo incluido y asignación predefinida de pines](../Bundled-SPICE-Models/) |
| **Digital logic** — 28 símbolos | Puertas lógicas, contadores y almacenamiento | Comportamiento lógico configurable implementado mediante modelos SPICE analógicos portátiles |
| **Functional blocks** — 17 símbolos | ADC/DAC, interfaces de comunicación, máquinas de estado y bloques de E/S programables | Explorar el comportamiento a nivel de sistema sin implementar un chip completo |
| **Sensors and interfaces** — 10 símbolos | Sensores modelados, un punto de prueba, un conmutador analógico y un modulador AM | Relacionar un estímulo configurado con una salida eléctrica |

Estos modelos son aproximaciones para explorar el comportamiento. No garantizan el rendimiento de un dispositivo de un fabricante concreto. Los bloques funcionales de microcontrolador, PLC o FPGA no ejecutan firmware ni HDL. La biblioteca **Digital logic** utiliza modelos analógicos de comportamiento y puede ejecutarse en el navegador; el [curso de XSPICE aparte](../XSPICE-Tutorial/) utiliza el motor basado en eventos de Desktop.

Lee las propiedades, unidades y asignación de pines de cada modelo. Los modelos lógicos pueden tener pines de alimentación ocultos llamados **VCC** y **VSS**. Proporciona las redes de alimentación correspondientes y conecta **VSS** a la tierra SPICE **0**. Una etiqueta que contenga la palabra GND no crea por sí sola el nodo 0.

## Evitar ambigüedades en el cableado
{: #make-wiring-unambiguous}

Mantén activada la cuadrícula y termina los cables en los puntos de conexión reales. Un cable que toque un conector no relacionado o el extremo de otro cable puede crear una conexión eléctrica. Traza la ruta alrededor de esos puntos; que una línea parezca ordenada no basta para establecer la lista de redes prevista.

Los conectores de equipo sin usar pueden dejarse abiertos. Algunos avisos del comprobador de circuitos sobre cables que entran en los contornos físicos de los paneles son esperables en estos dibujos, pero deben corregirse los cortocircuitos y las uniones no deseados. Consulta [Cables](../Wires/) para información sobre conectividad eléctrica y [Ejemplos incluidos](../Bundled-Examples/) para ver distribuciones desarrolladas con estas colecciones.
