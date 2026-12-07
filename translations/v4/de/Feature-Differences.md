---
layout: default
---
# Funktionsunterschiede
{: #feature-differences}

Diese Seite fasst die wichtigsten Unterschiede zwischen TinyCAD im Web und der Desktopversion zusammen.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Unterstützt</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nicht verfügbar</span>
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
			<caption>Funktionsvergleich von TinyCAD im Browser, der Desktop-App und TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Funktion</th>
				<th scope="col">TinyCAD (Browser)</th>
				<th scope="col">TinyCAD (App)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Hinweise</th>
				</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Grundlegende Bearbeitung und Bibliotheken</th>
			</tr>
		<tr>
				<th scope="row">KI-gestützte Bearbeitung von Symbolen, Bibliotheken und Schaltungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Nur in der Desktop-App verfügbar; der KI-Assistent (Chatbot) ist in der Browserversion nicht verfügbar. Verbinden Sie einen KI-Anbieter über Chat mit einem API-Schlüssel, einem berechtigten ChatGPT-Konto oder einem lokalen Ollama. Siehe <a href="../AI-Assistant/">Einrichtung des KI-Assistenten und Prompts</a>.</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD-<code>.dsn</code>-Dateien laden/speichern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>TinyCAD web strebt vollständige Dateiformatkompatibilität mit der Desktopversion an.</td>
		</tr>
		<tr>
				<th scope="row">Komprimierte TinyCAD-<code>.dzn</code>-Dateien laden/speichern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>ZIP-basierte Zeichnungsdateien mit Simulationseinstellungen und optionalen Ergebnissen. Siehe <a href="../Simulation/#dzn-simulation-drawings">Simulationsdateien</a>.</td>
		</tr>
		<tr>
				<th scope="row">Projektordner, Dateienbereich und Dateireiter</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Wählen Sie einen Ordner direkt in My Drive oder im App-Ordner von TinyCAD in OneDrive oder Dropbox. Desktop und Workspace können einen lokalen Ordner öffnen. Ziehen Sie lokale Dateien in den Dateienbereich, um sie in das Projekt zu kopieren. Siehe <a href="../Projects/">Projekte</a>.</td>
			</tr>
			<tr>
				<th scope="row">Projektspezifische benutzerdefinierte Bibliotheken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Im Projektmodus wird für jeden Ordner eine Liste benutzerdefinierter Bibliotheken gespeichert. Alle Editionen unterstützen außerdem normale benutzerdefinierte Bibliotheken.</td>
		</tr>
		<tr>
				<th scope="row">Integrierte Git-Versionsverwaltung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Projektmodus verfügbar, wenn Git installiert ist. Siehe <a href="../Project-Source-Control/">Projekt-Versionsverwaltung</a>.</td>
		</tr>
		<tr>
			<th scope="row">Markdown-Formatierung in Textfeldern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Frühere Versionen verwenden einfachen Text. Siehe <a href="../Text/#markdown-text-boxes">Markdown-Textfelder</a>.</td>
		</tr>
		<tr>
				<th scope="row">Unterstützung von Oberflächensprachen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Siehe <a href="../Language-translation/">Sprachübersetzung</a>.</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD-Bibliotheksdateien <code>.tclib</code> laden/bearbeiten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Siehe <a href="../Custom-symbol-libraries/">Benutzerdefinierte Bibliotheken</a>.</td>
		</tr>
		<tr>
				<th scope="row">Enthaltene Geräte-/Modellbibliotheken und Beispielbrowser</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Siehe <a href="../Bundled-Libraries/">Enthaltene Bibliotheken</a> und <a href="../Bundled-Examples/">Beispiele</a>.</td>
		</tr>
		<tr>
				<th scope="row">Symbole von TinyCAD.net importieren</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Integrierte Suche</span><span class="feature-detail-copy">Suche in der Web-App. Kopieren und Einfügen funktioniert ebenfalls.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Integrierte Suche</span><span class="feature-detail-copy">Suche in der Desktop-App. Kopieren und Einfügen funktioniert ebenfalls.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Onlinesuche</span><span class="feature-detail-copy">Suche auf TinyCAD.net und kopiere die Ergebnisse anschließend in die Desktop-App.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Symbole aus KiCAD importieren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Mehrseitige Zeichnungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Beschriftungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Busse</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Formen und Anmerkungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
			<tr>
				<th scope="row">Zeichnung durchsuchen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Entwurfsregelprüfung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Netzliste erstellen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Stil auf mehrere Elemente anwenden</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Die Web-App unterstützt die Auswahl mehrerer Anmerkungselemente und das Anwenden gemeinsamer Format- und Fülleinstellungen.</td>
		</tr>
		<tr>
				<th scope="row">Automatische Platzierung von Verbindungspunkten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Rückgängig/Wiederholen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Ausgabe und Integration</th>
		</tr>
		<tr>
				<th scope="row">Drucken</th>
				<td><div class="feature-detail"><span class="feature-detail-title">PDF-Export</span><span class="feature-detail-copy">Aus dem Browser oder einem beliebigen PDF-Viewer drucken.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direktdruck</span><span class="feature-detail-copy">Verwendet den Druckertreiber des Betriebssystems.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direktdruck</span><span class="feature-detail-copy">Verwendet den Druckertreiber des Betriebssystems.</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Als Bild exportieren</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vektorausgabe für Browser und moderne Designwerkzeuge.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vektorausgabe für Browser und moderne Designwerkzeuge.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Raster-Exportformat.</span></div></td>
				<td>Kostenlose SVG-zu-PNG-Konverter sind online verfügbar.</td>
		</tr>
		<tr>
				<th scope="row">Als PDF exportieren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>Verwenden Sie in TinyCAD v3 den Druck in PDF.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Erweiterte Funktionen</th>
		</tr>
		<tr>
				<th scope="row">Integrierte analoge SPICE-Simulation</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">WebAssembly ngspice</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Native ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td><a href="../Simulation/">Simulationsblätter, Diagramme, Messungen und Erkundung</a>.</td>
		</tr>
		<tr>
				<th scope="row">Ereignisgesteuerte XSPICE-Simulation</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Enthaltene Code-Modelle</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Pop-out-Fenster für virtuelle Instrumente</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">SPICE-Simulationsdateiausgabe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">VHDL-Dateiausgabe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Speichern Sie an einem ausgewählten Speicherort auf dem Desktop oder bei einem verbundenen Cloud-Anbieter. Die Browseredition für lokale Dateien lädt die Ausgabe herunter. Siehe <a href="../VHDL-output/">VHDL-Ausgabe</a>.</td>
		</tr>
		<tr>
				<th scope="row">Mehrere hierarchische Zeichnungsdateien</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Verwenden Sie in v4 den <a href="../Hierarchical-Designs/">Projektmodus</a>. Verwenden Sie in v3 die <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">veralteten Hierarchiebefehle</a>.</td>
		</tr>
		<tr>
				<th scope="row">Hierarchiebereich und Dateiauswahl für untergeordnete Designs</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Durchsuchen, suchen und platzieren Sie verknüpfte Zeichnungen im Projektmodus.</td>
		</tr>
		<tr>
				<th scope="row">Enthaltenes Stereo-Verstärkerprojekt</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Das Beispiel kopiert drei verknüpfte Zeichnungen in einen neuen Projektordner. Siehe <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Enthaltene Beispiele</a>.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Plattform und Installation</th>
		</tr>
		<tr>
				<th scope="row">Windows-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native App</span><span class="feature-detail-copy">Desktopinstallation unter Windows unterstützt.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td>Empfohlener Installationsweg unter Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
		</tr>
		<tr>
				<th scope="row">Mac-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native App</span><span class="feature-detail-copy">Unter macOS im App Store erhältlich.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>TinyCAD v3 benötigt unter macOS die Kompatibilitätsschicht Wine.</td>
		</tr>
		<tr>
				<th scope="row">Linux-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Desktopinstallation</span><span class="feature-detail-copy">Im Snap Store oder als .dep-Paket verfügbar.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>TinyCAD v3 benötigt unter Linux die Kompatibilitätsschicht Wine.</td>
		</tr>
		<tr>
				<th scope="row">Chrome OS-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Unterstützung für Smartphones/Tablets</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Die Nutzung im Browser ist möglich, für einen reibungslosen Arbeitsablauf wird jedoch weiterhin eine Maus oder ein Stift benötigt.</td>
		</tr>
		<tr>
				<th scope="row">Installation erforderlich</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Nein</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">App Stores und Installationspakete.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">Installationspaket erforderlich.</span></div></td>
				<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Browserversionen können Zeichnungen öffnen, die zuvor gespeicherte XSPICE-Ergebnisse enthalten, und diese anzeigen. Zum Ausführen von XSPICE ist TinyCAD Desktop erforderlich.</p>

- Zurück zu [Referenz](../Reference/)
- Zurück zu [Inhalt von v4](../CONTENTS/)
