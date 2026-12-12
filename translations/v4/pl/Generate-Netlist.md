---
layout: default
---
# Eksportowanie netlisty PCB
{: #export-a-pcb-netlist}

TinyCAD może wygenerować plik netlisty do wykorzystania przy projektowaniu PCB i w innych narzędziach dalszego etapu.

Netlista to tekstowy opis dwóch głównych elementów:

- instancji komponentów znajdujących się w projekcie
- pinów połączonych ze sobą w poszczególnych sieciach

TinyCAD odczytuje połączenia elektryczne ze schematu i zapisuje te informacje w wybranym formacie wyjściowym.

## Do czego służy wygenerowana netlista
{: #what-a-generated-netlist-is-for}

Wygenerowana netlista służy głównie do przeniesienia gotowego schematu do innego narzędzia, zwłaszcza programu do projektowania PCB.

Typowe zastosowania obejmują:

- importowanie układu do narzędzia PCB
- sprawdzanie, czy połączenia na PCB są zgodne ze schematem
- przeglądanie oznaczeń komponentów i nazw sieci w formacie zwykłego tekstu

TinyCAD nie zaprojektuje za Ciebie płytki PCB. Eksportuje dane o połączeniach, z których może skorzystać inne narzędzie.

## Przed wygenerowaniem netlisty
{: #before-generating-the-netlist}

[Sprawdź oznaczenia komponentów, footprinty i przypisania pinów](../PCB-Preparation/) w narzędziu docelowym do projektowania PCB.

Eksport netlisty zależy od tego, czy schemat jest połączony elektrycznie w sposób oczekiwany przez TinyCAD. Dobrą praktyką jest wcześniejsze uruchomienie polecenia [Kontrola reguł projektu (Design Rules Check)](../Design-Rules-Check/).

## Atrybut `Package`
{: #the-package-attribute}

W przypadku eksportu do PCB wiele narzędzi docelowych wymaga, aby każdy komponent miał przypisaną nazwę footprintu lub obudowy.

W TinyCAD jest ona zwykle przechowywana jako atrybut symbolu o nazwie `Package`.

Podczas eksportowania netlisty TinyCAD zapisuje ten atrybut w pliku wyjściowym, aby program PCB mógł przypisać symbolowi schematu właściwy footprint.

Ten sam symbol może mieć różne wartości obudowy w różnych częściach projektu, dlatego sprawdź atrybut umieszczonego komponentu, a nie tylko domyślną wartość z biblioteki.

## Jak wygenerować netlistę
{: #how-to-generate-the-netlist}

1. Otwórz projekt, który chcesz wyeksportować.
2. W wersji Desktop wybierz **Narzędzia → Generuj netlistę (Tools → Generate Netlist)** lub na pasku narzędzi przeglądarki wybierz **Plik → Generuj → Generuj netlistę (File → Generate → Generate Netlist)**.
3. Wybierz format wyjściowy wymagany przez narzędzie docelowe.
4. Użyj polecenia **Zapisz jako (Save As)**, aby wybrać nazwę pliku i miejsce docelowe: Desktop, Workspace lub podłączoną pamięć w chmurze. W trybie lokalnych plików przeglądarki wybierz **Pobierz (Download)**.

## Formaty w oknie dialogowym Generate Netlist
{: #formats-in-the-generate-netlist-dialog}

W oknie dialogowym dostępne są obecnie następujące formaty:

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## Znaczenie formatów
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

Tworzy plik netlisty w stylu PADS.

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

Tworzy plik netlisty w stylu PADS, zawierający również wartość elementu, jeśli jest dostępna.

### Eagle SCR
{: #eagle-scr}

Tworzy plik skryptu Eagle.

### Protel
{: #protel}

Tworzy plik netlisty w stylu Protel.

### gEDA PCB
{: #geda-pcb}

Tworzy plik netlisty gEDA PCB.

## SPICE i VHDL
{: #spice-and-vhdl}

Eksporty SPICE i VHDL są obsługiwane oddzielnie, poza głównym oknem dialogowym `Generate Netlist`.

Jeśli ich potrzebujesz, użyj poleceń:

- [Generuj netlistę Spice (Generate Spice NetList)](../SPICE-output/#inspect-and-export-a-spice-netlist)
- [Utwórz plik VHDL (Create VHDL File)](../VHDL-output/)

Polecenia te najpierw generują dane sieci, ale korzystają z własnych, dedykowanych eksporterów.

## Używana nazwa pliku
{: #what-file-name-is-used}

TinyCAD używa nazwy bieżącego rysunku i zmienia rozszerzenie pliku zgodnie z formatem eksportu.

Przykłady:

- `.net`
- `.scr`
- `.cir`
- `.vhdl`

## Co sprawdzić po eksporcie
{: #what-to-check-after-export}

Ponieważ netlisty są plikami tekstowymi, można je łatwo przejrzeć w edytorze tekstu.

Sprawdź co najmniej następujące kwestie:

- oznaczenia komponentów są obecne i niepowtarzalne
- w pliku występują oczekiwane nazwy sieci
- wartości obudów lub footprintów są obecne tam, gdzie są wymagane
- nie brakuje żadnych widocznych elementów ani połączeń

Jeśli wynik wygląda nieprawidłowo, przyczyny należy zwykle szukać w danych schematu, a nie w samym procesie eksportu.

## Typowe przyczyny nieprawidłowych netlist
{: #common-causes-of-incorrect-netlists}

- zamiast przewodu użyto linii rysunkowej
- przewód kończy się blisko pinu, ale nie został do niego faktycznie przyciągnięty
- komponent nie ma oznaczenia
- brakuje wymaganego atrybutu `Package` lub jego wartość jest niespójna
- etykiety, które miały łączyć połączenia, nie są identyczne

## Powiązane strony
{: #related-pages}

- [Edytor netlisty (Netlist Editor)](../Netlist-Editor/)
- [Kontrola reguł projektu (Design Rules Check)](../Design-Rules-Check/)
- [Wyjście SPICE (SPICE output)](../SPICE-output/)
