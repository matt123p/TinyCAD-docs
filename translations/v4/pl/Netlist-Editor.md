---
layout: default
---

# Edytor listy połączeń
{: #netlist-editor}

`Netlist Editor` to nowa funkcja w TinyCAD v4.

Użyj tej funkcji, gdy chcesz:

- sprawdzić, jak TinyCAD pogrupował przewody i etykiety w sieci
- znaleźć miejsca użycia sieci na rysunku
- przypisać sieci typ
- zmienić wygląd grupy sieci na schemacie

## Czym jest widok listy połączeń
{: #what-the-netlist-view-is}

`Netlist Editor` to aktualizowana na bieżąco lista sieci na rysunku.

Sieć to połączenie elektryczne. TinyCAD wyznacza je na podstawie:

- przewodów
- wyprowadzeń
- etykiet
- symboli zasilania

Lista jest aktualizowana na bieżąco podczas edycji schematu.

## Jak otworzyć widok
{: #how-to-open-it}

1. Spójrz na dolny panel edytora.
2. Jeśli widzisz `Symbols`, użyj przycisku trybu i przełącz na `Netlist`.

Jeśli otwarty jest inny panel, ponieważ coś jest zaznaczone, najpierw usuń zaznaczenie.

![Widok listy połączeń poniżej schematu dzielnika, z wyróżnionym wierszem OUT](../Images/netlist-editor/netlist-overview.png)

W tym przykładowym schemacie dzielnika wiersz `OUT` łączy `R1.2` z `R2.1`.
Umieszczenie wskaźnika myszy nad tym wierszem wyróżnia połączenie na rysunku.

## Znaczenie poszczególnych kolumn
{: #what-each-column-means}

- `Net`: nazwa sieci lub jej wewnętrzny numer
- `Sheet`: arkusz, na którym znaleziono główny element wiersza
- `Connections`: liczba połączeń z wyprowadzeniami w tej sieci
- `Labels`: etykiety znalezione w tej sieci
- `Type`: typ listy połączeń przypisany do tej sieci
- `Symbols`: podłączone elementy i wyprowadzenia w tej sieci

## Jak korzystać z widoku listy połączeń
{: #how-to-use-the-netlist-view}

### Znajdowanie sieci
{: #find-a-net}

Użyj pola wyszukiwania, aby filtrować listę.

Możesz wyszukiwać według:

- nazwy sieci
- nazwy arkusza
- tekstu etykiety
- oznaczenia symbolu
- nazwy typu

### Wyróżnianie sieci na rysunku
{: #highlight-a-net-in-the-drawing}

Najedź wskaźnikiem myszy na wiersz.

TinyCAD wyróżni odpowiadające mu elementy sieci na schemacie, aby pokazać, gdzie znajduje się ta sieć.

### Przechodzenie do sieci na rysunku
{: #jump-to-a-net-in-the-drawing}

Kliknij wiersz.

TinyCAD przejdzie do powiązanego elementu na właściwym arkuszu.

## Przypisywanie typu do sieci
{: #how-to-assign-a-type-to-a-net}

Zaznacz pojedynczy przewód na schemacie. W panelu **Właściwości przewodu (Wire Properties)** u dołu edytora użyj opcji **Typ listy połączeń (Netlist type)**, aby wybrać typ dla połączonej sieci. Możesz też wpisać nową nazwę i nacisnąć **Enter**, aby utworzyć typ z domyślnym stylem i przypisać go. Wybierz **Typy listy połączeń (Netlist Types)**, aby dostosować ten styl.

W widoku **Lista połączeń (Netlist)** znajdź sieć według nazwy i użyj listy **Typ (Type)** w jej wierszu.

Typ sieci to wielokrotnego użytku zestaw stylów rysowania. Przypisz ten sam typ kilku sieciom, aby nadać im taki sam wygląd. Edycja typu aktualizuje wygląd wszystkich używających go sieci. Możesz też ustawić własne kolory etykiet i symboli zasilania dla sieci danego typu albo zapisać uwagi jako atrybuty. Zmiany stylu wpływają na wygląd rysunku, nie zmieniając połączeń elektrycznych.

## Przykład – zmień kolor przewodu OUT dzielnika na zielony i zwiększ jego grubość
{: #example--make-the-dividers-out-wire-green-and-thicker}

Otwórz dołączony rysunek `divider` za pomocą **Open Example** → **SPICE tutorial** i powiększ widok obwodu. W dolnym panelu przełącz z **Symbols** na **Netlist**. Etykieta **OUT** wskazuje sieć między wyprowadzeniami **R1.2** i **R2.1**. Początkowo ma ona typ `default` i standardową grubość przewodu.

![Dzielnik przed zmianą stylu, z cienkim niebieskim przewodem OUT między R1 i R2](../Images/netlist-editor/netlist-wire-before.png)

### Tworzenie stylu przewodu
{: #create-the-wire-style}

1. Kliknij **Netlist Types**, kliknij **Add** i nadaj nowemu typowi nazwę `control`.
2. W wierszu `control` ustaw **Wire thickness** na `4`. Wartość `1` oznacza standardową grubość linii. Naciśnij **Tab**, aby zatwierdzić wartość.
3. W tym samym wierszu kliknij komórkę **Wire colour**. Zaznacz **Override colour** i wpisz `007F5F` w polu **Hex**, aby ustawić kolor zielony. Podgląd pokaże przewód z zastosowanymi oboma ustawieniami.
4. Kliknij **OK** w oknie wyboru koloru. Sprawdź zieloną próbkę koloru i wartość grubości w wierszu `control`, a następnie kliknij **OK** w oknie **Netlist Types**, aby zapisać typ.

![Okno wyboru koloru przewodu dla control, z zaznaczoną opcją Override colour i zielonym przewodem widocznym w podglądzie](../Images/netlist-editor/netlist-wire-colour.png)

![Okno Netlist Types z zieloną próbką Wire colour i wartością Wire thickness równą 4 w wierszu control](../Images/netlist-editor/netlist-wire-type.png)

### Zastosowanie stylu do OUT
{: #apply-the-style-to-out}

1. Kliknij przewód tuż nad **R2** na schemacie, aby otworzyć **Właściwości przewodu (Wire Properties)**.
2. W polu **Typ listy połączeń (Netlist type)** wybierz `control`. Przewód między **R1.2** i **R2.1** będzie teraz zielony i grubszy.
3. Aby przywrócić standardowy styl przewodu, wybierz `default` w polu **Typ listy połączeń (Netlist type)**.

Możesz też usunąć zaznaczenie, wyszukać **OUT** w widoku **Lista połączeń (Netlist)**, a następnie wybrać `control` w kolumnie **Typ (Type)**.

![Wiersz listy połączeń pokazujący typ OUT ustawiony na control w starszej wersji](../Images/netlist-editor/netlist-wire-assignment.png)

![Dzielnik po zmianie stylu, z grubszym zielonym przewodem OUT między R1 i R2](../Images/netlist-editor/netlist-wire-after.png)

Użyj polecenia **Zapisz jako (Save As)**, aby zachować edytowaną kopię przykładu.

### Obejrzyj instruktaż
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Utwórz zielony styl przewodu w oknie Netlist Types. W wersji v4.1.3 zaznacz przewód OUT i użyj Wire Properties, aby zastosować ten styl." %}

## Co można zrobić w oknie Netlist Types
{: #what-you-can-do-in-netlist-types}

W oknie `Netlist Types` możesz:

- dodać nowy typ
- powielić istniejący typ
- zmienić nazwę typu
- usunąć typ
- zmienić kolor przewodu
- zmienić kolor etykiety
- zmienić kolor symbolu zasilania
- zmienić grubość przewodu
- dodać własne atrybuty
- wyświetlić podgląd wyniku przed zapisaniem

## Typ domyślny
{: #the-default-type}

Typ `default` ma stałą nazwę i grubość przewodu równą `1`. TinyCAD używa kolorów z tego wiersza jako standardowych kolorów sieci na rysunku. Sieci, którym nie przypisano typu, używają `default`.

## Jak powielić typ
{: #how-to-duplicate-a-type}

Ta funkcja jest przydatna, gdy chcesz utworzyć typ podobny do istniejącego.

1. Wybierz wiersz typu.
2. Kliknij `Duplicate`.
3. Zmień nazwę kopii i dostosuj jej kolory lub grubość.
4. Kliknij `OK`.

## Kolory etykiet i symboli zasilania
{: #label-and-power-symbol-colours}

Użyj kart **Przewód (Wire)**, **Etykieta (Label)** i **Zasilanie (Power)** w selektorze koloru, aby niezależnie edytować poszczególne kolory. Wybierz próbkę z palety, wpisz wartość **Hex** lub **RGB** albo dostosuj odcień, nasycenie i jasność. W przypadku typu niestandardowego włącz opcję **Zastąp kolor (Override colour)** na każdej karcie, którą chcesz dostosować. Karta, na której opcja zastępowania jest wyłączona, używa domyślnego koloru rysunku dla danego elementu.

Aby ustawić standardowe kolory rysunku, wybierz **Ustawienia (Settings) → Kolory (Colours)**. Wybierz element, taki jak tło, przewód lub etykieta, a następnie użyj tego samego selektora koloru.

## Jak dodawać atrybuty
{: #how-to-add-attributes}

Atrybuty to proste wpisy nazwa/wartość zapisywane razem z typem.

Aby je dodać:

1. Kliknij komórkę `Attributes` dla danego typu.
2. Kliknij `Add Attribute`, a następnie wpisz nazwę i wartość atrybutu. Powtórz te czynności, aby dodać kolejne wpisy.
3. Zapisz atrybuty.
4. Kliknij `OK` w głównym oknie dialogowym.

![Edytor atrybutów z wpisami purpose i notes dla typu control](../Images/netlist-editor/netlist-attributes.png)

Te przykładowe wpisy opisują przeznaczenie typu i dodają uwagę dotyczącą okablowania. Są przypisane do typu i mogą być współdzielone przez każdą przypisaną do niego sieć.

Obecnie atrybuty te są przechowywane głównie razem z rysunkiem. Przydają się do zachowywania dodatkowych informacji o typie, nawet jeśli nie są jeszcze wykorzystywane przez wszystkie formaty wyjściowe.


## Powiązane strony
{: #related-pages}

- [Generowanie listy połączeń](../Generate-Netlist/)
- [Zestawienie materiałów](../Bill-Of-Materials/)
- [Sprawdzanie reguł projektowych](../Design-Rules-Check/)
- [Wyjście SPICE](../SPICE-output/)
- [Wyjście VHDL](../VHDL-output/)

- Wstecz do [Zaawansowane](../Advanced/)
- Wstecz do [Spis treści v4](../)
