---
layout: default
---
# Uruchom pierwszą symulację
{: #run-your-first-simulation}

Użyj przygotowanego dzielnika napięcia w TinyCAD Web lub Desktop. Dwa jednakowe rezystory dzielą napięcie zasilania 5 V po równo. Na wyjściu OUT oczekuj **2.5 V**.

## Zmierz napięcie w punkcie środkowym
{: #measure-the-midpoint}

1. Wybierz **Open Example** na pasku tytułu przeglądarki albo **File → Open Example** w Desktop.
2. Wybierz **SPICE tutorial → divider → Open drawing**.
3. Sprawdź obwód: źródło 5 V zasila dwa połączone szeregowo rezystory 1 kΩ. **OUT** to ich punkt środkowy, a dolny przewód jest masą **0**.
4. Wybierz arkusz **divider Simulation** na pasku arkuszy. Ikona przypominająca zegar odróżnia go od arkusza schematu. Otwórz **Setup** i pozostaw wybraną opcję **Operating Point**.
5. Wybierz **Run**. Po zakończeniu otwórz **History** i wybierz nowy, zakończony przebieg.
6. Otwórz **Data**. Napięcie w punkcie środkowym wynosi **2.5 V**. Prąd źródła wynosi **−2.5 mA**, ponieważ kierunek odniesienia prądu źródła napięcia w ngspice wskazuje do jego dodatniego zacisku; w tym obwodzie źródło dostarczające energię ma prąd ujemny.
7. W arkuszu obwodu ustaw **Value** rezystora R2 na **2k**, pozostawiając R1 o wartości **1k**. Wróć do arkusza Simulation. Uruchom ponownie i wybierz nowy przebieg. Napięcie OUT powinno wzrosnąć do około **3.33 V** (5 × 2 / 3).

{% include video-player.html src="/v4/videos/simulation/first-simulation.mp4" poster="/v4/videos/simulation/first-simulation.jpg" caption="Otwórz dołączony dzielnik, sprawdź jego konfigurację i uruchom nowy przebieg ngspice w przeglądarce. Tabela Data potwierdza napięcie 2.5 V na wyjściu OUT i prąd −2.5 mA przez źródło." %}

Przykład zawiera zachowany przebieg referencyjny. Wynik widoczny natychmiast po otwarciu przykładu nie oznacza, że wykonano nowe obliczenie. **History** odróżnia zapisane dane od przebiegu utworzonego za pomocą polecenia Run.

Jeśli wartość się nie zmieniła, sprawdź wybrany przebieg w **History** oraz wartość rezystora. Zobacz [rozwiązywanie problemów z symulacją](../Simulation-Troubleshooting/), jeśli przebieg zakończył się niepowodzeniem.

Użyj **Save As**, aby [zachować wyniki](../Simulation/#save-and-share-results). Kontynuuj, przechodząc do [pierwszej lekcji SPICE ](../SPICE-Tutorial-01/), aby poznać obliczenia, albo [przygotuj własny obwód](../Prepare-simulation/).
