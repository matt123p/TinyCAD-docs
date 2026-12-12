---
layout: default
---
# Ponowne używanie układów i naprawianie łączy
{: #reuse-circuits-and-repair-links}

Schemat hierarchiczny pozwala narysować układ raz, zapisać go we własnym pliku i używać jako bloku w innym schemacie. **Nadrzędny** jest rysunek przedstawiający blok i otaczające go przewody. **Podrzędny** jest połączony plik zawierający elementy i przewody wewnątrz tego bloku. Wyprowadzenia bloku określają, z którymi połączeniami podrzędnego układu można połączyć przewody na schemacie nadrzędnym.

Hierarchia wieloplikowa, panel **Hierarchia** i **Pliki projektów podrzędnych** są dostępne w [trybie projektu](../Projects/) w **TinyCAD v4 Desktop**, edycji Workspace opartej na systemie plików oraz **TinyCAD Web z Google Drive, Microsoft OneDrive lub Dropbox**. Edycja przeglądarkowa korzystająca z plików lokalnych obsługuje [wiele arkuszy](../Multiple-Sheet-Drawings/) w pojedynczym rysunku.

## Co daje hierarchia
{: #what-a-hierarchy-gives-you}

W przykładzie wzmacniacza stereo schemat nadrzędny przedstawia dwie ścieżki audio. Każda ścieżka przechodzi przez blok **MONO AMP**. Oba bloki, **U1** i **U2**, wskazują na `Mono amplifier.dsn`. Wejście lewego kanału jest połączone z U1, a prawego z U2. Jeśli zmienisz wartość rezystora na rysunku układu mono, oba kanały będą korzystać ze zaktualizowanej wartości. Ich sygnały audio biegną oddzielnymi przewodami narysowanymi na schemacie nadrzędnym. Trzeci blok, **U3**, jest połączony z osobnym rysunkiem zasilacza i zasila oba kanały.

![Schemat stereo z dwoma blokami MONO AMP oraz panelem Hierarchia, w którym Mono amplifier.dsn widnieje dwukrotnie jako U1 i U2](/v4/Images/projects/hierarchy.png)

*Schemat nadrzędny przedstawia cały układ. Drzewo hierarchii wskazuje każdy połączony rysunek. Przycisk **+** w nagłówku **Pliki projektów podrzędnych** dodaje arkusz symboli do aktywnego rysunku.*

Podczas generowania listy połączeń ze schematu nadrzędnego TinyCAD podąża za łączami i uwzględnia elementy podrzędne dla każdego wystąpienia. Wyprowadzenie o nazwie `IN` na symbolu podrzędnym łączy przewód nadrzędny podłączony do tego wyprowadzenia z siecią podrzędną oznaczoną etykietą `IN`. W razie potrzeby uzyskania kolejnego poziomu szczegółowości element podrzędny można połączyć z następnym elementem podrzędnym w ten sam sposób.

## Kiedy używać hierarchii
{: #when-to-use-it}

| Jeśli chcesz… | Użyj… |
| --- | --- |
| Umieścić jeden układ na kilku stronach | [Wielu arkuszy](../Multiple-Sheet-Drawings/) w jednym rysunku. Etykiety o takich samych nazwach łączą te arkusze. |
| Przechowywać razem kilka niezależnych rysunków | Folderu projektu ze zwykłymi rysunkami. Każdy rysunek można otwierać i edytować niezależnie. |
| Powtarzać ten sam układ lub przedstawiać podsystem jako blok | Projektu hierarchicznego. Umieść podsystem na osobnym rysunku i określ jego połączenia za pomocą nazwanych wyprowadzeń. |

Hierarchia sprawdza się w przypadku powtarzanych kanałów wzmacniacza, czujnika lub sterownika. Jest też przydatna dla pojedynczych podsystemów, takich jak zasilacz, gdy schemat najwyższego poziomu będzie czytelniejszy, jeśli szczegóły układu znajdą się na osobnym rysunku. Rysunki wieloarkuszowe można łączyć z hierarchią wieloplikową. Zarówno rysunki nadrzędne, jak i podrzędne mogą zawierać kilka arkuszy schematu. Na przykład rysunek nadrzędny może umieszczać połączone układy czujników na arkuszu Wejścia, a połączony zasilacz na arkuszu Zasilanie. Każdy układ podrzędny może używać kilku arkuszy dla własnego układu.

## Tworzenie rysunku podrzędnego
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Wygeneruj blok wielokrotnego użytku**

Poproś asystenta o narysowanie układu na schemacie podrzędnym i oznaczenie jego połączeń etykietami. Dopasuj te etykiety do wyprowadzeń dodanych na symbolu hierarchicznym.

[Połącz z asystentem AI  ](../AI-Setup/)
[Utwórz blok i używaj go ponownie](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Otwórz lub utwórz schemat podrzędny w folderze projektu. Narysuj układ na jego zwykłych arkuszach schematu.
2. Otwórz panel **Hierarchia** i wybierz **+** w nagłówku **Pliki projektów podrzędnych**. Podpowiedź tego przycisku brzmi **Dodaj symbol hierarchiczny**. Przycisk jest widoczny tylko wtedy, gdy aktywny rysunek nie zawiera arkusza symboli. TinyCAD dodaje na początku rysunku arkusz **Symbol hierarchiczny**.
3. Na tym pierwszym arkuszu narysuj obrys bloku i dodaj wyprowadzenie dla każdego połączenia wymaganego przez schemat nadrzędny. Nadaj każdemu wyprowadzeniu czytelną nazwę, na przykład `IN`, `OUT` lub `VCC`.
4. Na zwykłych arkuszach schematu podrzędnego dołącz [etykietę sieci](../Labels/) o tej samej nazwie do każdego odpowiadającego jej połączenia układu. Dopasuj **nazwę** wyprowadzenia do etykiety sieci, zachowując pisownię i wielkość liter. Użyj polecenia **Zapisz**, aby TinyCAD mógł połączyć się z plikiem podrzędnym.

Arkusz symboli określa, co widzi schemat nadrzędny. Zwykłe arkusze schematu określają, co znajduje się elektrycznie wewnątrz bloku. Zmiana układu podrzędnego ma zastosowanie do każdego jego wystąpienia. Sygnały w jednym wystąpieniu są łączone z sygnałami w innym tylko przez rzeczywiste połączenia układu.

![Arkusz Symbol hierarchiczny pliku Mono amplifier.dsn przedstawiający blok wzmacniacza i jego nazwane wyprowadzenia](/v4/Images/projects/child-symbol.png)

*Arkusz Symbol hierarchiczny określa wyprowadzenia i grafikę widoczne na schemacie nadrzędnym. Pozostały arkusz schematu zawiera elementy i przewody.*

## Umieszczanie układu podrzędnego na schemacie nadrzędnym
{: #place-the-child-in-a-parent}

1. Otwórz rysunek nadrzędny i wybierz arkusz schematu, na którym chcesz umieścić blok.
2. Wybierz **Hierarchia** na lewym pasku narzędzi. W sekcji **Pliki projektów podrzędnych** wybierz nazwę pliku podrzędnego, aby wyświetlić podgląd jego symbolu.
3. Przeciągnij podgląd na schemat. Możesz też kliknąć podgląd, a następnie kliknąć schemat, aby umieścić symbol. Innym sposobem jest kliknięcie prawym przyciskiem myszy rysunku podrzędnego w sekcji **Pliki** i wybranie polecenia **Wstaw jako symbol hierarchiczny**.
4. Połącz wyprowadzenia nowego symbolu z układem nadrzędnym i zapisz rysunek. Jeśli potrzebujesz kolejnej kopii tego samego układu, umieść drugie wystąpienie. Połącz każde wystąpienie z odpowiednimi sieciami.

TinyCAD zapisuje każde łącze jako ścieżkę względną względem rysunku nadrzędnego i rozwiązuje ją w obrębie folderu projektu. Aby przenieść projekt lub go udostępnić, skopiuj cały folder projektu i zachowaj jego wewnętrzny układ folderów.

## Przeglądanie hierarchii
{: #browse-the-hierarchy}

Wybierz rysunek, a następnie otwórz panel **Hierarchia**, aby zobaczyć drzewa, w których się on znajduje. Rozwiń wiersz, aby zobaczyć jego elementy podrzędne, i kliknij nazwę pliku, aby otworzyć dany rysunek. Na schemacie nadrzędnym kliknij dwukrotnie symbol hierarchiczny, aby otworzyć połączony rysunek na jego arkuszu układu. Jeśli układ podrzędny jest użyty dwukrotnie, pojawi się dwa razy z osobnymi oznaczeniami. Pole **Wyszukaj w hierarchii** filtruje drzewo według nazwy pliku, ścieżki lub oznaczenia, a także filtruje sekcję **Pliki projektów podrzędnych** według nazwy lub ścieżki. Wyczyść pole wyszukiwania, aby ponownie wyświetlić wszystkie pozycje.

Drzewo uwzględnia zmiany w rysunkach, które są nadal otwarte i niezapisane. TinyCAD skanuje rysunki projektu i ponownie wykorzystuje indeks dla niezmienionych plików. W Desktop skanowanie pomija ścieżki ignorowane przez `.gitignore`. Użyj polecenia **Odśwież hierarchię** po wprowadzeniu zmian poza TinyCAD. Jeśli panel zgłasza limit skanowania, otwórz mniejszy folder projektu zawierający odpowiednie rysunki.

## Aktualizowanie symboli i naprawianie łączy
{: #update-symbols-and-repair-links}

TinyCAD ponownie wczytuje połączone symbole podczas otwierania rysunku nadrzędnego. Po edycji arkusza symboli elementu podrzędnego zapisz go i sprawdź rysunek nadrzędny. Aby odświeżyć wystąpienie w otwartym rysunku nadrzędnym, kliknij je prawym przyciskiem myszy i wybierz polecenie **Wczytaj ponownie połączony schemat**. Jeśli przeniesiesz, zmienisz nazwę lub usuniesz wyprowadzenie, sprawdź, czy przewody na schemacie nadrzędnym nadal łączą się z właściwymi wyprowadzeniami oraz czy etykiety elementu podrzędnego są zgodne.

| Co widzisz | Co sprawdzić |
| --- | --- |
| **?** zamiast symbolu | Połączony plik może być nieobecny lub nieczytelny albo jego arkusz symbolu hierarchicznego mógł zostać usunięty. Przywróć plik lub jego arkusz symboli albo kliknij blok prawym przyciskiem myszy i wybierz polecenie **Zmień połączony schemat…**, aby wybrać właściwy rysunek. |
| **Wykryto cykl** w drzewie | Łącze prowadzi z powrotem do rysunku już znajdującego się w tej gałęzi. Drzewo kończy się na tym łączu. Usuń lub zastąp łącze, aby przerwać pętlę. Użycie tego samego układu podrzędnego w dwóch oddzielnych gałęziach jest dozwolone. |
| Wyprowadzenie hierarchiczne nie ma pasującej etykiety | Sprawdź nazwę wyprowadzenia na arkuszu symboli i etykietę sieci układu na schemacie podrzędnym. |

Błędy łączy są wyświetlane w panelu **Hierarchia**. W Desktop możesz również uruchomić [sprawdzanie reguł projektowych](../Design-Rules-Check/) z poziomu rysunku nadrzędnego, aby znaleźć nierozwiązane łącza i niedopasowane porty. Polecenie [Generuj listę połączeń](../Generate-Netlist/) zostaje przerwane, jeśli łącze jest nierozwiązane. Usuń zgłoszone problemy przed ponownym wygenerowaniem listy połączeń.

## Wypróbuj projekt wzmacniacza stereo
{: #try-the-stereo-amplifier-project}

Otwórz [dołączone przykłady](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) w Desktop, Workspace lub przeglądarce połączonej z dostawcą usług chmurowych. Wybierz **Elektronika → Tranzystorowy wzmacniacz słuchawkowy stereo → Otwórz projekt**. TinyCAD kopiuje przykład do folderu projektu i otwiera schemat stereo.

W panelu **Hierarchia** rozwiń **Stereo amplifier.dsn**. Oznaczenia **U1** i **U2** otwierają **Mono amplifier.dsn**, natomiast **U3** otwiera **Power supply.dsn**. Porównaj połączenia lewego i prawego kanału na schemacie nadrzędnym, aby zobaczyć, jak jeden projekt podrzędny obsługuje dwa niezależne kanały.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Kliknij dwukrotnie blok wzmacniacza mono, aby otworzyć jego układ, wyszukaj U2 w drzewie, a następnie użyj przycisku plus w sekcji Pliki projektów podrzędnych, aby dodać arkusz symboli do nowego rysunku." %}

Przed wysłaniem projektu [przetestuj jego kopię obejmującą cały projekt](../Share-projects/).
