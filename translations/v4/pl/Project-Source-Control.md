---
layout: default
---
# Kontrola wersji projektu
{: #project-source-control}

Wybierz **Git** na lewym pasku narzędzi w [trybie projektu](../Projects/), aby otworzyć panel **Kontrola wersji (Source Control)**. Panel używa Git do śledzenia zmian w rzeczywistych plikach w folderze projektu. Aby korzystać z tych funkcji, zainstaluj Git i dodaj go do ścieżki systemowej.

**Dostępność.** Panel **Git** jest dostępny w **TinyCAD v4 Desktop w trybie projektu** w systemach Windows, macOS i Linux. TinyCAD Web i TinyCAD v3 nie mają zintegrowanego panelu kontroli wersji. Git może również zarządzać zapisanymi lokalnymi plikami rysunków za pośrednictwem zewnętrznego klienta Git. Zobacz [Różnice między funkcjami](../Feature-Differences/).

![Panel kontroli wersji obok schematu wzmacniacza, pokazujący bieżącą gałąź, zapisane zmiany i elementy sterujące zatwierdzaniem](/v4/Images/projects/source-control.png)

*Panel pokazuje zapisane pliki w sekcji Zmiany, pliki przygotowane do zatwierdzenia w sekcji Zmiany przygotowane do zatwierdzenia oraz bieżącą gałąź powyżej obu sekcji.*


## Rozpocznij od istniejącego repozytorium lub utwórz nowe
{: #start-with-an-existing-repository-or-create-one}

- Otwórz folder projektu, który znajduje się już w repozytorium Git, aby wyświetlić bieżącą gałąź i zmiany.
- Wybierz **Zainicjuj repozytorium (Initialize Repository)**, aby rozpocząć śledzenie zmian w otwartym folderze projektu.
- Aby pracować z istniejącym zdalnym repozytorium, użyj **Działania repozytorium (Repository actions) → Sklonuj repozytorium… (Clone Repository…)**. Wprowadź źródło i nazwę nowego folderu, a następnie wybierz miejsce, w którym ma on zostać utworzony. TinyCAD otworzy sklonowany folder w trybie projektu.

## Przeglądanie i zatwierdzanie zmian
{: #review-and-commit-changes}

1. Zapisz pliki, które Git ma uwzględnić. Jeśli zmiany wprowadzono na kilku kartach, użyj polecenia **Zapisz wszystko (Save All)** lub **Zapisz otwarte pliki projektu (Save open project files)**.
2. W sekcji **Zmiany** użyj polecenia **Przygotuj (Stage)** obok pliku, aby uwzględnić go w następnym zatwierdzeniu. Użyj polecenia **Cofnij przygotowanie (Unstage)** w sekcji **Zmiany przygotowane do zatwierdzenia**, aby wyłączyć plik z zatwierdzenia, zachowując zapisane zmiany.
3. Wprowadź **Opis zatwierdzenia (Commit message)**, wybierz **Przejrzyj zatwierdzenie (Review Commit)**, a następnie sprawdź przygotowane pliki i wybierz **Zatwierdź (Commit)**.

Przygotowywanie i zatwierdzanie wykorzystują zapisane wersje plików. Jeśli na karcie są dodatkowe zmiany, które nie zostały jeszcze zapisane, TinyCAD może o tym ostrzec. Zatwierdzenie zapisuje przygotowaną migawkę w lokalnym repozytorium. Użyj polecenia **Wyślij (Push)**, gdy chcesz wysłać zatwierdzenia do repozytorium zdalnego.

### Przewodnik wideo
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Przygotuj zapisaną zmianę w pliku README, przejrzyj listę plików przygotowanych do zatwierdzenia i utwórz lokalne zatwierdzenie." %}


## Gałęzie, historia i repozytoria zdalne
{: #branches-history-and-remotes}

Wybierz **Bieżąca gałąź (Current branch)**, aby otworzyć sekcję **Gałęzie (Branches)**. **Graf gałęzi (Branch graph)** pokazuje, jak łączą się historie gałęzi. W sekcji **Gałęzie lokalne (Local branches)** wybierz gałąź i wybierz **Przełącz na wybraną (Switch to selected)** lub **Scal wybraną z bieżącą (Merge selected into current)**. W sekcji **Utwórz gałąź (Create a branch)** wprowadź nazwę, aby utworzyć gałąź na podstawie bieżącej. Zapisz lub zamknij niezapisane pliki przed operacjami, które mogą zastąpić pliki na dysku, takimi jak przełączanie gałęzi lub pobieranie zmian. Jeśli Git zgłosi konflikt, rozwiąż go przed zatwierdzeniem.

Użyj polecenia **Działania repozytorium (Repository actions) → Historia zatwierdzeń (Commit History)**, aby przejrzeć wcześniejsze zatwierdzenia. To samo menu zawiera polecenia **Schowki… (Stashes…)**, **Drzewa robocze… (Worktrees…)** i **Opublikuj gałąź… (Publish Branch…)**, jeśli mają zastosowanie w danym repozytorium.

Otwórz polecenie **Synchronizuj repozytorium (Synchronize repository)** obok bieżącej gałęzi, aby uzyskać dostęp do tych działań.

| Działanie | Działanie polecenia |
| --- | --- |
| **Pobierz (Fetch)** | Aktualizuje widok gałęzi zdalnych, nie zmieniając plików roboczych. |
| **Ściągnij (Pull)** | Pobiera zmiany z gałęzi śledzonej do gałęzi lokalnej. |
| **Wyślij (Push)** | Wysyła lokalne zatwierdzenia do śledzonej gałęzi zdalnej. |
| **Synchronizuj zmiany (Sync Changes)** | Ściąga zmiany, a następnie wysyła bieżącą gałąź. |

Skonfiguruj repozytorium zdalne lub opublikuj gałąź, zanim użyjesz działań wymagających gałęzi śledzonej. Polecenie Ściągnij aktualizuje gałąź lokalną tylko wtedy, gdy możliwe jest przewinięcie do przodu. Jeśli obie gałęzie zawierają nowe zatwierdzenia, uzgodnij je w Git przed ponowną próbą. Liczniki zmian przychodzących i wychodzących otwierają odpowiednie listy zatwierdzeń.
