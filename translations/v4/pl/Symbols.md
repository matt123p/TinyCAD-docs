---
layout: default
---
# Wyszukiwanie i umieszczanie komponentów
{: #find-and-place-components}

Symbole stanowią podstawowe elementy schematu TinyCAD. Umieszczaj symbole z bibliotek, ustawiaj ich atrybuty, a następnie łącz ich wyprowadzenia przewodami, aby utworzyć poprawny elektrycznie projekt.

Selektor bibliotek po lewej stronie udostępnia trzy źródła: **Standard** — biblioteki dołączone do programu, **Online** — wyszukiwanie w TinyCAD.net oraz **My Libraries** — własne pliki bibliotek.

## Wyszukiwanie symbolu
{: #find-a-symbol}

### Korzystanie z dołączonych bibliotek
{: #use-the-bundled-libraries}

Wybierz **Standard**, a następnie wybierz kolekcję w polu **Choose a standard library**. Przeglądaj jej komponenty lub wpisz nazwę w polu **Search libraries...**, aby filtrować wybraną kolekcję. Możesz zmieniać kolekcje bez usuwania symboli już umieszczonych na rysunku.

[Dołączone biblioteki](../Bundled-Libraries/) zawierają modelowane komponenty układów, a także fizyczne urządzenia do schematów sieciowych, systemów wbudowanych, audio, wyposażenia laboratoryjnego, sterowania ruchem i instalacji solarnych. Są dostarczane z TinyCAD zarówno w wersji przeglądarkowej, jak i w aplikacji Desktop; nie jest wymagane konto, osobne pobieranie ani import biblioteki. Informacje o zawartości i przeznaczeniu poszczególnych kolekcji znajdziesz w przewodniku po bibliotekach.

### Wyszukiwanie online
{: #search-online}

Jeśli dołączone kolekcje nie zawierają potrzebnego symbolu, wybierz **Online** i wpisz nazwę komponentu lub numer katalogowy w polu **Search libraries...**. TinyCAD przeszukuje kolekcję symboli TinyCAD.net i wyświetla pasujące symbole wraz z podglądem grafiki. Wyszukiwanie online wymaga połączenia z internetem.

Wybierz wynik, aby sprawdzić jego podgląd i opis, a następnie przeciągnij grafikę symbolu na rysunek. Nie trzeba wcześniej pobierać osobnej biblioteki. Sprawdź, czy nazwy i numery wyprowadzeń odpowiadają komponentowi i obudowie, których zamierzasz użyć.

### Jeśli nie możesz znaleźć potrzebnego symbolu
{: #if-you-cannot-find-the-symbol-you-want}

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Generowanie symbolu komponentu**

Dołącz kartę katalogową i podaj dokładny typ obudowy. Poproś asystenta o narysowanie symbolu i opisanie jego wyprowadzeń, a następnie sprawdź ich układ przed podłączeniem przewodów.

[Połącz z asystentem AI (Connect the AI assistant)](../AI-Setup/)
[Utwórz symbol na podstawie karty katalogowej (Create a symbol from a datasheet)](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

Użyj funkcji [Niestandardowe biblioteki symboli (Custom Symbol Libraries)](../Custom-symbol-libraries/), aby utworzyć bibliotekę `.tclib` lub otworzyć już istniejącą. Twoje biblioteki są dostępne w selektorze w sekcji **My Libraries**.

Możesz narysować nowy symbol albo dostosować kopię odpowiedniego istniejącego symbolu; informacje o jego grafice, wyprowadzeniach i właściwościach znajdziesz w sekcji [Edytowanie symbolu (Editing a Symbol)](../Editing-a-Symbol/). Możesz też [importować symbole z KiCad (import symbols from KiCad)](../Importing-Symbols-from-KiCAD/) do niestandardowej biblioteki. Dołączone biblioteki są tylko do odczytu, dlatego własne definicje należy przechowywać w niestandardowej bibliotece.

## Umieszczanie wybranego symbolu
{: #place-the-chosen-symbol}

1. Wybierz **Standard**, **Online** lub **My Libraries**, a następnie przeglądaj zawartość albo wyszukaj w danym źródle.
2. Wybierz wynik, aby wyświetlić większy podgląd i opis.
3. Przeciągnij grafikę symbolu z listy lub podglądu na rysunek, a następnie umieść ją na siatce.
4. Po zakończeniu umieszczania kopii naciśnij **Escape** lub kliknij prawym przyciskiem myszy.

Poniższy film pokazuje, jak znaleźć i umieścić symbol. Więcej informacji o przeglądaniu selektora i zarządzaniu nim znajdziesz w sekcji [Korzystanie z bibliotek symboli (Using Symbol Libraries)](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Samouczek wideo pokazujący, jak znaleźć i umieścić symbol."
%}

## Orientacja podczas umieszczania
{: #orientation-while-placing}

Podczas umieszczania symbolu ustaw jego orientację za pomocą przycisków obracania i odbijania na pasku narzędzi.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

## Edytowanie i przesuwanie tekstu symbolu
{: #editing-and-moving-symbol-text}

Użyj funkcji [Edytuj umieszczony komponent (Edit a placed component)](../Component-properties/), aby niezależnie przesuwać pola.

## Atrybuty symbolu na schemacie
{: #symbol-attributes-in-a-schematic}

[Ustaw wartości, oznaczenia i informacje o obudowie (Set values, references and package information)](../Component-properties/#symbol-attributes-in-a-schematic) przed wygenerowaniem zestawienia komponentów.

## Zmiana kroju i rozmiaru czcionki atrybutów symbolu
{: #change-the-font-and-size-of-symbol-attributes}

[Zmieniaj rozmiary tekstu pojedynczo lub ustawienia domyślne (Change individual text sizes or defaults)](../Component-properties/#change-the-font-and-size-of-symbol-attributes).

## Powiązane strony
{: #related-pages}

- [Przewody (Wires)](../Wires/)
- [Etykiety (Labels)](../Labels/)
- [Niepodłączone wyprowadzenia (No Connects)](../No-Connects/)
- [Edytowanie symbolu (Editing a Symbol)](../Editing-a-Symbol/)
