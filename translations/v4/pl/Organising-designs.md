---
layout: default
---
# Organizowanie większych projektów
{: #organising-larger-designs}

Jeśli schemat robi się zbyt zatłoczony, zdecyduj, czy potrzebujesz więcej miejsca do rysowania, miejsca na powiązane pliki, czy układu, którego możesz używać wielokrotnie.

| Czego potrzebujesz | Jak to zorganizować |
| --- | --- |
| Jeden diagram, który możesz wysłać jako jeden plik | [Zapisz samodzielny rysunek](../Save-and-share/). |
| Więcej miejsca na ten sam układ | [Dodaj arkusze](../Multiple-Sheet-Drawings/). Identyczne etykiety sieci łączą się między arkuszami. |
| Rysunki, karty katalogowe i biblioteki w jednym miejscu | [Otwórz folder projektu](../Projects/). Karty plików służą do przełączania między dokumentami, a karty arkuszy — między arkuszami rysunku. |
| Blok układu używany w kilku miejscach | [Umieść rysunek podrzędny w nadrzędnym](../Hierarchical-Designs/). Każde umieszczenie ma własne połączenia za pośrednictwem nazwanych portów. |
| Przenośny projekt dla innego użytkownika | [Zbierz pliki projektu i sprawdź je](../Share-projects/). |
| Historia zmian | [Użyj Git w TinyCAD Desktop](../Project-Source-Control/). |

Projekt może zawierać niezależne rysunki. Umieszczenie dwóch plików w tym samym folderze nie łączy ich elektrycznie.

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Wygeneruj wielokrotnie używany podblok**

Poproś asystenta o narysowanie układu na schemacie podrzędnym i opisanie jego połączeń. Dopasuj te etykiety do pinów dodanych do symbolu hierarchicznego.

[Połącz z asystentem AI ](../AI-Setup/)
[Utwórz podblok i używaj go ponownie](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Wypróbuj na przykładzie wzmacniacza stereo
{: #try-it-with-the-stereo-amplifier}

[Otwórz projekt wzmacniacza stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) i rozwiń **Hierarchia**. Otwórz U1, a następnie U2. Oba używają tego samego rysunku wzmacniacza mono. Przed wprowadzeniem zmian we współdzielonym schemacie podrzędnym porównaj ich połączenia na schemacie nadrzędnym.

W przypadku projektów korzystaj z TinyCAD Desktop, Workspace lub połączonego dostawcy usług w chmurze. W TinyCAD Web, korzystającym wyłącznie z plików lokalnych, nadal możesz używać wielu arkuszy.
