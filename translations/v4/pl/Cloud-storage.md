---
layout: default
---
# Przechowywanie w chmurze
{: #cloud-storage}

Edytor przeglądarkowy może zapisywać rysunki i projekty na **Google Drive**, **Microsoft OneDrive** lub **Dropbox**. Możesz też otwierać i zapisywać pojedyncze pliki lokalne bez łączenia konta w chmurze. Wersje Desktop i Workspace korzystają z systemu plików i nie oferują tych połączeń z chmurą.

## Łączenie z dostawcą
{: #connect-a-provider}

Aby otworzyć plik z chmury, wybierz **Plik → Otwórz (File → Open)** i wskaż dostawcę. Jeśli nie ma połączenia z tym dostawcą, TinyCAD poprosi o zalogowanie się i po połączeniu otworzy okno wyboru pliku. Możesz też w dowolnym momencie połączyć się z poziomu paska narzędzi.

1. Otwórz [TinyCAD w przeglądarce](https://online.tinycad.net/fs).
2. Otwórz **Połączenia z chmurą (Cloud connections)** w prawym górnym rogu. Po nawiązaniu połączenia ten sam przycisk pokazuje dostawcę i nazwę konta. Kliknij nazwę, aby wyświetlić dostępne działania; nie ma dodatkowego podmenu.
3. Wybierz **Połącz z Google Drive (Connect to Google Drive)**, **Połącz z Microsoft OneDrive (Connect to Microsoft OneDrive)** lub **Połącz z Dropbox (Connect to Dropbox)**.

   ![Menu połączeń z chmurą z opcjami połączenia z Google Drive, Microsoft OneDrive lub Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Zapoznaj się z informacją o dostępie i z powiązaną [polityką prywatności TinyCAD](https://www.tinycad.net/Privacy#cloud-storage), a następnie wybierz **Zaloguj się (Sign in)**.

   ![Okno dialogowe TinyCAD „Połącz z Dropbox” wyjaśnia dostęp do folderu aplikacji i zawiera przycisk Zaloguj się](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Zaloguj się u dostawcy i wyraź zgodę w drugim oknie. Zezwól na wyskakujące okna logowania, jeśli przeglądarka je blokuje. Po nawiązaniu połączenia wróć do TinyCAD.

W danym momencie TinyCAD może być połączony tylko z jednym dostawcą chmury. Połączenie z innym dostawcą powoduje wylogowanie z pozostałych połączeń chmurowych TinyCAD. Nie powoduje to wylogowania z witryny dostawcy ani usunięcia plików.

## Do jakich plików TinyCAD ma dostęp?
{: #which-files-can-tinycad-access}

| Dostawca | Dostępne pliki |
| --- | --- |
| **Microsoft OneDrive** | Dedykowany folder aplikacji TinyCAD, zwykle pod adresem `Apps/<application name>`, oraz jego podfoldery. TinyCAD nie ma dostępu do plików poza tym folderem. |
| **Dropbox** | Dedykowany folder aplikacji TinyCAD i jego podfoldery. Integracja korzysta z typu dostępu Dropbox **Folder aplikacji (App folder)**, a nie **Pełny dostęp do Dropbox (Full Dropbox)**. Pliki poza specjalnym folderem są niedostępne. |
| **Google Drive** | Pliki i foldery utworzone lub przesłane przez TinyCAD, a także pliki, które jawnie otworzysz za pomocą TinyCAD. TinyCAD nie może przeglądać pozostałych plików na Drive. Google Drive przechowuje też ustawienia właściwe dla aplikacji TinyCAD. |

W przypadku OneDrive i Dropbox przenieś lub skopiuj istniejący rysunek do specjalnego folderu aplikacji za pomocą własnego menedżera plików dostawcy. W przypadku Google Drive utworzenie folderu projektu nie powoduje automatycznego uzyskania uprawnień do wszystkich istniejących plików w tym folderze. Możesz skopiować lokalne rysunki do projektu, przeciągając je do panelu **Pliki (Files)** w TinyCAD. Po zalogowaniu do Google Drive TinyCAD poprosi o zgodę na wyświetlanie w menu Drive **Otwórz za pomocą (Open with)**. Po udzieleniu zgody możesz otwierać obsługiwane pliki bezpośrednio z Drive.

Okno logowania wyjaśnia zakres uprawnień, zanim wyrazisz na nie zgodę. Jeśli Dropbox zażąda dostępu **Pełny dostęp do Dropbox (Full Dropbox)** zamiast dostępu do folderu aplikacji, anuluj i skontaktuj się z operatorem TinyCAD; Dropbox konfiguruje te typy dostępu osobno.

## Projekty i zwykłe pliki
{: #projects-and-ordinary-files}

Wybierz **Plik → Otwórz projekt… (File → Open project…)** i wskaż dostawcę w oknie wyboru projektu. Jeśli musisz się zalogować, użyj przycisku **Połącz z (Connect to)** danego dostawcy w tym oknie. Po połączeniu możesz otworzyć istniejący projekt lub utworzyć nowy.

Okno wyboru projektu wyświetla foldery najwyższego poziomu w dostępnej przestrzeni dyskowej połączonego dostawcy. Projekty na Google Drive znajdują się bezpośrednio w **Mój dysk (My Drive)**, a projekty w OneDrive i Dropbox — w folderze aplikacji TinyCAD. Projekty mogą zawierać podfoldery. Informacje o tworzeniu, otwieraniu i usuwaniu folderów projektów znajdziesz w sekcji [Projekty](../Projects/).

![Okno dialogowe Otwórz projekt z wybranym Microsoft OneDrive i przykładowym folderem Stereo amplifier gotowym do otwarcia](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

Opcja **Plik → Otwórz (File → Open)** pozostaje dostępna po otwarciu projektu. Rysunek znajdujący się w projekcie otwiera się wraz z plikami projektu. Plik spoza projektu otwiera się w osobnym oknie TinyCAD lub karcie przeglądarki, pozostawiając bieżący projekt i niezapisane zmiany bez zmian. Tak samo działa opcja **Otwórz ostatnie (Open Recent)**. Dotyczy to również wersji Desktop i Workspace, które korzystają z własnych systemów plików.

Mała ikona ładowania na pasku tytułu sygnalizuje trwającą operację w chmurze. Nie zasłania ani nie blokuje edytora. Przed zamknięciem okna poczekaj na zakończenie zapisywania.

## Rozłączanie
{: #disconnect}

Kliknij nazwę konta i wybierz **Rozłącz (Disconnect)<provider>**. TinyCAD usuwa swój plik cookie połączenia. Pliki pozostają u dostawcy chmury. Zgoda udzielona dostawcy może pozostać aktywna, dopóki nie cofniesz jej osobno w ustawieniach konta u tego dostawcy.

## Prywatność i pliki cookie połączenia
{: #privacy-and-connection-cookies}

Logowanie obsługuje bezpośrednio dostawca. TinyCAD nigdy nie otrzymuje ani nie przechowuje hasła do konta u dostawcy. Otrzymuje natomiast tokeny autoryzacyjne i podstawowe dane konta, takie jak nazwa wyświetlana i identyfikator konta, aby wykonać żądane operacje.

Dane te są przechowywane w zaszyfrowanym pliku cookie przeglądarki z atrybutami Secure i HttpOnly przez maksymalnie 30 dni od nawiązania połączenia. Osobny plik cookie używany w procesie logowania jest ważny przez maksymalnie 10 minut. Zaplecze tymczasowo odszyfrowuje plik cookie na potrzeby żądań do dostawcy; nie zapisuje tych danych logowania do chmury ani profili w bazie danych kont TinyCAD.

Zawartość plików w chmurze i ich metadane przechodzą tymczasowo przez zaplecze TinyCAD, aby wykonać żądane operacje. TinyCAD nie przechowuje kopii plików w chmurze po stronie serwera, nie przegląda ręcznie ich zawartości ani nie wykorzystuje ich do niezwiązanych z tym analiz, reklam czy trenowania modeli. Dostawca przechowuje pliki zgodnie z własnymi zasadami. Przeglądarka może zachować ostatnio używane ścieżki, ustawienia dostawcy i stan interfejsu projektu do czasu wyczyszczenia jej pamięci.

Informacje o przechowywaniu danych, rejestrowaniu zdarzeń i odrębnych przepływach danych dla publicznych przesyłanych plików oraz opcjonalnych narzędzi AI znajdziesz w [polityce prywatności TinyCAD](https://www.tinycad.net/Privacy#cloud-storage).
