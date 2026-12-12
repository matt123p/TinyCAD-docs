---
layout: default
---
# Automatyczne porządkowanie obwodu
{: #tidy-up-a-circuit-automatically}

**Auto-layout (automatyczne rozmieszczanie)** porządkuje istniejący schemat, dostosowując położenie komponentów, przewodów i etykiet. Użyj tej funkcji, aby ułatwić odczytywanie zatłoczonego obwodu, ograniczyć zbędne załamania przewodów lub poprawić odstępy między oznaczeniami i wartościami.

Funkcja działa na **bieżącym arkuszu schematu** zarówno w przeglądarce, jak i w aplikacji Desktop. Zachowuje istniejące połączenia elektryczne; nie ustala, które połączenia miały zostać narysowane, ani nie tworzy obwodu od podstaw.

## Otwieranie funkcji Auto-layout
{: #open-auto-layout}

W obu wersjach wybierz **Auto-layout (automatyczne rozmieszczanie)** na pasku narzędzi, bezpośrednio obok **Simulation**. W aplikacji Desktop możesz też wybrać **Tools → Auto-layout**.

Najpierw wybierz arkusz schematu. Narzędzie jest niedostępne podczas edytowania biblioteki lub wyświetlania arkusza Simulation.

## Wybór elementów do uporządkowania
{: #choose-what-to-tidy}

Ustawienie **Apply to (Zastosuj do)** w oknie dialogowym oferuje następujące opcje:

- **Whole sheet (Cały arkusz)** — uporządkuj obsługiwane elementy obwodu na bieżącym arkuszu.
- **Selected Items (Wybrane elementy)** — uporządkuj tylko wybrane elementy obwodu, unieruchamiając elementy poza zaznaczeniem i zachowując połączenia na jego granicy.

Aby pracować na niewielkim obszarze, przed otwarciem okna dialogowego zaznacz razem jego komponenty oraz przewody i etykiety, których położenie chcesz dostosować. Opcja Selected Items jest domyślna, gdy zaznaczenie zawiera obsługiwany element obwodu. Jest nieaktywna, jeśli zaznaczenie zawiera wyłącznie nieobsługiwane obiekty, takie jak pola notatek lub kształty rysunkowe, albo jeśli nic nie jest zaznaczone.

Zaznaczenie może obejmować symbole, przewody, etykiety sieci, symbole zasilania, znaczniki braku połączenia i węzły. Komponent znajdujący się poza zaznaczeniem nie przesunie się tylko dlatego, że jest połączony z zaznaczonym komponentem.

## Wybór siły działania
{: #choose-the-strength}

Opcja **Strength (Siła działania)** określa, jak bardzo może zmienić się rozmieszczenie komponentów:

| Siła działania | Możliwe zmiany |
| --- | --- |
| **Low (Niska)** | Duże komponenty pozostają nieruchome; mniejsze komponenty, przewody i etykiety nadal mogą się przesuwać. |
| **Medium (Średnia)** | Mogą przesunąć się maksymalnie dwa duże komponenty, a także mniejsze komponenty, przewody i etykiety. To ustawienie domyślne. |
| **High (Wysoka)** | Mogą przesunąć się wszystkie kwalifikujące się komponenty, a także przewody i etykiety. |

Zacznij od ustawienia Low, jeśli chcesz zachować główny układ. Użyj Medium lub High, gdy obwód wymaga większej swobody reorganizacji. Low nie ogranicza zmian wyłącznie do etykiet: może też zmienić położenie małych komponentów i przebieg przewodów.

O tym, czy komponent jest „duży”, decyduje geometria symbolu i liczba wyprowadzeń, a nie jego znaczenie elektryczne. Zmiana siły działania nie obraca, nie zmienia rozmiaru ani nie zastępuje komponentów oraz nie zmienia ich oznaczeń, wartości ani ustawień modeli.

## Uruchamianie i sprawdzanie wyniku
{: #run-and-review-the-result}

1. Otwórz rysunek albo edytowalną kopię [przykładu dołączonego do programu](../Bundled-Examples/).
2. Jeśli chcesz ograniczyć zakres działania, zaznacz obszar do uporządkowania.
3. Otwórz **Auto-layout (automatyczne rozmieszczanie)**, wybierz opcje **Apply to (Zastosuj do)** i **Strength (Siła działania)**, a następnie wybierz **Apply (Zastosuj)**.
4. Poczekaj, aż będzie wyświetlany komunikat **Arranging layout… (Porządkowanie układu…)**. Po pomyślnym zakończeniu wynik zostaje zastosowany od razu, a okno dialogowe zamyka się.
5. Sprawdź wynik. Użyj **Undo (Cofnij)**, aby jednym krokiem cofnąć całe porządkowanie i przywrócić poprzedni układ.

[Pobierz nieuporządkowany łańcuch rezystorów](/v4/examples/Resistor-chain.dsn), aby wypróbować te same kroki. Wybierz **Whole sheet (Cały arkusz)** i **High (Wysoka)**. Porównaj pary wyprowadzeń w panelu Netlist przed uporządkowaniem przewodów i po nim.

{% include video-player.html src="/v4/videos/tasks/auto-layout.mp4" poster="/v4/videos/tasks/auto-layout.jpg" width=1280 height=880 caption="Skróć objazdy przewodów między sześcioma rezystorami. Użyj Undo i Redo, aby porównać przebieg przewodów przy tym samym powiększeniu." %}

**Cancel (Anuluj)** zatrzymuje obliczenia i zamyka okno dialogowe bez wprowadzania zmian. Jeśli arkusz zmieni się podczas działania narzędzia, wynik zostanie odrzucony; uruchom narzędzie ponownie dla bieżącego arkusza.

Komunikat **No layout improvements were found (Nie znaleziono ulepszeń układu)** oznacza, że narzędzie nie znalazło dopuszczalnych zmian w wybranym zakresie i przy wybranej sile działania. Rysunek pozostaje bez zmian. Możesz zamknąć okno dialogowe, zaznaczyć inny obszar, wypróbować inną siłę działania lub wprowadzić zmianę ręcznie.

## Co ulepsza to narzędzie
{: #what-the-tool-improves}

Funkcja Auto-layout wyszukuje kilka rodzajów ulepszeń:

- Czytelniejsze położenie tekstu z oznaczeniem i wartością komponentu, z zachowaniem pól razem i bez nachodzenia na pobliskie elementy graficzne, przewody ani inny tekst.
- Lepsze położenie zwykłych etykiet sieci wzdłuż przewodów, które je podtrzymują, oraz — jeśli to możliwe — wyrównanie powiązanych etykiet.
- Prostsze, ortogonalne trasy przewodów, krótsze niepotrzebne objazdy i czytelniejsze wyjścia z wyprowadzeń komponentów.
- Bardziej zwarte rozmieszczenie połączonych komponentów i regularne odstępy między powtarzającymi się komponentami.
- Uporządkowane równoległe trasy powiązanych przewodów, jeśli pozwalają na to ich połączenia i dostępne miejsce.

Narzędzie nie przeprojektowuje pól notatek, magistral, flag portów o niestandardowych kształtach, grafiki bibliotek ani elementów układu strony. Niektóre gęste lub nietypowe symbole nadal mogą wymagać ręcznej korekty. Dłuższy przewód może być lepszym rozwiązaniem, jeśli zapewnia miejsce na etykietę lub zwiększa czytelność połączenia.

## Sprawdzanie połączeń przed porządkowaniem
{: #check-connections-before-tidying}

Funkcja Auto-layout przyjmuje **istniejącą łączność na rysunku za punkt wyjścia**. Przed zaakceptowaniem zmian sprawdza zarówno przynależność do sieci elektrycznej, jak i fizyczne połączenia przewodów. W tych kontrolach etykiety sieci o tej samej nazwie nie maskują przerwanego fizycznego przewodu.

Przewód przechodzący przez punkt końcowy innego przewodu lub gniazdo może utworzyć połączenie elektryczne nawet bez widocznej kropki węzła. Jeśli taki styk jest przypadkowy, popraw go przed uruchomieniem funkcji Auto-layout: narzędzie nie rozpozna, że istniejące połączenie powstało wskutek błędu rysunkowego. Nie przesuwa niejednoznacznych węzłów, aby połączyć wcześniej rozdzielone sieci.

Po uporządkowaniu sprawdź rozgałęzienia, połączenia wyprowadzeń i przebieg przewodów w pobliżu nieużywanych gniazd. W razie potrzeby użyj funkcji [Design Rules Check](../Design-Rules-Check/) i porównaj obwód z zamierzonymi połączeniami. Jeśli rysunek symulacji jest oznaczony jako zmieniony, [uruchom symulację ponownie](../Simulation/), zanim uznasz wcześniejsze wyniki za pomiary bieżącego rysunku.

## Auto-layout czy Point-to-Point Wire?
{: #auto-layout-or-point-to-point-wire}

Użyj funkcji **Auto-layout (automatyczne rozmieszczanie)**, aby uporządkować geometrię już istniejącą na schemacie. Użyj narzędzia [Point-to-Point Wire](../Wires/#auto-routing), jeśli chcesz utworzyć nowe połączenie z wyznaczoną trasą między dwoma punktami końcowymi. Zwykłe narzędzie [Wire](../Wires/#placing-wires) pozwala samodzielnie wybrać poszczególne narożniki.

Zobacz też: [Snap to Grid](../Snap-to-Grid/), [Labels](../Labels/) i [Page Size](../Page-Size/).
