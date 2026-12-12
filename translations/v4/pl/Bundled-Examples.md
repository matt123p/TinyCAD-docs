---
layout: default
---
# Poznaj przykładowe rysunki
{: #explore-example-drawings}

Dołączone przykłady to edytowalne rysunki dostarczane z TinyCAD. Pokazują, jak korzystać z bibliotek, wyjaśniają wybory dotyczące połączeń i zawierają układy do [samouczków symulacji](../Simulation-Tutorials/). Nie trzeba osobno pobierać ich symboli.

## Otwieranie przykładu
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

Wybierz **Otwórz przykład (Open Example)** po prawej stronie ciemnego paska tytułu. Po otwarciu przykładu zawierającego instrukcje obok pojawi się przycisk **Objaśnienie (Explanation)**. Użyj go, aby pokazać lub ukryć panel objaśnień.

### Aplikacja komputerowa
{: #desktop-app}

Wybierz **Plik → Otwórz przykład (File → Open Example)**. Użyj polecenia **Widok → Wyświetl objaśnienie (View → View Explanation)**, aby pokazać lub ukryć instrukcje dotyczące bieżącego przykładu. Polecenie jest niedostępne, gdy rysunek nie ma powiązanego objaśnienia.

</div>

1. Wybierz **Elektronika (Electronics)**, **Schematy (Schematics)**, **Samouczek SPICE (SPICE tutorial)** lub **Samouczek XSPICE i układów cyfrowych (XSPICE and digital tutorial)**.
2. Wybierz przykład, aby zobaczyć jego podgląd i opis.
3. W przypadku pojedynczego schematu wybierz **Otwórz rysunek (Open drawing)** i odpowiedz na ewentualny monit dotyczący niezapisanych zmian.
4. Przeczytaj objaśnienie, sprawdź połączenia i wypróbuj zmiany. Użyj polecenia **Zapisz jako (Save As)**, aby zachować swoją wersję.

Wybierz **Wszystkie grupy (All groups)**, aby wrócić do listy grup.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Otwórz przykład sieci i wyświetl objaśnienie obok rysunku." %}

## Przykłady wyposażenia i układów
{: #equipment-and-layout-examples}

Otwórz **Elektronikę (Electronics)**, aby zobaczyć oryginalny wzmacniacz tranzystorowy i stację ESP32. Otwórz **Schematy (Schematics)**, aby wyświetlić pozostałe rysunki z tej tabeli.

| Rysunek | Co przedstawia | Co warto wypróbować |
| --- | --- | --- |
| **Wzmacniacz tranzystorowy** | Oryginalny schemat wzmacniacza tranzystorowego AMP.dsn | Prześledź ścieżki polaryzacji i sygnału. Aby uzyskać modelowaną, gotową do uruchomienia rekonstrukcję, skorzystaj z [rozdziału 7 samouczka SPICE.](../SPICE-Tutorial-07/) |
| **Sieć małego biura** | Router, przełącznik PoE, panel krosowy i zaślepiony panel w szafie, a także terminal ISP, punkt dostępowy i przełącznik biurkowy | Prześledź łącze nadrzędne szafy i przebieg kabli biurowych; dodaj kolejny pasujący panel 1U. |
| **Stacja klimatyczna i wyświetlacz ESP32** | Połączenia kontrolera, czujnika i modułu wyświetlacza | Prześledź opisane piny zasilania i sygnałowe, a następnie dostosuj wybrane moduły. |
| **Domowa instalacja solarna i akumulatorowa** | Wytwarzanie energii słonecznej, magazynowanie energii i wyposażenie energetyczne domu na stronie A3 | Prześledź osobno ścieżki zasilania oraz połączenia monitorujące i sterujące. |
| **Studio podcastowe dla dwóch osób** | Mikrofony, mikser/interfejs, komputer do nagrywania i odsłuch | Prześledź wejścia mikrofonowe, wyjście nagrywania i tory słuchawkowe. |
| **Stanowisko do badania obciążenia DC i przebiegów** | Połączenia zasilacza, obciążenia, generatora przebiegów, oscyloskopu i miernika | Odróżnij kompletne przewody przyrządów od pojedynczych przewodów. |
| **Stanowisko silnika DC i sterowania krańcowego** | Sterownik silnika, silnik z przekładnią, połączenia sterujące i wyłączniki krańcowe | Prześledź osobno zasilanie silnika oraz sygnały PWM/kierunku i sygnały krańcowe. |

Sześć układów wyposażenia zawiera objaśnienia dotyczące połączeń, przyjętych założeń i możliwych rozszerzeń. Sieć biurowa, plan instalacji solarnej i akumulatorowej oraz studio podcastowe wykorzystują także edytowalne [typy netlist](../Netlist-Editor/#what-you-can-do-in-netlist-types), aby odróżnić grupy kabli kolorem i grubością. Są to rysunki fizyczne/systemowe, bez modeli SPICE. Oryginalny wzmacniacz jest również przykładowym rysunkiem; jego otwarcie nie zmienia go automatycznie w symulację gotową do uruchomienia.

Otwarte gniazda mogą być zamierzone. Przewody stykające się z innymi punktami końcowymi lub gniazdami tworzą rzeczywiste połączenia, dlatego przy dostosowywaniu układu należy je dokładnie sprawdzić. Osadzone grafiki i piny sprawiają, że przykłady są przenośne, ale nie zastępują dokumentacji okablowania rzeczywistego urządzenia.

## Projekt stereofonicznego tranzystorowego wzmacniacza słuchawkowego
{: #stereo-transistor-headphone-amplifier-project}

Ten przykład jest dostępny w TinyCAD Desktop oraz TinyCAD Web z Google Drive, Microsoft OneDrive lub Dropbox, a także w wersji Workspace korzystającej z systemu plików. Zapisz lub zamknij wszystkie niezapisane pliki, a następnie wybierz **Elektronika → Stereofoniczny tranzystorowy wzmacniacz słuchawkowy → Otwórz projekt (Electronics → Stereo transistor headphone amplifier → Open project)**. W wersji Desktop wybierz miejsce docelowe, a TinyCAD utworzy tam podfolder **Amplifier Example**. W przeglądarce wybierz dostawcę podczas otwierania przykładu jako projektu. Jeśli trzeba się zalogować, TinyCAD udostępni przycisk połączenia w oknie projektu. Google Drive tworzy folder bezpośrednio w **Moim dysku (My Drive)**; OneDrive i Dropbox tworzą go w folderze aplikacji TinyCAD. Ponowne otwarcie przykładu tworzy nową kopię z unikatową nazwą folderu.

Schemat stereofoniczny łączy się z dwiema instancjami tego samego obwodu monofonicznego oraz osobnym zasilaczem. Użyj [instrukcji przejścia przez hierarchię](../Hierarchical-Designs/#try-the-stereo-amplifier-project), aby zapoznać się z trzema rysunkami.

## Przykłady symulacji
{: #simulation-examples}

### Samouczek SPICE
{: #spice-tutorial}

Ta grupa obejmuje [jedenastorozdziałowy kurs SPICE.](../SPICE-Tutorial/) Zaczyna się od dzielnika napięcia, a następnie omawia źródła, ładowanie obwodu RC, filtry AC, prostowanie diodowe, zrekonstruowany wzmacniacz tranzystorowy i badania projektowe. Pozycja **Zacznij tutaj — korzystanie z samouczków (Start here — using the tutorials)** otwiera pierwszy dzielnik i objaśnia przebieg pracy.

Rysunki zawierają osadzone symbole, tekst modeli, ustawienia analizy i zachowane wyniki referencyjne. Dlatego przebieg może być widoczny **jeszcze przed pierwszym uruchomieniem**. Wybierz **Uruchom (Run)**, aby wykonać nowy pomiar dla bieżącego obwodu i ustawień. Porównaj wyniki z wartościami oczekiwanymi podanymi w rozdziale i wprowadź sugerowane zmiany, aby zobaczyć, dlaczego wynik się zmienia.

### Samouczek XSPICE i układów cyfrowych
{: #xspice-and-digital-tutorial}

Do tej grupy użyj **TinyCAD Desktop**. [Sześciorozdziałowy kurs XSPICE](../XSPICE-Tutorial/) obejmuje tablice prawdy układów logicznych, opóźnienie propagacji, hazardy, przerzutniki, liczniki, mostki analogowo-cyfrowe i stany nieokreślone. XSPICE nie jest obsługiwany w wersjach przeglądarkowych. W przeglądarce można jednak otwierać do wyświetlania rysunki zawierające zapisane wyniki XSPICE.

W obu grupach samouczków znajduje się 28 różnych rysunków symulacyjnych. Dodatkowa pozycja „Zacznij tutaj” prowadzi do tego samego dzielnika, który jest używany w pierwszym rozdziale SPICE. Każda lekcja zawiera łącza do pobrania rysunków `.dzn` i towarzyszących im netlist `.cir` jako alternatywę dla otwierania dołączonej kopii. Otwórz pliki `.dzn` w TinyCAD; pliki `.cir` zawierają tekst do przeglądania lub użycia z kompatybilnym zewnętrznym symulatorem.

## Zachowaj swoje eksperymenty
{: #keep-your-experiments}

Dołączony oryginał pozostaje niezmieniony podczas edycji otwartej kopii. Ponowne otwarcie tego samego dołączonego przykładu zapewnia świeży punkt wyjścia. Zapisz własny rysunek pod nową nazwą, aby zachować zmiany, a wyniki symulacji zapisz, jeśli chcesz zachować dane liczbowe.

Panel **Objaśnienie (Explanation)** i **Wykresy symulacji (Simulation charts)** działają niezależnie. Zamknięcie jednego nie wymaga zamknięcia drugiego. W wersji Desktop wykresy są dostępne przez **Widok → Pokaż wykresy (View → Show Charts)**; w obu produktach użyj polecenia **Symulacja → Pokaż wykresy (Simulation → Show charts)** na pasku narzędzi.

Jeśli udostępniasz zapisany rysunek, dołącz wszelkie osobne notatki potrzebne odbiorcy. Dołączone objaśnienie jest powiązane z otwieraniem przykładu; nie zakładaj, że zostanie ponownie wyświetlone po samodzielnym otwarciu zapisanej kopii. Notatki tekstowe osadzone bezpośrednio na rysunku pozostają częścią pliku.

Przejdź dalej do [pierwszej symulacji](../Simulation/#run-your-first-simulation) lub [przewodnika rozpoczynającego samouczek](../Tutorial-Start-Here/).
