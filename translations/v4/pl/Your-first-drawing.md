---
layout: default
---
# Twój pierwszy rysunek
{: #your-first-drawing}

Ta strona przeprowadzi Cię przez etapy tworzenia pierwszego schematu obwodu w TinyCAD.

Na najprostszym poziomie rysunek TinyCAD to zbiór symboli połączonych
przewodami. W tym przykładzie umieścisz kilka symboli, a następnie połączysz je przewodami.

## Przykładowy obwód
{: #example-circuit}

Oto prosty obwód do narysowania:

<img src="/v4/Images/media/image1.png" alt="Simple battery, resistor, and LED circuit used in the tutorial" style="width: 2.13542in; height: 1.13542in;" />

<p>
	<a href="/v4/examples/First%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Pobierz
	</a>
</p>


## Przewodnik wideo
{: #video-walkthrough}

{% include video-player.html
	src="/v4/Images/video/Video 2.mp4"
	width=1618
	height=922
	caption="Film instruktażowy pokazujący, jak edytować i zmieniać położenie tekstu symbolu."
%}

# Przewodnik krok po kroku
{: #step-by-step-guide}

## Biblioteki symboli
{: #symbol-libraries}

1. Wpisz `battery` w polu wyszukiwania.
2. Wybierz **Multi Cell Battery**.
3. Przeciągnij symbol z panelu symboli na rysunek.

Teraz umieść rezystor i diodę LED.

Użyj przycisków obracania/odwracania na pasku narzędzi, aby ustawić symbole:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Jeśli popełnisz błąd, użyj poleceń Cofnij/Ponów (Undo/Redo):

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Twój rysunek powinien wyglądać podobnie do tego:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

## Łączenie obwodu przewodami
{: #wiring-up-a-circuit}

1. Wybierz narzędzie **Wire** (Przewód).
2. Kliknij zacisk baterii, aby rozpocząć rysowanie przewodu.
3. Przesuń wskaźnik do zacisku rezystora i kliknij ponownie, aby umieścić przewód.

Przewody przyciągają się do prawidłowych punktów połączeń symboli. Czerwone kółko wskazuje
miejsce przyciągania.

Wskazówka: naciśnij `W` na klawiaturze, aby szybko ponownie włączyć tryb rysowania przewodów.

Po połączeniu przewodami rysunek powinien wyglądać podobnie do tego:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Opisywanie rysunku
{: #annotating-the-drawing}

Symbole wymagają wartości i oznaczeń elementów. W TinyCAD są to zazwyczaj pola
**Name** (Nazwa) i **Ref** (Oznaczenie) symbolu.

1. Kliknij baterię.
2. Przejdź do panelu **Symbol** na dole.
3. Zmień `BATTERY_2` na `9V`.
4. Zmień oznaczenie `Z?` na `B1`.

Powtórz te czynności dla pozostałych elementów:

- Rezystor: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Jeśli nazwa lub oznaczenie są ukryte, użyj pól wyboru, aby wyświetlić lub ukryć tekst
na rysunku.

## Wczytywanie i zapisywanie
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Pliki lokalne w przeglądarce
{: #browser-local-files}

Aby zapisać rysunek, użyj przycisków „Save As” (Zapisz jako) lub „Save” (Zapisz) na pasku narzędzi:

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />


### Chmura w przeglądarce
{: #browser-cloud-storage}

Twój pierwszy rysunek jest gotowy. Aby zmienić jego nazwę:

1. Kliknij nazwę rysunku u góry (na przykład `tCad1.dsn`).
2. Zmień nazwę na `First Drawing.dsn`.
3. Naciśnij Enter.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Połącz Google Drive, Microsoft OneDrive lub Dropbox z menu konta, a następnie użyj ikony **Save** (Zapisz). OneDrive i Dropbox zapisują pliki w folderze aplikacji TinyCAD. Użyj **File → Open** (Plik → Otwórz) lub **Open Recent** (Ostatnio otwierane), aby ponownie otworzyć rysunek. Zobacz [Przechowywanie w chmurze](../Cloud-storage/), aby dowiedzieć się więcej o uprawnieniach i folderach projektów.

Po zalogowaniu się do Google Drive w TinyCAD i udzieleniu uprawnień do integracji z menu możesz użyć opcji **Open with TinyCAD** (Otwórz za pomocą TinyCAD) bezpośrednio w Drive.

Aby ponownie wczytać rysunek z Google Drive:

1. Otwórz <https://drive.google.com/drive/>.
2. Znajdź rysunek.
3. Kliknij go prawym przyciskiem myszy i wybierz **Open with -> TinyCAD** (Otwórz za pomocą -> TinyCAD).

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Możesz także zmieniać nazwy projektów TinyCAD na Google Drive i je usuwać.

### Aplikacja komputerowa
{: #desktop-app}

Twój pierwszy rysunek jest gotowy. Aby zapisać go w aplikacji komputerowej:

1. Otwórz **File -> Save As** (Plik -> Zapisz jako).
2. Wybierz folder na komputerze.
3. Zapisz rysunek jako `First Drawing.dsn`.

Aby wczytać go ponownie później:

1. Otwórz **File -> Open** (Plik -> Otwórz).
2. Przejdź do `First Drawing.dsn`.
3. Wybierz plik i otwórz go.

Wersja TinyCAD na komputer używa tego samego formatu `.dsn` co TinyCAD w przeglądarce. Możesz
pobrać rysunek z Google Drive i otworzyć go w aplikacji komputerowej.

Podobnie możesz używać rysunków utworzonych w komputerowej wersji TinyCAD
w wersji działającej w przeglądarce.

</div>

## Dalsza lektura
{: #further-reading}

Aby dowiedzieć się więcej o symbolach niestandardowych i bibliotekach, przejdź do
[Własne biblioteki symboli](../Custom-symbol-libraries/).

- Wróć do [Rysowanie](../User-guide/)
- Wróć do [spisu treści v4](../CONTENTS/)
