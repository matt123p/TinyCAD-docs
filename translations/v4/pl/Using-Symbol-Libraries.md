---
layout: default
---
# Wybór biblioteki symboli
{: #choose-a-symbol-library}

## Czym jest biblioteka symboli?
{: #what-is-a-symbol-library}

W projektowaniu układów **biblioteka symboli** to zbiór symboli schematowych przechowywanych w jednym pliku. Każdy symbol przedstawia element elektroniczny, taki jak rezystor, kondensator, układ scalony, złącze, tranzystor lub dowolny inny podzespół, za pomocą znormalizowanej grafiki z określonymi punktami połączeń elektrycznych.

Biblioteki symboli TinyCAD używają formatu pliku `.tclib`. Pojedynczy plik biblioteki może zawierać dziesiątki lub setki powiązanych symboli, zwykle pogrupowanych według kategorii lub przeznaczenia. Możesz na przykład mieć jedną bibliotekę elementów pasywnych, inną układów logicznych, a jeszcze inną złączy.

## Do czego służą biblioteki symboli?
{: #what-are-symbol-libraries-used-for}

Biblioteki symboli pełnią kilka kluczowych funkcji podczas tworzenia schematów:

- **Wykorzystywanie w wielu projektach.** Po zdefiniowaniu symbolu w bibliotece można umieszczać go na dowolnym schemacie bez konieczności ponownego tworzenia. Oszczędza to czas i zapewnia spójność między projektami.
- **Znormalizowane przedstawienie.** Biblioteki zapewniają wspólny styl graficzny i konfigurację wyprowadzeń każdego elementu. Każdy egzemplarz timera 555 lub wzmacniacza operacyjnego wygląda tak samo i ma takie same definicje wyprowadzeń, co ogranicza ryzyko błędnej interpretacji.
- **Poprawność elektryczna.** Każdy symbol zawiera informacje o wyprowadzeniach — ich nazwy, numery i typy elektryczne (wejście, wyjście, zasilanie, pasywne itp.). Dane te są wykorzystywane w dalszych procesach, takich jak generowanie listy połączeń, sprawdzanie reguł projektowych i eksport do narzędzi do projektowania obwodów PCB.
- **Organizacja.** Grupowanie symboli w bibliotekach według funkcji, producenta lub projektu ułatwia znalezienie odpowiedniego elementu. TinyCAD pozwala wczytać tylko biblioteki potrzebne w danym projekcie.
- **Udostępnianie i współpraca.** Pliki bibliotek można udostępniać członkom zespołu lub pobierać ze społeczności, dzięki czemu wszyscy korzystają z tych samych, zweryfikowanych definicji symboli.

## Biblioteki wbudowane i niestandardowe
{: #built-in-and-custom-libraries}

TinyCAD zawiera [dołączone biblioteki](../Bundled-Libraries/) z układami wyposażenia i modelowanymi obwodami elektronicznymi. Wybierz **Standard** w selektorze po lewej stronie, a następnie wybierz kolekcję z listy **Wybierz bibliotekę standardową (Choose a standard library)**. Nie trzeba osobno importować bibliotek. W przypadku elementów, których nie ma w zestawie, możesz:

- Utworzyć własne [niestandardowe biblioteki symboli](../Custom-symbol-libraries/)
- [Zaimportować symbole z bibliotek KiCad](../Importing-Symbols-from-KiCAD/)
- Pobrać dodatkowe biblioteki ze strony TinyCAD.net

## Wybór źródła
{: #choose-a-source}

| Jeśli masz… | Gdzie szukać |
| --- | --- |
| Popularny element lub rodzinę urządzeń | Wybierz **Standard** i [wskaż dostarczoną kolekcję](../Bundled-Libraries/). |
| Element o konkretnym numerze katalogowym | Wybierz **Online** i wyszukaj go w TinyCAD.net. Przed umieszczeniem sprawdź podgląd i obudowę. |
| Własny plik .tclib | [Dodaj bibliotekę](../Custom-symbol-libraries/), a następnie wybierz **Moje biblioteki (My Libraries)**. |
| Bibliotekę KiCad | [Zaimportuj jej symbole](../Importing-Symbols-from-KiCAD/). |

Po wybraniu źródła [wyszukaj i przejrzyj komponent, a następnie umieść go na schemacie](../Symbols/). Umieszczenie go nie zmienia definicji w bibliotece.

## Zmiana rozmiaru panelu bibliotek
{: #resizing-the-library-panel}

Przeciągnij prawą krawędź panelu bibliotek, aby go poszerzyć lub zwęzić. Szerszy
panel ułatwia przeglądanie długich nazw symboli i opisów. Jeśli pamięć lokalna jest
dostępna, TinyCAD zapamiętuje szerokość panelu na tym urządzeniu.

## Sortowanie symboli
{: #sorting-symbols}

W sekcji **Moje biblioteki (My Libraries)** użyj przycisku sortowania obok elementów sterujących bibliotekami, aby przełączać się między trybami
**kolejność bibliotek (library order)**, **od A do Z (A to Z)** i **od Z do A (Z to A)**. Podpowiedź przycisku wskazuje bieżący tryb.
Sortowanie dotyczy symboli w bibliotekach i wyników wyszukiwania, w tym
wyników online; nie zmienia kolejności plików ani folderów bibliotek. Jeśli pamięć lokalna jest dostępna, TinyCAD zapamiętuje tryb sortowania na tym urządzeniu.

Wybieraki w przeglądarce i aplikacji Desktop udostępniają karty **Standard**, **Online** i **Moje biblioteki (My Libraries)**. Wybrane źródło i bibliotekę standardową zapamiętuje się na tym urządzeniu.

Aby zarządzać większymi zbiorami w aplikacji Desktop, [grupuj biblioteki w folderach](../Library-Folders/). Aby zmienić definicję i wykorzystać ją ponownie, [edytuj symbol](../Editing-a-Symbol/).
