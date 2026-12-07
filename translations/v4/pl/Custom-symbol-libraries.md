---
layout: default
---
# Niestandardowe biblioteki symboli
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[Dodawaj symbole do biblioteki za pomocą AI](../AI-Assistant/#build-a-reusable-library)

Otwórz niestandardową bibliotekę do edycji i powiedz asystentowi TinyCAD, jakie części i obudowy dodać. Prześlij ich karty katalogowe lub poproś asystenta o wyszukanie ich za pomocą połączenia z ChatGPT z dostępem do sieci. Sprawdź wygenerowane symbole, a następnie zapisz bibliotekę.

</aside>

Ta strona opisuje zadania dotyczące bibliotek: dodawanie bibliotek do TinyCAD, otwieranie ich
w celu edycji, tworzenie nowych plików bibliotek oraz wykonywanie prostych czynności
związanych z zarządzaniem symbolami, takich jak dodawanie, duplikowanie, zmienianie nazw i usuwanie.

Informacje o przeglądaniu bibliotek i umieszczaniu symboli na rysunku znajdziesz w sekcji [Korzystanie z bibliotek
symboli](../Using-Symbol-Libraries/). Informacje o rysowaniu i zmienianiu samego symbolu,
w tym jego wyprowadzeń i właściwości, znajdziesz w sekcji [Edycja
symbolu](../Editing-a-Symbol/).

Pliki bibliotek mają rozszerzenie `.tclib` i można je przechowywać na komputerze lub,
po połączeniu z chmurą, w Google Drive, Microsoft OneDrive lub Dropbox. Biblioteki OneDrive i Dropbox muszą znajdować się w dedykowanym folderze aplikacji TinyCAD. Są zgodne między sobą w wersji TinyCAD na komputer i w wersji przeglądarkowej.

Można też wczytywać biblioteki utworzone w starszej wersji TinyCAD v3.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

#### Otwieranie istniejącej biblioteki z pliku lokalnego
{: #open-an-existing-library-from-a-local-file}

1. Otwórz kolejną kartę/okno TinyCAD w przeglądarce.
2. Użyj polecenia **Open**, aby otworzyć plik biblioteki `.tclib`.
3. Pozostaw tę kartę otwartą podczas pracy z biblioteką.

Po otwarciu biblioteki możesz przeglądać symbole w tym oknie lub przeciągać je z niego na
rysunek, a także edytować definicje symboli w bibliotece.

#### Udostępnianie biblioteki OneDrive lub Dropbox
{: #make-a-onedrive-or-dropbox-library-available}

Połącz się z dostawcą za pomocą menu konta. Skopiuj plik `.tclib` do dedykowanego folderu aplikacji TinyCAD lub podfolderu projektu, a następnie otwórz go za pomocą polecenia **File → Open**. Biblioteki spoza folderu aplikacji są niedostępne. Informacje o listach bibliotek przypisanych do projektów znajdziesz w sekcji [Projekty](../Projects/).

#### Udostępnianie biblioteki Google Drive
{: #make-a-google-drive-library-available}

Jeśli masz już biblioteki utworzone w desktopowej wersji TinyCAD, przyznaj TinyCAD w przeglądarce
dostęp do każdej z nich:

1. W Google Drive kliknij prawym przyciskiem myszy plik `.tclib`.
2. Wybierz **Open with -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Powtórz tę czynność dla **każdej** biblioteki, którą chcesz udostępnić.

Ta czynność otwiera bibliotekę do edycji. Jeśli potrzebujesz tylko dostępu, możesz
potem zamknąć tę kartę/okno.

**Uwaga:** Google Drive może czasami rozróżniać wielkość liter. Jeśli `TinyCAD`
nie pojawia się w menu **Open with**, upewnij się, że `.tclib` zapisano małymi literami.

Wróć do sesji rysowania:

1. Otwórz **My Libraries**.
2. Kliknij **Refresh** obok **My Libraries**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Po odświeżeniu biblioteki zostaną wyświetlone:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Możesz przeglądać biblioteki, rozwijając je:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Tworzenie nowej biblioteki
{: #creating-a-new-library}

Użyj pozycji menu **New Custom Library**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Edycja biblioteki
{: #edit-a-library}

Edytuj istniejącą bibliotekę, otwierając ją w TinyCAD w przeglądarce za pomocą przycisku **Edit** przy bibliotece.

### Aplikacja desktopowa
{: #desktop-app}

#### Dodawanie lub usuwanie bibliotek
{: #add-or-remove-libraries}

Zanim będzie można używać symboli z biblioteki, należy dodać ją do
listy bibliotek w sekcji **My Libraries**.

![Panel boczny My Libraries](/v4/Images/media/image9.png)

Aby dodać bibliotekę do tej listy, kliknij **Add**. Pojawi się okno wyboru pliku.
Wybierz plik biblioteki z rozszerzeniem `.tclib`.

Aby usunąć bibliotekę z listy, kliknij ikonę edycji przy bibliotece, aby otworzyć
okno biblioteki, a następnie kliknij **Remove**. Nie powoduje to usunięcia pliku; usuwa go
jedynie z listy.

#### Edycja biblioteki
{: #edit-a-library-1}

Użyj okna edycji bibliotek, aby wybrać bibliotekę i kliknij **Edit**. Otworzy się nowe
okno z widokiem miniatur biblioteki.

![Edytor biblioteki z miniaturami symboli](/v4/Images/media/image10.png)

W oknie edycji biblioteki możesz:

- Wyświetlać miniatury symboli w bibliotece
- Dodawać nowe symbole do biblioteki
- Usuwać, duplikować i zmieniać nazwy symboli w bibliotece
- Edytować grafikę symbolu, wyprowadzenia, nazwy i atrybuty
- Przenosić symbole z jednej biblioteki do drugiej

Wybierz symbol, klikając go. Po wybraniu możesz edytować go w oknie głównym
lub użyć przycisków, aby go zduplikować albo usunąć.

Po zakończeniu edycji biblioteki zapisz ją za pomocą standardowych poleceń **Save**
lub **Save As**.

Informacje o procesie edycji na poziomie symbolu znajdziesz w sekcji [Edycja symbolu](../Editing-a-Symbol/).

#### Tworzenie nowej biblioteki symboli
{: #creating-a-new-symbol-library}

Użyj przycisku **New** w panelu bibliotek. Otworzy się nowe okno z pustą
biblioteką.

</div>

- Wróć do [Symbole i biblioteki](../Symbols-and-Libraries/)
- Wróć do [Spisu treści v4](../CONTENTS/)
