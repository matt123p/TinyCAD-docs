---
layout: default
---
# Twórz i sprawdzaj projekty za pomocą AI
{: #create-and-inspect-designs-with-ai}

[Połącz dostawcę](../AI-Setup/) w TinyCAD Desktop. Otwórz rysunek lub bibliotekę, które chcesz zmienić. Przy pierwszej próbie zapisz kopię roboczą i poproś asystenta o opisanie obwodu przed jego edycją.

## Korzystanie z asystenta podczas rysowania
{: #use-the-assistant-while-drawing}

Wpisz prośbę w polu wiadomości i kliknij **Send (Wyślij)** lub naciśnij **Enter**. Użyj **Shift+Enter**, aby przejść do nowego wiersza. Zacznij od ograniczonego zadania, sprawdź wynik, a następnie poproś o kolejną zmianę.

![Połączony panel czatu z przykładową prośbą gotową do wysłania](../Images/ai-assistant/chat-ready.png)

Określ dokładnie arkusz docelowy, oznaczenia, wartości i połączenia. „Połącz górny zacisk R2 z OUT na arkuszu Control” łatwiej sprawdzić niż „napraw przewód”. Określ, co ma pozostać bez zmian podczas rozbudowy istniejącego obwodu.

Asystent może sprawdzać niezapisane treści edytora. Po sprawdzeniu jego pracy zapisz rysunek lub bibliotekę w zwykły sposób. Rysunki zawierają osadzone symbole; definicje wielokrotnego użytku zapisuj w bibliotece niestandardowej, jeśli chcesz używać ich ponownie w innych projektach.

**Working (Praca)** grupuje aktywność narzędzi i aktualizacje pośrednie w zwijanym wierszu. Otwórz go, aby zobaczyć szczegóły postępu, wyniki narzędzi i obrazy sprawdzone przez model. Odpowiedź końcowa jest wyświetlana osobno. Jeśli połączenie na to pozwala, asystent może pokazywać podsumowania rozumowania dostarczone przez dostawcę; nie jest to ustawienie ujawniające każdy wewnętrzny etap rozumowania.

Użyj **Stop (Zatrzymaj)**, aby anulować bieżące żądanie. Zmiany już zastosowane pozostaną w dokumencie. Polecenia **Undo (Cofnij)** i **Redo (Ponów)** działają w przypadku edycji AI tak samo jak przy zwykłej edycji; żądanie wieloetapowe może wprowadzić kilka zmian, które można cofnąć. Jeśli edytujesz rysunek podczas pracy asystenta, późniejszy zapis może zostać odrzucony, ponieważ jego źródło jest nieaktualne. Poproś asystenta o ponowne odczytanie rysunku i kontynuowanie.

Ikona **New chat (Nowy czat)** w nagłówku czyści rozmowę, wersję roboczą i załączniki. Nie cofa zmian w rysunku. Zmiana modelu zachowuje rozmowę; połączenie z innym dostawcą lub użycie innego klucza rozpoczyna nowy czat.

### Dołączanie kart katalogowych i obrazów obwodów
{: #attach-datasheets-and-circuit-images}

Użyj opcji **Import PDF/image (Importuj PDF/obraz)** obok elementów sterujących wiadomością, aby dołączyć pliki PDF, PNG, JPEG lub WebP. Możesz dołączyć maksymalnie **sześć plików o łącznym rozmiarze 10 MiB**; obowiązują również limity dostawcy. Podaj dokładny wariant komponentu, obudowę i odpowiednie strony PDF oraz zaznacz, czy schemat wyprowadzeń przedstawia widok z góry, czy z dołu.

W przypadku zgodnych punktów końcowych i Ollama opcja **PDF pages (Strony PDF)** pozwala wybrać strony do lokalnego renderowania, na przykład `1-4,12`; pozostaw pole puste, aby użyć wszystkich stron w granicach limitu konwersji wynoszącego 20 stron. Wybierz mniej stron, jeśli przekonwertowane obrazy przekraczają 10 MiB. ChatGPT/OpenAI, Claude i Gemini otrzymują pliki PDF bezpośrednio. Możliwość odczytywania schematów zależy również od wybranego modelu.

Wyszukiwanie w publicznej bibliotece symboli TinyCAD jest dostępne niezależnie od ogólnego przeglądania sieci. Natywne wyszukiwanie w sieci jest dostępne dla kwalifikujących się połączeń **Sign in with ChatGPT (Zaloguj się przez ChatGPT)**, gdy zezwalają na nie zasady modelu/konta; cytowania są wyświetlane jako łącza w odpowiedzi. Połączenia przy użyciu klucza API i pozostali dostawcy nie uzyskują obecnie ogólnego wyszukiwania w sieci za pośrednictwem TinyCAD. Dołącz kartę katalogową lub odpowiedni obraz, gdy asystent nie może otworzyć witryny producenta.

## Przykładowe polecenia
{: #example-prompts}

Użyj ich jako punktów wyjścia. Zastąp komponent, obudowę, numery wyprowadzeń i wymagania dotyczące zasilania danymi dotyczącymi Twojego projektu.

### Tworzenie symbolu na podstawie karty katalogowej
{: #create-a-symbol-from-a-datasheet}

1. Otwórz rysunek w TinyCAD Desktop i wybierz **Chat (Czat)**. Aby utworzyć definicję wielokrotnego użytku, zamiast tego [otwórz bibliotekę do edycji](../Custom-symbol-libraries/).
2. Użyj opcji **Import PDF/image (Importuj PDF/obraz)**, aby [dołączyć kartę katalogową](#attach-datasheets-and-circuit-images). Podaj dokładny numer części, obudowę i stronę ze schematem wyprowadzeń.
3. Poproś o edytowalny symbol. Na przykład wypróbuj poniższe polecenie w rysunku.

> Utwórz kompaktowy symbol NE555P w 8-pinowej obudowie PDIP na podstawie tej karty katalogowej. Sprawdź numery wszystkich fizycznych wyprowadzeń, ich nazwy i typy elektryczne. Najpierw wyszukaj istniejące symbole. Umieść wyprowadzenia zasilania u góry, a masę na dole, zweryfikuj symbol i umieść go na tym rysunku, gotowego do podłączenia przewodami. Wskaż wszystko, czego nie możesz zweryfikować.

Porównaj każdy numer wyprowadzenia, nazwę i typ elektryczny ze schematem obudowy. Sprawdź orientację rysunku i ewentualne wyprowadzenia zasilania. [Popraw wyprowadzenia](../Symbol-pins/), jeśli to konieczne, a następnie zapisz rysunek lub bibliotekę.

W przypadku fizycznego modułu wypróbuj poniższe polecenie.

> Korzystając z dołączonego schematu wyprowadzeń tej konkretnej wersji płytki czujnika, utwórz edytowalny symbol przedstawiający obrys PCB i opisane styki złącza w ich fizycznej kolejności. Symbol powinien być na tyle kompaktowy, aby zmieścił się na planie połączeń A4. Umieść punkty połączeń na polach złącza i użyj małej ikony temperatury do oznaczenia jego funkcji.

### Tworzenie biblioteki wielokrotnego użytku
{: #build-a-reusable-library}

Najpierw utwórz bibliotekę niestandardową `.tclib` lub otwórz ją do edycji:

> Dodaj małą bibliotekę jednokrotnych komponentów interfejsu: PC817 w obudowie DIP-4, ULN2003A w obudowie DIP-16 oraz złącze zaciskowe 4-drożne o rastrze 2.54 mm. W przypadku map wyprowadzeń układów scalonych użyj dołączonych kart katalogowych. Nadaj każdemu komponentowi czytelną nazwę, opis i prefiks oznaczenia, zweryfikuj go i dodaj do tej otwartej biblioteki. Zachowaj aktualnie edytowany przeze mnie symbol.

Po sprawdzeniu pierwszej partii kontynuuj, tworząc kolejną. Zapisz `.tclib` w zwykły sposób albo wyraźnie poproś o bibliotekę do pobrania, jeśli tego właśnie potrzebujesz.

### Tworzenie kompletnego obwodu
{: #create-a-complete-circuit}

> Na bieżącym arkuszu narysuj astabilny generator NE555 zasilany napięciem 5 V, wykorzystujący układ w obudowie PDIP-8. Uzyskaj częstotliwość około 1 Hz. Uwzględnij rezystory i kondensator układu czasowego, połączenie RESET, kondensator wyprowadzenia sterującego, odsprzęganie zasilania oraz diodę LED na wyjściu z rezystorem ograniczającym prąd. Wyjaśnij obliczony czas, sprawdź fizyczne połączenia wyprowadzeń i uporządkuj układ. Wymień założenia i wszelkie nierozwiązane problemy dotyczące reguł projektowych.

Prośba dotyczy edytowalnego projektu i obliczeń. Aby ustalić zachowanie symulowane, sprawdź modele i samodzielnie użyj funkcji [Simulation (Symulacja)](../Simulation/); pewne siebie wyjaśnienie AI nie jest zarejestrowanym przebiegiem symulacji.

### Generowanie bloku obwodu
{: #generate-a-circuit-block}

Otwórz arkusz docelowy w TinyCAD Desktop i wybierz **Chat (Czat)**. Podaj asystentowi lokalizację, nazwy sygnałów i listę elementów, których nie może zmieniać. Na przykład na pustym arkuszu wypróbuj poniższe polecenie.

> Narysuj filtr dolnoprzepustowy RC z rezystorem szeregowym 1 kΩ między IN a OUT i kondensatorem 100 nF między OUT a RETURN. Dodaj etykiety sieci do wszystkich trzech połączeń. Użyj edytowalnych komponentów i przewodów. Pokaż, które wyprowadzenia łączą się z OUT.

[Sprawdź OUT w widoku Netlist](../Netlist-Editor/). Powinno łączyć jedno wyprowadzenie rezystora z jednym wyprowadzeniem kondensatora. Na istniejącym arkuszu sprawdź, czy nie użyto już [nazw etykiet](../Labels/), zanim zaakceptujesz edycję. Użyj **Undo (Cofnij)**, jeśli blok został połączony z niepowiązanym sygnałem.

### Tworzenie podbloku wielokrotnego użytku
{: #create-a-reusable-sub-block}

1. W [trybie Project](../Projects/) wybierz **Files → New File → Schematic (.dsn)**. Zapisz nowy rysunek jako **Filter.dsn** i pozostaw aktywny jego zwykły arkusz schematu.
2. Otwórz **Chat (Czat)** w tym rysunku. Użyj [powyższego polecenia dotyczącego filtra](#generate-a-circuit-block) albo opisz własny podblok i podaj nazwy wszystkich połączeń wymaganych przez nadrzędny schemat. Sprawdź wynik i zapisz schemat podrzędny.
3. W sekcji **Hierarchy (Hierarchia)** wybierz **+** obok **Child Design files**, aby [dodać symbol hierarchiczny](../Hierarchical-Designs/#create-a-child-drawing). Narysuj jego obrys i dodaj wyprowadzenia o nazwach **IN**, **OUT** i **RETURN**, dokładnie odpowiadających etykietom schematu podrzędnego. Zapisz ponownie.
4. Otwórz schemat nadrzędny, [umieść schemat podrzędny](../Hierarchical-Designs/#place-the-child-in-a-parent) i połącz jego wyprowadzenia przewodami. W razie potrzeby umieść drugą kopię. Uruchom [Design Rules Check (Sprawdzanie reguł projektowych)](../Design-Rules-Check/) w schemacie nadrzędnym i usuń wszystkie niedopasowane porty.

Każda kopia korzysta z tego samego rysunku podrzędnego. Edycja filtra zmienia każdą instancję. Aby zagnieździć filtr w innym bloku, umieść go na rysunku tego bloku i udostępnij połączenia wymagane przez kolejny schemat nadrzędny.

### Wyszukiwanie lub dołączanie modelu SPICE
{: #find-or-attach-a-spice-model}

Otwórz rysunek w TinyCAD Desktop i wybierz **Chat (Czat)**. Podaj nazwę komponentu, obudowę i zachowanie, które chcesz sprawdzić. Asystent może przeszukać [dołączony katalog SPICE](../Bundled-SPICE-Models/) bez dostępu do sieci.

> Znajdź dołączony model SPICE dla Q1, tranzystora 2N3904. Pokaż źródło, kolejność zacisków i proponowane przyporządkowanie do wyprowadzeń symbolu. Jeśli nie ma dokładnie dopasowanego modelu, wyjaśnij, jakie zachowanie może przybliżać alternatywa i czego nie pozwala zweryfikować. Nie zmieniaj rysunku.

1. Porównaj proponowany model z kartą katalogową producenta dla dokładnej części i obudowy. Sprawdź kolejność zacisków względem fizycznych numerów wyprowadzeń, w tym wyprowadzeń zasilania.
2. Poproś asystenta o rozróżnienie wartości zaczerpniętych z modelu lub karty katalogowej od założeń. W przypadku próbnej symulacji poproś o zakres wiarygodnych wartości i uzasadnienie każdego oszacowania.
3. Po zweryfikowaniu przyporządkowania poproś asystenta o dołączenie modelu do Q1. W przypadku komponentu bibliotecznego wielokrotnego użytku możesz poprosić o zapisanie dołączonego modelu lub modelu Custom jako domyślnego.
4. [Uruchom symulację](../Prepare-simulation/) i zmieniaj niepewne wartości. Jeśli wniosek się zmieni, przed użyciem uzyskaj lepsze dane.

**AI może się mylić. Nie polegaj na AI w przypadku krytycznych projektów obwodów.**
{: .manual-ai-warning}

### Sprawdzanie założeń XSPICE
{: #check-xspice-assumptions}

W TinyCAD Desktop otwórz **File → Open Example → XSPICE and digital tutorial → logic-hazard**. Zapisz kopię, otwórz **Chat (Czat)** i zapytaj o czasy propagacji w obu ścieżkach.

> Wyjaśnij, dlaczego na wyjściu może pojawić się impuls, mimo że ustalony wynik logiczny wynosi zero. Wskaż opóźnienia bramek określone w modelu. Przewidź, co może się zmienić, jeśli zmniejszę opóźnienie inwertera o połowę. Oznacz wszystkie założenia i nie zmieniaj rysunku.

[Uruchom oryginalny przykład](../XSPICE-Tutorial-03/) i zmierz impuls. Zmień opóźnienie inwertera w kopii, uruchom ponownie i porównaj przebiegi. W obwodzie mieszanym sprawdź również [progi i poziomy wyjściowe mostka](../XSPICE/#analogue-and-digital-nodes). Proś o wartości szacunkowe tylko wtedy, gdy brakuje danych, i pozostaw nieznane stany logiczne widoczne.

**AI może się mylić. Nie polegaj na AI w przypadku krytycznych projektów obwodów.**
{: .manual-ai-warning}

Zweryfikuj model i czasy na podstawie niezależnych specyfikacji i pomiarów. Symulacja może odtworzyć założenia modelu, nawet jeśli założenia te nie odzwierciedlają prawidłowo sprzętu.

### Dodawanie elementów bez ponownego rysowania obwodu
{: #add-parts-without-redrawing-the-circuit}

> Dodaj kondensator odsprzęgający 100 nF między zasilaniem U1 a masą, w pobliżu U1. Przed podłączeniem zidentyfikuj rzeczywiste wyprowadzenia zasilania. Pozostaw resztę obwodu, oznaczenia i wartości bez zmian, a następnie sprawdź zmienione sieci.

> Dodaj opisane złącze 4-stykowe dla +3V3, GND, SDA i SCL na arkuszu Sensors. Połącz SDA i SCL z istniejącymi opisanymi sieciami. Wykorzystaj istniejące rezystory podciągające, jeśli są obecne, i przed dodaniem jakichkolwiek elementów powiedz mi, czy potrzebne są dodatkowe rezystory podciągające.

### Odtwarzanie załączonego schematu
{: #reconstruct-an-attached-diagram}

> Odtwórz obwód ze strony 3 dołączonego pliku PDF jako edytowalne komponenty i przewody TinyCAD na nowym arkuszu. Zachowaj pokazane wartości i etykiety. Jeśli wartości są nieczytelne lub skrzyżowania przewodów niejednoznaczne, zapytaj zamiast zgadywać. Porównaj odtworzone sieci z obrazem i uporządkuj gotowy arkusz.

### Objaśnianie, sprawdzanie lub ulepszanie istniejącego rysunku
{: #explain-inspect-or-improve-an-existing-drawing}

> Wyjaśnij ścieżkę sygnału od J1 do U2 i wymień elementy oraz fizyczne wyprowadzenia połączone z OUT. Nie zmieniaj rysunku.

> Sprawdź bieżący rysunek pod kątem niepodłączonych wymaganych wyprowadzeń, sprzecznych wyjść i niespójnych etykiet zasilania. W przypadku każdego problemu podaj arkusz i oznaczenie oraz zaproponuj zmiany przed ich wprowadzeniem.

> Uporządkuj tylko blok sterownika silnika wokół U3 i J4. Zachowaj jego połączenia i wartości bez zmian, a blok wejścia zasilania pozostaw na miejscu.

### Wyszukiwanie części do zestawienia materiałowego
{: #research-parts-for-a-bill-of-materials}

1. Otwórz schemat w TinyCAD Desktop i wybierz **Chat (Czat)**. Aby uzyskać aktualne ceny, użyj połączenia [Sign in with ChatGPT](../AI-Setup/#use-a-chatgpt-account) z dostępnym wyszukiwaniem w sieci. W przypadku innych połączeń [dołącz ofertę dostawcy](#attach-datasheets-and-circuit-images) lub wklej szczegóły oferty.
2. Podaj dostawcę, ilość i walutę. Poproś o krótką listę propozycji przed zmianą jakichkolwiek pól.

    > Wyszukaj R1 i R2 u dostawcy [nazwa dostawcy] dla partii 25 płytek. Sprawdź rezystancję, tolerancję, moc znamionową i obudowę. Podaj numer części producenta, SKU dostawcy, łącze do produktu i cenę jednostkową w GBP dla wymaganej ilości. Zwróć uwagę na minimalną wielkość zamówienia i niepewne dopasowania. Na razie nie zmieniaj rysunku.

3. Sprawdź oferty i ceny. Poinformuj asystenta, których dopasowań użyć. Na przykład po zatwierdzeniu R1 wyślij następującą prośbę uzupełniającą.

    > Zaktualizuj wyłącznie R1, wpisując zatwierdzone dane w polach Manufacturer Part Number, Vendor, SKU, Web Link i Price. Wpisz dziesiętną cenę jednostkową bez symbolu waluty. Umieść próg ilościowy w polu Purchasing Notes. Pozostaw niezweryfikowane pola puste.

4. Sprawdź [atrybuty zakupowe](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) i zapisz schemat. W projekcie powtórz te czynności dla części w połączonych rysunkach, a następnie otwórz schemat nadrzędny.
5. Wybierz **Tools → Bill of Materials**. Uwzględnij **Quantity**, **SKU**, **Unit Cost** i **Total Cost**, a następnie [wygeneruj i zapisz BOM](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Porównaj ilości z zamówieniem i sprawdź, czy nie brakuje cen.

BOM zlicza części w projekcie. Próg cenowy dla 25 płytek zmienia wprowadzaną cenę jednostkową. Nie mnoży ilości na rysunku przez 25.

## Sprawdzanie edycji
{: #review-an-edit}

[Sprawdź połączenia](../Checking/), porównaj numery wyprowadzeń z oryginalną kartą katalogową i ponownie uruchom odpowiednie symulacje. Użyj **Undo (Cofnij)**, aby wycofać niechciane zmiany. Gdy wszystko będzie gotowe, zapisz rysunek lub bibliotekę.
