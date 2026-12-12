---
layout: default
---
# Symbolbibliothek auswählen
{: #choose-a-symbol-library}

## Was ist eine Symbolbibliothek?
{: #what-is-a-symbol-library}

Beim Schaltungsentwurf ist eine **Symbolbibliothek** eine Sammlung von Schaltplansymbolen, die in einer einzelnen Datei gespeichert sind. Jedes Symbol stellt eine elektronische Komponente dar, beispielsweise einen Widerstand, einen Kondensator, einen IC, einen Steckverbinder, einen Transistor oder ein anderes Bauteil, und zwar als standardisierte grafische Darstellung mit definierten elektrischen Anschlusspunkten.

TinyCAD-Symbolbibliotheken verwenden das Dateiformat `.tclib`. Eine einzelne Bibliotheksdatei kann Dutzende oder Hunderte verwandter Symbole enthalten, die typischerweise nach Kategorie oder Verwendungszweck gruppiert sind. Beispielsweise können Sie eine Bibliothek für passive Bauelemente, eine weitere für Logik-ICs und eine dritte für Steckverbinder haben.

## Wozu dienen Symbolbibliotheken?
{: #what-are-symbol-libraries-used-for}

Symbolbibliotheken erfüllen bei der Schaltplanerstellung mehrere wichtige Aufgaben:

- **Wiederverwendung in verschiedenen Entwürfen.** Sobald ein Symbol in einer Bibliothek definiert ist, kann es in jeden Schaltplan eingefügt werden, ohne es neu erstellen zu müssen. Das spart Zeit und sorgt für Konsistenz zwischen Projekten.
- **Standardisierte Darstellung.** Bibliotheken gewährleisten für jede Komponente einen einheitlichen visuellen Stil und eine einheitliche Pinbelegung. Jede Instanz eines 555-Timers oder eines Operationsverstärkers sieht gleich aus und weist dieselben Pin-Definitionen auf, wodurch Fehlinterpretationen verringert werden.
- **Elektrische Korrektheit.** Jedes Symbol enthält Pin-Informationen – Pin-Namen, Nummern und elektrische Typen (Eingang, Ausgang, Versorgung, passiv usw.). Diese Daten dienen nachfolgenden Prozessen wie der Netzlisten-Erstellung, der Prüfung von Entwurfsregeln und dem Export in PCB-Layoutwerkzeuge.
- **Organisation.** Durch die Gruppierung von Symbolen in Bibliotheken nach Funktion, Hersteller oder Projekt lässt sich das passende Bauteil leicht finden. Mit TinyCAD können Sie nur die Bibliotheken laden, die Sie für einen bestimmten Entwurf benötigen.
- **Austausch und Zusammenarbeit.** Bibliotheksdateien können innerhalb eines Teams geteilt oder von der Community heruntergeladen werden, sodass alle mit denselben geprüften Symboldefinitionen arbeiten.

## Integrierte und benutzerdefinierte Bibliotheken
{: #built-in-and-custom-libraries}

TinyCAD wird mit [gebündelten Bibliotheken](../Bundled-Libraries/) für Anlagenlayouts und modellierte elektronische Schaltungen geliefert. Wählen Sie in der Auswahl links **Standard** und anschließend unter **Standardbibliothek auswählen** eine Sammlung aus. Ein separater Bibliotheksimport ist nicht erforderlich. Für nicht enthaltene Bauteile können Sie:

- Eigene [benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/) erstellen
- [Symbole aus KiCad](../Importing-Symbols-from-KiCAD/)-Bibliotheken importieren
- Weitere Bibliotheken von der TinyCAD.net-Website herunterladen

## Quelle auswählen
{: #choose-a-source}

| Wenn Sie Folgendes haben … | Wo Sie suchen sollten |
| --- | --- |
| Ein gängiges Bauteil oder eine Bauteilfamilie | Wählen Sie **Standard** und [wählen Sie eine mitgelieferte Sammlung aus](../Bundled-Libraries/). |
| Eine bestimmte Teilenummer | Wählen Sie **Online** und suchen Sie auf TinyCAD.net. Prüfen Sie die Vorschau und das Gehäuse, bevor Sie das Bauteil platzieren. |
| Eine eigene .tclib-Datei | [Fügen Sie die Bibliothek hinzu](../Custom-symbol-libraries/) und wählen Sie anschließend **Meine Bibliotheken**. |
| Eine KiCad-Bibliothek | [Importieren Sie deren Symbole](../Importing-Symbols-from-KiCAD/). |

[Komponente suchen, in der Vorschau anzeigen und platzieren](../Symbols/), sobald Sie eine Quelle ausgewählt haben. Durch das Platzieren wird die Bibliotheksdefinition nicht geändert.

## Bibliotheksbereich in der Größe ändern
{: #resizing-the-library-panel}

Ziehen Sie den rechten Rand des Bibliotheksbereichs, um ihn breiter oder schmaler zu machen. Ein breiterer Bereich erleichtert die Anzeige langer Symbolnamen und Beschreibungen. Wenn lokaler Speicher verfügbar ist, merkt sich TinyCAD die Breite auf diesem Gerät.

## Symbole sortieren
{: #sorting-symbols}

Verwenden Sie unter **Meine Bibliotheken** die Sortierschaltfläche neben den Bibliothekssteuerelementen, um zwischen **Bibliotheksreihenfolge**, **A bis Z** und **Z bis A** umzuschalten. Der Tooltip der Schaltfläche nennt den aktuellen Modus.
Die Sortierung gilt für Symbole innerhalb von Bibliotheken und für Suchergebnisse, einschließlich Online-Ergebnissen; Bibliotheksdateien oder -ordner werden dadurch nicht neu angeordnet. Wenn lokaler Speicher verfügbar ist, merkt sich TinyCAD den Sortiermodus auf diesem Gerät.

Die Browser- und Desktop-Auswahl bieten die Registerkarten **Standard**, **Online** und **Meine Bibliotheken**. Die Quelle und die Auswahl der Standardbibliothek werden auf diesem Gerät gespeichert.

Um in der Desktop-Version größere Sammlungen zu verwalten, [gruppieren Sie Bibliotheken in Ordnern](../Library-Folders/). Um eine Definition für die Wiederverwendung zu ändern, [bearbeiten Sie das Symbol](../Editing-a-Symbol/).
