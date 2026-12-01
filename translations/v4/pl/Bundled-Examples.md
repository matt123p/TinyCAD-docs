---
layout: default
---

# Dołączone przykłady
{: #bundled-examples}

Dołączone przykłady to edytowalne rysunki dostarczane z TinyCAD. Pokazują, jak korzystać z bibliotek, objaśniają wybór połączeń i zawierają obwody do [samouczków symulacji](../Simulation-Tutorials/). Nie trzeba osobno pobierać ich symboli.

## Otwieranie przykładu
{: #open-an-example}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

Wybierz **Open Example** po prawej stronie ciemnego paska tytułu, aby otworzyć stronę powitalną. Po otwarciu przykładu z instrukcjami obok niego pojawi się przycisk **Explanation**. Użyj go, aby wyświetlić lub ukryć panel objaśnień.

### Aplikacja komputerowa
{: #desktop-app}

Wybierz **File → Open Example**, poniżej **Open Recent**, aby otworzyć stronę powitalną. Użyj **View → View Explanation**, aby wyświetlić lub ukryć instrukcje dotyczące bieżącego przykładu. To polecenie jest niedostępne, gdy rysunek nie ma powiązanych objaśnień.

</div>

1. W sekcji **Przeglądaj przykłady** wybierz **Electronics**, **Schematics**, **SPICE tutorial** lub **XSPICE and digital tutorial**.
2. Wybierz rysunek, aby zobaczyć jego podgląd i opis. Ten wybór nie zastępuje jeszcze bieżącego rysunku.
3. Wybierz **Open drawing**. Jeśli masz niezapisane zmiany, odpowiedz na pytanie o ich zapisanie, zanim przejdziesz dalej.
4. Przeczytaj objaśnienie, sprawdź połączenia i zmień edytowalną kopię. Użyj **Save As**, aby zachować swoją wersję.

Aby przejrzeć inną grupę, użyj przycisku Wstecz z nazwą bieżącej grupy, a następnie wybierz **All groups**.

{% include video-player.html src="/v4/videos/simulation/examples.mp4" poster="/v4/videos/simulation/examples.jpg" caption="Zobacz, jak współdziałają rysunek urządzenia i jego objaśnienie. Aby otworzyć ten przykład w wersji v4.1.3, wybierz Schematics na stronie powitalnej." %}

## Przykłady urządzeń i układów
{: #equipment-and-layout-examples}

Wybierz **Electronics**, aby otworzyć wzmacniacz tranzystorowy i stację klimatyczną ESP32. Wybierz **Schematics**, aby otworzyć pięć pozostałych rysunków.

| Rysunek | Co przedstawia | Co warto wypróbować |
| --- | --- | --- |
| **Wzmacniacz tranzystorowy** | Oryginalny schemat wzmacniacza tranzystorowego AMP.dsn | Prześledź ścieżki polaryzacji i sygnału. Aby uzyskać odtworzony model, który można uruchomić, użyj [rozdziału 7 samouczka SPICE](../SPICE-Tutorial-07/). |
| **Sieć w małym biurze** | Router, przełącznik PoE, panel krosowy i pusty panel w szafie rack, a także terminal dostawcy Internetu, punkt dostępowy i przełącznik biurkowy | Prześledź łącze nadrzędne szafy rack i przebieg kabli w biurze, a następnie spróbuj dodać kolejny pasujący panel 1U. |
| **Stacja klimatyczna i wyświetlacz ESP32** | Połączenia kontrolera, czujnika i modułu wyświetlacza | Prześledź oznaczone piny zasilania i sygnałowe, a następnie dostosuj wybrane moduły. |
| **Domowa instalacja fotowoltaiczna z akumulatorem** | Wytwarzanie energii słonecznej, magazynowanie i urządzenia do zarządzania energią w domu, przedstawione na stronie A3 | Prześledź osobno ścieżki zasilania oraz łącza monitorujące i sterujące. |
| **Studio podcastowe dla dwóch osób** | Mikrofony, mikser/interfejs, komputer do nagrywania i odsłuch | Prześledź wejścia mikrofonowe, wyjście nagrywania i tory słuchawkowe. |
| **Stanowisko z obciążeniem DC i generatorem przebiegów** | Połączenia fizycznego zasilacza, obciążenia, generatora przebiegów, oscyloskopu i miernika | Rozróżnij kompletne przewody przyrządów od pojedynczych przewodów. |
| **Stanowisko z silnikiem DC i wyłącznikami krańcowymi** | Sterownik silnika, silnik z przekładnią, połączenia sterujące i wyłączniki krańcowe | Prześledź osobno zasilanie silnika oraz sygnały PWM/kierunku i sygnały wyłączników krańcowych. |

Objaśnienia do sześciu układów urządzeń opisują ich połączenia, założenia i możliwe rozszerzenia. Są to rysunki fizyczne/systemowe, bez modeli SPICE. Oryginalny wzmacniacz jest również przykładem rysunku; jego otwarcie nie powoduje automatycznej zmiany w gotową do uruchomienia symulację.

W sieci małego biura, domowej instalacji fotowoltaicznej z akumulatorem i studiu podcastowym użyto [typów sieci](../Netlist-Editor/), aby rozróżnić grupy kabli za pomocą koloru i szerokości linii. Wybierz przewód i otwórz **Netlist Types**, aby edytować wygląd jego typu.

Nieużywane gniazda mogą być zamierzone. Przewody stykające się z innymi punktami końcowymi lub gniazdami tworzą rzeczywiste połączenia, dlatego dokładnie je sprawdź podczas dostosowywania układu. Osadzone grafiki i piny sprawiają, że te przykłady można przenosić, ale nie zastępują dokumentacji okablowania rzeczywistego urządzenia.

## Przykłady symulacji
{: #simulation-examples}

### Samouczek SPICE
{: #spice-tutorial}

Ta grupa odpowiada [kursowi SPICE składającemu się z jedenastu rozdziałów](../SPICE-Tutorial/). Zaczyna się od dzielnika napięcia, a następnie omawia źródła, ładowanie obwodu RC, filtry AC, prostowanie diodowe, odtworzony wzmacniacz tranzystorowy i badania projektowe. Pozycja **Start here — using the tutorials** otwiera pierwszy dzielnik i wyjaśnia przebieg pracy.

Rysunki zawierają osadzone symbole, tekst modeli, ustawienia analizy i zachowane wyniki odniesienia. Dlatego przebieg może być widoczny **przed pierwszym uruchomieniem**. Wybierz **Run**, aby przeprowadzić nową akwizycję dla bieżącego obwodu i ustawień. Kieruj się oczekiwanymi wartościami podanymi w rozdziale i wprowadzaj sugerowane zmiany, aby zobaczyć, dlaczego wynik się zmienia.

### Samouczek XSPICE i układów cyfrowych
{: #xspice-and-digital-tutorial}

W tej grupie używaj **TinyCAD Desktop**. [Kurs XSPICE składający się z sześciu rozdziałów](../XSPICE-Tutorial/) omawia tabele prawdy układów logicznych, opóźnienie propagacji, hazardy, przerzutniki, liczniki, interfejsy analogowo-cyfrowe i stany nieznane. XSPICE nie jest obsługiwany w wersjach przeglądarkowych. W przeglądarce można jednak otwierać do przeglądania rysunki zawierające zapisane wyniki XSPICE.

W obu grupach samouczków znajduje się 28 różnych rysunków symulacyjnych. Dodatkowa pozycja „Start here” prowadzi do tego samego dzielnika, który jest używany w pierwszym rozdziale samouczka SPICE. Każda lekcja zawiera odsyłacze do rysunków `.dzn` do pobrania i towarzyszących im netlist `.cir`, stanowiących alternatywę dla otwierania dołączonej kopii. Otwieraj pliki `.dzn` w TinyCAD; pliki `.cir` to tekst przeznaczony do przeglądania lub używania w zgodnym zewnętrznym symulatorze.

## Zachowaj swoje eksperymenty
{: #keep-your-experiments}

Dołączony oryginał pozostaje niezmieniony, gdy edytujesz jego otwartą kopię. Ponowne otwarcie tego samego dołączonego przykładu zapewnia świeży punkt wyjścia. Zapisz własny rysunek pod nową nazwą, aby zachować zmiany, a wyniki symulacji zapisz, jeśli chcesz zachować dane liczbowe.

Panel **Explanation** i **Simulation charts** są niezależne. Zamknięcie jednego z nich nie wymaga zamknięcia drugiego. W wersji Desktop wykresy są dostępne przez **View → Show Charts**; w obu produktach użyj na pasku narzędzi polecenia **Simulation → Show charts**.

Podczas udostępniania zapisanego rysunku dołącz wszelkie osobne notatki potrzebne odbiorcy. Dołączone objaśnienia są powiązane z otwieraniem przykładu; nie zakładaj, że zostaną przywrócone po samodzielnym otwarciu zapisanej kopii. Notatki tekstowe osadzone we własnym rysunku pozostają częścią pliku.

Przejdź do [pierwszej symulacji](../Simulation/#run-your-first-simulation) lub [przewodnika rozpoczynającego samouczek](../Tutorial-Start-Here/).
