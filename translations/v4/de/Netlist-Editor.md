---
layout: default
---
# Netzlisten-Editor (Netlist Editor)
{: #netlist-editor}

Der `Netlist Editor` ist eine neue Funktion in TinyCAD v4.

Verwenden Sie diese Funktion, wenn Sie Folgendes möchten:

- sehen, wie TinyCAD Ihre Drähte und Beschriftungen zu Netzen zusammengefasst hat
- finden, wo ein Netz in der Zeichnung verwendet wird
- einem Netz einen Typ zuweisen
- das Erscheinungsbild einer Netzgruppe im Schaltplan ändern

## Was die Netzlistenansicht ist
{: #what-the-netlist-view-is}

Der `Netlist Editor` ist eine Live-Liste der Netze in Ihrer Zeichnung.

Ein Netz ist eine elektrische Verbindung. TinyCAD ermittelt diese anhand Ihrer:

- Drähte
- Pins
- Beschriftungen
- Stromversorgungssymbole

Die Liste wird live angezeigt und automatisch aktualisiert, während Sie den Schaltplan bearbeiten.

## So öffnen Sie die Ansicht
{: #how-to-open-it}

1. Sehen Sie im unteren Bereich des Editors nach.
2. Wenn Sie „ `Symbols`“ sehen, verwenden Sie die Modustaste und wechseln Sie zu „ `Netlist`.

Wenn ein anderes Bedienfeld geöffnet ist, weil etwas ausgewählt ist, heben Sie zuerst die Auswahl auf.

![Netzlistenansicht unterhalb des Teilerschemas, mit hervorgehobener Zeile OUT](../Images/netlist-editor/netlist-overview.png)

In diesem mitgelieferten Beispiel eines Teilers verbindet die Zeile „ `OUT` “ `R1.2` zu `R2.1`.
Wenn Sie den Mauszeiger über diese Zeile bewegen, wird die Verbindung in der Zeichnung hervorgehoben.

## Bedeutung der einzelnen Spalten
{: #what-each-column-means}

- `Net`: der Netzname oder die interne Netznummer
- `Sheet`: das Blatt, auf dem das Hauptelement dieser Zeile gefunden wurde
- `Connections`: die Anzahl der Pinverbindungen in diesem Netz
- `Labels`: die in diesem Netz gefundenen Beschriftungen
- `Type`: der diesem Netz zugewiesene Netzlistentyp
- `Symbols`: die verbundenen Bauteile und Pins in diesem Netz

## So verwenden Sie die Netzlistenansicht
{: #how-to-use-the-netlist-view}

### Ein Netz suchen
{: #find-a-net}

Verwenden Sie das Suchfeld, um die Liste zu filtern.

Sie können suchen nach:

- Netzname
- Blattname
- Beschriftungstext
- Bauteilreferenz
- Typname

### Ein Netz in der Zeichnung hervorheben
{: #highlight-a-net-in-the-drawing}

Bewegen Sie den Mauszeiger über eine Zeile.

TinyCAD hebt die zugehörigen Netzelemente im Schaltplan hervor, damit Sie sehen können, wo sich das Netz befindet.

### Zu einem Netz in der Zeichnung springen
{: #jump-to-a-net-in-the-drawing}

Klicken Sie auf eine Zeile.

TinyCAD springt zum zugehörigen Element im richtigen Blatt.

## So weisen Sie einem Netz einen Typ zu
{: #how-to-assign-a-type-to-a-net}

Wählen Sie im Schaltplan eine Leitung aus und verwenden Sie **Drahteigenschaften → Netzlisten-Typ** um den Typ des verbundenen Netzes zu ändern. Sie können auch die Ansicht **Netzliste** öffnen und die Liste **Typ** in der hervorgehobenen Zeile verwenden. Um einen Typ mit einem eigenen Leitungsstil zu erstellen, öffnen Sie **Netzlisten-Typen** und legen Sie zuerst den Stil fest.

Ein Netztyp ist eine wiederverwendbare Sammlung von Zeichenstilen. Weisen Sie mehreren Netzen denselben Typ zu, damit sie gleich aussehen. Wenn Sie diesen Typ bearbeiten, werden alle Netze aktualisiert, die ihn verwenden. Sie können Netzen eines Typs auch eigene Farben für Beschriftungen und Stromversorgungssymbole zuweisen oder Hinweise als Attribute speichern. Stiländerungen verändern das Aussehen der Zeichnung, lassen die elektrischen Verbindungen jedoch unverändert.

## Beispiel – Leitung OUT des Spannungsteilers grün und dicker darstellen
{: #example--make-the-dividers-out-wire-green-and-thicker}

Öffnen Sie die mitgelieferte `divider` Zeichnung aus **Beispiel öffnen** → **SPICE-Tutorial** und vergrößern Sie die Schaltung. Wechseln Sie im unteren Bereich von **Symbole** zu **Netzliste**. Die **OUT** Beschriftung kennzeichnet das Netz zwischen den Pins **R1.2** und **R2.1**. Es beginnt mit dem `default` Typ und der normalen Drahtstärke.

![Trennlinie vor der Formatierung; sie zeigt den dünnen blauen OUT-Draht zwischen R1 und R2](../Images/netlist-editor/netlist-wire-before.png)

### Drahtstil erstellen
{: #create-the-wire-style}

1. Klicken Sie auf **Netzlisten-Typen**, klicken Sie auf **Hinzufügen**, und benennen Sie den neuen Typ `control`.
2. Legen Sie in der `control` Zeile die **Drahtstärke** zu `4`fest. Der Wert `1` ergibt die normale Linienstärke. Drücken Sie **Tab** , um den Wert zu übernehmen.
3. Klicken Sie in derselben Zeile auf die Zelle **Drahtfarbe** . Aktivieren Sie **Farbe überschreiben** und geben Sie `007F5F` im Feld **Hex** den Wert für Grün ein. Die Vorschau zeigt den Draht mit beiden Einstellungen.
4. Klicken Sie auf **OK** im Farbauswahldialog. Aktivieren Sie das grüne Farbfeld und den Dickenwert in der `control` Zeile und klicken Sie dann auf **OK** in **Netzlisten-Typen** um den Typ zu speichern.

![Farbauswahldialog für Wire mit aktiviertem Override colour und grünem Wire in der Vorschau](../Images/netlist-editor/netlist-wire-colour.png)

![Netlist Types (Netzlistentypen) mit grünem Wire-Farbfeld und Wire thickness von 4 in der Zeile control](../Images/netlist-editor/netlist-wire-type.png)

### Stil auf OUT anwenden
{: #apply-the-style-to-out}

1. Klicken Sie im Schaltplan direkt oberhalb von **R2** auf den Wire. TinyCAD hebt die **OUT** Zeile im Bereich **Netzliste** hervor.
2. Öffnen Sie die Liste **Typ** in der hervorgehobenen Zeile und wählen Sie `control`.
3. Klicken Sie auf einen leeren Bereich des Schaltplans, um die Auswahl aufzuheben. Der Wire zwischen **R1.2** und **R2.1** ist nun grün und dicker. Wählen Sie die Liste `default` im Feld **Typ** aus, um den normalen Wire-Stil wiederherzustellen.

![Ausgewählter OUT-Wire im Schaltplan und die dazugehörige hervorgehobene Netlist-Zeile mit ausgewähltem control](../Images/netlist-editor/netlist-wire-assignment.png)

![Teiler nach der Gestaltung: Der dickere grüne OUT-Wire zwischen R1 und R2 ist zu sehen](../Images/netlist-editor/netlist-wire-after.png)

Verwenden Sie **Save As (Speichern unter)** um Ihre bearbeitete Kopie des Beispiels zu behalten.

### Sehen Sie sich die Anleitung an
{: #watch-the-walkthrough}

{% include video-player.html src="/v4/videos/netlist-editor/netlist-editor.webm" type="video/webm" poster="/v4/Images/netlist-editor/netlist-walkthrough-start.png" caption="Переключитесь на Netlist, создайте зелёный стиль провода, затем щёлкните провод OUT, чтобы найти его строку и применить стиль." %}

## Was Sie in Netlist Types (Netzlistentypen) tun können
{: #what-you-can-do-in-netlist-types}

Legen Sie in der `Netlist Types` Fenster können Sie:

- einen neuen Typ hinzufügen
- einen vorhandenen Typ duplizieren
- einen Typ umbenennen
- einen Typ löschen
- die Drahtfarbe ändern
- die Beschriftungsfarbe ändern
- die Farbe des Stromversorgungssymbols ändern
- die Drahtstärke ändern
- eigene Attribute hinzufügen
- das Ergebnis vor dem Speichern in der Vorschau anzeigen

## Der Standardtyp
{: #the-default-type}

Der `default` hat einen festen Namen und eine Drahtstärke von `1`. TinyCAD verwendet die Farben in dieser Zeile als normale Netzfarben der Zeichnung. Netze ohne Typzuweisung verwenden `default`.

## So duplizieren Sie einen Typ
{: #how-to-duplicate-a-type}

Das ist nützlich, wenn Sie etwas Ähnliches wie einen vorhandenen Typ benötigen.

1. Wählen Sie die Typzeile aus.
2. Klicken Sie auf `Duplicate`.
3. Benennen Sie die Kopie um und passen Sie ihre Farben oder Stärke an.
4. Klicken Sie auf `OK`.

## Beschriftungs- und Stromversorgungssymbolfarben
{: #label-and-power-symbol-colours}

Verwenden Sie die **Draht-**, **Beschriftungs-** und **Stromversorgungs-** Registerkarten in der Farbauswahl, um jede Farbe unabhängig zu bearbeiten. Aktivieren Sie für einen benutzerdefinierten Typ **Farbe überschreiben** на каждой вкладке, которую вы хотите настроить. Если переопределение для вкладки снято, для этого элемента используется цвет по умолчанию на чертеже.

## Как добавлять атрибуты
{: #how-to-add-attributes}

Атрибуты — это простые записи «имя/значение», сохраняемые вместе с типом.

Чтобы добавить их:

1. Щёлкните ячейку `Attributes` для типа.
2. Klicken Sie auf `Add Attribute`, затем введите имя и значение атрибута. Повторите для всех дополнительных записей.
3. Сохраните атрибуты.
4. Klicken Sie auf `OK` в главном диалоговом окне.

![Редактор атрибутов с записями purpose и notes для типа управления](../Images/netlist-editor/netlist-attributes.png)

Эти примеры описывают назначение типа и добавляют примечание о подключении. Они относятся к типу и могут использоваться всеми сетями, назначенными ему.

На данный момент эти атрибуты сохраняются главным образом вместе с чертежом. Они полезны для хранения дополнительной информации о типе, даже если пока не используются во всех форматах вывода.


## Связанные страницы
{: #related-pages}

- [Создание списка соединений](../Generate-Netlist/)
- [Спецификация материалов](../Bill-Of-Materials/)
- [Проверка правил проектирования](../Design-Rules-Check/)
- [Вывод SPICE](../SPICE-output/)
- [Вывод VHDL](../VHDL-output/)

- Назад к [Дополнительные сведения](../Advanced/)
- Назад к [Содержание v4](../)
