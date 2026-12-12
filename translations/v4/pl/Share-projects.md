---
layout: default
---
# Przenoszenie i udostępnianie projektów
{: #move-and-share-projects}

Rysunek nadrzędny może zależeć od rysunków podrzędnych w innych folderach. Zachowaj ścieżki względne, aby ten sam projekt można było otworzyć na innym komputerze.

## Dodawanie istniejącego rysunku do projektu
{: #bring-an-existing-drawing-into-a-project}

1. [Otwórz folder projektu](../Projects/#open-switch-or-close-a-project). W sekcji **Pliki (Files)** utwórz potrzebne podfoldery.
2. Przeciągnij lokalne pliki z menedżera plików do folderu docelowego w sekcji **Pliki (Files)**. Aby skopiować zawartość folderu, utwórz ten folder w TinyCAD i przeciągnij do niego pliki. Zachowaj oryginały do czasu sprawdzenia kopii.
3. Otwórz kopię z sekcji **Pliki (Files)**. Plik otwarty spoza projektu może pojawić się w osobnym oknie lub na osobnej karcie.
4. Skopiuj do projektu udostępnione pliki **.tclib**. Kliknij każdy z nich prawym przyciskiem myszy w sekcji **Pliki (Files)** i wybierz **Add to Custom Libraries (Dodaj do bibliotek niestandardowych)**. [Biblioteki projektu](../Projects/#project-libraries) wyjaśniają, jak TinyCAD zapisuje te ścieżki.

## Przygotowanie do przekazania projektu
{: #prepare-the-handover}

- Użyj polecenia **Save All (Zapisz wszystko)**. Dołącz rysunek nadrzędny, wszystkie powiązane rysunki podrzędne, plik projektu **.tcproject**, jeśli istnieje, oraz wszelkie biblioteki i pliki pomocnicze potrzebne odbiorcy. Podczas kopiowania sprawdź, czy uwzględniono pliki ukryte.
- W krótkim pliku README wskaż rysunek nadrzędny. Wymień wszystkie zewnętrzne zależności i zaznacz, które wyniki lub eksporty są aktualne.
- Sprawdź, czy folder nie zawiera prywatnych notatek ani niepowiązanych materiałów. Aby przygotować migawkę, skopiuj pliki projektu wraz z podfolderami do osobnego folderu i zarchiwizuj go. Pomiń historię Git, chyba że zamierzasz ją udostępnić. W przypadku prac ciągłych zobacz [kontrolę wersji](../Project-Source-Control/).
- W przypadku przechowywania w chmurze przestrzegaj [limitów dostępu dostawcy](../Cloud-storage/#which-files-can-tinycad-access). Jeśli pobierasz pliki pojedynczo, odtwórz strukturę folderów przed ponownym otwarciem projektu.

## Sprawdzanie kopii
{: #test-the-copy}

Otwórz skopiowany folder jako projekt, a następnie otwórz rysunek nadrzędny. Rozwiń sekcję **Hierarchia (Hierarchy)** i otwórz każdy rysunek podrzędny. Jeśli przy symbolu widnieje **?**, [napraw łącze](../Hierarchical-Designs/#update-symbols-and-repair-links). Sprawdź, czy pojawiły się biblioteki niestandardowe, i porównaj [zestawienie komponentów rysunku nadrzędnego](../Bill-Of-Materials/#project-mode) z oryginałem, zanim udostępnisz kopię.

![Skopiowany projekt stereo z Audio.tclib, nadrzędnym rysunkiem stereo, plikiem Mono amplifier.dsn i plikiem Power supply.dsn w sekcji Pliki](/v4/Images/tasks/stereo-files.png)

W tej kopii rysunek nadrzędny i oba pliki podrzędne znajdują się obok wspólnej biblioteki. Sekcja **Hierarchia (Hierarchy)** pokazuje dwa użycia tego samego pliku wzmacniacza mono: U1 i U2. U3 łączy się z zasilaczem.

![Ponownie otwarty wzmacniacz stereo zawiera dwie instancje wzmacniacza mono i jeden podrzędny rysunek zasilacza](/v4/Images/tasks/stereo-tree.png)
