---
layout: default
---
# Dodawanie źródeł, sond i przyrządów
{: #add-sources-probes-and-instruments}

Menu **Simulation** na pasku narzędzi zawiera narzędzia wstawiania **SPICE** oraz **Lab Equipment**. Wybierz narzędzie i umieść je na schemacie. Kliknij prawym przyciskiem myszy lub naciśnij Escape, aby anulować umieszczanie. Narzędzia wybrane z arkusza Simulation przełączają widok na schemat, aby je tam umieścić; ich definicje są osadzane na rysunku.

## Niezależne źródła
{: #independent-sources}

Wybierz **Simulation → SPICE → Insert Source**. Przed umieszczeniem otworzy się edytor źródła. Wybierz napięcie lub prąd oraz typ sygnału. Zaznacz korpus umieszczonego źródła, aby ponownie otworzyć jego edytor u dołu.

| Typ sygnału | Przydatny do | Ustawienia do sprawdzenia |
| --- | --- | --- |
| DC | Polaryzacji i stabilnego zasilania | Wartość DC i polaryzacja |
| Sinusoidalny | Okresowego wejściowego sygnału analogowego | Składowa stała, amplituda szczytowa, częstotliwość, faza, opóźnienie i tłumienie |
| Prostokątny/impulsowy | Przełączania i pomiarów czasu | Poziomy niski/wysoki, opóźnienie, czas narastania/opadania, szerokość impulsu i okres |
| Trójkątny | Powtarzającego się przebiegu narastającego | Poziomy, okres i czasy narastania/opadania |
| Odcinkowo-liniowy (PWL) | Zadanego przebiegu | Rosnące pary czasu i wartości, po jednej parze w wierszu |
| Wykładniczy | Kształtowanego przejścia | Poziomy, opóźnienia i stałe czasowe |
| FM | Modulacji częstotliwości | Ustawienia nośnej i modulacji |

![Edytor źródła sinusoidalnego i podgląd przebiegu](../Images/simulation/source-settings.png)

Podgląd odzwierciedla numeryczne ustawienia przebiegu. Użyj go, aby przed uruchomieniem wykryć nieoczekiwaną składową stałą, wartość szczytową lub parametry czasowe. Nieprawidłowe ustawienia uniemożliwiają uruchomienie. Ikona źródła zmienia się w zależności od jego przebiegu, a źródło prądowe zachowuje strzałkę kierunku.

**Amplituda i faza AC to osobne ustawienia** dla analizy częstotliwościowej małosygnałowej. Są niezależne od amplitudy sinusoidalnej w analizie stanów nieustalonych. Należy również świadomie dobrać polaryzację DC źródła i przebieg w analizie stanów nieustalonych. Zobacz [analizy](../Simulation-Analyses/) i [samouczek dotyczący źródeł](../SPICE-Tutorial-03/).

Nowe źródła i sondy mają zwarty rozstaw zacisków 8 mm. Starsze, większe elementy sterujące oferują opcję **Użyj zwartego symbolu (Use compact symbol)** w dolnym edytorze. Konwersja pozostawia pierwszy zacisk w miejscu i jako jedną operację, którą można cofnąć, przedłuża istniejące połączenia do zacisków po zmianie rozmiaru. Po zmianie rozmiaru sprawdź te połączenia.

## Sondy i masa
{: #probes-and-ground}

| Narzędzie w **Simulation → SPICE** | Połączenie | Znaczenie |
| --- | --- | --- |
| **Insert Probe (Wstaw sondę)** | Jedna końcówka na sieci | Napięcie względem masy 0 |
| **Insert Differential Probe (Wstaw sondę różnicową)** | Zaciski + i − na dwóch sieciach | `V(+) − V(−)` |
| **Insert Current Probe (Wstaw sondę prądową)** | Szeregowo w gałęzi | Prąd od + do − |
| **Insert Ground (Wstaw masę)** | Do sieci odniesienia obwodu | Łączy symbol zasilania Earth z wartością 0 |

Wstawianie sondy/masy przyciąga ją do przewodu i dzieli przewód w punkcie połączenia. Sprawdź rzeczywiste położenie końcówki i polaryzację. Sonda prądowa jest **idealnym źródłem napięcia o wartości zero woltów**: musi być połączona szeregowo. Podłączenie jej równolegle do zasilania powoduje zwarcie. Podczas wstawiania pomiaru szeregowego usuń lub przerwij pierwotny przewód równoległy.

Panele sond umożliwiają wybór sposobu akwizycji i wyświetlania. Sygnały punktu pracy mogą wyświetlać odczyty skalarne; zespolone wyniki AC można prezentować jako wartości rzeczywiste, moduł, dB i fazę. Jeśli wymagany wynik jest niedostępny lub dotyczy zmodyfikowanego obwodu, panel wyjaśnia, dlaczego nie można go użyć albo dlaczego należy ponownie uruchomić symulację.

### Źródła sterowane
{: #controlled-sources}

Polecenie **Insert Controlled Source (Wstaw źródło sterowane)** umożliwia wstawienie źródła napięciowego sterowanego napięciem (**E**) lub źródła prądowego sterowanego napięciem (**G**). Wyprowadzenia wyjściowe to +/−, oznaczone numerami 1/2; wyprowadzenia sterujące to C+/C−, oznaczone numerami 3/4. Podłącz obie strony wejścia sterującego i sprawdź charakterystykę przenoszenia w edytorze. Port sterujący nie jest zaciskiem wyjściowym zasilania.

## Wirtualne przyrządy laboratoryjne
{: #virtual-laboratory-equipment}

Wybierz je z menu **Simulation → Lab Equipment**. Są to modele operacyjne z elementami sterującymi akwizycją. Podobnie nazwane ilustracje w sekcji **Standard → Test & Measurement** służą do tworzenia rysunków fizycznego układu na stanowisku pomiarowym i nie wykonują pomiarów symulacyjnych.

W przypadku obwodu z gotowym okablowaniem pobierz plik [Virtual laboratory.dzn](../examples/simulation/virtual-laboratory.dzn) i użyj polecenia **File → Open**. Jest to towarzyszący plik demonstracyjny, a nie pozycja o określonej nazwie w przeglądarce dołączonych przykładów.

### Oscyloskop
{: #oscilloscope}

Oscyloskop ma dwa kanały różnicowe: **1 A+**, **2 A−**, **3 B+**, **4 B−**. Podłącz wejście ujemne każdego kanału, tak samo jak wejście dodatnie. Domyślna rezystancja wejściowa wynosi **1 MΩ**; może wpływać na obwód o dużej impedancji.

Użyj ustawień czasu/działkę i wolty/działkę na wyświetlaczu z dziesięcioma działkami w poziomie i ośmioma w pionie. Dostępne tryby wyzwalania to **Auto**, **Normal** i **Single**. Polecenie **Acquire (Akwizycja)** żąda danych z analizy stanów nieustalonych obejmujących dziesięć działek czasu, z maksymalnym krokiem wynoszącym w przybliżeniu czas/działkę podzielony przez 100. Zmiana skali wyświetlania po uruchomieniu symulacji nie tworzy nowej akwizycji ani nie pozwala odzyskać brakujących zboczy.

Sprzężenie AC usuwa ze wyświetlanego sygnału średnią ważoną czasem; nie jest fizycznym modelem analogowego wejścia górnoprzepustowego. Sprzężenie GND wyświetla zero, gdy obciążenie przyrządu pozostaje podłączone. Elementy sterujące czasem/poziomem oscyloskopu pomagają analizować dane; nie zmieniają przebiegu z niedostatecznym próbkowaniem w prawidłowy pomiar czasu.

### Multimetr
{: #multimeter}

Do pomiaru napięcia lub rezystancji użyj **VΩ i COM**, a do pomiaru prądu — **A i COM**. Pomiar prądu musi być wykonany szeregowo. Domyślna rezystancja wejściowa w trybie pomiaru napięcia wynosi **10 MΩ**; w trybie pomiaru prądu stosowany jest **rezystor obciążający 1 Ω** i źródło pomiarowe o napięciu zero woltów. Zmiana trybu zmienia zatem obciążenie obwodu i wymaga ponownego uruchomienia symulacji.

Tryb DC wyświetla odpowiednią ustaloną wartość/średnią. Tryb AC wykorzystuje średnią kwadratową ważoną czasem, po usunięciu składowej stałej. Wartość poza zakresem jest oznaczana jako **OL**. Są to modelowane zachowania przyrządu, bez symulacji przepalenia bezpiecznika ani uszkodzeń cieplnych.

Pomiar rezystancji to osobny, tymczasowy test wykonywany bez zasilania. Niezależne źródła są wyłączane, a połączenia przyrządu są rozłączane na czas testu. Obsługiwana sieć obejmuje R/C/L i sondy: kondensatory są rozwarte dla DC, a cewki są zwarte. Elementy aktywne lub nieobsługiwane szablony uniemożliwiają wykonanie pomiaru rezystancji. Nie należy interpretować go jako pomiaru rezystancji w obwodzie dowolnego zasilanego urządzenia elektronicznego.

### Generator funkcyjny
{: #function-generator}

Generator udostępnia przebiegi sinusoidalne, impulsowe/prostokątne, trójkątne i PWL oraz elementy sterujące amplitudą, składową stałą, częstotliwością i parametrami czasowymi. Podgląd przedstawia przebieg **bez obciążenia**. Domyślna **rezystancja wyjściowa 50 Ω** oznacza, że podłączone obciążenie może zmniejszyć amplitudę na zaciskach.

Wyłączenie wyjścia jest przybliżane jako otwarty port z upływem przez rezystancję **1 TΩ**. Amplituda AC dla małych sygnałów pozostaje niezależna od amplitudy w analizie stanów nieustalonych. Przed porównaniem zaprogramowanego przebiegu z wartością zmierzoną sprawdź, czy wymagana amplituda jest wartością szczytową, międzyszczytową czy RMS.

### Zasilacz laboratoryjny
{: #bench-supply}

Ustaw napięcie, ograniczenie prądu, rezystancję wyjściową, stan wyjścia oraz opcjonalny czas narastania. Model wykorzystuje gładkie, behawioralne ograniczenie prądu i skończoną rezystancję; panel wskazuje zmierzone V/I i tryb pracy **CV/CC**. Obniżenie ograniczenia prądu poniżej zapotrzebowania obciążenia zmniejsza dostarczane napięcie.

Zasilacz może zarówno dostarczać, jak i pochłaniać prąd w ramach tego samego ograniczenia. Nie jest to model impulsowego zasilacza konkretnego producenta ani model cieplny. Wyłączone wyjście jest przybliżane upływem przez rezystancję 1 TΩ. Narastanie napięcia ma wpływ na analizę stanów nieustalonych; punkt pracy DC wykorzystuje końcowe zaprogramowane napięcie.

Właściwości liczbowe generatora i zasilacza można powiązać z [Circuit Explorer](../Simulation-Charts-and-Measurements/) w celu tymczasowego dostrajania lub ustawiania warunków testu. W wersji Desktop panele przyrządów można otwierać w osobnych oknach; w obu produktach dostępne są osobne okna wykresów.

## Obciążenie jest częścią eksperymentu
{: #loading-is-part-of-the-experiment}

Idealna sonda napięciowa i obciążone wejście oscyloskopu nie dają takich samych wyników w obwodzie. Przed porównaniem wyników uwzględnij impedancję generatora, rezystancję obciążającą miernika, obciążenie wejścia oscyloskopu i wspólne przewody powrotne. Użyj pomiaru różnicowego, gdy żaden koniec sygnału nie jest połączony z masą. Jeśli symulacja kończy się niepowodzeniem po dodaniu przyrządu, sprawdź jego okablowanie i tryb przed zmianą ustawień solvera.
