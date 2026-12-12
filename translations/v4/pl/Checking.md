---
layout: default
---
# Sprawdzanie obwodu
{: #checking-your-circuit}

Zacznij od połączenia, którego przebieg możesz przewidzieć na podstawie obwodu. Na przykład w [przykładzie dzielnika](../Bundled-Examples/) punkt środkowy **OUT** powinien łączyć pin 2 elementu R1 z pinem 1 elementu R2.

1. [Ponumeruj elementy](../Annotate-Symbols/), aby móc rozróżniać podobne części w raportach.
2. [Sprawdź sieć](../Netlist-Editor/). Wyszukaj **OUT**, najedź kursorem na wiersz i porównaj podświetlone przewody oraz listę pinów z rysunkiem. Powtórz to dla zasilania i sygnałów przechodzących między arkuszami.
3. W TinyCAD Desktop [uruchom kontrolę reguł projektowych (Design Rules Check)](../Design-Rules-Check/). Wybierz wynik, aby znaleźć pin lub powiązany rysunek, którego dotyczy.
4. [Popraw brakujące lub nieoczekiwane połączenia](../Connection-problems/) i ponów kontrole.

Kontrola może wykryć niezgodne typy pinów. Nie może jednak stwierdzić, czy zamierzasz połączyć dwa sygnały o tej samej etykiecie. Sprawdź, czy obwód jest zgodny z założeniami, zanim [wygenerujesz dane wyjściowe](../Advanced/) lub [uruchomisz symulację](../Prepare-simulation/).
