---
layout: default
---
# Łączenie komponentów przewodami
{: #connect-components-with-wires}

Przewody są połączeniami aktywnymi elektrycznie na schemacie TinyCAD.

Jeśli potrzebujesz połączeń na potrzeby DRC, tworzenia listy sieci, eksportu do SPICE/PCB lub
łączenia arkuszy, używaj obiektów przewodów (a nie linii opisowych).

## Dlaczego przewody są ważne
{: #why-wires-matter}

- Przewody definiują sieci elektryczne.
- Przewody przyciągają się do pinów symboli i innych prawidłowych punktów połączeń.
- TinyCAD wykorzystuje połączenia przewodami do sprawdzania reguł i generowania wyników.

Użycie linii opisowych zamiast przewodów może wyglądać poprawnie, ale dla narzędzi
obwód będzie elektrycznie rozłączony.

## Tryby prowadzenia przewodów
{: #wire-routing-modes}
{: #wire-routing-modes}

W TinyCAD v4.0.11 użyj selektora obok polecenia Wire, aby wybrać sposób rysowania nowych segmentów.

| Tryb | Działanie |
|---|---|
| **90°** | Prowadzenie poziome i pionowe. |
| **45°** | Prowadzenie ograniczone do kierunków 45° w TinyCAD. |
| **Free** | Proste segmenty pod dowolnym kątem. |

Wybór trybu aktywuje narzędzie Wire i zachowuje bieżący podgląd przewodu. Tryb można zmienić przed umieszczeniem następnego segmentu. Przyciąganie do siatki jest niezależnym ustawieniem. Aby automatycznie poprowadzić przewód między dwoma punktami połączeń, użyj sąsiedniego [narzędzia Point-to-Point Wire](#auto-routing).

![Selektor na pasku narzędzi przewodów z opcjami 90°, 45° i Free.](../Images/wire-routing-modes.png)

## Umieszczanie przewodów
{: #placing-wires}
{: #placing-wires}

1. Wybierz narzędzie Wire.
2. Kliknij prawidłowy punkt połączenia, aby rozpocząć — choć nie jest to bezwzględnie konieczne. Możesz umieścić przewód w dowolnym miejscu. Prawidłowy punkt połączenia można rozpoznać po czerwonym okręgu wskazującym połączenie.
3. W razie potrzeby klikaj, aby umieścić narożniki/segmenty.
4. Zakończ na innym prawidłowym punkcie połączenia LUB
5. Kliknij prawym przyciskiem myszy, aby zakończyć tryb prowadzenia przewodów.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Film instruktażowy pokazujący, jak umieszczać przewody."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Pobierz
	</a>
</p>

## Automatyczne prowadzenie za pomocą Point-to-Point Wire
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Point-to-Point Wire** wyznacza trasę między dwoma punktami połączeń i umieszcza
za Ciebie segmenty przewodu. Przydaje się w codziennej pracy za pomocą myszy, a szczególnie
na ekranie dotykowym, gdzie stuknięcie dwóch końców jest łatwiejsze niż umieszczanie każdego narożnika.

1. Wybierz **Point-to-Point Wire** obok selektora trybu Wire na pasku narzędzi.
2. Kliknij lub stuknij pin symbolu początkowego albo istniejący przewód. Czerwony okrąg oznacza
   prawidłowy punkt połączenia.
3. Przesuń wskaźnik do pinu docelowego lub przewodu, aby wyświetlić podgląd automatycznej trasy.
4. Kliknij lub stuknij punkt docelowy, aby umieścić całe połączenie. TinyCAD zaznaczy
   nowe segmenty przewodu i wyłączy narzędzie prowadzenia. Wybierz ponownie **Point-to-Point
   Wire**, aby utworzyć kolejne połączenie.

W odróżnieniu od zwykłego narzędzia Wire oba końce muszą być prawidłowymi punktami połączeń;
kliknięcie pustego miejsca nie umieści narożnika. Kliknij prawym przyciskiem myszy, aby anulować niedokończoną
trasę. Jeśli chcesz samodzielnie wybrać narożniki, użyj [Wire](#placing-wires).

Wypróbuj [przykładowy rysunek automatycznego prowadzenia](../examples/Auto-route%20example.dsn).
Rezystor i dioda LED znajdują się na siatce, a połączenie między nimi jest przerwane.

Najpierw wybierz Point-to-Point Wire i wskaż prawy pin R1.

![1. Zacznij od rozłączonych R1 i D1. Czerwony okrąg oznacza pin początkowy R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

Następnie wskaż górny pin D1. Podgląd pokazuje trasę i jej narożnik przed
zatwierdzeniem.

![2. Wyświetl podgląd automatycznej trasy do D1. Czerwony okrąg oznacza pin docelowy.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Na koniec kliknij lub stuknij pin D1. TinyCAD umieści wszystkie segmenty w jednej operacji.

![3. Zatwierdź punkt docelowy, aby umieścić całe połączenie wraz z narożnikiem.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

Na ekranie dotykowym możesz stuknąć bezpośrednio oba końce. W przypadku małych lub
zatłoczonych pinów użyj [lupy](../Touch-controls/#precise-placement-with-the-loupe): wyceluj
w każdy koniec i naciśnij **Kliknij**. Nie musisz przeciągać wzdłuż trasy ani
stukać jej narożników. Sprawdź utworzone połączenie i w razie potrzeby skoryguj jego segmenty.

## Przyciąganie i węzły
{: #snapping-and-junctions}

- Przewody przyciągają się do pinów i istniejących przewodów.
- Węzły są dodawane automatycznie w razie potrzeby.
- Krzyżujące się przewody nie są połączone, jeśli nie ma węzła.

## Porządkowanie istniejącego układu
{: #tidying-an-existing-layout}

Użyj funkcji [Porządkowanie układu (Auto-layout)](../Layout-Tidy-Up/), aby zmienić rozmieszczenie istniejących komponentów, przewodów i etykiet na całym arkuszu lub w zaznaczonym obszarze. Point-to-Point Wire tworzy nowe połączenie; Auto-layout porządkuje istniejące połączenia.

## Edycja przewodów
{: #editing-wires}

Aby edytować przewód, po prostu kliknij go. Możesz teraz przeciągnąć cały segment przewodu, przeciągając sam przewód, albo przesunąć jego końce, przeciągając uchwyty przesuwania.

[Sprawdź połączone piny](../Netlist-Editor/) lub [napraw brakujące połączenie](../Connection-problems/). Aby wyróżnić linie zasilania, [zmień kolor i grubość sieci](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
