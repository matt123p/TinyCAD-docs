---
layout: default
---
# Tworzenie symboli i zarządzanie nimi
{: #creating-and-managing-symbols}

Aby zmienić wartość tylko jednego rezystora, [edytuj umieszczony komponent](../Component-properties/). Aby w kolejnych rysunkach ponownie używać innej grafiki, wyprowadzeń lub atrybutów domyślnych, edytuj bibliotekę.

## Skąd wziąć symbol?
{: #where-can-i-get-a-symbol}

- [Wybierz bibliotekę](../Using-Symbol-Libraries/) lub [przeglądaj dostarczone kolekcje](../Bundled-Libraries/). Jeśli znajdziesz potrzebny element, [umieść go na rysunku](../Symbols/).
- Masz już plik? [Otwórz bibliotekę TinyCAD](../Custom-symbol-libraries/) lub [zaimportuj symbol KiCad](../Importing-Symbols-from-KiCAD/). Jako miejsce docelowe importu wybierz bibliotekę, aby móc ponownie użyć symbolu.
- Korzystasz z karty katalogowej? [Utwórz symbol](../Editing-a-Symbol/), [zdefiniuj jego wyprowadzenia](../Symbol-pins/) i, jeśli kilka bramek należy do jednej obudowy, [zdefiniuj części](../Multi-part-symbols/).

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Generowanie symbolu komponentu**

Załącz kartę katalogową i podaj dokładne oznaczenie obudowy. Poproś asystenta o narysowanie symbolu i opisanie jego wyprowadzeń, a następnie sprawdź ich układ przed podłączeniem.

[Połącz z asystentem AI ](../AI-Setup/)
[Utwórz symbol na podstawie karty katalogowej](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Zadbaj o dostępność biblioteki
{: #keep-your-library-available}

[Utwórz bibliotekę niestandardową](../Custom-symbol-libraries/) i zapisz swoją pracę. Umieść kopię testową na rysunku i porównaj numery wyprowadzeń ze schematem obudowy producenta. W przypadku symulacji [sprawdź mapowanie modeli](../Bundled-SPICE-Models/).

W Desktop [uporządkuj listę bibliotek w foldery](../Library-Folders/). Aby dołączyć właściwą bibliotekę do projektu, [dodaj jej plik do projektu](../Projects/#project-libraries) i [udostępnij folder](../Share-projects/).
