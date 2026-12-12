---
layout: default
---
# Naprawianie brakujących lub nieoczekiwanych połączeń
{: #fix-missing-or-unexpected-connections}

Wybierz dwa wyprowadzenia, które powinny być połączone. [Otwórz widok listy połączeń (Netlist view)](../Netlist-Editor/), wyszukaj oznaczenie pierwszego komponentu i znajdź jego wyprowadzenie w **Symbolach**. Najedź kursorem na ten wiersz. Czy podświetlenie sięga do drugiego wyprowadzenia?

## Brakuje wyprowadzenia lub przewodu
{: #a-pin-or-wire-is-missing}

| Co widzisz | Co wypróbować |
| --- | --- |
| Linia dochodzi do wyprowadzenia, ale wyprowadzenia nie ma w sieci | Powiększ widok. Narysuj ponownie ostatni segment za pomocą polecenia [Przewód (Wire)](../Wires/) i zaczekaj, aż przy wyprowadzeniu pojawi się wskaźnik przyciągania. Linie graficzne nie przewodzą sygnału. |
| Odgałęzienie kończy się blisko przewodu | Sprawdź węzeł połączeniowy i [odstęp siatki](../Snap-to-Grid/). Połącz ponownie odgałęzienie w zamierzonym punkcie. |
| Dwa sygnały o nadanych nazwach pozostają rozdzielone | Sprawdź pisownię i podłączenie obu [etykiet](../Labels/). Zwykły tekst nie ma wpływu na połączenia elektryczne. |
| Magistrala wygląda na ciągłą, ale brakuje sygnału | Sprawdź poszczególne przewody z etykietami przy obu [wejściach magistrali](../Buses/). Nazwa magistrali opisuje grupę sygnałów. |
| Brakuje zasilania | Sprawdź [nazwę zasilania i ukryte wyprowadzenia](../Power-symbols/). W przypadku SPICE sprawdź też [węzeł 0](../Simulation/#ground-connections-and-models). |
| Blok wyświetla znak zapytania lub brakujący port | [Napraw powiązanie z arkuszem podrzędnym](../Hierarchical-Designs/#update-symbols-and-repair-links), dopasuj nazwy wyprowadzeń do etykiet arkusza podrzędnego i ponownie wczytaj symbol. |

## Niezwiązane ze sobą wyprowadzenia należą do tej samej sieci
{: #unrelated-pins-share-a-net}

1. Najedź kursorem na sieć i poszukaj przewodu kończącego się na innym przewodzie lub wyprowadzeniu. Przesuń lub poprowadź ponownie niezamierzone połączenie.
2. Sprawdź [wszystkie arkusze](../Multiple-Sheet-Drawings/) pod kątem powtarzających się etykiet i nazw zasilania. Zmień nazwę tylko tego sygnału, który powinien być rozdzielony.
3. Jeśli kontroler w Desktop zgłasza konflikt wyjść, porównaj funkcje wyprowadzeń z kartą katalogową przed zmianą [typów wyprowadzeń](../Symbol-pins/). Oznacz wyprowadzenie jako [nieużywane](../No-Connects/) tylko wtedy, gdy projekt dopuszcza pozostawienie go niepodłączonego.

## Sprawdź naprawę
{: #verify-the-repair}

W tym przykładzie prześledź podświetlony przewód od R1.1. Kończy się tuż nad diodą LED. Sieć 3 zawiera tylko R1.1, a D1.1 pojawia się w osobnym wierszu.

![Podświetlona sieć 3 kończy się przed D1.1 i zawiera tylko R1.1](/v4/Images/tasks/missed.png)

Narysuj ponownie ostatni segment tak, aby przyciągnął się do D1.1. Ponownie najedź kursorem na sieć 3. Podświetlenie sięga teraz do diody LED, a **Symbole** zawierają oba wyprowadzenia.

![Ta sama sieć sięga teraz do diody LED i zawiera R1.1 oraz D1.1](/v4/Images/tasks/connected.png)

Sprawdź, czy nie pozostały żadne niezwiązane wyprowadzenia. W Desktop [ponownie uruchom kontrolę reguł projektowych](../Design-Rules-Check/). Wygeneruj ponownie wyeksportowaną listę połączeń lub uruchom ponownie symulację, aby sprawdzić, jak zmieniły się jej wyniki.
