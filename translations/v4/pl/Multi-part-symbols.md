---
layout: default
---
# Tworzenie komponentów wieloczęściowych
{: #create-multi-part-components}

## Symbole wieloczęściowe (części w obudowie)
{: #multi-part-symbols-parts-per-package}

TinyCAD obsługuje urządzenia zawierające wiele jednostek logicznych w jednej obudowie (na
przykład bramki poczwórne).

Stosuje się dwa rodzaje symboli wieloczęściowych:

1. **Jednorodne** symbole wieloczęściowe:
	 - części mają takie same kontury,
	 - zwykle różnią się tylko numerami pinów.
2. **Niejednorodne** symbole wieloczęściowe:
	 - części mogą mieć różne kontury,
	 - części mogą też mieć różne zestawy/funkcje pinów.

Używaj symboli jednorodnych, gdy części są zamienne; używaj niejednorodnych, gdy każda część
pełni odrębną funkcję.

### Przebieg pracy z symbolami wieloczęściowymi
{: #multi-part-workflow}

1. Najpierw zdecyduj, czy symbol ma być jednorodny, czy niejednorodny.
2. Ustaw liczbę części w obudowie.

W przypadku części jednorodnych:
- Pierwsza część określa kształt symbolu i rozmieszczenie pinów

W przypadku części niejednorodnych:
- Dla każdej części możesz narysować inny kształt

## Sprawdź obudowę
{: #check-the-package}

W przypadku bramki poczwórnej narysuj jedną bramkę i użyj tabeli producenta, aby przypisać numery wejść i wyjść każdej z czterech części. Sprawdź [piny zasilania](../Symbol-pins/#power-and-hidden-pins) w odniesieniu do tego samego schematu obudowy.

<details markdown="1">
<summary>Porównanie dwóch bramek w obudowie 14-pinowej</summary>

Wybierz **Część A**. Pierwsza bramka używa pinów 1 i 2 jako wejść oraz pinu 3 jako wyjścia.

![Część A poczwórnej bramki NAND z pinami 1, 2 i 3 oraz wspólnymi pinami zasilania 7 i 14](/v4/Images/tasks/unit-a.png)

Wybierz **Część B**. Druga bramka używa pinów 4 i 5 jako wejść oraz pinu 6 jako wyjścia. Obie bramki należą do tego samego urządzenia.

![Wybrana część B w tym samym komponencie bibliotecznym, z numerami pinów 4, 5 i 6](/v4/Images/tasks/unit-b.png)

</details>

Zapisz bibliotekę. Umieść jednostki na rysunku testowym, [sprawdź oznaczenia odnośników](../Annotate-Symbols/) i sprawdź numery pinów w [liście połączeń](../Netlist-Editor/). Zweryfikuj, czy [zestawienie części](../Bill-Of-Materials/) prawidłowo uwzględnia obudowę fizyczną.
