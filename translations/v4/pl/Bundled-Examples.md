---
layout: default
---
# Dołączone przykłady
{: #bundled-examples}

Dołączone przykłady to edytowalne rysunki dostarczane z TinyCAD. Pokazują, jak korzystać z bibliotek, objaśniają wybory dotyczące połączeń i zawierają obwody do [samouczków symulacji](../Simulation-Tutorials/). Nie trzeba osobno pobierać ich symboli.

## Otwieranie przykładu
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

Wybierz **Open Example** po prawej stronie ciemnego paska tytułu. Po otwarciu przykładu z instrukcjami pojawi się obok niego przycisk **Explanation**. Użyj tego przycisku, aby wyświetlić lub ukryć panel z objaśnieniami.

### Aplikacja komputerowa
{: #desktop-app}

Wybierz **File → Open Example**. Użyj polecenia **View → View Explanation**, aby wyświetlić lub ukryć instrukcje bieżącego przykładu. Polecenie jest niedostępne, gdy rysunek nie ma powiązanych objaśnień.

</div>

1. Wybierz **Electronics**, **Schematics**, **SPICE tutorial** lub **XSPICE and digital tutorial**.
2. Wybierz przykład, aby zobaczyć jego podgląd i opis.
3. W przypadku pojedynczego schematu wybierz **Open drawing** i odpowiedz na ewentualny monit dotyczący niezapisanych zmian.
4. Przeczytaj objaśnienia, sprawdź połączenia i wypróbuj zmiany. Użyj polecenia **Save As**, aby zachować swoją wersję.

Wybierz **All groups**, aby wrócić do listy grup.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Otwórz przykład sieci i wyświetl jego objaśnienia obok rysunku." %}

## Przykłady wyposażenia i układów
{: #equipment-and-layout-examples}

Otwórz **Electronics**, aby zobaczyć oryginalny wzmacniacz tranzystorowy i stację ESP32. Otwórz **Schematics**, aby wyświetlić pozostałe rysunki z tej tabeli.

| Rysunek | Co przedstawia | Co warto wypróbować |
| --- | --- | --- |
| **Wzmacniacz tranzystorowy** | Oryginalny schemat wzmacniacza tranzystorowego AMP.dsn | Prześledź obwody polaryzacji i sygnału. Aby zobaczyć modelową rekonstrukcję, którą można uruchomić, skorzystaj z [rozdziału 7 samouczka SPICE](../SPICE-Tutorial-07/). |
| **Sieć małego biura** | Router, przełącznik PoE, panel krosowy i zaślepka w szafie, a także terminal dostawcy Internetu, punkt dostępowy i przełącznik biurkowy | Prześledź łącze nadrzędne szafy i przebieg kabli biurowych; dodaj kolejny pasujący panel 1U. |
| **Stacja klimatyczna i wyświetlacz ESP32** | Połączenia sterownika, czujnika i modułu wyświetlacza | Prześledź oznaczone piny zasilania i sygnałowe, a następnie dostosuj wybrane moduły. |
| **Domowa instalacja solarna i akumulatorowa** | Wytwarzanie energii słonecznej, magazynowanie energii i wyposażenie do zarządzania energią w domu na stronie A3 | Prześledź osobno ścieżki zasilania oraz połączenia monitorujące i sterujące. |
| **Studio podcastowe dla dwóch osób** | Mikrofony, mikser/interfejs, komputer do nagrywania i sprzęt odsłuchowy | Prześledź wejścia mikrofonowe, wyjście nagrywania i połączenia słuchawkowe. |
| **Stanowisko do badania obciążenia DC i przebiegów** | Zasilacz, obciążenie, generator przebiegów, oscyloskop i połączenia miernika | Rozróżnij kompletne przewody przyrządów od pojedynczych żył. |
| **Stanowisko silnika DC z wyłącznikami krańcowymi** | Sterownik silnika, motoreduktor, połączenia sterujące i wyłączniki krańcowe | Prześledź osobno zasilanie silnika oraz sygnały PWM/kierunku i sygnały z wyłączników krańcowych. |

Sześć układów wyposażenia zawiera objaśnienia dotyczące połączeń, założeń i możliwych rozszerzeń. Sieć biurowa, plan instalacji solarnej i akumulatorowej oraz studio podcastowe używają także edytowalnych [typów sieci Netlist Types](../Netlist-Editor/#what-you-can-do-in-netlist-types), aby odróżniać grupy kabli kolorem i grubością. Są to rysunki fizyczne/systemowe, bez modeli SPICE. Oryginalny wzmacniacz również jest przykładowym rysunkiem; jego otwarcie nie zamienia go automatycznie w symulację gotową do uruchomienia.

Otwarte gniazda mogą być zamierzone. Przewody dotykające innych punktów końcowych lub gniazd tworzą rzeczywiste połączenia, dlatego przy dostosowywaniu układu należy je dokładnie sprawdzić. Osadzone grafiki i piny sprawiają, że przykłady są przenośne, ale nie zastępują dokumentacji połączeń rzeczywistego urządzenia.

## Projekt stereofonicznego tranzystorowego wzmacniacza słuchawkowego
{: #stereo-transistor-headphone-amplifier-project}

Ten przykład jest dostępny w TinyCAD Desktop i TinyCAD Web z Google Drive, Microsoft OneDrive lub Dropbox, a także w edycji Workspace korzystającej z systemu plików. Zapisz lub zamknij wszystkie niezapisane pliki, a następnie wybierz **Electronics → Stereo transistor headphone amplifier → Open project**. W wersji Desktop wybierz lokalizację docelową, a TinyCAD utworzy w niej podfolder **Amplifier Example**. W przeglądarce wybierz dostawcę podczas otwierania przykładu jako projektu. Jeśli trzeba się zalogować, TinyCAD udostępni przycisk połączenia w oknie dialogowym projektu. Google Drive tworzy folder bezpośrednio w **My Drive**; OneDrive i Dropbox tworzą go w folderze aplikacji TinyCAD. Ponowne otwarcie przykładu tworzy nową kopię z unikatową nazwą folderu.

Schemat stereo odwołuje się do dwóch instancji tego samego obwodu mono oraz osobnego zasilacza. Skorzystaj z [instrukcji przejścia przez hierarchię](../Hierarchical-Designs/#try-the-stereo-amplifier-project), aby poznać trzy rysunki.

## Przykłady symulacji
{: #simulation-examples}

### Samouczek SPICE
{: #spice-tutorial}

Ta grupa odpowiada [kursowi SPICE składającemu się z jedenastu rozdziałów](../SPICE-Tutorial/). Zaczyna się od dzielnika napięcia, a następnie omawia źródła, ładowanie obwodu RC, filtry AC, prostowanie diodowe, rekonstrukcję wzmacniacza tranzystorowego oraz badania projektowe. Pozycja **Start here — using the tutorials** otwiera pierwszy dzielnik i objaśnia przebieg pracy.

Rysunki zawierają osadzone symbole, tekst modeli, ustawienia analizy i zachowane wyniki referencyjne. Dlatego przebieg może być widoczny **przed pierwszym uruchomieniem**. Wybierz **Run**, aby przeprowadzić nowe pomiary dla bieżącego obwodu i ustawień. Sprawdź oczekiwane wartości podane w rozdziale i wprowadź sugerowane zmiany, aby zobaczyć, dlaczego wyniki się zmieniają.

### Samouczek XSPICE i układów cyfrowych
{: #xspice-and-digital-tutorial}

W tej grupie używaj **TinyCAD Desktop**. [Sześcioczęściowy kurs XSPICE](../XSPICE-Tutorial/) omawia tabele prawdy układów logicznych, opóźnienia propagacji, hazardy, przerzutniki, liczniki, połączenia między układami analogowymi i cyfrowymi oraz stany nieokreślone. XSPICE nie jest obsługiwany w wersjach przeglądarkowych. Przeglądarka może jednak otwierać do wyświetlania rysunki zawierające zapisane wyniki XSPICE.

W obu grupach samouczków znajduje się 28 różnych rysunków symulacyjnych. Dodatkowa pozycja „Start here” prowadzi do tego samego dzielnika, który jest używany w pierwszym rozdziale SPICE. Każda lekcja zawiera łącza do rysunków `.dzn` do pobrania i towarzyszących im netlist `.cir` jako alternatywy dla otwierania dołączonej kopii. Pliki `.dzn` otwieraj w TinyCAD; pliki `.cir` to tekst do przeglądania lub użycia z kompatybilnym zewnętrznym symulatorem.

## Zachowywanie własnych eksperymentów
{: #keep-your-experiments}

Edycja otwartej kopii nie zmienia oryginalnego dołączonego przykładu. Ponowne otwarcie tego samego dołączonego przykładu zapewnia świeży punkt wyjścia. Zapisz własny rysunek pod nową nazwą, aby zachować zmiany, a wyniki symulacji zapisz, jeśli chcesz zachować dane liczbowe.

Panel **Explanation** i **Simulation charts** są niezależne. Zamknięcie jednego nie wymaga zamknięcia drugiego. W wersji Desktop wykresy są dostępne przez **View → Show Charts**; w obu produktach użyj na pasku narzędzi polecenia **Simulation → Show charts**.

Udostępniając zapisany rysunek, dołącz wszelkie dodatkowe notatki potrzebne odbiorcy. Dołączone objaśnienia są powiązane z otwieraniem przykładu; nie zakładaj, że zostaną przywrócone po samodzielnym otwarciu zapisanej kopii. Własne notatki tekstowe osadzone na rysunku pozostają częścią pliku.

Przejdź do [pierwszej symulacji](../Simulation/#run-your-first-simulation) lub [przewodnika wprowadzającego do samouczków](../Tutorial-Start-Here/).
