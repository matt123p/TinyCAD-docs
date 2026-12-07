---
layout: default
---
# Kontrola reguł projektowych
{: #design-rules-check}

Użyj kontroli reguł projektowych, aby wykryć poważne problemy z połączeniami na schemacie przed
wygenerowaniem danych wyjściowych, takich jak listy sieci lub VHDL.

Kontrola sprawdza połączenia przewodów i kombinacje typów wyprowadzeń pod kątem typowych błędów elektrycznych (na
przykład połączenia ze sobą wyjść powodujących konflikt). **Nie** gwarantuje, że
układ działa poprawnie.

Aby zwiększyć pewność, że schemat jest poprawny, dąż do wyeliminowania wszystkich błędów projektowych.

## Uruchamianie kontroli reguł projektowych
{: #run-design-rules-check}

1. Otwórz projekt.
2. W obszarze Desktop wybierz **Tools → Check Design Rules (Narzędzia → Sprawdź reguły projektowe)**.
3. W oknie dialogowym reguł włącz lub wyłącz wybrane kontrole.
4. Wybierz **OK**, aby uruchomić kontrolę.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Film instruktażowy pokazujący, jak uruchomić kontrolę reguł projektowych i z niej korzystać."
%}


## Odczytywanie wyników
{: #reading-the-results}

- Każdy wykryty błąd jest oznaczony na schemacie czerwonym kółkiem.
- Obok projektu pojawi się lista błędów.
- Wybranie błędu na liście wyśrodkuje to miejsce na rysunku.
- W [projekcie hierarchicznym](../Hierarchical-Designs/) uruchom kontrolę z nadrzędnego schematu. Kontrola przechodzi przez powiązane rysunki i zgłasza błędy hierarchii, takie jak brakujące pliki lub niedopasowane porty. Kolumna **File / instance** wskazuje źródło. Wybierz wynik, aby otworzyć rysunek, którego dotyczy, i przejść do zgłoszonego miejsca.

## Czyszczenie i ponowne sprawdzanie
{: #clear-and-re-check}

- Wybierz **Close** na liście błędów, aby usunąć wszystkie bieżące znaczniki błędów.
- Czerwone kółka błędów to tymczasowe znaczniki przeglądu — nie są zapisywane razem z
	projektem.

- Wróć do [Zaawansowane](../Advanced/)
- Wróć do [spisu treści v4](../CONTENTS/)
