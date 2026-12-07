---
layout: default
---
# Różnice między funkcjami
{: #feature-differences}

Ta strona podsumowuje najważniejsze różnice między TinyCAD w przeglądarce a wersją desktopową.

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
		<caption>Porównanie funkcji TinyCAD w przeglądarce, aplikacji desktopowej i TinyCAD v3.</caption>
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
				<th scope="rowgroup" colspan="5">Podstawowe funkcje edycji i biblioteki</th>
			</tr>
			<tr>
				<th scope="row">Edycja symboli, bibliotek i obwodów wspomagana przez AI</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Tylko aplikacja desktopowa; asystent AI (chatbot) nie jest dostępny w wersji przeglądarkowej. Połącz dostawcę AI za pomocą funkcji Chat, używając klucza API, kwalifikującego się konta ChatGPT lub lokalnego Ollama. Zobacz <a href="../AI-Assistant/">Konfiguracja asystenta AI i prompty</a>.</td>
			</tr>
			<tr>
				<th scope="row">Wczytywanie/zapisywanie TinyCAD <code>.dsn</code> plików</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>TinyCAD w przeglądarce ma zapewniać pełną zgodność formatów plików z wersją desktopową.</td>
			</tr>
			<tr>
				<th scope="row">Wczytywanie/zapisywanie skompresowanych plików TinyCAD <code>.dzn</code> plików</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Pliki rysunków oparte na ZIP, zawierające konfigurację symulacji i opcjonalne wyniki. Zobacz <a href="../Simulation/#dzn-simulation-drawings">pliki symulacji</a>.</td>
			</tr>
			<tr>
				<th scope="row">foldery projektu, panel Pliki i karty plików</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to pamięci masowej w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Wybierz folder bezpośrednio w Moim dysku lub w folderze aplikacji TinyCAD na OneDrive lub Dropbox. Wersja komputerowa i Workspace mogą otwierać foldery lokalne. Przeciągnij lokalne pliki do panelu Pliki, aby skopiować je do projektu. Zobacz <a href="../Projects/">Projekty</a>.</td>
			</tr>
			<tr>
				<th scope="row">niestandardowe biblioteki specyficzne dla projektu</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to pamięci masowej w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Tryb projektu zapamiętuje listę niestandardowych bibliotek dla każdego folderu. Wszystkie edycje obsługują również zwykłe niestandardowe biblioteki.</td>
			</tr>
			<tr>
				<th scope="row">zintegrowana kontrola wersji Git</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Dostępna w trybie projektu po zainstalowaniu Git. Zobacz <a href="../Project-Source-Control/">Kontrola wersji projektu</a>.</td>
			</tr>
			<tr>
				<th scope="row">formatowanie Markdown w polach tekstowych</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Wcześniejsze wersje używają zwykłego tekstu. Zobacz <a href="../Text/#markdown-text-boxes">Pola tekstowe Markdown</a>.</td>
			</tr>
			<tr>
				<th scope="row">obsługa języków interfejsu</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Zobacz <a href="../Language-translation/">Tłumaczenie języka</a>.</td>
			</tr>
			<tr>
				<th scope="row">Załaduj/Edytuj bibliotekę TinyCAD <code>.tclib</code> plików</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>Zobacz <a href="../Custom-symbol-libraries/">niestandardowe biblioteki</a>.</td>
			</tr>
			<tr>
				<th scope="row">dołączone biblioteki komponentów i modeli oraz przeglądarka przykładów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Zobacz <a href="../Bundled-Libraries/">dołączone biblioteki</a> i <a href="../Bundled-Examples/">przykłady</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importuj symbole z TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">wbudowane wyszukiwanie</span><span class="feature-detail-copy">Wyszukiwanie w aplikacji internetowej. Działa też kopiowanie i wklejanie.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">wbudowane wyszukiwanie</span><span class="feature-detail-copy">Wyszukiwanie w aplikacji komputerowej. Działa też kopiowanie i wklejanie.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Wyszukiwanie online</span><span class="feature-detail-copy">Wyszukuj w TinyCAD.net, a następnie kopiuj i wklejaj do aplikacji komputerowej.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importuj symbole z KiCAD</th>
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
				<th scope="row">Magistrale</th>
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
				<th scope="row">Wyszukaj na rysunku</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Sprawdź reguły projektowe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Generuj listę sieci</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Ustaw styl dla wielu elementów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>Aplikacja internetowa umożliwia zaznaczanie wielu elementów adnotacji oraz stosowanie do nich wspólnego stylu i wypełnienia.</td>
			</tr>
			<tr>
				<th scope="row">Automatyczne rozmieszczanie węzłów</th>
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
				<th scope="rowgroup" colspan="5">Eksport i integracja</th>
			</tr>
			<tr>
				<th scope="row">Drukowanie</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Eksport do PDF</span><span class="feature-detail-copy">Drukuj z przeglądarki lub dowolnej przeglądarki plików PDF.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Drukowanie bezpośrednie</span><span class="feature-detail-copy">Korzysta ze sterownika drukarki systemu operacyjnego.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Drukowanie bezpośrednie</span><span class="feature-detail-copy">Korzysta ze sterownika drukarki systemu operacyjnego.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Eksport do obrazu</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Wektorowy format wyjściowy dla przeglądarek i nowoczesnych narzędzi projektowych.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Wektorowy format wyjściowy dla przeglądarek i nowoczesnych narzędzi projektowych.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Format eksportu rastrowego.</span></div></td>
				<td>Bezpłatne konwertery SVG do PNG są dostępne online.</td>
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
				<th scope="row">Zintegrowana analogowa symulacja SPICE</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">ngspice WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">Natywny ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td><a href="../Simulation/">Arkusze symulacji, wykresy, pomiary i eksploracja</a>.</td>
			</tr>
			<tr>
				<th scope="row">Symulacja sterowana zdarzeniami XSPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></span><span class="feature-detail-copy">Dołączone modele kodowe</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Wyskakujące okna wirtualnych przyrządów</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Zapis plików symulacji SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Zapis plików VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>Zapisz w wybranej lokalizacji na komputerze lub u podłączonego dostawcy usług w chmurze. Wersja przeglądarkowa z dostępem do plików lokalnych pobiera plik wyjściowy. Zobacz <a href="../VHDL-output/">Wyjście VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Wieloplikowe rysunki hierarchiczne</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td>W przeglądarce wymaga to magazynu w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Użyj <a href="../Hierarchical-Designs/">Tryb projektu</a> w v4. W v3 użyj <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">starszych poleceń hierarchii</a>.</td>
			</tr>
			<tr>
				<th scope="row">Panel hierarchii i selektora plików Child Design</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to pamięci masowej w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Przeglądaj, wyszukuj i umieszczaj rysunki połączone w trybie projektu.</td>
			</tr>
			<tr>
				<th scope="row">Dołączony projekt wzmacniacza stereo</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td>W przeglądarce wymaga to pamięci masowej w chmurze (Google Drive, Microsoft OneDrive lub Dropbox). Przykład kopiuje trzy połączone rysunki do nowego folderu projektu. Zobacz <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Dołączone przykłady</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Platforma i instalacja</th>
			</tr>
			<tr>
				<th scope="row">Obsługa systemu Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplikacja natywna</span><span class="feature-detail-copy">Instalacja na komputerze jest obsługiwana w systemie Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td>Zalecany sposób instalacji w systemie Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa komputerów Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplikacja natywna</span><span class="feature-detail-copy">Dostępna w App Store w systemie macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td>TinyCAD v3 wymaga warstwy zgodności Wine w systemie macOS.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa systemu Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Pełna</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Instalacja na komputerze</span><span class="feature-detail-copy">Dostępna w sklepie Snap lub w postaci pakietu .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Częściowo</span></td>
				<td>TinyCAD v3 wymaga warstwy zgodności Wine w systemie Linux.</td>
			</tr>
			<tr>
				<th scope="row">Obsługa systemu Chrome OS</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Tak</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nie</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Obsługa telefonów i tabletów</th>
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

<p id="xspice-browser-note"><sup>1</sup> Wersje przeglądarkowe mogą otwierać rysunki zawierające wcześniej zapisane wyniki XSPICE w celu ich wyświetlenia. Uruchamianie XSPICE wymaga TinyCAD Desktop.</p>

- Wstecz [Odnośnik](../Reference/)
- Wstecz [Spis treści v4](../CONTENTS/)
