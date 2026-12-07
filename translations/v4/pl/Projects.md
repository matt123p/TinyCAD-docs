---
layout: default
---
# Projekty
{: #projects}

Tryb projektu przechowuje rysunki, biblioteki symboli i pliki pomocnicze w jednym folderze. Użyj panelu **Files**, aby je przeglądać, kart plików, aby przełączać się między otwartymi plikami, oraz **Hierarchy**, aby pracować ze schematami połączonymi.

Tryb projektu jest dostępny w **TinyCAD v4 Desktop** dla systemów Windows, macOS i Linux, w **TinyCAD Web z Google Drive, Microsoft OneDrive lub Dropbox**, a także w edycji Workspace opartej na systemie plików. Wersja Desktop zawiera również [system kontroli wersji Git](../Project-Source-Control/). Edycja przeglądarkowa korzystająca z plików lokalnych otwiera pojedyncze rysunki. Zobacz [Różnice między funkcjami](../Feature-Differences/).

## Kiedy używać projektu
{: #when-to-use-a-project}

- **Przechowuj projekt i materiały referencyjne razem.** Umieść schematy, karty katalogowe, tabele połączeń, notatki i eksporty w jednym folderze. Otwórz je obok rysunku podczas pracy.
- **Wykorzystuj ponownie układ w więcej niż jednym miejscu.** Umieść układ, taki jak zasilacz lub kanał wzmacniacza, na osobnym rysunku, a następnie wstaw go jako blok do schematu nadrzędnego. Zobacz [Projekty hierarchiczne](../Hierarchical-Designs/).
- **Śledź zmiany za pomocą Git.** Przeglądaj zmienione pliki, zatwierdzaj wersje i pracuj z gałęziami w panelu [Source Control](../Project-Source-Control/). Git jest opcjonalny.

W przypadku pojedynczego rysunku możesz użyć polecenia **File → Open**. Jeśli potrzebujesz jedynie więcej miejsca w obrębie tego rysunku, dodaj [więcej arkuszy](../Multiple-Sheet-Drawings/) do tego samego pliku.

## Otwieranie, przełączanie lub zamykanie projektu
{: #open-switch-or-close-a-project}

### Wersja Desktop
{: #desktop}

Utwórz osobny folder w menedżerze plików albo wybierz istniejący folder. W TinyCAD wybierz **File → Open Project Folder…**, a następnie wskaż folder. Jeśli projekt zawiera już plik `.tcproject`, możesz również otworzyć go z poziomu menedżera plików.

### Chmurowe dyski w przeglądarce
{: #browser-cloud-storage}

Wybierz **File → Open project…**, a następnie wybierz dostawcę w selektorze projektów. Jeśli musisz się zalogować, użyj przycisku **Connect to** danego dostawcy w selektorze. Zobacz [Magazyn w chmurze](../Cloud-storage/), aby dowiedzieć się więcej o uprawnieniach konta, przełączaniu i prywatności.

Okno dialogowe wyświetla kwalifikujące się foldery najwyższego poziomu w dostępnej pamięci wybranego dostawcy: **My Drive** w Google Drive albo folder aplikacji TinyCAD w OneDrive i Dropbox. Projekt może zawierać podfoldery, które można przeglądać w panelu **Files** po otwarciu projektu.

- **Otwórz istniejący projekt.** Wybierz folder i kliknij **Open project** albo kliknij folder dwukrotnie.
- **Utwórz projekt.** Kliknij **New project**, wpisz nazwę i wybierz **Create and open**. TinyCAD tworzy folder bezpośrednio w dostępnym folderze głównym wybranego dostawcy.
- **Usuń projekt.** Najedź kursorem na wiersz folderu lub zaznacz go za pomocą klawiatury, a następnie wybierz ikonę kosza. Lista folderów zostanie zastąpiona widokiem potwierdzenia. Wpisz dokładnie nazwę projektu i wybierz **Move to Trash**, aby przenieść folder i jego zawartość do obszaru usuniętych elementów dostawcy. Użyj przycisku **Back**, aby wrócić do listy. Przed usunięciem zamknij bieżący projekt.

Drive przyznaje TinyCAD dostęp do poszczególnych elementów. Selektor projektów i drzewo plików pokazują elementy, do których TinyCAD ma dostęp, w tym pliki utworzone przez TinyCAD. Aby przenieść istniejący zestaw rysunków do nowego projektu na Drive, pobierz pliki na komputer i upuść je w panelu **Files**. Zobacz [ograniczenia dostępu do chmury](../Cloud-storage/#which-files-can-tinycad-access).

### Wersja Workspace
{: #workspace-edition}

Projekty Workspace korzystają ze skonfigurowanego systemu plików serwera, a nie z połączenia z Google Drive, OneDrive ani Dropbox. Otwórz lub utwórz folder projektu za pomocą selektora projektów Workspace.

Użyj menu **Settings** na pasku narzędzi, aby wybrać **At startup, reopen the recent project** albo **At startup, open a blank design**.

### Powrót do projektu
{: #return-to-a-project}

W panelu **Files** wybierz istniejący rysunek albo użyj **New File → Schematic (.dsn)**, aby rozpocząć nowy. Użyj opcji **Recent projects** na stronie powitalnej lub w menu **File**, aby ponownie otworzyć projekt. Rysunki otwierane w projekcie są reprezentowane na tych listach przez projekt. Na stronie powitalnej i w menu File są również wymienione ostatnio otwierane rysunki autonomiczne. W trybie projektu możesz użyć polecenia **Open Project Folder…** na lewym pasku narzędzi, aby przełączyć projekty.

Polecenie **File → Open** pozostaje dostępne, gdy projekt jest otwarty. Pliki należące do projektu otwierają się z jego kartami; pliki spoza projektu otwierają się w osobnym oknie TinyCAD lub karcie przeglądarki, bez zamykania projektu. Polecenie **Open Recent** działa według tej samej zasady w wersjach przeglądarkowej, Desktop i Workspace.

Przed otwarciem innego folderu projektu zapisz lub zamknij pliki z niezapisanymi zmianami. TinyCAD blokuje przełączanie, gdy otwarta jest niezapisana praca. Po pomyślnym przełączeniu poprzednie pliki zostaną zamknięte, a karty nowego projektu zostaną przywrócone, jeśli był on już wcześniej otwierany.

Użyj polecenia **Close project** na lewym pasku narzędzi, aby wrócić do edytora pojedynczego rysunku. Przed zamknięciem projektu zapisz pliki, które chcesz zachować.

### Przewodnik wideo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Otwórz dołączony wzmacniacz jako projekt, przełączaj się między jego schematem a plikiem README, a następnie zamknij projekt." %}


## Przestrzeń robocza projektu
{: #the-project-workspace}

![TinyCAD Desktop z drzewem plików projektu po lewej stronie oraz kartami plików wzmacniacza i README nad edytorem](/v4/Images/projects/workspace.png)

*Panel Files wyświetla całą zawartość folderu projektu. Karty u góry pokazują aktualnie otwarte pliki.*

Lewy pasek narzędzi umożliwia przełączanie między tymi widokami.

| Przycisk | Co otwiera |
| --- | --- |
| **Files** | Drzewo folderu projektu |
| **Git** | [Source Control](../Project-Source-Control/) w wersji Desktop |
| **Libraries** | Przeglądarkę bibliotek symboli, w tym niestandardowe biblioteki projektu |
| **Hierarchy** | [Hierarchię](../Hierarchical-Designs/) aktywnego rysunku oraz selektor **Child Design files**. Użyj przycisku **+** w nagłówku selektora, aby [dodać arkusz symboli](../Hierarchical-Designs/#create-a-child-drawing). |

Karty plików nad edytorem służą do przełączania między otwartymi plikami. Karty arkuszy pod schematem służą do przełączania między arkuszami w obrębie danego pliku. Kropka na karcie pliku oznacza, że zawiera on niezapisane zmiany. Polecenie **Save** zapisuje aktywny plik. Użyj polecenia **Save All** po prawej stronie kart plików, aby zapisać zmiany we wszystkich otwartych plikach projektu.

## Panel Files
{: #files-panel}

Rozwijaj foldery za pomocą strzałek obok ich nazw. Kliknij plik, aby wyświetlić jego podgląd. Podgląd może zostać zastąpiony innym, dopóki nie edytujesz pliku lub nie klikniesz go dwukrotnie, aby pozostawić jego kartę otwartą. Kliknij kartę prawym przyciskiem myszy, aby wyświetlić polecenia, takie jak **Pin**, **Close All but This** i **Close All**.

- Polecenie **New File** tworzy schemat, bibliotekę symboli, plik tekstowy lub inny obsługiwany typ pliku. **New Folder** tworzy podfolder.
- Kliknij plik lub folder prawym przyciskiem myszy, aby wyświetlić polecenia, takie jak **Rename**, **Cut**, **Copy**, **Paste** i **Delete**. W wersji Desktop użyj polecenia **Reveal in File Explorer**, **Reveal in Finder** lub **Reveal in File Manager**, aby otworzyć lokalizację elementu. W przypadku chmurowych dysków w przeglądarce kliknij plik prawym przyciskiem myszy i wybierz **Download**, aby zapisać jego kopię lokalną.
- Otwieraj pliki PDF i obrazy obok rysunku jako materiały referencyjne. Pliki Markdown mają karty **Preview** i **Source**. Pliki CSV otwierają się w widoku **Table** i mają kartę **Text** do edycji.
- Użyj polecenia **Refresh files**, jeśli drzewo nie wykryło zmiany wprowadzonej poza TinyCAD.

### Dodawanie plików metodą przeciągania i upuszczania
{: #add-files-by-dragging-and-dropping}

1. Otwórz projekt i wybierz **Files** na jego lewym pasku narzędzi.
2. W menedżerze plików na komputerze wybierz jeden lub więcej plików.
3. Upuść je na wierszu folderu, aby skopiować je do tego folderu, albo na pustym obszarze panelu **Files**, aby skopiować je do folderu projektu najwyższego poziomu. Miejsce docelowe zostanie podświetlone podczas przeciągania nad nim.

TinyCAD pozostawia oryginalne pliki na miejscu. Aby skopiować zawartość folderu lokalnego, najpierw utwórz miejsce docelowe w panelu **Files**, a następnie otwórz folder lokalny i przeciągnij jego pliki. Aby **przenieść** plik, który już znajduje się w projekcie, przeciągnij jego wiersz w panelu **Files** na folder docelowy.

## Generowanie zestawienia materiałów
{: #generate-a-bill-of-materials}

Wygeneruj [zestawienie materiałów](../Bill-Of-Materials/#project-mode) z aktywnego schematu, aby otworzyć osobną, niezapisaną kartę CSV. Zestawienie materiałów schematu nadrzędnego obejmuje elementy z połączonych rysunków. Zapisz plik CSV, aby zachować go w projekcie, i zapisz schemat, aby zachować ustawienia kolumn.

## Biblioteki projektu
{: #project-libraries}

Przechowuj współdzielone pliki `.tclib` w folderze projektu, aby można je było przenosić razem z rysunkami. W panelu **Files** kliknij bibliotekę prawym przyciskiem myszy i wybierz **Add to Custom Libraries**. Możesz też otworzyć **Libraries → My Libraries** i użyć polecenia dodawania biblioteki. Selektor plików rozpoczyna przeglądanie od folderu projektu.

TinyCAD zapisuje listę niestandardowych bibliotek projektu w pliku `.tcproject`. Zapisuje listę początkową przy pierwszej edycji projektu, a zmiany zapisuje po jawnym dodaniu lub usunięciu biblioteki. Biblioteki znajdujące się w projekcie są zapisywane przy użyciu ścieżek względnych, dlatego podczas udostępniania projektu zachowaj ten sam układ folderów. Zobacz [Biblioteki niestandardowe](../Custom-symbol-libraries/).
