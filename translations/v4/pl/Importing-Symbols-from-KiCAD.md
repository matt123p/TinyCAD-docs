---
layout: default
---
# Importowanie symboli z KiCad
{: #import-symbols-from-kicad}

Importowanie symboli z biblioteki symboli KiCad to nowa funkcja TinyCAD v4.

## Informacje o KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) to popularny pakiet oprogramowania open source do projektowania układów elektronicznych. Jego edytor symboli przechowuje symbole schematów w plikach bibliotek symboli. W obecnych wersjach KiCad te biblioteki symboli zwykle korzystają z nowoczesnego formatu opartego na S-wyrażeniach `.kicad_sym`.

## Co może zaimportować TinyCAD
{: #what-tinycad-can-import}

TinyCAD obecnie importuje symbole z:

- plików `.kicad_sym`

Plik musi być plikiem biblioteki symboli KiCad z elementem `kicad_symbol_lib` jako głównym. W praktyce oznacza to:

- Obsługiwane: nowoczesne biblioteki symboli KiCad zapisane jako `.kicad_sym`
- Nieobsługiwane: starsze biblioteki symboli KiCad `.lib`
- Nieobsługiwane: footprinty KiCad, pliki PCB, projekty, schematy ani inne pliki niezawierające symboli

## Gdzie znaleźć polecenie w interfejsie
{: #where-the-command-is-in-the-ui}

Polecenie importu nosi nazwę **Import KiCad Symbols**.

W zależności od sposobu uruchomienia TinyCAD znajdziesz je w jednym z tych miejsc:

- Aplikacja desktopowa (Electron): **File > Import > KiCad Symbols...**
- Tryb przeglądarkowy/systemu plików: menu paska narzędzi **File**, a następnie **Import KiCad Symbols**

Wybierz jedną bibliotekę `.kicad_sym` i wszystkie potrzebne jej towarzyszące pliki SPICE. TinyCAD odczyta bibliotekę i wyświetli okno dialogowe importu dla bieżącego rysunku lub edytora bibliotek.

## Dwa tryby importu
{: #two-import-modes}

Sposób działania importu zależy od tego, czy edytujesz projekt, czy bibliotekę.

### Import do projektu
{: #import-into-a-design}

Użyj tej opcji, gdy chcesz umieścić symbol KiCad na bieżącym schemacie bez wcześniejszego zapisywania go w bibliotece TinyCAD.

Co się stanie:

- TinyCAD otworzy okno dialogowe **Import Symbol**.
- Możesz wybrać jeden symbol z wybranego pliku `.kicad_sym`.
- Po kliknięciu **Insert** TinyCAD wstawi ten symbol bezpośrednio do bieżącego rysunku.
- Symbol zostanie wstawiony w bieżącym położeniu wskaźnika myszy.
- Ta czynność **nie** dodaje symbolu do żadnej z zewnętrznych bibliotek `.tclib`.

To najszybszy sposób, jeśli potrzebujesz symbolu tylko w bieżącym projekcie.

### Import do biblioteki
{: #import-into-a-library}

Użyj tej opcji, gdy chcesz zachować zaimportowane symbole KiCad jako wielokrotnego użytku symbole biblioteki TinyCAD.

Co się stanie:

- Najpierw musisz otworzyć bibliotekę TinyCAD do edycji.
- TinyCAD otworzy okno dialogowe **Import KiCad Symbols**.
- Wszystkie zaimportowane symbole będą wstępnie zaznaczone.
- Możesz zaznaczać lub odznaczać symbole albo użyć opcji **Select all**.
- Kliknięcie **Import selected** scala te symbole z bieżącą biblioteką TinyCAD.
- TinyCAD automatycznie otworzy w edytorze bibliotek ostatnio zaimportowany symbol.
- Następnie zapisz bibliotekę w zwykły sposób.

To właściwa metoda, jeśli chcesz używać zaimportowanych symboli w wielu rysunkach.

## Krok po kroku: import do projektu
{: #step-by-step-import-into-a-design}

1. Otwórz projekt schematu, nad którym chcesz pracować.
2. Uruchom **Import KiCad Symbols** z menu File.
3. Wybierz plik KiCad `.kicad_sym`.
4. W oknie dialogowym **Import Symbol** kliknij wybrany symbol.
5. Sprawdź niewielki wiersz metadanych wyświetlany dla każdego symbolu:
   - prefiks oznaczenia, taki jak `U?`
   - liczbę jednostek w przypadku symboli wielojednostkowych
6. Kliknij **Insert**.
7. Symbol zostanie umieszczony na bieżącym rysunku w aktualnym położeniu wskaźnika myszy.
8. W razie potrzeby po zaimportowaniu dostosuj tekst, widoczność wyprowadzeń lub grafikę.

## Krok po kroku: import do biblioteki
{: #step-by-step-import-into-a-library}

1. Otwórz lub utwórz bibliotekę TinyCAD do edycji.
2. Jeśli korzystasz z aplikacji desktopowej, typowa procedura wygląda następująco:
   - otwórz panel **Libraries**
   - użyj opcji **Add**, aby wczytać istniejącą bibliotekę, lub **New**, aby utworzyć nową
   - otwórz bibliotekę w trybie edycji
3. Uruchom **Import KiCad Symbols**.
4. Wybierz plik KiCad `.kicad_sym`.
5. W oknie dialogowym **Import KiCad Symbols** pozostaw zaznaczone wszystkie symbole lub odznacz te, których nie chcesz.
6. Kliknij **Import selected**.
7. Sprawdź zaimportowane symbole w edytorze bibliotek.
8. Zapisz bibliotekę.

## Importowanie modeli SPICE wraz z symbolami
{: #import-spice-models-with-symbols}

TinyCAD odczytuje obsługiwane modele SPICE osadzone w nowoczesnej bibliotece symboli KiCad. W przypadku modeli przechowywanych osobno wybierz w oknie wyboru plików pliki modeli razem z plikiem `.kicad_sym`. Dołącz również wszystkie pliki modeli wskazane przez `.include`.

Jeśli nie udało się zaimportować definicji SPICE, w oknie dialogowym pojawi się komunikat **SPICE model skipped** wraz z uzasadnieniem. Nadal możesz zaimportować grafikę i właściwości symbolu. Otwórz ustawienia **SPICE → Custom** zaimportowanego symbolu, aby sprawdzić szablon instancji i tekst modelu w sekcji **Prologue**. TinyCAD używa przypisań wyprowadzeń i nadpisań parametrów z KiCad do utworzenia definicji.

Obsługiwane wejściowe modele obejmują symbole jednokomponentowe ze zwykłymi kartami modeli lub podukładami, idealne rezystory, kondensatory i cewki indukcyjne oraz źródła napięcia lub prądu DC. W przypadku starszej definicji SPICE z KiCad najpierw otwórz ją i zapisz w nowszej wersji KiCad. Jeśli potrzebujesz innego modelu, użyj [dołączonego selektora modeli](../Bundled-SPICE-Models/).

## Obsługiwane funkcje symboli
{: #supported-symbol-features}

TinyCAD obecnie importuje następujące funkcje symboli KiCad:

- Nazwy symboli, prefiksy oznaczeń i opisy
- Dodatkowe właściwości symboli jako atrybuty TinyCAD
- Stan widoczności lub ukrycia typowych pól, takich jak Value i Reference
- Wyprowadzenia, w tym ich nazwy, numery, długości, typy elektryczne i kilka kształtów
- Symbole wielojednostkowe
- Symbole dziedziczone, korzystające z mechanizmu `extends` w KiCad
- Warianty w stylu De Morgana, importowane jako osobny symbol z dodanym do nazwy ` (De Morgan)`
- Podstawowe elementy graficzne używane w symbolach:
  - prostokąty
  - okręgi
  - linie łamane
  - łuki
  - krzywe Béziera
  - tekst
- Podstawowe style linii i stany wypełnienia, jeśli TinyCAD ma ich odpowiedniki

## Co nie zadziała lub może nie zostać odwzorowane dokładnie
{: #what-will-not-work-or-may-not-match-exactly}

Importer jest przydatny, ale nie stanowi kompletnego narzędzia do konwersji z KiCad na TinyCAD. Poniżej przedstawiono główne ograniczenia obecnej implementacji.

### Ograniczenia formatu plików
{: #file-format-limits}

- Akceptowane są wyłącznie pliki `.kicad_sym`.
- Jeśli plik jest pusty, nieprawidłowy lub nie jest biblioteką symboli KiCad, import się nie powiedzie.

### Ograniczenia grafiki i układu
{: #graphics-and-layout-limits}

- Importowane są tylko wymienione wyżej podstawowe elementy graficzne.
- Każda zawartość symbolu KiCad spoza obsługiwanych elementów jest pomijana.
- Zaimportowane symbole biblioteczne są przesuwane tak, aby znajdowały się na stronie TinyCAD z marginesem i w miarę możliwości były wyrównane do siatki TinyCAD.
- Niektóre elementy geometrii mogą wyglądać nieco inaczej, ponieważ KiCad i TinyCAD stosują różne wewnętrzne modele rysowania.
- Łuki KiCad są przybliżane za pomocą punktów krzywych TinyCAD.

### Ograniczenia tekstu i stylu
{: #text-and-styling-limits}

- Krój pisma nie jest zachowywany; zaimportowany tekst używa ustawień czcionki TinyCAD.
- Szczegóły rozmieszczenia tekstu, takie jak justowanie, nie są w pełni zachowywane.
- Obrót tekstu jest ograniczany do prostszego modelu orientacji TinyCAD, zamiast zachowywać dowolne kąty.
- Kolor tekstu wyprowadzeń nie jest zachowywany.

### Różnice w działaniu symboli
{: #symbol-behavior-differences}

- Import do projektu wstawia symbol tylko do bieżącego rysunku. Nie tworzy ani nie aktualizuje wpisu w wielokrotnego użytku bibliotece `.tclib`.
- Import do biblioteki tworzy wielokrotnego użytku wpisy biblioteki TinyCAD, ale bibliotekę trzeba później zapisać.
- Jeśli nazwy importowanych symboli są już używane w bibliotece docelowej, TinyCAD automatycznie zmienia nazwy nowych wpisów, dodając przyrostek liczbowy.
- Jeśli symbol KiCad zawiera wariant De Morgana, TinyCAD importuje go jako osobny wpis symbolu, a nie jako przełączany styl.

## Praktyczne wskazówki
{: #practical-advice}

- Jeśli potrzebujesz symbolu tylko raz, zaimportuj go do projektu.
- Jeśli zamierzasz ponownie używać symbolu, zaimportuj go do biblioteki.
- Najpierw wypróbuj niewielką bibliotekę `.kicad_sym`, aby sprawdzić, jak grafika liniowa, tekst i rozmieszczenie wyprowadzeń wyglądają w TinyCAD.
- Po zaimportowaniu dokładnie sprawdź części wielojednostkowe i warianty De Morgana.
- Jeśli symbol wygląda nieprawidłowo, otwórz go w edytorze bibliotek TinyCAD i ręcznie popraw rozmieszczenie tekstu, grafikę liniową lub atrybuty.

## Podsumowanie
{: #summary}

Import z KiCad w TinyCAD ma na celu szybkie przenoszenie nowoczesnych bibliotek symboli KiCad do TinyCAD, zwłaszcza standardowych symboli schematowych zbudowanych z wyprowadzeń, tekstu i prostych elementów graficznych. Najlepiej działa z plikami `.kicad_sym` i jest szczególnie praktyczny, gdy chcesz:

- wstawić symbol bezpośrednio do bieżącego rysunku lub
- przenieść wybrane symbole KiCad do biblioteki TinyCAD, aby móc używać ich ponownie

W przypadku bardziej zaawansowanych zastosowań po imporcie należy liczyć się z koniecznością krótkiego, ręcznego dopracowania.

## Powiązane strony
{: #related-pages}

- [Edytowanie symbolu](../Editing-a-Symbol/)
- [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/)
