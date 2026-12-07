---
layout: default
---
# Generowanie netlisty
{: #generate-netlist}

TinyCAD może wygenerować plik netlisty do wykorzystania przy projektowaniu PCB i w innych narzędziach używanych na dalszych etapach.

Netlista to tekstowy opis dwóch głównych elementów:

- które instancje komponentów znajdują się w projekcie
- które wyprowadzenia są połączone ze sobą w poszczególnych sieciach

TinyCAD odczytuje połączenia na schemacie i zapisuje te informacje w wybranym formacie wyjściowym.

## Do czego służy wygenerowana netlista
{: #what-a-generated-netlist-is-for}

Wygenerowana netlista służy głównie do przeniesienia ukończonego schematu do innego narzędzia, zwłaszcza do programu do projektowania PCB.

Typowe zastosowania obejmują:

- importowanie układu do narzędzia do projektowania PCB
- sprawdzanie, czy połączenia na PCB odpowiadają schematowi
- przeglądanie oznaczeń komponentów i nazw sieci w formacie zwykłego tekstu

TinyCAD nie rozmieszcza za Ciebie elementów na PCB. Eksportuje dane o połączeniach, z których może skorzystać inne narzędzie.

## Przed wygenerowaniem netlisty
{: #before-generating-the-netlist}

Eksport netlisty zależy od tego, czy schemat jest połączony elektrycznie w sposób oczekiwany przez TinyCAD. Dobrą praktyką jest najpierw uruchomić [sprawdzanie reguł projektowych (Design Rules Check)](../Design-Rules-Check/).

## Atrybut `Package`
{: #the-package-attribute}

W przypadku eksportu do PCB wiele narzędzi docelowych wymaga, aby każdy komponent miał przypisaną nazwę footprintu lub obudowy.

W TinyCAD jest ona zazwyczaj zapisywana jako atrybut symbolu o nazwie `Package`.

Podczas eksportowania netlisty TinyCAD zapisuje ten atrybut w pliku wyjściowym, aby program do projektowania PCB mógł przypisać symbolowi schematowemu właściwy footprint.

Ten sam symbol może mieć różne wartości obudowy w różnych częściach projektu, dlatego sprawdź atrybut wstawionego komponentu, a nie tylko jego wartość domyślną w bibliotece.

## Jak wygenerować netlistę
{: #how-to-generate-the-netlist}

1. Otwórz projekt, który chcesz wyeksportować.
2. Wybierz **Narzędzia → Generuj netlistę (Tools → Generate Netlist)** w wersji Desktop albo **Plik → Generuj → Generuj netlistę (File → Generate → Generate Netlist)** na pasku narzędzi przeglądarki.
3. Wybierz format wyjściowy wymagany przez narzędzie docelowe.
4. Wybierz **Zapisz jako (Save As)**, aby ustawić nazwę i lokalizację pliku w wersji Desktop, Workspace lub podłączonym magazynie w chmurze. W przeglądarce w trybie plików lokalnych wybierz **Pobierz (Download)**.


## Formaty w oknie dialogowym Generuj netlistę
{: #formats-in-the-generate-netlist-dialog}

W oknie dialogowym są obecnie dostępne następujące formaty:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Znaczenie formatów
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Tworzy plik netlisty w formacie PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Tworzy plik netlisty w formacie PADS i dodatkowo, jeśli jest dostępna, zawiera wartość elementu.

### Eagle SCR
{: #eagle-scr}

Tworzy plik skryptu Eagle.

### Protel
{: #protel}

Tworzy plik netlisty w formacie Protel.

### gEDA PCB
{: #geda-pcb}

Tworzy plik netlisty gEDA PCB.

## SPICE i VHDL
{: #spice-and-vhdl}

Eksporty SPICE i VHDL są obsługiwane oddzielnie od głównego okna dialogowego `Generate Netlist`.

Aby z nich skorzystać, użyj poleceń:

- `Generate Spice NetList`
- `Create VHDL File`

Te polecenia również najpierw generują dane sieci, ale korzystają z własnych, dedykowanych eksporterów.

## Używana nazwa pliku
{: #what-file-name-is-used}

TinyCAD używa bieżącej nazwy rysunku i zmienia rozszerzenie pliku, aby dopasować je do formatu eksportu.

Przykłady:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## Co sprawdzić po eksporcie
{: #what-to-check-after-export}

Ponieważ netlisty są plikami tekstowymi, można je łatwo sprawdzić w edytorze tekstu.

Sprawdź co najmniej następujące kwestie:

- oznaczenia komponentów są obecne i niepowtarzalne
- w pliku występują oczekiwane nazwy sieci
- wymagane wartości obudów lub footprintów są obecne
- nie brakuje żadnych oczywistych elementów ani połączeń

Jeśli wynik wygląda nieprawidłowo, przyczyny należy zazwyczaj szukać w danych schematu, a nie w samym procesie eksportu.

## Częste przyczyny nieprawidłowych netlist
{: #common-causes-of-incorrect-netlists}

- zamiast przewodu użyto linii rysunkowej
- przewód kończy się blisko wyprowadzenia, ale nie jest do niego rzeczywiście przyciągnięty
- komponent nie ma oznaczenia
- brakuje wymaganego atrybutu `Package` lub jego wartość jest niespójna
- etykiety, które miały łączyć sieci, nie są identyczne

## Powiązane strony
{: #related-pages}

- [Edytor netlist](../Netlist-Editor/)
- [Sprawdzanie reguł projektowych](../Design-Rules-Check/)
- [Wyjście SPICE](../SPICE-output/)

- Wróć do [Zaawansowane](../Advanced/)
- Wróć do [spisu treści v4](../CONTENTS/)
