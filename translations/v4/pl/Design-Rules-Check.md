---
layout: default
---
# Uruchamianie sprawdzania reguł projektowych
{: #run-a-design-rules-check}

W TinyCAD Desktop użyj polecenia **Design Rules Check** (Sprawdzanie reguł projektowych), aby wykryć problemy z połączeniami i typami pinów przed
wygenerowaniem danych wyjściowych, takich jak listy sieci lub VHDL.

Sprawdza ono połączenia i kombinacje typów pinów pod kątem typowych błędów elektrycznych (na
przykład połączenia ze sobą wyjść o sprzecznych typach). **Nie** gwarantuje, że układ jest
poprawny funkcjonalnie.

Przejrzyj każdy wynik przed wygenerowaniem plików dla innego narzędzia.

W TinyCAD Web [sprawdź bieżącą listę sieci](../Netlist-Editor/) i [sprawdź nieoczekiwane połączenia](../Connection-problems/).

## Uruchamianie sprawdzania reguł projektowych
{: #run-design-rules-check}

1. Otwórz projekt.
2. W wersji Desktop wybierz **Tools → Check Design Rules** (Narzędzia → Sprawdź reguły projektowe).
3. W oknie dialogowym reguł włącz lub wyłącz wybrane kontrole.
4. Wybierz **OK**, aby uruchomić sprawdzanie.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Film instruktażowy pokazujący, jak uruchomić i używać narzędzia do sprawdzania reguł projektowych."
%}

## Odczytywanie wyników
{: #reading-the-results}

- Każdy wykryty błąd jest oznaczony na schemacie czerwonym kółkiem.
- Obok projektu pojawi się lista błędów.
- Wybranie błędu na liście wyśrodkuje jego lokalizację na rysunku.
- W [projekcie hierarchicznym](../Hierarchical-Designs/) uruchom sprawdzanie z poziomu schematu nadrzędnego. Obejmuje ono powiązane rysunki i zgłasza błędy hierarchii, takie jak brakujące pliki lub niedopasowane porty. Kolumna **File / instance** wskazuje źródło. Wybierz wynik, aby otworzyć odpowiedni rysunek i przejść do zgłoszonej lokalizacji.

## Korygowanie błędów
{: #correct-an-error}

| Wynik | Co sprawdzić przed edycją |
| --- | --- |
| Pin jest niepodłączony | Powiększ widok i podłącz przewód do pinu. Jeśli pin celowo nie jest używany, [dodaj znacznik braku połączenia](../No-Connects/). |
| Wyjścia są w konflikcie | [Wyróżnij sieć](../Netlist-Editor/) i sprawdź etykiety pod kątem przypadkowych połączeń. Jeśli układ jest poprawny, sprawdź [typy pinów](../Symbol-pins/) symbolu. |
| Brakuje oznaczenia lub jest ono zduplikowane | [Sprawdź numerację](../Annotate-Symbols/) na całym rysunku. |
| Brakuje pliku podrzędnego lub portu | [Przywróć łącze i porównaj nazwy portów](../Hierarchical-Designs/#update-symbols-and-repair-links). |

## Czyszczenie wyników i ponowne sprawdzanie
{: #clear-and-re-check}

- Wybierz **Close** na liście błędów, aby usunąć wszystkie bieżące znaczniki błędów.
- Kółka błędów są tymczasowymi znacznikami do przeglądu: nie są zapisywane wraz z
	projektem.

Po skorygowaniu rysunku ponownie uruchom **Tools → Check Design Rules** z tymi samymi regułami. Zamknięcie listy usuwa tylko znaczniki. [Sprawdź poprawione połączenie](../Netlist-Editor/) przed eksportem.
