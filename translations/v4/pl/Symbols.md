---
layout: default
---
# Symbole
{: #symbols}

<aside class="manual-ai-callout" markdown="1">

[Wygeneruj symbol za pomocą AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Poproś asystenta TinyCAD o utworzenie i umieszczenie edytowalnego symbolu dla określonego elementu i obudowy. Prześlij kartę katalogową albo użyj połączenia ChatGPT z dostępem do internetu, aby poprosić o znalezienie karty katalogowej producenta. Przed podłączeniem przewodów sprawdź przypisanie wyprowadzeń.

</aside>

Symbole są podstawowymi elementami schematu TinyCAD. Umieszczasz symbole z bibliotek, ustawiasz ich atrybuty, a następnie łączysz ich wyprowadzenia przewodami, aby zbudować poprawny elektrycznie projekt.

Selektor bibliotek po lewej stronie oferuje trzy źródła: **Standardowe (Standard)** — biblioteki dołączone do programu, **Online (Online)** — wyszukiwanie w TinyCAD.net oraz **Moje biblioteki (My Libraries)** — własne pliki bibliotek.

## Znajdowanie symbolu
{: #find-a-symbol}

### Korzystanie z dołączonych bibliotek
{: #use-the-bundled-libraries}

Wybierz **Standardowe (Standard)**, a następnie kolekcję w polu **Wybierz bibliotekę standardową (Choose a standard library)**. Przeglądaj jej elementy lub wpisz nazwę w polu **Szukaj w bibliotekach... (Search libraries...)**, aby filtrować wybraną kolekcję. Możesz przełączać kolekcje bez usuwania symboli już umieszczonych na rysunku.

[Dołączone biblioteki](../Bundled-Libraries/) obejmują modelowane elementy układów, a także rzeczywiste urządzenia do projektów sieciowych, wbudowanych, audio, laboratoryjnych, sterowania ruchem i instalacji solarnych. Są dostarczane z TinyCAD zarówno w przeglądarce, jak i w aplikacji Desktop App; nie jest wymagane konto, osobne pobieranie ani import biblioteki. Informacje o zawartości i przeznaczeniu poszczególnych kolekcji można znaleźć w przewodniku po bibliotekach.

### Wyszukiwanie online
{: #search-online}

Jeśli w dołączonych kolekcjach nie ma potrzebnego elementu, wybierz **Online (Online)** i wpisz nazwę elementu lub numer katalogowy w polu **Szukaj w bibliotekach... (Search libraries...)**. TinyCAD przeszukuje kolekcję symboli TinyCAD.net i wyświetla pasujące symbole z podglądem grafiki. Wyszukiwanie online wymaga połączenia z internetem.

Wybierz wynik, aby wyświetlić jego podgląd i opis, a następnie przeciągnij jego grafikę na rysunek. Nie trzeba wcześniej pobierać osobnej biblioteki. Sprawdź, czy nazwy i numery wyprowadzeń odpowiadają elementowi i obudowie, których zamierzasz użyć.

### Jeśli nie możesz znaleźć potrzebnego symbolu
{: #if-you-cannot-find-the-symbol-you-want}

Użyj funkcji [Niestandardowe biblioteki symboli](../Custom-symbol-libraries/), aby utworzyć bibliotekę `.tclib` lub otworzyć już posiadaną. Biblioteki są dostępne w selektorze w sekcji **Moje biblioteki (My Libraries)**.

Możesz narysować nowy symbol albo dostosować kopię odpowiedniego istniejącego symbolu; zobacz [Edytowanie symbolu](../Editing-a-Symbol/), aby poznać jego grafikę, wyprowadzenia i właściwości. Możesz także [zaimportować symbole z KiCad](../Importing-Symbols-from-KiCAD/) do niestandardowej biblioteki. Dołączone biblioteki są tylko do odczytu, dlatego własne definicje przechowuj w bibliotece niestandardowej.

## Umieszczanie wybranego symbolu
{: #place-the-chosen-symbol}

1. Wybierz **Standardowe (Standard)**, **Online (Online)** lub **Moje biblioteki (My Libraries)**, a następnie przeglądaj lub przeszukaj to źródło.
2. Wybierz wynik, aby wyświetlić jego większy podgląd i opis.
3. Przeciągnij grafikę symbolu z listy lub podglądu na rysunek, a następnie umieść ją na siatce.
4. Po zakończeniu umieszczania kopii naciśnij **Escape** lub kliknij prawym przyciskiem myszy.

Poniższy film pokazuje, jak znaleźć i umieścić symbol. Więcej informacji o przeglądaniu selektora i zarządzaniu nim można znaleźć w sekcji [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Film instruktażowy pokazujący, jak znaleźć i umieścić symbol."
%}



## Orientacja podczas umieszczania
{: #orientation-while-placing}

Podczas umieszczania symbolu ustaw jego orientację za pomocą przycisków obracania i odbicia lustrzanego na pasku narzędzi.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Edytowanie i przesuwanie tekstu symbolu
{: #editing-and-moving-symbol-text}

Po umieszczeniu symbolu możesz przeciągnąć go, aby przesunąć cały symbol.

Możesz także niezależnie przesuwać pola tekstowe symbolu (na przykład wartość/nazwę/oznaczenie), wybierając symbol i przeciągając każde pole w lepsze miejsce.

Tekst można edytować, klikając go.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Film instruktażowy pokazujący, jak edytować i zmieniać położenie tekstu symbolu."
%}

## Atrybuty symbolu na schemacie
{: #symbol-attributes-in-a-schematic}

Umieszczone symbole zazwyczaj zawierają następujące kluczowe atrybuty:

- **Nazwa/wartość (Name/Value)**: określa, czym jest element (na przykład `10k`, `100nF`, typ urządzenia)
- **Oznaczenie (Reference)**: unikatowe oznaczenie na arkuszu/w projekcie (na przykład `R1`, `U3`)
- **Obudowa (Package)** (opcjonalnie): identyfikator obudowy/footprintu używany w dalszych etapach eksportu

Oznaczenia muszą być unikatowe. W razie potrzeby narzędzia TinyCAD mogą automatycznie generować oznaczenia lub ponownie je numerować.

Użyj polecenia **Dodaj atrybut (Add Attribute)** w oknie **Właściwości symbolu (Symbol Properties)**, aby dodać pola zakupowe, takie jak **Uwagi dotyczące zakupu (Purchasing Notes)** i **Numer katalogowy producenta (Manufacturer Part Number)**. [Przewodnik po zestawieniu materiałów](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) objaśnia dostępne pola i sposób uwzględniania ich w wynikach.

## Zmiana czcionki i rozmiaru atrybutów symbolu
{: #change-the-font-and-size-of-symbol-attributes}

Wybierz co najmniej jeden symbol i otwórz sekcję **Rozmiar tekstu (Text Size)** w oknie **Właściwości symbolu (Symbol Properties)**. Ustaw czcionkę lub rozmiar widocznego atrybutu, takiego jak **Ozn. (Ref)**, **Nazwa (Name)** lub atrybut niestandardowy. Polecenie **Resetuj (Reset)** przywraca domyślne ustawienie rysunku dla atrybutu. Zmiana czcionki lub rozmiaru nie wpływa na wartość ani położenie tekstu.

Wybierz **Domyślne (Defaults)** na tej samej karcie, aby ustawić domyślną czcionkę i rozmiar dla wszystkich arkuszy na rysunku. Istniejące i nowo umieszczane symbole dziedziczą te ustawienia, chyba że zastosowano dla nich indywidualne nadpisanie.

## Powiązane strony
{: #related-pages}

- [Przewody](../Wires/)
- [Etykiety](../Labels/)
- [Brak połączenia](../No-Connects/)
- [Edytowanie symbolu](../Editing-a-Symbol/)

- Wstecz do [Rysowanie](../User-guide/)
- Wstecz do [Spis treści v4](../CONTENTS/)
