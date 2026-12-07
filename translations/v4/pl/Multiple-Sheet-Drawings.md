---
layout: default
---
# Rysunki wieloarkuszowe
{: #multiple-sheet-drawings}

Rysunek TinyCAD może zawierać kilka arkuszy schematu w **jednym pliku**. Każdy arkusz ma własny obszar rysowania i kartę poniżej obszaru roboczego. Korzystaj z kart, aby pracować na jednym arkuszu naraz; wszystkie arkusze schematu razem opisują jeden obwód.

## Dlaczego warto używać wielu arkuszy?
{: #why-use-multiple-sheets}

Wiele arkuszy pozwala uporządkować projekt w zrozumiałe sekcje, zamiast zmniejszać wszystko, aby zmieściło się na jednej zatłoczonej stronie. Na przykład:

| Arkusz | Przykładowa zawartość |
| --- | --- |
| **Power** | Złącze wejściowe, zabezpieczenia, stabilizatory i szyny zasilające |
| **Control** | Procesor, zegar, reset i połączenia programujące |
| **Sensors** | Wejścia pomiarowe i ich układy interfejsowe |
| **Outputs** | Sterowniki, przekaźniki, silniki, wyświetlacze lub złącza zewnętrzne |

Dzięki temu każdą sekcję łatwiej narysować, sprawdzić i wydrukować w czytelnej skali. Powiązane elementy można umieścić razem, nadać każdej stronie jasno określony cel i ułożyć strony w użytecznej kolejności czytania. W przypadku małego projektu pojedynczy arkusz może być jednak czytelniejszy.

Arkusz jest częścią bieżącego rysunku. W trybie projektu można łączyć wiele arkuszy z [projektami hierarchicznymi](../Hierarchical-Designs/). Umieszczaj połączone rysunki podrzędne na dowolnym arkuszu schematu w rysunku nadrzędnym. Każdy rysunek podrzędny również może zawierać wiele arkuszy.

## Tworzenie arkuszy i przełączanie się między nimi
{: #create-and-switch-sheets}

1. Otwórz rysunek i znajdź karty arkuszy poniżej obszaru roboczego.
2. Wybierz **+** obok kart. Podpowiedź tego przycisku to **Dodaj nowy arkusz** (Add new sheet).
3. Wprowadź **Nazwę arkusza** (Sheet Name), na przykład `Control`, i wybierz **Dodaj** (Add).
4. Nowy arkusz stanie się aktywny. Umieść na nim elementy i przewody albo przenieś zaznaczone elementy z innego arkusza, używając poleceń Wytnij i Wklej.
5. Wybierz kartę dowolnego arkusza, aby do niego wrócić. Przełączanie arkuszy nie powoduje utraty ich zawartości.

Używaj różnych, opisowych nazw, aby osoby czytające schemat mogły łatwo znaleźć potrzebną sekcję.

## Zmienianie nazwy arkusza
{: #rename-a-sheet}

1. Wybierz kartę arkusza.
2. Otwórz małe menu ze strzałką obok jego nazwy.
3. Wybierz **Zmień nazwę** (Rename), wprowadź nową **Nazwę arkusza** (Sheet Name), a następnie wybierz **Zmień nazwę** (Rename) w oknie dialogowym.

Zmiana nazwy modyfikuje nazwę strony. Nie zmienia oznaczeń elementów ani etykiet sieci i nie wpływa na połączenia elektryczne.

## Zmienianie kolejności arkuszy
{: #change-the-sheet-order}

Przeciągnij kartę arkusza na inną kartę, aby przenieść ją na tę pozycję. Możesz też wybrać kartę, otworzyć jej menu ze strzałką i wybrać **Przenieś w lewo** (Move left) lub **Przenieś w prawo** (Move right), aby przesuwać ją o jedną pozycję.

Zmiana kolejności modyfikuje sekwencję stron, a nie elementy ani połączenia w obwodzie. Użyj tej funkcji, aby umieścić sekcję zasilania na początku, zgrupować powiązane funkcje lub umieścić strony pomocnicze za głównym obwodem. Aby zmienić kolejność stron, przeciągaj **kartę**; przeciągnięcie elementu przenosi sam element.

## Film: porządkowanie arkuszy i łączenie ich etykietami
{: #video-organise-sheets-and-connect-them-with-labels}

Instruktaż rozpoczyna się od **Otwórz przykład (Open Example) → Samouczek SPICE (SPICE tutorial) → dzielnik (divider)**. Zmienia nazwę arkusza Circuit na Power, tworzy arkusz Control, zmienia kolejność kart, a następnie przenosi R2 do Control. Pasujące etykiety OUT i połączenia masy o nazwie 0 łączą dzielnik między dwoma arkuszami schematu. Widok Netlist potwierdza, że R1 i R2 są połączone z tą samą siecią OUT.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Twórz arkusze, zmieniaj ich nazwy i kolejność, a następnie używaj pasujących etykiet, aby połączyć dzielnik między arkuszami Power i Control." %}

Przykład zawiera również arkusz Simulation oznaczony symbolem zegara. Ten arkusz przechowuje ustawienia i wyniki analizy; różni się od strony schematu. Wszystkie arkusze schematu nadal składają się na ten sam symulowany obwód.

## Łączenie arkuszy
{: #make-connections-between-sheets}

Przewód nie może fizycznie przechodzić na inną stronę. Zamiast tego używaj **etykiet aktywnych elektrycznie o tej samej nazwie** w punktach, które chcesz połączyć. TinyCAD traktuje te punkty jako jedną sieć we wszystkich arkuszach schematu danego rysunku.

Na przykład wyjście stabilizatora oznaczone etykietą `+3V3` na arkuszu Power może zasilać wejście procesora oznaczone etykietą `+3V3` na arkuszu Control. Sygnał oznaczony etykietą `RESET` może połączyć układ resetu na jednym arkuszu z procesorem na innym. Etykiety muszą być przypięte do odpowiednich przewodów lub wyprowadzeń.

### Umieszczanie wspólnej etykiety sieci
{: #place-a-shared-net-label}

1. Na pierwszym arkuszu poprowadź lokalny przewód do wyprowadzenia elementu, tak jak zwykle.
2. Wybierz narzędzie **Etykieta** (Label) i umieść jego punkt połączenia elektrycznego na tym przewodzie lub wyprowadzeniu. Sam tekst umieszczony w pobliżu nie wystarczy.
3. Zmień tekst etykiety na czytelną nazwę, taką jak `RESET` lub `I2C_SDA`. Aby edytować tekst, zaznacz etykietę; zastąp domyślny tekst `Label`.
4. Przełącz się na drugi arkusz i umieść kolejną etykietę na przewodzie lub wyprowadzeniu, które ma należeć do tej samej sieci.
5. Wprowadź **dokładnie tę samą nazwę**, z zachowaniem pisowni, spacji i wielkości liter.
6. Powtórz te czynności na kolejnych arkuszach wszędzie tam, gdzie potrzebna jest ta sama sieć elektryczna.

Używaj [narzędzia Etykieta](../Labels/), a nie [narzędzia Tekst](../Text/). Notatka „RESET” opisuje rysunek; etykieta „RESET” tworzy połączenie elektryczne.

### Przykład: dzielnik na dwóch arkuszach
{: #worked-example-a-divider-on-two-sheets}

Podziel zwykły dzielnik 5 V na sekcję zasilania i sekcję obciążenia:

| Arkusz | Elementy | Wspólne połączenia |
| --- | --- | --- |
| **Power** | V1 = 5 V i R1 = 1 kΩ | Przewód wyjściowy R1 ma etykietę **OUT**; powrót V1 jest połączony z masą **0**. |
| **Control** | R2 = 1 kΩ | Górne wyprowadzenie R2 ma etykietę **OUT**, a dolne jest połączone z symbolem zasilania masą o nazwie **0**. |

OUT łączy R1 z R2 między arkuszami. Zgodne nazwy masy łączą powrót R2 z masą 0 na arkuszu Power. Między stronami nie ma narysowanego przewodu, ale obwód elektryczny nadal składa się z V1 → R1 → R2 → powrót. Przy pierwotnych wartościach napięcie wyjściowe w punkcie pracy nadal wynosi 2.5 V.

Film przenosi R2 za pomocą poleceń **Wytnij i Wklej**, zachowując jego oznaczenie zamiast tworzyć drugi element R2. Dodając kolejne elementy, dbaj o unikatowość oznaczeń w całym rysunku, aby netlisty i raporty wskazywały właściwy element.

## Nazwy etykiet dotyczą całego rysunku
{: #label-names-apply-to-the-whole-drawing}

Wspólne nazwy są przydatne, ale łatwo przez nie przypadkowo połączyć niepowiązane sekcje. Etykieta o nazwie `OUT` na trzech różnych arkuszach łączy wszystkie trzy lokalizacje; nie jest lokalna dla każdej strony. Używaj bardziej szczegółowych nazw, takich jak `SENSOR_OUT` i `AUDIO_OUT`, jeśli sygnały mają pozostać rozdzielone.

Nazwy arkuszy i kolejność kart nie zapewniają izolacji elektrycznej. Kształt etykiety jest jedynie konwencją wizualną: etykiety zwykłe, wejściowe, wyjściowe i dwukierunkowe o tej samej nazwie należą do tej samej sieci. Dobieraj kształty, aby ułatwić czytelnikom śledzenie zamierzonego kierunku sygnału, a nazwy — aby określać połączenia.

[Symbole zasilania](../Power-symbols/) również zapewniają wspólne połączenia z nazwami zasilania. Zachowuj spójność nazw: `+3V3` i `3V3` to różne nazwy. W SPICE używaj rzeczywistego połączenia z węzłem **0**; oddzielna sieć o nazwie GND nie jest automatycznie masą odniesienia symulatora.

## Sprawdzanie połączeń między arkuszami
{: #check-the-cross-sheet-connections}

Użyj menu trybu dolnego panelu listy, aby przełączyć się z **Symbole** (Symbols) na **Netlist**. Znajdź wspólną etykietę i sprawdź połączone oznaczenia elementów oraz numery wyprowadzeń. Kolumna Sheet podaje nazwę głównego elementu reprezentowanego przez wiersz; kolumna Symbols może zawierać elementy z innych arkuszy należące do tej samej sieci. W przykładzie sieć OUT obejmuje R1 i R2.

Jeśli brakuje połączenia, sprawdź punkt przypięcia etykiety i jej dokładny tekst na obu stronach. Jeśli niepowiązane elementy mają wspólną sieć, poszukaj w innym miejscu rysunku etykiety o tej samej nazwie. [Kontrola reguł projektu](../Design-Rules-Check/) może pomóc wykryć problemy elektryczne, ale nie jest w stanie określić, czy zamierzasz rozdzielić dwie sieci o identycznych nazwach.

Więcej informacji zawierają sekcje [Edytor netlist](../Netlist-Editor/) i [Etykiety](../Labels/). W rysunku symulacyjnym uruchom analizę ponownie po zmianie obwodu, aby wynik uwzględniał wszystkie bieżące arkusze schematu.

## Zapisywanie całego rysunku
{: #save-the-complete-drawing}

Polecenie **Zapisz** zapisuje wszystkie arkusze razem. Zwykłe rysunki używają `.dsn`; rysunki zawierające treści symulacyjne używają [`.dzn`](../Simulation/#dzn-simulation-drawings). Nie trzeba zapisywać każdego arkusza osobno.

- Wróć do [Rysunek](../User-guide/)
