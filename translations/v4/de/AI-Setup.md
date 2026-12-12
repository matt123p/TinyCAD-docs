---
layout: default
---
# Einen Anbieter verbinden und Datenschutz verwalten
{: #connect-a-provider-and-manage-privacy}

Öffnen Sie **Chat** in der Symbolleiste von TinyCAD Desktop. Lesen Sie vor dem Anhängen einer Zeichnung oder eines Datenblatts [nach, welche Daten an den Anbieter gesendet werden](#settings-privacy-and-saving).

## Verbindung einrichten
{: #set-up-a-connection}

### 1. Anbieter auswählen
{: #choose-a-provider}

1. Öffnen Sie **Chat** in der Symbolleiste.
2. Klicken Sie auf **Klicken Sie hier, um sich für die KI-Nutzung anzumelden** oder auf das Zahnrad **KI-Einstellungen** im Kopfbereich des Bereichs.
3. Wählen Sie unter **Schritt 1 — Anbieter auswählen** einen Anbieter aus und klicken Sie dann auf **Weiter**.

![KI-Einstellungen mit dem Schritt „Anbieter“](../Images/ai-assistant/setup-provider.png)

Sie können jeweils einen Anbieter verbinden.

| Anbieter in TinyCAD | Was Sie benötigen |
| --- | --- |
| **ChatGPT** | Entweder ein berechtigtes kostenpflichtiges ChatGPT-Konto mit **Mit ChatGPT anmelden** oder einen OpenAI-API-Schlüssel mit **API-Schlüssel verwenden**. Die Kontoanmeldung ist in der Desktop-App verfügbar. |
| **Anthropic Claude** | Einen API-Schlüssel von der [Claude Console](https://platform.claude.com/settings/keys), mit API-Zugriff und Abrechnung für die verwendeten Modelle. |
| **Google Gemini** | Einen API-Schlüssel von [Google AI Studio](https://aistudio.google.com/apikey). Für einige Modelle gibt es eine begrenzte kostenlose API-Stufe; Verfügbarkeit und Kontingente gelten. |
| **OpenAI-kompatibel** | Den API-Schlüssel des Dienstes, die API-Basis-URL und ein Modell, das Tool-Aufrufe unterstützt. |
| **Ollama (lokal gehostet)** | Einen laufenden lokalen Ollama-Server und ein installiertes Modell mit Tool-Unterstützung. Lokale Modelle benötigen keinen API-Schlüssel. |

Ein Abonnement für die normale Chat-Website eines Anbieters bietet nicht automatisch API-Abrechnung oder einen API-Schlüssel. Die ausdrückliche Kontoanmeldeoption von ChatGPT ist eine separate Verbindungsmethode. Für Gemini verwendet der Assistent einen API-Schlüssel; die Anmeldung beim Google-Drive-Speicher von TinyCAD verbindet nicht dessen KI-Assistenten.

### 2. Ein Konto oder einen API-Schlüssel verbinden
{: #connect-an-account-or-api-key}

#### Ein ChatGPT-Konto verwenden
{: #use-a-chatgpt-account}

Wählen Sie in TinyCAD Desktop **ChatGPT** und anschließend in Schritt 2 **Mit ChatGPT anmelden**.

1. Klicken Sie auf **Mit ChatGPT anmelden**. Schließen Sie die Anmeldung im externen Browser ab.
2. Stimmen Sie der Nutzung Ihres ChatGPT-Tarifs zu, wenn Sie dazu aufgefordert werden. Eine Anmeldung ohne aktivierte Nutzung des Tarifs reicht nicht aus, um KI-Anfragen zu senden.
3. Kehren Sie zu TinyCAD zurück und wählen Sie ein Modell aus, wenn der Assistent mit Schritt 3 fortfährt.

Wenn ein Konto gespeichert ist, bietet der Bildschirm **Als … fortfahren** oder **Mit einem anderen Konto anmelden** an. TinyCAD speichert jeweils nur ein Konto. Nach der Verbindung werden oberhalb des Nachrichtenfelds **ChatGPT-Tarif wird verwendet** und **Nutzung verwalten** angezeigt. Beim ersten Einsatz wird erklärt, dass Anfragen das Kontingent Ihres Tarifs oder verfügbare Guthaben verwenden.

![KI-Einstellungen in der Desktop-App mit den Optionen „Mit ChatGPT anmelden“ und „API-Schlüssel verwenden“](../Images/ai-assistant/setup-chatgpt-desktop.png)

Für die ChatGPT-Anmeldung ist ein berechtigtes kostenpflichtiges Konto erforderlich; es gelten weiterhin Konto-, Arbeitsbereichs- und App-Beschränkungen. Bei einer abgewiesenen Anfrage wird nicht stillschweigend zur Abrechnung über einen API-Schlüssel gewechselt. Informationen zur Verbindung über einen Kontotarif finden Sie in der [Dokumentation von OpenAI zur Anmeldung mit ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source).

#### Einen API-Schlüssel verwenden
{: #use-an-api-key}

1. Erstellen Sie mithilfe des in Schritt 2 angezeigten Anbieterlinks einen Schlüssel. Prüfen Sie, ob das Projekt oder Konto Zugriff auf die gewünschten Modelle hat.
2. Wählen Sie für **ChatGPT** die Option **API-Schlüssel verwenden**. Bei anderen gehosteten Anbietern wird die Eingabeseite für den Schlüssel direkt angezeigt.
3. Fügen Sie den Schlüssel in **API-Schlüssel** ein. Er wird maskiert angezeigt; über **API-Schlüssel anzeigen** können Sie ihn bei Bedarf während der Eingabe sichtbar machen.
4. Geben Sie für **OpenAI-kompatibel** außerdem die **API-Basis-URL** des Dienstes ein.
5. Klicken Sie auf **Weiter**. TinyCAD prüft die Verbindung und ruft die verfügbaren Modelle automatisch ab.

![Eingabe eines ChatGPT-API-Schlüssels mit maskiertem Schlüsselfeld und Anbieterhinweisen](../Images/ai-assistant/setup-api-key.png)

Wenn ein Endpunkt keine Modellliste abrufen kann, fordert TinyCAD in Schritt 2 zur Eingabe einer **Modell-ID** auf. Geben Sie die genaue Kennung des Anbieters ein und klicken Sie erneut auf **Weiter**; eine kurze Begrüßung prüft sie. Diese Prüfungen können das Anbieterkontingent belasten. Bei einer fehlgeschlagenen Verbindung bleibt TinyCAD in Schritt 2 und zeigt den Fehler an.

Erstellen Sie für Gemini ein Projekt in Google AI Studio oder wählen Sie eines aus und kopieren Sie dessen API-Schlüssel in TinyCAD. Auf der [Preisseite der Gemini API von Google](https://ai.google.dev/gemini-api/docs/pricing) wird erläutert, welche Modelle und Nutzungen für die kostenlose Stufe infrage kommen. Für kostenpflichtige Modelle oder eine höhere Nutzung ist möglicherweise eine Abrechnung erforderlich.

![Einrichtung von Google Gemini mit dem Link zum Schlüssel in Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Modell und Denkstufe auswählen
{: #pick-a-model-and-thinking-level}

Wählen Sie nach erfolgreicher Verbindung unter **Schritt 3 — Modell auswählen** ein Modell aus, passen Sie **Denken** an und klicken Sie dann auf **Fertigstellen**.

![Modellauswahl und Schieberegler „Denken“ im letzten Einrichtungsschritt](../Images/ai-assistant/setup-model.png)

Die Modellliste in dieser Abbildung dient nur als Beispiel; Ihre Liste hängt vom Anbieter, Endpunkt und Konto ab. ChatGPT zeigt die von Ihrer Verbindung bereitgestellten unterstützten Modelle Sol, Luna und Astra an. Die neuesten Versionen stehen zuerst; ältere Optionen finden Sie unter **Weitere Modelle**. Außerdem werden bis zu sechs zuletzt verwendete Optionen gespeichert.

Wählen Sie ein Modell, das **Tools** unterstützt, damit es TinyCAD-Dokumente untersuchen und bearbeiten kann. Zum Interpretieren von Schaltbildern oder Datenblättern mit Diagrammen wählen Sie ein Modell, das auch **Vision** unterstützt. Ein allgemeiner Text-Chat-Endpunkt reicht nicht für jede Aufgabe aus.

**Denken** reicht von **Minimal** bis **Max** und beginnt bei **Mittel**. Die verfügbaren Stufen hängen vom Anbieter ab. Höhere Einstellungen können mehr Zeit und Kontingent beanspruchen; Max entspricht der höchsten unterstützten Einstellung des Anbieters. Sie können Modell und Denkstufe zwischen den Antworten über das Modellsymbol neben dem Nachrichtenfeld ändern.

### Alternative: lokales Ollama verwenden
{: #alternative-use-local-ollama}

1. [Installieren Sie Ollama](https://ollama.com/download) und starten Sie den Server.
2. Laden Sie ein Modell mit [Unterstützung für Tool-Aufrufe](https://docs.ollama.com/capabilities/tool-calling) herunter und verwenden Sie `ollama pull MODEL_NAME` mit dem tatsächlichen Namen des Modells. Prüfen Sie für Bild-/PDF-Aufgaben auch die Vision-Unterstützung und die Kontextkapazität.
3. Wählen Sie im Anbieterschritt von TinyCAD **Ollama (lokal gehostet)**.
4. Verwenden Sie **Ollama-API-URL**, normalerweise `http://localhost:11434/v1`, und klicken Sie dann auf **Weiter**, um installierte Modelle aufzulisten.
5. Wählen Sie ein Modell und eine Denkstufe aus und klicken Sie dann auf **Fertigstellen**.

![Ollama-Einrichtung mit lokaler API-URL und Hinweisen zum Browser-Origin](../Images/ai-assistant/setup-ollama.png)

Die Ollama-Verbindung akzeptiert Localhost-/Loopback-URLs. Wählen Sie für einen Remote-Server stattdessen **OpenAI-kompatibel**. Stellen Sie einem lokalen Modell genügend Kontext für die Unterhaltung und die TinyCAD-Tools bereit; siehe [Ollamas Kontextkonfiguration](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Anfragen an lokales Ollama werden direkt an den lokalen Server gesendet. Wählen Sie für lokale Inferenz ein lokal ausgeführtes Modell: Cloud-Modelle, die über einen Ollama-Server konfiguriert sind, können weiterhin einen Cloud-Dienst verwenden.

Sobald die Verbindung hergestellt ist, [probieren Sie eine kleine Änderung an einer Kopie Ihrer Zeichnung aus](../AI-Tasks/).

## Einstellungen, Datenschutz und Speichern
{: #settings-privacy-and-saving}

Das Zahnrad **KI-Einstellungen** zeigt den aktuellen Anbieter und die Verbindungsmethode sowie Steuerelemente für Modell und Denken und **Speichern** an. Bei einer Schlüsselverbindung gibt es die Option **API-Schlüssel löschen**; bei einem ChatGPT-Konto **Abmelden**; bei lokalem Ollama **Ollama trennen**. Trennen Sie zuerst die Verbindung, um einen anderen Anbieter einzurichten. **Abbrechen** behält die bestehende Verbindung und die gespeicherten Einstellungen bei.

![KI-Einstellungen für eine bestehende API-Schlüsselverbindung](../Images/ai-assistant/connection-settings.png)

API-Schlüssel und Unterhaltungsverlauf verbleiben im Anwendungsspeicher; Schlüssel werden nicht zusammen mit Einstellungen oder Zeichnungen gespeichert. Nach dem Neuladen oder Neustart müssen Sie einen API-Schlüssel erneut eingeben. Nicht geheime Einstellungen zu Anbieter, Endpunkt, Modell und Denken können gespeichert werden. Die Autorisierung für ein ChatGPT-Konto wird separat von der lokalen Laufzeitumgebung verwaltet und kann Neustarts überdauern; Desktop verwendet, sofern verfügbar, eine sichere Betriebssystemverschlüsselung.

Bei gehosteter KI werden Nachrichten, Anhänge und die von den Tools angeforderten Dokumentinhalte oder Vorschauen an den ausgewählten Anbieter gesendet. Gehostete API-Schlüsselverbindungen senden Anfragen direkt an den ausgewählten Endpunkt; TinyCAD stellt keine Anbieter-Weiterleitung bereit. Kompatible Dienste müssen den Browserzugriff (CORS) erlauben und verwenden normalerweise HTTPS; localhost ist die Ausnahme. Verwenden Sie für einen vollständig lokalen Arbeitsablauf ein lokales Ollama-Modell und bereitgestellte lokale Referenzdokumente und vermeiden Sie Online-Symbolsuchen oder Cloud-Modelle.

Generierte Bauteile und Schaltungen müssen weiterhin fachlich geprüft werden. Prüfen Sie die genauen Gehäuse-Pinbelegungen, Leistungswerte, Versorgungsspannungen, Logikpegel und Betriebsgrenzwerte anhand der tatsächlichen Datenblätter. Die Strukturvalidierung, Designregelprüfungen und Layout-Verbindungsprüfungen von TinyCAD helfen beim Auffinden von Fehlern; sie beweisen nicht, dass die Schaltung funktioniert, ersetzen keine Simulation und belegen nicht, dass die Hardware getestet wurde.

## Fehlerbehebung
{: #troubleshooting}

| Symptom | Was zu prüfen ist |
| --- | --- |
| **Chat ist nicht verfügbar oder fehlt** | Verwenden Sie eine aktuelle TinyCAD-v4-Version. Öffnen Sie die gewünschte Zeichnung oder Bibliothek und suchen Sie in der Symbolleiste nach Chat. |
| **Die ChatGPT-Kontoanmeldung ist nicht verfügbar** | Verwenden Sie TinyCAD Desktop. Wenn Ihr Anbieter dies unterstützt, können Sie sich auch mit einem API-Schlüssel verbinden. Erlauben Sie das externe Anmeldefenster und aktivieren Sie während der Zustimmung die Nutzung des ChatGPT-Tarifs. |
| **Schritt 2 wird nicht fortgesetzt** | Lesen Sie die dort angezeigte Verbindungsfehlermeldung. Prüfen Sie den Schlüssel, den Modellzugriff, die API-Abrechnung bzw. das Kontingent, die Endpunkt-URL und die Internetverbindung. TinyCAD führt diese Prüfung beim Klicken auf „Weiter“ durch. |
| **Es werden keine Modelle angezeigt** | Prüfen Sie den Anbieterzugriff. Geben Sie bei Endpunkten ohne Modellerkennung die angeforderte Modell-ID ein. Installieren Sie vor dem Verbinden mit Ollama ein toolfähiges Modell. |
| **Lokales Ollama kann keine Verbindung herstellen** | Starten Sie den Server, prüfen Sie die lokale API-URL, erlauben Sie den genauen Origin von TinyCAD über OLLAMA_ORIGINS, starten Sie Ollama neu und erlauben Sie den Browserzugriff auf das lokale Netzwerk, falls Sie dazu aufgefordert werden. |
| **Der Assistent antwortet, kann aber keine Bilder bearbeiten oder lesen** | Prüfen Sie die Tool-/Vision-Unterstützung des Modells. Hängen Sie einen gut lesbaren Bildausschnitt oder weniger PDF-Seiten an. |
| **Ein Tool meldet, dass sich die Zeichnung geändert hat** | Lassen Sie den Assistenten den aktuellen Zustand erneut einlesen und wiederholen Sie den Vorgang. Zuvor angewendete Änderungen können weiterhin rückgängig gemacht werden. |
| **Eine Antwort endet aufgrund eines Anbieterlimits** | Versuchen Sie eine kleinere Aufgabe oder eine niedrigere Denkstufe. TinyCAD kann unvollständige Antworten automatisch wiederholen; Wiederholungen können zusätzliches Kontingent verbrauchen. Abgeschlossene Änderungen lassen sich weiterhin rückgängig machen. |

Fahren Sie fort mit [benutzerdefinierten Symbolbibliotheken](../Custom-symbol-libraries/), [Symbolbearbeitung](../Editing-a-Symbol/), [Layout-Aufräumen](../Layout-Tidy-Up/) oder [Simulation](../Simulation/).
