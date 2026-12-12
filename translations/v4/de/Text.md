---
layout: default
---
# Notizen und formatierten Text hinzufügen
{: #add-notes-and-formatted-text}

Text dient der Dokumentation und der visuellen Übersichtlichkeit.

Mit dem Textwerkzeug von TinyCAD wird ein Textfeld in der Zeichnung erstellt. Textfelder sind die
wichtigste Möglichkeit, gut lesbare Notizen, Anweisungen, Hinweise und Überschriften direkt
in einem Schaltplan hinzuzufügen. Sie verwenden [Markdown](https://{{ page.manual_language | default: 'en' | replace: 'zh-CN', 'zh' }}.wikipedia.org/wiki/Markdown), sodass Sie Text mit Überschriften, Fettdruck,
Kursivschrift, Listen, Aufgabenlisten und Codeblöcken formatieren können, ohne die Zeichenfläche zu verlassen.

Diese Objekte sind nicht elektrisch und werden bei der Netzerstellung und den Design-Rule-Checks
ignoriert.

## Text und Beschriftungen
{: #text-vs-labels}

- Verwenden Sie Text für Notizen, Hinweise, Titel und Fertigungsanweisungen.
- Verwenden Sie [Beschriftungen](../Labels/) für elektrisch aktive Netznamen.

Wenn Sie Text verwenden, wo eine Beschriftung erforderlich ist, wird das Netz nicht verbunden.

## Was ist Markdown?
{: #what-is-markdown}
{: #what-is-markdown}

Markdown fügt einfache Formatierungen zu Klartext hinzu, indem einfache Markierungen eingegeben werden. TinyCAD liest
diese Markierungen und stellt Überschriften, Fettdruck und Listen dar.

| Eingabe | Bedeutung |
|---|---|
| `# Power supply` | Eine Überschrift |
| `**Check polarity**` | Fettdruck |
| `*Optional*` | Kursivschrift |
| `- R1: 10 kΩ` | Ein Aufzählungspunkt |
| `` `R1` `` | Inline-Code |

Setzen Sie ein Leerzeichen hinter `#` oder `-`, wenn sie am Zeilenanfang stehen. Lassen Sie zwischen
Absätzen eine Leerzeile.

Bei mehreren Codezeilen setzen Sie `~~~` jeweils in eine eigene Zeile vor und nach dem Code.
Das vollständige Beispiel für eine Notiz weiter unten zeigt dies.

## Markdown-Textfelder
{: #markdown-text-boxes}
{: #markdown-text-boxes}

Markdown-Textfelder sind ab [TinyCAD v4.0.11](../Changelog/#v4011) verfügbar.

1. Wählen Sie Text (Text) (oder drücken Sie T) und ziehen Sie ein Feld in der Zeichnung auf.
2. Klicken Sie in das Feld und geben Sie Markdown ein. Die Formatierung wird während der Eingabe angezeigt.
3. Klicken Sie an eine andere Stelle, um die formatierte Notiz ohne Markdown-Markierungen zu sehen. Ändern Sie die Größe
   des Feldes, wenn der Inhalt abgeschnitten wird.

![Als SVG gerenderte Markdown-Notiz mit Überschrift, Komponentenliste, Aufgabenliste und Codeblock.](../Images/markdown-preview.png)

### Bearbeitbare Markdown-Quelle
{: #editable-markdown-source}
{: #editable-markdown-source}

Überschriften, Fettdruck, Kursivschrift und Durchstreichung werden formatiert dargestellt, während ihre
Markierungen sichtbar und bearbeitbar bleiben. Cursor, Auswahl und Zeilenumbruch
richten sich nach dem formatierten Text. Eingezäunte und eingerückte Codeblöcke bleiben unverändert; eine Syntaxeinfärbung
wird nicht angewendet.

Die gewählte Schriftfamilie sowie Schriftgröße, Fettdruck und Kursivschrift bilden den Grundstil.
Überschriften werden relativ zu dieser Größe skaliert; auch Code verwendet die gewählte Schriftfamilie. Rückgängig machen,
Kopieren und Einfügen sowie Speichern erhalten die Markdown-Quelle.

![Bearbeitung derselben Notiz mit sichtbaren Markierungen für Überschrift, Fettdruck, Liste, Aufgabenliste und Codebegrenzung.](../Images/markdown-source-editor.png)

### Unterstützte Formatierungen
{: #supported-formatting}
{: #supported-formatting}

Unterstützt werden Überschriften, Fettdruck, Kursivschrift, Durchstreichung, Zitate,
nummerierte Listen und Aufzählungslisten, Aufgabenlisten, horizontale Trennlinien, Inline-Code sowie
Codeblöcke in eingezäunter oder eingerückter Form. Gewöhnliche Zeilenumbrüche bleiben erhalten. Tabellen,
Links, Bilder und HTML werden als Klartext ohne besondere
Formatierung oder das Laden externer Bilder angezeigt.

Geben Sie beispielsweise diese Quelle ein, um die abgebildete Notiz zu erstellen:

````markdown
# RC filter
**Time constant:** τ = R × C

- R1: 10 kΩ
- C1: 100 nF

- [x] Draw the circuit
- [ ] Measure the response

~~~python
tau = 10_000 * 100e-9
~~~
````

- Siehe auch: [Formen](../Shapes/)
