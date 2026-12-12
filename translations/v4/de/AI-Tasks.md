---
layout: default
---
# Entwürfe mit KI erstellen und prüfen
{: #create-and-inspect-designs-with-ai}

[Verbinden Sie einen Anbieter](../AI-Setup/) in TinyCAD Desktop. Öffnen Sie die Zeichnung oder Bibliothek, die Sie ändern möchten. Speichern Sie für einen ersten Versuch eine Arbeitskopie und bitten Sie den Assistenten, die Schaltung zu beschreiben, bevor Sie Änderungen vornehmen.

## Den Assistenten beim Zeichnen verwenden
{: #use-the-assistant-while-drawing}

Geben Sie eine Anfrage in das Nachrichtenfeld ein und klicken Sie auf **Senden**, oder drücken Sie **Enter**. Verwenden Sie **Shift+Enter** für eine weitere Zeile. Beginnen Sie mit einer klar eingegrenzten Aufgabe, prüfen Sie das Ergebnis und bitten Sie dann um die nächste Änderung.

![Verbundenes Chatfenster mit einer Beispielanfrage, die zum Senden bereitsteht](../Images/ai-assistant/chat-ready.png)

Geben Sie Zielblatt, Referenzen, Werte und Verbindungen genau an. „Verbinde den oberen Anschluss von R2 mit OUT auf dem Blatt Control“ lässt sich leichter überprüfen als „Repariere die Leitung“. Geben Sie bei der Erweiterung einer vorhandenen Schaltung an, was unverändert bleiben soll.

Der Assistent kann ungespeicherte Inhalte im Editor prüfen. Speichern Sie die Zeichnung oder Bibliothek nach der Prüfung seiner Arbeit wie gewohnt. Zeichnungen enthalten ihre Symbole eingebettet; speichern Sie wiederverwendbare Definitionen in einer benutzerdefinierten Bibliothek, wenn Sie sie in anderen Projekten erneut verwenden möchten.

**Wird ausgeführt** fasst Werkzeugaktivitäten und Zwischenmeldungen in einer ausklappbaren Zeile zusammen. Öffnen Sie sie, um Fortschrittsdetails, Werkzeugergebnisse und alle vom Modell geprüften Bilder anzuzeigen. Die endgültige Antwort wird separat angezeigt. Wenn die Verbindung dies unterstützt, kann der Assistent vom Anbieter bereitgestellte Zusammenfassungen seiner Überlegungen anzeigen; dies ist keine Einstellung, die jeden internen Denkschritt offenlegt.

Verwenden Sie **Stopp**, um die aktuelle Anfrage abzubrechen. Bereits angewendete Änderungen bleiben im Dokument erhalten. **Rückgängig** und **Wiederholen** funktionieren bei KI-Änderungen wie bei der normalen Bearbeitung; eine mehrstufige Anfrage kann mehrere rückgängig zu machende Änderungen erzeugen. Wenn Sie die Zeichnung bearbeiten, während der Assistent arbeitet, kann ein späterer Schreibvorgang abgelehnt werden, weil dessen Quelle veraltet ist. Bitten Sie ihn, die Zeichnung erneut einzulesen und fortzufahren.

Das Symbol **Neuer Chat** in der Kopfzeile löscht den Gesprächsverlauf, den Entwurf und die Anhänge. Änderungen an der Zeichnung werden dadurch nicht rückgängig gemacht. Beim Wechsel des Modells bleibt der Gesprächsverlauf erhalten; beim Verbinden eines anderen Anbieters oder Schlüssels wird ein neuer Chat gestartet.

### Datenblätter und Schaltungsbilder anhängen
{: #attach-datasheets-and-circuit-images}

Verwenden Sie **PDF/Bild importieren** neben den Nachrichtensteuerelementen, um PDF-, PNG-, JPEG- oder WebP-Dateien anzuhängen. Sie können bis zu **sechs Dateien mit insgesamt 10 MiB** anhängen; es gelten außerdem die Beschränkungen des Anbieters. Fragen Sie nach der genauen Komponentenvariante, dem Gehäuse und den relevanten PDF-Seiten. Geben Sie an, ob eine Pinbelegung eine Ansicht von oben oder unten zeigt.

Für kompatible Endpunkte und Ollama können Sie mit **PDF-Seiten** Seiten auswählen, die lokal gerendert werden sollen, zum Beispiel `1-4,12`; lassen Sie das Feld leer, um alle Seiten innerhalb der Konvertierungsgrenze von 20 Seiten zu verwenden. Wählen Sie weniger Seiten aus, wenn die konvertierten Bilder 10 MiB überschreiten. ChatGPT/OpenAI, Claude und Gemini erhalten PDFs direkt. Die Fähigkeit, Diagramme auszuwerten, hängt weiterhin vom gewählten Modell ab.

Die Suche in der öffentlichen Symbolbibliothek von TinyCAD ist unabhängig von der allgemeinen Websuche verfügbar. Native Webrecherche steht berechtigten Verbindungen über **Mit ChatGPT anmelden** zur Verfügung, sofern die Richtlinien für Modell und Konto dies zulassen; Quellenangaben erscheinen als Links in der Antwort. API-Schlüssel-Verbindungen und die anderen Anbieter erhalten derzeit über TinyCAD keine allgemeine Websuche. Hängen Sie das Datenblatt oder das relevante Bild an, wenn der Assistent die Website des Herstellers nicht öffnen kann.

## Beispielanfragen
{: #example-prompts}

Verwenden Sie diese Beispiele als Ausgangspunkt. Ersetzen Sie die Komponente, das Gehäuse, die Pinnummern und die Anforderungen an die Versorgung durch die Angaben für Ihr Projekt.

### Ein Symbol aus einem Datenblatt erstellen
{: #create-a-symbol-from-a-datasheet}

1. Öffnen Sie die Zeichnung in TinyCAD Desktop und wählen Sie **Chat**. Für eine wiederverwendbare Definition [öffnen Sie stattdessen eine Bibliothek zur Bearbeitung](../Custom-symbol-libraries/).
2. Verwenden Sie **PDF/Bild importieren**, um [das Datenblatt anzuhängen](#attach-datasheets-and-circuit-images). Geben Sie die genaue Teilenummer, das Gehäuse und die Seite mit der Pinbelegung an.
3. Bitten Sie um ein bearbeitbares Symbol. Probieren Sie beispielsweise in einer Zeichnung folgende Anfrage aus.

> Erstelle anhand dieses Datenblatts ein kompaktes Symbol für den NE555P im 8-poligen PDIP-Gehäuse. Überprüfe jede physische Pinnummer, Bezeichnung und elektrische Anschlussart. Suche zuerst nach vorhandenen Symbolen. Platziere die Versorgungspins oben und Masse unten, validiere das Symbol und setze es in diese Zeichnung, bereit zum Verdrahten. Nenne alles, was du nicht überprüfen kannst.

Vergleichen Sie jede Pinnummer, Bezeichnung und elektrische Anschlussart mit dem Gehäusediagramm. Prüfen Sie die Ausrichtung der Zeichnung und alle Versorgungspins. [Korrigieren Sie bei Bedarf die Pins](../Symbol-pins/) und speichern Sie dann die Zeichnung oder Bibliothek.

Probieren Sie für ein physisches Modul diese Anfrage aus.

> Erstelle anhand der angehängten Pinbelegung für genau diese Revision der Sensorplatine ein bearbeitbares Symbol, das die PCB-Umrisse und beschrifteten Steckerkontakte in ihrer physischen Reihenfolge zeigt. Halte es kompakt genug für einen A4-Verdrahtungsplan. Platziere Anschlusspunkte auf den Steckerpads und verwende ein kleines Temperatursymbol, um die Funktion zu kennzeichnen.

### Eine wiederverwendbare Bibliothek erstellen
{: #build-a-reusable-library}

Erstellen Sie zunächst eine benutzerdefinierte `.tclib` oder öffnen Sie eine zur Bearbeitung:

> Füge eine kleine Bibliothek mit einkomponentigen Schnittstellenbauteilen hinzu: einen PC817 in DIP-4, einen ULN2003A in DIP-16 und einen 4-poligen Anschlussklemmenverbinder mit 2,54 mm Rastermaß. Verwende die angehängten Datenblätter für die Pinbelegungen der ICs. Gib jeder Komponente einen aussagekräftigen Namen, eine Beschreibung und ein Referenzpräfix, validiere sie und füge sie dieser geöffneten Bibliothek hinzu. Bewahre das Symbol, das ich gerade bearbeite.

Fahren Sie mit einer weiteren Gruppe fort, nachdem Sie die erste geprüft haben. Speichern Sie `.tclib` wie gewohnt oder fordern Sie ausdrücklich eine herunterladbare Bibliothek an, wenn Sie dieses Ergebnis benötigen.

### Eine vollständige Schaltung erstellen
{: #create-a-complete-circuit}

> Zeichne auf dem aktuellen Blatt einen 5-V-NE555-Astable-Oszillator mit dem PDIP-8-Bauteil. Ziele auf etwa 1 Hz. Füge die Zeitwiderstände und den Kondensator, den Reset-Anschluss, den Kondensator am Steuerpin, die Versorgungsentkopplung und eine Ausgangs-LED mit Vorwiderstand hinzu. Erkläre die berechnete Zeitsteuerung, überprüfe die physischen Pinverbindungen und ordne das Layout übersichtlich an. Liste Annahmen und alle ungelösten Probleme bei der Entwurfsregelprüfung auf.

Damit wird ein bearbeitbarer Entwurf samt Berechnungen angefordert. Um das simulierte Verhalten zu ermitteln, prüfen Sie die Modelle und verwenden Sie selbst [Simulation](../Simulation/); eine überzeugend formulierte KI-Erklärung ist kein protokollierter Simulationslauf.

### Einen Schaltungsblock erzeugen
{: #generate-a-circuit-block}

Öffnen Sie das Zielblatt in TinyCAD Desktop und wählen Sie **Chat**. Geben Sie dem Assistenten einen Ort, die Signalnamen und eine Liste aller Elemente, die unverändert bleiben müssen. Probieren Sie beispielsweise auf einem leeren Blatt diese Anfrage aus.

> Zeichne einen RC-Tiefpass mit einem Serienwiderstand von 1 kΩ von IN nach OUT und einem Kondensator von 100 nF von OUT nach RETURN. Füge allen drei Verbindungen Netzbeschriftungen hinzu. Verwende bearbeitbare Bauteile und Leitungen. Zeige mir, welche Pins mit OUT verbunden sind.

[Prüfen Sie OUT in der Netzlistenansicht](../Netlist-Editor/). Ein Widerstandspin sollte mit einem Kondensatorpin verbunden sein. Prüfen Sie auf einem vorhandenen Blatt vor dem Übernehmen der Änderung, ob [Beschriftungsnamen wiederverwendet werden](../Labels/). Verwenden Sie **Rückgängig**, wenn der Block mit einem nicht zugehörigen Signal verbunden wurde.

### Einen wiederverwendbaren Unterblock erstellen
{: #create-a-reusable-sub-block}

1. Wählen Sie im [Projektmodus](../Projects/) **Dateien → Neue Datei → Schaltplan (.dsn)**. Speichern Sie die neue Zeichnung als **Filter.dsn** und lassen Sie ihr normales Schaltplanblatt aktiv.
2. Öffnen Sie in dieser Zeichnung **Chat**. Verwenden Sie [die obige Filteranfrage](#generate-a-circuit-block) oder beschreiben Sie Ihren eigenen Unterblock und nennen Sie jede Verbindung, die das übergeordnete Design benötigt. Prüfen Sie das Ergebnis und speichern Sie den untergeordneten Schaltplan.
3. Wählen Sie unter **Hierarchie** neben **Untergeordnete Designdateien** **+**, um [ein hierarchisches Symbol hinzuzufügen](../Hierarchical-Designs/#create-a-child-drawing). Zeichnen Sie seinen Umriss und fügen Sie Pins mit den Namen **IN**, **OUT** und **RETURN** hinzu, die exakt mit den Beschriftungen im untergeordneten Schaltplan übereinstimmen. Speichern Sie erneut.
4. Öffnen Sie den übergeordneten Schaltplan, [platzieren Sie den untergeordneten Schaltplan](../Hierarchical-Designs/#place-the-child-in-a-parent) und verdrahten Sie seine Pins. Platzieren Sie bei Bedarf eine zweite Kopie. Führen Sie im übergeordneten Schaltplan die [Entwurfsregelprüfung](../Design-Rules-Check/) aus und beheben Sie alle nicht zugeordneten Ports.

Alle Kopien verwenden dieselbe untergeordnete Zeichnung. Wenn Sie den Filter bearbeiten, ändert sich jede Instanz. Um den Filter in einen weiteren Block einzubetten, platzieren Sie ihn in der Zeichnung dieses Blocks und führen Sie die Verbindungen heraus, die der nächste übergeordnete Schaltplan benötigt.

### Ein SPICE-Modell suchen oder zuordnen
{: #find-or-attach-a-spice-model}

Öffnen Sie die Zeichnung in TinyCAD Desktop und wählen Sie **Chat**. Nennen Sie die Komponente, das Gehäuse und das gewünschte Verhalten, das Sie untersuchen möchten. Der Assistent kann den [mitgelieferten SPICE-Katalog](../Bundled-SPICE-Models/) ohne Webzugriff durchsuchen.

> Suche nach einem mitgelieferten SPICE-Modell für Q1, einen 2N3904. Zeige die Quelle, die Anschlussreihenfolge und die vorgeschlagene Zuordnung zu den Symbolpins. Falls es keine genaue Übereinstimmung gibt, erkläre, was sich mit einer Alternative annähern lässt und was damit ungeprüft bleibt. Ändere die Zeichnung nicht.

1. Vergleichen Sie das vorgeschlagene Modell mit dem Datenblatt des Herstellers für das genaue Bauteil und Gehäuse. Prüfen Sie die Anschlussreihenfolge anhand der physischen Pinnummern, einschließlich der Versorgungspins.
2. Bitten Sie den Assistenten, Werte aus dem Modell oder Datenblatt von Annahmen zu unterscheiden. Für einen Erkundungslauf können Sie nach einer Reihe plausibler Werte und einer Begründung für jede Schätzung fragen.
3. Sobald Sie die Zuordnung überprüft haben, bitten Sie den Assistenten, das Modell Q1 zuzuordnen. Für eine wiederverwendbare Bibliothekskomponente können Sie ihn bitten, ein mitgeliefertes Modell oder ein benutzerdefiniertes Modell als Standard zu speichern.
4. [Führen Sie die Simulation aus](../Prepare-simulation/) und variieren Sie die unsicheren Werte. Wenn sich die Schlussfolgerung ändert, beschaffen Sie bessere Daten, bevor Sie das Ergebnis verwenden.

**KI kann Fehler machen. Verlassen Sie sich bei kritischen Schaltungsentwürfen nicht auf KI.**
{: .manual-ai-warning}

### XSPICE-Annahmen überprüfen
{: #check-xspice-assumptions}

Öffnen Sie in TinyCAD Desktop **Datei → Beispiel öffnen → XSPICE- und Digital-Tutorial → logic-hazard**. Speichern Sie eine Kopie, öffnen Sie **Chat** und fragen Sie nach dem zeitlichen Verhalten der beiden Signalwege.

> Erkläre, warum am Ausgang ein Impuls auftreten kann, obwohl das eingeschwungene Logikergebnis null ist. Nenne die im Modell angegebenen Gatterlaufzeiten. Sage voraus, was sich ändern könnte, wenn ich die Verzögerung des Inverters halbiere. Kennzeichne alle Annahmen und lasse die Zeichnung unverändert.

[Führen Sie das ursprüngliche Beispiel aus](../XSPICE-Tutorial-03/) und messen Sie den Impuls. Ändern Sie in der Kopie die Inverterverzögerung, führen Sie den Lauf erneut aus und vergleichen Sie die Wellenformen. Prüfen Sie bei einer gemischt-signaligen Schaltung außerdem die [Schaltschwellen und Ausgangspegel der Brücke](../XSPICE/#analogue-and-digital-nodes). Bitten Sie nur dann um Schätzwerte, wenn Daten fehlen, und lassen Sie unbekannte Logikzustände sichtbar.

**KI kann Fehler machen. Verlassen Sie sich bei kritischen Schaltungsentwürfen nicht auf KI.**
{: .manual-ai-warning}

Überprüfen Sie Modell und Zeitverhalten anhand unabhängiger Spezifikationen und Messungen. Eine Simulation kann die Annahmen eines Modells wiedergeben, auch wenn diese Annahmen die Hardware falsch darstellen.

### Bauteile hinzufügen, ohne die Schaltung neu zu zeichnen
{: #add-parts-without-redrawing-the-circuit}

> Füge zwischen Versorgung und Masse von U1 einen 100-nF-Abblockkondensator in der Nähe von U1 hinzu. Ermittle vor dem Verdrahten die tatsächlichen Versorgungspins. Behalte den Rest der Schaltung, die Referenzen und die Werte unverändert bei und überprüfe anschließend die betroffenen Netze.

> Füge auf dem Blatt Sensors einen beschrifteten 4-poligen Stecker für +3V3, GND, SDA und SCL hinzu. Verbinde SDA und SCL mit den vorhandenen beschrifteten Netzen. Verwende vorhandene Pull-ups, falls vorhanden, und teile mir vor dem Hinzufügen weiterer mit, ob zusätzliche Pull-ups erforderlich sind.

### Ein angehängtes Diagramm rekonstruieren
{: #reconstruct-an-attached-diagram}

> Rekonstruiere die Schaltung auf Seite 3 des angehängten PDFs als bearbeitbare TinyCAD-Bauteile und -Leitungen auf einem neuen Blatt. Bewahre die dargestellten Werte und Beschriftungen. Frage bei unleserlichen Werten oder mehrdeutigen Leitungskreuzungen nach, statt zu raten. Vergleiche die rekonstruierten Netze mit dem Bild und ordne das fertige Blatt übersichtlich an.

### Eine vorhandene Zeichnung erklären, prüfen oder verbessern
{: #explain-inspect-or-improve-an-existing-drawing}

> Erkläre den Signalweg von J1 nach U2 und liste die Bauteile und physischen Pins auf, die mit OUT verbunden sind. Ändere die Zeichnung nicht.

> Prüfe die aktuelle Zeichnung auf nicht verbundene erforderliche Pins, widersprüchliche Ausgänge und inkonsistente Versorgungssignale. Gib für jedes Problem Blatt und Referenz an und schlage Änderungen vor, bevor du sie anwendest.

> Räume nur den Motorsteuerungsblock um U3 und J4 auf. Behalte seine Verbindungen und Werte unverändert bei und lasse den Eingangsversorgungsblock an seinem Platz.

### Bauteile für eine Stückliste recherchieren
{: #research-parts-for-a-bill-of-materials}

1. Öffnen Sie den Schaltplan in TinyCAD Desktop und wählen Sie **Chat**. Verwenden Sie für aktuelle Preise [Mit ChatGPT anmelden](../AI-Setup/#use-a-chatgpt-account) mit verfügbarer Websuche. Bei anderen Verbindungen [hängen Sie ein Lieferantenangebot an](#attach-datasheets-and-circuit-images) oder fügen Sie die Angebotsdetails ein.
2. Geben Sie Lieferant, Menge und Währung an. Bitten Sie um eine Auswahlliste, bevor Sie Felder ändern.

    > Suche R1 und R2 bei [Lieferantenname] für eine Serie von 25 Platinen. Prüfe Widerstandswert, Toleranz, Belastbarkeit und Gehäuse. Nenne die Herstellerteilenummer, die Lieferanten-SKU, den Produktlink und den GBP-Stückpreis für die benötigte Menge. Weise auf Mindestbestellmengen und unsichere Übereinstimmungen hin. Ändere die Zeichnung vorerst nicht.

3. Prüfen Sie die Angebote und Preise. Teilen Sie dem Assistenten mit, welche Übereinstimmungen verwendet werden sollen. Senden Sie beispielsweise nach der Freigabe von R1 folgende Folgeanfrage.

    > Aktualisiere nur R1 mit der freigegebenen Herstellerteilenummer, dem Anbieter, der SKU, dem Weblink und dem Preis. Verwende einen Dezimal-Stückpreis ohne Währungssymbol. Trage die Staffelmenge in die Beschaffungsnotizen ein. Lasse ungeprüfte Felder leer.

4. Prüfen Sie die [Beschaffungsattribute](../Bill-Of-Materials/#add-purchasing-information-to-a-symbol) und speichern Sie den Schaltplan. Wiederholen Sie dies in einem Projekt für Bauteile in verknüpften Zeichnungen und öffnen Sie dann den übergeordneten Schaltplan.
5. Wählen Sie **Werkzeuge → Stückliste**. Fügen Sie **Menge**, **SKU**, **Stückkosten** und **Gesamtkosten** hinzu und [erstellen und speichern Sie die Stückliste](../Bill-Of-Materials/#choose-columns-and-generate-the-bom). Vergleichen Sie die Mengen mit Ihrer Bestellung und prüfen Sie, ob Preise fehlen.

Die Stückliste zählt die Bauteile im Entwurf. Ein Staffelpreis für 25 Platinen ändert den eingegebenen Stückpreis. Die Mengen im Entwurf werden dadurch nicht mit 25 multipliziert.

## Eine Änderung überprüfen
{: #review-an-edit}

[Prüfen Sie die Verbindungen](../Checking/), vergleichen Sie die Pinnummern mit dem Originaldatenblatt und führen Sie betroffene Simulationen erneut aus. Verwenden Sie **Rückgängig** für unerwünschte Änderungen. Speichern Sie die Zeichnung oder Bibliothek, wenn Sie zufrieden sind.
