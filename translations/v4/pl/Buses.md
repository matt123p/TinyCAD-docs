---
layout: default
---
# Grupowanie sygnałów za pomocą magistral
{: #group-signals-with-buses}

Magistrala to pomocniczy element rysunku schematu, który służy do przedstawiania
powiązanych grup sygnałów. Magistrale zwiększają czytelność, zwłaszcza gdy obok
siebie biegnie wiele podobnych przewodów.

W TinyCAD rzeczywiste połączenia elektryczne nadal tworzy się za pomocą **przewodów i etykiet
sieci**. Sama magistrala nie łączy sygnałów elektrycznie.

## Przykładowy rysunek
{: #example-drawing}

<img src="/v4/Images/Image 1.svg" alt="A example of using Buses" />

<p>
	<a href="/v4/examples/Bus%20Example.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Pobierz
	</a>
</p>

## Praca z magistralą
{: #bus-workflow}

1. Narysuj linię magistrali w miejscu, w którym mają przebiegać zgrupowane sygnały.
2. Umieść wejścia magistrali w miejscach, w których poszczególne sygnały mają się od niej odgałęziać.
3. Narysuj przewody od każdego wejścia magistrali do pinów symboli lub punktów połączeń.
4. Umieść etykiety na tych przewodach (na przykład `D0`, `D1`, `D2`...).
5. Powtórz etykiety i przewody przy magistrali docelowej, używając tych samych nazw.

Zgodne etykiety oznaczają, że dane sieci są połączone.

## Obiekty magistrali w TinyCAD
{: #bus-objects-in-tinycad}

- **Magistrala**: główna ścieżka grupująca; przydatna do porządkowania wielu połączeń.
- **Wejście magistrali**: graficzne wejście do magistrali lub wyjście z niej, prowadzące do pojedynczego przewodu.
- **Nazwa magistrali**: tekst umieszczony nad magistralą (na przykład `Data Bus` lub liczba przewodów).

Nazwy magistral opisują ich przeznaczenie dla użytkowników; to etykiety na przewodach
określają tożsamość sieci elektrycznych dla narzędzi.

## Wskazówki dotyczące nazewnictwa i powtarzania
{: #naming-and-repeat-tips}

- Zachowuj spójne etykiety sygnałów magistrali na całej jej długości (`A0..A15`, `D0..D7` itd.).
- Używaj opcji powtarzania, aby szybciej rozmieszczać wejścia i kolejne etykiety.
- Kolejność nazw sygnałów może być różna na obu końcach, o ile nazwy są zgodne.

## Węzły połączeń
{: #junctions}

Magistrale nie wymagają kropek węzłów połączeń na samej linii magistrali.

## Magistrale i rysunki wieloarkuszowe
{: #buses-and-multi-sheet-drawings}

Na różnych arkuszach używaj tych samych etykiet sygnałów, aby połączyć odpowiadające
sobie sieci. Grafika i nazwy magistral poprawiają czytelność, natomiast nazwy etykiet
definiują połączenia na potrzeby tworzenia listy sieci i kontroli reguł projektowych (DRC).

[Sprawdź etykiety sygnałów](../Labels/) na każdym [arkuszu](../Multiple-Sheet-Drawings/), a następnie [podświetl każdą sieć](../Netlist-Editor/), aby zweryfikować punkty końcowe.
