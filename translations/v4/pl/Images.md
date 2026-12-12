---
layout: default
---
# Dodawanie logo i obrazów
{: #add-logos-and-images}

Dodawaj obrazy do rysunku jako logo, ilustracje poglądowe lub zeskanowane schematy. Możesz wkleić obraz ze schowka albo wybrać plik za pomocą polecenia **Plik → Importuj → Obraz…** zarówno w TinyCAD Desktop, jak i w aplikacji przeglądarkowej.

Obrazy są grafiką umieszczaną na arkuszu. Nie tworzą komponentów, wyprowadzeń ani połączeń elektrycznych. Aby zamienić obraz obwodu na edytowalne symbole i przewody, użyj [asystenta AI Desktop](../AI-Assistant/).

## Kopiowanie i wklejanie
{: #copy-and-paste}

1. W innej aplikacji skopiuj sam obraz, a nie jego nazwę pliku ani łącze. Na przykład użyj w przeglądarce polecenia **Kopiuj obraz** lub skopiuj zaznaczenie w edytorze obrazów.
2. Wróć do TinyCAD i kliknij obszar rysunku, aby nie edytować pola tekstowego.
3. Naciśnij **Ctrl+V** (**Cmd+V** w systemie macOS).
4. Zaznacz wklejony obraz i przeciągnij go w wymagane miejsce.

Obsługiwane są obrazy ze schowka w formacie PNG lub JPEG. Jeśli nie można wkleić obrazu, zapisz go jako plik i użyj polecenia Importuj. Możesz także kopiować i wklejać obrazy już umieszczone na rysunku TinyCAD.

## Importowanie z pliku
{: #import-from-a-file}

1. Otwórz **Plik → Importuj → Obraz…**. W aplikacji przeglądarkowej otwórz menu **Plik** za pomocą ikony dokumentu na pasku narzędzi.
2. Wybierz plik obrazu i zatwierdź wybór pliku.
3. Obraz pojawi się na bieżącym arkuszu. Zaznacz go, aby go przesunąć, zmienić jego rozmiar lub przyciąć.

Pliki PNG i JPEG są osadzane bezpośrednio. Inne formaty, które przeglądarka potrafi dekodować, takie jak GIF, WebP, BMP i SVG, są konwertowane do PNG. Zaimportowane obrazy są nieruchomymi obrazami; animacja nie zostaje zachowana. Obsługa formatów zależy od przeglądarki lub silnika przeglądarki dołączonego do TinyCAD Desktop. Nieczytelny lub nieobsługiwany plik powoduje wyświetlenie błędu.

Możesz także przeciągnąć plik PNG lub JPEG na rysunek, aby umieścić go w miejscu upuszczenia.

## Przesuwanie i zmiana rozmiaru
{: #move-and-resize}

Kliknij obraz, aby go zaznaczyć. Przeciągnij jego powierzchnię, aby go przesunąć, albo przeciągnij uchwyt narożny lub krawędziowy, aby zmienić jego rozmiar.

Dolny pasek właściwości wyświetla sekcję **Obraz**, gdy obraz jest zaznaczony. Włącz opcję **Stałe proporcje**, aby podczas zmiany rozmiaru zachować bieżący stosunek szerokości do wysokości. Wyłącz ją, aby niezależnie zmieniać szerokość i wysokość. Przesunięcie obrazu nie zmienia jego proporcji.

Opcja **Resetuj proporcje** przywraca oryginalne proporcje widocznego obrazu, z uwzględnieniem przycięcia. Zachowuje bieżącą szerokość i pozycję lewego górnego rogu, a następnie dostosowuje wysokość. Ustawienie pola wyboru Stałe proporcje pozostaje bez zmian. Resetowanie można cofnąć.

## Przycinanie krawędzi
{: #clip-the-edges}

Użyj pól **Przycięcie z lewej (px)**, **Przycięcie z prawej (px)**, **Przycięcie u góry (px)** i **Przycięcie u dołu (px)** we właściwościach obrazu, aby ukryć niepożądane obramowania lub fragmenty obrazu.

- Wartości są podawane w pełnych pikselach obrazu oryginalnego, niezależnie od jego wyświetlanego rozmiaru i siatki rysunku.
- Na przykład ustawienie wartości **Przycięcie z lewej (px)** na **20** ukrywa 20 skrajnych pikseli po lewej stronie obrazu źródłowego.
- Przycinanie zachowuje dotychczasową skalę i położenie pozostałych pikseli; widoczna granica przesuwa się do wewnątrz zamiast rozciągać obraz.
- W każdym kierunku musi pozostać co najmniej jeden piksel. Zakres wartości dla każdej krawędzi jest odpowiednio ograniczony.
- Ustaw wartość krawędzi ponownie na **0**, aby ją przywrócić. Przycinanie nie usuwa pikseli z osadzonego oryginału.

Polecenia **Cofnij** i **Ponów** dotyczą wstawiania obrazów i zmian ich właściwości, a także przesuwania i zmiany rozmiaru.

## Zapisywanie i eksport
{: #saving-and-output}

Obrazy są osadzane w pliku rysunku, więc plik źródłowy nie musi pozostać w miejscu, z którego został zaimportowany. Zapisz rysunek w zwykły sposób, aby zachować obrazy, ustawienia stałych proporcji i przycięcie. Ustawienia te są zachowywane po ponownym otwarciu rysunku oraz w skompresowanych rysunkach `.dzn`.

Przycięcie dotyczy każdego umieszczonego obrazu z osobna, więc różne kopie mogą przedstawiać różne fragmenty tego samego obrazu. Widoczny obraz jest uwzględniany przy drukowaniu oraz w eksporcie do PDF i SVG.
