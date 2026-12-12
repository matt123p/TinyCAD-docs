---
layout: default
---
# Dibujar en una pantalla táctil
{: #draw-on-a-touchscreen}

En una pantalla táctil, puedes editar el dibujo directamente o usar la lupa para
colocar elementos con mayor precisión. Estos controles funcionan en el navegador y en el editor de escritorio.

## Táctil directo
{: #direct-touch}

- Toca para seleccionar o colocar un objeto con la herramienta activa.
- Arrastra con un dedo para mover objetos o realizar una selección, igual que con el ratón.
- Mantén un dedo quieto durante aproximadamente un segundo para abrir el menú contextual del dibujo.
- Mueve dos dedos juntos para desplazar el dibujo; sepáralos o júntalos para
  ampliar o reducir el lienzo alrededor del gesto.
- Arrastra una vista previa de símbolo desde el panel de biblioteca hasta el dibujo para colocarla.

## Enrutar cables automáticamente con dos toques
{: #auto-route-wires-with-two-taps}
{: #auto-route-wires}

Usa **Cable punto a punto (Point-to-Point Wire)** en la barra de herramientas para conectar dos pines, o un pin y un cable existente, sin colocar cada esquina. Toca el punto de conexión inicial y, a continuación, toca el destino. TinyCAD elige la ruta y coloca los segmentos de cable.
Esto también resulta útil con un ratón, pero es especialmente práctico en una pantalla táctil porque reduce el número de colocaciones precisas.

Si los extremos son pequeños o están muy juntos, usa el control **Clic (Click)** de la lupa en cada extremo en lugar de tocar directamente los pines. Consulta [enrutamiento automático de cables](../Wires/#auto-routing)
para ver el procedimiento completo y un ejemplo.

## Colocación precisa con la lupa
{: #precise-placement-with-the-loupe}
{: #precise-placement-with-the-loupe}

La lupa amplía el área alrededor de una cruz de mira, para que el dedo no
cubra el punto de conexión al que intentas llegar.

1. Toca el dibujo si es necesario para mostrar **Mostrar lupa (Show Loupe)** y, a continuación, toca ese botón en la parte inferior del dibujo.
2. Desliza un dedo por el lienzo para apuntar con la cruz de mira. El movimiento es más lento que el de tu dedo para ofrecer un control más preciso; al levantar el dedo, la mira permanece en su posición.
3. Usa los controles con etiquetas debajo de la lente:

   | Control | Acción |
   |---|---|
   | **Clic (Click)** | Haz clic en la cruz de mira para seleccionar un objeto o colocar un punto con la herramienta activa. |
   | **Arrastrar (Drag)** | Comienza a arrastrar desde la cruz de mira. Desliza un dedo por el lienzo para mover el puntero. |
   | **Soltar (Drop)** | Finaliza el arrastre. Sustituye a **Arrastrar (Drag)** mientras hay un arrastre activo. |
   | **Menú (Menu)** | Abre el menú contextual en la cruz de mira. |
   | **Cerrar (Close)** | Cierra la lupa y vuelve al modo táctil directo. |

4. Toca **Ocultar lupa (Hide Loupe)** para volver al modo táctil directo.

![Lupa táctil que muestra una zona de conexión ampliada, una cruz de mira y los controles Clic, Arrastrar y Menú.](../Images/touch-loupe.png)

Por ejemplo, para dibujar un cable, elige **Cable (Wire)**, apunta al pin inicial y toca **Clic (Click)**. Desliza el dedo para apuntar al siguiente punto y toca **Clic (Click)** otra vez.
Usa **Menú (Menu)** para acceder a los comandos contextuales de la herramienta cuando quieras finalizar o cancelar.

El desplazamiento con dos dedos y el zoom de pellizco también funcionan con la lupa abierta. Finaliza un arrastre activo con **Soltar (Drop)** antes de cambiar la vista.
