---
layout: default
---
# Eine bestehende Schaltung simulieren
{: #simulate-an-existing-circuit}

Speichern Sie eine Kopie der Zeichnung. Legen Sie fest, was Sie messen möchten, zum Beispiel die Spannung am Mittelpunkt eines Spannungsteilers. [Prüfen Sie die Verbindungen](../Checking/) und benennen Sie den Knoten mit einer [Beschriftung](../Labels/).

## Prüfen Sie jedes Bauteil
{: #check-each-part}

Wählen Sie jedes Bauteil aus und prüfen Sie seine **SPICE**-Eigenschaften. Ein Schaltplansymbol kann Grafik und Anschlüsse enthalten, aber kein Modell. [Fügen Sie ein Modell hinzu](../Bundled-SPICE-Models/) und vergleichen Sie die Modellanschlüsse mit den physischen Pinnummern. Prüfen Sie bei Bedarf [benutzerdefinierte Vorlagen](../SPICE-output/).

Wählen Sie im Beispiel mit dem Spannungsteiler R1 aus und öffnen Sie **SPICE → SPICE-Definition anzeigen (View SPICE definition)**. Die Vorlage für den idealen Widerstand verwendet die Pins 1 und 2. Der Rückweg ist mit Knoten 0 verbunden.

![Spannungsteiler mit Masse 0 und ausgewähltem R1, Pins 1 und 2 in der Vorlage für den idealen Widerstand werden angezeigt](/v4/Images/tasks/divider-model.png)

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Lücken in einer Simulationskonfiguration schließen**

Bitten Sie den Assistenten, für jedes Bauteil ohne Modell ein Modell zu finden. Lassen Sie ihn alle angenommenen Werte getrennt von den Datenblattwerten auflisten, damit Sie prüfen können, wie sie sich auf das Ergebnis auswirken.

**KI kann Fehler machen. Verlassen Sie sich bei kritischem Schaltungsdesign nicht auf KI.**
{: .manual-ai-warning}

[Den KI-Assistenten verbinden](../AI-Setup/)
[Ein SPICE-Modell finden und prüfen](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Ein Experiment einrichten
{: #set-up-an-experiment}

1. [Masse mit Knoten 0 verbinden](../Simulation/#ground-connections-and-models). Prüfen Sie die Versorgungspins und den Rückweg.
2. Prüfen Sie, ob eine Quelle die Schaltung ansteuert. Verwenden Sie bei Bedarf **Simulation → SPICE → Quelle einfügen (Insert Source)**. [Fügen Sie eine Sonde hinzu](../Simulation-Sources-and-Instruments/#probes-and-ground) an der Stelle, die Sie messen möchten.
3. Wählen Sie **Simulation → Simulieren (Simulate)**, um ein Simulationsblatt hinzuzufügen oder eine bestehende Konfiguration zu öffnen. Wählen Sie für eine konstante Gleichspannung **Arbeitspunkt (Operating Point)**. Für sich ändernde Signale [wählen Sie eine Analyse](../Simulation-Analyses/), die Ihre Frage beantwortet.
4. Wählen Sie die Signale aus, klicken Sie auf **Ausführen (Run)** und öffnen Sie in **Verlauf (History)** die zuletzt abgeschlossene Messung. Vergleichen Sie **Daten (Data)** oder [Diagramme](../Simulation-Charts-and-Measurements/) mit Ihrer Vorhersage.

![Konfiguration auf dem Simulationsblatt des Spannungsteilers mit ausgewählter Option „Gleichspannung messen — Arbeitspunkt“](/v4/Images/tasks/op-setup.png)

Schlägt der Lauf fehl, beginnen Sie mit **Diagnose (Diagnostics)** und [prüfen Sie das gemeldete Problem](../Simulation-Troubleshooting/). Führen Sie die Simulation nach einer Änderung erneut aus, bevor Sie Ergebnisse vergleichen. [Speichern Sie das Experiment](../Simulation/#save-and-share-results) als .dzn-Zeichnung.
