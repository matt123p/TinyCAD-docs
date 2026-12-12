---
layout: default
---
# Uruchamianie TinyCAD Web
{: #start-tinycad-web}

TinyCAD w wersji Web działa w przeglądarce bez instalacji. Otwiera rysunki `.dsn` i skompresowane rysunki `.dzn` oraz biblioteki `.tclib` zgodne z TinyCAD Desktop.

## Zanim rozpoczniesz
{: #before-you-start}

Używaj aktualnej przeglądarki. Chrome lub Edge zapewniają bezpośredni dostęp do plików lokalnych, jeśli przeglądarka obsługuje tę funkcję; w innych przeglądarkach można korzystać z przepływu przesyłania i pobierania plików lokalnych. Podczas łączenia z pamięcią masową w chmurze zezwól na wyświetlenie wyskakującego okienka logowania dostawcy. Przeczytaj [Warunki użytkowania](https://www.tinycad.net/TCs) i [Politykę prywatności](https://www.tinycad.net/Privacy).

## Otwórz TinyCAD
{: #open-tinycad}

Przejdź do <https://online.tinycad.net/fs>. Możesz pracować z lokalnym rysunkiem lub połączyć się z Google Drive, Microsoft OneDrive albo Dropbox w tym samym edytorze przeglądarkowym. Starszy adres `/ga` nie jest wymagany do wyboru Google Drive.

Na stronie powitalnej dostępne są opcje **Nowy rysunek (New drawing)** i **Otwórz plik… (Open file…)**. Elementy sterujące projektem będą dostępne po połączeniu z dostawcą chmury. Aby uzyskać pomoc, skorzystaj z [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Zapisz rysunek lokalnie
{: #save-a-local-drawing}

Wybierz **Nowy rysunek (New drawing)** lub **Otwórz plik… → Plik lokalny (Open file… → Local file)**. Zapisz plik za pomocą selektora plików przeglądarki, jeśli jest dostępny; w przeciwnym razie pobierz zapisaną kopię. Do pracy z pojedynczymi plikami lokalnymi nie jest wymagane połączenie z chmurą. Wersja przeglądarkowa obsługująca pliki lokalne nie tworzy projektu opartego na systemie plików.

## Zapisz w pamięci masowej w chmurze
{: #save-in-cloud-storage}

1. Otwórz **Połączenia z chmurą (Cloud connections)** na pasku tytułu i wybierz dostawcę.
2. Zapoznaj się z informacjami o dostępie w oknie dialogowym połączenia i wybierz **Zaloguj się (Sign in)**.
3. Zaloguj się i wyraź zgodę u dostawcy, a następnie wróć do TinyCAD.
4. Użyj polecenia **Plik → Otwórz (File → Open)**, aby wybrać plik lokalny lub połączonego dostawcę. Zapisuj pliki w chmurze z powrotem u tego dostawcy.
5. Kliknij nazwę połączonego konta, aby rozłączyć się lub zmienić dostawcę. Logowanie do Google Drive wymaga również zgody na dodanie w Drive opcji **Otwórz za pomocą TinyCAD (Open with TinyCAD)**.

TinyCAD może być połączony jednocześnie tylko z jednym dostawcą chmury. OneDrive i Dropbox są ograniczone do specjalnego folderu aplikacji TinyCAD i jego podfolderów. Google Drive udostępnia pliki utworzone lub przesłane przez TinyCAD oraz pliki jawnie otwarte w TinyCAD. Szczegółowe informacje o uprawnieniach zawiera sekcja [Pamięć masowa w chmurze](../Cloud-storage/).

## Rozpocznij projekt
{: #start-a-project}

Po nawiązaniu połączenia wybierz **Plik → Otwórz projekt… (File → Open project…)**. W oknie dialogowym projektu wybierz dostawcę, a następnie otwórz istniejący folder lub wybierz **Nowy projekt → Utwórz i otwórz (New project → Create and open)**. Elementy sterujące projektem są nieaktywne, gdy przeglądarka jest odłączona. Informacje o operacjach na folderach, bibliotekach udostępnionych i połączonych schematach znajdziesz w sekcji [Projekty](../Projects/).

Gdy projekt jest otwarty, polecenia **Otwórz (Open)** i **Ostatnio otwierane (Open Recent)** otwierają rysunki znajdujące się w tym projekcie. Pliki spoza projektu otwierają się w osobnym oknie lub na karcie TinyCAD, dzięki czemu bieżący projekt pozostaje otwarty.

## Prywatność
{: #privacy}

Edycja lokalnego rysunku nie przesyła go za pośrednictwem integracji z pamięcią masową w chmurze. Operacje w chmurze tymczasowo przekazują zawartość plików i metadane przez zaplecze TinyCAD; TinyCAD nie przechowuje kopii plików z chmury po stronie serwera ani nie przegląda ręcznie ich zawartości. Hasła do usług dostawców nigdy nie trafiają do TinyCAD. Tokeny autoryzacyjne i podstawowe dane profilu są przechowywane w zaszyfrowanym pliku cookie przeglądarki, a nie w bazie danych kont TinyCAD. Przeczytaj [Informacje o prywatności pamięci masowej w chmurze](../Cloud-storage/#privacy-and-connection-cookies) oraz [pełną politykę prywatności](https://www.tinycad.net/Privacy#cloud-storage).

Opcjonalne wyszukiwania online, analityka, publiczne przesyłanie plików i funkcje AI mają odrębne przepływy danych. Wybór pliku lokalnego nie wyłącza automatycznie tych funkcji.

## Następny krok
{: #next-step}

Przejdź do sekcji [Twój pierwszy rysunek](../Your-first-drawing/) lub wróć do [Pierwsze kroki](../Getting-started/).
