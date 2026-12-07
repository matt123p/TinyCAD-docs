---
layout: default
---
# Dołączone modele SPICE
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[Znajdowanie i dołączanie modeli SPICE za pomocą AI](../AI-Assistant/#find-or-attach-a-spice-model)

Przygotowując układ do symulacji, poproś asystenta TinyCAD o dopasowanie elementów w projekcie do dołączonych modeli SPICE. Może sprawdzić mapowanie wyprowadzeń i dołączyć modele do symboli. Poproś go o oznaczenie elementów, które nadal wymagają modelu.

</aside>

TinyCAD zawiera lokalny katalog modeli SPICE. Użyj dołączonego modelu, aby symulować element za pomocą ngspice, porównywać urządzenia kandydujące lub rozpocząć pracę nad modelem Custom na podstawie znanej, działającej definicji. Modele są dostępne zarówno w TinyCAD Web, jak i w aplikacji Desktop. Selektor działa lokalnie po załadowaniu aplikacji.

## Zacznij od symbolu z przypisanym modelem
{: #start-with-a-modelled-symbol}

Otwórz **Standard → SPICE essentials** w panelu bocznym albo użyj polecenia **Simulation → SPICE components** na pasku narzędzi. Wybierz **More…**, aby przeglądać pełną bibliotekę symboli. Wszystkie 29 symboli SPICE essentials mają dołączony model i wstępnie ustawione mapowanie wyprowadzeń. Większość używa modelu **TinyCAD Basic**. LM358 i LM324 korzystają z kompletnych modeli pakietów OpenJellyBean.

Umieść symbol, zaznacz go na rysunku i otwórz kartę **SPICE** w dolnym panelu **Symbol**. **Bundled** pokazuje powiązany model i jego źródło. Zwykłe pola symbolu, takie jak **Value**, **Wiper** i **Initial Voltage**, nadal sterują modelami TinyCAD Basic, które korzystają z tych pól. Na przykład ustaw **Value** rezystora na `10k`, aby symulować 10 kΩ przy użyciu domyślnego modelu **Ideal resistor**.

![Karta SPICE umieszczonego symbolu pokazuje zaznaczoną opcję Bundled i odnośnik do modelu żółtej diody LED TinyCAD Basic.](/v4/Images/simulation/bundled-spice-properties.png)

Aby wypróbować to w kompletnym układzie, wybierz **Open Example → SPICE tutorial → divider** i zaznacz jeden z rezystorów. Jego karta **SPICE** pokazuje odnośnik **Ideal resistor**. Zmień wartość rezystora, a następnie ponownie uruchom konfigurację punktu pracy z przykładu. Zachowany wynik przedstawia układ sprzed wprowadzenia zmian.

## Wybieranie i dołączanie modelu
{: #choose-and-attach-a-model}

1. Otwórz kartę **SPICE** symbolu. Wybierz **Bundled**, a następnie **Find SPICE model…**.
2. Wpisz numer katalogowy, alias, identyfikator modelu lub rodzinę urządzeń. Wyczyść pole wyszukiwania, aby zobaczyć dostępne opcje dla danego symbolu.
3. Wybierz wiersz. Szczegóły pod tabelą pokazują opis modelu, źródło, kolejność wyprowadzeń i regulowane parametry, jeśli występują. Rozwiń **View SPICE definition**, aby zobaczyć szablon instancji oraz używane karty modelu lub podukłady. Wybierz odnośnik do źródła, aby otworzyć oryginalną definicję albo archiwum nadrzędne i nazwę pliku w archiwum.
4. Sprawdź mapowanie wyprowadzeń i ustaw ewentualne nadpisania parametrów. Wybierz **Select SPICE model**. Na rysunku zmieni to zaznaczone wystąpienie symbolu; zmianę można cofnąć.

![Okno dialogowe Find SPICE model dla żółtej diody LED. Wybrany model circsim pokazuje swoje źródło oraz zweryfikowane numery wyprowadzeń anody i katody.](/v4/Images/simulation/bundled-spice-picker.png)

**Symbole SPICE essentials** wyświetlają tylko modele ze zweryfikowanym mapowaniem dla układu wyprowadzeń danego symbolu. Niektóre symbole mają tylko domyślny model Basic. Na przykład żółta dioda LED oferuje model Basic oraz model żółtej diody LED circsim. Standardowy tranzystor NPN może korzystać z modelu ogólnego albo z alternatywy, takiej jak `2N3904_OJ` OpenJellyBean, z kolektorem, bazą i emiterem przypisanymi już do wyprowadzeń 3, 1 i 2.

**Inne symbole**, w tym starsze wystąpienia bez identyfikatora biblioteki, mogą przeszukiwać pełny katalog dostępny w danej edycji. Sprawdź sugerowane dopasowania i wybierz odrębne fizyczne wyprowadzenie dla każdego zacisku modelu. Uwzględnij wyprowadzenia zasilania, nawet jeśli są ukryte na schemacie. Użyj zweryfikowanego układu wyprowadzeń obudowy symbolu oraz kolejności zacisków modelu. Pozostaw poza mapowaniem fizyczne wyprowadzenia pominięte przez model. Tymczasowy symbol o nieprawidłowej liczbie lub funkcji wyprowadzeń wymaga poprawienia, zanim będzie mógł reprezentować urządzenie.

![Ręczne mapowanie wyprowadzeń dla symbolu 741 z biblioteki niestandardowej; pięć zacisków circsim LM741 przypisano do fizycznych wyprowadzeń 3, 2, 6, 7 i 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

W przykładzie model circsim `LM741` jest przypisany do symbolu 741 za pomocą wyprowadzeń 3 (wejście nieodwracające), 2 (wejście odwracające), 6 (wyjście), 7 (zasilanie dodatnie) i 4 (zasilanie ujemne). Model pomija wyprowadzenia zerowania napięcia niezrównoważenia. W przypadku symbolu bibliotecznego z wieloma częściami TinyCAD udostępnia numery wyprowadzeń wspólne dla części, które będą używać szablonu. Wybierz kompletny model pakietu, gdy symbol i symulacja wymagają uwzględnienia całego pakietu.

Jeśli selektor pokazuje **No models match this search**, wyczyść wyszukiwanie lub spróbuj użyć szerszego terminu. Oznaczony symbol może oferować tylko zweryfikowane opcje. Aby użyć innego modelu, sprawdź układ wyprowadzeń urządzenia i zastosuj odpowiedni [symbol biblioteczny niestandardowy](../Custom-symbol-libraries/) lub definicję Custom.

## Wybieranie odpowiedniego poziomu szczegółowości
{: #choose-the-right-level-of-detail}

| Czego chcesz się dowiedzieć | Od którego modelu zacząć |
| --- | --- |
| Sprawdzić dzielnik, stałą czasową RC lub podstawowe zachowanie układu | Użyj TinyCAD Basic. Modele idealne są przydatne, gdy pasożyty i tolerancje nie mają znaczenia dla rozpatrywanego zagadnienia. |
| Zbadać polaryzację, wzmocnienie, napięcie przewodzenia diody lub przełączanie w przypadku konkretnego elementu | Wyszukaj dokładny element lub udokumentowany odpowiednik. Zapoznaj się z opisem i założeniami modelu przy odpowiednim napięciu, prądzie, temperaturze i częstotliwości. |
| Zbadać zamiennik, gdy dokładny model jest niedostępny | Użyj udokumentowanego zamiennika typu drop-in lub modelu ogólnego dla rodziny urządzeń. Osobno sprawdź funkcje wyprowadzeń obudowy, polaryzację zasilania i zakresy pracy. Zapisz, jakie zachowania są przybliżane. |
| Zbadać ograniczenie, takie jak szum, zakres napięcia wspólnego wejścia, dryft termiczny lub narożnik procesu | Sprawdź, czy model jawnie uwzględnia dane zjawisko. W razie potrzeby użyj odpowiedniego modelu producenta lub procesu jako [definicji Custom](../SPICE-output/#models-templates-and-pin-order). |

Dołączone modele opisują typowe zachowanie. Na przykład model circsim 741 przedstawia nominalne wzmocnienie, pasmo, szybkość narastania, napięcie niezrównoważenia i prąd zasilania. Wykorzystuje stopień wejściowy o wysokiej impedancji. Model żółtej diody LED circsim odwzorowuje zachowanie elektryczne w okolicy dopasowania do 2,10 V przy 20 mA. Strumień świetlny, wartości znamionowe urządzenia i zachowanie w najgorszych warunkach wymagają osobnych danych.

## Ustawianie domyślnego modelu biblioteki lub edytowanie kopii Custom
{: #set-a-library-default-or-edit-a-custom-copy}

- **Dla przyszłych wystąpień**, otwórz edytowalną bibliotekę `.tclib` i wybierz symbol. Otwórz jego kartę **SPICE** i użyj tego samego selektora modeli. Zapisz bibliotekę. Wybrana definicja stanie się domyślna dla przyszłych wystąpień tego wpisu. Istniejące wystąpienia zachowają zapisane definicje.
- **Dla pojedynczego wystąpienia**, zaznacz je na schemacie i zmień jego właściwości **SPICE**. Przydaje się to do porównywania dwóch modeli obok siebie na tym samym rysunku.
- **Aby edytować tekst modelu**, wybierz **Custom** w symbolu z powiązanym modelem. TinyCAD kopiuje szablon instancji i wszystkie wymagane definicje do edytowalnych pól wraz ze zmapowanymi wyprowadzeniami. W przypadku modeli z definicjami lokalna kopia używa nazw przypisanych do danego wystąpienia, dzięki czemu może działać równolegle z oryginalnym modelem dołączonym do aplikacji. W przypadku idealnego rezystora wystarczy sam szablon instancji.

Powrót do **Bundled** przywraca powiązany model. Ponownie przełącz na **Custom**, aby odzyskać wprowadzone zmiany. Wybrany tryb określa używaną definicję, a oba ustawienia są zachowywane po zapisaniu i ponownym otwarciu pliku. **Remove attached model** usuwa powiązanie i przywraca poprzedni szablon, jeśli został zapisany.

Obsługiwany [import SPICE z KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) jest dostępny w sekcji **Custom**. Aby zachować zaimportowaną definicję do przyszłych wystąpień, zaimportuj ją do edytowalnej biblioteki i zapisz ją.

## Uruchamianie, zapisywanie i udostępnianie
{: #run-save-and-share}

1. Połącz zmapowane wyprowadzenia i zasilanie, w tym połączenie z masą SPICE **0**.
2. Utwórz lub otwórz [arkusz symulacji](../Simulation/), wybierz analizę w **Setup** i wybierz **Run**. Aktywne dołączone modele są rozpoznawane automatycznie. Użyj **Setup → SPICE models**, aby dołączyć dodatkowe pliki wymagane przez model Custom.
3. Otwórz **Diagnostics → Generate circuit text**, aby sprawdzić rozwinięte wiersze instancji i odwołania do modeli. Jeśli wynik wygląda nieprawidłowo, sprawdź kolejność wyprowadzeń i sieci zasilania.

Rysunki zachowują rewizję każdego modelu, zmapowane wyprowadzenia i ustawienia parametrów, a także po jednej zapisanej kopii każdego używanego pakietu. Zapisz rysunek, aby udostępnić układ i jego definicje modeli. Modele XSPICE dostępne tylko w wersji Desktop wymagają do uruchomienia silnika Desktop. **Generate Spice NetList** osadza w wyjściu SPICE definicje używanych modeli dołączonych do aplikacji. Zobacz [modele SPICE i generowanie listy połączeń](../SPICE-output/#inspect-and-export-a-spice-netlist), aby poznać opcje eksportu i różnice między plikiem symulacji a rysunkiem.

## Zawartość i źródła katalogu
{: #catalog-contents-and-sources}

TinyCAD Web zawiera 97 modeli katalogowych. Aplikacja Desktop dodaje trzy definicje wymagające natywnego XSPICE. Odnośnik w szczegółach każdego modelu prowadzi do dokładnego źródła modelu. TinyCAD dostarcza wraz z pakietami informacje licencyjne; są one również dostępne w sekcji **About TinyCAD**.

| Pakiet | Modele | Przykłady |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Idealne rezystory, kondensatory i cewki, źródła niezależne, szablony potencjometrów i transformatorów, półprzewodniki ogólnego przeznaczenia, 741 i rezonatory |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diody sygnałowe i Schottky’ego, diody Zenera, diody LED, kanały i pakiety wzmacniaczy operacyjnych oraz potencjometr |
| circsim | 15 | LM741, żółta dioda LED, LM393, LM339, NE5532, NE555, transoptory, stabilizatory i tranzystory mocy MOSFET |
| Spice_Files | 14 | Diody i diody LED ogólnego przeznaczenia, mostek prostowniczy, transoptory, przełącznik, przekaźnik, kryształ 16 MHz i transformator 10:1 |
| ngspice special models | 1 | Generator przebiegów ICL8038 |
| ngspice special models (Desktop) | 3 | Odwracacz napięcia LTC1044HV, stabilizator LR8 i pomocniczy wzmacniacz operacyjny |
| SkyWater SKY130 | 1 | Nominalny zintegrowany tranzystor PNP z wyprowadzeniem podłoża |
| GlobalFoundries GF180MCU | 3 | Nominalne kondensatory MIM o pojemności 1,0, 1,5 i 2,0 fF/µm² |
| IHP SG13G2 | 1 | Nominalny zintegrowany tranzystor PNP pnpMPA |

Wpisy odlewni zawierają wybrane modele nominalne. Pełne zestawy procesowe udostępniają osobne drzewa modeli, narożniki i konfigurację symulatora. Zobacz [dokumentację katalogu](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources), aby poznać wykaz źródeł, licencje i zweryfikowane alternatywy dla SPICE essentials.

## Korzystanie z asystenta AI w aplikacji Desktop
{: #ask-the-desktop-ai-assistant}

Gdy wyraźnie poprosisz o pomoc dotyczącą SPICE, [asystent AI aplikacji Desktop](../AI-Assistant/) może przeszukać lokalny katalog, sprawdzić tekst i źródła modelu oraz zweryfikować mapowanie do symbolu. Może dołączyć model do umieszczonego elementu lub zapisać model jako domyślny podczas dodawania nowej części bibliotecznej. Przed zastąpieniem istniejącego szablonu Custom zapyta o zgodę. W przypadku zwykłej pracy nad schematem lub symbolem zachowuje dostarczone ustawienia domyślne.

Aby porównać modele bez wprowadzania zmian, spróbuj polecenia: „Znajdź dołączony model SPICE dla Q1. Porównaj jego kolejność wyprowadzeń i ograniczenia z zamierzonym elementem. Pozostaw rysunek bez zmian.”

Aby poprosić o wprowadzenie zmiany, spróbuj polecenia: „Dołącz model 2N3904 z pakietu do Q1 po sprawdzeniu mapowania jego fizycznych wyprowadzeń. Pokaż źródło i wszelkie założenia.”
