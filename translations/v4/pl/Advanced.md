---
layout: default
---
# Generowanie wykazów części i plików projektowych
{: #generating-parts-lists-and-design-files}

[Najpierw sprawdź układ](../Checking/). Wybierz format wyjściowy odpowiedni do potrzeb odbiorcy.

| Odbiorca lub zadanie | Co przygotować |
| --- | --- |
| Zamówienie części lub szacowanie kosztów | [Wygeneruj wykaz materiałów](../Bill-Of-Materials/). Dodaj pola dostawcy, numeru katalogowego i ceny, a następnie zapisz plik CSV. |
| Przeniesienie połączeń do programu do projektowania PCB | [Przygotuj oznaczenia referencyjne i obudowy](../PCB-Preparation/), a następnie [wyeksportuj netlistę](../Generate-Netlist/) w formacie obsługiwanym przez program docelowy. |
| Uruchomienie zewnętrznego symulatora | [Wyeksportuj netlistę SPICEч](../SPICE-output/#inspect-and-export-a-spice-netlist) i sprawdź zależności modeli. |
| Opis sprzętu cyfrowego | [Przygotuj symbole i wygeneruj VHDL](../VHDL-output/). |
| Umieszczenie układu w raporcie | [Wydrukuj lub wyeksportuj plik PDF albo SVG](../Printing/). |

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Wyszukuj części i ceny na potrzeby BOM**

Po włączeniu wyszukiwania w internecie poproś asystenta o znalezienie kodów dostawców i cen jednostkowych. Sprawdź dopasowania, zanim asystent wypełni pola zakupowe.

[Połącz z asystentem AI](../AI-Setup/)
[Sprawdź ceny części i wygeneruj BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

Aby podczas edycji sprawdzić, które wyprowadzenia są połączone, użyj [widoku netlisty na żywo](../Netlist-Editor/). Możesz też [uruchomić symulację w TinyCAD](../Simulation/) bez eksportowania pliku.

Zachowaj również oryginalny rysunek. Wykaz części ani wyeksportowana netlista nie pozwalają odtworzyć układu schematu.
