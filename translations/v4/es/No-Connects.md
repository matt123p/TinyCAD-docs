---
layout: default
---
# Marcar pines sin usar
{: #mark-unused-pins}

Los marcadores de no conexión indican que un pin se deja intencionadamente sin conectar.

Úselos cuando no se utilice un pin de un símbolo en el diseño, pero quiera dejarlo
claro para cualquiera que lea el esquema y para el comprobador de reglas de diseño.

## Para qué sirven las no conexiones
{: #what-no-connects-are-for}

- documentar pines sin usar intencionadamente,
- reducir la ambigüedad durante la revisión,
- evitar advertencias o errores del DRC para pines que se dejan abiertos por diseño.

Algunos ejemplos habituales son las entradas lógicas sin usar, los canales de amplificador
operacional de repuesto o los pines de conector sin usar.

## Cómo colocar no conexiones
{: #how-to-place-no-connects}

1. Seleccione la herramienta No Connect (Sin conexión).
2. Coloque el marcador directamente sobre el pin sin usar (o el punto que se pretende dejar abierto).
3. Repita el proceso para cada pin que se deje intencionadamente sin conectar.

Las no conexiones son marcadores sencillos: se pueden mover o eliminar después de colocarlas,
pero no se pueden editar de ninguna otra manera.

## Prácticas recomendadas
{: #best-practices}

- Use no conexiones de manera uniforme en todos los pines que se dejen abiertos intencionadamente.
- No coloque no conexiones en pines que deban cablearse más adelante.
- [Compruebe las conexiones](../Checking/) después de realizar cambios importantes. En Desktop, [ejecute la comprobación de reglas de diseño (Design Rules Check)](../Design-Rules-Check/) para detectar pines que hayan quedado desconectados.
