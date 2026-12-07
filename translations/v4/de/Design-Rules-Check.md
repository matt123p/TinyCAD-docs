---
layout: default
---
# Entwurfsregeln prüfen
{: #design-rules-check}

Mit der Prüfung der Entwurfsregeln finden Sie schwerwiegende Probleme mit der Schaltplanverbindung, bevor Sie Ausgaben wie Netzlisten oder VHDL erzeugen.

Dabei werden Verdrahtungen und Kombinationen von Anschlusstypen auf häufige elektrische Fehler geprüft (zum
Beispiel miteinander verbundene, sich widersprechende Ausgänge). Die Prüfung garantiert **nicht**, dass die
Schaltung funktional korrekt ist.

Streben Sie null Entwurfsfehler an, um das Vertrauen in die Korrektheit des Schaltplans zu erhöhen.

## Entwurfsregeln prüfen
{: #run-design-rules-check}

1. Öffnen Sie Ihren Entwurf.
2. Wählen Sie auf dem Desktop **Tools → Check Design Rules (Entwurfsregeln prüfen)**.
3. Aktivieren oder deaktivieren Sie im Dialogfeld für die Regeln die gewünschten Prüfungen.
4. Wählen Sie **OK**, um die Prüfung auszuführen.

{% include video-player.html
	src="/v4/Images/video/Video 8.mp4"
	width=1622
	height=952
	caption="Videoanleitung zur Ausführung und Verwendung der Prüfung der Entwurfsregeln."
%}


## Ergebnisse lesen
{: #reading-the-results}

- Jeder erkannte Fehler wird im Schaltplan mit einem roten Kreis markiert.
- Neben dem Entwurf wird eine Fehlerliste angezeigt.
- Wenn Sie einen Fehler in der Liste auswählen, wird die entsprechende Stelle in der Zeichnung zentriert.
- Führen Sie die Prüfung in einem [hierarchischen Projekt](../Hierarchical-Designs/) vom übergeordneten Schaltplan aus. Sie berücksichtigt verknüpfte Zeichnungen und meldet Hierarchiefehler, zum Beispiel fehlende Dateien oder nicht zugeordnete Ports. Die Spalte **Datei/Instanz** zeigt die Quelle an. Wählen Sie ein Ergebnis aus, um die betroffene Zeichnung zu öffnen und zur gemeldeten Stelle zu wechseln.

## Löschen und erneut prüfen
{: #clear-and-re-check}

- Wählen Sie in der Fehlerliste **Close (Schließen)**, um alle aktuellen Fehlermarkierungen zu entfernen.
- Die Fehlerkreise sind temporäre Markierungen für die Überprüfung: Sie werden nicht mit dem
	Entwurf gespeichert.

- Zurück zu [Erweitert](../Advanced/)
- Zurück zu [Inhalt von v4](../CONTENTS/)
