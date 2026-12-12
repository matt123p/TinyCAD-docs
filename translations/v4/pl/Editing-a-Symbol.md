---
layout: default
---
# Tworzenie lub edycja symbolu
{: #create-or-edit-a-symbol}

## Jak działają symbole w TinyCAD
{: #how-symbols-work-in-tinycad}

Narysuj obrys za pomocą standardowych narzędzi graficznych i dodaj **wyprowadzenia** w miejscach, w których powinny łączyć się przewody. Przewód lub element zasilania użyty jako grafika wewnątrz symbolu nie pełni żadnej funkcji elektrycznej. Symbol nie może zawierać innego symbolu.

Zapisz definicję w bibliotece **.tclib**, aby móc używać jej ponownie. Aby zmienić wartość na pojedynczym rysunku, [edytuj umieszczony komponent](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Generowanie symbolu komponentu**

Dołącz kartę katalogową i podaj dokładny typ obudowy. Poproś asystenta o narysowanie symbolu i opisanie jego wyprowadzeń, a następnie sprawdź ich układ przed podłączeniem przewodów.

[Połącz z asystentem AI ](../AI-Setup/)
[Utwórz symbol na podstawie karty katalogowej](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Zanim zaczniesz
{: #before-you-start}

Ta strona zakłada, że masz już otwartą bibliotekę do edycji. Sposób
otwierania lub tworzenia biblioteki zależy od tego, czy używasz TinyCAD Web, czy
aplikacji desktopowej, dlatego zacznij od strony [Niestandardowe biblioteki symboli](../Custom-symbol-libraries/).

Jeśli szukasz informacji o przeglądaniu i umieszczaniu symboli, a nie o ich edycji, zobacz stronę [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/).

## Otwieranie lub tworzenie symbolu
{: #open-or-create-the-symbol}

1. Otwórz bibliotekę.
2. Aby edytować istniejący symbol, kliknij go na liście symboli biblioteki.
3. Aby utworzyć nowy symbol, kliknij przycisk `+` na liście symboli.
4. Wybrany lub nowy symbol zostanie wczytany na obszar roboczy edytora.

Następnie możesz zmodyfikować grafikę, wyprowadzenia i atrybuty symbolu.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Samouczek wideo pokazujący, jak edytować bibliotekę."
%}

## Rysowanie kształtu symbolu (grafiki)
{: #drawing-the-symbol-shape-graphics}

Użyj standardowych narzędzi rysowania, aby utworzyć obrys symbolu:

- linie i polilinie do narysowania krawędzi obudowy,
- prostokąty, elipsy i łuki do narysowania typowych obrysów obudów,
- tekst do dodania opcjonalnych oznaczeń wewnętrznych.

Zadbaj o czytelność symbolu przy normalnym powiększeniu schematu. Proste kształty zwykle sprawdzają się
lepiej niż nadmiernie ozdobna grafika.

## Dodawanie wyprowadzeń
{: #adding-pins}

[Dodaj wyprowadzenia i ustaw ich typy elektryczne](../Symbol-pins/). Na przykład, tworząc na podstawie karty katalogowej symbol złącza dwustykowego, narysuj jego obrys, dodaj dwa wyprowadzenia pasywne na siatce i dopasuj ich numery do rysunku złącza. Wyraźnie oznacz wyprowadzenie 1, aby po umieszczeniu symbolu można było sprawdzić jego orientację.

## Symbole wieloczęściowe (części w obudowie)
{: #multi-part-symbols-parts-per-package}

W przypadku bramek lub wzmacniaczy współdzielących jedną obudowę [zdefiniuj części i sprawdź ich numerację](../Multi-part-symbols/).

## Atrybuty i właściwości symbolu
{: #symbol-attributes-and-properties}

Atrybuty symbolu możesz edytować w panelu **Symbol** w **dolnym panelu**.

Oprócz grafiki i wyprowadzeń dokładnie zdefiniuj atrybuty symbolu:

- główną nazwę symbolu (oraz aliasy, jeśli są używane),
- domyślny format **Ref** (na przykład `U?`, `R?`, `C?`),
- domyślną **nazwę/wartość**,
- dodatkowe atrybuty/parametry (na przykład obudowę/footprint, pola
	modelu symulacyjnego lub metadane specyficzne dla projektu).

## Ustawianie modelu SPICE
{: #set-a-spice-model}

Wybierz symbol w bibliotece przeznaczonej do edycji i otwórz jego kartę **SPICE**. Wybierz **Dołączone → Znajdź model SPICE…**, aby połączyć model i sprawdzić mapowanie wyprowadzeń, lub **Niestandardowe**, aby edytować szablon instancji i tekst modelu. Zapisz bibliotekę, aby zastosować wartość domyślną do przyszłych wystąpień symbolu. Zobacz stronę [Dołączone modele SPICE ](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy), gdzie opisano wybór modelu, jego wybieranie i kopie niestandardowe.

## Zapisywanie, duplikowanie, zmiana nazwy i usuwanie
{: #save-duplicate-rename-delete}

Typowe czynności zarządzania symbolami podczas edycji biblioteki:

- **Zapisz/zaktualizuj** bieżący symbol, aby zapisać zmiany.
- **Duplikuj**, aby utworzyć warianty (zalecane zamiast wprowadzania
	trwałych zmian w symbolu bazowym).
- **Zmień nazwę** podczas porządkowania nazewnictwa.
- **Usuń** nieaktualne symbole (cofnij operację, jeśli symbol został usunięty przypadkowo).

Duplikuj symbole, aby tworzyć warianty obudowy lub wartości, które mają tę samą grafikę, ale różnią się
wartościami domyślnymi.

## Lista kontrolna przed opublikowaniem symbolu
{: #validation-checklist-before-publishing-a-symbol}

Przed szerokim wykorzystaniem symbolu sprawdź, czy:

1. Wyprowadzenia znajdują się na siatce i można je łatwo połączyć przewodami.
2. Numery wyprowadzeń są kompletne i unikatowe w obrębie każdej części.
3. Typy elektryczne wszystkich wyprowadzeń są ustawione poprawnie.
4. Zachowanie wyprowadzeń zasilania/ukrytych jest zgodne z zamierzeniem.
5. Konfiguracja wieloczęściowa (jeśli występuje) jest prawidłowa.
6. Domyślne nazwa i oznaczenie są odpowiednie.
7. Symbol jest czytelny przy normalnym powiększeniu rysunku.

Umieść symbol na testowym schemacie. W Desktop [uruchom kontrolę reguł projektowych](../Design-Rules-Check/).

## Wskazówki dotyczące rozwiązywania problemów
{: #troubleshooting-tips}

- **Przewody nie łączą się z symbolem:** sprawdź położenie końcówek wyprowadzeń i
	ich wyrównanie względem siatki.
- **Nieoczekiwane błędy DRC:** sprawdź typ elektryczny każdego wyprowadzenia.
- **Nieprawidłowe działanie części symboli wieloczęściowych:** ponownie sprawdź wybór części i numerację
	wyprowadzeń dla każdej części.
- **Brak automatycznego połączenia zasilania:** sprawdź, czy nazwy wyprowadzeń zasilania odpowiadają zamierzonym nazwom
	sieci.

## Powiązane strony
{: #related-pages}

- [Niestandardowe biblioteki symboli](../Custom-symbol-libraries/)
- [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/)
- [Symbole](../Symbols/)
- [Kontrola reguł projektowych](../Design-Rules-Check/)

[Umieść kopię testową](../Symbols/) na nowym rysunku. Porównaj wyprowadzenia w [widoku listy sieci](../Netlist-Editor/) z kartą katalogową przed udostępnieniem biblioteki.
