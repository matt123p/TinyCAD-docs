---
layout: default
---
# Połącz magazyn w chmurze
{: #connect-cloud-storage}

Edytor w przeglądarce może zapisywać rysunki i projekty na **Google Drive**, **Microsoft OneDrive** lub **Dropbox**. Możesz także otwierać i zapisywać pojedyncze pliki lokalne bez łączenia konta w chmurze. Wersje Desktop i Workspace korzystają z pamięci systemu plików; nie oferują tych połączeń z chmurą.

## Połącz usługę
{: #connect-a-provider}

Aby otworzyć plik z chmury, wybierz **Plik → Otwórz** i wybierz usługę. Jeśli usługa nie jest połączona, TinyCAD poprosi o zalogowanie się, a po połączeniu otworzy selektor plików. Możesz także w dowolnym momencie połączyć usługę z poziomu paska narzędzi.

1. Otwórz [TinyCAD w przeglądarce](https://online.tinycad.net/fs).
2. Otwórz **Połączenia z chmurą (Cloud connections)** w prawym górnym rogu. Po połączeniu ten sam przycisk pokazuje usługę i nazwę Twojego konta. Kliknij nazwę, aby zobaczyć dostępne działania bezpośrednio; nie ma dodatkowego podmenu.
3. Wybierz **Połącz z Google Drive (Connect to Google Drive)**, **Połącz z Microsoft OneDrive (Connect to Microsoft OneDrive)** lub **Połącz z Dropbox (Connect to Dropbox)**.

   ![Menu połączeń z chmurą z opcjami połączenia z Google Drive, Microsoft OneDrive lub Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Przeczytaj wyjaśnienie dotyczące dostępu i powiązaną [politykę prywatności TinyCAD](https://www.tinycad.net/Privacy#cloud-storage), a następnie wybierz **Zaloguj się (Sign in)**.

   ![Okno dialogowe TinyCAD „Połącz z Dropbox” wyjaśnia dostęp do folderu aplikacji i zawiera przycisk Zaloguj się](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Zaloguj się do usługi i wyraź zgodę w drugim oknie. Zezwól na wyskakujące okienka logowania, jeśli przeglądarka je blokuje. Po zakończeniu łączenia wróć do TinyCAD.

Z TinyCAD może być połączona tylko jedna usługa chmurowa naraz. Połączenie z inną usługą powoduje wylogowanie z pozostałych połączeń chmurowych TinyCAD. Nie powoduje to wylogowania z własnej witryny usługi ani usunięcia plików.

## Do jakich plików ma dostęp TinyCAD?
{: #which-files-can-tinycad-access}

| Usługa | Dostępne pliki |
| --- | --- |
| **Microsoft OneDrive** | Dedykowany folder aplikacji TinyCAD, zwykle w lokalizacji `Apps/<application name>`, oraz jego podfoldery. TinyCAD nie ma dostępu do plików poza tym folderem. |
| **Dropbox** | Dedykowany folder aplikacji TinyCAD i jego podfoldery. Integracja korzysta z typu dostępu Dropbox **Folder aplikacji (App folder)**, a nie **Pełny dostęp do Dropbox (Full Dropbox)**. Pliki poza specjalnym folderem są niedostępne. |
| **Google Drive** | Pliki i foldery utworzone lub przesłane przez TinyCAD, a także pliki jawnie otwarte w TinyCAD. TinyCAD nie może przeglądać pozostałych plików na Dysku. Google Drive przechowuje również ustawienia specyficzne dla aplikacji TinyCAD. |

W przypadku OneDrive i Dropbox przenieś lub skopiuj istniejący rysunek do specjalnego folderu aplikacji za pomocą własnego menedżera plików usługi. W przypadku Google Drive utworzenie folderu projektu nie upoważnia automatycznie do dostępu do wszystkich istniejących w nim plików. Możesz skopiować lokalne rysunki do projektu, przeciągając je do panelu **Pliki (Files)** w TinyCAD. Po zalogowaniu się do Google Drive TinyCAD prosi o zezwolenie na wyświetlanie w menu **Otwórz za pomocą (Open with)** na Dysku. Po udzieleniu zgody możesz otwierać obsługiwane pliki bezpośrednio z Dysku.

Okno logowania wyjaśnia zakres uprawnień przed udzieleniem zgody. Jeśli Dropbox prosi o dostęp **Pełny dostęp do Dropbox (Full Dropbox)** zamiast dostępu do folderu aplikacji, anuluj i skontaktuj się z operatorem TinyCAD; te typy dostępu konfiguruje się oddzielnie w Dropbox.

## Projekty i zwykłe pliki
{: #projects-and-ordinary-files}

Wybierz **Plik → Otwórz projekt… (File → Open project…)** i wybierz usługę w selektorze projektów. Jeśli musisz się zalogować, użyj przycisku **Połącz z (Connect to)** danej usługi w selektorze. Po połączeniu możesz otworzyć istniejący projekt lub utworzyć nowy.

Selektor projektów wyświetla foldery najwyższego poziomu w dostępnej pamięci połączonej usługi. Projekty Google Drive znajdują się bezpośrednio w **Mój dysk (My Drive)**; projekty OneDrive i Dropbox znajdują się w folderze aplikacji TinyCAD. Projekty mogą zawierać podfoldery. Informacje o tworzeniu, otwieraniu i usuwaniu folderów projektów znajdziesz w sekcji [Projekty](../Projects/).

![Okno dialogowe Otwórz projekt z wybraną usługą Microsoft OneDrive i przykładowym folderem Wzmacniacz stereo gotowym do otwarcia](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Plik → Otwórz (File → Open)** pozostaje dostępne, gdy projekt jest otwarty. Rysunek znajdujący się w projekcie otwiera się wraz z plikami projektu. Plik spoza projektu otwiera się w osobnym oknie TinyCAD lub karcie przeglądarki, pozostawiając bieżący projekt i niezapisane zmiany bez zmian. **Ostatnio otwarte (Open Recent)** działa tak samo. To zachowanie dotyczy również wersji Desktop i Workspace, które korzystają z systemów plików.

Mały wskaźnik obracający się na pasku tytułu informuje o trwającej operacji w chmurze. Nie zasłania ani nie blokuje edytora. Przed zamknięciem okna poczekaj na zakończenie zapisywania.

## Rozłącz
{: #disconnect}

Kliknij nazwę konta i wybierz **Rozłącz (Disconnect)<provider>**. TinyCAD usuwa swój plik cookie połączenia. Pliki pozostają u dostawcy usługi. Zgoda udzielona usłudze może pozostać aktywna do czasu jej odwołania w ustawieniach konta tej usługi.

## Prywatność i pliki cookie połączenia
{: #privacy-and-connection-cookies}

Logowanie obsługuje bezpośrednio dostawca usługi. TinyCAD nigdy nie otrzymuje ani nie przechowuje hasła do konta u dostawcy. Otrzymuje natomiast tokeny autoryzacyjne i podstawowe dane konta, takie jak nazwa wyświetlana i identyfikator konta, aby wykonać żądane operacje.

Dane te są przechowywane w zaszyfrowanym pliku cookie przeglądarki z atrybutami Secure i HttpOnly przez maksymalnie 30 dni od nawiązania połączenia. Oddzielny plik cookie używany podczas procesu logowania jest ważny maksymalnie 10 minut. Zaplecze tymczasowo odszyfrowuje plik cookie na potrzeby żądań do dostawcy; nie zapisuje tych danych uwierzytelniających do chmury ani profili w bazie danych kont TinyCAD.

Zawartość i metadane plików w chmurze przechodzą tymczasowo przez zaplecze TinyCAD, aby wykonać żądane operacje. TinyCAD nie przechowuje kopii plików z chmury po stronie serwera, nie sprawdza ręcznie ich zawartości ani nie wykorzystuje ich do niezwiązanych z tym celów analitycznych, reklamowych lub trenowania modeli. Dostawca przechowuje pliki zgodnie z własnymi zasadami. Przeglądarka może zachowywać ostatnio używane ścieżki, preferencje dostawcy i stan interfejsu projektu do czasu wyczyszczenia jej pamięci.

Więcej informacji o przechowywaniu danych, rejestrowaniu zdarzeń oraz odrębnych przepływach danych dotyczących publicznych przesyłanych plików i opcjonalnych narzędzi AI znajdziesz w [polityce prywatności TinyCAD](https://www.tinycad.net/Privacy#cloud-storage).
