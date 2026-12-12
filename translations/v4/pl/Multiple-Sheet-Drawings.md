---
layout: default
---
# Korzystanie z wielu arkuszy w jednym pliku
{: #use-multiple-sheets-in-one-file}

Rysunek TinyCAD może zawierać kilka arkuszy schematu w **jednym pliku**. Każdy arkusz ma własny obszar rysunku i kartę poniżej obszaru roboczego. Korzystaj z kart, aby pracować na jednym arkuszu naraz; wszystkie arkusze schematu razem opisują jeden obwód.

## Dlaczego warto używać wielu arkuszy?
{: #why-use-multiple-sheets}

Wiele arkuszy pozwala uporządkować projekt w czytelne sekcje, zamiast zmniejszać wszystko, by zmieściło się na jednej zatłoczonej stronie. Na przykład:

| Arkusz | Co może zawierać |
| --- | --- |
| **Zasilanie** | Złącze wejściowe, zabezpieczenia, stabilizatory i szyny zasilające |
| **Sterowanie** | Procesor, zegar, reset i połączenia programujące |
| **Czujniki** | Wejścia pomiarowe i ich układy interfejsowe |
| **Wyjścia** | Sterowniki, przekaźniki, silniki, wyświetlacze lub złącza zewnętrzne |

Dzięki temu każdą sekcję łatwiej narysować, sprawdzić i wydrukować w czytelnej skali. Możesz grupować powiązane elementy, nadać każdej stronie jasny cel i uporządkować strony w użytecznej kolejności. W przypadku małego projektu pojedynczy arkusz może być nadal czytelniejszy.

Arkusz jest częścią bieżącego rysunku. W trybie projektu możesz połączyć wiele arkuszy z [projektami hierarchicznymi](../Hierarchical-Designs/). Umieszczaj połączone rysunki podrzędne na dowolnym arkuszu schematu projektu nadrzędnego. Każdy projekt podrzędny również może mieć wiele arkuszy.

## Tworzenie arkuszy i przełączanie się między nimi
{: #create-and-switch-sheets}

1. Otwórz rysunek i znajdź karty arkuszy poniżej obszaru roboczego.
2. Wybierz **+** obok kart. Podpowiedź tego przycisku to **Add new sheet**.
3. Wprowadź **Sheet Name**, na przykład `Control`, i wybierz **Add**.
4. Nowy arkusz stanie się aktywny. Umieść na nim elementy i przewody albo przenieś zaznaczone elementy z innego arkusza, używając poleceń Wytnij i Wklej.
5. Wybierz kartę dowolnego arkusza, aby do niego wrócić. Przełączanie arkuszy nie usuwa ich zawartości.

Używaj odrębnych, opisowych nazw, aby osoba czytająca schemat mogła łatwo znaleźć potrzebną sekcję.

## Zmienianie nazwy arkusza
{: #rename-a-sheet}

1. Wybierz kartę arkusza.
2. Otwórz małe menu strzałki obok jego nazwy.
3. Wybierz **Rename**, wprowadź nową **Sheet Name**, a następnie wybierz **Rename** w oknie dialogowym.

Zmiana nazwy zmienia nazwę strony. Nie zmienia oznaczeń elementów ani etykiet sieci i nie wpływa na połączenia elektryczne.

## Zmienianie kolejności arkuszy
{: #change-the-sheet-order}

Przeciągnij kartę arkusza na inną kartę, aby przenieść ją na tę pozycję. Możesz też wybrać kartę, otworzyć jej menu strzałki i wybrać **Move left** lub **Move right**, aby przesunąć ją o jedną pozycję.

Zmiana kolejności zmienia sekwencję stron, a nie elementy ani połączenia obwodu. Użyj jej, aby umieścić sekcję zasilania jako pierwszą, pogrupować powiązane funkcje lub umieścić strony pomocnicze za głównym obwodem. Przeciągaj **kartę**, aby zmienić kolejność stron; przeciągnięcie elementu przenosi sam element.

## Film: porządkowanie arkuszy i łączenie ich etykietami
{: #video-organise-sheets-and-connect-them-with-labels}

Samouczek rozpoczyna się od **Open Example → SPICE tutorial → divider**. Zmienia nazwę arkusza Circuit na Power, tworzy arkusz Control, zmienia kolejność kart, a następnie przenosi R2 do arkusza Control. Pasujące etykiety OUT i połączenia masy o nazwie 0 ponownie łączą dzielnik między dwoma arkuszami schematu. Widok Netlist potwierdza, że R1 i R2 są połączone z siecią OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Tworzenie arkuszy, zmienianie ich nazw i kolejności, a następnie łączenie dzielnika między arkuszami Power i Control za pomocą zgodnych etykiet." %}

Przykład zawiera również arkusz Simulation oznaczony symbolem zegara. Ten arkusz przechowuje ustawienia analizy i wyniki; różni się od strony schematu. Wszystkie arkusze schematu nadal składają się na ten sam symulowany obwód.

## Tworzenie połączeń między arkuszami
{: #make-connections-between-sheets}

Przewód nie może fizycznie przechodzić na inną stronę. Zamiast tego użyj **aktywnych elektrycznie etykiet o tej samej nazwie** w punktach, które chcesz połączyć. TinyCAD traktuje te punkty jako jedną sieć na wszystkich arkuszach schematu rysunku.

Na przykład wyjście stabilizatora oznaczone etykietą `+3V3` na arkuszu Power może zasilać wejście procesora oznaczone etykietą `+3V3` na arkuszu Control. Sygnał oznaczony etykietą `RESET` może połączyć układ resetu na jednym arkuszu z procesorem na innym. Etykiety muszą być przypięte do odpowiednich przewodów lub wyprowadzeń.

### Umieszczanie wspólnej etykiety sieci
{: #place-a-shared-net-label}

1. Na pierwszym arkuszu narysuj lokalny przewód do wyprowadzenia elementu w zwykły sposób.
2. Wybierz narzędzie **Label** i umieść jego punkt połączenia elektrycznego na tym przewodzie lub wyprowadzeniu. Sam tekst narysowany w pobliżu nie wystarczy.
3. Zmień tekst etykiety na czytelną nazwę, na przykład `RESET` lub `I2C_SDA`. Aby edytować tekst, zaznacz etykietę; zastąp domyślny tekst `Label`.
4. Przejdź do drugiego arkusza i umieść kolejną etykietę Label na przewodzie lub wyprowadzeniu, które ma należeć do tej samej sieci.
5. Wprowadź **dokładnie tę samą nazwę**, z identyczną pisownią, spacjami i wielkością liter.
6. Powtórz te czynności na kolejnych arkuszach wszędzie tam, gdzie potrzebna jest ta sama sieć elektryczna.

Używaj [narzędzia Etykieta](../Labels/), a nie [narzędzia Tekst](../Text/). Notatka z napisem RESET opisuje rysunek; etykieta Label z napisem RESET tworzy połączenie elektryczne.

### Przykład: dzielnik na dwóch arkuszach
{: #worked-example-a-divider-on-two-sheets}

Podziel zwykły dzielnik 5 V na sekcję zasilania i sekcję obciążenia:

| Arkusz | Elementy | Wspólne połączenia |
| --- | --- | --- |
| **Power** | V1 = 5 V i R1 = 1 kΩ | Przewód wyjściowy R1 ma etykietę **OUT**; powrót V1 jest połączony z masą **0**. |
| **Control** | R2 = 1 kΩ | Górne wyprowadzenie R2 ma etykietę **OUT**, a dolne jest połączone z symbolem masy o nazwie **0**. |

OUT łączy R1 z R2 między arkuszami. Zgodne nazwy masy łączą powrót R2 z masą 0 na arkuszu Power. Między stronami nie jest narysowany żaden przewód, ale obwód elektryczny nadal ma postać V1 → R1 → R2 → powrót. Przy pierwotnych wartościach napięcie wyjściowe w punkcie pracy nadal wynosi 2,5 V.

W filmie R2 jest przenoszony za pomocą poleceń **Wytnij i Wklej**, co zachowuje jego oznaczenie zamiast tworzyć drugie R2. Dodając kolejne elementy, pilnuj, aby ich oznaczenia były unikatowe w całym rysunku; dzięki temu listy sieci i raporty będą wskazywać właściwy element.

## Nazwy etykiet dotyczą całego rysunku
{: #label-names-apply-to-the-whole-drawing}

Wspólne nazwy są przydatne, ale łatwo przez nie przypadkowo połączyć niezwiązane sekcje. Etykieta o nazwie `OUT` umieszczona na trzech różnych arkuszach łączy wszystkie trzy miejsca; nie jest ograniczona do jednej strony. Używaj bardziej szczegółowych nazw, takich jak `SENSOR_OUT` i `AUDIO_OUT`, gdy sygnały mają pozostać rozdzielone.

Nazwy arkuszy i kolejność kart nie zapewniają izolacji elektrycznej. Kształt etykiety jest również tylko konwencją wizualną: etykiety zwykłe, wejściowe, wyjściowe i dwukierunkowe o tej samej nazwie należą do tej samej sieci. Dobieraj kształty tak, aby ułatwić czytelnikom śledzenie zamierzonego kierunku sygnału, a nazwy — aby określić połączenia.

[Symbole zasilania](../Power-symbols/) również tworzą wspólne, nazwane połączenia zasilające. Zachowuj spójność nazw: `+3V3` i `3V3` to różne nazwy. W SPICE użyj rzeczywistego połączenia z węzłem **0**; oddzielna sieć o nazwie GND nie staje się automatycznie punktem odniesienia masy symulatora.

## Sprawdzanie połączeń między arkuszami
{: #check-the-cross-sheet-connections}

Użyj menu trybów w dolnym panelu listy, aby przełączyć widok z **Symbols** na **Netlist**. Znajdź wspólną etykietę i sprawdź połączone oznaczenia elementów oraz numery wyprowadzeń. Kolumna Sheet podaje nazwę głównego elementu reprezentowanego przez wiersz; kolumna Symbols może zawierać elementy z innych arkuszy należące do tej samej sieci. W przykładzie sieć OUT obejmuje zarówno R1, jak i R2.

Jeśli brakuje połączenia, sprawdź punkt przypięcia etykiety i jej dokładny tekst na obu stronach. Jeśli niepowiązane elementy należą do tej samej sieci, poszukaj w innym miejscu rysunku ponownie użytej nazwy etykiety. [Sprawdzenie reguł projektowych](../Design-Rules-Check/) może pomóc wykryć problemy elektryczne, ale nie określi, czy zamierzasz rozdzielić dwie sieci o identycznych nazwach.

Więcej informacji znajdziesz w sekcjach [Edytor listy sieci](../Netlist-Editor/) i [Etykiety](../Labels/). W rysunku symulacyjnym uruchom analizę ponownie po zmianie obwodu, aby wynik uwzględniał wszystkie aktualne arkusze schematu.

## Zapisywanie całego rysunku
{: #save-the-complete-drawing}

Polecenie **Save** zapisuje wszystkie arkusze razem. Zwykłe rysunki używają formatu `.dsn`; rysunki zawierające treści symulacyjne używają formatu [`.dzn`](../Simulation/#dzn-simulation-drawings). Nie trzeba zapisywać każdego arkusza osobno.
