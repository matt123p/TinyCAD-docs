---
layout: default
---
# Znajdowanie i dołączanie modeli SPICE
{: #find-and-attach-spice-models}

TinyCAD zawiera lokalny katalog modeli SPICE. Użyj dołączonego modelu, aby symulować komponent za pomocą ngspice, porównać kandydatów na zamienniki albo rozpocząć model Custom od znanej, działającej definicji. Modele są dostępne zarówno w TinyCAD Web, jak i w aplikacji Desktop. Selektor działa lokalnie po załadowaniu aplikacji.

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Porównywanie modeli SPICE za pomocą AI**

Podaj asystentowi oznaczenie komponentu i numer części. Zapytaj o źródło modelu, kolejność wyprowadzeń i ograniczenia. Porównaj proponowane przypisanie z dokumentacją dokładnego wariantu obudowy.

**AI może się mylić. Nie polegaj na AI przy projektowaniu krytycznych układów.**
{: .manual-ai-warning}

[Połącz z asystentem AI](../AI-Setup/)
[Znajdź i sprawdź model SPICE ](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Zacznij od symbolu z modelem
{: #start-with-a-modelled-symbol}

Otwórz **Standard → SPICE essentials** w panelu bocznym albo użyj polecenia **Simulation → SPICE components** na pasku narzędzi. Wybierz **More…**, aby przeglądać pełną bibliotekę symboli. Wszystkie 29 symboli SPICE essentials ma dołączony model i wstępnie ustawione przypisanie wyprowadzeń. Większość używa modelu **TinyCAD Basic**. LM358 i LM324 korzystają z kompletnych modeli obudów OpenJellyBean.

Umieść symbol, zaznacz go na rysunku i otwórz kartę **SPICE** w dolnym panelu **Symbol**. Opcja **Bundled** pokazuje powiązany model i jego źródło. Zwykłe pola symbolu, takie jak **Value**, **Wiper** i **Initial Voltage**, nadal sterują modelami TinyCAD Basic, które z nich korzystają. Na przykład ustaw pole **Value** rezystora na `10k`, aby symulować 10 kΩ przy użyciu domyślnego modelu **Ideal resistor**.

![Karta SPICE umieszczonego symbolu pokazuje wybraną opcję Bundled i odnośniki do modelu żółtej diody LED TinyCAD Basic.](/v4/Images/simulation/bundled-spice-properties.png)

Aby wypróbować to w kompletnym układzie, wybierz **Open Example → SPICE tutorial → divider**, a następnie zaznacz jeden z rezystorów. Karta **SPICE** zawiera odnośnik **Ideal resistor**. Zmień wartość rezystora, a następnie ponownie uruchom konfigurację Operating Point w przykładzie. Zachowany wynik przedstawia układ sprzed edycji.

## Wybieranie i dołączanie modelu
{: #choose-and-attach-a-model}

1. Otwórz kartę **SPICE** symbolu. Wybierz **Bundled**, a następnie **Find SPICE model…**.
2. Wpisz numer części, alias, identyfikator modelu lub rodzinę urządzeń. Wyczyść pole wyszukiwania, aby zobaczyć dostępne opcje dla danego symbolu.
3. Wybierz wiersz. Szczegóły pod tabelą pokazują opis modelu, źródło, kolejność wyprowadzeń i wszelkie regulowane parametry. Rozwiń **View SPICE definition**, aby zobaczyć szablon instancji oraz karty modeli lub podukłady, z których korzysta. Wybierz odnośnik do źródła, aby otworzyć oryginalną definicję lub archiwum źródłowe i nazwę pliku w archiwum.
4. Sprawdź przypisanie wyprowadzeń i ustaw ewentualne nadpisania parametrów. Wybierz **Select SPICE model**. Na rysunku zmienia to zaznaczone umieszczenie symbolu i można tę zmianę cofnąć.

![Okno Find SPICE model dla żółtej diody LED. Wybrany model circsim pokazuje źródło oraz zweryfikowane numery wyprowadzeń anody i katody.](/v4/Images/simulation/bundled-spice-picker.png)

**Symbole SPICE essentials** pokazują tylko modele ze zweryfikowanym przypisaniem dla układu wyprowadzeń danego symbolu. Niektóre symbole mają tylko podstawowy model domyślny. Na przykład dla żółtej diody LED dostępny jest jej model Basic oraz model żółtej diody LED circsim. Standardowy tranzystor NPN może korzystać z modelu ogólnego albo alternatywnego, takiego jak `2N3904_OJ` OpenJellyBean, z kolektorem, bazą i emiterem przypisanymi odpowiednio do wyprowadzeń 3, 1 i 2.

**Inne symbole**, w tym starsze umieszczenia bez identyfikatora biblioteki, mogą przeszukiwać pełny katalog dostępny w danej wersji. Sprawdź sugerowane dopasowania i przypisz do każdego wyprowadzenia modelu odrębne fizyczne wyprowadzenie. Uwzględnij wyprowadzenia zasilania, nawet jeśli są ukryte na schemacie. Skorzystaj ze zweryfikowanego układu wyprowadzeń obudowy symbolu i kolejności wyprowadzeń modelu. Pozostaw poza przypisaniem fizyczne wyprowadzenia nieuwzględnione w modelu. Tymczasowy symbol z nieprawidłową liczbą lub funkcją wyprowadzeń należy poprawić, zanim będzie można użyć go do reprezentowania urządzenia.

![Ręczne przypisywanie wyprowadzeń dla symbolu 741 z biblioteki niestandardowej. Pięć wyprowadzeń modelu circsim LM741 przypisano do fizycznych wyprowadzeń 3, 2, 6, 7 i 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

Przykład przypisuje model `LM741` circsim do symbolu 741, używając wyprowadzeń 3 (wejście nieodwracające), 2 (wejście odwracające), 6 (wyjście), 7 (zasilanie dodatnie) i 4 (zasilanie ujemne). Model nie uwzględnia wyprowadzeń zerowania offsetu. W przypadku symbolu wieloczęściowego TinyCAD udostępnia numery wyprowadzeń wspólne dla części, które będą używać danego szablonu. Wybierz kompletny model obudowy, jeśli Twój symbol i symulacja wymagają uwzględnienia całej obudowy.

Jeśli selektor wyświetla komunikat **No models match this search**, wyczyść wyszukiwanie lub użyj ogólniejszego hasła. Dla symbolu ze znacznikami mogą być dostępne wyłącznie zweryfikowane opcje. Aby użyć innego modelu, sprawdź układ wyprowadzeń urządzenia i użyj odpowiedniego [symbolu z biblioteki niestandardowej](../Custom-symbol-libraries/) lub definicji Custom.

## Wybieranie właściwego poziomu szczegółowości
{: #choose-the-right-level-of-detail}

| Czego chcesz się dowiedzieć | Od którego modelu zacząć |
| --- | --- |
| Sprawdzić dzielnik, stałą czasową RC lub podstawowe zachowanie układu | Użyj TinyCAD Basic. Modele idealne są przydatne, gdy pasożyty i tolerancje nie są istotne dla analizowanego zagadnienia. |
| Zbadać polaryzację, wzmocnienie, napięcie przewodzenia diody lub przełączanie w przypadku konkretnej części | Wyszukaj dokładną część lub udokumentowany odpowiednik. Sprawdź opis i założenia modelu dla danego napięcia, prądu, temperatury i częstotliwości. |
| Zbadać zamiennik, gdy dokładny model jest niedostępny | Użyj udokumentowanego zamiennika zgodnego wyprowadzeniami albo modelu ogólnego dla danej rodziny urządzeń. Osobno zweryfikuj funkcje wyprowadzeń obudowy, polaryzację zasilania i graniczne parametry pracy. Zapisz, które zachowania są przybliżane. |
| Zbadać ograniczenie, takie jak szum, zakres napięcia wspólnego wejścia, dryft termiczny lub narożnik procesu | Sprawdź, czy model jawnie uwzględnia dane zjawisko. W razie potrzeby użyj odpowiedniego modelu producenta lub procesu jako [definicji Custom](../SPICE-output/#models-templates-and-pin-order). |

Dołączone modele opisują typowe zachowanie. Na przykład model 741 circsim przedstawia nominalne wzmocnienie, pasmo, szybkość narastania, offset i prąd zasilania. Korzysta ze stopnia wejściowego o wysokiej impedancji. Model żółtej diody LED circsim opisuje zachowanie elektryczne dopasowane w pobliżu punktu 2,10 V przy 20 mA. Parametry świetlne, wartości znamionowe urządzenia i zachowanie w najgorszych warunkach wymagają osobnych źródeł.

## Ustawianie domyślnego modelu biblioteki lub edycja kopii Custom
{: #set-a-library-default-or-edit-a-custom-copy}

- **Dla przyszłych umieszczeń** otwórz edytowalną bibliotekę `.tclib` i wybierz symbol. Otwórz jego kartę **SPICE** i użyj tego samego selektora modeli. Zapisz bibliotekę. Wybrana definicja stanie się domyślna dla przyszłych umieszczeń z tego wpisu. Istniejące umieszczenia zachowują zapisane definicje.
- **Dla pojedynczego umieszczenia** zaznacz symbol na schemacie i zmień jego właściwości **SPICE**. Przydaje się to do porównywania dwóch modeli obok siebie na tym samym rysunku.
- **Aby edytować tekst modelu**, wybierz **Custom** na symbolu z powiązanym modelem. TinyCAD kopiuje szablon instancji i wszystkie wymagane definicje do edytowalnych pól, wraz z przypisanymi wyprowadzeniami. W przypadku modeli zawierających definicje lokalna kopia używa nazw o zakresie ograniczonym do umieszczenia symbolu, dzięki czemu może działać równolegle z oryginalnym modelem dołączonym do programu. W przypadku idealnego rezystora wystarczy sam szablon instancji.

Powrót do opcji **Bundled** przywraca powiązany model. Ponownie przełącz na **Custom**, aby odzyskać wprowadzone zmiany. Wybrany tryb określa, która definicja jest używana; oba ustawienia są zachowywane po zapisaniu i ponownym otwarciu. **Remove attached model** usuwa powiązanie i przywraca poprzedni szablon, jeśli został zapisany.

Obsługiwany [import SPICE z KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) pojawia się w sekcji **Custom**. Jeśli chcesz zachować zaimportowaną definicję do przyszłych umieszczeń, zaimportuj ją do edytowalnej biblioteki i zapisz.

## Uruchamianie, zapisywanie i udostępnianie
{: #run-save-and-share}

1. Połącz przypisane wyprowadzenia i zasilanie, w tym połączenie z masą SPICE **0**.
2. Utwórz lub otwórz [arkusz symulacji](../Simulation/), wybierz analizę w sekcji **Setup** i wybierz **Run**. Aktywne modele dołączone do programu są rozpoznawane automatycznie. Użyj polecenia **Setup → SPICE models**, aby dołączyć dodatkowe pliki wymagane przez model Custom.
3. Otwórz **Diagnostics → Generate circuit text**, aby sprawdzić rozwinięte wiersze instancji i odwołania do modeli. Jeśli wynik wydaje się nieprawidłowy, sprawdź kolejność wyprowadzeń i sieci zasilające.

Rysunki przechowują wersję każdego modelu, przypisane wyprowadzenia i ustawienia parametrów, a także jedną zapisaną kopię każdego wskazanego pakietu. Zapisz rysunek, aby udostępnić układ i jego definicje modeli. Modele XSPICE dostępne tylko w wersji Desktop wymagają silnika Desktop do uruchomienia. **Generate Spice NetList** osadza odwołane definicje dołączonych modeli w wyniku SPICE. Zobacz [Modele SPICE i wynikowa lista węzłów](../SPICE-output/#inspect-and-export-a-spice-netlist), aby poznać opcje eksportu i różnicę między zestawem danych do symulacji a rysunkiem.

## Zawartość i źródła katalogu
{: #catalog-contents-and-sources}

TinyCAD Web zawiera 97 modeli w katalogu. Aplikacja Desktop dodaje trzy definicje wymagające natywnego XSPICE. Dokładne źródło modelu znajdziesz, wybierając odnośnik w jego szczegółach. TinyCAD dostarcza informacje licencyjne wraz z pakietami; są one również dostępne w sekcji **About TinyCAD**.

| Pakiet | Modele | Przykłady |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Idealne rezystory, kondensatory i cewki indukcyjne, źródła niezależne, szablony potencjometru i transformatora, półprzewodniki ogólnego przeznaczenia, 741 i rezonatory |
| OpenJellyBean | 42 | Tranzystory bipolarne, MOSFET-y, JFET-y, diody sygnałowe i Schottky'ego, diody Zenera, diody LED, kanały i obudowy wzmacniaczy operacyjnych oraz potencjometr |
| circsim | 15 | LM741, żółta dioda LED, LM393, LM339, NE5532, NE555, transoptory, stabilizatory i tranzystory MOSFET mocy |
| Spice_Files | 14 | Ogólne modele diod i diod LED, mostek prostowniczy, transoptory, przełącznik, przekaźnik, kwarc 16 MHz i transformator 10:1 |
| ngspice special models | 1 | Generator przebiegów ICL8038 |
| ngspice special models (Desktop) | 3 | Odwracający przetwornik napięcia LTC1044HV, stabilizator LR8 i pomocniczy wzmacniacz operacyjny |
| SkyWater SKY130 | 1 | Nominalny zintegrowany tranzystor PNP z wyprowadzeniem podłoża |
| GlobalFoundries GF180MCU | 3 | Nominalne kondensatory MIM o pojemności 1,0, 1,5 i 2,0 fF/µm² |
| IHP SG13G2 | 1 | Nominalny zintegrowany tranzystor PNP pnpMPA |

Wpisy odlewni dotyczą wybranych modeli nominalnych. Pełne zestawy procesowe zawierają osobne drzewa modeli, narożniki procesu i konfigurację symulatora. Zobacz [informacje o katalogu](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources), aby zapoznać się z wykazem źródeł, licencjami i zweryfikowanymi alternatywami dla SPICE essentials.

## Zadawanie pytań asystentowi AI w wersji Desktop
{: #ask-the-desktop-ai-assistant}

Gdy wyraźnie poprosisz o pomoc dotyczącą SPICE, [asystent AI w wersji Desktop](../AI-Assistant/) może przeszukać lokalny katalog, sprawdzić tekst modeli i ich źródła oraz zweryfikować przypisanie do symbolu. Może dołączyć model do umieszczonego komponentu albo zapisać model jako domyślny podczas dodawania nowej części do biblioteki. Przed zastąpieniem istniejącego szablonu Custom poprosi o potwierdzenie. Przy zwykłej pracy nad schematem lub symbolem zachowuje dostarczone ustawienia domyślne.

Aby przeprowadzić porównanie bez wprowadzania zmian, spróbuj: „Znajdź dołączony model SPICE dla Q1. Porównaj kolejność jego wyprowadzeń i ograniczenia z zamierzoną częścią. Nie zmieniaj rysunku”.

Aby zlecić edycję, spróbuj: „Dołącz model 2N3904 z pakietu do Q1 po sprawdzeniu przypisania jego fizycznych wyprowadzeń. Pokaż mi źródło i wszelkie założenia”.
