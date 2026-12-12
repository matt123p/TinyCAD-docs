---
layout: default
---
# Rozwiązywanie problemów z symulacjami
{: #troubleshoot-simulations}

Przed zmianą ustawień sprawdź status akwizycji i dane diagnostyczne. Rozróżnij **nieudaną symulację**, **poprawną symulację o nieoczekiwanym przebiegu** oraz **pomiar niedostępny dla wybranego wyniku**. Każdy z tych przypadków wymaga innych kontroli.

## Symulacja nie chce się uruchomić
{: #the-simulation-will-not-start}

| Objaw | Sprawdź |
| --- | --- |
| Brak masy / obwód pływający | Podłącz symbol zasilania lub etykietę o wartości **0**. Oddzielna etykieta GND nie jest automatycznie węzłem 0. Sprawdź powroty źródeł i odizolowane podukłady. |
| Brak modelu komponentu | Zaznacz symbol i sprawdź **SPICE**. Użyj modelowanego elementu bibliotecznego lub [dołącz definicję wbudowaną albo niestandardową](../Bundled-SPICE-Models/). |
| Wyszukiwanie nie znajduje modeli | Wyczyść wyszukiwanie lub spróbuj użyć aliasu elementu albo rodziny urządzeń. Symbol z zestawu podstawowych elementów SPICE wyświetla tylko zweryfikowane modele. |
| Brakujące atrybuty lub nieprawidłowe mapowanie pinów | Sprawdź właściwości SPICE komponentu i rzeczywistą kolejność wyprowadzeń modelu. Nadpisania instancji mogą zmieniać wartości domyślne. |
| Nie znaleziono modelu/pliku include | Dołącz tekst modelu i jego zależności do arkusza Simulation, używając zgodnych nazw logicznych plików. Lokalna ścieżka bezwzględna ani adres URL nie są pobierane automatycznie. |
| Dyrektywy analizy w komponencie | Usuń starsze dyrektywy `.op`, `.tran`, `.ac`, `.end` i tekst sterujący przebiegiem z atrybutów komponentu. Zintegrowany arkusz Simulation zarządza ustawieniami analizy. |
| Model XSPICE niedostępny w przeglądarce | Otwórz rysunek w wersji Desktop, aby wykonać nową symulację natywną. Nadal można przeglądać zapisane wyniki w przeglądarce. |
| Nieprawidłowe źródło lub zakres | Sprawdź pola przebiegu, rosnące czasy PWL, wartości początkowe/końcowe, kierunek przemiatania oraz dodatnie wartości częstotliwości/czasu. |

## Wynik jest nieprawidłowy lub solver nie osiąga zbieżności
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Najpierw sprawdź obwód.** Linia poprowadzona poza koniec przewodu lub niewykorzystane gniazdo mogą utworzyć przypadkowe połączenie. Sprawdź węzły typu T, końcówki pinów, etykiety sieci i ukryte zasilania. Sonda prądowa lub miernik podłączony równolegle do źródła może je zewrzeć. Użyj wygenerowanej listy połączeń (netlisty), aby ustalić, co otrzymał symulator.

Sprawdź orientację i kolejność modeli: polaryzację diody, kolektor/bazę/emiter tranzystora BJT, piny zasilania wzmacniacza operacyjnego oraz kolejność pinów podukładu. Używaj znaczących, unikatowych oznaczeń i upewnij się, że oznaczenie źródła w konfiguracji przemiatania/szumów/transferu wskazuje właściwe źródło.

Przed badaniem AC zweryfikuj polaryzację DC za pomocą punktu pracy (Operating Point). Pętle idealnych źródeł, pływające węzły, nagłe idealne przejścia i nierealistyczne parametry modelu mogą utrudnić lub uniemożliwić rozwiązanie obwodu. Dodaj uzasadnioną fizycznie rezystancję lub skończone czasy zboczy, jeśli odpowiadają rzeczywistemu eksperymentowi. Zanim zmienisz opcje numeryczne, zredukuj złożony obwód do najmniejszej części, w której występuje problem.

Sprawdź przyrostki liczbowe: **1M w tekście SPICE oznacza 1 mili-jednostkę, a nie jeden mega**; dla mega użyj `1Meg`. Osobno sprawdź temperaturę, wartość DC źródła oraz ustawienia analizy stanów nieustalonych/AC. Amplituda przebiegu przejściowego źródła nie staje się automatycznie jego amplitudą małosygnałową AC.

## Wykres przebiegu jest niekompletny
{: #the-waveform-looks-incomplete}

- Zwiększ czas trwania analizy stanów nieustalonych, jeśli stan ustalony nie został jeszcze osiągnięty albo wymagany okres wypada poza zakresem symulacji.
- Zmniejsz maksymalny krok, aby odwzorować szybkie zbocza lub wąskie impulsy. Powiększenie widoku nie odtworzy brakujących próbek.
- Sprawdź wybraną konfigurację, akwizycję, wykres wyników, widoczność legendy, jednostki i zakres osi.
- W analizie AC użyj wystarczającej liczby punktów w pobliżu wąskiego rezonansu oraz prawidłowego stosunku wejścia do wyjścia.
- Jeśli symulacja została zatrzymana lub zakończyła się niepowodzeniem, sprawdź, jakie dane są faktycznie dostępne; częściowy przebieg nie oznacza ukończonego eksperymentu.

## Wykresy lub odczyty sond są nieaktualne
{: #charts-or-probe-readings-are-stale}

Zmiana połączeń, wartości, tekstu modelu lub konfiguracji wymaga ponownego **uruchomienia (Run)**. Zapisane akwizycje opisują pierwotne dane wejściowe. Wybór historii nie cofa zmian na rysunku. Dołączony samouczek może otworzyć się z zachowanym wynikiem referencyjnym, zanim wykonasz własną symulację.

Użyj **Simulation → Pokaż wykresy (Show charts)** albo w wersji Desktop wybierz **View → Pokaż wykresy (Show Charts)**, jeśli panel jest ukryty. Usunięty wykres sondy automatycznej pozostaje usunięty, dopóki nie dodasz go ponownie. Po zamknięciu wysunięty wykres wraca do panelu.

## Pomiar jest niedostępny
{: #a-measurement-is-unavailable}

Sprawdź powiązanie sygnału, jednostkę, okno pomiarowe, próg oraz jawnie określone poziomy początkowy/końcowy. Pomiar czasu wymaga kompletnych przejść przez poziom/cykli. Pomiar ustalania musi kończyć się w zadanym paśmie końcowym. Pomiar częstotliwości odcięcia wymaga wskazanego przecięcia i poziomu odniesienia wzmocnienia; szerokość pasma wymaga dwóch przecięć. Rezonans na granicy przemiatania pozostaje nierozstrzygnięty. Nie są zgadywane nieobsługiwane wektory prądu/mocy urządzenia.

Niedostępny wymóg nie oznacza zaliczenia. Dołącz warunki i status niepowodzenia do raportów badania oraz zachowaj widoczność przypadków tolerancji, dla których nie osiągnięto zbieżności. Jeśli badanie nie ma żadnych wymagań możliwych do oceny, nie można oszacować jego uzysku.

## Zapisywanie i odtwarzanie analizy
{: #saving-and-reproducing-an-investigation}

Zachowaj razem rysunek, dołączone modele, ustawienia analizy, ustawienia źródeł, temperaturę i odpowiednią akwizycję. Jeśli zapisano plik bez wyników numerycznych lub usunięto je, aby zmniejszyć jego rozmiar, uruchom symulację ponownie, aby przywrócić wykresy. Zachowane migawki wartości skalarnych/raportów nie odtwarzają brakujących tablic przebiegów.

Odtwarzalny raport podaje założenia dotyczące modelu, silnik, okno pomiarowe i warunki. Podczas diagnozowania problemu z językiem symulatora porównaj wyniki z [oczekiwanymi wartościami z samouczka](../Simulation-Tutorials/) i oficjalnym [podręcznikiem ngspice](https://ngspice.sourceforge.io/docs.html).
