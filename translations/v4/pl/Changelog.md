---
layout: default
---

# Dziennik zmian TinyCAD
{: #tinycad-changelog}


## v4.1.3 — 1 grudnia 2026
{: #v413--1-december-2026}
{: #v413}

To wydanie dodaje stronę powitalną z lokalizowaną pomocą, większą kontrolę nad etykietami symboli oraz łatwiejszą edycję stylów przewodów.

- [Strona powitalna](../Getting-started/#welcome-page) wyświetla wersję TinyCAD i udostępnia skróty umożliwiające rozpoczęcie rysowania, otwarcie plików i powrót do ostatniej pracy. Można wybrać, czy strona ma być wyświetlana przy uruchamianiu.
- Otwieraj pierwsze przewodniki po rysowaniu, symulacji i Asystencie AI w [wybranym języku](../Language-translation/). TinyCAD uruchamia się w pierwszym obsługiwanym języku systemu lub przeglądarki i zapamiętuje wybór.
- Ustaw [czcionki i rozmiary atrybutów symboli](../Symbols/) dla całego rysunku i zmieniaj je dla jednego lub większej liczby zaznaczonych symboli.
- Użyj polecenia [Właściwości przewodu (Wire Properties)](../Wires/#wire-netlist-type), aby ustawić typ połączonej sieci. Ustawiaj kolory przewodów, etykiet i symboli zasilania w [edytorze typów sieci (Netlist Types editor)](../Netlist-Editor/) za pomocą próbek kolorów, pól Hex i RGB albo kontrolek odcienia, nasycenia i jasności.
- [Dołączone przykłady](../Bundled-Examples/) są uporządkowane w kategorie **Elektronika**, **Schematy**, **Samouczek SPICE** oraz **Samouczek XSPICE i układów cyfrowych**. Przykłady sieci, instalacji fotowoltaicznej i podcastu rozróżniają grupy kabli za pomocą edytowalnych kolorów i szerokości przewodów.
- [Pogrubione i pochylone notatki na rysunku](../Text/#editable-markdown-source) zawijają się w polach tekstowych zarówno w trybie przeglądania, jak i edycji.
- Okno dialogowe Informacje o programie ma tytuł **TinyCAD**.

[Pliki do pobrania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.3)

## v4.1.2 — 24 listopada 2026
{: #v412--24-november-2026}
{: #v412}

To wydanie przywraca bezpośrednie drukowanie w systemie Windows, ulepsza standardowe nazwy symboli bibliotecznych i rozszerza katalog dołączonych modeli SPICE.

### Drukowanie i ustawienia strony
{: #printing-and-page-setup}

- [Podgląd wydruku w aplikacji desktopowej](../Printing/) umożliwia wybór arkuszy oraz zapisanie ustawień drukarki, rozmiaru papieru, orientacji, liczby kopii, trybu kolorów i druku dwustronnego. Polecenie **Drukuj** wysyła wybrane arkusze bezpośrednio do wybranej drukarki lub drukarki domyślnej systemu.
- Polecenie **Zaawansowane drukowanie… (Advanced Print…)** otwiera plik PDF z wybranymi arkuszami. W systemie Linux TinyCAD otwiera również systemowe okno drukowania i pozostawia plik PDF otwarty po anulowaniu. Drukowanie bezpośrednie działa także przy uruchamianiu TinyCAD z narzędzi takich jak VS Code Snap w środowisku GNOME Wayland.
- [Rozmiar strony](../Page-Size/) przyjmuje wymiary w milimetrach lub calach.

### Symbole i przykłady
{: #symbols-and-examples}

- Nowo wstawione symbole ze standardowej biblioteki domyślnie wyświetlają edytowalne pole **Nazwa**. Z grafiki usunięto powielone podpisy nazw.
- Dołączone rysunki wyposażenia i sieci demonstrują formatowanie Markdown w notatkach.

### Symulacja
{: #simulation}

- Wyszukuj [dołączone modele SPICE](../Bundled-SPICE-Models/) w trybie offline w edytorze symboli lub na wstawionym komponencie. Wszystkie 29 symboli SPICE essentials ma połączone modele i wstępnie ustawione mapowania wyprowadzeń, w tym modele OpenJellyBean dla LM358 i LM324.
- Gdy użytkownik poprosi o pomoc dotyczącą SPICE, [asystent AI](../AI-Assistant/) w aplikacji desktopowej może przeszukiwać katalog, sprawdzać tekst modeli i mapowania wyprowadzeń oraz dołączać lub ustawiać model.
- [Import symboli KiCad](../Importing-Symbols-from-KiCAD/) zachowuje obsługiwane osadzone lub dołączone modele SPICE jako edytowalne definicje niestandardowe, w tym mapowania wyprowadzeń i nadpisania parametrów.
- Standardowe komponenty w samouczkach SPICE i XSPICE korzystają z połączonych modeli i zachowują pierwotne wyniki symulacji.

[Pliki do pobrania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 listopada 2026
{: #v411--20-november-2026}
{: #v411}

- Naprawiono uruchamianie pakietu Linux Snap przez dołączenie bibliotek środowiska wykonawczego Electron i użycie XWayland na pulpitach Wayland.

[Pliki do pobrania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 listopada 2026
{: #v410--18-november-2026}
{: #v410}

### Dodano
{: #added}

- [Wspomagana przez AI edycja symboli, bibliotek i układów](../AI-Assistant/), w tym dołączanie kart katalogowych/obrazów, wyszukiwanie symboli lokalnie i online, bezpośrednie zmiany aktywnego dokumentu, możliwość cofania zmian, ustawienia dostawcy/modelu oraz lokalne połączenia z Ollama.

- [Zintegrowana symulacja](../Simulation/) z użyciem lokalnego ngspice w przeglądarce i aplikacji Desktop, obejmująca analizy punktu pracy, stanów nieustalonych, AC, przemiatania DC, szumów, transmitancji i biegunów oraz zer. W aplikacji Desktop obsługiwany jest [XSPICE sterowany zdarzeniami](../XSPICE/).
- [Źródła, sondy i przyrządy wirtualne](../Simulation-Sources-and-Instruments/), w tym oscyloskopy, multimetry, generatory funkcyjne i zasilacze laboratoryjne.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) do dostrajania, przemiatań, pomiarów o nazwach własnych, wymagań, nakładek DC, analiz tolerancji, przypadków testowych oraz badania mocy i naprężeń.
- [Skompresowane rysunki `.dzn`](../Simulation/#dzn-simulation-drawings), które przechowują razem układ, modele, ustawienia symulacji i opcjonalne wyniki. Historia przebiegów i eksport wyników ułatwiają porównywanie i udostępnianie; zapis bez wyników tworzy mniejszą kopię.
- [Dołączone biblioteki](../Bundled-Libraries/) układów sieciowych, płyt embedded i modułów inteligentnego domu, sprzętu audio i laboratoryjnego, silników i układów ruchu oraz instalacji fotowoltaicznych i akumulatorowych, a także biblioteki modeli SPICE, układów logicznych, funkcjonalnych i czujników. Wybierz je na karcie Standardowe w selektorze bibliotek.
- [Siedem edytowalnych przykładów rysunków](../Bundled-Examples/) obejmujących pierwotny wzmacniacz tranzystorowy, sieć biurową, stację klimatyczną/wyświetlającą ESP32, dom zasilany energią słoneczną i akumulatorową, studio podcastowe, stanowisko laboratoryjne oraz stanowisko sterowania silnikiem, z osadzonymi symbolami i objaśnieniami.
- [Samouczki SPICE i XSPICE](../Simulation-Tutorials/): jedenaście rozdziałów analogowych i sześć cyfrowych, zawierających 28 różnych uruchamialnych rysunków, definicje modeli, ustawienia analizy i zachowane przebiegi referencyjne.
- [Porządkowanie układu](../Layout-Tidy-Up/) całych arkuszy lub wybranych elementów z siłą Niska/Średnia/Wysoka, możliwością anulowania, sprawdzaniem połączeń i cofnięciem jednym krokiem.

### Zmieniono
{: #changed}

- Polecenia Otwórz przykład i Objaśnienie znajdują się na pasku tytułu przeglądarki. W aplikacji Desktop są dostępne polecenia Plik → Otwórz przykład i Widok → Wyświetl objaśnienie.
- Menu Widok w aplikacji Desktop zawiera polecenie Pokaż wykresy; menu Symulacja na pasku narzędzi zachowuje przełącznik wykresów.
- Automatyczny układ znajduje się obok polecenia Symulacja na pasku narzędzi i jest również dostępny w menu Narzędzia aplikacji Desktop.

### Naprawiono
{: #fixed}

- Przywrócono przeciągane podglądy grafiki komponentów w wynikach selektorów Standard, My Libraries i Online.
- Zmniejszono grafikę sterowników wbudowanych, czujników i wyświetlaczy do praktycznych rozmiarów układu strony, zachowując tożsamość pinów i położenie przewodów.
- Zapobiegano tworzeniu niepożądanych połączeń przez zmiany układu na końcach przewodów, zagięciach i gniazdach; poprawiono wyprowadzenia pinów i usunięto zbędne objazdy.
- Usunięto małe pola etykiet zacisków nakładające się na tekst w symbolach laboratoryjnych i sterowania ruchem oraz zaktualizowano powiązane przykłady.
- Ulepszono raportowanie błędów symulacji i diagnostykę, uruchamianie wzmacniaczy w przeglądarce, wyskakujące okna wykresów oraz niezależne panele objaśnień przykładów.

- Zastosuj kolor tła strony, gdy linijki są ukryte, i napraw awarię występującą podczas zaznaczania ukrytego pinu.

### Podręcznik
{: #manual}

- Dodano [przewodnik po obrazach](../Images/) obejmujący kopiowanie i wklejanie, import plików i konwersję formatów, stałe proporcje, przycinanie pikseli oraz zapisywanie obrazów wraz z rysunkiem.

- Dodano kompletny [przewodnik po asystencie AI ](../AI-Assistant/) obejmujący tworzenie symboli/bibliotek i obwodów, konfigurację dostawcy ze zrzutami ekranu, lokalną instancję Ollama, załączniki do dokumentów, przykładowe polecenia oraz weryfikację wygenerowanych wyników.

- Dodano przewodniki dotyczące znajdowania i używania dołączonych bibliotek i przykładów oraz zastąpiono opis SPICE ograniczony do eksportu zintegrowanym procesem symulacji.
- Dodano materiały referencyjne dotyczące analiz, modeli, przyrządów, wykresów, pomiarów i rozwiązywania problemów, wraz z odnośnikami do oficjalnej dokumentacji ngspice i XSPICE.
- Dołączono wszystkie istniejące kursy, rysunki/listy połączeń do pobrania oraz dziesięć filmowych instruktaży dotyczących bibliotek, przykładów, porządkowania układu, połączeń między arkuszami i SPICE.
- Doprecyzowano [różnice między funkcjami](../Feature-Differences/), w tym `.dzn` oraz zgodność pól tekstowych Markdown i obsługę XSPICE w przeglądarce.
- Zaktualizowano podręcznik we wszystkich ośmiu obsługiwanych językach, w tym nawigację, nowe strony referencyjne, tekst samouczków i napisy do filmów.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

To wydanie wprowadza sformatowane notatki Markdown, wektorowy zapis SVG i ustawienia trasowania przewodów.

- [Pola tekstowe Markdown](../Text/#markdown-text-boxes): sformatowane notatki z listami, listami zadań i blokami kodu; ten sam renderer wektorowy dla rysunku, eksportu SVG i PDF.
- Formatowanie źródła na żywo pozostawia widoczne edytowalne znaczniki i uwzględnia wybraną czcionkę bazową, zapewniając zgodne położenie kursora, zaznaczanie i zawijanie tekstu.
- [Tryby trasowania przewodów](../Wires/#wire-routing-modes): kompaktowy selektor trasowania 90°, 45° i Free, zachowujący aktywny podgląd.
- Przycisk lupy pojawia się dopiero po użyciu dotyku na obszarze roboczym rysunku.

## v4.0.10 — 6 listopada 2026
{: #v4010--6-november-2026}
{: #v4010}

- Pasek narzędzi edytora pozostaje widoczny, gdy panele biblioteki lub schematu wymagają więcej miejsca w pionie.

## v4.0.9 — 4 listopada 2026
{: #v409--4-november-2026}

### Dodano
{: #added-1}

- [Sterowanie dotykowe](../Touch-controls/), w tym bezpośrednia edycja, przesuwanie dwoma palcami
  i powiększanie gestem szczypania oraz lupa z kontrolkami Kliknij, Przeciągnij/Upuść, Menu i Zamknij
  umożliwiająca precyzyjne rozmieszczanie.
- [Zmienny rozmiar panelu biblioteki i sortowanie symboli](../Using-Symbol-Libraries/),
  w tym alfabetyczne sortowanie wyników wyszukiwania.
- [Tymczasowe ukrywanie zaznaczonych obiektów](../User-guide/#temporarily-hiding-objects)
  oraz polecenie przywracające wszystkie ukryte obiekty na bieżącym arkuszu.
- Polskie tłumaczenie interfejsu i przetłumaczony tekst w oknie dialogowym Zamień symbol.

### Naprawiono
{: #fixed-1}

- [Widoczność siatki i przyciąganie](../Snap-to-Grid/) działają niezależnie, a
  przesuwanie za pomocą klawiatury uwzględnia wyłączenie przyciągania.
- Obrazy bitmapowe są renderowane w umieszczonych symbolach bibliotecznych.
- [Escape anuluje rysowanie i umieszczanie](../Shortcuts/), także gdy
  fokus znajduje się na elementach paska narzędzi.
- Anulowanie monitu o niezapisanych zmianach w aplikacji Desktop usuwa oczekujące zamknięcie.
- Powiększanie przez uszczypnięcie na obszarze roboczym nie nakłada się już na powiększenie strony w przeglądarce.
- Ulepszono położenie lupy dotykowej, informację zwrotną kursora, obsługę gestów i przeciąganie.
- Ulepszono działanie okna About w aplikacji Desktop i systemie macOS.

### Pakowanie i konserwacja
{: #packaging-and-maintenance}

- Zaktualizowano zależności w celu usunięcia luk bezpieczeństwa.
- Usunięto pakiety Linux ARMv7, ponieważ środowisko uruchomieniowe Electron obsługuje Linux x64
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

- Naprawiono drukowanie w aplikacji Desktop.
- Ulepszono powiększanie przez uszczypnięcie, aby zapobiec niekontrolowanemu powiększaniu.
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
- Polecenie Zamień symbol umożliwiające zmianę istniejącego komponentu na inny symbol biblioteczny.
- Automatyczne przewijanie podczas przeciągania blisko krawędzi rysunku.
- Zaznaczanie całego przewodu dwukrotnym kliknięciem oraz zaznaczanie poza węzłami i rozgałęzieniami typu T trzykrotnym kliknięciem.
- Opcja wyłączania wskaźnika połączenia etykiety.

### Naprawiono i ulepszono
{: #fixed-and-improved}

- Foldery bibliotek są domyślnie otwarte i rozwijają się podczas wyszukiwania.
- Ulepszono edycję tekstu, skróty schowka, klawisze nawigacyjne i skróty
  klawiaturowe, gdy fokus znajduje się na rysunku.
- Naprawiono zaznaczanie Ctrl-kliknięciem, przeciąganie wielu zaznaczonych obiektów i pokrętła.
- Prostokąty rysowania i zaznaczania można przeciągać w dowolnym kierunku.
- Naprawiono zamykanie w systemie macOS i ograniczono wielokrotne ładowanie bibliotek w macOS.
- Naprawiono pozycjonowanie etykiet, tłumaczenie selektora kolorów i przetwarzanie list sieci połączeń w tle.
- Poprawiono nazwy instalatora Windows i kompilacji AppX.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — tag źródłowy, 19 marca 2026
{: #v404--source-tag-19-march-2026}

- Dodano [foldery bibliotek](../Library-Folders/) do porządkowania bibliotek symboli.
- Dodano niderlandzkie tłumaczenie interfejsu.
- Dodano artefakty kompilacji przeglądarkowej i wdrażanie w GitHub Pages.
- Naprawiono pakowanie Snap.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — tag źródłowy, 15 marca 2026
{: #v403--source-tag-15-march-2026}

- Zmieniono obsługę uruchamiania macOS, aby rozwiązać problem z uruchomieniem.

Tag źródłowy to 4.0.3, chociaż metadane pakietu nadal podają wersję 4.0.2.

[Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 marca 2026
{: #v402--14-march-2026}

- Naprawiono okno zamykania z niezapisanymi zmianami w systemie Linux.
- Dodano pakiety Debian x64 obok istniejących kompilacji ARM.
- Zaktualizowano narzędzia kompilacji i konfigurację pakowania.

[Pobieranie wydania](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Zmiany w kodzie źródłowym](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — początkowy tag źródłowy, 13 marca 2026
{: #v401--initial-source-tag-13-march-2026}

Pierwsza migawka kodu źródłowego zawiera już przepisany TinyCAD do użytku w przeglądarce i
na komputerze, z edycją schematów, bibliotekami symboli, obsługą istniejących
plików `.dsn` i `.tclib` oraz procesami eksportu. Wcześniejszy rozwój nie jest
odnotowany w tym repozytorium.

[Początkowa migawka kodu źródłowego](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Wróć do [spisu treści v4](../CONTENTS/)
