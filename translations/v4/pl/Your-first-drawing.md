---
layout: default
---
# Narysuj swój pierwszy obwód
{: #draw-your-first-circuit}

Połącz baterię, rezystor i diodę LED. Następnie sprawdź połączenia i zapisz rysunek jako plik PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>Gotowy obwód</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Pobierz przykład (.dsn)</a>
  </div>
</div>

## Umieść elementy
{: #place-the-components}
{: #symbol-libraries}

1. Na stronie powitalnej wybierz **Nowy rysunek**.
2. W wyszukiwarce symboli wyszukaj **battery**. Przeciągnij **Multi Cell Battery** na arkusz.
3. Wyszukaj **resistor** i **LED**. Umieść po jednym z każdego elementu, a następnie naciśnij <kbd>Esc</kbd>.

<details markdown="1">
<summary>Obracanie, odbijanie lub zmiana położenia elementu</summary>

Zobacz [wyszukiwanie elementów](../Symbols/), jeśli brakuje części.

Użyj przycisków obracania/odbijania na pasku narzędzi, aby ustawić symbole:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Jeśli popełnisz błąd, użyj poleceń Cofnij/Ponów:

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Twój rysunek powinien wyglądać podobnie do tego:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Połącz obwód przewodami
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Wybierz narzędzie **Przewód**.
2. Kliknij zacisk baterii, aby rozpocząć prowadzenie przewodu.
3. Przejdź do zacisku rezystora i kliknij ponownie, aby umieścić przewód.
4. Połącz drugi zacisk rezystora z jednym wyprowadzeniem diody LED. Pozostałe wyprowadzenie LED połącz z wolnym zaciskiem baterii. Zachowaj orientację z przykładu.
5. Naciśnij **Esc**, aby zakończyć prowadzenie przewodów.

Przewody przyciągają się do prawidłowych punktów połączeń symboli. Czerwone kółko wskazuje punkt
przyciągania.

Wskazówka: naciśnij `W` na klawiaturze, aby szybko ponownie włączyć tryb prowadzenia przewodów.

Po wykonaniu połączeń obwód powinien wyglądać podobnie do tego:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Ustaw wartości i oznaczenia
{: #set-values-and-references}
{: #annotating-the-drawing}

Symbole wymagają wartości elementów i oznaczeń. W TinyCAD są to zazwyczaj pola
symbolu **Name** i **Ref**.

1. Kliknij baterię.
2. Przejdź do panelu **Symbol** na dole.
3. Zmień `BATTERY_2` na `9V`.
4. Zmień oznaczenie na `B1`. Biblioteka Analog rozpoczyna numerację od `B?`.

Powtórz dla pozostałych elementów:

- Rezystor: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Jeśli nazwa/oznaczenie są ukryte, użyj pól wyboru, aby wyświetlić lub ukryć tekst
na rysunku.

## Instruktaż wideo
{: #video-walkthrough}

W filmie użyto biblioteki Analog i funkcji [Połączenie punkt-punkt](../Wires/#auto-routing), aby automatycznie poprowadzić każde połączenie. W Twojej bibliotece nazwy symboli mogą być inne.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Umieść i połącz B1, R1 oraz D1, sprawdź wszystkie trzy węzły, otwórz ponownie pobrany rysunek i wyeksportuj go do PDF." %}

## Sprawdź trzy połączenia
{: #check-the-three-connections}

Wyczyść zaznaczenie. W dolnym panelu przełącz **Symbole** na [Listę połączeń](../Netlist-Editor/). Sprawdź, czy widoczne są trzy oddzielne połączenia. Najedź kursorem na każdy wiersz i obserwuj podświetlenie.

| Połączenie | Oczekiwane elementy |
| --- | --- |
| Bateria z rezystorem | B1 i R1 |
| Rezystor z LED | R1 i D1 |
| LED z powrotem do baterii | D1 i B1 |

Jeśli brakuje pary elementów lub wszystkie trzy są połączone jednym przewodem, [sprawdź końce przewodów](../Connection-problems/). W wersji Desktop możesz również [uruchomić kontrolę reguł projektowych](../Design-Rules-Check/).

## Wczytywanie i zapisywanie
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Pliki lokalne w przeglądarce
{: #browser-local-files}

Wybierz **Zapisz jako** lub **Zapisz** na pasku narzędzi. Jeśli pojawi się prośba, wpisz **First Drawing** i zachowaj rozszerzenie sugerowane przez TinyCAD. Jeśli przeglądarka pobierze kopię, sprawdź nazwę pliku w folderze Pobrane. W filmie pobrana kopia jest ponownie otwierana jako **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Chmurowy magazyn w przeglądarce
{: #browser-cloud-storage}

Twój pierwszy rysunek jest gotowy. Aby zmienić jego nazwę:

1. Kliknij nazwę rysunku u góry (na przykład `tCad1.dsn`).
2. Zmień nazwę na `First Drawing.dsn`.
3. Naciśnij Enter.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Połącz Google Drive, Microsoft OneDrive lub Dropbox z poziomu menu konta, a następnie użyj ikony **Zapisz**. OneDrive i Dropbox zapisują pliki w folderze aplikacji TinyCAD. Użyj **Plik → Otwórz** lub **Ostatnio otwierane**, aby ponownie otworzyć rysunek. Zobacz [Chmurowy magazyn](../Cloud-storage/), aby dowiedzieć się więcej o uprawnieniach i folderach projektów.

Po zalogowaniu się do Google Drive w TinyCAD i udzieleniu uprawnień do integracji menu możesz użyć polecenia **Otwórz za pomocą TinyCAD** bezpośrednio w Drive.

Aby ponownie wczytać rysunek z Google Drive:

1. Otwórz <https://drive.google.com/drive/>.
2. Znajdź rysunek.
3. Kliknij go prawym przyciskiem myszy i wybierz **Otwórz za pomocą → TinyCAD**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Możesz również zmieniać nazwy projektów TinyCAD i usuwać je z Google Drive.

### Aplikacja Desktop
{: #desktop-app}

Twój pierwszy rysunek jest gotowy. Aby zapisać go w aplikacji desktopowej:

1. Otwórz **Plik → Zapisz jako**.
2. Wybierz folder na komputerze.
3. Zapisz rysunek jako `First Drawing.dsn`.

Aby później ponownie go wczytać:

1. Otwórz **Plik → Otwórz**.
2. Przejdź do `First Drawing.dsn`.
3. Wybierz plik i otwórz go.

TinyCAD Desktop i TinyCAD Web otwierają ten sam plik .dsn. Możesz pobrać kopię z chmurowego magazynu i otworzyć ją na komputerze.

</div>

## Otwórz ponownie rysunek i utwórz plik PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [Otwórz ponownie zapisaną kopię](../Save-and-share/) i sprawdź, czy B1, R1 i D1 nadal mają ustawione wartości.
2. Wybierz **Plik → Eksportuj → Eksportuj do PDF**. W przeglądarce użyj przeglądarki plików PDF, aby zapisać kopię.
3. Otwórz plik PDF. Sprawdź, czy wszystkie trzy wartości są czytelne i czy obwód mieści się na stronie. W razie potrzeby [zmień rozmiar strony](../Page-Size/) i ponownie wyeksportuj.

Zachowaj rysunek do edycji. Następnie [narysuj większy obwód](../User-guide/), [poznaj projekt](../Organising-designs/) lub [uruchom symulację z przygotowanym dzielnikiem](../First-simulation/).
