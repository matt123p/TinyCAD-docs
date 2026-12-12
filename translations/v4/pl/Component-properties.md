---
layout: default
---
# Zmienianie wartości, oznaczeń i atrybutów
{: #change-values-references-and-attributes}

Wybierz komponent na schemacie. Wprowadzone tutaj zmiany dotyczą tego umieszczenia. Aby zmienić element, który można umieszczać na przyszłych rysunkach, [edytuj symbol biblioteczny](../Editing-a-Symbol/).

## Zmienianie jednego rezystora
{: #change-one-resistor}

1. Wybierz rezystor i znajdź **Name** oraz **Ref** w dolnym panelu **Symbol**.
2. Ustaw **Name** na `10k`, a **Ref** na nieużywane oznaczenie, takie jak `R3`. Użyj ustawień widoczności, aby je wyświetlić.
3. Usuń zaznaczenie. Sprawdź, czy tekst jest czytelny, i [wyszukaj R3](../Searching-your-Drawing/), aby ponownie go znaleźć.

![Wybrany rezystor z Ref R3, Name 10k, Package i polami wyboru Show we właściwościach symbolu](/v4/Images/tasks/resistor.png)

## Edytowanie i przesuwanie tekstu symbolu
{: #editing-and-moving-symbol-text}

Po umieszczeniu symbol można przesunąć w całości, przeciągając go.

Można też niezależnie przesuwać pola tekstowe symbolu (na przykład wartość/nazwę/oznaczenie), wybierając symbol i przeciągając każde pole w dogodniejsze miejsce.

Tekst można edytować, klikając go.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Film instruktażowy pokazujący, jak edytować i zmieniać położenie tekstu symbolu."
%}

## Atrybuty symbolu na schemacie
{: #symbol-attributes-in-a-schematic}

Umieszczone symbole zwykle zawierają następujące kluczowe atrybuty:

- **Name/Value**: określa, czym jest element (na przykład `10k`, `100nF`, typ urządzenia)
- **Reference**: unikatowe oznaczenie na arkuszu/w projekcie (na przykład `R1`, `U3`)
- **Package** (opcjonalnie): identyfikator obudowy/footprintu używany w dalszych etapach eksportu

[Uzupełnij brakujące oznaczenia](../Annotate-Symbols/#fill-in-missing-numbers) na całym rysunku lub [użyj narzędzia do nadawania oznaczeń](../Annotate-Symbols/#use-the-reference-painter), aby numerować elementy w kolejności klikania. Sprawdź **Package** każdego umieszczonego elementu przed [eksportem do PCB](../PCB-Preparation/).

Użyj **Add Attribute** w **Symbol Properties**, aby dodać pola zakupowe, takie jak **Purchasing Notes** i **Manufacturer Part Number**. [Przewodnik po zestawieniu materiałów](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) wyjaśnia dostępne pola i sposób ich uwzględniania w wynikach.

## Zmienianie czcionki i rozmiaru atrybutów symbolu
{: #change-the-font-and-size-of-symbol-attributes}

Wybierz jeden lub więcej symboli i otwórz **Text Size** w **Symbol Properties**. Ustaw czcionkę lub rozmiar widocznego atrybutu, takiego jak **Ref**, **Name** lub atrybut niestandardowy. **Reset** przywraca domyślne ustawienia rysunku dla atrybutu. Zmiana czcionki lub rozmiaru nie wpływa na wartość ani położenie tekstu.

Wybierz **Defaults** na tej samej karcie, aby ustawić domyślną czcionkę i rozmiar dla wszystkich arkuszy rysunku. Istniejące i nowo umieszczane symbole dziedziczą te ustawienia, o ile nie mają indywidualnego nadpisania.
