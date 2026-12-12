---
layout: default
---
# Dziennik zmian TinyCAD
{: #tinycad-changelog}

## Nieopublikowane
{: #unreleased}

- Połącz [Google Drive, Microsoft OneDrive lub Dropbox](../Cloud-storage/) z menu konta. OneDrive i Dropbox używają dedykowanego folderu aplikacji TinyCAD; Google Drive używa dostępu do poszczególnych plików. TinyCAD prosi o zalogowanie się po otwarciu pliku w chmurze odłączonego dostawcy. Możesz też zalogować się bezpośrednio w selektorze projektów. Jednocześnie można połączyć tylko jednego dostawcę. Subtelny wskaźnik aktywności pokazuje oczekujące operacje w chmurze.
- Polecenia **Plik → Otwórz (Open)** i **Otwórz ostatnie (Open Recent)** są nadal dostępne w projekcie. Pliki spoza projektu otwierają się w osobnym oknie lub karcie w wersjach przeglądarkowej, Desktop i Workspace.
- Tłumaczenia interfejsu obejmują wszystkie dziewięć obsługiwanych języków, w tym Kontrolę wersji (Source Control) projektu, symulację i elementy sterujące połączeniem AI.

- [Tryb projektu](../Projects/) jest dostępny w wersjach Desktop, Workspace oraz z Google Drive, Microsoft OneDrive lub Dropbox. Przeciągnij lokalne pliki do eksploratora projektu, aby skopiować je do projektu lub podfolderu. W przeglądarkowej pamięci masowej w chmurze użyj polecenia **Otwórz projekt (Open Project)**, aby otworzyć lub utworzyć projekt albo przenieść go do Kosza.
- Strona [powitalna](../Getting-started/#welcome-page) i menu Plik pokazują ostatnie projekty oddzielnie od samodzielnych rysunków. Strona powitalna zawiera również przewodniki i pomoc społeczności.
- [Projekty hierarchiczne](../Hierarchical-Designs/) mogą łączyć się z rysunkami znajdującymi się w projekcie. Przeglądaj panel **Hierarchia (Hierarchy)** i użyj [sprawdzania reguł projektowych](../Design-Rules-Check/), aby znaleźć błędy w połączonych plikach. Zapoznaj się z działającą hierarchią w [przykładzie wzmacniacza stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Funkcja [Kontrola wersji](../Project-Source-Control/) w wersji Desktop zawiera wykres gałęzi oraz elementy sterujące tworzeniem, przełączaniem i scalaniem gałęzi.
- Zmień [czcionkę i rozmiar atrybutów symboli](../Component-properties/#change-the-font-and-size-of-symbol-attributes) dla wybranych symboli lub ustaw wartości domyślne dla całego rysunku. Użyj polecenia [Właściwości przewodu](../Netlist-Editor/), aby zmienić typ połączonej sieci.
- Użyj polecenia **Zapisz jako (Save As)**, aby wybrać miejsce zapisu [zestawień materiałowych](../Bill-Of-Materials/), [list sieciowych](../Generate-Netlist/) i [plików VHDL](../VHDL-output/) w wersjach Desktop, Workspace oraz połączonej pamięci masowej w chmurze. Projekty Desktop zapamiętują miejsca eksportu dla każdego schematu. Pasek narzędzi w przeglądarce grupuje SVG i PDF w sekcji **Eksportuj (Export)**, a wyjście list sieciowych, SPICE i VHDL w sekcji **Generuj (Generate)**.

## v4.1.2 — 24 listopada 2026
{: #v412--24-november-2026}
{: #v412}

To wydanie przywraca bezpośrednie drukowanie w systemie Windows, ulepsza nazwy symboli standardowej biblioteki i rozszerza dołączony katalog modeli SPICE.

### Drukowanie i konfiguracja strony
{: #printing-and-page-setup}

- [Podgląd wydruku w Desktop](../Printing/) pozwala wybrać arkusze oraz zapisać ustawienia drukarki, rozmiaru papieru, orientacji, liczby kopii, trybu kolorów i druku dwustronnego. Polecenie **Drukuj (Print)** wysyła wybrane arkusze bezpośrednio do wskazanej drukarki lub drukarki domyślnej systemu.
- Polecenie **Drukuj zaawansowanie… (Advanced Print…)** otwiera plik PDF wybranych arkuszy. W systemie Linux TinyCAD otwiera również systemowe okno drukowania i pozostawia otwarty plik PDF po anulowaniu. Drukowanie bezpośrednie działa także po uruchomieniu TinyCAD z narzędzi takich jak VS Code Snap w środowisku GNOME Wayland.
- [Rozmiar strony](../Page-Size/) przyjmuje wymiary w milimetrach lub calach.

### Symbole i przykłady
{: #symbols-and-examples}

- Nowo wstawiane symbole standardowej biblioteki domyślnie pokazują edytowalne pole **Nazwa (Name)**. Z ich grafiki usunięto powielone podpisy nazw.
- Dołączone rysunki urządzeń i sieci pokazują formatowanie Markdown w notatkach.

### Symulacja
{: #simulation}

- Wyszukuj [dołączone modele SPICE](../Bundled-SPICE-Models/) bez połączenia z Internetem w edytorze symboli lub w umieszczonym komponencie. Wszystkie 29 symboli SPICE essentials mają połączone modele i wstępnie ustawione przyporządkowania wyprowadzeń, w tym modele OpenJellyBean dla LM358 i LM324.
- Gdy poprosisz o pomoc dotyczącą SPICE, komputerowy [asystent AI](../AI-Assistant/) może przeszukać katalog, sprawdzić tekst modelu i przyporządkowania wyprowadzeń oraz dołączyć model lub ustawić go jako aktywny.
- [Import symboli KiCad](../Importing-Symbols-from-KiCAD/) zachowuje obsługiwane osadzone modele SPICE lub modele dołączone osobno jako edytowalne definicje niestandardowe, w tym przyporządkowania wyprowadzeń i nadpisania parametrów.
- Standardowe elementy w samouczkach SPICE i XSPICE używają połączonych modeli i zachowują oryginalne wyniki symulacji.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 listopada 2026
{: #v411--20-november-2026}
{: #v411}

- Naprawiono uruchamianie pakietu Linux Snap przez dołączenie bibliotek wykonawczych Electron i użycie XWayland na pulpitach Wayland.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 listopada 2026
{: #v410--18-november-2026}
{: #v410}

### Dodano
{: #added}

- [Edycję symboli, bibliotek i obwodów wspomaganą przez AI](../AI-Assistant/), w tym dołączanie kart katalogowych/obrazów, wyszukiwanie symboli w trybie lokalnym i online, bezpośrednie edytowanie aktywnego dokumentu, zmiany możliwe do cofnięcia, ustawienia dostawcy/modelu oraz połączenia z lokalnym Ollama.

- [Zintegrowaną symulację](../Simulation/) z użyciem lokalnego ngspice w przeglądarce i wersji Desktop, obejmującą analizę punktu pracy, stanów nieustalonych, AC, przemiatania DC, szumów, funkcji przejścia i biegunów oraz zer. W wersji Desktop obsługiwane jest [XSPICE sterowane zdarzeniami](../XSPICE/).
- [Źródła, sondy i wirtualne przyrządy](../Simulation-Sources-and-Instruments/), w tym oscyloskopy, multimetry, generatory funkcyjne i zasilacze laboratoryjne.
- [Eksplorator obwodów](../Simulation-Charts-and-Measurements/) do strojenia, przemiatań, nazwanych pomiarów, wymagań, nakładek DC, analiz tolerancji, przypadków testowych oraz badania mocy i naprężeń.
- [Skondensowane rysunki `.dzn`](../Simulation/#dzn-simulation-drawings), które przechowują razem obwód, modele, ustawienia symulacji i opcjonalne wyniki. Historia uruchomień i eksport wyników ułatwiają porównywanie i udostępnianie; zapisanie bez wyników tworzy mniejszą kopię.
- [Dołączone biblioteki](../Bundled-Libraries/) układów sieciowych, płytek systemów wbudowanych i modułów inteligentnego domu, audio, wyposażenia laboratoryjnego, silników i układów sterowania ruchem oraz planowania instalacji solarnych i akumulatorowych, a także biblioteki modeli SPICE, logiki, funkcji i czujników. Wybierz je na karcie Standardowe w selektorze bibliotek.
- [Siedem edytowalnych przykładów rysunków](../Bundled-Examples/) obejmujących oryginalny wzmacniacz tranzystorowy, sieć biurową, stację klimatyczną/wyświetlaczową ESP32, dom z instalacją solarną i akumulatorową, studio podcastowe, stanowisko laboratoryjne i stanowisko sterowania silnikiem, wraz z osadzonymi symbolami i objaśnieniami.
- [Samouczki SPICE i XSPICE](../Simulation-Tutorials/): jedenaście rozdziałów analogowych i sześć cyfrowych, z 28 różnymi, gotowymi do uruchomienia rysunkami, definicjami modeli, ustawieniami analiz i zachowanymi przebiegami referencyjnymi.
- [Porządkowanie układu](../Layout-Tidy-Up/) dla całych arkuszy lub wybranych elementów, z poziomami siły Niska/Średnia/Wysoka, możliwością anulowania, sprawdzaniem połączeń i cofnięciem jednym krokiem.

### Zmieniono
{: #changed}

- Polecenia Otwórz przykład i Objaśnienie znajdują się na pasku tytułu wersji przeglądarkowej. W wersji Desktop dostępne są polecenia Plik → Otwórz przykład oraz Widok → Pokaż objaśnienie.
- Menu Widok w wersji Desktop zawiera polecenie Pokaż wykresy; menu Symulacja na pasku narzędzi zachowuje przełącznik wykresów.
- Automatyczny układ znajduje się na pasku narzędzi obok Symulacji i jest również dostępny w menu Narzędzia wersji Desktop.

### Naprawiono
{: #fixed}

- Przywrócono przeciągane podglądy grafiki komponentów w wynikach selektora Standardowe, Moje biblioteki i Online.
- Zmniejszono grafikę mikrokontrolerów, czujników i wyświetlaczy do praktycznych rozmiarów układu strony, zachowując tożsamość wyprowadzeń i położenie połączeń.
- Zapobiegnięto tworzeniu przez zmiany układu niechcianych połączeń na końcach przewodów, zagięciach i gniazdach; poprawiono wyjścia wyprowadzeń i usunięto zbędne objazdy.
- Usunięto małe pola etykiet zacisków, które nachodziły na tekst w symbolach laboratoryjnych i związanych ze sterowaniem ruchem, oraz zaktualizowano dotyczące ich przykłady.
- Ulepszono raportowanie błędów symulacji i diagnostykę, uruchamianie wzmacniaczy w przeglądarce, odłączane okna wykresów i niezależne panele objaśnień przykładów.
- Zastosowano kolor tła strony przy ukrytych linijkach i naprawiono awarię podczas zaznaczania ukrytego wyprowadzenia.

### Podręcznik
{: #manual}

- Dodano [przewodnik po obrazach](../Images/) obejmujący kopiowanie i wklejanie, import plików i konwersję formatów, stałe proporcje, przycinanie pikseli oraz zapisywanie obrazów wraz z rysunkiem.

- Dodano kompletny [przewodnik po asystencie AI](../AI-Assistant/), omawiający tworzenie symboli/bibliotek i obwodów, konfigurację dostawców z zrzutami ekranu, lokalne Ollama, załączniki dokumentów, przykładowe polecenia i przegląd wygenerowanych wyników.

- Dodano przewodniki dotyczące znajdowania i używania dołączonych bibliotek i przykładów oraz zastąpiono opis SPICE ograniczony do eksportu opisem zintegrowanego przepływu pracy symulacji.
- Dodano materiały referencyjne dotyczące analiz, modeli, przyrządów, wykresów, pomiarów i rozwiązywania problemów wraz z odsyłaczami do oficjalnej dokumentacji ngspice i XSPICE.
- Uwzględniono wszystkie dotychczasowe kursy, rysunki/listy sieciowe do pobrania i dziesięć samouczków wideo dotyczących bibliotek, przykładów, porządkowania układu, połączeń wieloarkuszowych i SPICE.
- Wyjaśniono [różnice funkcji](../Feature-Differences/), w tym zgodność `.dzn` z polami tekstowymi Markdown oraz obsługę XSPICE w przeglądarce.
- Zaktualizowano podręcznik we wszystkich ośmiu obsługiwanych językach, w tym nawigację, nowe strony referencyjne, tekst samouczków i napisy do filmów.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

To wydanie dodaje sformatowane notatki Markdown, wektorowy eksport SVG i elementy sterujące trasowaniem przewodów.

- [Pola tekstowe Markdown](../Text/#markdown-text-boxes): sformatowane notatki z listami, listami zadań i blokami kodu; ten sam renderer wektorowy dla rysunku, eksportu SVG i PDF.
- Formatowanie na żywo zachowuje widoczność edytowalnych znaczników i uwzględnia wybraną czcionkę bazową, z dopasowanym położeniem kursora, zaznaczeniem i zawijaniem tekstu.
- [Tryby trasowania przewodów](../Wires/#wire-routing-modes): kompaktowy selektor trasowania 90°, 45° i Swobodnego, zachowujący aktywny podgląd.
- Przycisk lupy pojawia się tylko po użyciu dotyku na obszarze rysunku.

## v4.0.10 — 6 listopada 2026
{: #v4010--6-november-2026}
{: #v4010}

- Pasek narzędzi edytora pozostaje widoczny, gdy panele biblioteki lub schematu wymagają więcej miejsca w pionie.

## v4.0.9 — 4 listopada 2026
{: #v409--4-november-2026}

### Dodano
{: #added-1}

- [Sterowanie dotykowe](../Touch-controls/), obejmujące bezpośrednią edycję, przesuwanie dwoma palcami
  i powiększanie gestem uszczypnięcia oraz lupę powiększającą z elementami sterującymi Kliknij, Przeciągnij/upuść, Menu i Zamknij,
  umożliwiającymi precyzyjne rozmieszczanie.
- [Zmienny rozmiar panelu biblioteki i sortowanie symboli](../Using-Symbol-Libraries/),
  w tym alfabetyczne porządkowanie wyników wyszukiwania.
- [Tymczasowe ukrywanie wybranych obiektów](../Searching-your-Drawing/#temporarily-hiding-objects)
  oraz polecenie przywracania wszystkich ukrytych obiektów na bieżącym arkuszu.
- Polskie tłumaczenie interfejsu oraz przetłumaczony tekst w oknie dialogowym Zamień symbol.

### Naprawiono
{: #fixed-1}

- [Widoczność siatki i przyciąganie](../Snap-to-Grid/) działają niezależnie, a
  ruchy klawiaturą uwzględniają wyłączone przyciąganie.
- Obrazy bitmapowe są wyświetlane w umieszczonych symbolach bibliotecznych.
- [Klawisz Escape anuluje rysowanie i umieszczanie](../Shortcuts/), także gdy
  fokus znajduje się na elementach sterujących paska narzędzi.
- Anulowanie w komputerowym oknie dialogowym niezapisanych zmian usuwa oczekujące zamknięcie aplikacji.
- Powiększenie gestem uszczypnięcia na obszarze rysunku nie kumuluje się już z powiększeniem strony przeglądarki.
- Ulepszono pozycjonowanie lupy dotykowej, reakcje wskaźnika, obsługę gestów i przeciąganie.
- Ulepszono działanie okien dialogowych Informacje w wersjach Desktop i macOS.

### Pakowanie i konserwacja
{: #packaging-and-maintenance}

- Zaktualizowano zależności, aby usunąć luki bezpieczeństwa.
- Usunięto pakiety Linux ARMv7, ponieważ środowisko wykonawcze Electron obsługuje system Linux x64
  i ARM64. Pakiety Snap są przeznaczone dla x64; pakiety Debian dla x64 i ARM64.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 maja 2026
{: #v408--3-may-2026}

- Naprawiono obracanie symboli zasilania podczas zapisywania i ponownego otwierania rysunku.
- Zachowano typy sieci przewodów podczas zapisywania i wczytywania, dzięki czemu kolory przewodów pozostają spójne.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 kwietnia 2026
{: #v407--13-april-2026}

- Naprawiono drukowanie w aplikacji komputerowej.
- Ulepszono działanie powiększania gestem uszczypnięcia, aby zapobiec niekontrolowanemu powiększaniu.
- Dodano renderowanie symboli bibliotecznych po stronie serwera.
- Zautomatyzowano oznaczanie kompilacji produkcyjnych i tworzenie wydań GitHub.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 marca 2026
{: #v406--29-march-2026}

To wydanie zawiera zmiany programistyczne wprowadzone w wersji 4.0.5; nie ma
oddzielnego tagu 4.0.5 ani opublikowanego wydania GitHub.

### Dodano
{: #added-2}

- Automatyczne trasowanie przewodów.
- Polecenie Zamień symbol do zmiany istniejącego komponentu na inny symbol biblioteczny.
- Automatyczne przewijanie podczas przeciągania blisko krawędzi rysunku.
- Zaznaczanie dwukrotnym kliknięciem całego przewodu i trzykrotnym kliknięciem elementów poza
  węzłami i rozgałęzieniami typu T.
- Opcja wyłączania wskaźnika połączenia etykiety.

### Naprawiono i ulepszono
{: #fixed-and-improved}

- Foldery biblioteki otwierają się domyślnie i rozwijają podczas wyszukiwania.
- Ulepszono edycję tekstu, skróty schowka, klawisze nawigacyjne i skróty klawiaturowe,
  gdy aktywny jest rysunek.
- Naprawiono zaznaczanie za pomocą Ctrl-kliknięcia, przeciąganie wielu zaznaczonych obiektów i elementy sterujące wartościami.
- Prostokąty rysowania i zaznaczenia można przeciągać w obu kierunkach.
- Naprawiono zamykanie aplikacji w systemie macOS i ograniczono wielokrotne ładowanie biblioteki w systemie macOS.
- Naprawiono położenie etykiet, tłumaczenie selektora kolorów i przetwarzanie list sieciowych w tle.
- Poprawiono nazwy instalatora Windows i kompilacji AppX.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag źródłowy, 19 marca 2026
{: #v404--source-tag-19-march-2026}

- Dodano [foldery bibliotek](../Library-Folders/) do porządkowania bibliotek symboli.
- Dodano niderlandzkie tłumaczenie interfejsu.
- Dodano artefakty kompilacji przeglądarkowej i wdrożenie w GitHub Pages.
- Naprawiono pakowanie Snap.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag źródłowy, 15 marca 2026
{: #v403--source-tag-15-march-2026}

- Zmieniono obsługę uruchamiania w systemie macOS, aby rozwiązać problem z uruchamianiem.

Tag źródłowy to 4.0.3, chociaż metadane pakietu nadal podają 4.0.2.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marca 2026
{: #v402--14-march-2026}

- Naprawiono okno dialogowe zamykania z niezapisanymi zmianami w systemie Linux.
- Dodano pakiety Debian x64 obok istniejących kompilacji ARM.
- Zaktualizowano narzędzia kompilacji i konfigurację pakowania.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — początkowy tag źródłowy, 13 marca 2026
{: #v401--initial-source-tag-13-march-2026}

Pierwsza migawka źródłowa zawiera już przepisany TinyCAD do użytku w przeglądarce
i na komputerze, z edycją schematów, bibliotekami symboli, obsługą istniejących
plików `.dsn` i `.tclib` oraz przepływami eksportu. Wcześniejszy rozwój nie jest
odnotowany w tym repozytorium.

[Początkowa migawka źródłowa](https://github.com/matt123p/TinyCADv4/tree/4.0.1)
