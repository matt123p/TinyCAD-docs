---
layout: default
---
# Generowanie VHDL
{: #generate-vhdl}

TinyCAD używa połączeń na schemacie, definicji wyprowadzeń symboli oraz symboli przeznaczonych do VHDL, aby wygenerować opis projektu w języku VHDL.

Eksport VHDL jest dostępny w wersjach Desktop i TinyCAD Web. Wersje Desktop, Workspace oraz połączona pamięć w chmurze umożliwiają wybór miejsca zapisu pliku. W trybie lokalnych plików przeglądarka pobiera plik.

## Do czego służy VHDL
{: #what-vhdl-is-used-for}

VHDL to skrót od Very High Speed Integrated Circuit Hardware Description Language (języka opisu sprzętu dla układów scalonych o bardzo dużej szybkości). Służy do opisywania sprzętu cyfrowego, takiego jak bramki logiczne, liczniki, automaty stanów, magistrale i większe bloki wielokrotnego użytku.

VHDL jest powszechnie używany do:

- symulowania logiki cyfrowej przed zbudowaniem sprzętu
- opisywania bloków wielokrotnego użytku o określonych wejściach i wyjściach
- tworzenia hierarchicznych projektów FPGA lub ASIC z mniejszych modułów
- przekazywania projektu do dalszych narzędzi syntezy lub weryfikacji

W praktyce projekt VHDL zwykle definiuje:

- **jednostkę (entity)**: zewnętrzne porty bloku
- **architekturę (architecture)**: logikę lub strukturę wewnętrzną

Obsługa VHDL w TinyCAD jest najbardziej przydatna, gdy chcesz przedstawić strukturę projektu cyfrowego w postaci schematu i wyeksportować ją do VHDL.

## Przygotowanie schematu
{: #preparing-the-schematic}

Aby utworzyć wynik w VHDL, zbuduj schemat za pomocą symboli z biblioteki VHDL. Symbole te zaprojektowano tak, aby TinyCAD mógł rozpoznawać, które wyprowadzenia są wejściami, wyjściami i nazwanymi połączeniami.

Symbole przeznaczone do VHDL znajdziesz również na stronie [tinycad.net](https://www.tinycad.net/Search?key=%23vhdl).

Korzystaj z tych symboli tak jak z dowolnych innych symboli TinyCAD, zwracając jednak szczególną uwagę na nazewnictwo:

- W przypadku wejść i wyjść najwyższego poziomu używaj symboli z biblioteki VHDL i nadaj każdemu wymaganą nazwę sygnału.
- Przewody wewnętrzne powinny mieć spójne nazwy wszędzie tam, gdzie ma być połączony ten sam sygnał.
- Nazwy, kierunki i numery wyprowadzeń niestandardowych symboli muszą być poprawne.

TinyCAD automatycznie nadaje nazwy połączonym przewodom, ale jawne etykiety nadal są najczytelniejszym sposobem kontrolowania nazw sygnałów w wyeksportowanym pliku.

## Jak TinyCAD łączy symbole z VHDL
{: #how-tinycad-pairs-symbols-with-vhdl}

TinyCAD umożliwia projektowanie hierarchiczne z użyciem VHDL bez korzystania z funkcji hierarchicznych schematów wieloplikowych TinyCAD.

Oczekiwany przebieg pracy:

1. Utwórz lub zbierz pliki VHDL definiujące działanie bloków wielokrotnego użytku.
2. Utwórz odpowiadające im symbole TinyCAD dla tych bloków w bibliotece projektu.
3. Nadaj każdemu symbolowi taką samą nazwę jak odpowiadającemu mu plikowi VHDL lub jednostce projektowej.
4. Upewnij się, że każde wyprowadzenie symbolu ma poprawną nazwę i kierunek oraz unikatowy numer.

Za każdym razem, gdy umieścisz jeden z tych symboli na schemacie, TinyCAD może powiązać jego instancję z blokiem VHDL o tej samej nazwie.

Dzięki temu można praktycznie budować większe projekty z mniejszych modułów zdefiniowanych w VHDL, rysując jednocześnie strukturę najwyższego poziomu w postaci schematu.

## Praca z magistralami
{: #working-with-buses}

W przypadku wyjściowego pliku VHDL nie używaj funkcji rysowania magistrali BUS w TinyCAD do logicznego definiowania magistrali. Zamiast tego definiuj magistrale, nadając nazwy bezpośrednio przewodom.

Przykłady:

- `A(7:0)` definiuje 8-bitową magistralę o nazwie `A`
- `A(3)` odnosi się do jednego bitu tej magistrali
- `A(7:4)` odnosi się do wycinka tej magistrali

Stosuj ten sam styl nazewnictwa na symbolach wejściowych i wyjściowych, gdy reprezentują magistrale.

W przypadku zakresów magistrali w postaci `A(i:j)` zachowaj `i` większe niż `j`.

Możesz nadal rysować połączenie magistrali dla czytelności, ale podczas eksportu VHDL ważne jest nazewnictwo przewodów, a nie graficzne przedstawienie magistrali.

## Generowanie pliku VHDL
{: #generating-the-vhdl-file}

Gdy schemat będzie gotowy, wybierz **Narzędzia → Utwórz plik VHDL (Tools → Create VHDL file)** w wersji Desktop lub **Plik → Generuj → Utwórz plik VHDL (File → Generate → Create VHDL file)** na pasku narzędzi przeglądarki. Przed wygenerowaniem pliku użyj funkcji [Sprawdzanie reguł projektowych (Design Rules Check)](../Design-Rules-Check/), aby znaleźć problemy z połączeniami lub symbolami.

## Lista kontrolna
{: #practical-checklist}

Przed eksportem sprawdź, czy:

- wejścia i wyjścia najwyższego poziomu mają dokładnie takie nazwy, jakie mają pojawić się w VHDL
- niestandardowe symbole mają poprawnie określone kierunki wyprowadzeń
- numery wyprowadzeń są unikatowe w każdym symbolu
- współdzielone sieci, które mają być połączone, rzeczywiście mają tę samą nazwę
- magistrale mają nazwy z zakresami w stylu VHDL, takimi jak `DATA(15:0)`

Jeśli wygenerowany plik VHDL nie odpowiada oczekiwaniom, przyczyną jest zwykle niepoprawna definicja wyprowadzenia, brak nazwy przewodu lub niespójne nazewnictwo magistrali.

## Przykładowe projekty
{: #example-designs}

Drzewo źródłowe TinyCAD zawiera niewielki przykład VHDL oparty na 4-bitowym projekcie procesora. Przejrzenie tych plików to dobry sposób na zrozumienie oczekiwanego nazewnictwa symboli i struktury projektu.

Przykład jest dostępny w [katalogu repozytorium przykładów VHDL TinyCAD](https://github.com/matt123p/TinyCAD/tree/master/examples/vhdl).
