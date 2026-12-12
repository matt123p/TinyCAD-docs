---
layout: default
---
# Symulacja obwodu
{: #simulating-a-circuit}

TinyCAD może uruchamiać symulacje obwodów elektronicznych, przedstawiać wyniki na wykresach i mierzyć zachowanie obwodu bez opuszczania rysunku. Zintegrowanym silnikiem jest **ngspice**. Zarówno przeglądarka, jak i aplikacja Desktop zawierają własny silnik; do zintegrowanego przepływu pracy nie jest potrzebna osobna instalacja ngspice.

## Wybierz punkt wyjścia
{: #choose-a-starting-point}

- **Wypróbuj działający przykład.** [Uruchom dzielnik](../First-simulation/) i sprawdź, czy w jego punkcie środkowym jest 2.5 V.
- **Przetestuj własny projekt.** [Przygotuj istniejący schemat](../Prepare-simulation/) lub [zbuduj nową symulację](#build-a-new-simulation).
- **Ucz się krok po kroku.** Skorzystaj z [kursu analogowego SPICE](../SPICE-Tutorial/) lub [kursu cyfrowego XSPICE](../XSPICE-Tutorial/).

W przypadku istniejącego eksperymentu [wybierz analizę](../Simulation-Analyses/), [porównaj pomiary](../Simulation-Charts-and-Measurements/) albo [zapisz i udostępnij wyniki](#save-and-share-results).

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Znajdź modele SPICE dla swojego obwodu**

Poproś asystenta o przeszukanie dołączonego katalogu, sprawdzenie mapowania wyprowadzeń i wskazanie brakujących modeli. Jeśli zaproponuje zamiennik, zapytaj, jakie zachowania przybliża i co pozostaje nieznane.

**AI może się mylić. Nie polegaj na AI przy projektowaniu krytycznych obwodów.**
{: .manual-ai-warning}

[Połącz asystenta AI](../AI-Setup/)
[Znajdź i sprawdź model SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Co oblicza symulator obwodów
{: #what-a-circuit-simulator-calculates}

SPICE oznacza *Simulation Program with Integrated Circuit Emphasis* (program symulacyjny z naciskiem na układy scalone). Symulator rozwiązuje model matematyczny połączonego obwodu: rezystory wiążą napięcie z prądem, kondensatory i cewki magazynują energię, a modele półprzewodników opisują zachowanie nieliniowe. Może wyznaczyć polaryzację DC, obliczyć przebiegi w czasie i zbadać odpowiedź częstotliwościową małosygnałową.

Schemat określa **połączenia**; model SPICE określa **zachowanie**; analiza określa, **co należy obliczyć**. Wszystkie trzy elementy muszą być poprawne. Realistyczny obraz wzmacniacza lub procesora nie oznacza, że zawiera on model symulacyjny. Z kolei prosty trójkąt lub prostokąt może zawierać użyteczny model behawioralny.

Symulacja przydaje się do sprawdzania pomysłów, porównywania wartości komponentów i analizowania nieoczekiwanej odpowiedzi. Wynik zależy od dostarczonego modelu i warunków. Idealne przewody nie mają przypadkowej rezystancji ani indukcyjności; ogólny model tranzystora nie jest pełną specyfikacją każdego tranzystora. Obciążenie, impedancja zasilania, tolerancje i temperatura są uwzględniane tylko w takim zakresie, w jakim odzwierciedlają je wybrane modele.

## Silniki w przeglądarce i aplikacji Desktop
{: #browser-and-desktop-engines}

| Możliwość | Przeglądarka | Aplikacja Desktop |
| --- | --- | --- |
| Analogowy SPICE, wykresy, pomiary i eksploracja | Dołączony ngspice WebAssembly w procesie roboczym | Dołączony natywny ngspice za pośrednictwem procesu pomocniczego |
| Przenośne biblioteki modelowanej logiki cyfrowej / bloków funkcjonalnych / czujników i interfejsów | Tak | Tak |
| Sterowane zdarzeniami modele kodowe XSPICE | Nieobsługiwane¹ | Tak, dołączone natywne biblioteki modeli kodowych |
| Okna wykresów wysuwane poza aplikację | Tak | Tak |
| Okna przyrządów wirtualnych wysuwane poza aplikację | Nie | Tak |

¹ Wersje przeglądarkowe mogą otwierać rysunki zawierające zapisane wyniki XSPICE w celu ich wyświetlenia. Uruchamianie XSPICE wymaga aplikacji Desktop.

Obliczenia są wykonywane lokalnie w przeglądarce lub silniku aplikacji Desktop. Wyszukiwanie w bibliotekach online jest odrębną funkcją. Obecnie dołączony silnik bazuje na ngspice 47; historia uruchomień wskazuje silnik/kompilację użyte do akwizycji. Przy sprawdzaniu składni modeli lub różnic między silnikami korzystaj z odpowiedniej wersji podręcznika źródłowego.

## Uruchom pierwszą symulację
{: #run-your-first-simulation}

[Otwórz dzielnik i zmierz OUT](../First-simulation/) — znajdziesz tam opracowany przykład z filmem.

## Zbuduj nową symulację
{: #build-a-new-simulation}

1. Umieść modelowane komponenty z **Standard → SPICE essentials** lub skorzystaj z podmenu **Simulation → SPICE components** na pasku narzędzi. **More…** otwiera pełny zestaw SPICE essentials. Jego symbole mają już [dołączony model i mapowanie wyprowadzeń](../Bundled-SPICE-Models/).
2. Połącz wyprowadzenia przewodami i nadaj ważnym węzłom czytelne etykiety. Uwzględnij rzeczywiste połączenie z masą **0**: **Simulation → SPICE → Insert Ground** wstawia właściwy symbol zasilania.
3. Dodaj sygnał wymuszający za pomocą **Simulation → SPICE → Insert Source**. Ustaw typ napięciowy/prądowy i przebieg. Dodaj [sondy](../Simulation-Sources-and-Instruments/#probes-and-ground), jeśli chcesz wygodnie tworzyć wykresy.
4. Wybierz **Simulation → Simulate**, aby dodać **arkusz symulacji**.
5. Wybierz analizę i jej ustawienia na karcie **Setup**. Ustaw parametry lub dołącz własny tekst modelu, jeśli obwód tego wymaga.
6. Wybierz sygnały, uruchom symulację i sprawdź panel **Simulation charts** oraz widoki **Data**, **History** i **Diagnostics** arkusza. Przed poleganiem na wynikach popraw zgłoszone błędy połączeń lub modeli.

Na arkuszu symulacji na głównym pasku narzędzi są dostępne przyciski **Run** i **Stop**. Arkusz rozpoczyna pracę z kartą **Setup**. Karty **History** i **Diagnostics** pojawiają się po uruchomieniu; karty **Measurements** i **Data** — gdy dostępne są dane liczbowe. Narzędzia Circuit Explorer znajdują się w karcie Setup pod ustawieniami analizy; dodawaj tylko te narzędzia, których potrzebujesz, za pomocą **Add tools**.

Wszystkie arkusze schematu w rysunku tworzą **jeden obwód**. Każdy arkusz symulacji ma osobną konfigurację: analizę, parametry, dołączone modele, wybór sygnałów, instrukcje i historię uruchomień. Dodanie drugiego arkusza symulacji nie tworzy odrębnego, drugiego obwodu schematowego. Umożliwia zbadanie tego samego obwodu w inny sposób, na przykład wykonanie analizy AC obok analizy przebiegu przejściowego.

Używaj odrębnej nazwy konfiguracji dla każdego badania. Duplikowanie konfiguracji kopiuje jej definicje, ale nie kopiuje akwizycji. W danej chwili wykonywana jest tylko jedna akwizycja; przemiatania i badania realizują swoje przypadki kolejno.

## Masa, połączenia i modele
{: #ground-connections-and-models}

Napięciowym punktem odniesienia SPICE jest węzeł **0**. Symbol zasilania lub etykieta sieci o dokładnie takiej wartości ustanawia punkt odniesienia. Sam napis **GND** jest zwykłą nazwą sieci, chyba że zostanie również połączony z węzłem 0. Pływające obwody, niezasilane wyprowadzenia zasilania modeli i niepodłączone przewody powrotne źródeł to częste problemy przy pierwszym uruchomieniu.

Przewody muszą stykać się z wyprowadzeniami w ich punktach połączeń. Tekst umieszczony w pobliżu nie tworzy połączenia. Przewód dotykający końca innego przewodu lub gniazda komponentu może utworzyć węzeł, nawet jeśli nie było to zamierzone. Skorzystaj z informacji o [połączeniach przewodów](../Wires/) i wygenerowanej netlisty, aby rozstrzygnąć niejednoznaczności na rysunku.

Każdy symulowany komponent wymaga prawidłowego szablonu, modelu i mapowania wyprowadzeń. Sprawdź je we właściwościach **SPICE** umieszczonego komponentu. Przed dołączeniem modeli dostawców lub przystosowaniem symbolu przeznaczonego wyłącznie do rysowania zapoznaj się z sekcją [Modele SPICE i wynikowa netlista](../SPICE-output/).

## Setup, Run i Stop
{: #setup-run-and-stop}

**Run** rozpoczyna nową akwizycję z użyciem bieżącego obwodu i konfiguracji. W miarę napływania danych wykresy mogą być aktualizowane. **Stop** kończy akwizycję i zachowuje dane, które już napłynęły; jej status i dostępność informują, co zostało zachowane. Nie jest to funkcja wstrzymania i wznowienia. Aby ponownie wykonać obliczenia, rozpocznij kolejne uruchomienie.

Zmiany w obwodzie, modelu lub konfiguracji sprawiają, że poprzedni wynik staje się historyczny. TinyCAD oznacza wyniki wymagające ponownego uruchomienia, zamiast przedstawiać stare wartości jako pomiary zmodyfikowanego obwodu. Historia zapisuje tożsamość obwodu/ustawień, zaplecze, czas i wynik. Wybranie wcześniejszej akwizycji powoduje wyświetlenie wcześniejszych danych; nie przywraca starego schematu tak jak operacja cofania.

## Zapisywanie i udostępnianie wyników
{: #save-and-share-results}

Zapisz rysunek, aby zachować obwód, modele, konfiguracje i zebrane wyniki. TinyCAD automatycznie używa formatu **`.dzn`**, gdy rysunek zawiera komponenty symulacyjne, ustawienia lub wyniki. **Save without results** zachowuje definicje symulacji oraz zarejestrowane metadane skalarne/raportowe, pomijając tablice liczbowych przebiegów; wykresy wymagające tych tablic będą wtedy wymagały nowej akwizycji.

Zachowywane dane liczbowe są ograniczone do 64 MiB na przebieg i 256 MiB na rysunek, przy maksymalnie 1,000 uruchomień na konfigurację. Długie badania z małym krokiem czasowym mogą osiągnąć te limity. Eksportuj ważne wykresy i dane CSV oraz usuwaj wyniki, których już nie potrzebujesz. Zapisuj dołączone modele razem z rysunkiem, aby odbiorca nie potrzebował ścieżek do plików lokalnych.

## Rysunki symulacyjne `.dzn`
{: #dzn-simulation-drawings}
{: #dzn-simulation-drawings}

**`.dzn` to skompresowany format rysunków TinyCAD, obsługiwany od TinyCAD v4.** W jednym pliku opartym na ZIP-ie zawiera schemat, osadzone symbole, arkusze symulacji, ustawienia źródeł, dołączony tekst modeli i wszystkie zachowane akwizycje. Liczbowe dane przebiegów są przechowywane w kontenerze w wydajny sposób, w tym wyniki zespolone AC. Plik otwiera się i zapisuje za pomocą standardowych poleceń **File → Open**, **Save** i **Save As**; nie trzeba go ręcznie rozpakowywać.

Zwykłe rysunki używają formatu XML **`.dsn`**. TinyCAD automatycznie wybiera `.dzn`, gdy obecna jest zawartość symulacyjna, w tym źródła, sondy, przyrządy wirtualne, atrybuty SPICE, masa o nazwie `0`, arkusze symulacji lub wyniki. Polecenie **Save without results** nadal używa `.dzn`, gdy zachowuje konfigurację symulacji: usuwa duże tablice przebiegów, a nie definicje eksperymentów.

Użyj polecenia **Save without results**, aby utworzyć mniejszą kopię do udostępnienia, jeśli odbiorca może ponownie uruchomić symulację. Zachowaj wyniki, jeśli odbiorca ma sprawdzić akwizycję, pomiary i szczegóły silnika bez ponownego uruchamiania. Zapisana akwizycja opisuje obwód w chwili jej wykonania; nie zastępuje ponownego uruchomienia po wprowadzeniu zmian.

TinyCAD v3 nie może otwierać plików `.dzn`. Zmiana rozszerzenia na `.dsn` nie konwertuje formatu ani nie zapewnia zgodności nowych rekordów symulacji z v3. Zachowaj oryginalną kopię, wymieniając projekt z użytkownikiem starszej wersji TinyCAD. Eksport `.cir` zawiera tekst SPICE dla symulatora; różni się od obu formatów rysunków TinyCAD.

## Dalsza lektura dokumentacji
{: #continue-with-the-reference}

- [Analizy i ustawienia](../Simulation-Analyses/) — DC, przebieg przejściowy, AC, szum, funkcja przejścia i analiza biegunów oraz zer.
- [Źródła, sondy i przyrządy wirtualne](../Simulation-Sources-and-Instruments/) — sygnały wymuszające, połączenia pomiarowe i obciążenie.
- [Wykresy, pomiary i Circuit Explorer](../Simulation-Charts-and-Measurements/) — dostrajanie, przemiatania, wymagania i badania.
- [Dołączone modele SPICE](../Bundled-SPICE-Models/) — wyszukiwanie, dołączanie i dostosowywanie modelu.
- [Modele SPICE i wynikowa netlista](../SPICE-output/) — szablony, pliki modeli i symulacja zewnętrzna.
- [XSPICE i symulacja cyfrowa](../XSPICE/) — sterowane zdarzeniami i mieszane modele sygnałowe w aplikacji Desktop.
- [Rozwiązywanie problemów](../Simulation-Troubleshooting/) — diagnozowanie połączeń, modeli i problemów numerycznych.
- [Samouczki](../Simulation-Tutorials/) — pełne kursy SPICE i XSPICE z gotowymi do uruchomienia rysunkami.

Podręcznik języka i urządzeń symulatora znajdziesz w oficjalnej [dokumentacji ngspice](https://ngspice.sourceforge.io/docs.html), [podręczniku użytkownika PDF](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf) i [podręczniku HTML](https://ngspice.sourceforge.io/docs/ngspice-html-manual/manual.xhtml). Podręcznik opisuje ngspice jako całość; TinyCAD udostępnia opisane tutaj obsługiwane zintegrowane przepływy pracy, a nie nieograniczoną powłokę poleceń.
