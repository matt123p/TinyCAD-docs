---
layout: default
---
# Zestawienie materiałów
{: #bill-of-materials}

<aside class="manual-ai-callout" markdown="1">

[Uzupełnianie atrybutów BOM za pomocą AI](../AI-Assistant/#attach-datasheets-and-circuit-images)

Jeśli masz połączenie z ChatGPT z dostępem do sieci, poproś asystenta TinyCAD o wyszukanie informacji o częściach i zaktualizowanie atrybutów BOM w otwartym schemacie. Podaj stronę internetową preferowanego dostawcy, aby asystent mógł wyszukać tam numery SKU, ceny jednostkowe i linki do produktów.

</aside>

Zestawienie materiałów (BOM) zawiera listę części użytych w schemacie, grupuje pasujące komponenty i sumuje wprowadzone ceny. W [trybie projektu](../Projects/) wygenerowanie BOM ze schematu nadrzędnego uwzględnia również komponenty z powiązanych rysunków.

## Dodawanie informacji o zakupie do symbolu
{: #add-purchasing-information-to-a-symbol}

Zaznacz wstawiony symbol i otwórz **Dodaj atrybut** w oknie **Właściwości symbolu**. Wybierz pole z menu, a następnie wpisz jego wartość w tabeli właściwości. Każde pole jest opcjonalne.

| Atrybut symbolu | Co wpisać |
| --- | --- |
| **Numer katalogowy producenta** | Numer części nadany przez producenta. |
| **Uwagi dotyczące zakupu** | Instrukcje dotyczące zamawiania, takie jak minimalna ilość zamówienia lub dopuszczalny zamiennik. |
| **Dostawca** | Dostawca, u którego planujesz złożyć zamówienie. |
| **SKU** | Kod zamówieniowy dostawcy. |
| **Cena** | Cena jednej części, zapisana z separatorem dziesiętnym w postaci kropki, np. `0.08`. W całym projekcie używaj tej samej waluty. |
| **Łącze do strony internetowej** | Łącze do oferty dostawcy lub strony produktu producenta. |

![Menu Dodaj atrybut w oknie Właściwości symbolu z pozycjami Uwagi dotyczące zakupu i Numer katalogowy producenta](/v4/Images/bom/symbol-attributes.png)

## Wybieranie kolumn i generowanie BOM
{: #choose-columns-and-generate-the-bom}

1. W TinyCAD Desktop wybierz z menu aplikacji **Narzędzia → Zestawienie materiałów**. W TinyCAD Web lub Workspace wybierz **Plik → Zestawienie materiałów** na pasku narzędzi edytora.
2. W oknie **Wybierz kolumny BOM** użyj opcji **Dodaj kolumnę**, aby uwzględnić pole. Przeciągnij wiersz, chwytając za uchwyt po jego lewej stronie, aby zmienić kolejność danych wyjściowych. Możesz też użyć strzałek w górę i w dół. Najedź kursorem na wiersz lub zaznacz go, aby wyświetlić strzałki i przycisk kosza, który usuwa daną kolumnę.
3. Wybierz **Generuj BOM**. Zapisz schemat, aby zachować wybór kolumn i ich kolejność w pliku `.dsn` lub `.dzn`.

![Okno dialogowe Wybierz kolumny BOM z zaznaczonym wierszem Numer katalogowy producenta oraz widocznymi przyciskami zmiany kolejności i usuwania](/v4/Images/bom/bom-columns.png)

Dostępne kolumny to **Oznaczenie**, **Ilość**, **Nazwa**, **Dostawca**, **SKU**, **Numer katalogowy producenta**, **Uwagi dotyczące zakupu**, **Koszt jednostkowy**, **Łącze do strony internetowej** i **Koszt całkowity**. **Koszt jednostkowy** pochodzi z atrybutu symbolu **Cena**. **Koszt całkowity** sumuje ceny wszystkich części w wierszu. **Suma całkowita** na dole dodaje dostępne ceny, w tym ceny części, których kolumna **Koszt jednostkowy** jest ukryta. W przypadku brakujących cen odpowiednie komórki kosztów pozostają puste.

### Jak TinyCAD grupuje części
{: #how-tinycad-groups-parts}

Oddzielne fizyczne części są umieszczane w jednym wierszu, gdy ich wartości są zgodne w wybranych kolumnach szczegółowych. **Oznaczenie**, **Ilość** i **Koszt całkowity** są obliczane dla grupy. Na przykład dwa identyczne rezystory są wymienione jako **R1, R2** z ilością **2**. Jeśli rezystory mają różne uwagi dotyczące zakupu, wyświetlenie kolumny **Uwagi dotyczące zakupu** powoduje umieszczenie każdego rezystora w osobnym wierszu. Ukrycie tej kolumny pozwala umieścić je w jednym wierszu, jeśli pozostałe wybrane szczegóły są zgodne.

W przypadku symbolu wieloczęściowego TinyCAD liczy fizyczną obudowę tylko raz. Jeśli **U6A** i **U6B** różnią się wyłącznie uwagami dotyczącymi zakupu, BOM pokazuje jeden wiersz **U6** i oznacza różniące się uwagi numerem jednostki, gdy wybrano **Uwagi dotyczące zakupu**. Jeśli różni się inny wybrany szczegół, TinyCAD pokazuje osobne wiersze w kolejności jednostek, na przykład najpierw **U6A**, a następnie **U6B**. Ilość i koszt są podane tylko w pierwszym wierszu.

## Tryb normalny (samodzielny rysunek)
{: #normal-mode-a-standalone-drawing}

BOM otwiera się jako dodatkowy arkusz **BOM** w oknie rysunku. Aby zapisać osobny plik CSV, użyj opcji **Zapisz jako** na pasku narzędzi BOM. Opcja **Zapisz** jest dostępna, gdy TinyCAD zapamięta lokalizację eksportu. W trybie lokalnych plików przeglądarki użyj opcji **Pobierz BOM**. Wybierz **Zamknij BOM**, aby wrócić do schematu.

![Samodzielny arkusz BOM pokazujący rezystory R1 i R2 zgrupowane w ilości dwóch, koszt całkowity równy 0.16 oraz pasek narzędzi BOM](/v4/Images/bom/standalone-bom.png)

## Tryb projektu
{: #project-mode}

BOM otwiera się jako osobna, niezapisana karta pliku **CSV** obok schematu. Kropka na karcie oznacza niezapisane zmiany. Użyj opcji **Zapisz** lub **Zapisz wszystko**, aby zachować plik CSV w projekcie. Schemat i plik CSV są osobnymi plikami, więc zapisz również schemat, jeśli chcesz zachować ustawienia BOM.

![Obszar roboczy projektu z niezapisaną kartą CSV Parts example obok schematu źródłowego oraz BOM otwartym w widoku Tabela](/v4/Images/bom/project-bom.png)

### Wyświetlanie i zmiana szerokości kolumn CSV
{: #view-and-resize-csv-columns}

Pliki CSV otwierają się domyślnie w widoku **Tabela**, z nagłówkami kolumn, które pozostają widoczne podczas przewijania. Przełącz się na widok **Tekst**, aby edytować zawartość pliku CSV.

Początkowa szerokość kolumn jest dopasowana do zawartości i ograniczona do około 250 pikseli. Przeciągnij prawą krawędź nagłówka kolumny, aby zmienić jej szerokość, lub ustaw fokus na separatorze i użyj klawiszy strzałek w lewo i w prawo. W przypadku BOM projektu wygenerowanego ze schematu zmień szerokość jego kolumn, gdy schemat źródłowy jest otwarty, a następnie zapisz schemat, aby przy kolejnych generowaniach BOM z tego schematu użyć tych samych szerokości.

- Wróć do [Rysunku](../User-guide/)
- Wróć do [spisu treści v4](../CONTENTS/)
