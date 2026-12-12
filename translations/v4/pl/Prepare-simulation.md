---
layout: default
---
# Symulowanie istniejącego obwodu
{: #simulate-an-existing-circuit}

Zapisz kopię rysunku. Określ, co chcesz zmierzyć, na przykład napięcie w punkcie środkowym dzielnika. [Sprawdź połączenia](../Checking/) i nadaj węzłowi nazwę za pomocą [etykiety](../Labels/).

## Sprawdź każdy element
{: #check-each-part}

Wybierz każdy element i sprawdź jego właściwości **SPICE**. Symbol schematowy może mieć grafikę i wyprowadzenia, ale nie mieć modelu. [Dołącz model](../Bundled-SPICE-Models/) i porównaj zaciski modelu z numerami fizycznych wyprowadzeń. W razie potrzeby sprawdź [szablony niestandardowe](../SPICE-output/).

W przykładzie z dzielnikiem wybierz R1 i otwórz **SPICE → Wyświetl definicję SPICE (View SPICE definition)**. Szablon idealnego rezystora używa wyprowadzeń 1 i 2. Ścieżka powrotna łączy się z węzłem 0.

![Dzielnik napięcia z masą 0 i zaznaczonym R1, pokazujący wyprowadzenia 1 i 2 w szablonie idealnego rezystora](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Uzupełnianie braków w konfiguracji symulacji**

Poproś asystenta o znalezienie modelu dla każdego elementu bez modelu. Niech osobno wymieni wszystkie przyjęte wartości i wartości z kart katalogowych, aby można było sprawdzić, jak wpływają na wynik.

**AI może się mylić. Nie polegaj na AI przy projektowaniu krytycznych obwodów.**
{: .manual-ai-warning}

[Połącz z asystentem AI (Connect the AI assistant)](../AI-Setup/)
[Znajdź i sprawdź model SPICE (Find and check a SPICE model)](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Przygotuj eksperyment
{: #set-up-an-experiment}

1. [Połącz masę z węzłem 0](../Simulation/#ground-connections-and-models). Sprawdź wyprowadzenia zasilania i ścieżkę powrotną.
2. Sprawdź, czy źródło pobudza obwód. W razie potrzeby użyj **Symulacja → SPICE → Wstaw źródło (Insert Source)**. [Dodaj sondę](../Simulation-Sources-and-Instruments/#probes-and-ground) w miejscu, które chcesz zmierzyć.
3. Wybierz **Symulacja → Symuluj (Simulate)**, aby dodać arkusz symulacji lub otworzyć istniejącą konfigurację. Aby uzyskać ustalone napięcie stałe, wybierz **Punkt pracy (Operating Point)**. W przypadku zmiennych sygnałów [wybierz analizę](../Simulation-Analyses/), która pozwoli uzyskać odpowiedź na Twoje pytanie.
4. Wybierz sygnały, kliknij **Uruchom (Run)** i otwórz najnowszy ukończony pomiar w **Historii (History)**. Porównaj **Dane (Data)** lub [wykresy](../Simulation-Charts-and-Measurements/) ze swoimi przewidywaniami.

![Konfiguracja na arkuszu symulacji dzielnika z wybraną opcją Measure DC — Operating Point](/v4/Images/tasks/op-setup.png)

Jeśli symulacja się nie powiedzie, zacznij od **Diagnostyki (Diagnostics)** i [sprawdź zgłoszony problem](../Simulation-Troubleshooting/). Po wprowadzeniu zmian uruchom symulację ponownie, zanim porównasz wyniki. [Zapisz eksperyment](../Simulation/#save-and-share-results) jako rysunek .dzn.
