---
layout: default
---
# Dziennik zmian TinyCAD
{: #tinycad-changelog}


## Niewydane
{: #unreleased}

- Połącz [Google Drive, Microsoft OneDrive lub Dropbox](../Cloud-storage/) z poziomu menu konta. OneDrive i Dropbox używają dedykowanego folderu aplikacji TinyCAD; Google Drive korzysta z dostępu do poszczególnych plików. TinyCAD prosi o zalogowanie się, gdy otwierasz plik w chmurze odłączonego dostawcy. Możesz również zalogować się bezpośrednio z selektora projektu. Jednocześnie może być połączony tylko jeden dostawca. Dyskretny wskaźnik aktywności pokazuje oczekujące operacje w chmurze.
- **Plik → Otwórz** i **Otwórz ostatnie** są nadal dostępne w projekcie. Pliki spoza projektu otwierają się w osobnym oknie lub karcie w edycjach przeglądarkowej, Desktop i Workspace.
- Tłumaczenia interfejsu obejmują wszystkie dziewięć obsługiwanych języków, w tym kontrolę źródła projektu, symulację i elementy sterujące połączeniem z AI.

- [Tryb projektu](../Projects/) jest dostępny w Desktop, Workspace oraz przy użyciu Google Drive, Microsoft OneDrive lub Dropbox. Przeciągnij pliki lokalne do eksploratora projektu, aby skopiować je do projektu lub podfolderu. W przeglądarkowej pamięci masowej w chmurze użyj polecenia **Otwórz projekt**, aby otworzyć projekt, utworzyć go lub przenieść do Kosza.
- Na [stronie powitalnej](../Getting-started/#welcome-page) i w menu Plik ostatnie projekty są wyświetlane oddzielnie od samodzielnych rysunków. Strona powitalna zawiera również przewodniki i pomoc społeczności.
- [Projekty hierarchiczne](../Hierarchical-Designs/) mogą zawierać odnośniki do rysunków w projekcie. Przeglądaj panel **Hierarchia** i użyj polecenia [Sprawdzanie reguł projektowych](../Design-Rules-Check/), aby znaleźć błędy w połączonych plikach. Zapoznaj się z działającą hierarchią w [przykładzie wzmacniacza stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Desktop [Kontrola źródła](../Project-Source-Control/) zawiera graf gałęzi oraz elementy sterujące do tworzenia, przełączania i scalania gałęzi.
- Zmień [czcionkę i rozmiar atrybutów symbolu](../Symbols/#change-the-font-and-size-of-symbol-attributes) dla wybranych symboli lub ustaw wartości domyślne dla całego rysunku. Użyj polecenia [Właściwości przewodu](../Netlist-Editor/), aby zmienić typ połączonej sieci.
- Użyj polecenia **Zapisz jako**, aby wybrać miejsce zapisu [zestawień materiałowych](../Bill-Of-Materials/), [list sieci](../Generate-Netlist/) i [plików VHDL](../VHDL-output/) w Desktop, Workspace i połączonej pamięci masowej w chmurze. Projekty Desktop zapamiętują miejsca docelowe eksportu dla każdego schematu. Pasek narzędzi przeglądarki grupuje pliki SVG i PDF w sekcji **Eksportuj**, a wyniki list sieci, SPICE i VHDL w sekcji **Generuj**.

## v4.1.2 — 24 listopada 2026
{: #v412--24-november-2026}
{: #v412}

To wydanie przywraca bezpośrednie drukowanie w Windows, ulepsza nazwy symboli biblioteki standardowej i rozszerza dołączony katalog modeli SPICE.

### Drukowanie i ustawienia strony
{: #printing-and-page-setup}

- [Podgląd wydruku Desktop](../Printing/) umożliwia wybór arkuszy oraz zapisanie ustawień drukarki, rozmiaru papieru, orientacji, liczby kopii, trybu kolorów i druku dwustronnego. Polecenie **Drukuj** wysyła wybrane arkusze bezpośrednio do wybranej drukarki lub drukarki domyślnej systemu.
- **Zaawansowane drukowanie…** otwiera plik PDF wybranych arkuszy. W systemie Linux TinyCAD otwiera również systemowe okno dialogowe drukowania i pozostawia otwarty plik PDF po anulowaniu. Drukowanie bezpośrednie działa także po uruchomieniu TinyCAD z narzędzi takich jak VS Code Snap w środowisku GNOME Wayland.
- [Rozmiar strony](../Page-Size/) akceptuje wymiary w milimetrach lub calach.

### Symbole i przykłady
{: #symbols-and-examples}

- Nowo wstawiane symbole biblioteki standardowej domyślnie pokazują edytowalne pole **Nazwa**. Z ich grafiki usunięto powielone etykiety nazw.
- Dołączone rysunki sprzętu i sieci prezentują formatowanie Markdown w notatkach.

### Symulacja
{: #simulation}

- Wyszukuj [dołączone modele SPICE](../Bundled-SPICE-Models/) bez połączenia z internetem w edytorze symboli lub na wstawionym komponencie. Wszystkie 29 symboli SPICE essentials ma połączone modele i wstępnie ustawione mapowania wyprowadzeń, w tym modele OpenJellyBean dla LM358 i LM324.
- Gdy poprosisz o pomoc dotyczącą SPICE, desktopowy [asystent AI](../AI-Assistant/) może przeszukać katalog, sprawdzić tekst modelu i mapowania wyprowadzeń, a także dołączyć model lub ustawić go.
- [Import symboli KiCad](../Importing-Symbols-from-KiCAD/) zachowuje obsługiwane osadzone modele SPICE lub modele towarzyszące jako edytowalne definicje niestandardowe, w tym mapowania wyprowadzeń i nadpisania parametrów.
- Standardowe części w samouczkach SPICE i XSPICE używają połączonych modeli i zachowują oryginalne wyniki symulacji.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 listopada 2026
{: #v411--20-november-2026}
{: #v411}

- Naprawiono uruchamianie Linux Snap przez dołączenie bibliotek środowiska wykonawczego Electron i używanie XWayland na pulpitach Wayland.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 listopada 2026
{: #v410--18-november-2026}
{: #v410}

### Dodano
{: #added}

- [Edycję symboli, bibliotek i obwodów wspomaganą przez AI](../AI-Assistant/), w tym załączone arkusze danych/obrazy, wyszukiwanie symboli w pakiecie i online, bezpośrednie edycje aktywnego dokumentu, zmiany możliwe do cofnięcia, ustawienia dostawcy/modelu oraz połączenia z lokalnym Ollama.

- [Zintegrowaną symulację](../Simulation/) za pomocą lokalnego ngspice w przeglądarce i Desktop, z analizami punktu pracy, stanów nieustalonych, AC, przemiatania DC, szumów, funkcji przenoszenia i biegunów-zer. [Zdarzeniowe XSPICE](../XSPICE/) jest obsługiwane w Desktop.
- [Źródła, sondy i przyrządy wirtualne](../Simulation-Sources-and-Instruments/), w tym oscyloskopy, multimetry, generatory funkcyjne i zasilacze laboratoryjne.
- [Eksplorator obwodu](../Simulation-Charts-and-Measurements/) do dostrajania, przemiatań, nazwanych pomiarów, wymagań, nakładek DC, analiz tolerancji, przypadków testowych oraz badań mocy/obciążeń.
- [Skompresowane rysunki `.dzn`](../Simulation/#dzn-simulation-drawings), które przechowują razem obwód, modele, ustawienia symulacji i opcjonalne wyniki. Historia przebiegów i eksport wyników umożliwiają porównywanie i udostępnianie; zapisanie bez wyników tworzy mniejszą kopię.
- [Dołączone biblioteki](../Bundled-Libraries/) układów sieciowych, płytek systemów wbudowanych i modułów inteligentnego domu, sprzętu audio i laboratoryjnego, silników/ruchu oraz planowania instalacji solarnych/akumulatorowych, a także kolekcje modelowanych elementów SPICE, logicznych, funkcjonalnych i czujników. Wybierz je na karcie Standardowej selektora bibliotek.
- [Siedem edytowalnych przykładów rysunków](../Bundled-Examples/) obejmujących oryginalny wzmacniacz tranzystorowy, sieć biurową, stację klimatyczną/wyświetlaczową ESP32, dom z instalacją solarną/akumulatorową, studio podcastowe, stanowisko laboratoryjne i stanowisko sterowania silnikiem, z osadzonymi symbolami i objaśnieniami.
- [Samouczki SPICE i XSPICE](../Simulation-Tutorials/): jedenaście rozdziałów analogowych i sześć cyfrowych, z 28 odrębnymi, uruchamialnymi rysunkami, definicjami modeli, ustawieniami analiz i zachowanymi wynikami referencyjnymi.
- [Porządkowanie układu](../Layout-Tidy-Up/) dla całych arkuszy lub wybranych elementów, z siłą Niską/Średnią/Wysoką, możliwością anulowania, sprawdzaniem połączeń i cofnięciem jednym krokiem.

### Zmieniono
{: #changed}

- Polecenia Otwórz przykład i Objaśnienie znajdują się na pasku tytułu przeglądarki. Desktop udostępnia polecenia Plik → Otwórz przykład i Widok → Wyświetl objaśnienie.
- Menu Widok w Desktop zawiera polecenie Pokaż wykresy; menu Symulacja na pasku narzędzi nadal zawiera przełącznik wykresów.
- Automatyczne rozmieszczanie znajduje się obok Symulacji na pasku narzędzi i jest również dostępne w menu Narzędzia Desktop.

### Naprawiono
{: #fixed}

- Przywrócono przeciągane podglądy grafiki komponentów w wynikach selektora Standardowe, Moje biblioteki i Online.
- Zmniejszono grafikę kontrolerów wbudowanych, czujników i wyświetlaczy do praktycznych rozmiarów układu strony, zachowując tożsamość wyprowadzeń i pozycje przewodów.
- Zapobiegnięto tworzeniu niepożądanych połączeń przez zmiany układu na końcach przewodów, załamaniach lub gniazdach; ulepszono wyjścia wyprowadzeń i usunięto zbędne objazdy.
- Usunięto małe pola etykiet zacisków, które nachodziły na tekst w symbolach laboratoryjnych i sterowania ruchem, oraz zaktualizowano odpowiednie przykłady.
- Ulepszono raportowanie błędów symulacji i diagnostykę, przebiegi wzmacniaczy w przeglądarce, wyskakujące okna wykresów oraz niezależne panele objaśnień przykładów.
- Zastosowano kolor tła strony, gdy linijki są ukryte, i naprawiono awarię przy zaznaczaniu ukrytego wyprowadzenia.

### Podręcznik
{: #manual}

- Dodano [przewodnik po obrazach](../Images/) obejmujący kopiowanie i wklejanie, import plików i konwersję formatów, stałe proporcje obrazu, przycinanie pikseli oraz zapisywanie obrazów wraz z rysunkiem.

- Dodano kompletny [przewodnik po asystencie AI](../AI-Assistant/), obejmujący tworzenie symboli/bibliotek i obwodów, konfigurację dostawcy ze zrzutami ekranu, lokalne Ollama, załączniki dokumentów, przykładowe polecenia oraz przegląd wygenerowanych wyników.

- Dodano przewodniki dotyczące wyszukiwania i korzystania z dołączonych bibliotek i przykładów oraz zastąpiono opis SPICE dotyczący wyłącznie eksportu zintegrowanym przepływem pracy symulacji.
- Dodano materiały referencyjne dotyczące analiz, modeli, przyrządów, wykresów, pomiarów i rozwiązywania problemów, wraz z odnośnikami do oficjalnej dokumentacji ngspice i XSPICE.
- Uwzględniono komplet istniejących kursów, rysunki/listy sieci do pobrania oraz dziesięć filmów instruktażowych dotyczących bibliotek, przykładów, porządkowania układu, połączeń wieloarkuszowych i SPICE.
- Doprecyzowano [różnice między funkcjami](../Feature-Differences/), w tym zgodność `.dzn` i pól tekstowych Markdown oraz obsługę XSPICE w przeglądarce.
- Zaktualizowano podręcznik we wszystkich ośmiu obsługiwanych językach, w tym nawigację, nowe strony referencyjne, tekst samouczków i napisy do filmów.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

To wydanie dodaje sformatowane notatki Markdown, wektorowy eksport SVG i elementy sterujące trasowaniem przewodów.

- [Pola tekstowe Markdown](../Text/#markdown-text-boxes): sformatowane notatki z listami, listami zadań i blokami kodu; ten sam renderer wektorowy dla rysunku, eksportu SVG i PDF.
- Formatowanie źródła na żywo utrzymuje widoczne edytowalne znaczniki i korzysta z wybranej czcionki bazowej, zapewniając zgodne położenie kursora, zaznaczanie i zawijanie tekstu.
- [Tryby trasowania przewodów](../Wires/#wire-routing-modes): kompaktowy selektor trasowania pod kątem 90°, 45° i swobodnego, zachowujący aktywny podgląd.
- Przycisk lupy pojawia się tylko po użyciu dotyku na obszarze rysunku.

## v4.0.10 — 6 listopada 2026
{: #v4010--6-november-2026}
{: #v4010}

- Pasek narzędzi edytora pozostaje widoczny, gdy panele biblioteki lub schematu wymagają więcej miejsca w pionie.

## v4.0.9 — 4 listopada 2026
{: #v409--4-november-2026}

### Dodano
{: #added-1}

- [Sterowanie dotykowe](../Touch-controls/), w tym bezpośrednią edycję, przesuwanie dwoma palcami
  i powiększanie gestem szczypania oraz lupę powiększającą z elementami sterującymi Kliknięcie, Przeciągnij/Upuść, Menu i Zamknij
  do precyzyjnego rozmieszczania.
- [Zmieniany rozmiar panel biblioteki i sortowanie symboli](../Using-Symbol-Libraries/),
  w tym alfabetyczne sortowanie wyników wyszukiwania.
- [Tymczasowe ukrywanie wybranych obiektów](../User-guide/#temporarily-hiding-objects)
  oraz polecenie przywracania wszystkich ukrytych obiektów na bieżącym arkuszu.
- Polskie tłumaczenie interfejsu i przetłumaczony tekst w oknie dialogowym Zastąp symbol.

### Naprawiono
{: #fixed-1}

- [Widoczność siatki i przyciąganie](../Snap-to-Grid/) działają niezależnie, a
  ruch za pomocą klawiatury respektuje wyłączone przyciąganie.
- Obrazy bitmapowe są renderowane we wstawionych symbolach bibliotecznych.
- [Klawisz Escape anuluje rysowanie i wstawianie obiektów](../Shortcuts/), także gdy
  fokus mają elementy sterujące paska narzędzi.
- Anulowanie monitu o niezapisane zmiany w wersji desktopowej usuwa oczekujące polecenie zamknięcia.
- Powiększanie gestem szczypania na obszarze rysunku nie kumuluje się już z powiększeniem strony w przeglądarce.
- Ulepszono pozycjonowanie lupy dotykowej, informacje zwrotne wskaźnika, obsługę gestów i przeciąganie.
- Ulepszono działanie okna dialogowego Informacje w wersji desktopowej i macOS.

### Pakowanie i konserwacja
{: #packaging-and-maintenance}

- Zaktualizowano zależności, aby usunąć luki w zabezpieczeniach.
- Usunięto pakiety Linux ARMv7, ponieważ środowisko wykonawcze Electron obsługuje Linux x64
  i ARM64. Pakiety Snap są przeznaczone dla x64; pakiety Debian dla x64 i ARM64.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 maja 2026
{: #v408--3-may-2026}

- Naprawiono obracanie symbolu zasilania podczas zapisywania i ponownego otwierania rysunku.
- Zachowano typy sieci przewodów podczas zapisywania i wczytywania, utrzymując spójność kolorów przewodów.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 kwietnia 2026
{: #v407--13-april-2026}

- Naprawiono drukowanie w aplikacji desktopowej.
- Ulepszono działanie powiększania gestem szczypania, aby zapobiec niekontrolowanemu powiększaniu.
- Dodano renderowanie symboli bibliotecznych po stronie serwera.
- Zautomatyzowano oznaczanie kompilacji produkcyjnych i tworzenie wydań GitHub.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 marca 2026
{: #v406--29-march-2026}

To wydanie zawiera zmiany deweloperskie wprowadzone w ramach wersji 4.0.5; nie ma
osobnego tagu 4.0.5 ani opublikowanego wydania GitHub.

### Dodano
{: #added-2}

- Automatyczne trasowanie przewodów.
- Zastąp symbol umożliwiające zmianę istniejącego komponentu na inny symbol biblioteczny.
- Automatyczne przewijanie podczas przeciągania w pobliżu krawędzi rysunku.
- Zaznaczanie dwukrotnym kliknięciem całego przewodu i zaznaczanie potrójnym kliknięciem poza
  węzłami i rozgałęzieniami typu T.
- Opcję wyłączenia wskaźnika połączenia etykiety.

### Naprawiono i ulepszono
{: #fixed-and-improved}

- Foldery biblioteki są domyślnie otwierane i rozwijane podczas wyszukiwania.
- Ulepszono edycję tekstu, skróty schowka, klawisze nawigacyjne i skróty klawiaturowe
  gdy aktywny jest rysunek.
- Naprawiono zaznaczanie Ctrl-kliknięciem, przeciąganie wielu zaznaczonych obiektów i elementy sterujące wartościami.
- Ramki rysowania i zaznaczania można przeciągać w dowolnym kierunku.
- Naprawiono zamykanie w macOS i ograniczono wielokrotne wczytywanie bibliotek w macOS.
- Naprawiono pozycjonowanie etykiet, tłumaczenie selektora kolorów i przetwarzanie list sieci w tle.
- Poprawiono nazwy instalatora Windows i kompilacji AppX.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag źródłowy, 19 marca 2026
{: #v404--source-tag-19-march-2026}

- Dodano [foldery bibliotek](../Library-Folders/) do porządkowania bibliotek symboli.
- Dodano tłumaczenie interfejsu na niderlandzki.
- Dodano artefakty kompilacji przeglądarkowej i wdrażanie w GitHub Pages.
- Naprawiono pakowanie Snap.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag źródłowy, 15 marca 2026
{: #v403--source-tag-15-march-2026}

- Dostosowano obsługę uruchamiania macOS, aby rozwiązać problem z uruchamianiem.

Tag źródłowy to 4.0.3, chociaż metadane pakietu nadal podają 4.0.2.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marca 2026
{: #v402--14-march-2026}

- Naprawiono okno dialogowe zamykania z niezapisanymi zmianami w Linux.
- Dodano pakiety Debian x64 obok istniejących kompilacji ARM.
- Zaktualizowano narzędzia kompilacji i konfigurację pakowania.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — początkowy tag źródłowy, 13 marca 2026
{: #v401--initial-source-tag-13-march-2026}

Pierwsza migawka źródłowa zawiera już przepisany TinyCAD do użytku w przeglądarce i na
komputerze, z edycją schematów, bibliotekami symboli, obsługą istniejących plików
`.dsn` i `.tclib` oraz przepływami pracy eksportu. Wcześniejszy rozwój nie jest
odnotowany w tym repozytorium.

[Początkowa migawka źródłowa](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Wróć do [zawartości v4](../CONTENTS/)
