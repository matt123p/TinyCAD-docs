---
layout: default
---
# Bibliotheken in Ordnern organisieren
{: #organise-libraries-into-folders}

Gruppieren Sie Bibliotheken in **TinyCAD Desktop** unter **Meine Bibliotheken**, damit sie leichter zu finden sind. Diese Gruppen organisieren die Auswahlliste. Informationen zum Verschieben von Bibliotheksdateien zusammen mit einem Entwurf finden Sie unter [Projektbibliotheken](../Projects/#project-libraries).

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

Bibliotheksordner werden in der Browser-Version von TinyCAD nicht unterstützt.

### Desktop-App
{: #desktop-app}

Ordner werden zusammen mit Ihrer Bibliotheksliste gespeichert, sodass die Struktur beim nächsten Öffnen von TinyCAD erhalten bleibt.

Bibliotheksordner sind nur in der Desktop-App verfügbar.

Browserbasierte Modi zeigen weiterhin „Meine Bibliotheken“ an, sofern unterstützt, bieten jedoch keine Funktionen zum Erstellen und Gruppieren von Ordnern oder zum Ziehen und Ablegen von Ordnern.

![„Meine Bibliotheken“ in der Desktop-App mit den aufgeklappten Schaltkreiskomponenten, einem leeren Ordner „Sensoren und Module“ und nicht zugeordneten Bibliotheken.](../Images/library-folders/folders-overview.png){: width="460" style="max-width: 100%;"}

#### Verfügbare Aktionen
{: #what-you-can-do}

- Ordner erstellen, um zusammengehörige Bibliotheken zu gruppieren
- Ordner umbenennen
- Ordner löschen
- Ordner durch Ziehen und Ablegen neu anordnen
- Bibliotheken durch Ziehen und Ablegen zwischen Ordnern verschieben
- Mehrere vorhandene Bibliotheksdateien in einem Vorgang hinzufügen
- Bibliotheken direkt zum aktuell ausgewählten Ordner hinzufügen

Bibliotheken, die keinem Ordner zugeordnet sind, werden im Bereich „Nicht zugeordnet“ angezeigt.

#### Ordner erstellen
{: #create-a-folder}

1. Öffnen Sie den Bereich „Bibliotheken“.
2. Wechseln Sie zu „Meine Bibliotheken“.
3. Wählen Sie im Kopfbereich des Bereichs die Ordnerschaltfläche aus.
4. Geben Sie einen Namen für den neuen Ordner ein, z. B. `Project libraries`.
5. Wählen Sie **Hinzufügen**.

![Dialogfeld „Ordner erstellen“ mit eingetragenen Projektbibliotheken und der Schaltfläche „Hinzufügen“, bereit zur Bestätigung.](../Images/library-folders/folder-create.png){: width="600" style="max-width: 100%;"}

Der neue Ordner wird in der Bibliotheksliste angezeigt und kann sofort ausgewählt werden.

#### Ordner auswählen
{: #select-a-folder}

Klicken Sie auf eine Ordnerzeile, um den Ordner auszuwählen.

Der ausgewählte Ordner wird verwendet, wenn Sie vorhandene Bibliotheken hinzufügen.

Wenn Sie auf eine Bibliothek klicken, wählt TinyCAD automatisch den Ordner aus, zu dem diese Bibliothek gehört. So ist klar ersichtlich, wo neu hinzugefügte Bibliotheken abgelegt werden.

#### Bibliotheken zu einem Ordner hinzufügen
{: #add-libraries-to-a-folder}

1. Wählen Sie den Zielordner unter „Meine Bibliotheken“ aus.
2. Wählen Sie „Hinzufügen“.
3. Wählen Sie eine oder mehrere vorhandene Bibliotheksdateien aus.

Die ausgewählten Bibliotheken werden zum ausgewählten Ordner hinzugefügt.

![In „Meine Bibliotheken“ ausgewählte Projektbibliotheken mit einem leeren Ablagebereich und der Schaltfläche zum Hinzufügen von Bibliotheken im Kopfbereich.](../Images/library-folders/folder-selected.png){: width="460" style="max-width: 100%;"}

Wenn Sie keinen benutzerdefinierten Ordner auswählen, werden Bibliotheken unter „Nicht zugeordnet“ hinzugefügt.

#### Bibliotheken zwischen Ordnern verschieben
{: #move-libraries-between-folders}

Ziehen Sie eine Bibliothek aus ihrem aktuellen Speicherort auf einen anderen Ordner.

Sie können eine Bibliothek auch auf „Nicht zugeordnet“ ziehen, um sie aus einem benutzerdefinierten Ordner zu entfernen.

Wenn ein Ordner leer ist, zeigt TinyCAD ein Ablageziel an, damit Sie Bibliotheken dorthin verschieben können.

![Sensorschnittstellen wurden aus „Nicht zugeordnet“ nach „Sensoren und Module“ verschoben; die Steuerelemente zum Neuordnen, Umbenennen und Entfernen des ausgewählten Ordners sind sichtbar.](../Images/library-folders/folder-organise.png){: width="460" style="max-width: 100%;"}

#### Ordner neu anordnen
{: #reorder-folders}

Ordner können direkt im Bereich neu angeordnet werden.

1. Bewegen Sie den Mauszeiger über den Ordner, den Sie verschieben möchten.
2. Ziehen Sie den Ziehpunkt zum Neuordnen.
3. Legen Sie den Ordner an der gewünschten Position ab.

Die neue Reihenfolge wird automatisch gespeichert.

#### Ordner umbenennen oder löschen
{: #rename-or-delete-a-folder}

Die Ordneraktionsschaltflächen werden angezeigt, wenn Sie auf einen Ordner zeigen oder ihn auswählen.

- Wählen Sie **Ordner umbenennen** (das Stiftsymbol), um den Ordner umzubenennen. Geben Sie den neuen Namen ein und wählen Sie **Umbenennen**.
- Wählen Sie **Ordner entfernen** (das Papierkorbsymbol), um den Ordner zu entfernen. Bestätigen Sie mit **Löschen**.

![Dialogfeld „Ordner umbenennen“, in dem „Sensoren und Module“ in „Sensoren und Displays“ geändert wird.](../Images/library-folders/folder-rename.png){: width="600" style="max-width: 100%;"}

Wenn ein Ordner gelöscht wird, werden alle darin enthaltenen Bibliotheken nach „Nicht zugeordnet“ verschoben. Die Bibliotheksdateien selbst werden nicht aus TinyCAD entfernt.

#### Nicht zugeordnete Bibliotheken
{: #unfiled-libraries}

„Nicht zugeordnet“ ist der Standardspeicherort für Bibliotheken, die keinem benutzerdefinierten Ordner zugeordnet sind.

- Neue Bibliotheken werden unter „Nicht zugeordnet“ abgelegt, wenn kein benutzerdefinierter Ordner ausgewählt ist
- Bibliotheken aus einem gelöschten Ordner werden nach „Nicht zugeordnet“ verschoben
- Sie können Bibliotheken aus „Nicht zugeordnet“ in jeden beliebigen benutzerdefinierten Ordner ziehen

Wenn keine benutzerdefinierten Ordner vorhanden sind, zeigt TinyCAD die Bibliotheksliste ohne Überschrift „Nicht zugeordnet“ an.

#### Hinweise
{: #notes}

- Änderungen an der Ordnerstruktur werden mit Ihrer gespeicherten Bibliothekskonfiguration gespeichert
- Das Hinzufügen mehrerer Bibliotheken auf einmal wird bei der Auswahl vorhandener Bibliotheksdateien unterstützt
- Die Ordnerreihenfolge und die Zuordnungen von Bibliotheken zu Ordnern bleiben zwischen Sitzungen erhalten

</div>

Um die tatsächlichen Dateien in eine Zeichnung aufzunehmen, verwenden Sie [Projektbibliotheken](../Projects/#project-libraries).
