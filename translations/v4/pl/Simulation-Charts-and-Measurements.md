---
layout: default
---
# Wykresy, pomiary i porównywanie wyników
{: #plot-measure-and-compare-results}

Po [uruchomieniu symulacji](../Simulation/) użyj wykresów, aby analizować przebiegi, a nazwanych pomiarów — aby rejestrować powtarzalne wielkości. Circuit Explorer dodaje tymczasowe dostrajanie, powtarzane uruchomienia, wymagania i raporty z badań.

Otwórz **Arkusz symulacji → Ustawienia**, a następnie przewiń do sekcji **Circuit Explorer**. W razie potrzeby użyj opcji **Dodaj narzędzia**, aby dodać Pomiary, Dostrajanie / przemiatanie, Wymagania, Nakładkę DC lub Laboratorium analizy. Skonfigurowane narzędzia pojawią się na liście po lewej stronie. Opcja **Ukryj narzędzie** ukrywa jego elementy sterujące, zachowując zapisane ustawienia. Wykresy pozostają w osobnym panelu po prawej stronie.

## Wyświetlanie i rozmieszczanie wykresów
{: #show-and-arrange-charts}

Zarówno w przeglądarce, jak i w wersji Desktop wybierz na pasku narzędzi **Symulacja → Pokaż wykresy**. W wersji Desktop dostępna jest także opcja **Widok → Pokaż wykresy**. Przeciągnij lewą krawędź panelu **Wykresy symulacji** po prawej stronie, aby zmienić jego rozmiar. Wybierz konfigurację i akwizycję; użyj opcji **Uruchom** lub **Zatrzymaj**, nie opuszczając schematu.

Wykresy sond są dodawane automatycznie. Jeśli nie ma sond, dla konfiguracji wyświetlany jest wykres wyjściowy. Użyj opcji **Dodaj wykres**, aby dodać kolejną sondę lub widok niestandardowy, a następnie wybierz **Wybierz sygnały**. Tytuły wykresów można edytować. Analiza z wieloma wykresami, na przykład szumowa, udostępnia selektor wykresu wynikowego.

Kliknij pozycje legendy, aby ukryć przebiegi. Napięcie, prąd i inne jednostki mają oznaczone osie; nie odczytuj prądu ze skali napięcia. Zespolone dane AC można wyświetlać jako część rzeczywistą/urojoną, moduł, dB lub fazę. Moduł wyjściowy w dB nie jest automatycznie wzmocnieniem przenoszenia, chyba że wejście zostało odpowiednio znormalizowane.

Użyj kółka myszy/gestu szczypania, aby powiększyć lub pomniejszyć widok, przeciągnij, aby go przesunąć, użyj **Shift-przeciągnięcie**, aby zaznaczyć obszar, a opcji **Dopasuj**, aby przywrócić widok. Kursory numeryczne umożliwiają sprawdzanie pozycji próbek. W przypadku dużych wyników do szybkiego przeglądu używane są zredukowane dane wyświetlane; powiększanie widoku zwiększa jego szczegółowość. Zgodne przypięte przebiegi bazowe są wyświetlane liniami przerywanymi.

### Otwieranie wykresu w osobnym oknie i eksportowanie
{: #pop-out-and-export}

Opcja **Otwórz wykres w osobnym oknie** otwiera niezależne okno w obu wersjach produktu. Można odłączyć kilka wykresów. Zamknięcie osobnego okna przywraca wykres do panelu; × na zadokowanym wykresie usuwa go. Odłączone wykresy korzystają z bieżących danych wynikowych i nie uruchamiają oddzielnych symulacji.

Opcja **Pobierz CSV** eksportuje wszystkie zachowane próbki wybranych sygnałów i ich skalę, w tym wartości urojone. Eksport nie zależy od powiększenia widoku ani próbkowania. Główne wykresy oferują również pobranie pliku **PNG**. W raporcie zachowaj wybraną konfigurację, akwizycję i jednostki, aby inni czytelnicy wiedzieli, jakiego eksperymentu dotyczą dane.

## Wypróbuj przygotowane badanie RC
{: #try-the-prepared-rc-investigation}

Pobierz plik [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn), otwórz go przez **Plik → Otwórz** i uruchom. Ten plik towarzyszący jest oddzielny od dołączonego przykładu samouczka o nazwie **rc-ac**. Zawiera przygotowane definicje pomiarów, wymagań i dostrajania.

Dla R1 = 1 kΩ i C = 1 µF nominalna częstotliwość graniczna wynosi około 159,15 Hz. **Pomiary** obejmują częstotliwość odcięcia, wzmocnienie przy 100 Hz i fazę przy idealnej częstotliwości granicznej; **Wymagania** sprawdzają, czy częstotliwość odcięcia mieści się w zakresie 150–170 Hz.

![Elementy sterujące dostrajaniem Circuit Explorer na rysunku układu RC towarzyszącym plikowi](../Images/simulation/explorer-tuning.png)

## Dostrajanie bez zmieniania zapisanego obwodu
{: #tune-without-changing-the-saved-circuit}

W sekcji **Dostrajanie / przemiatanie** wybierz komponent i właściwość numeryczną, a następnie kliknij **Dodaj element sterujący dostrajaniem**. Wybranie komponentu na schemacie powoduje wstępne wybranie go w selektorze. Można też powiązać obsługiwane ustawienia źródła/przyrządu oraz nazwane parametry konfiguracji. Dowolny tekst, wyrażenia i zawartość plików modeli nie mogą być celami suwaków.

Elementy sterujące obsługują jednostki, granice, skale liniowe/logarytmiczne i zaokrąglanie do preferowanych wartości E12/E24/E96. Po zmianie uruchomienie jest planowane po około 500 ms. Wartości tymczasowe są oddzielone od zapisanych wartości komponentów.

- **Cofnij dostrajanie** przywraca poprzednie tymczasowe nadpisanie.
- **Resetuj** przywraca oryginalne wartości i akwizycję.
- **Zastosuj** zapisuje nadpisania na rysunku jako jedną edycję, którą można cofnąć.

Właściwość numeryczna wpływa na obwód tylko wtedy, gdy szablon SPICE komponentu rzeczywiście jej używa. Nie zakładaj, że zmiana nieużywanego atrybutu zmieni model.

### Przemiatanie jednej zmiennej
{: #one-variable-sweeps}

Rozwiń sekcję **Przemiatanie jednej zmiennej** i wybierz element sterujący. Użyj 2–100 punktów liniowych/logarytmicznych lub 1–100 jawnych wartości, oddzielonych spacjami lub średnikami. Opcja **Uruchom przemiatanie** uruchamia wybraną analizę dla każdej wartości. **Anuluj** zatrzymuje planowanie kolejnych przypadków i zachowuje ukończone wyniki.

Plik RC towarzyszący zawiera wartości 1 kΩ, 2,2 kΩ, 4,7 kΩ, 6,8 kΩ i 10 kΩ. Ich idealne częstotliwości odcięcia wynoszą w przybliżeniu 159,15, 72,34, 33,86, 23,41 i 15,92 Hz. Porównaj nakładki lub nazwaną miarę z wartością parametru. Różni się to od [analizy przemiatania DC](../Simulation-Analyses/#dc-sweep), która zmienia niezależne źródło w ramach analizy DC.

Definicje przemiatania, wartości, jednostki, stan uruchomienia i przechwycone miary są zapisywane w `.dzn`. Opcja **Zapisane przemiatanie** pozwala ponownie otworzyć grupę. Usunięcie danych surowych usuwa nakładki przebiegów, ale przechwycone tabele wartości skalarnych i metadane raportu mogą pozostać. Zachowywanych jest do 100 grup przemiatania, z uwzględnieniem zwykłych limitów akwizycji i danych.

## Definiowanie nazwanych pomiarów
{: #define-named-measurements}

W sekcji **Pomiary** dodaj nazwę, wybierz sygnał/komponent i rozwiń jego ustawienia. Ustaw odpowiednie okno czasu/częstotliwości oraz wymagane poziomy lub wartości odniesienia. Powiązania komponentów/sond używają tożsamości arkusza wraz z oznaczeniem referencyjnym, dzięki czemu mogą przetrwać ponowne otwarcie.

![Przygotowane pomiary częstotliwości odcięcia, wzmocnienia i fazy](../Images/simulation/explorer-measurements.png)

| Pomiar | Interpretacja |
| --- | --- |
| Wartość, minimum, maksimum, międzyszczytowa | Wartość sygnału w danej pozycji lub ekstrema w wybranym oknie |
| Średnia, RMS, RMS tętnień | Wielkości przejściowe ważone w czasie; RMS tętnień pomija składową średnią |
| Całka | Pole w czasie; całkowanie watów daje dżule |
| Czas narastania/opadania | Pierwsze pełne przejście 10–90% między zadeklarowanymi poziomami niskim/wysokim |
| Okres, częstotliwość, współczynnik wypełnienia, szerokość impulsu | Pierwszy pełny cykl/impuls z użyciem jawnego progu lub poziomu środkowego okna |
| Opóźnienie | Pierwsze narastające przekroczenie przez wyjście minus pierwsze przekroczenie przez sygnał odniesienia, przy tym samym progu |
| Przeregulowanie/niedoregulowanie | Odchylenie względem zadeklarowanych poziomów początkowego/końcowego i wielkości skoku |
| Czas ustalania | Ostatnie wejście do pasma tolerancji wartości końcowej, mierzone od początku okna |
| Stała czasowa | Pierwsze przekroczenie poziomu: początkowy + (końcowy − początkowy) × (1 − 1/e), mierzone od początku okna |
| Wzmocnienie/faza AC | Zespolony stosunek wyjścia do wejścia przy wybranej częstotliwości |
| Częstotliwość odcięcia/pasmo | Przecięcia poziomu połowy mocy, −3,0103 dB względem wybranego poziomu odniesienia wzmocnienia |
| Rezonans | Największy wewnętrzny szczyt modułu; maksimum na brzegu nie stanowi potwierdzonego rezonansu |
| Dodatkowe miary odpowiedzi | Tętnienia pasma przepustowego, tłumienie pasma zaporowego, moduł impedancji portu i opóźnienie grupowe |

Całkowanie przebiegów przejściowych uwzględnia nierówne kroki czasowe i interpolowane końce okna. RMS zawiera składową stałą; RMS tętnień ją pomija. Opóźnienie może być ujemne, gdy przekroczenie przez wyjście następuje przed przekroczeniem przez sygnał odniesienia. Miary czasowe wymagają, aby odpowiednia część przejścia lub cyklu mieściła się w oknie.

Dla miar skoku zadeklaruj poziomy początkowy/końcowy. Nieprawidłowy poziom końcowy powoduje, że czas ustalania i przeregulowanie są mylące. Nieustalona próbka końcowa, brak przekroczenia, niejednoznaczne powiązanie, niezgodna jednostka lub nieprawidłowe okno skutkują wynikiem **niedostępne**, a nie zmyślonym zerem.

Dla częstotliwości odcięcia użyj jawnego liniowego wzmocnienia odniesienia lub opcji **szczyt**. Odniesienie jednostkowe jest odpowiednie dla prostego filtru RC, ale wzmacniacz o wzmocnieniu 20 wymaga innego odniesienia. Szerokość pasma wymaga dwóch prawidłowych przecięć; interpolacja częstotliwości jest logarytmiczna. Dowolny szczyt na krańcu przemiatania nie potwierdza rezonansu.

## Wymagania i nakładki DC
{: #requirements-and-dc-overlays}

Użyj sekcji **Wymagania**, aby sprawdzić nazwaną miarę względem warunku **co najmniej**, **co najwyżej** lub inkluzywnego zakresu **pomiędzy**. Jednostki muszą być zgodne. Wyniki to **zaliczone**, **niezaliczone** lub **niedostępne**; niedostępna miara nie oznacza zaliczenia wymagania.

![Wymaganie dotyczące częstotliwości odcięcia układu RC z jawnym dopuszczalnym zakresem](../Images/simulation/explorer-requirements.png)

Wybierz dostępną miarę, aby sprawdzić jej dane uzasadniające i odpowiednie podświetlenie na schemacie. Zachowaj definicje pomiarów, okna i progi wraz z wyeksportowanymi wynikami. Ogólne podświetlanie sond w obu kierunkach nie jest dostępne dla każdego typu sygnału ani modelu.

Nakładka DC na schemacie wymaga świeżej, ukończonej akwizycji punktu pracy. Napięcie jest odniesione do 0; kierunek prądu zależy od skonfigurowanej kolejności zacisków. Moc pobierana jest dodatnia, więc źródło dostarczające moc może mieć moc ujemną. Prąd idealnego rezystora można wyznaczyć z V/R; prądy nieobsługiwanych urządzeń są pomijane, a nie zmyślane.

## Laboratorium analizy
{: #analysis-lab}

![Przepływy pracy laboratorium analizy w Circuit Explorer](../Images/simulation/analysis-lab.png)

### Odpowiedź częstotliwościowa i wzmacniacza
{: #frequency-and-amplifier-response}

Wybierz wejście/wyjście, zakres częstotliwości i częstotliwość odczytu. Uruchom analizę AC, aby sprawdzić wzmocnienie, fazę, częstotliwość odcięcia, szerokość pasma, rezonans, dobroć pasma przepustowego i opóźnienie grupowe. Dobroć pasma przepustowego oznacza `f₀ / half-power bandwidth`. Obliczenia funkcji przenoszenia korzystają z jawnie nazwanego sygnału pobudzającego. Impedancja portu wymaga przemyślanej konfiguracji testowej napięcia/prądu; dowolny stosunek węzłów nie jest pomiarem wzmocnienia pętli.

### Tolerancje i narożniki
{: #tolerance-and-corners}

Badanie Monte Carlo powtarza uruchomienia z użyciem skonfigurowanych rozkładów komponentów: ograniczonego rozkładu jednostajnego z tolerancją ± albo nieograniczonego rozkładu normalnego określonego odchyleniem standardowym. Ustaw nieujemne ziarno losowe i 2–100 przypadków. Ponowne użycie ziarna i konfiguracji zapewnia powtarzalność próbkowania. W pełni skorelowane dodatnio grupy korzystają ze wspólnej standaryzowanej wartości losowej i muszą używać jednego typu rozkładu.

Niedodatnie wylosowane wartości fizyczne rezystancji, pojemności, indukcyjności lub częstotliwości są przypadkami nieudanymi. Sprawdzaj błędy zamiast po cichu je wykluczać. Średnia, odchylenie standardowe z próby i histogramy opisują wylosowane wyniki, a nie każdy możliwy wyprodukowany element.

Wyszukiwanie narożników wylicza kombinacje dla maksymalnie sześciu niezależnych zmiennych, czyli do 64 narożników. Pomija grupy korelacji Monte Carlo. Zgłoszony najgorszy zaobserwowany wynik nie jest dowodem na globalny najgorszy przypadek pomiędzy narożnikami. Uzysk jest poglądowy i zależy od wprowadzonych założeń modelu/rozkładu; badanie bez możliwych do oceny wymagań nie podaje szacunkowego uzysku.

### Przypadki testowe
{: #test-cases}

Przechwyć analizę, parametry, definicje przebiegów/pomiarów/wymagań i powiązania jako przypadek. Nadaj przypadkom różne temperatury lub nadpisania parametrów, pobudzenia i obciążenia, a następnie uruchom zestaw. Przypadki korzystają z **bieżącego schematu i modeli**; nie są niezależnymi historycznymi wersjami obwodu. Każde uruchomienie zapisuje tożsamość swoich danych wejściowych.

Raporty JSON zawierają warunki, wyniki i historię badań. Badania są uruchamiane sekwencyjnie i można je anulować; przypadki nieudane lub niezbieżne pozostają widoczne. Definicje, ziarno, warunki przypadków i odwołania do grup są zachowywane w `.dzn`. Ostatnie 100 grup badań jest zachowywanych w ramach zwykłych limitów wyników.

### Moc, sprawność i obciążenie
{: #power-efficiency-and-stress}

Wybierz obsługiwane sygnały mocy komponentów i jawne limity napięcia szczytowego, prądu lub mocy. Pomiary średniej/RMS/całki dostarczają odpowiednio średniej mocy, wartości skutecznej prądu i energii. Sprawność wymaga poprawnie określonej granicy wejściowej źródła dostarczającego moc i granicy użytecznego obciążenia pobierającego moc. Nieobsługiwane lub niejednoznaczne prądy urządzeń powodują, że wynik jest niedostępny.

Małosygnałowa analiza AC nie jest testem obciążenia wielkosygnałowego. Limit numeryczny wprowadzony w TinyCAD nie dodaje modelu cieplnego obudowy, wartości znamionowej impulsu ani mechanizmu zabezpieczającego. Używaj warunków przejściowych i modeli odpowiednich do analizowanego zagadnienia, a ich założenia zachowuj wraz z raportem.

## Bieżące ograniczenia
{: #current-limits}

Zaimplementowane przepływy pracy nie obejmują analizy FFT/zniekształceń harmonicznych, automatycznego wprowadzania uszkodzeń, nieograniczonego wielowymiarowego przemiatania, automatycznej optymalizacji ani współdziałających opcji Live/Pause. Podczas przeglądania wyników uwzględniaj stan uruchomienia (ukończone/zatrzymane/nieudane) i rzeczywistą dostępność danych. Zobacz [rozwiązywanie problemów](../Simulation-Troubleshooting/), gdy miara lub akwizycja jest niedostępna.
