---
layout: default
---
# Wyjście VHDL
{: #vhdl-output}

TinyCAD wykorzystuje połączenia na schemacie, definicje wyprowadzeń symboli oraz symbole przeznaczone do VHDL, aby wygenerować opis projektu w języku VHDL.

Eksport do VHDL jest dostępny w wersjach Desktop i TinyCAD Web. Wersje Desktop i Workspace oraz połączona pamięć masowa w chmurze pozwalają wybrać miejsce zapisania pliku. W trybie lokalnych plików przeglądarka pobiera plik.

## Do czego służy VHDL
{: #what-vhdl-is-used-for}

VHDL to skrót od Very High Speed Integrated Circuit Hardware Description Language (język opisu sprzętu dla układów scalonych o bardzo dużej szybkości działania). Służy do opisywania sprzętu cyfrowego, takiego jak bramki logiczne, liczniki, automaty stanów, magistrale i większe bloki wielokrotnego użytku.

VHDL jest powszechnie używany do:

- symulowania logiki cyfrowej przed zbudowaniem sprzętu
- opisywania bloków wielokrotnego użytku o określonych wejściach i wyjściach
- tworzenia hierarchicznych projektów FPGA lub ASIC z mniejszych modułów
- przekazywania projektu do dalszych narzędzi syntezy lub weryfikacji

W praktyce projekt VHDL zwykle definiuje:

- **encję**: zewnętrzne porty bloku
- **architekturę**: logikę wewnętrzną lub strukturę

Obsługa VHDL w TinyCAD jest najbardziej przydatna, gdy chcesz przedstawić strukturę projektu cyfrowego na schemacie i wyeksportować ją w postaci VHDL.

## Przygotowanie schematu
{: #preparing-the-schematic}

Aby utworzyć wyjście VHDL, zbuduj schemat, korzystając z symboli z biblioteki VHDL. Symbole te zaprojektowano tak, aby TinyCAD mógł rozpoznać, które wyprowadzenia są wejściami, wyjściami i nazwanymi połączeniami.

Symbole przeznaczone do VHDL znajdziesz także na stronie [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Korzystaj z tych symboli tak jak z innych symboli TinyCAD, zwracając jednak szczególną uwagę na nazewnictwo:

- W przypadku wejść i wyjść najwyższego poziomu używaj symboli z biblioteki VHDL i nadaj każdemu wymaganą nazwę sygnału.
- Przewody wewnętrzne powinny mieć spójne nazwy wszędzie tam, gdzie ten sam sygnał ma być połączony.
- Nazwy, kierunki i numery wyprowadzeń w symbolach niestandardowych muszą być poprawne.

TinyCAD automatycznie nadaje nazwy połączonym przewodom, ale jawne etykiety nadal są najczytelniejszym sposobem kontrolowania nazw sygnałów w eksportowanym pliku.

## Jak TinyCAD dopasowuje symbole do VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD można wykorzystać do hierarchicznego projektowania zorientowanego na VHDL bez korzystania z funkcji hierarchicznych schematów wieloplikowych TinyCAD.

Oczekiwany przebieg pracy:

1. Utwórz lub zbierz pliki VHDL definiujące działanie bloków wielokrotnego użytku.
2. Utwórz pasujące symbole TinyCAD dla tych bloków w bibliotece projektu.
3. Nadaj każdemu symbolowi tę samą nazwę co odpowiadającemu mu plikowi VHDL lub jednostce projektowej.
4. Upewnij się, że każde wyprowadzenie symbolu ma prawidłową nazwę i kierunek oraz unikatowy numer.

Za każdym razem, gdy umieścisz jeden z tych symboli na schemacie, TinyCAD może dopasować jego instancję do bloku VHDL o tej samej nazwie.

Ułatwia to budowanie większych projektów z mniejszych modułów opisanych w VHDL, przy jednoczesnym przedstawieniu struktury najwyższego poziomu na schemacie.

## Praca z magistralami
{: #working-with-buses}

Przy generowaniu wyjścia VHDL nie używaj funkcji rysowania BUS w TinyCAD do logicznego definiowania magistrali. Zamiast tego definiuj magistrale, nadając nazwy bezpośrednio przewodom.

Przykłady:

- `A(7:0)` definiuje 8-bitową magistralę o nazwie `A`
- `A(3)` odnosi się do jednego bitu tej magistrali
- `A(7:4)` odnosi się do fragmentu tej magistrali

Stosuj ten sam styl nazewnictwa na symbolach wejściowych i wyjściowych, gdy reprezentują magistrale.

W przypadku zakresów magistrali w postaci `A(i:j)` wartość `i` powinna być większa niż `j`.

Możesz nadal rysować połączenie magistrali dla czytelności, ale przy eksporcie do VHDL najważniejsze są nazwy przewodów, a nie graficzne przedstawienie magistrali.

## Generowanie pliku VHDL
{: #generating-the-vhdl-file}

Gdy schemat będzie gotowy, wybierz **Tools → Create VHDL file (Narzędzia → Utwórz plik VHDL)** w wersji Desktop lub **File → Generate → Create VHDL file (Plik → Generuj → Utwórz plik VHDL)** na pasku narzędzi przeglądarki. Przed wygenerowaniem pliku użyj najpierw funkcji [Design Rules Check (Kontrola reguł projektowych)](../Design-Rules-Check/), aby znaleźć problemy z połączeniami lub symbolami.

## Praktyczna lista kontrolna
{: #practical-checklist}

Przed eksportem sprawdź, czy:

- wejścia i wyjścia najwyższego poziomu mają dokładnie takie nazwy, jakie chcesz uzyskać w VHDL
- symbole niestandardowe mają prawidłowo określone kierunki wyprowadzeń
- numery wyprowadzeń są unikatowe w każdym symbolu
- wspólne sieci, które powinny być połączone, rzeczywiście mają tę samą nazwę
- nazwy magistral używają zakresów w stylu VHDL, takich jak `DATA(15:0)`

Jeśli wygenerowany plik VHDL nie spełnia oczekiwań, przyczyną jest zwykle nieprawidłowa definicja wyprowadzenia, brak nazwy przewodu lub niespójne nazewnictwo magistrali.

## Projekty przykładowe
{: #example-designs}

Drzewo źródłowe TinyCAD zawiera niewielki przykład VHDL oparty na projekcie 4-bitowego procesora. Analiza tych plików to dobry sposób na zrozumienie oczekiwanego nazewnictwa symboli i struktury projektu.

Przykład jest dostępny w [folderze repozytorium przykładów VHDL TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).

- Wróć do sekcji [Zaawansowane](../Advanced/)
- Wróć do [spisu treści v4](../CONTENTS/)
