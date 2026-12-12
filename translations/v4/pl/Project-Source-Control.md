---
layout: default
---
# Śledzenie zmian za pomocą Git
{: #track-changes-with-git}

Wybierz **Git** na lewym pasku narzędzi w [trybie Projektu](../Projects/), aby otworzyć **Kontrolę wersji**. Panel używa Git do śledzenia zmian w rzeczywistych plikach w folderze projektu. Aby korzystać z tych elementów sterujących, zainstaluj Git i dodaj go do ścieżki systemowej.

**Dostępność.** Panel **Git** jest dostępny w **TinyCAD v4 Desktop w trybie Projektu** w systemach Windows, macOS i Linux. TinyCAD Web i TinyCAD v3 nie mają zintegrowanego panelu Kontroli wersji. Git może również zarządzać zapisanymi lokalnymi plikami rysunków za pośrednictwem zewnętrznego klienta Git. Zobacz [Różnice między funkcjami](../Feature-Differences/).

![Panel Kontroli wersji obok schematu wzmacniacza z bieżącą gałęzią, zapisanymi zmianami i elementami sterującymi zatwierdzaniem](/v4/Images/projects/source-control.png)

*Panel pokazuje zapisane pliki w sekcji Zmiany, pliki przygotowane do zatwierdzenia w sekcji Przygotowane zmiany oraz bieżącą gałąź nad nimi.*

## Rozpocznij od istniejącego repozytorium lub utwórz nowe
{: #start-with-an-existing-repository-or-create-one}

- Otwórz folder projektu, który już znajduje się w repozytorium Git, aby zobaczyć jego bieżącą gałąź i zmiany.
- Wybierz **Zainicjuj repozytorium (Initialize Repository)**, aby rozpocząć śledzenie zmian w otwartym folderze projektu.
- Aby pracować z istniejącym zdalnym repozytorium, użyj **Akcje repozytorium → Sklonuj repozytorium… (Repository actions → Clone Repository…)**. Podaj źródło i nazwę nowego folderu, a następnie wybierz miejsce, w którym ma zostać utworzony. TinyCAD otworzy sklonowany folder w trybie Projektu.

## Przeglądanie zmian i ich zatwierdzanie
{: #review-and-commit-changes}

1. Zapisz pliki, które Git ma uwzględnić. Jeśli zmiany wprowadzono na kilku kartach, użyj polecenia **Zapisz wszystko (Save All)** lub **Zapisz otwarte pliki projektu (Save open project files)**.
2. W sekcji **Zmiany** użyj polecenia **Przygotuj (Stage)** obok pliku, aby uwzględnić go w następnym zatwierdzeniu. Użyj polecenia **Usuń z przygotowanych (Unstage)** w sekcji **Przygotowane zmiany**, aby wyłączyć plik z zatwierdzenia, zachowując zapisane zmiany.
3. Wpisz **Komunikat zatwierdzenia**, wybierz **Przejrzyj zatwierdzenie (Review Commit)**, sprawdź przygotowane pliki, a następnie wybierz **Zatwierdź (Commit)**.

Przygotowywanie i zatwierdzanie używa zapisanych wersji plików. Jeśli na karcie są dalsze zmiany, TinyCAD może ostrzec, że nie zostały jeszcze zapisane. Zatwierdzenie zapisuje migawkę przygotowanych plików w lokalnym repozytorium. Użyj polecenia **Wypchnij (Push)**, gdy chcesz wysłać zatwierdzenia do zdalnego repozytorium.

### Samouczek wideo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Przygotuj zapisaną zmianę w pliku README, przejrzyj listę przygotowanych plików i utwórz lokalne zatwierdzenie." %}

## Gałęzie, historia i zdalne repozytoria
{: #branches-history-and-remotes}

Wybierz **Bieżąca gałąź (Current branch)**, aby otworzyć **Gałęzie (Branches)**. **Graf gałęzi** pokazuje powiązania między historiami gałęzi. W sekcji **Gałęzie lokalne** wybierz gałąź i polecenie **Przełącz na wybraną (Switch to selected)** lub **Scal wybraną z bieżącą (Merge selected into current)**. W sekcji **Utwórz gałąź** wpisz nazwę, aby utworzyć gałąź na podstawie bieżącej. Zapisz lub zamknij niezapisane pliki przed operacjami, które mogą zastąpić pliki na dysku, takimi jak przełączanie gałęzi lub pobieranie zmian. Jeśli Git zgłosi konflikt, rozwiąż go przed zatwierdzeniem.

Użyj polecenia **Akcje repozytorium → Historia zatwierdzeń (Repository actions → Commit History)**, aby przejrzeć wcześniejsze zatwierdzenia. To samo menu zawiera polecenia **Schowki… (Stashes…)**, **Drzewa robocze… (Worktrees…)** i **Opublikuj gałąź… (Publish Branch…)**, gdy mają zastosowanie do repozytorium.

Otwórz **Synchronizuj repozytorium (Synchronize repository)** obok bieżącej gałęzi, aby skorzystać z tych działań.

| Działanie | Co robi |
| --- | --- |
| **Pobierz (Fetch)** | Aktualizuje widok zdalnych gałęzi bez zmieniania plików roboczych. |
| **Pobierz zmiany (Pull)** | Pobiera zmiany z gałęzi śledzonej do lokalnej gałęzi. |
| **Wypchnij (Push)** | Wysyła lokalne zatwierdzenia do zdalnej śledzonej gałęzi. |
| **Synchronizuj zmiany (Sync Changes)** | Pobiera zmiany, a następnie wypycha bieżącą gałąź. |

Skonfiguruj zdalne repozytorium lub opublikuj gałąź przed użyciem działań wymagających gałęzi śledzonej. Polecenie Pobierz zmiany aktualizuje lokalną gałąź tylko wtedy, gdy można wykonać szybkie przesunięcie (fast-forward). Jeśli obie gałęzie zawierają nowe zatwierdzenia, uzgodnij je w Git przed ponowną próbą. Liczniki zmian przychodzących i wychodzących otwierają odpowiednie listy zatwierdzeń.
