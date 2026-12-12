---
layout: default
---
# Generowanie zestawienia materiałowego
{: #generate-a-bill-of-materials}
{: #generate-and-cost-a-bill-of-materials}

Utwórz listę części na podstawie schematu i zapisz ją jako plik CSV. Dodaj ceny jednostkowe, aby oszacować całkowity koszt.

## Generowanie listy części
{: #generate-the-parts-list}
{: #choose-columns-and-generate-the-bom}

1. Otwórz schemat i [sprawdź numerację](../Annotate-Symbols/). W przypadku projektu z połączonymi rysunkami otwórz **schemat nadrzędny**, aby uwzględnić jego komponenty podrzędne.
2. Wybierz **Narzędzia → Zestawienie materiałowe (Bill of Materials)** w Desktop lub **Plik → Zestawienie materiałowe (Bill of Materials)** w TinyCAD Web i Workspace.
3. Wybierz **Dodaj kolumnę (Add column)**, aby uwzględnić potrzebne pola. Przeciągnij wiersze, aby ustawić kolejność kolumn.
4. Wybierz **Generuj BOM (Generate BOM)**. Sprawdź, czy ilości są zgodne z rysunkiem.

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Wyszukaj części i ceny do BOM**

Po włączeniu wyszukiwania w sieci poproś asystenta o znalezienie kodów dostawców i cen jednostkowych. Sprawdź znalezione dopasowania, zanim asystent uzupełni pola zakupowe.

[Połącz asystenta AI](../AI-Setup/)
[Wyceń części i wygeneruj BOM](../AI-Tasks/#research-parts-for-a-bill-of-materials)

</aside>

![Okno dialogowe wyboru kolumn BOM z zaznaczonym wierszem Numer katalogowy producenta oraz widocznymi przyciskami przenoszenia i usuwania](/v4/Images/bom/bom-columns.png)

Użyj strzałek w górę i w dół, aby zmienić kolejność kolumn, lub przycisku kosza, aby usunąć kolumnę. Najedź kursorem na wiersz lub ustaw na nim fokus, aby wyświetlić elementy sterujące. Zapisz rysunek, aby zachować ustawienia kolumn.

## Zapisywanie pliku CSV
{: #save-the-csv}

### Samodzielny rysunek
{: #standalone-drawing}
{: #normal-mode-a-standalone-drawing}

BOM otworzy się jako dodatkowy arkusz **BOM** w oknie rysunku. Aby zachować osobny plik CSV, użyj polecenia **Zapisz jako (Save As)** na pasku narzędzi BOM. Polecenie **Zapisz (Save)** będzie dostępne, gdy TinyCAD zapamięta lokalizację eksportu. W lokalnym trybie plików przeglądarki użyj polecenia **Pobierz BOM (Download BOM)**. Wybierz **Zamknij BOM (Close BOM)**, aby wrócić do schematu.

![Samodzielny arkusz BOM pokazujący R1 i R2 zgrupowane w ilości dwóch, całkowity koszt 0.16 oraz pasek narzędzi BOM](/v4/Images/bom/standalone-bom.png)

### Tryb projektu
{: #project-mode}

BOM otworzy się jako osobna, niezapisana karta pliku **CSV** obok schematu. Kropka na karcie oznacza niezapisane zmiany. Użyj polecenia **Zapisz (Save)** lub **Zapisz wszystko (Save All)**, aby zachować plik CSV w projekcie. Schemat i plik CSV są osobnymi plikami, więc zapisz również schemat, jeśli chcesz zachować ustawienia BOM.

![Obszar roboczy projektu z niezapisaną kartą pliku CSV Parts example obok schematu źródłowego i BOM otwartym w widoku tabeli](/v4/Images/bom/project-bom.png)

#### Wyświetlanie i zmiana szerokości kolumn CSV
{: #view-and-resize-csv-columns}

Pliki CSV otwierają się domyślnie w widoku **Tabela (Table)**, z nagłówkami kolumn, które pozostają widoczne podczas przewijania. Przełącz się na widok **Tekst (Text)**, aby edytować zawartość pliku CSV.

Początkowa szerokość kolumn zależy od ich zawartości i jest ograniczona do około 250 pikseli. Przeciągnij prawą krawędź nagłówka kolumny, aby zmienić jej szerokość, lub ustaw fokus na separatorze i użyj klawiszy strzałek w lewo i w prawo. W przypadku wygenerowanego BOM projektu zmień szerokość jego kolumn, gdy schemat źródłowy jest otwarty, a następnie zapisz schemat, aby użyć tych szerokości przy następnym generowaniu BOM na jego podstawie.

## Dodawanie informacji zakupowych do symbolu
{: #add-purchasing-information-to-a-symbol}

Zaznacz umieszczony symbol i otwórz **Dodaj atrybut (Add Attribute)** w oknie **Właściwości symbolu (Symbol Properties)**. Wybierz pole z menu, a następnie wprowadź jego wartość w tabeli właściwości. Każde pole jest opcjonalne.

| Atrybut symbolu | Co wprowadzić |
| --- | --- |
| **Numer katalogowy producenta (Manufacturer Part Number)** | Numer części nadany przez producenta. |
| **Uwagi dotyczące zakupu (Purchasing Notes)** | Instrukcje dotyczące zamawiania, takie jak minimalna wielkość zamówienia lub dopuszczalny zamiennik. |
| **Dostawca (Vendor)** | Dostawca, u którego planujesz złożyć zamówienie. |
| **SKU** | Kod zamówieniowy dostawcy. |
| **Cena (Price)** | Cena jednej części zapisana z separatorem dziesiętnym, na przykład `0.08`. W całym projekcie używaj tej samej waluty. |
| **Łącze internetowe (Web Link)** | Łącze do oferty dostawcy lub strony produktu producenta. |

![Menu Dodaj atrybut w oknie Właściwości symbolu z pozycjami Uwagi dotyczące zakupu i Numer katalogowy producenta](/v4/Images/bom/symbol-attributes.png)

## Sprawdzanie sumy
{: #check-the-total}

Dostępne kolumny to **Oznaczenie**, **Ilość**, **Nazwa**, **Dostawca**, **SKU**, **Numer katalogowy producenta**, **Uwagi dotyczące zakupu**, **Koszt jednostkowy**, **Łącze internetowe** i **Koszt całkowity**. **Koszt jednostkowy** pochodzi z atrybutu symbolu **Cena**. **Koszt całkowity** sumuje ceny wszystkich części w wierszu. **Suma całkowita** u dołu tabeli dodaje dostępne ceny, w tym ceny części, których kolumna **Koszt jednostkowy** jest ukryta. Brakujące ceny powodują, że odpowiadające im komórki kosztów pozostają puste.

Sprawdź, czy są puste ceny, i wygeneruj listę ponownie po zaktualizowaniu pól zakupowych.

## Jak TinyCAD grupuje części
{: #how-tinycad-groups-parts}

Osobne części fizyczne są umieszczane w jednym wierszu, gdy ich wartości są zgodne w wybranych kolumnach szczegółów. **Oznaczenie**, **Ilość** i **Koszt całkowity** są obliczane dla grupy. Na przykład dwa identyczne rezystory są wymienione jako **R1, R2** w ilości **2**. Jeśli rezystory mają różne uwagi dotyczące zakupu, wyświetlenie kolumny **Uwagi dotyczące zakupu** spowoduje umieszczenie każdego rezystora w osobnym wierszu. Ukrycie tej kolumny umożliwia umieszczenie ich w jednym wierszu, jeśli pozostałe wybrane szczegóły są zgodne.

W przypadku symbolu wieloczęściowego TinyCAD liczy fizyczną obudowę tylko raz. Jeśli **U6A** i **U6B** różnią się wyłącznie uwagami dotyczącymi zakupu, BOM pokazuje jeden wiersz **U6** i oznacza różniące się uwagi jednostką, gdy wybrano **Uwagi dotyczące zakupu**. Jeśli różni się inny wybrany szczegół, TinyCAD pokazuje osobne wiersze w kolejności jednostek, na przykład najpierw **U6A**, a następnie **U6B**. Ilość i koszt są podane tylko w pierwszym wierszu.
