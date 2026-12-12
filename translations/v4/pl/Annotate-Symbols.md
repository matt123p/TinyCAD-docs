---
layout: default
---
# Numerowanie komponentów
{: #number-components}
{: #number-components-automatically-with-annotate-symbols}

Dwa rezystory mogą mieć tę samą wartość, na przykład **1 kΩ**. Ich oznaczenia, takie jak **R1** i **R2**, pozwalają je odróżnić na rysunku, liście elementów i liście sieci. **R?** oznacza, że rezystor nadal wymaga numeru.

Użyj polecenia **Numeruj symbole**, aby [uzupełnić brakujące numery](#fill-in-missing-numbers) na całym rysunku, albo użyj [narzędzia do nadawania oznaczeń](#use-the-reference-painter), aby samodzielnie wybrać kolejność.

TinyCAD numeruje komponenty od góry do dołu na każdym arkuszu. Gdy środki symboli znajdują się na tej samej wysokości, numerowanie przebiega od lewej do prawej. Każdy przedrostek ma własną sekwencję, więc R1 i R2 mogą znajdować się po obu stronach C1.

## Uzupełnianie brakujących numerów
{: #fill-in-missing-numbers}

1. Zapisz kopię, jeśli rysunek zawiera już listę elementów lub układ PCB.
2. W TinyCAD Desktop wybierz **Tools → Annotate Symbols (Narzędzia → Numeruj symbole)**. W przeglądarce wybierz **File → Annotate Symbols (Plik → Numeruj symbole)**.
3. Wybierz **Dodaj oznaczenia** i **Nienumerowane oznaczenia**. Pozostaw wartość **Wartość początkowa** równą **0**, aby kontynuować numerowanie od najwyższego istniejącego numeru dla każdego przedrostka.
4. Wybierz **Wszystkie arkusze**, aby uwzględnić numery z całego rysunku. Opcja **Ten arkusz** sprawdza tylko aktywny arkusz, więc może ponownie użyć numerów z innych arkuszy.
5. Wybierz **OK**. Sprawdź, czy znaki zapytania zniknęły, a istniejące oznaczenia pozostały bez zmian.

![Okno Annotate Symbols z wybranymi opcjami Add References, wartością startową 0, Unnumbered references i All Sheets](/v4/Images/tasks/number-dialog.png)

<details markdown="1">
<summary>Zobacz, jak TinyCAD numeruje trzy rezystory</summary>

Pierwszy rezystor ma już oznaczenie. Przy pozostałych dwóch nadal widnieje **R?**.

![Trzy rezystory oznaczone R1, R? i R?](/v4/Images/tasks/number-before.png)

Opcja **Nienumerowane oznaczenia** zachowuje **R1** i przypisuje **R2** oraz **R3** do pozostałych dwóch rezystorów.

![Te same trzy rezystory oznaczone R1, R2 i R3](/v4/Images/tasks/number-after.png)

</details>

## Korzystanie z narzędzia do nadawania oznaczeń
{: #use-the-reference-painter}

Użyj tego narzędzia, gdy numeracja ma przebiegać zgodnie z trasą przez obwód. Możesz na przykład ponumerować elementy od wejścia do wyjścia, nawet jeśli zostały umieszczone w innej kolejności.

1. Otwórz **Numeruj symbole** z menu **Tools (Narzędzia)** w wersji Desktop albo z menu **File (Plik)** w przeglądarce.
2. Ustaw **Wartość początkowa** na najniższy numer, którego chcesz użyć. Pozostaw wartość **0**, aby numerowanie rozpoczęło się od 1.
3. Wybierz **Nadawaj oznaczenia kliknięciem**. Kursor zmieni się w celownik.
4. **Kliknij lewym przyciskiem myszy** każdy symbol w wybranej kolejności. TinyCAD natychmiast przypisze numer, nawet jeśli symbol ma już oznaczenie. **Kliknij symbol prawym przyciskiem myszy**, aby usunąć jego numer, na przykład zmienić **R10** na **R?**.
5. Naciśnij <kbd>Esc</kbd> albo wybierz na pasku narzędzi **Zakończ nadawanie oznaczeń**. Użyj poleceń **Undo (Cofnij)** lub **Redo (Ponów)**, aby cofnąć lub powtórzyć pojedynczą zmianę.

Narzędzie sprawdza tylko **bieżący arkusz**. Dla każdego przedrostka sprawdza pozostałe symbole i kontynuuje numerację od najwyższego numeru, traktując wartość początkową jako minimum. Jeśli potrzebujesz unikatowych oznaczeń w wielu arkuszach, przed eksportem sprawdź, czy nie ma duplikatów.

W tym przykładzie wartość początkowa wynosi **10**. Kliknij najpierw prawy rezystor, aby przypisać mu **R10**, a następnie środkowy, aby przypisać mu **R11**. Lewy rezystor zachowuje oznaczenie **R1**.

![Aktywne narzędzie do nadawania oznaczeń; po lewej R1, pośrodku R11, po prawej R10](/v4/Images/tasks/reference-painter.png)

W przypadku [elementów wieloczęściowych](../Multi-part-symbols/) wymienne bramki tego samego elementu mogą współdzielić numer obudowy. Narzędzie przypisuje następną dostępną jednostkę w ostatniej obudowie, zanim rozpocznie numerowanie kolejnej. Elementy o różnych obrysach zachowują wybraną jednostkę.

## Zmienianie istniejących numerów
{: #change-existing-numbers}

Aby zmienić kilka oznaczeń naraz, otwórz **Numeruj symbole**, wybierz działanie i zakres, a następnie wybierz **OK**.

| Cel | Wybór |
| --- | --- |
| Ponumerowanie ponownie wszystkich komponentów w zakresie | Wybierz **Dodaj oznaczenia** i **Wszystkie oznaczenia**. Istniejące numery mogą się zmienić. |
| Ponumerowanie ponownie jednej rodziny | Wybierz **Dodaj oznaczenia** i **Oznaczenia pasujące do**. Wprowadź przedrostek, na przykład **R?**. Sprawdź, czy istnieją inne przedrostki zaczynające się od R. |
| Rozpoczęcie od wybranego numeru | Wprowadź wartość **Wartość początkowa**, na przykład **101**. Sprawdź, czy nie koliduje ona z numerami, które chcesz zachować. |
| Usunięcie numeracji | Wybierz **Usuń oznaczenia** i sprawdź zakres przed potwierdzeniem. Oznaczenie takie jak **R12** ponownie przyjmie postać **R?**. |

Aby przypisać konkretny numer, [edytuj pole Ref komponentu](../Component-properties/).

Po ponownym ponumerowaniu [sprawdź sieci](../Netlist-Editor/) i ponownie wygeneruj odpowiednie [listy elementów oraz pliki projektu](../Advanced/). Przed przekazaniem projektu porównaj oznaczenia z tymi na istniejącej płytce.
