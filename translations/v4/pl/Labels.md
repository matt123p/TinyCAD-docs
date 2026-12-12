---
layout: default
---
# Łączenie sygnałów za pomocą etykiet
{: #connect-signals-with-labels}

Etykiety są aktywnymi elektrycznie nazwami sieci. Wszystkie przewody z tą samą nazwą
etykiety są traktowane jako połączone, nawet jeśli nie narysowano między nimi fizycznego przewodu.

Używaj etykiet, aby:

- łączyć punkty znacznie oddalone od siebie na tym samym arkuszu,
- ograniczać wizualny bałagan na gęstych schematach,
- łączyć sieci między arkuszami tego samego rysunku,
- łączyć piny symboli hierarchicznych z sieciami wewnętrznymi.

## Jak działają etykiety
{: #how-labels-work}

- Etykieta łączy się z przewodem znajdującym się pod nią.
- O połączeniu decyduje **tekst etykiety**, a nie jej położenie.
- **Kształt** etykiety jest wyłącznie stylem wizualnym i nie wpływa na połączenia,
	tworzenie listy sieci ani działanie DRC.
- Wszędzie, gdzie zamierzasz utworzyć jedną sieć elektryczną, używaj tej samej nazwy.

## Wskazówki dotyczące nazewnictwa etykiet
{: #label-naming-guidelines}

- Używaj czytelnych nazw sieci, takich jak `RESET`, `SCL`, `+5V`, `ADC_IN0`.
- Zachowuj spójne nazewnictwo w całym projekcie.
- Unikaj przypadkowych różnic (`GND` i `GN D`, `CLK` i `Clk`), ponieważ tworzą one różne sieci.
- Jeśli nazwy zawierają liczby, ponowne umieszczanie może zwiększać lub zmniejszać
	sufiksy liczbowe przy użyciu opcji Repeat Direction name.

## Kształty etykiet i powody ich stosowania
{: #label-shapes-and-why-to-use-them}

TinyCAD udostępnia wiele kształtów etykiet w opcjach narzędzia etykiet. Wybierz kształt
ze względu na czytelność i styl rysunku; wszystkie kształty są elektrycznie równoważne.

Typowe powody używania różnych kształtów:

- oddzielenie często używanych sieci od jednorazowych sieci lokalnych,
- wizualne wyróżnienie połączeń między arkuszami lub blokami,
- wskazanie kierunku lub przeznaczenia sygnału dla osób czytających schemat,
- dopasowanie do stylu schematów przyjętego przez zespół lub firmę.

Praktyczna zasada: wybierz niewielki zestaw kształtów i stosuj je konsekwentnie, aby czytelnicy
mogli szybko przejrzeć diagram.

## Umieszczanie i edytowanie etykiet
{: #placing-and-editing-labels}

1. Wybierz narzędzie Etykieta (Label).
2. Wprowadź nazwę sieci.
3. W razie potrzeby wybierz orientację i kształt.
4. Umieść etykietę na docelowym przewodzie.
5. Powtórz te czynności w każdym miejscu, które ma być połączone z tą siecią.

## Etykiety na rysunkach wieloarkuszowych
{: #labels-with-multi-sheet-drawings}

W pliku rysunku wieloarkuszowego etykiety są standardowym sposobem łączenia sieci między
arkuszami. Zobacz [Rysunki wieloarkuszowe](../Multiple-Sheet-Drawings/), gdzie znajdziesz praktyczny przykład i film omawiający zarządzanie arkuszami oraz etykiety łączące arkusze.

- Ta sama nazwa etykiety na różnych arkuszach oznacza tę samą sieć elektryczną.
- To łączenie między arkuszami jest wykorzystywane podczas generowania list sieci.
- Używaj stabilnych, jednoznacznych nazw wspólnych sieci (`+3V3`, `GND`, `I2C_SDA`,
	`I2C_SCL` itd.).

Zalecany sposób pracy:

1. Z góry ustal wspólne nazwy sieci.
2. Używaj dokładnie tych samych nazw na każdym arkuszu.
3. [Sprawdź sieć](../Netlist-Editor/) i porównaj listę pinów z zamierzonymi połączeniami.
