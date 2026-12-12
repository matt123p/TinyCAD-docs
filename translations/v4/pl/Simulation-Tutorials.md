---
layout: default
title: Simulation tutorial downloads and resources
---
# Pobieranie samouczków i zasoby
{: #tutorial-downloads-and-resources}

Na tej stronie znajdziesz nagranie lub konkretny rysunek i odpowiadający mu tekst SPICE. Aby przejść lekcje po kolei, [wybierz kurs](../Tutorial-Start-Here/) i postępuj zgodnie z listą rozdziałów [SPICE](../SPICE-Tutorial/) lub [XSPICE](../XSPICE-Tutorial/).

Wszystkie te przykłady są dołączone do programu. W przeglądarce użyj polecenia **Open Example** (Otwórz przykład), a w wersji Desktop wybierz **File → Open Example** (Plik → Otwórz przykład), wskaż kurs i rysunek, a następnie wybierz **Open Drawing** (Otwórz rysunek). Użyj polecenia **Save As** (Zapisz jako), aby zachować wprowadzone zmiany.

- [Filmy instruktażowe](#video-walkthroughs)
- [Rysunki analogowe i listy węzłów](#analogue-drawing-downloads)
- [Rysunki cyfrowe i listy węzłów](#xspice-drawing-downloads)

## Filmy instruktażowe
{: #video-walkthroughs}

Pięć krótkich filmów pokazuje te czynności, w których najbardziej przydatne jest obejrzenie elementów sterujących.
Filmy przedstawiają TinyCAD w przeglądarce z dołączonym ngspice. Odtwórz je w odtwarzaczu osadzonym w lekcji
lub skorzystaj z tych łączy w przeglądarce Markdown:

| Lekcja | Demonstracja |
| --- | --- |
| 1 | [Otwieranie, uruchamianie i zmiana dzielnika](/v4/videos/simulation-tutorials/spice/first-run.mp4) |
| 3 | [Ustawienia źródła i podgląd przebiegu](/v4/videos/simulation-tutorials/spice/source-settings.mp4) |
| 4 | [Ładowanie obwodu RC, krok czasowy i stała czasowa](/v4/videos/simulation-tutorials/spice/rc-transient.mp4) |
| 5 | [Moduł AC, dB, faza i częstotliwość graniczna](/v4/videos/simulation-tutorials/spice/ac-response.mp4) |
| 6 | [Pomiar ustalonych tętnień prostownika](/v4/videos/simulation-tutorials/spice/rectifier-ripple.mp4) |

Filmy uzupełniają instrukcje i ilustracje. Równania, założenia i oczekiwane wartości znajdziesz w tekście rozdziałów. Menu wersji Desktop różnią się od menu przeglądarki; w wersji Desktop użyj polecenia File → Open Example.

## Przykłady cyfrowe
{: #digital-examples}
{: #xspice-and-digital-simulation}

Przykłady XSPICE wymagają natywnego silnika TinyCAD Desktop. Zwykłe przykłady SPICE korzystają z modeli analogowych, ale kwalifikację numeryczną tego pakietu przeprowadzono przy użyciu dołączonego natywnego ngspice 47. Pomyślne uruchomienie natywne nie oznacza, że przetestowano wszystkie kombinacje przeglądarek i wersji.

Rysunki obwodów są renderowane z ponownie otwartych rysunków TinyCAD. Rysunki wyników przedstawiają wykresy rzeczywistych danych solvera, a nie ręcznie narysowane oczekiwane przebiegi. Podpisy osobno oznaczają zrzuty ekranu aplikacji. Niewielkie różnice numeryczne względem podanych wartości są normalne przy zmianie modelu, temperatury, kroku czasowego lub wersji silnika.

## Dokumentacja referencyjna
{: #manual-reference}

Informacje o bieżących elementach sterujących, modelach, ustawieniach analizy, wykresach i rozwiązywaniu problemów znajdziesz w sekcjach [Symulacja](/v4/Simulation/) i [Dołączone przykłady](/v4/Bundled-Examples/). W wersji Desktop wybierz **File → Open Example** (Plik → Otwórz przykład) lub **View → View Explanation** (Widok → Wyświetl objaśnienie).

## Pobieranie rysunków analogowych
{: #analogue-drawing-downloads}

Skorzystaj z wbudowanej przeglądarki przykładów albo pobierz stąd rysunek i otwórz go w TinyCAD. Listy węzłów są udostępnione osobno w postaci tekstu.

| Przykład | Rysunek | Lista węzłów |
| --- | --- | --- |
| amp-ac | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/amp-ac.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/amp-ac.cir) |
| amp-bias | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/amp-bias.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/amp-bias.cir) |
| amp-clipping | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/amp-clipping.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/amp-clipping.cir) |
| amp-small-signal | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/amp-small-signal.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/amp-small-signal.cir) |
| controlled-source | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/controlled-source.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/controlled-source.cir) |
| dc-sweep | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/dc-sweep.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/dc-sweep.cir) |
| divider | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/divider.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/divider.cir) |
| rc-ac | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rc-ac.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rc-ac.cir) |
| rc-noise | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rc-noise.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rc-noise.cir) |
| rc-pz | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rc-pz.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rc-pz.cir) |
| rc-step | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rc-step.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rc-step.cir) |
| rc-tf | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rc-tf.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rc-tf.cir) |
| rectifier | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/rectifier.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/rectifier.cir) |
| source-current | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-current.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-current.cir) |
| source-dc | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-dc.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-dc.cir) |
| source-exponential | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-exponential.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-exponential.cir) |
| source-fm | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-fm.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-fm.cir) |
| source-pulse | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-pulse.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-pulse.cir) |
| source-pwl | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-pwl.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-pwl.cir) |
| source-sine | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-sine.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-sine.cir) |
| source-triangle | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/spice/source-triangle.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/spice/source-triangle.cir) |

## Pobieranie rysunków XSPICE
{: #xspice-drawing-downloads}

Skorzystaj z wbudowanej przeglądarki przykładów albo pobierz stąd rysunek i otwórz go w TinyCAD. Listy węzłów są udostępnione osobno w postaci tekstu.

| Przykład | Rysunek | Lista węzłów |
| --- | --- | --- |
| logic-buffer | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-buffer.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-buffer.cir) |
| logic-counter | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-counter.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-counter.cir) |
| logic-dff | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-dff.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-dff.cir) |
| logic-filter | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-filter.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-filter.cir) |
| logic-hazard | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-hazard.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-hazard.cir) |
| logic-nand | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-nand.dzn) | [Tekst SPICE](/v4/examples/simulation-tutorials/xspice/logic-nand.cir) |
| logic-unknown | [Rysunek TinyCAD](/v4/examples/simulation-tutorials/xspice/logic-unknown.dzn) | [Tekst SPICETCAD](/v4/examples/simulation-tutorials/xspice/logic-unknown.cir) |
