---
layout: default
---
# Edytowanie symbolu
{: #editing-a-symbol}

<aside class="manual-ai-callout" markdown="1">

[Utwórz symbol za pomocą AI](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Poproś asystenta TinyCAD o utworzenie edytowalnego symbolu dla Twojego elementu i obudowy. Dołącz kartę katalogową lub poproś go o jej znalezienie za pomocą połączenia ChatGPT z dostępem do internetu, a następnie użyj narzędzi na tej stronie, aby dopracować symbol.

</aside>

## Jak działają symbole w TinyCAD
{: #how-symbols-work-in-tinycad}

Symbole tworzy się ze zwykłych obiektów dostępnych na pasku narzędzi. Mogą zawierać
każdy z tych obiektów z wyjątkiem innych symboli.

Jeśli symbol zawiera obiekty o funkcjach specjalnych (takie jak element zasilania
lub przewód), będą one traktowane jak adnotacje.

Wszystkie ich funkcje specjalne zostaną utracone podczas użycia w symbolu. Tylko **wyprowadzenia** definiują
elektryczne punkty połączeń.

Podsumowanie:
- symbol to wielokrotnie używana grafika wraz z atrybutami
- połączenia elektryczne są definiowane przez **wyprowadzenia**
- a symbole są przechowywane w **bibliotekach** (`.tclib`)

## Zanim zaczniesz
{: #before-you-start}

Na tej stronie zakładamy, że masz już otwartą bibliotekę do edycji. Sposób
otwierania lub tworzenia biblioteki zależy od tego, czy używasz TinyCAD Web, czy
aplikacji desktopowej, dlatego zacznij od strony [Własne biblioteki symboli](../Custom-symbol-libraries/).

Jeśli szukasz informacji o przeglądaniu i umieszczaniu symboli, a nie o ich edytowaniu, zobacz [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/).

## Otwieranie lub tworzenie symbolu
{: #open-or-create-the-symbol}

1. Otwórz bibliotekę.
2. Aby edytować istniejący symbol, kliknij go na liście symboli biblioteki.
3. Aby utworzyć nowy symbol, kliknij przycisk `+` na liście symboli.
4. Wybrany lub nowy symbol zostanie wczytany na płótno edytora.

Następnie możesz modyfikować grafikę, wyprowadzenia i atrybuty symbolu.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Film instruktażowy przedstawiający edytowanie biblioteki."
%}


## Rysowanie kształtu symbolu (grafiki)
{: #drawing-the-symbol-shape-graphics}

Użyj standardowych narzędzi rysowania, aby utworzyć obrys symbolu:

- linie/polilinie do rysowania krawędzi korpusu,
- prostokąty/elipsy/łuki do rysowania typowych obrysów obudów,
- tekst do dodawania opcjonalnych oznaczeń wewnętrznych.

Zadbaj o czytelność symbolu przy standardowym powiększeniu schematu. Proste kształty zwykle sprawdzają się
lepiej niż bardzo ozdobne ilustracje.

## Dodawanie wyprowadzeń
{: #adding-pins}

Wyprowadzenia to jedyna elektrycznie aktywna część symbolu.

Dla każdego wyprowadzenia ustaw:

- **Numer wyprowadzenia** (wymagany i unikatowy w obrębie elementu),
- **Nazwę wyprowadzenia** (opcjonalną, ale zdecydowanie zalecaną),
- **Typ elektryczny** (wymagany do prawidłowego działania DRC),
- **Styl/kształt wyprowadzenia** (wygląd),
- **Widoczność** tekstu nazwy/numeru wyprowadzenia, zależnie od potrzeb.

Umieszczaj wyprowadzenia dokładnie na siatce, aby prowadzenie przewodów na schemacie było proste.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Film instruktażowy przedstawiający dodawanie wyprowadzeń."
%}


## Panel wyprowadzeń
{: #pin-panel}

Możesz edytować wyprowadzenia w panelu **Pin** w obszarze **dolnego panelu**.

Zmiany w panelu Pin są wprowadzane **na żywo**: każda zmiana pola natychmiast
wywołuje działanie aktualizujące wyprowadzenie (nie ma osobnego kroku OK/Zastosuj).

Sekcje panelu Pin:

1. **Nazwa**
	- Pole wyboru Show (Pokaż) (`show_name`)
	- Pole tekstowe Name (Nazwa) (`name`)
	- Pole wyboru Centre on pin (Wyśrodkuj względem wyprowadzenia) (`centre_name`)
2. **Numer**
	- Pole wyboru Show (Pokaż) (`show_number`)
	- Pole tekstowe Number (Numer) (`number`)
	- Pole numeryczne Offset (Przesunięcie) (`number_pos`)
3. **Typ**
	- Lista rozwijana Shape (Kształt) (`which`)
	- Lista rozwijana Electrical (Typ elektryczny) (`elec`)
	- Pole numeryczne Length (Długość) (`length`, zakres w interfejsie: 5..50)

Uwagi:

- Kształt określa wygląd symbolu oraz niektóre specjalne efekty wizualne.
- Zarówno kształt `Cross`, jak i typ elektryczny `Not Connected` rysują znacznik krzyżyka.
- Style kształtu `Power` i `Hidden` są renderowane z użyciem kolorów ukrytych wyprowadzeń.

## Typy elektryczne wyprowadzeń i działanie DRC
{: #pin-electrical-types-and-drc-behavior}

Wybór prawidłowego typu elektrycznego jest niezbędny. DRC używa tych typów do wykrywania
błędów połączeń.

Bieżące wartości w kodzie źródłowym TinyCAD v4 (`elec`):

- `0` Wejście
- `1` Wyjście
- `2` Trójstanowe
- `3` Otwarty kolektor
- `4` Pasywne
- `5` Wejście/Wyjście
- `6` Niepodłączone
- `7` Dowolne
- `8` Nieokreślone
- `9` Wejście zasilania
- `10` Wyjście zasilania
- `11` Otwarty emiter

Ogólne wskazówki:

- Oznacz rzeczywiste sygnały sterujące jako **Wyjście**.
- Sygnały wyłącznie odbierające oznacz jako **Wejście**.
- Używaj typów **Wejście zasilania/Wyjście zasilania**, gdy semantyka sterowania zasilaniem ma znaczenie dla DRC.
- Używaj typu **Niepodłączone** tylko w przypadku wyprowadzeń, które celowo mają pozostać niepodłączone.
- Używaj typów **Dowolne**/**Nieokreślone** ostrożnie i konsekwentnie w całej bibliotece.

Praktyczne konsekwencje dla DRC:

- Nieprawidłowe typy wyprowadzeń mogą powodować fałszywe błędy DRC (lub ukrywać rzeczywiste błędy).
- Nazwy wyprowadzeń zasilania muszą odpowiadać zamierzonym nazwom zasilania, aby zapewnić automatyczne działanie.

## Wyprowadzenia zasilania i ukryte
{: #power-and-hidden-pins}

Wyprowadzenia zasilania i ukryte są widoczne podczas edytowania symbolu, ale zwykle
są ukrywane po umieszczeniu symbolu na rysunku.

W przypadku **wyprowadzeń zasilania**:

- Nazwa wyprowadzenia jest nazwą sieci zasilającej.
- Połączenie jest nawiązywane automatycznie, gdy nazwy zasilania są zgodne.
- Na widoku umieszczonego symbolu przewody zwykle nie są rysowane bezpośrednio do tych ukrytych wyprowadzeń zasilania.

W przypadku **ukrytych wyprowadzeń**:

- Nadal są aktywne elektrycznie.
- Używaj ich, gdy chcesz samodzielnie narysować kształt wyprowadzenia i jego etykiety.

## Symbole wieloczęściowe (części w obudowie)
{: #multi-part-symbols-parts-per-package}

TinyCAD obsługuje elementy z wieloma jednostkami logicznymi w jednej obudowie (na
przykład bramki poczwórne).

Stosuje się dwa rodzaje symboli wieloczęściowych:

1. **Jednorodne** symbole wieloczęściowe:
	 - części mają ten sam obrys,
	 - zazwyczaj różnią się tylko numerami wyprowadzeń.
2. **Niejednorodne** symbole wieloczęściowe:
	 - części mogą mieć różne obrysy,
	 - części mogą mieć również różne zestawy/funkcje wyprowadzeń.

Używaj wariantu jednorodnego, gdy części są wymienne; wariantu niejednorodnego używaj, gdy każda część
pełni odrębną funkcję.

### Przebieg pracy z symbolami wieloczęściowymi
{: #multi-part-workflow}

1. Najpierw zdecyduj, czy symbol ma być jednorodny, czy niejednorodny.
2. Ustaw liczbę części w obudowie.

W przypadku części jednorodnych:
- Pierwsza część określa kształt symbolu i rozmieszczenie wyprowadzeń

W przypadku części niejednorodnych:
- Możesz narysować inny kształt dla każdej części

## Atrybuty i właściwości symbolu
{: #symbol-attributes-and-properties}

Atrybuty symbolu możesz edytować w panelu **Symbol** w **dolnym panelu**.

Oprócz grafiki i wyprowadzeń dokładnie zdefiniuj atrybuty symbolu:

- Główna nazwa symbolu (oraz aliasy, jeśli są używane),
- Domyślny format **Ref** (na przykład `U?`, `R?`, `C?`),
- Domyślna **Nazwa/Wartość**,
- Dodatkowe atrybuty/parametry (na przykład obudowa/footprint, pola modelu symulacyjnego
	lub metadane specyficzne dla projektu).

## Ustawianie modelu SPICE
{: #set-a-spice-model}

Wybierz symbol w edytowalnej bibliotece i otwórz jego kartę **SPICE**. Wybierz **Bundled (Dołączone) → Find SPICE model… (Znajdź model SPICE…)**, aby połączyć model i zweryfikować mapowanie wyprowadzeń, albo **Custom (Własne)**, aby edytować szablon instancji i tekst modelu. Zapisz bibliotekę, aby zastosować ustawienie domyślne do przyszłych wystąpień symbolu. Informacje o wyborze modelu, jego wyborze i własnych kopiach znajdziesz na stronie [Dołączone modele SPICE](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy).

## Zapisywanie, duplikowanie, zmiana nazwy i usuwanie
{: #save-duplicate-rename-delete}

Typowe działania związane z zarządzaniem symbolami podczas edytowania biblioteki:

- **Zapisz/zaktualizuj** bieżący symbol, aby zapisać zmiany.
- **Duplikuj**, aby utworzyć warianty (zalecane zamiast destrukcyjnego edytowania symbolu bazowego).
- **Zmień nazwę** podczas porządkowania nazewnictwa.
- **Usuń** przestarzałe symbole (cofnij działanie, jeśli symbol został usunięty przypadkowo).

Duplikuj symbole, aby tworzyć warianty obudowy/wartości, które mają tę samą grafikę, ale różnią się
ustawieniami domyślnymi.

## Lista kontrolna walidacji symbolu przed publikacją
{: #validation-checklist-before-publishing-a-symbol}

Przed szerszym użyciem symbolu sprawdź, czy:

1. Wyprowadzenia leżą na siatce i można do nich łatwo poprowadzić przewody.
2. Numery wyprowadzeń są kompletne i unikatowe dla każdej części.
3. Wszystkie wyprowadzenia mają prawidłowo ustawione typy elektryczne.
4. Działanie wyprowadzeń zasilania/ukrytych jest zgodne z zamierzeniami.
5. Konfiguracja wieloczęściowa (jeśli występuje) jest prawidłowa.
6. Domyślne nazwa i oznaczenie są sensowne.
7. Symbol jest czytelny przy standardowym powiększeniu rysunku.

Następnie umieść symbol na testowym schemacie i uruchom DRC.

## Wskazówki dotyczące rozwiązywania problemów
{: #troubleshooting-tips}

- **Przewody nie łączą się z symbolem:** sprawdź położenie końcówek wyprowadzeń i
	ich wyrównanie do siatki.
- **Nieoczekiwane błędy DRC:** sprawdź typ elektryczny każdego wyprowadzenia.
- **Nieprawidłowe działanie części symbolu wieloczęściowego:** sprawdź ponownie wybór części i
	numerację wyprowadzeń dla każdej części.
- **Brak automatycznego połączenia zasilania:** sprawdź, czy nazwy wyprowadzeń zasilania odpowiadają zamierzonym nazwom
	sieci.

## Powiązane strony
{: #related-pages}

- [Własne biblioteki symboli](../Custom-symbol-libraries/)
- [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/)
- [Symbole](../Symbols/)
- [Sprawdzanie reguł projektowych](../Design-Rules-Check/)

- Wróć do [Symbole i biblioteki](../Symbols-and-Libraries/)
- Wróć do [zawartości v4](../CONTENTS/)
