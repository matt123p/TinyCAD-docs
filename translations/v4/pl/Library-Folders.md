---
layout: default
---
# Organizowanie bibliotek w folderach
{: #organise-libraries-into-folders}

W **TinyCAD Desktop** grupuj biblioteki w sekcji **Moje biblioteki**, aby łatwiej je znaleźć. Grupy te porządkują listę wyboru. Aby przenosić pliki bibliotek razem z projektem, zobacz [biblioteki projektu](../Projects/#project-libraries).

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

Foldery bibliotek nie są obsługiwane w przeglądarkowej wersji TinyCAD.

### Aplikacja Desktop
{: #desktop-app}

Foldery są zapisywane razem z listą bibliotek, dzięki czemu ich struktura zostaje zachowana przy następnym uruchomieniu TinyCAD.

Foldery bibliotek są dostępne tylko w aplikacji Desktop.

Tryby przeglądarkowe nadal wyświetlają sekcję Moje biblioteki, jeśli jest obsługiwana, ale nie udostępniają tworzenia folderów, grupowania folderów ani przeciągania i upuszczania folderów.

![Aplikacja Desktop: sekcja Moje biblioteki z rozwiniętym folderem Elementy obwodów, pustym folderem Czujniki i moduły oraz sekcją Bez folderu.](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### Dostępne działania
{: #what-you-can-do}

- Tworzenie folderów do grupowania powiązanych bibliotek
- Zmienianie nazw folderów
- Usuwanie folderów
- Zmienianie kolejności folderów przez przeciąganie i upuszczanie
- Przenoszenie bibliotek między folderami przez przeciąganie i upuszczanie
- Dodawanie wielu istniejących plików bibliotek w jednej operacji
- Dodawanie bibliotek bezpośrednio do aktualnie wybranego folderu

Biblioteki, które nie są przypisane do folderu, pojawiają się w sekcji Bez folderu.

#### Tworzenie folderu
{: #create-a-folder}

1. Otwórz panel Biblioteki.
2. Przejdź do sekcji Moje biblioteki.
3. Wybierz przycisk folderu w nagłówku panelu.
4. Wpisz nazwę nowego folderu, na przykład `Project libraries`.
5. Wybierz **Dodaj (Add)**.

![Okno dialogowe tworzenia folderu z wpisaną nazwą Biblioteki projektu i przyciskiem Dodaj gotowym do zatwierdzenia.](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

Nowy folder pojawia się na liście bibliotek i można go od razu wybrać.

#### Wybieranie folderu
{: #select-a-folder}

Kliknij wiersz folderu, aby go wybrać.

Wybrany folder jest używany podczas dodawania istniejących bibliotek.

Po kliknięciu biblioteki TinyCAD automatycznie wybiera folder, do którego należy ta biblioteka. Dzięki temu wiadomo, gdzie zostaną umieszczone nowo dodane biblioteki.

#### Dodawanie bibliotek do folderu
{: #add-libraries-to-a-folder}

1. Wybierz folder docelowy w sekcji Moje biblioteki.
2. Wybierz Dodaj (Add).
3. Wybierz co najmniej jeden istniejący plik biblioteki.

Wybrane biblioteki zostaną dodane do wybranego folderu.

![Biblioteki projektu wybrane w sekcji Moje biblioteki, z pustym obszarem upuszczania i przyciskiem dodawania bibliotek w nagłówku.](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

Jeśli nie wybierzesz folderu niestandardowego, biblioteki zostaną dodane do sekcji Bez folderu.

#### Przenoszenie bibliotek między folderami
{: #move-libraries-between-folders}

Przeciągnij bibliotekę z jej bieżącego położenia i upuść ją na inny folder.

Możesz też upuścić bibliotekę w sekcji Bez folderu, aby usunąć ją z folderu niestandardowego.

Jeśli folder jest pusty, TinyCAD wyświetla obszar upuszczania, dzięki czemu można przenieść do niego biblioteki.

![Interfejsy czujników przeniesione z sekcji Bez folderu do folderu Czujniki i moduły; widoczne są elementy sterujące zmianą kolejności, zmianą nazwy i usuwaniem wybranego folderu.](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### Zmienianie kolejności folderów
{: #reorder-folders}

Kolejność folderów można zmieniać bezpośrednio w panelu.

1. Umieść wskaźnik nad folderem, który chcesz przenieść.
2. Przeciągnij uchwyt zmiany kolejności.
3. Upuść folder w docelowym miejscu na liście.

Nowa kolejność jest zapisywana automatycznie.

#### Zmienianie nazwy folderu lub jego usuwanie
{: #rename-or-delete-a-folder}

Przyciski czynności dotyczących folderu są wyświetlane po umieszczeniu wskaźnika nad folderem lub po jego wybraniu.

- Wybierz **Zmień nazwę folderu (Rename folder)** (ikonę ołówka), aby zmienić nazwę folderu. Wpisz nową nazwę i wybierz **Zmień nazwę (Rename)**.
- Wybierz **Usuń folder (Remove folder)** (ikonę kosza), aby usunąć folder. Potwierdź, wybierając **Usuń (Delete)**.

![Okno dialogowe zmiany nazwy folderu, w którym nazwa Czujniki i moduły jest zmieniana na Czujniki i wyświetlacze.](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

Po usunięciu folderu znajdujące się w nim biblioteki zostają przeniesione do sekcji Bez folderu. Same pliki bibliotek nie są usuwane z TinyCAD.

#### Biblioteki bez folderu
{: #unfiled-libraries}

Sekcja Bez folderu jest domyślnym miejscem dla bibliotek, które nie są przypisane do folderu niestandardowego.

- Nowe biblioteki trafiają do sekcji Bez folderu, jeśli nie wybrano folderu niestandardowego
- Biblioteki z usuniętego folderu są przenoszone do sekcji Bez folderu
- Można przeciągać biblioteki z sekcji Bez folderu do dowolnego folderu niestandardowego

Jeśli nie ma folderów niestandardowych, TinyCAD wyświetla po prostu listę bibliotek bez nagłówka Bez folderu.

#### Uwagi
{: #notes}

- Zmiany organizacji folderów są zapisywane w konfiguracji bibliotek
- Podczas wybierania istniejących plików bibliotek można dodawać wiele bibliotek jednocześnie
- Kolejność folderów i przypisania bibliotek do folderów są zachowywane między sesjami

</div>

Aby dołączyć rzeczywiste pliki do rysunku, użyj [bibliotek projektu](../Projects/#project-libraries).
