---
layout: default
---
# Otwieranie, zapisywanie i udostępnianie rysunków
{: #open-save-and-share-drawings}

Użyj polecenia **Nowy rysunek**, aby utworzyć pusty arkusz, albo **Plik → Otwórz**, aby otworzyć istniejący plik. Aby wypróbować zmiany bez naruszania oryginału, wybierz **Zapisz jako** i przed edycją nadaj kopii inną nazwę.

## Gdzie trafi plik?
{: #where-will-the-file-go}

| Wersja | Zapisywanie rysunku | Ponowne otwieranie |
| --- | --- | --- |
| TinyCAD Desktop | Wybierz **Plik → Zapisz jako**, wskaż folder i wpisz nazwę pliku. Do późniejszej edycji użyj polecenia **Zapisz**. | Wybierz **Plik → Otwórz** albo wskaż rysunek na liście ostatnio używanych plików. |
| TinyCAD Web z plikami lokalnymi | Użyj polecenia **Zapisz** lub **Zapisz jako**. Gdy bezpośredni dostęp do plików jest niedostępny, przeglądarka pobiera kopię. | Wybierz **Otwórz plik… → Plik lokalny** i wskaż najnowszą kopię. Sprawdź folder Pobrane, jeśli widzisz kopie z kolejnymi numerami. |
| TinyCAD Web z magazynem w chmurze | [Połącz dostawcę](../Cloud-storage/) i podczas zapisywania wybierz miejsce docelowe. | Otwórz plik z tego samego konta. Jeśli go nie ma, sprawdź foldery dostępne u dostawcy. |
| Workspace | Zapisz plik w systemie plików serwera dostępnym w Twoim obszarze roboczym. | Otwórz ponownie plik lub [projekt](../Projects/) w tym obszarze roboczym. |

W projekcie polecenie **Zapisz** dotyczy aktywnego pliku. **Zapisz wszystko** zachowuje zmiany we wszystkich otwartych plikach. Przed przełączeniem projektów sprawdź kropki na kartach plików.

<details markdown="1">
<summary>Porównanie pobierania pliku w przeglądarce z zapisem w Workspace</summary>

**Pobieranie lokalne przez przeglądarkę**

Gdy przeglądarka pobierze kopię, otwórz listę pobranych plików. Użyj przycisku folderu obok najnowszego pliku, aby go zlokalizować. Ten przykład pochodzi z lokalnej sesji TinyCAD Web.

![Lista pobranych plików w przeglądarce pokazuje LED.dzn i przycisk otwierający jego folder](/v4/Images/tasks/download-list.png)

**Workspace**

Wybierz **Zapisz jako**, wskaż miejsce docelowe w **Workspace**, wpisz nazwę pliku i wybierz **Zapisz**. Otwórz ponownie plik z tego obszaru roboczego.

![Okno dialogowe Workspace Save File z wpisaną nazwą Indicator.dsn w polu nazwy pliku](/v4/Images/tasks/workspace-save.png)

</details>

## Wysyłanie kopii
{: #send-a-copy}

1. Zapisz rysunek. Otwórz ponownie zapisany plik i sprawdź ostatnią zmianę.
2. Do edycji wyślij plik **.dsn** lub **.dzn**. Zachowaj rozszerzenie wybrane przez TinyCAD. Informacje o zapisywaniu mniejszego pliku symulacji znajdziesz w sekcji [zapisywanie bez wyników](../Simulation/#save-and-share-results).
3. W przypadku rysunków powiązanych [udostępnij cały projekt](../Share-projects/). Jeśli odbiorca ma tylko wyświetlić rysunek, [wyeksportuj plik PDF lub SVG](../Printing/).

Przed zastąpieniem istniejącego projektu zachowaj osobną kopię zapasową. Sekcja [Formaty plików](../File-formats/) wyjaśnia, które pliki TinyCAD może ponownie otworzyć.
