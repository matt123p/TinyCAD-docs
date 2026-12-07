---
layout: default
---
# Projekty hierarchiczne
{: #hierarchical-designs}

Hierarchiczny schemat pozwala narysować układ raz, zapisać go we własnym pliku i używać jako bloku w innym schemacie. **Nadrzędny** jest rysunkiem pokazującym blok i otaczające go przewody. **Podrzędny** to połączony plik zawierający komponenty i przewody wewnątrz tego bloku. Wyprowadzenia bloku określają, do których połączeń podrzędnego rysunku można podłączyć przewody z rysunku nadrzędnego.

Hierarchia wieloplikowa, panel **Hierarchia** i **Pliki projektów podrzędnych** są dostępne w [trybie projektu](../Projects/) w **TinyCAD v4 Desktop**, edycji Workspace opartej na systemie plików oraz w **TinyCAD Web z Google Drive, Microsoft OneDrive lub Dropbox**. Edycja przeglądarkowa korzystająca z plików lokalnych obsługuje [wiele arkuszy](../Multiple-Sheet-Drawings/) w jednym rysunku.

## Co umożliwia hierarchia
{: #what-a-hierarchy-gives-you}

W przykładzie wzmacniacza stereofonicznego rysunek nadrzędny pokazuje dwie ścieżki audio. Każda z nich przechodzi przez blok **MONO AMP**. Oba bloki, **U1** i **U2**, wskazują na `Mono amplifier.dsn`. Lewe wejście jest połączone z U1, a prawe wejście z U2. Jeśli zmienisz wartość rezystora na rysunku mono, oba kanały będą używać zaktualizowanej wartości. Sygnały audio biegną osobnymi przewodami narysowanymi na rysunku nadrzędnym. Trzeci blok, **U3**, jest połączony z osobnym rysunkiem zasilacza i zasila oba kanały.

![Schemat stereo z dwoma blokami MONO AMP i panelem Hierarchia, w którym Mono amplifier.dsn widnieje dwukrotnie jako U1 i U2](/v4/Images/projects/hierarchy.png)

*Rysunek nadrzędny pokazuje cały system. Drzewo hierarchii wskazuje każdy połączony rysunek. Znak **+** w nagłówku **Pliki projektów podrzędnych** dodaje arkusz symboli do aktywnego rysunku.*


Podczas generowania listy sieci z rysunku nadrzędnego TinyCAD podąża za łączami i uwzględnia komponenty podrzędne dla każdego umieszczenia. Wyprowadzenie o nazwie `IN` na symbolu podrzędnym łączy przewód nadrzędny podłączony do tego wyprowadzenia z siecią podrzędną oznaczoną etykietą `IN`. W razie potrzeby uzyskania kolejnego poziomu szczegółowości rysunek podrzędny może w ten sam sposób odwoływać się do następnego rysunku podrzędnego.

## Kiedy używać
{: #when-to-use-it}

| Jeśli chcesz… | Użyj… |
| --- | --- |
| Umieścić jeden układ na kilku stronach | [Wielu arkuszy](../Multiple-Sheet-Drawings/) w jednym rysunku. Etykiety o zgodnych nazwach łączą się między tymi arkuszami. |
| Zachować kilka niezależnych rysunków razem | Folderu projektu ze zwykłymi rysunkami. Każdy rysunek można otworzyć i edytować niezależnie. |
| Powtarzać ten sam układ lub przedstawić podsystem jako blok | Projektu hierarchicznego. Umieść podsystem na osobnym rysunku i określ jego połączenia za pomocą nazwanych wyprowadzeń. |

Hierarchia sprawdza się w przypadku powtarzanych kanałów wzmacniacza, czujnika lub sterownika. Przydaje się również w przypadku jednorazowych podsystemów, takich jak zasilacz, gdy rysunek najwyższego poziomu jest czytelniejszy, jeśli szczegóły układu znajdują się na osobnym rysunku. Rysunki wieloarkuszowe można łączyć z hierarchią wieloplikową. Zarówno rysunki nadrzędne, jak i podrzędne mogą zawierać kilka arkuszy schematu. Na przykład rysunek nadrzędny może umieszczać połączone układy czujników na arkuszu Wejścia, a połączony zasilacz na arkuszu Zasilanie. Każdy rysunek podrzędny może używać kilku arkuszy dla własnego układu.

## Tworzenie rysunku podrzędnego
{: #create-a-child-drawing}

1. Otwórz lub utwórz schemat podrzędny w folderze projektu. Narysuj układ na jego zwykłych arkuszach schematu.
2. Otwórz panel **Hierarchia** i wybierz **+** w nagłówku **Pliki projektów podrzędnych**. Podpowiedź przycisku to **Dodaj symbol hierarchiczny**. Przycisk pojawia się tylko wtedy, gdy aktywny rysunek nie ma arkusza symboli. TinyCAD dodaje arkusz **Symbol hierarchiczny** na początku rysunku.
3. Na tym pierwszym arkuszu narysuj obrys bloku i dodaj wyprowadzenie dla każdego połączenia potrzebnego na rysunku nadrzędnym. Nadaj każdemu wyprowadzeniu czytelną nazwę, na przykład `IN`, `OUT` lub `VCC`.
4. Na zwykłych arkuszach schematu podrzędnego dołącz [etykietę sieci](../Labels/) o tej samej nazwie do każdego odpowiedniego połączenia układu. Dopasuj **nazwę** wyprowadzenia do etykiety sieci, uwzględniając pisownię i wielkość liter. Użyj polecenia **Zapisz**, aby TinyCAD mógł połączyć się z plikiem podrzędnym.

Arkusz symboli określa to, co widzi rysunek nadrzędny. Zwykłe arkusze schematu określają, co znajduje się elektrycznie wewnątrz bloku. Zmiana układu w rysunku podrzędnym dotyczy każdego umieszczenia. Sygnały w jednym umieszczeniu łączą się z sygnałami w innym umieszczeniu tylko poprzez rzeczywiste połączenia układu.

![Arkusz Symbol hierarchiczny pliku Mono amplifier.dsn przedstawiający blok wzmacniacza i jego nazwane wyprowadzenia](/v4/Images/projects/child-symbol.png)

*Arkusz Symbol hierarchiczny określa wyprowadzenia i grafikę widoczne na rysunku nadrzędnym. Drugi arkusz schematu zawiera komponenty i przewody.*

## Umieszczanie rysunku podrzędnego w nadrzędnym
{: #place-the-child-in-a-parent}

1. Otwórz rysunek nadrzędny i wybierz arkusz schematu, na którym chcesz umieścić blok.
2. Wybierz **Hierarchia** na lewym pasku narzędzi. W sekcji **Pliki projektów podrzędnych** wybierz nazwę pliku podrzędnego, aby wyświetlić podgląd jego symbolu.
3. Przeciągnij podgląd na schemat. Możesz też kliknąć podgląd, a następnie kliknąć schemat, aby umieścić symbol. Innym sposobem jest kliknięcie prawym przyciskiem myszy rysunku podrzędnego w sekcji **Pliki** i wybranie polecenia **Wstaw jako symbol hierarchiczny**.
4. Połącz wyprowadzenia nowego symbolu z układem nadrzędnym i zapisz rysunek. Jeśli potrzebujesz kolejnej kopii tego samego układu, umieść drugą instancję. Połącz każdą instancję z używanymi przez nią sieciami.

TinyCAD zapisuje każde łącze jako ścieżkę względną względem rysunku nadrzędnego i rozwiązuje je w obrębie folderu projektu. Aby przenieść projekt lub go udostępnić, skopiuj cały folder projektu, zachowując jego wewnętrzny układ folderów.

## Przeglądanie hierarchii
{: #browse-the-hierarchy}

Wybierz rysunek, a następnie otwórz panel **Hierarchia**, aby zobaczyć drzewo lub drzewa, w których się znajduje. Rozwiń wiersz, aby zobaczyć jego rysunki podrzędne, i kliknij nazwę pliku, aby go otworzyć. Na schemacie nadrzędnym kliknij dwukrotnie symbol hierarchiczny, aby otworzyć połączony rysunek na jego arkuszu układu. Jeśli rysunek podrzędny jest użyty dwukrotnie, pojawi się dwukrotnie z osobnymi oznaczeniami. Polecenie **Szukaj w hierarchii** filtruje drzewo według nazwy pliku, ścieżki lub oznaczenia, a także filtruje **Pliki projektów podrzędnych** według nazwy lub ścieżki. Wyczyść wyszukiwanie, aby ponownie wyświetlić wszystkie pozycje.

Drzewo uwzględnia zmiany w rysunkach, które są nadal otwarte i niezapisane. TinyCAD skanuje rysunki projektu i ponownie wykorzystuje swój indeks dla niezmienionych plików. W Desktop skanowanie pomija ścieżki ignorowane przez `.gitignore`. Użyj polecenia **Odśwież hierarchię** po wprowadzeniu zmian poza TinyCAD. Jeśli panel zgłasza osiągnięcie limitu skanowania, otwórz mniejszy folder projektu zawierający odpowiednie rysunki.

## Aktualizowanie symboli i naprawianie łączy
{: #update-symbols-and-repair-links}

TinyCAD ponownie wczytuje połączone symbole podczas otwierania rysunku nadrzędnego. Po edycji arkusza symboli rysunku podrzędnego zapisz go i sprawdź rysunek nadrzędny. Aby odświeżyć umieszczenie w otwartym rysunku nadrzędnym, kliknij je prawym przyciskiem myszy i wybierz polecenie **Wczytaj ponownie połączony schemat**. Jeśli wyprowadzenie zostało przeniesione, zmieniono jego nazwę lub usunięto, sprawdź, czy przewody rysunku nadrzędnego nadal łączą się z właściwymi wyprowadzeniami oraz czy etykiety podrzędne są zgodne.

| Co widzisz | Co sprawdzić |
| --- | --- |
| Zamiast symbolu widnieje **?** | Połączony plik może być niedostępny lub nieczytelny albo jego arkusz symboli hierarchicznych mógł zostać usunięty. Przywróć plik lub jego arkusz symboli albo kliknij blok prawym przyciskiem myszy i wybierz **Zmień połączony schemat…**, aby wskazać właściwy rysunek. |
| W drzewie widnieje **Wykryto cykl** | Łącze prowadzi z powrotem do rysunku znajdującego się już w tej gałęzi. Drzewo kończy się na tym łączu. Usuń lub zastąp łącze, aby przerwać pętlę. Użycie tego samego rysunku podrzędnego w dwóch osobnych gałęziach jest prawidłowe. |
| Wyprowadzenie hierarchiczne nie ma pasującej etykiety | Sprawdź nazwę wyprowadzenia na arkuszu symboli i etykietę sieci układu podrzędnego. |

Błędy łączy sprawdzaj w panelu **Hierarchia**. W Desktop możesz też uruchomić polecenie [Sprawdź reguły projektowe](../Design-Rules-Check/) z rysunku nadrzędnego, aby znaleźć nierozwiązane łącza i niedopasowane porty. Polecenie [Generuj listę sieci](../Generate-Netlist/) zostaje przerwane, jeśli łącze jest nierozwiązane. Napraw zgłoszone problemy przed ponownym wygenerowaniem listy sieci.

## Wypróbuj projekt wzmacniacza stereofonicznego
{: #try-the-stereo-amplifier-project}

Otwórz [Dołączone przykłady](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) w Desktop, Workspace lub połączonym dostawcy chmurowym przeglądarki. Wybierz **Elektronika → Tranzystorowy wzmacniacz słuchawkowy stereo → Otwórz projekt**. TinyCAD kopiuje przykład do folderu projektu i otwiera schemat stereo.

W panelu **Hierarchia** rozwiń **Stereo amplifier.dsn**. Oznaczenia **U1** i **U2** otwierają plik **Mono amplifier.dsn**, a **U3** otwiera plik **Power supply.dsn**. Porównaj lewe i prawe połączenia na rysunku nadrzędnym, aby zobaczyć, jak jeden projekt podrzędny obsługuje dwa niezależne kanały.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Kliknij dwukrotnie blok wzmacniacza mono, aby otworzyć jego układ, wyszukaj U2 w drzewie, a następnie użyj przycisku plus w sekcji Pliki projektów podrzędnych, aby dodać arkusz symboli do nowego rysunku." %}
