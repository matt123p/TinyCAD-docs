---
layout: default
---
# Crear componentes multiparte
{: #create-multi-part-components}

## Símbolos multiparte (unidades por encapsulado)
{: #multi-part-symbols-parts-per-package}

TinyCAD admite dispositivos con varias unidades lógicas en un mismo encapsulado (por
ejemplo, puertas cuádruples).

Se utilizan dos estilos de símbolos multiparte:

1. **Símbolos multiparte homogéneos**:
	 - las unidades comparten el mismo contorno,
	 - normalmente solo se diferencian por los números de los pines.
2. **Símbolos multiparte heterogéneos**:
	 - las unidades pueden tener contornos distintos,
	 - las unidades también pueden tener conjuntos de pines o funciones distintos.

Utilice el estilo homogéneo cuando las unidades sean intercambiables; utilice el heterogéneo cuando cada unidad
tenga una función distinta.

### Flujo de trabajo multiparte
{: #multi-part-workflow}

1. Decida primero si el símbolo será homogéneo o heterogéneo.
2. Establezca el número de unidades por encapsulado.

Para las unidades homogéneas:
- La primera unidad define la forma del símbolo y la disposición de los pines

Para las unidades heterogéneas:
- Puede dibujar una forma distinta para cada unidad

## Compruebe el encapsulado
{: #check-the-package}

Para una puerta cuádruple, dibuje una puerta y utilice la tabla del fabricante para asignar los números de entrada y salida de cada una de las cuatro unidades. Compruebe los [pines de alimentación](../Symbol-pins/#power-and-hidden-pins) en el mismo diagrama del encapsulado.

<details markdown="1">
<summary>Comparación de dos puertas en un encapsulado de 14 pines</summary>

Seleccione **Parte A (Part A)**. La primera puerta utiliza los pines 1 y 2 como entradas y el pin 3 como salida.

![Parte A de una puerta NAND cuádruple con los pines 1, 2 y 3 y los pines de alimentación compartidos 7 y 14](/v4/Images/tasks/unit-a.png)

Seleccione **Parte B (Part B)**. La segunda puerta utiliza los pines 4 y 5 como entradas y el pin 6 como salida. Ambas puertas pertenecen al mismo dispositivo.

![Parte B seleccionada en el mismo componente de biblioteca, con los números de pin 4, 5 y 6](/v4/Images/tasks/unit-b.png)

</details>

Guarde la biblioteca. Coloque las unidades en un dibujo de prueba, [compruebe las referencias](../Annotate-Symbols/) e inspeccione los números de pin en la [lista de conexiones (netlist)](../Netlist-Editor/). Verifique que la [lista de componentes](../Bill-Of-Materials/) cuente correctamente el encapsulado físico.
