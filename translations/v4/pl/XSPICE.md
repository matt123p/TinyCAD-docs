---
layout: default
---
# Symulowanie układów cyfrowych
{: #simulate-digital-circuits}
{: #simulate-digital-and-mixed-signal-circuits}

Użyj XSPICE w TinyCAD Desktop, aby testować bramki logiczne, zegary i układy łączące sygnały analogowe i cyfrowe.

## Uruchom przykład cyfrowy
{: #run-a-digital-example}
{: #run-the-digital-course}

1. Wybierz **File → Open Example → XSPICE and digital tutorial**.
2. Otwórz **logic-hazard** i wybierz jego arkusz Simulation.
3. Wybierz **Run**. Porównaj impuls wyjściowy z [przykładem przebiegów czasowych](../XSPICE-Tutorial-03/).

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Sprawdź założenia przyjęte w modelu cyfrowym**

Poproś asystenta o wskazanie opóźnień bramek i progów mostków w modelu. Jeśli brakuje danych, poproś o wyraźnie oznaczone wartości szacunkowe, a następnie ponownie uruchom symulację układu z innymi wartościami.

**AI może się mylić. Nie polegaj na AI przy projektowaniu krytycznych układów.**
{: .manual-ai-warning}

[Połącz z asystentem AI](../AI-Setup/)
[Sprawdź założenia XSPICE](../AI-Tasks/#check-xspice-assumptions)

</aside>

**Korzystasz z przeglądarki?** Możesz wyświetlić zapisane wyniki XSPICE. Aby uruchomić nową symulację XSPICE, otwórz rysunek w Desktop.

## Wybierz odpowiedni model logiczny
{: #choose-the-right-logic-model}

| Podejście | Zasada działania | Zastosowanie |
| --- | --- | --- |
| Wbudowane **Digital logic** i **Functional blocks** | Przenośne analogowe behawioralne modele SPICE ze skonfigurowanymi zasilaniami i progami | Badania systemowe w przeglądarce i Desktop |
| Symbole/modele z samouczka XSPICE | Logika sterowana zdarzeniami, opóźnienia, pamięć i jawne mostki analogowo-cyfrowe | Natywna symulacja mieszanych sygnałów w Desktop |

Zatem bramki o podobnym wyglądzie mogą opierać się na różnych założeniach modelowania. Nie zastępuj jednego modelu drugim wyłącznie ze względu na wygląd. Żadne z tych podejść nie sprawia, że obraz płytki ESP32, Raspberry Pi lub Arduino wykonuje firmware. Integracja TinyCAD nie jest uniwersalnym środowiskiem do uruchamiania kodu HDL ani oprogramowania wbudowanego.

## Węzły analogowe i cyfrowe
{: #analogue-and-digital-nodes}

Węzły analogowe przenoszą napięcia/prądy o wartościach ciągłych. Węzły zdarzeń cyfrowych przenoszą stany. **Mostek ADC** stosuje progi, aby przekształcić wejście analogowe w stany cyfrowe; **mostek DAC** przekształca stan cyfrowy z powrotem na analogowy poziom wyjściowy. Mostki te opisują konwersję między domenami symulatora, a niekoniecznie kompletny fizyczny przetwornik ADC/DAC.

Sprawdź progi, poziomy zasilania i obciążenie wyjścia. Napięcie mieszczące się między prawidłowymi progami logicznymi może dać nieznany stan. Stan pamięci może pozostać nieznany, dopóki warunki zegara/resetu go nie ustalą. Nieznany stan jest użyteczną informacją diagnostyczną; zastąpienie go przyjętym 0 może ukryć rzeczywisty problem z synchronizacją czasową lub inicjalizacją.

Opóźnienie propagacji sprawia, że czas ma znaczenie. Bramki o różnych opóźnieniach ścieżek mogą powodować hazard, nawet jeśli statyczna tabela prawdy wygląda poprawnie. Wybierz maksymalny krok analizy przebiegów przejściowych, który pozwoli odwzorować odpowiedź analogową i mierzone czasy. Nie wyciągaj wniosków o opóźnieniu zdarzenia wyłącznie na podstawie wykresu o zbyt małej rozdzielczości.

## Zapoznaj się z kursem cyfrowym
{: #explore-the-digital-course}

[Samouczek XSPICE składający się z sześciu rozdziałów](../XSPICE-Tutorial/) obejmuje mostki i pierwsze uruchomienie, bramki i tabele prawdy, hazardy, przerzutniki, liczniki oraz filtrowanie mieszanych sygnałów. Zawiera schematy układów, wykresy solvera i materiały do pobrania.

Użyj **View → View Explanation**, aby wyświetlić notatki do lekcji. Każdy przykład zawiera modele kodowe i zapisany przebieg symulacji. Zapisz kopię przed zmianą progów, opóźnień, resetu lub czasu zegara.

## Dokumentacja źródłowa
{: #upstream-reference}

XSPICE rozszerza ngspice o modele kodowe i system symulacji sterowany zdarzeniami, skoordynowany z solverem analogowym. Jest przydatny do symulacji bramek, zegarów, pamięci i układów mieszanych analogowo-cyfrowych. Architekturę projektu źródłowego opisuje oficjalny [przegląd XSPICE](https://ngspice.sourceforge.io/xspice.html).

Skorzystaj z oficjalnej [dokumentacji ngspice i podręcznika](https://ngspice.sourceforge.io/docs.html), aby poznać składnię modeli kodowych i obsługiwane porty. [XSPICE HOWTO](https://ngspice.sourceforge.io/xspicehowto.html) omawia tworzenie modeli kodowych, a [korzystanie z XSPICE](https://ngspice.sourceforge.io/xspiceusage.html) zawiera dodatkowe przykłady i informacje. Materiały te opisują ngspice jako całość. TinyCAD korzysta z dołączonych modułów natywnych; nie wczytuje dowolnych, skompilowanych modeli kodowych dostarczonych przez użytkownika jako załącznik do rysunku.
