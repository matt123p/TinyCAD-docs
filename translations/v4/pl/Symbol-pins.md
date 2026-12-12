---
layout: default
---
# Definiowanie wyprowadzeń i właściwości elektrycznych
{: #define-pins-and-electrical-properties}

[Otwórz symbol biblioteczny](../Editing-a-Symbol/#open-or-create-the-symbol) i umieść rysunek obudowy z karty katalogowej obok edytora. Sprawdź, czy przedstawia widok z góry, czy z dołu.

## Dodawanie wyprowadzeń
{: #adding-pins}

Wyprowadzenia to jedyna elektrycznie aktywna część symbolu.

Dla każdego wyprowadzenia ustaw:

- **Numer wyprowadzenia** (wymagany i unikatowy w obrębie elementu),
- **Nazwę wyprowadzenia** (opcjonalną, ale zdecydowanie zalecaną),
- **Typ elektryczny** (wymagany do prawidłowego sprawdzania DRC),
- **Styl/kształt wyprowadzenia** (wygląd wizualny),
- **Widoczność** tekstu nazwy/numeru wyprowadzenia, zależnie od potrzeb.

Umieszczaj wyprowadzenia starannie na siatce, aby prowadzenie połączeń na schemacie było proste.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Film instruktażowy pokazujący, jak dodawać wyprowadzenia."
%}

## Panel wyprowadzeń
{: #pin-panel}

W edytorze biblioteki otwórz **Wyprowadzenia**. Dopasuj numer obok każdego punktu połączenia do rysunku obudowy. W tym przykładzie złącza DB9 wyprowadzenie 1 znajduje się w lewym górnym rogu, a jego typ elektryczny to **Pasywny**.

![Złącze DB9 z wyprowadzeniem 1 w lewym górnym rogu oraz jego numerem i typem Pasywny w tabeli Wyprowadzenia](/v4/Images/tasks/db-pin.png)

Wyprowadzenia można edytować w panelu **Wyprowadzenie** w obszarze **dolnego panelu**.

Zmiany w panelu Wyprowadzenie są **wprowadzane na bieżąco**: każda zmiana pola natychmiast wywołuje
akcję aktualizacji wyprowadzenia (bez osobnego kroku OK/Zastosuj).

Sekcje panelu Wyprowadzenie:

1. **Nazwa**
	- Pole wyboru Pokaż (`show_name`)
	- Pole tekstowe nazwy (`name`)
	- Pole wyboru Wyśrodkuj na wyprowadzeniu (`centre_name`)
2. **Numer**
	- Pole wyboru Pokaż (`show_number`)
	- Pole tekstowe numeru (`number`)
	- Pole numeryczne przesunięcia (`number_pos`)
3. **Typ**
	- Lista rozwijana Kształt (`which`)
	- Lista rozwijana Elektryczny (`elec`)
	- Pole numeryczne długości (`length`, zakres interfejsu 5..50)

Uwagi:

- Kształt określa wygląd symbolu i niektóre specjalne zachowania wizualne.
- Kształt `Cross` i typ elektryczny `Not Connected` rysują znacznik w postaci krzyżyka.
- Style kształtu `Power` i `Hidden` są renderowane z użyciem kolorów ukrytych wyprowadzeń.

## Typy elektryczne wyprowadzeń i działanie DRC
{: #pin-electrical-types-and-drc-behavior}

Wybór prawidłowego typu elektrycznego jest niezbędny. DRC wykorzystuje te typy do wykrywania
błędów połączeń.

Bieżące wartości w kodzie źródłowym TinyCAD v4 (`elec`):

- `0` Wejście
- `1` Wyjście
- `2` Trójstanowe
- `3` Otwarty kolektor
- `4` Pasywne
- `5` Wejście/Wyjście
- `6` Niepodłączone
- `7` Dowolne
- `8` Nieokreślone
- `9` Wejście zasilania
- `10` Wyjście zasilania
- `11` Otwarty emiter

Ogólne wskazówki:

- Rzeczywiste sygnały sterujące oznaczaj jako **Wyjście**.
- Sygnały wyłącznie odbierane oznaczaj jako **Wejście**.
- Używaj typów **Wejście zasilania/Wyjście zasilania**, gdy semantyka sterowania zasilaniem ma znaczenie dla DRC.
- Typu **Niepodłączone** używaj tylko wtedy, gdy wyprowadzenie ma być celowo niepodłączone.
- Typów **Dowolne**/**Nieokreślone** używaj ostrożnie i konsekwentnie w całej bibliotece.

Praktyczne konsekwencje dla DRC:

- Nieprawidłowe przypisanie typu wyprowadzenia może powodować fałszywe błędy DRC (lub ukrywać rzeczywiste błędy).
- Nazwy wyprowadzeń zasilania muszą odpowiadać zamierzonym nazwom zasilania, aby automatyczne działanie było prawidłowe.

## Wyprowadzenia zasilania i ukryte
{: #power-and-hidden-pins}

Wyprowadzenia zasilania i ukryte są widoczne podczas edycji symbolu, ale zazwyczaj
są ukryte po umieszczeniu symbolu na rysunku.

W przypadku **wyprowadzeń zasilania**:

- Nazwa wyprowadzenia pełni funkcję nazwy sieci zasilającej.
- Połączenie jest tworzone automatycznie, gdy nazwy zasilania są zgodne.
- Na widoku umieszczonego symbolu zazwyczaj nie rysuje się przewodów bezpośrednio do tych ukrytych wyprowadzeń zasilania.

W przypadku **wyprowadzeń ukrytych**:

- Są nadal elektrycznie aktywne.
- Używaj ich, gdy chcesz narysować własny kształt wyprowadzenia i etykiety wyprowadzeń.

Umieść kopię testową i połącz każde widoczne wyprowadzenie przewodem. [Sprawdź numery wyprowadzeń w widoku Netlista](../Netlist-Editor/), w tym wyprowadzeń zasilania. Wróć do [listy kontrolnej walidacji](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
