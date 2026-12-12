---
layout: default
---
# Rysowanie na ekranie dotykowym
{: #draw-on-a-touchscreen}

Na ekranie dotykowym możesz edytować rysunek bezpośrednio lub używać lupy, aby
precyzyjniej umieszczać elementy. Te elementy sterujące działają w przeglądarce i edytorze
komputerowym.

## Bezpośrednia obsługa dotykowa
{: #direct-touch}

- Dotknij, aby zaznaczyć lub umieścić obiekt za pomocą aktywnego narzędzia.
- Przeciągnij jednym palcem, aby przesunąć obiekty lub zaznaczyć obszar, tak jak za pomocą myszy.
- Przytrzymaj palec nieruchomo przez około sekundę, aby otworzyć menu kontekstowe rysunku.
- Przesuń dwa palce w tym samym kierunku, aby przesunąć widok rysunku; rozsuń je lub zsuń,
  aby powiększyć lub pomniejszyć płótno wokół miejsca gestu.
- Przeciągnij podgląd symbolu z panelu biblioteki na rysunek, aby go umieścić.

## Automatyczne prowadzenie przewodów za pomocą dwóch dotknięć
{: #auto-route-wires-with-two-taps}
{: #auto-route-wires}

Użyj polecenia **Przewód punkt-punkt (Point-to-Point Wire)** na pasku narzędzi, aby połączyć dwa wyprowadzenia lub wyprowadzenie z istniejącym przewodem bez umieszczania każdego narożnika. Dotknij początkowego punktu połączenia,
a następnie punktu docelowego. TinyCAD wybierze trasę i umieści odcinki przewodu.
Jest to przydatne również przy użyciu myszy, ale szczególnie pomocne na ekranie dotykowym, ponieważ
zmniejsza liczbę precyzyjnych wskazań.

Jeśli punkty końcowe są małe lub znajdują się blisko siebie, użyj przy każdym z nich
przycisku **Kliknij (Click)** lupy zamiast dotykać bezpośrednio wyprowadzeń. Zobacz [automatyczne prowadzenie przewodów](../Wires/#auto-routing)
aby poznać pełną procedurę i przykład.

## Precyzyjne umieszczanie za pomocą lupy
{: #precise-placement-with-the-loupe}
{: #precise-placement-with-the-loupe}

Lupa powiększa obszar wokół celownika, dzięki czemu palec nie
zasłania punktu połączenia, do którego chcesz dotrzeć.

1. W razie potrzeby dotknij rysunku, aby wyświetlić przycisk **Pokaż lupę (Show Loupe)**, a następnie dotknij tego przycisku
   u dołu rysunku.
2. Przesuń jednym palcem po płótnie, aby nakierować celownik. Porusza się on wolniej
   niż palec, co umożliwia dokładniejsze sterowanie; oderwanie palca pozostawia celownik w miejscu.
3. Użyj opisanych przycisków pod soczewką:

   | Przycisk | Działanie |
   |---|---|
   | **Kliknij (Click)** | Kliknij w miejscu celownika, aby zaznaczyć obiekt lub umieścić punkt za pomocą aktywnego narzędzia. |
   | **Przeciągnij (Drag)** | Rozpocznij przeciąganie w miejscu celownika. Przesuń palec po płótnie, aby przesunąć wskaźnik. |
   | **Upuść (Drop)** | Zakończ przeciąganie. Podczas aktywnego przeciągania ten przycisk zastępuje **Przeciągnij (Drag)**. |
   | **Menu** | Otwórz menu kontekstowe w miejscu celownika. |
   | **Zamknij (Close)** | Zamknij lupę i wróć do bezpośredniej obsługi dotykowej. |

4. Dotknij przycisku **Ukryj lupę (Hide Loupe)**, aby wrócić do bezpośredniej obsługi dotykowej.

![Lupa dotykowa pokazująca powiększony obszar połączenia, celownik oraz przyciski Kliknij, Przeciągnij i Menu.](../Images/touch-loupe.png)

Na przykład, aby narysować przewód, wybierz **Przewód (Wire)**, nakieruj celownik na początkowe wyprowadzenie i dotknij
przycisku **Kliknij (Click)**. Przesuń palec, aby nakierować celownik na następny punkt, i ponownie dotknij przycisku **Kliknij (Click)**.
Użyj przycisku **Menu**, aby wyświetlić polecenia kontekstowe narzędzia, gdy chcesz zakończyć lub anulować działanie.

Gest przesuwania dwoma palcami i powiększania przez szczypanie działają również przy otwartej lupie. Zakończ aktywne
przeciąganie przyciskiem **Upuść (Drop)**, zanim zmienisz widok.
