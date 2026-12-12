---
layout: default
---
# Różnice funkcji
{: #feature-differences}

Ta strona podsumowuje najważniejsze różnice między TinyCAD w przeglądarce a wersją na komputer.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Obsługiwane</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Niedostępne</span>
</div>

<div class="comparison-table-wrap">
	<table class="comparison-table">
		<colgroup>
			<col class="comparison-col-feature" />
			<col class="comparison-col-browser" />
			<col class="comparison-col-app" />
			<col class="comparison-col-v3" />
			<col class="comparison-col-notes" />
		</colgroup>
		<caption>Porównanie funkcji TinyCAD w przeglądarce, aplikacji na komputer i TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Funkcja</th>
				<th scope="col">TinyCAD (przeglądarka)</th>
				<th scope="col">TinyCAD (aplikacja)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Uwagi</th>
			</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Podstawowa edycja i biblioteki</th>
			</tr>
			<tr>
				<th scope="row">Edycja symboli, bibliotek i obwodów wspomagana przez AI</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Tylko aplikacja na komputer; asystent AI (chatbot) nie jest dostępny w wersji przeglądarkowej. Połącz się z dostawcą AI za pomocą funkcji Czat, używając klucza API, odpowiedniego konta ChatGPT lub lokalnego Ollama. Zobacz <a href="../AI-Assistant/">Konfiguracja asystenta AI i podpowiedzi</a>.</td>
			</tr>
			<tr>
				<th scope="row">Wczytywanie/zapisywanie plików TinyCAD <code>.dsn</code> Pliki</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>TinyCAD w przeglądarce dąży do pełnej zgodności formatów plików z wersją na komputer.</td>
			</tr>
			<tr>
				<th scope="row">Wczytywanie/zapisywanie skompresowanych plików TinyCAD <code>.dzn</code> Pliki</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Pliki rysunków oparte na ZIP, zawierające konfigurację symulacji i opcjonalne wyniki. Zobacz <a href="../Simulation/#dzn-simulation-drawings">pliki symulacji</a>.</td>
			</tr>
			<tr>
				<th scope="row">Foldery projektów, panel Pliki i karty plików</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to przechowywania w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Wybierz folder bezpośrednio w Moim dysku lub w folderze aplikacji TinyCAD na OneDrive albo Dropbox. Wersja na komputer i Workspace mogą otwierać folder lokalny. Upuść pliki lokalne w panelu Pliki, aby skopiować je do projektu. Zobacz <a href="../Projects/">Projekty</a>.</td>
			</tr>
			<tr>
				<th scope="row">Niestandardowe biblioteki przypisane do projektu</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to przechowywania w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Tryb projektu zapamiętuje listę niestandardowych bibliotek dla każdego folderu. Wszystkie wersje obsługują również zwykłe biblioteki niestandardowe.</td>
			</tr>
			<tr>
				<th scope="row">Zintegrowana kontrola wersji Git</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Dostępna w trybie projektu po zainstalowaniu Git. Zobacz <a href="../Project-Source-Control/">Kontrola źródła projektu</a>.</td>
			</tr>
			<tr>
				<th scope="row">Formatowanie Markdown w polach tekstowych</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W starszych wersjach używany jest zwykły tekst. Zobacz <a href="../Text/#markdown-text-boxes">Pola tekstowe Markdown</a>.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa języków interfejsu</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Zobacz <a href="../Language-translation/">Tłumaczenie języka</a>.</td>
			</tr>
			<tr>
				<th scope="row">Wczytywanie/edycja bibliotek TinyCAD <code>.tclib</code> Pliki</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>Zobacz <a href="../Custom-symbol-libraries/">biblioteki niestandardowe</a>.</td>
			</tr>
			<tr>
				<th scope="row">Dołączone biblioteki modeli i komponentów oraz przeglądarka przykładów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Zobacz <a href="../Bundled-Libraries/">dołączone biblioteki</a> i <a href="../Bundled-Examples/">przykłady</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importowanie symboli z TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Wbudowane wyszukiwanie</span><span class="feature-detail-copy">Wyszukuj w aplikacji internetowej. Kopiowanie i wklejanie również działa.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Wbudowane wyszukiwanie</span><span class="feature-detail-copy">Wyszukuj w aplikacji na komputer. Kopiowanie i wklejanie również działa.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Wyszukiwanie online</span><span class="feature-detail-copy">Wyszukaj na TinyCAD.net, a następnie skopiuj i wklej do wersji na komputer.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importowanie symboli z KiCad</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Rysunki wieloarkuszowe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Etykiety</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Szyny</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Kształty i adnotacje</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Wyszukiwanie na rysunku</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Kontrola reguł projektowych</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>Użyj <a href="../Design-Rules-Check/">Narzędzia → Sprawdź reguły projektowe</a> w wersji na komputer. W TinyCAD w przeglądarce <a href="../Netlist-Editor/">sprawdź netlistę</a>.</td>
			</tr>
			<tr>
				<th scope="row">Generowanie netlisty</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Ustawianie stylu wielu elementów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Aplikacja internetowa umożliwia zaznaczanie wielu elementów adnotacji i stosowanie do nich wspólnego stylu oraz wypełnienia.</td>
			</tr>
			<tr>
				<th scope="row">Automatyczne umieszczanie połączeń</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Cofnij/Ponów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Wyjście i integracja</th>
			</tr>
			<tr>
				<th scope="row">Drukowanie</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Eksport do PDF</span><span class="feature-detail-copy">Drukuj z przeglądarki lub dowolnej przeglądarki PDF.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Drukowanie bezpośrednie</span><span class="feature-detail-copy">Korzysta ze sterownika drukarki systemu operacyjnego.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Drukowanie bezpośrednie</span><span class="feature-detail-copy">Korzysta ze sterownika drukarki systemu operacyjnego.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Eksport do obrazu</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Grafika wektorowa dla przeglądarek i nowoczesnych narzędzi projektowych.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Grafika wektorowa dla przeglądarek i nowoczesnych narzędzi projektowych.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Format eksportu rastrowego.</span></div></td>
				<td>Darmowe konwertery SVG do PNG są dostępne online.</td>
			</tr>
			<tr>
				<th scope="row">Eksport do PDF</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td>Użyj funkcji drukowania do PDF w TinyCAD v3.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Funkcje zaawansowane</th>
			</tr>
			<tr>
				<th scope="row">Zintegrowana symulacja analogowa SPICE</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">ngspice w WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">Natywny ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td><a href="../Simulation/">Arkusze symulacji, wykresy, pomiary i analiza</a>.</td>
			</tr>
			<tr>
				<th scope="row">Symulacja zdarzeniowa XSPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">Dołączone modele kodowe</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Okna instrumentów wirtualnych</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Wyjściowy plik symulacji SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Wyjściowy plik VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>Zapisz w wybranej lokalizacji w wersji na komputer lub u połączonego dostawcy chmury. Wersja przeglądarkowa korzystająca z plików lokalnych pobiera plik wyjściowy. Zobacz <a href="../VHDL-output/">Wyjście VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Hierarchiczne rysunki wieloplikowe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>W przeglądarce wymaga to przechowywania w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). W v4 użyj <a href="../Hierarchical-Designs/">Tryb projektu</a> W v3 użyj <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">starszych poleceń hierarchii</a>.</td>
			</tr>
			<tr>
				<th scope="row">Panel hierarchii i selektor plików projektu podrzędnego</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to przechowywania w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Przeglądaj, wyszukuj i umieszczaj połączone rysunki w trybie projektu.</td>
			</tr>
			<tr>
				<th scope="row">Dołączony projekt wzmacniacza stereo</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to przechowywania w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Przykład kopiuje trzy połączone rysunki do nowego folderu projektu. Zobacz <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Dołączone przykłady</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Platforma i instalacja</th>
			</tr>
			<tr>
				<th scope="row">Obsługa systemu Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplikacja natywna</span><span class="feature-detail-copy">Instalacja wersji na komputer jest obsługiwana w systemie Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td>Preferowany sposób instalacji w systemie Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa komputerów Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplikacja natywna</span><span class="feature-detail-copy">Dostępna w App Store w systemie macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td>TinyCAD v3 korzysta z warstwy zgodności Wine w systemie macOS.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa systemu Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Instalacja wersji na komputer</span><span class="feature-detail-copy">Dostępna w sklepie Snap lub jako pakiet .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td>TinyCAD v3 korzysta z warstwy zgodności Wine w systemie Linux.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa Chrome OS</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Obsługa telefonów/tabletów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Można korzystać z przeglądarki, ale do płynnej pracy nadal potrzebna jest mysz lub rysik.</td>
			</tr>
			<tr>
				<th scope="row">Wymagana instalacja</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Nie</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Tak</span><span class="feature-detail-copy">Sklepy z aplikacjami i pakiety instalacyjne.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Tak</span><span class="feature-detail-copy">Wymagany pakiet instalacyjny.</span></div></td>
				<td></td>
			</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Wersje przeglądarkowe mogą otwierać rysunki zawierające wcześniej zapisane wyniki XSPICE do przeglądania. Do uruchamiania XSPICE wymagany jest TinyCAD Desktop.</p>
