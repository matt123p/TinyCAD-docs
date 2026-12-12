---
layout: default
---
# Formaty plików
{: #file-formats}

| Plik | Zawartość | Co z nim zrobić |
| --- | --- | --- |
| **.dsn** | Zwykły schemat TinyCAD wraz z arkuszami | [Otwórz i zapisz rysunek](../Save-and-share/). Przy udostępnianiu dołącz powiązane arkusze podrzędne. |
| **.dzn** | Skompresowany rysunek v4 z zawartością symulacji i zachowanymi wynikami | [Otwórz w v4](../Simulation/#dzn-simulation-drawings). Zachowaj rozszerzenie nawet przy zapisywaniu bez wyników. |
| **.tcproject** | Konfiguracja projektu, w tym ścieżki do bibliotek projektu | Przechowuj go w [folderze projektu](../Share-projects/) wraz z pozostałymi plikami. |
| **.tclib** | Definicje symboli wielokrotnego użytku | [Dodaj bibliotekę lub ją edytuj](../Custom-symbol-libraries/). |
| **.kicad_sym** | Biblioteka symboli KiCad | [Importuj symbole](../Importing-Symbols-from-KiCAD/) do projektu lub biblioteki. |
| **.csv** | Dane tabelaryczne, takie jak lista części | [Zapisz zestawienie materiałowe (BOM)](../Bill-Of-Materials/) lub otwórz plik w arkuszu kalkulacyjnym. |
| **.net**, **.scr** | Dane wymiany z PCB lub skrypt Eagle | [Wybierz format docelowy](../Generate-Netlist/) przed eksportem. |
| **.cir** | Tekst SPICE dla symulatora obwodów | [Przejrzyj lub wyeksportuj SPICE](../SPICE-output/). Użyj towarzyszącego rysunku, aby edytować schemat. |
| **.vhdl** | Opis sprzętu cyfrowego | [Generuj VHDL](../VHDL-output/). |
| **.pdf**, **.svg** | Strony do wydruku lub ilustracja pojedynczego arkusza | [Wyeksportuj kopię](../Printing/), a oryginalny rysunek zachowaj do edycji. |

Zmiana rozszerzenia nazwy pliku nie powoduje jego konwersji. Podczas wymiany plików ze [starszymi wersjami](../Feature-Differences/) zachowaj kopię zapasową.
