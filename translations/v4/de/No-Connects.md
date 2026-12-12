---
layout: default
---
# Nicht verwendete Pins markieren
{: #mark-unused-pins}

Nicht verbunden-Markierungen zeigen an, dass ein Pin absichtlich unbeschaltet bleibt.

Verwenden Sie sie, wenn ein Symbol-Pin in Ihrem Entwurf nicht verwendet wird, Sie dies
aber allen Personen, die den Schaltplan lesen, und der Entwurfsregelprüfung deutlich machen möchten.

## Wozu Nicht verbunden-Markierungen dienen
{: #what-no-connects-are-for}

- absichtlich nicht verwendete Pins dokumentieren,
- Mehrdeutigkeiten bei der Überprüfung verringern,
- DRC-Warnungen und -Fehler für Pins vermeiden, die absichtlich offen gelassen werden.

Typische Beispiele sind nicht verwendete Logikeingänge, ungenutzte Operationsverstärkerkanäle oder nicht verwendete
Steckerpins.

## Nicht verbunden-Markierungen platzieren
{: #how-to-place-no-connects}

1. Wählen Sie das Werkzeug „Nicht verbunden“ (No Connect).
2. Platzieren Sie die Markierung direkt auf dem nicht verwendeten Pin (oder dem vorgesehenen offenen Punkt).
3. Wiederholen Sie dies für jeden Pin, der absichtlich unbeschaltet bleibt.

Nicht verbunden-Markierungen sind einfache Markierungen: Nach dem Platzieren können sie verschoben oder gelöscht werden,
aber nicht anderweitig bearbeitet werden.

## Bewährte Vorgehensweisen
{: #best-practices}

- Verwenden Sie Nicht verbunden-Markierungen konsequent für alle Pins, die absichtlich offen bleiben.
- Platzieren Sie keine Nicht verbunden-Markierungen auf Pins, die später verdrahtet werden sollen.
- [Verbindungen prüfen](../Checking/) nach größeren Änderungen. Führen Sie in Desktop die [Entwurfsregelprüfung (Design Rules Check) aus](../Design-Rules-Check/), um neu hinzugekommene unbeschaltete Pins zu erkennen.
