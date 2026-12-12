---
layout: default
---
# Przygotowanie schematu do projektowania PCB
{: #prepare-a-drawing-for-pcb-layout}

Zapytaj, jakiego formatu listy sieci i nazw footprintów oczekuje docelowe narzędzie PCB. TinyCAD eksportuje dane komponentów i połączeń. Rozmieszczanie elementów na płytce i prowadzenie ścieżek odbywa się w programie PCB.

## Sprawdzenie schematu
{: #check-the-schematic}

1. Zapisz schemat. W [projekcie hierarchicznym](../Hierarchical-Designs/) otwórz schemat nadrzędny i rozwiąż problemy z brakującymi schematami podrzędnymi.
2. [Przypisz oznaczenia](../Annotate-Symbols/). Sprawdź, czy nie ma znaków zapytania ani powtarzających się identyfikatorów w różnych arkuszach. Podczas wprowadzania zmian w projekcie zachowaj dotychczasowe oznaczenia elementów na płytce.
3. [Wybierz każdy umieszczony komponent](../Component-properties/) i sprawdź jego pole **Package** w odniesieniu do biblioteki footprintów używanej w programie docelowym. Porównaj fizyczne numery wyprowadzeń z padami footprintu, uwzględniając ukryte wyprowadzenia zasilania i jednostki wieloczęściowe.
4. [Sprawdź sieci](../Netlist-Editor/). Prześledź zasilania, złącza i sygnały przechodzące między arkuszami. W Desktop [uruchom kontrolę reguł projektowych (Design Rules Check)](../Design-Rules-Check/) i przeanalizuj każdy wynik.
5. [Wygeneruj listę sieci PCB](../Generate-Netlist/). Wybierz obsługiwany format akceptowany przez docelowe narzędzie.

## Weryfikacja eksportu
{: #verify-the-transfer}

Otwórz wyeksportowany plik w edytorze tekstu. Wybierz znany sygnał i porównaj pary komponentów oraz wyprowadzeń z tymi w TinyCAD. W przykładzie z dzielnikiem **OUT** powinno łączyć **R1.2** i **R2.1**.

<details markdown="1">
<summary>Porównanie umieszczonego rezystora z eksportem PADS-PCB</summary>

Wybierz R1. W tym przykładzie pole **Package** zawiera `R_0805_2012Metric`. Użyj nazwy footprintu wymaganej przez własną bibliotekę PCB.

![R1 zaznaczony na schemacie, a pole Package ustawione na R_0805_2012Metric](/v4/Images/tasks/package.png)

Znajdź R1 w sekcji `*PART*` wyeksportowanego pliku. Nazwa obok niego powinna dokładnie odpowiadać wartości w polu Package.

![Eksport PADS-PCB przypisuje R1 do R_0805_2012Metric](/v4/Images/tasks/pads.png)

</details>

Po zaimportowaniu sprawdź, czy brakuje footprintów lub czy występują niedopasowane pady. Porównaj elementy fizyczne z [zestawieniem materiałowym](../Bill-Of-Materials/). Jeśli brakuje połączenia, [popraw je na schemacie](../Connection-problems/) i wygeneruj plik ponownie, aby przyszłe eksporty zawierały tę poprawkę.
