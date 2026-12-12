---
layout: default
---
# Wybór analizy
{: #choose-an-analysis}

Wybierz analizę na karcie **Setup** arkusza [Simulation](../Simulation/). Dobierz ją do pytania, na które chcesz uzyskać odpowiedź. Sinusoida w dziedzinie czasu i przemiatanie częstotliwości AC to różne eksperymenty, nawet jeśli używają tego samego symbolu źródła.

| Analiza | Pytanie | Główny wynik |
| --- | --- | --- |
| **Operating Point** | Jakie są napięcia i prądy polaryzacji DC? | Wartości skalarne |
| **Transient** | Co dzieje się po zmianie lub w kolejnych cyklach? | Sygnały w funkcji czasu |
| **AC** | Jak sygnał małej amplitudy zmienia się z częstotliwością? | Sygnały zespolone w funkcji częstotliwości |
| **DC sweep** | Jak zmienia się zachowanie DC, gdy zmienia się jedno niezależne źródło? | Sygnały w funkcji wartości źródła |
| **Noise** | Jaki szum dociera do wybranego wyjścia? | Wykresy widmowego i całkowego szumu |
| **Transfer Function** | Jaka jest transmitancja małosygnałowa DC od wskazanego źródła? | Wzmocnienie oraz rezystancja wejściowa/wyjściowa |
| **Pole-Zero** | Gdzie znajdują się bieguny i zera skonfigurowanej transmitancji? | Zespolone wyniki biegunów/zer |

## Punkt pracy
{: #operating-point}

Analiza punktu pracy wyznacza ustalone rozwiązanie DC. Idealne kondensatory są obwodami otwartymi, a idealne cewki zwarciami dla DC. Nieliniowe elementy, takie jak diody i tranzystory, są rozwiązywane dla swoich warunków polaryzacji. Sprawdź tę analizę przed próbą wyznaczenia charakterystyki częstotliwościowej wzmacniacza tranzystorowego: nieprawidłowo spolaryzowany tranzystor zostanie zlinearyzowany wokół niewłaściwego stanu.

Użyj **Data**, aby wyświetlić napięcia węzłowe i prądy gałęzi. Napięcie jest odniesione do masy 0. Znak prądu zależy od zadeklarowanej kolejności zacisków elementu; ujemny prąd zasilania może po prostu oznaczać, że źródło dostarcza moc. [Samouczek DC](../SPICE-Tutorial-02/) omawia napięcie, prąd i moc.

![Skalarne wyniki napięcia i prądu z nowego uruchomienia analizy punktu pracy dzielnika](../Images/simulation/simulation-data.png)

## Transient: zachowanie w czasie
{: #transient-behaviour-over-time}

Ustaw **Duration** na tyle dużą, by objąć zdarzenie oraz część odpowiedzi potrzebną do wykonania pomiaru. Ustaw **Maximum step** na tyle mały, by rozdzielić najszybszy istotny szczegół. W przypadku impulsu może to być jego zbocze, a nie okres powtarzania. Gładko wyglądający wykres nie odtworzy przejść, których solver nie rozdzielił.

Dla ładowania obwodu RC stała czasowa wynosi `τ = R × C`. Około pięciu stałych czasowych wystarcza, by pokazać większość odpowiedzi ustalania układu pierwszego rzędu. W przypadku tętnień lub wartości skutecznej zasymuluj tyle cykli, aby osiągnąć stan ustalony, i mierz późniejsze okno, zamiast niezamierzenie uwzględniać rozruch.

Solver używa adaptacyjnych kroków czasowych. Maksymalny krok ogranicza ich wielkość; nie gwarantuje równomiernie rozmieszczonej siatki próbek. Algorytmy pomiarowe uwzględniają rzeczywiste chwile próbkowania. Powiększenie wykresu zmienia widok, a nie krok czasowy akwizycji.

Domyślnie przed przebiegiem czasowym wyznaczany jest punkt pracy DC. Opcja warunków początkowych pomijająca ten krok odpowiada opcji SPICE **UIC**. Używaj jej świadomie, gdy określony stan początkowy jest częścią eksperymentu; nie jest to uniwersalny sposób naprawiania nieprawidłowo połączonego obwodu. Zobacz [ładowanie obwodu RC](../SPICE-Tutorial-04/) oraz [prostowanie i tętnienia](../SPICE-Tutorial-06/).

## AC: małosygnałowa charakterystyka częstotliwościowa
{: #ac-small-signal-frequency-response}

Analiza AC najpierw wyznacza punkt pracy, linearyzuje w nim elementy nieliniowe, a następnie oblicza odpowiedź na małe sinusoidalne zaburzenie. **Nie** przemiata dużej sinusoidy w przebiegu przejściowym przez obcinanie. Do analizy obcinania, zniekształceń i dużych wychyleń sygnału używaj analizy przejściowej.

Ustaw częstotliwości początkową i końcową oraz liczbę punktów na dekadę. Przemiatanie logarytmiczne jest przydatne przy badaniu kilku rzędów wielkości. Zwiększ rozdzielczość częstotliwości w pobliżu wąskiego rezonansu lub blisko położonych częstotliwości granicznych.

Ustaw **AC amplitude** i fazę źródła niezależnie od ustawień jego przebiegu przejściowego. Amplituda AC równa **1 V** i faza **0°** ułatwiają interpretację transmitancji napięciowej dla pojedynczego wejścia. Sama amplituda sinusoidy przejściowej nie włącza wymuszenia AC. Dla ogólnego wejścia oblicz zespolony iloraz `V(out) / V(in)`; samo napięcie wyjściowe nie zawsze jest wzmocnieniem.

![Ustawienia przemiatania AC dla dołączonego filtru RC](../Images/simulation/ac-setup.png)

Dla dolnoprzepustowego filtru pierwszego rzędu z R = 1 kΩ i C = 1 µF, `fc = 1 / (2πRC) ≈ 159.15 Hz`. Przy tej częstotliwości filtr o wzmocnieniu w paśmie przepustowym równym 1 ma wzmocnienie około 0,707, czyli −3,0103 dB, oraz fazę około −45°. [Samouczek dotyczący filtrów](../SPICE-Tutorial-05/) przedstawia moduł, decybele i fazę.

![Rzeczywiste wyniki AC z nowego uruchomienia przykładu RC w przeglądarce](../Images/simulation/ac-charts.png)

## Przemiatanie DC
{: #dc-sweep}

Wybierz **source reference**, na przykład `V1`, i wprowadź wartości początkową, końcową oraz kroku. Odwołanie wskazuje niezależne źródło napięcia lub prądu; nie jest etykietą sieci. Wybierz krok, który prowadzi od wartości początkowej do końcowej.

Przemiatanie DC rozwiązuje kolejno serię warunków polaryzacji. Przydaje się do uzyskania charakterystyki I–V diody lub statycznej charakterystyki przejściowej wzmacniacza. Nie modeluje szybkości zmian źródła ani ładunku zgromadzonego podczas narastania. W tym celu zastosuj przebieg zmienny w czasie i użyj analizy przejściowej.

Ta analiza różni się od **przemiatania jednej zmiennej w Circuit Explorer**, które wielokrotnie uruchamia wybraną analizę, zmieniając wartość liczbową elementu lub parametru konfiguracji. Na przykład przemiataj R1 przez pięć wartości, powtarzając analizę AC, aby porównać częstotliwości graniczne filtru.

## Szum
{: #noise}

Określ źródło wejściowe oraz węzły wyjściowy i odniesienia, a następnie zakres częstotliwości i rozdzielczość. Wyjściem jest różnica napięć; sprawdź, czy wybrano właściwy węzeł odniesienia. Analiza szumów uwzględnia małosygnałowe składowe szumu wokół punktu pracy. Wymaga modeli elementów obsługujących szum; idealny, bezszumowy blok behawioralny nie otrzymuje automatycznie widma szumu rzeczywistego elementu.

Wybierz właściwy wykres wyników: gęstość **widmowa** i szum **całkowy** to różne wielkości. Zwracaj uwagę na jednostki wykresu; gęstość amplitudowa w V/√Hz nie jest napięciem, dopóki nie zostanie scałkowana w określonym paśmie. Zobacz [badania projektowe](../SPICE-Tutorial-10/).

## Transmitancja i bieguny oraz zera
{: #transfer-function-and-pole-zero}

**Transfer Function** (`.tf`) używa jawnie wskazanego niezależnego źródła i portu wyjściowego do obliczenia małosygnałowego wzmocnienia DC oraz rezystancji wejściowej/wyjściowej. Nie jest to pełne przemiatanie częstotliwości w analizie AC. Sprawdź odwołanie do źródła i upewnij się, że wyjście jest mierzone względem właściwego węzła.

Analiza **Pole-Zero** bada bieguny i zera skonfigurowanej transmitancji małosygnałowej. Wybór portu i transmitancji ma znaczenie: nie jest to wyszukiwanie wszystkich możliwych zachowań schematu. Interpretuj wyniki na płaszczyźnie zespolonej razem z wynikami AC i analizy przejściowej, zamiast traktować je jako zamiennik prawidłowo spolaryzowanego modelu.

## Temperatura, jednostki i parametry
{: #temperature-units-and-parameters}

Temperatura w konfiguracji jest podawana w **°C**. Wpływa na elementy, których modele uwzględniają zależność temperaturową; nie dodaje fizyki cieplnej idealnemu elementowi. Nazwane parametry konfiguracji pozwalają ponownie używać wartości liczbowej w zgodnych wyrażeniach SPICE i powiązaniach eksploracji.

W kontrolkach liczbowych można używać notacji inżynierskiej, takiej jak `5ms`, `10us` i `1kHz`. W **tekście SPICE** sufiksy podlegają regułom SPICE: `k` oznacza kilo, `u` mikro, `n` nano, a **`m` lub `M` oznacza mili**. Zapisz **`Meg`** dla mega, na przykład `1Meg` dla jednego megaoma. Nie zakładaj, że `1M` oznacza milion.

Obliczenie samej stałej czasowej lub częstotliwości granicznej jest przydatnym sprawdzeniem. Nie zastępuje jednak uwzględnienia obciążenia: rezystancja wyjściowa generatora, rezystancja wejściowa miernika lub kolejny stopień mogą zmienić rzeczywistą odpowiedź.

Pełny opis składni analiz i zachowania modeli znajduje się w oficjalnym [podręczniku ngspice](https://ngspice.sourceforge.io/docs.html). Opis kontrolek TinyCAD znajdziesz w sekcjach [źródła i przyrządy](../Simulation-Sources-and-Instruments/) oraz [wykresy i pomiary](../Simulation-Charts-and-Measurements/).
