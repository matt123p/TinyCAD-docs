---
layout: default
---
# Przeglądaj dołączone biblioteki
{: #explore-the-supplied-libraries}

Dołączone biblioteki to zbiory gotowych do umieszczenia symboli dostarczanych z TinyCAD zarówno w przeglądarce, jak i w aplikacji Desktop. Obejmują one układy wyposażenia oraz obwody elektroniczne. Można z nich korzystać bez logowania, pobierania pliku biblioteki ani konfigurowania folderu bibliotek.

## Znajdowanie i umieszczanie komponentu
{: #find-and-place-a-component}

1. Otwórz panel bibliotek po lewej stronie. Jeśli jest zwinięty, użyj przycisku rozwijania.
2. Wybierz **Standard**. **Online** przeszukuje kolekcję online, a **My Libraries** zawiera własne pliki bibliotek.
3. Użyj opcji **Choose a standard library**, aby wybrać kolekcję. TinyCAD ładuje jedną bibliotekę standardową naraz i zapamiętuje wybrany zestaw na tym urządzeniu.
4. Przeglądaj listę lub wpisz nazwę bądź opis w polu **Search libraries...**. Każdy wynik zawiera podgląd grafiki. Wybierz wynik, aby zobaczyć większy podgląd i opis.
5. Przeciągnij podgląd komponentu na rysunek. Umieść go na siatce; po zakończeniu umieszczania kopii naciśnij **Escape** lub kliknij prawym przyciskiem myszy.

Zmiana wybranej biblioteki nie usuwa już umieszczonych komponentów. Ich definicje są osadzone w rysunku, więc osoba otwierająca plik nie musi ładować tych samych bibliotek. Biblioteki standardowe są tylko do odczytu; jeśli chcesz utrzymywać własne definicje symboli, skorzystaj z [bibliotek niestandardowych](../Custom-symbol-libraries/).

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Wybierz dołączoną bibliotekę, wyszukaj przełącznik ośmioportowy i przeciągnij go na rysunek." %}

## Biblioteki wyposażenia i układów
{: #equipment-and-layout-libraries}

Biblioteki te przedstawiają fizyczne rozmieszczenie wyposażenia, płytek, zacisków i gniazd. Pomagają wyjaśnić **co z czym jest połączone**. Nie zawierają wykonywalnego oprogramowania sprzętowego, symulacji mechanicznej ani modeli SPICE.

| Biblioteka | Zawartość | Typowe zastosowanie |
| --- | --- | --- |
| **Układy sieciowe** — 47 symboli | Routery konsumenckie, przełączniki i punkty dostępowe; dopasowane przełączniki, routery, zapory sieciowe, panele krosowe i zaślepki do szaf 19-calowych | Okablowanie biurowe, sieci domowe i plany szaf |
| **Procesory wbudowane i inteligentny dom** — 44 symbole | Dziesięć płytek sterowników, 26 modułów czujników/elementów wykonawczych i osiem wyświetlaczy | Prototypowanie stacji czujnikowej, automatyki domowej lub projektu wbudowanego |
| **Audio i muzyka** — 99 symboli | Mikrofony, miksery, interfejsy, instrumenty, MIDI, komputery, złącza, słuchawki, głośniki, wzmacniacze i wyposażenie sceniczne | Koncerty, studia, podcasty, nagrania domowe, kościoły i szkoły |
| **Testowanie i pomiary** — 78 symboli | Zasilacze, obciążenia, oscyloskopy, mierniki, przyrządy RF, sondy, akwizycja danych, grzałki, przekaźniki, elementy sterujące, pompy i wyposażenie stanowiskowe | Połączenia laboratoryjne i układy eksperymentalne |
| **Silniki i ruch** — 66 symboli | Silniki DC i bezszczotkowe, krokowe, serwomechanizmy, płytki sterowników, enkodery, wyłączniki krańcowe, solenoidy, siłowniki elektryczne/pneumatyczne i części mechaniczne | Robotyka, automatyka i okablowanie układów sterowania ruchem |
| **Energia słoneczna i akumulatory** — 52 symbole | Panele, zespoły paneli, falowniki, akumulatory, ładowarki EV, urządzenia rezerwowe, zabezpieczenia, monitorowanie i odbiorniki domowe | Koncepcyjny domowy system energetyczny oraz jego połączenia zasilania i sterowania |

### Układy sieciowe
{: #network-layout}

Punkty przyłączeniowe Ethernet znajdują się pośrodku gniazd. Jeden punkt reprezentuje **cały kabel**, a nie osiem pojedynczych żył Ethernet. Przełączniki biurkowe obejmują 4, 5, 8, 16 i 24 porty miedziane, w tym warianty PoE oraz mieszane miedziano-światłowodowe. Układy szaf obejmują konfiguracje 8/16/24/48-portowe z dwoma lub czterema uplinkami SFP+ w klatkach, a także dodatkowe ogólne układy planistyczne z 10 i 32 portami miedzianymi. Należy traktować je jako dostępne warianty symboli, a nie twierdzenie, że wszystkie układy są równie powszechne. Aby wybrać potrzebną liczbę portów i konfigurację uplinków, sprawdź nazwę symbolu i opisy na panelu przednim.

Panele 19-calowe 1U mają wspólny rozmiar. Zachowaj domyślną skalę i układaj je pionowo co **120 jednostek rysunku**, aby utworzyć szafę. [Przykład małej sieci biurowej](../Bundled-Examples/#equipment-and-layout-examples) pokazuje cztery dopasowane panele oraz dłuższe trasy do punktu dostępowego i przełącznika biurkowego. Prowadź każdy przewód krosowy do punktu przyłączeniowego gniazda; grafika panelu nie łączy automatycznie różnych gniazd wewnętrznie.

### Procesory wbudowane i inteligentny dom
{: #embedded-processors-and-smart-home}

Płytki sterowników obejmują ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 oraz warianty Arduino Uno/Nano/Mega. Moduły czujników obejmują czujniki temperatury, wilgotności, światła, ciśnienia, dotyku i pasywnej podczerwieni, a także urządzenia wyjściowe, takie jak brzęczyki. Płytka PCB, pola wyprowadzeń i oznaczenia pinów pozostają widoczne; mała ikona funkcji identyfikuje czujnik zamiast anonimowego prostokąta układu scalonego.

Opcje wyświetlaczy obejmują I2C LCD1602 i OLED 128×64, wyświetlacz LCD SPI Waveshare 1.8 cala i pojemnościowy dotykowy LCD 2.8 cala, dotykowy wyświetlacz UART Nextion 2.8 cala oraz zespoły wyświetlaczy e-paper Waveshare 2.13/2.9/4.2 cala. Każdy symbol przedstawia dwa widoki **jednego urządzenia**: powierzchnię ekranu po lewej i styki z tyłu/wyprowadzenia po prawej. Punktami przyłączeniowymi są wyłącznie styki z tyłu. Powielone złącza mogą udostępniać te same sygnały sprzętowe; nie są dodatkowymi niezależnymi kanałami. Kieruj się oznaczeniami i nazwą rewizji.

Przed podłączeniem sprawdź oznaczoną rewizję płytki. W przypadku złączy Raspberry Pi **numery pinów fizycznych i nazwy GPIO BCM to różne systemy numeracji**. Położenie pinów na płytce pomaga przy tworzeniu schematu połączeń, ale grafika nie jest footprintem PCB ani rysunkiem produkcyjnym. Należy nadal sprawdzić szyny zasilające, poziomy logiczne, limity prądowe i rezystory podciągające w dokumentacji konkretnego modułu.

### Połączenia audio, laboratoryjne i ruchowe
{: #audio-laboratory-and-motion-connections}

Na schematach audio większość gniazd reprezentuje całe kable. Opisuj trasy mikrofonowe, liniowe, głośnikowe, słuchawkowe i MIDI, aby jasno określić ich przeznaczenie. Narysowane złącze nie potwierdza zgodności poziomów sygnałów, symetrycznego okablowania ani wymagań dotyczących zasilania fantomowego dwóch urządzeń.

Symbole laboratoryjne i ruchowe rozróżniają pojedyncze przewody elektryczne, kompletne kable i przewody do cieczy. Na przykład połączenia BNC/USB reprezentują kable, natomiast zaciski zasilania, logiki i silnika sterownika silnika są oddzielnymi przewodami. Części wyłącznie mechaniczne mogą nie mieć zacisków elektrycznych. Zamiast zakładać, że każdy widoczny element jest połączeniem, korzystaj z oznaczeń pinów i opisu symbolu.

**Symbole wyposażenia z biblioteki Testowanie i pomiary są ilustracjami do schematu układu pomiarowego.** W przypadku przyrządów pozyskujących symulowane sygnały użyj opcji **Symulacja → Wyposażenie laboratoryjne**; zobacz [źródła i przyrządy wirtualne](../Simulation-Sources-and-Instruments/).

Symbole solarne reprezentują całe kable lub połączenia logiczne. Opisują architekturę systemu; nie określają poszczególnych zacisków instalacyjnych, parametrów znamionowych kabli ani kompletnego układu zabezpieczeń.

## Biblioteki z modelami symulacyjnymi
{: #libraries-with-simulation-models}

Korzystaj z tych kolekcji, jeśli chcesz [uruchomić symulację obwodu](../Simulation/).

| Biblioteka | Zawartość | Cel modelowania |
| --- | --- | --- |
| **Podstawowe elementy SPICE** — 29 symboli | Elementy bierne, źródła, diody, LED-y, tranzystory, transformator, rezonatory, 741, LM358 i LM324 | Elementy analogowe z [dołączonym modelem i wstępnie ustawionym przypisaniem pinów](../Bundled-SPICE-Models/) |
| **Logika cyfrowa** — 28 symboli | Bramki, liczniki i układy pamięci | Konfigurowalne działanie logiczne zaimplementowane przy użyciu przenośnych analogowych modeli SPICE |
| **Bloki funkcjonalne** — 17 symboli | ADC/DAC, interfejsy komunikacyjne, automaty stanów i programowalne bloki wejścia/wyjścia | Poznawanie zachowania na poziomie systemu bez implementowania kompletnego układu scalonego |
| **Czujniki i interfejsy** — 10 symboli | Modelowane czujniki, punkt testowy, przełącznik analogowy i modulator AM | Powiązanie skonfigurowanego sygnału pobudzającego z wyjściem elektrycznym |

Modele te są przybliżeniami służącymi do badania zachowania. Nie gwarantują parametrów urządzenia konkretnego producenta. Funkcjonalne bloki mikrokontrolerów, PLC ani FPGA nie wykonują oprogramowania sprzętowego ani HDL. Biblioteka **Logika cyfrowa** korzysta z analogowych modeli behawioralnych i może działać w przeglądarce; oddzielny [kurs XSPICE](../XSPICE-Tutorial/) wykorzystuje zdarzeniowy silnik Desktop.

Sprawdź właściwości, jednostki i przypisanie pinów każdego modelu. Modele logiczne mogą mieć ukryte piny zasilania o nazwach **VCC** i **VSS**. Zapewnij odpowiednie sieci zasilające i połącz **VSS** z masą SPICE **0**. Etykieta zawierająca słowo GND sama w sobie nie tworzy węzła 0.

## Jednoznaczne okablowanie
{: #make-wiring-unambiguous}

Pozostaw włączoną siatkę i kończ przewody w rzeczywistych punktach przyłączeniowych. Przewód dotykający niezwiązanego gniazda lub końca innego przewodu może utworzyć połączenie elektryczne. Prowadź trasę z dala od takich punktów; pozornie schludna linia nie wystarczy, aby zagwarantować zamierzoną listę połączeń.

Nieużywane gniazda wyposażenia można pozostawić otwarte. Niektóre komunikaty kontrolera obwodu dotyczące przewodów wchodzących w obrysy fizycznych paneli są w przypadku tych rysunków oczekiwane, ale niezamierzone zwarcia i węzły należy poprawić. Zobacz [Przewody](../Wires/), aby poznać zasady łączności elektrycznej, oraz [Przykłady dołączone z programem](../Bundled-Examples/), aby zapoznać się z opracowanymi układami wykorzystującymi te kolekcje.
