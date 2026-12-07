---
layout: default
---
# Edytor listy sieci
{: #netlist-editor}

`Netlist Editor` to nowa funkcja w TinyCAD v4.

Użyj tej funkcji, gdy chcesz:

- zobaczyć, jak TinyCAD pogrupował przewody i etykiety w sieci
- znaleźć miejsca użycia sieci na rysunku
- przypisać sieci typ
- zmienić wygląd grupy sieci na schemacie

## Czym jest widok listy sieci
{: #what-the-netlist-view-is}

`Netlist Editor` to aktualizowana na bieżąco lista sieci na rysunku.

Sieć to połączenie elektryczne. TinyCAD wyznacza je na podstawie:

- przewodów
- wyprowadzeń
- etykiet
- symboli zasilania

Lista jest aktualizowana automatycznie podczas edycji schematu.

## Jak ją otworzyć
{: #how-to-open-it}

1. Spójrz na dolny panel edytora.
2. Jeśli widzisz `Symbols`, użyj przycisku trybu i przełącz na `Netlist`.

Jeśli otwarty jest inny panel, ponieważ coś jest zaznaczone, najpierw usuń zaznaczenie.

![Widok listy sieci poniżej schematu dzielnika, z wyróżnionym wierszem OUT](../Images/netlist-editor/netlist-overview.png)

W tym dołączonym przykładzie dzielnika wiersz `OUT` łączy `R1.2` z `R2.1`.
Umieszczenie kursora nad tym wierszem wyróżnia połączenie na rysunku.

## Znaczenie poszczególnych kolumn
{: #what-each-column-means}

- `Net`: nazwa sieci lub jej wewnętrzny numer
- `Sheet`: arkusz, na którym znaleziono główny element danego wiersza
- `Connections`: liczba połączeń wyprowadzeń w tej sieci
- `Labels`: etykiety znalezione w tej sieci
- `Type`: typ listy sieci przypisany do tej sieci
- `Symbols`: połączone elementy i wyprowadzenia w tej sieci

## Jak korzystać z widoku listy sieci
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

Najedź kursorem na wiersz.

TinyCAD wyróżni pasujące elementy sieci na schemacie, aby pokazać, gdzie znajduje się ta sieć.

### Przechodzenie do sieci na rysunku
{: #jump-to-a-net-in-the-drawing}

Kliknij wiersz.

TinyCAD przejdzie do powiązanego elementu na właściwym arkuszu.

## Jak przypisać typ do sieci
{: #how-to-assign-a-type-to-a-net}

Zaznacz przewód na schemacie i użyj opcji **Wire Properties → Netlist type**, aby zmienić typ połączonej z nim sieci. Możesz też otworzyć widok **Netlist** i użyć listy **Type** w wyróżnionym wierszu. Aby utworzyć typ z własnym stylem przewodu, najpierw otwórz **Netlist Types** i zdefiniuj styl.

Typ sieci to wielokrotnego użytku zestaw stylów rysowania. Przypisz ten sam typ kilku sieciom, aby nadać im taki sam wygląd. Edycja tego typu aktualizuje wszystkie korzystające z niego sieci. Możesz też przypisać sieciom danego typu własne kolory etykiet i symboli zasilania albo zapisać notatki jako atrybuty. Zmiany stylu wpływają na wygląd rysunku, zachowując jego połączenia elektryczne.

## Przykład – zmiana przewodu OUT dzielnika na zielony i grubszy
{: #example--make-the-dividers-out-wire-green-and-thicker}

Otwórz dołączony rysunek `divider` z menu **Open Example** → **SPICE tutorial** i powiększ widok układu. W dolnym panelu przełącz z **Symbols** na **Netlist**. Etykieta **OUT** wskazuje sieć między wyprowadzeniami **R1.2** i **R2.1**. Początkowo ma ona typ `default` i standardową grubość przewodu.

![Dzielnik przed zmianą stylu, z cienkim niebieskim przewodem OUT między R1 i R2](../Images/netlist-editor/netlist-wire-before.png)

### Tworzenie stylu przewodu
{: #create-the-wire-style}

1. Kliknij **Netlist Types**, kliknij **Add** i nazwij nowy typ `control`.
2. W wierszu `control` ustaw **Wire thickness** na `4`. Wartość `1` oznacza standardową grubość linii. Naciśnij **Tab**, aby zatwierdzić wartość.
3. W tym samym wierszu kliknij komórkę **Wire colour**. Zaznacz **Override colour** i wpisz `007F5F` w polu **Hex**, aby ustawić kolor zielony. Podgląd pokazuje przewód z obydwoma ustawieniami.
4. Kliknij **OK** w selektorze kolorów. Sprawdź zieloną próbkę koloru i wartość grubości w wierszu `control`, a następnie kliknij **OK** w oknie **Netlist Types**, aby zapisać typ.

![Selektor koloru przewodu dla control, z zaznaczoną opcją Override colour i zielonym przewodem widocznym w podglądzie](../Images/netlist-editor/netlist-wire-colour.png)

![Netlist Types z zieloną próbką Wire colour i wartością Wire thickness równą 4 w wierszu control](../Images/netlist-editor/netlist-wire-type.png)

### Zastosowanie stylu do OUT
{: #apply-the-style-to-out}

1. Kliknij przewód tuż nad **R2** na schemacie. TinyCAD wyróżni wiersz **OUT** w panelu **Netlist**.
2. Otwórz listę **Type** w wyróżnionym wierszu i wybierz `control`.
3. Kliknij pusty obszar schematu, aby usunąć zaznaczenie. Przewód między **R1.2** i **R2.1** jest teraz zielony i grubszy. Wybierz `default` z listy **Type**, aby przywrócić standardowy styl przewodu.

![Zaznaczony przewód OUT na schemacie i jego wyróżniony wiersz Netlist z wybranym typem control](../Images/netlist-editor/netlist-wire-assignment.png)

![Dzielnik po zmianie stylu, z grubszym zielonym przewodem OUT między R1 i R2](../Images/netlist-editor/netlist-wire-after.png)

Użyj polecenia **Save As**, aby zachować edytowaną kopię przykładu.

### Obejrzyj instruktaż
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Przełącz na Netlist, utwórz zielony styl przewodu, a następnie kliknij przewód OUT, aby znaleźć jego wiersz i zastosować styl." %}

## Co można zrobić w oknie Netlist Types
{: #what-you-can-do-in-netlist-types}

W oknie `Netlist Types` możesz:

- dodać nowy typ
- zduplikować istniejący typ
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

Typ `default` ma stałą nazwę i grubość przewodu `1`. TinyCAD używa kolorów w tym wierszu jako standardowych kolorów sieci na rysunku. Sieci bez przypisanego typu używają `default`.

## Jak zduplikować typ
{: #how-to-duplicate-a-type}

Jest to przydatne, gdy chcesz utworzyć typ podobny do istniejącego.

1. Zaznacz wiersz typu.
2. Kliknij `Duplicate`.
3. Zmień nazwę kopii i dostosuj jej kolory lub grubość.
4. Kliknij `OK`.

## Kolory etykiet i symboli zasilania
{: #label-and-power-symbol-colours}

Użyj kart **Wire**, **Label** i **Power** w selektorze kolorów, aby niezależnie edytować każdy kolor. W przypadku typu niestandardowego włącz **Override colour** na każdej karcie, którą chcesz dostosować. Karta z wyłączoną opcją nadpisywania używa domyślnego koloru danego elementu na rysunku.

## Jak dodawać atrybuty
{: #how-to-add-attributes}

Atrybuty to proste pary nazwa/wartość zapisywane razem z typem.

Aby je dodać:

1. Kliknij komórkę `Attributes` typu.
2. Kliknij `Add Attribute`, a następnie wpisz nazwę i wartość atrybutu. Powtórz tę czynność dla kolejnych wpisów.
3. Zapisz atrybuty.
4. Kliknij `OK` w głównym oknie dialogowym.

![Edytor atrybutów z wpisami purpose i notes dla typu control](../Images/netlist-editor/netlist-attributes.png)

Te przykładowe wpisy opisują przeznaczenie typu i dodają notatkę dotyczącą okablowania. Są przypisane do typu i mogą być udostępniane przez każdą przypisaną do niego sieć.

Obecnie atrybuty te są przechowywane głównie w rysunku. Przydają się do zachowywania dodatkowych informacji o typie, nawet jeśli nie są jeszcze wykorzystywane przez wszystkie formaty wyjściowe.


## Powiązane strony
{: #related-pages}

- [Generate Netlist](../Generate-Netlist/)
- [Bill Of Materials](../Bill-Of-Materials/)
- [Design Rules Check](../Design-Rules-Check/)
- [SPICE output](../SPICE-output/)
- [VHDL output](../VHDL-output/)

- Wróć do [Advanced](../Advanced/)
- Wróć do [v4 contents](../)
