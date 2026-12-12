---
layout: default
---
# Dodawanie i tworzenie bibliotek niestandardowych
{: #add-and-create-custom-libraries}

Ta strona opisuje zadania związane z bibliotekami: dodawanie bibliotek do TinyCAD, otwieranie ich
w celu edycji, tworzenie nowych plików bibliotek oraz wykonywanie prostych
czynności związanych z zarządzaniem symbolami, takich jak dodawanie, duplikowanie, zmienianie nazw i usuwanie.

Informacje o przeglądaniu bibliotek i umieszczaniu symboli na rysunku znajdziesz w sekcji [Korzystanie z bibliotek symboli](../Using-Symbol-Libraries/). Informacje o rysowaniu lub zmianie samego
symbolu, w tym jego pinów i właściwości, znajdziesz w sekcji [Edycja
symbolu](../Editing-a-Symbol/).

Pliki bibliotek używają rozszerzenia `.tclib` i można je przechowywać na komputerze lub,
po połączeniu z chmurą, na Dysku Google, w Microsoft OneDrive lub Dropbox. Biblioteki OneDrive i Dropbox muszą znajdować się w dedykowanym folderze aplikacji TinyCAD. Są zgodne między
komputerową wersją TinyCAD a wersją przeglądarkową.

Możesz również wczytywać biblioteki utworzone w starszej wersji v3 TinyCAD.

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Generowanie symboli do biblioteki**

Otwórz bibliotekę niestandardową i dołącz karty katalogowe komponentów. Poproś asystenta o dodawanie edytowalnych symboli w małych partiach, aby móc sprawdzić każdą obudowę i numerację pinów.

[Połącz z asystentem AI ](../AI-Setup/)
[Dodawanie symboli do biblioteki](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Przeglądarka
{: #browser}

#### Otwieranie istniejącej biblioteki z pliku lokalnego
{: #open-an-existing-library-from-a-local-file}

1. Otwórz kolejną kartę/okno TinyCAD w przeglądarce.
2. Użyj polecenia **Otwórz**, aby otworzyć plik biblioteki `.tclib`.
3. Pozostaw tę kartę otwartą podczas pracy z biblioteką.

Po otwarciu biblioteki możesz przeglądać symbole lub przeciągać je z tego okna na
rysunek, a także edytować definicje symboli w bibliotece.

#### Udostępnianie biblioteki OneDrive lub Dropbox
{: #make-a-onedrive-or-dropbox-library-available}

Połącz się z dostawcą z menu konta. Skopiuj plik `.tclib` do dedykowanego folderu aplikacji TinyCAD lub podfolderu projektu, a następnie otwórz go, wybierając **Plik → Otwórz**. Biblioteki znajdujące się poza folderem aplikacji są niedostępne. Informacje o listach bibliotek specyficznych dla projektu znajdziesz w sekcji [Projekty](../Projects/).

#### Udostępnianie biblioteki na Dysku Google
{: #make-a-google-drive-library-available}

Jeśli masz już biblioteki utworzone w komputerowej wersji TinyCAD, przyznaj TinyCAD w przeglądarce
dostęp do każdej z nich:

1. Na Dysku Google kliknij plik `.tclib` prawym przyciskiem myszy.
2. Wybierz **Otwórz za pomocą -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Powtórz tę czynność dla **każdej** biblioteki, którą chcesz udostępnić.

Ta czynność otwiera bibliotekę do edycji. Jeśli potrzebujesz tylko dostępu, możesz
zamknąć tę kartę/okno.

**Uwaga:** Dysk Google może czasami rozróżniać wielkość liter. Jeśli `TinyCAD`
nie pojawia się w menu **Otwórz za pomocą**, upewnij się, że `.tclib` jest zapisane małymi literami.

Wróć do sesji rysowania:

1. Otwórz **Moje biblioteki**.
2. Kliknij **Odśwież** obok **Moje biblioteki**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Po odświeżeniu biblioteki zostaną wyświetlone:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

Możesz przeglądać biblioteki, rozwijając je:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Tworzenie nowej biblioteki
{: #creating-a-new-library}

Użyj pozycji menu **Nowa biblioteka niestandardowa**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Edytowanie biblioteki
{: #edit-a-library}

Edytuj istniejącą bibliotekę, otwierając ją w TinyCAD w przeglądarce za pomocą przycisku **Edytuj** przy bibliotece.

### Aplikacja Desktop
{: #desktop-app}

#### Dodawanie lub usuwanie bibliotek
{: #add-or-remove-libraries}

Zanim będzie można używać symboli z biblioteki, bibliotekę należy dodać do
listy bibliotek w sekcji **Moje biblioteki**.

![Panel boczny Moje biblioteki](/v4/Images/media/image9.png)

Aby dodać bibliotekę do tej listy, kliknij **Dodaj**. Pojawi się okno dialogowe wyboru
pliku. Wybierz plik biblioteki z rozszerzeniem `.tclib`.

Aby usunąć bibliotekę z listy, kliknij ikonę edycji przy bibliotece, aby otworzyć
okno dialogowe biblioteki, a następnie kliknij **Usuń**. Nie powoduje to usunięcia pliku;
usuwa go jedynie z listy.

#### Edytowanie biblioteki
{: #edit-a-library-1}

Użyj okna dialogowego edycji bibliotek, aby wybrać bibliotekę i kliknąć **Edytuj**. Otworzy się nowe
okno z widokiem miniatur biblioteki.

![Edytor biblioteki z miniaturami symboli](/v4/Images/media/image10.png)

W oknie edycji biblioteki możesz:

- Wyświetlać miniatury symboli w bibliotece
- Dodawać nowe symbole do biblioteki
- Usuwać, duplikować i zmieniać nazwy symboli w bibliotece
- Edytować grafikę, piny, nazwy i atrybuty symbolu
- Przenosić symbole z jednej biblioteki do innej

Wybierz symbol, klikając go. Po zaznaczeniu możesz edytować go w głównym
oknie albo użyć elementów sterujących, aby go zduplikować lub usunąć.

Po zakończeniu edycji biblioteki zapisz ją za pomocą standardowych poleceń **Zapisz**
lub **Zapisz jako**.

Informacje o przebiegu edycji na poziomie symbolu znajdziesz w sekcji [Edycja symbolu](../Editing-a-Symbol/).

#### Tworzenie nowej biblioteki symboli
{: #creating-a-new-symbol-library}

Użyj przycisku **Nowa** w panelu bibliotek. Otworzy się nowe okno z
pustą biblioteką.

</div>

[Dodaj bibliotekę do projektu](../Projects/#project-libraries), aby udostępnić ją rysunkowi. W Desktop możesz [uporządkować listę bibliotek w folderach](../Library-Folders/).
