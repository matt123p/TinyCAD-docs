---
layout: default
---
# Otwieranie folderu projektu
{: #open-a-project-folder}
{: #open-a-project-and-manage-files}

Trzymaj rysunki, biblioteki i karty katalogowe w jednym miejscu. Ponowne otwarcie projektu przywraca pliki, nad którymi pracujesz.

<div id="open-switch-or-close-a-project" class="manual-tabset" data-tabset="product-mode" data-modes="browser desktop workspace" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}
{: #browser-cloud-storage}

#### Otwieranie projektu z chmury
{: #open-a-cloud-project}

1. Wybierz **Plik → Otwórz projekt…**.
2. Wybierz Google Drive, OneDrive lub Dropbox. Jeśli pojawi się monit, wybierz **Połącz z** i zaloguj się.
3. Wybierz folder i kliknij **Otwórz projekt**. Aby zacząć od nowa, wybierz **Nowy projekt**, wpisz nazwę i kliknij **Utwórz i otwórz**.

<details markdown="1">
<summary>Które foldery TinyCAD może wyświetlać?</summary>

Okno dialogowe wyświetla kwalifikujące się foldery najwyższego poziomu w dostępnym magazynie wybranego dostawcy: **Mój dysk** w Google Drive albo folder aplikacji TinyCAD w OneDrive i Dropbox. Projekt może zawierać podfoldery; po otwarciu projektu możesz je przeglądać w sekcji **Pliki**.

Drive przyznaje TinyCAD dostęp do poszczególnych elementów. Selektor projektu i drzewo plików pokazują elementy dostępne dla TinyCAD, w tym pliki utworzone przez aplikację. Aby przenieść istniejący zestaw rysunków do nowego projektu Drive, pobierz pliki na komputer i upuść je w sekcji **Pliki**. Zobacz [ograniczenia dostępu do chmury](../Cloud-storage/#which-files-can-tinycad-access).

W przypadku pojedynczych plików lokalnych użyj polecenia **Plik → Otwórz**. Zobacz [przechowywanie w chmurze](../Cloud-storage/), aby poznać uprawnienia konta, przełączanie i kwestie prywatności.

</details>

<details markdown="1">
<summary>Przenoszenie projektu z chmury do kosza</summary>

Najpierw zamknij projekt. Najedź kursorem na wiersz folderu lub zaznacz go za pomocą klawiatury, a następnie wybierz ikonę kosza. Okno potwierdzenia zastąpi listę folderów. Wpisz dokładną nazwę projektu i wybierz **Przenieś do kosza**, aby przenieść folder i jego zawartość do obszaru usuniętych elementów dostawcy. Wybierz **Wstecz**, aby wrócić do listy.

</details>

### Aplikacja Desktop
{: #desktop-app}
{: #desktop}

#### Otwieranie projektu lokalnego
{: #open-a-local-project}

1. Utwórz dedykowany folder w menedżerze plików lub wybierz istniejący.
2. W TinyCAD wybierz **Plik → Otwórz folder projektu…** i wskaż folder.

Możesz też otworzyć istniejący plik **.tcproject** z poziomu menedżera plików. Wersja Desktop obsługuje projekty w systemach Windows, macOS i Linux.

### Workspace
{: #workspace}
{: #workspace-edition}

#### Otwieranie projektu Workspace
{: #open-a-workspace-project}

Projekty Workspace korzystają ze skonfigurowanego systemu plików serwera, a nie z połączenia z Google Drive, OneDrive ani Dropbox. Otwórz lub utwórz folder projektu za pomocą selektora projektów Workspace.

Użyj menu **Ustawienia** na pasku narzędzi, aby wybrać **Przy uruchomieniu otwórz ponownie ostatni projekt** lub **Przy uruchomieniu otwórz pusty projekt**.

</div>

## Praca z plikami projektu
{: #work-with-project-files}
{: #the-project-workspace}

Użyj sekcji **Pliki**, aby otworzyć rysunek. Karty nad edytorem służą do przełączania plików. Karty pod rysunkiem służą do przełączania arkuszy.

![TinyCAD Desktop z drzewem plików projektu po lewej stronie oraz kartami plików wzmacniacza i README nad edytorem](/v4/Images/projects/workspace.png)

*Sekcja Pliki zawiera listę wszystkich elementów w folderze projektu. Karty u góry pokazują aktualnie otwarte pliki.*

Lewy pasek narzędzi służy do przełączania tych widoków.

| Przycisk | Otwierany widok |
| --- | --- |
| **Pliki** | Drzewo folderów projektu |
| **Git** | [Kontrola wersji](../Project-Source-Control/) w wersji Desktop |
| **Biblioteki** | Przeglądarka bibliotek symboli, w tym niestandardowych bibliotek projektu |
| **Hierarchia** | [Hierarchia](../Hierarchical-Designs/) aktywnego rysunku oraz selektor **Pliki projektów podrzędnych**. Użyj **+** w nagłówku selektora, aby [dodać arkusz symbolu](../Hierarchical-Designs/#create-a-child-drawing). |

Kropka na karcie pliku oznacza niezapisane zmiany. Polecenie **Zapisz** zapisuje aktywny plik. Użyj polecenia **Zapisz wszystko** po prawej stronie kart plików, aby zapisać zmiany we wszystkich otwartych plikach projektu.

## Panel Pliki
{: #files-panel}

Rozwiń foldery za pomocą strzałek obok ich nazw. Kliknij plik, aby wyświetlić jego podgląd. Podgląd może zostać zastąpiony innym do momentu edycji pliku lub dwukrotnego kliknięcia go, aby pozostawić kartę otwartą. Kliknij kartę prawym przyciskiem myszy, aby wyświetlić polecenia takie jak **Przypnij**, **Zamknij pozostałe** i **Zamknij wszystkie**.

- Polecenie **Nowy plik** tworzy schemat, bibliotekę symboli, plik tekstowy lub inny obsługiwany typ pliku. **Nowy folder** tworzy podfolder.
- Kliknij plik lub folder prawym przyciskiem myszy, aby wyświetlić polecenia takie jak **Zmień nazwę**, **Wytnij**, **Kopiuj**, **Wklej** i **Usuń**. W wersji Desktop użyj polecenia **Pokaż w Eksploratorze plików**, **Pokaż w Finderze** lub **Pokaż w menedżerze plików**, aby otworzyć lokalizację elementu. W przeglądarce z magazynem w chmurze kliknij plik prawym przyciskiem myszy i wybierz **Pobierz**, aby zapisać jego kopię lokalną.
- Otwieraj pliki PDF i obrazy obok rysunku w celach referencyjnych. Pliki Markdown mają karty **Podgląd** i **Źródło**. Pliki CSV otwierają się w widoku **Tabela** i mają kartę **Tekst** do edycji.
- Użyj polecenia **Odśwież pliki**, jeśli drzewo nie uwzględniło zmiany wprowadzonej poza TinyCAD.

### Dodawanie plików metodą przeciągania i upuszczania
{: #add-files-by-dragging-and-dropping}

1. Otwórz projekt i wybierz **Pliki** na jego lewym pasku narzędzi.
2. W menedżerze plików komputera zaznacz jeden lub więcej plików.
3. Upuść je na wiersz folderu, aby skopiować je do tego folderu, albo w pustym miejscu panelu **Pliki**, aby skopiować je do folderu projektu najwyższego poziomu. Podczas przeciągania miejsce docelowe zostanie podświetlone.

TinyCAD pozostawia oryginalne pliki na miejscu. Aby skopiować zawartość lokalnego folderu, najpierw utwórz miejsce docelowe w sekcji **Pliki**, a następnie otwórz folder lokalny i przeciągnij jego pliki. Aby **przenieść** plik znajdujący się już w projekcie, przeciągnij jego wiersz w panelu **Pliki** do folderu docelowego.

## Przełączanie projektów, ponowne otwieranie lub zamykanie projektu
{: #switch-reopen-or-close-a-project}
{: #return-to-a-project}

W sekcji **Pliki** wybierz istniejący rysunek albo użyj polecenia **Nowy plik → Schemat (.dsn)**, aby rozpocząć nowy. Użyj sekcji **Ostatnie projekty** na stronie powitalnej lub w menu **Plik**, aby ponownie otworzyć projekt. Rysunki otwarte w ramach projektu są na tych listach reprezentowane przez projekt. Strona powitalna i menu Plik zawierają również listę ostatnio otwieranych samodzielnych rysunków. W trybie Project możesz użyć polecenia **Otwórz folder projektu…** na lewym pasku narzędzi, aby przełączyć projekty.

Polecenie **Plik → Otwórz** jest dostępne także wtedy, gdy projekt jest otwarty. Pliki z projektu otwierają się na jego kartach; pliki spoza projektu otwierają się w osobnym oknie TinyCAD lub karcie przeglądarki, nie zamykając projektu. Polecenie **Otwórz ostatnie** działa według tej samej zasady w wersjach przeglądarkowej, Desktop i Workspace.

Przed otwarciem innego folderu projektu zapisz lub zamknij pliki z niezapisanymi zmianami. TinyCAD blokuje przełączenie, gdy pozostaje otwarta niezapisana praca. Po pomyślnym przełączeniu poprzednie pliki zostaną zamknięte, a karty nowego projektu zostaną przywrócone, jeśli był już wcześniej otwierany.

Użyj polecenia **Zamknij projekt** na lewym pasku narzędzi, aby wrócić do edytora pojedynczego rysunku. Przed zamknięciem projektu zapisz pliki, które chcesz zachować.

### Przewodnik wideo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-workspace.mp4" poster="/v4/Images/projects/workspace.png" caption="Otwórz dołączony wzmacniacz jako projekt, przełączaj się między jego schematem a plikiem README, a następnie zamknij projekt." %}

## Generowanie zestawienia materiałów
{: #generate-a-bill-of-materials}

Utwórz [zestawienie materiałów](../Bill-Of-Materials/#project-mode) na podstawie aktywnego schematu, aby otworzyć osobną, niezapisaną kartę CSV. Zestawienie materiałów schematu nadrzędnego zawiera elementy z powiązanych rysunków. Zapisz plik CSV, aby zachować go w projekcie, oraz zapisz schemat, aby zachować ustawienia jego kolumn.

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Wyszukaj elementy i ceny do zestawienia materiałów**

Otwórz schemat zawierający elementy i poproś asystenta o wyszukanie ich cen. Zapisz każdy zmodyfikowany rysunek, a następnie wygeneruj zbiorcze zestawienie materiałów z rysunku nadrzędnego.

[Połącz z asystentem AI ](../AI-Setup/)
[Wyszukaj ceny elementów i wygeneruj zestawienie materiałów](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

## Biblioteki projektu
{: #project-libraries}

Przechowuj pliki `.tclib` w folderze projektu, aby można je było przenosić razem z rysunkami. W sekcji **Pliki** kliknij bibliotekę prawym przyciskiem myszy i wybierz **Dodaj do bibliotek niestandardowych**. Możesz też otworzyć **Biblioteki → Moje biblioteki** i użyć polecenia dodawania biblioteki. Selektor plików otworzy się w folderze projektu.

TinyCAD zapisuje listę bibliotek niestandardowych projektu w pliku `.tcproject`. Zapisuje listę początkową przy pierwszej edycji projektu, a zmiany zapisuje po jawnym dodaniu lub usunięciu biblioteki. Biblioteki znajdujące się w projekcie są zapisywane ze ścieżkami względnymi, dlatego podczas udostępniania projektu zachowaj ten sam układ folderów. Zobacz [Biblioteki niestandardowe](../Custom-symbol-libraries/).

## Kiedy używać projektu
{: #when-to-use-a-project}

- **Przechowuj projekt i materiały referencyjne razem.** Umieść schematy, karty katalogowe, tabele połączeń, notatki i pliki eksportu w jednym folderze. Otwieraj je obok rysunku podczas pracy.
- **Używaj tego samego układu w więcej niż jednym miejscu.** Umieść układ, taki jak zasilacz lub kanał wzmacniacza, na osobnym rysunku, a następnie wstaw go jako blok do schematu nadrzędnego. Zobacz [Projekty hierarchiczne](../Hierarchical-Designs/).
- **Przenoś istniejący projekt lub wysyłaj jego kopię.** [Zbierz rysunki i biblioteki, a następnie przetestuj kopię](../Share-projects/).
- **Śledź zmiany za pomocą Git.** Przeglądaj zmienione pliki, zatwierdzaj rewizje i pracuj z gałęziami w [panelu Kontrola wersji](../Project-Source-Control/). Git jest opcjonalny.

W przypadku pojedynczego rysunku możesz użyć polecenia **Plik → Otwórz**. Jeśli potrzebujesz jedynie więcej miejsca na tym rysunku, dodaj [więcej arkuszy](../Multiple-Sheet-Drawings/) do tego samego pliku.

[Porównaj pojedyncze rysunki, arkusze i projekty](../Organising-designs/) lub [porównaj wersje](../Feature-Differences/).
