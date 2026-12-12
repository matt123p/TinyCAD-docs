---
layout: default
---
# Logos und Bilder hinzufügen
{: #add-logos-and-images}

Fügen Sie einer Zeichnung Bilder als Logos, Referenzbilder oder gescannte Schaltpläne hinzu. Sie können ein Bild aus der Zwischenablage einfügen oder in TinyCAD Desktop und der Browser-App über **Datei → Importieren → Bild…** eine Datei auswählen.

Bilder sind Grafiken auf dem Blatt. Sie erzeugen keine Bauteile, Pins oder elektrischen Verbindungen. Um ein Schaltplanbild in bearbeitbare Symbole und Leitungen umzuwandeln, verwenden Sie stattdessen den Desktop-[KI-Assistenten](../AI-Assistant/).

## Kopieren und Einfügen
{: #copy-and-paste}

1. Kopieren Sie in einer anderen Anwendung das Bild selbst, nicht den Dateinamen oder einen Link. Verwenden Sie beispielsweise in einem Browser **Bild kopieren** oder kopieren Sie eine Auswahl in einem Bildbearbeitungsprogramm.
2. Kehren Sie zu TinyCAD zurück und klicken Sie auf den Zeichenbereich, damit Sie kein Textfeld bearbeiten.
3. Drücken Sie **Strg+V** (**Cmd+V** unter macOS).
4. Wählen Sie das eingefügte Bild aus und ziehen Sie es an die gewünschte Position.

Bilder im PNG- oder JPEG-Format aus der Zwischenablage werden unterstützt. Wenn sich ein Bild nicht einfügen lässt, speichern Sie es als Datei und verwenden Sie stattdessen „Importieren“. Sie können auch Bilder kopieren und einfügen, die bereits in einer TinyCAD-Zeichnung platziert sind.

## Aus einer Datei importieren
{: #import-from-a-file}

1. Öffnen Sie **Datei → Importieren → Bild…**. Öffnen Sie in der Browser-App das Menü **Datei** über das Dokumentsymbol in der Symbolleiste.
2. Wählen Sie eine Bilddatei aus und bestätigen Sie die Dateiauswahl.
3. Das Bild erscheint auf dem aktuellen Blatt. Wählen Sie es aus, um es zu verschieben, in der Größe zu ändern oder zuzuschneiden.

PNG- und JPEG-Dateien werden direkt eingebettet. Andere Formate, die der Browser dekodieren kann, etwa GIF, WebP, BMP und SVG, werden in PNG konvertiert. Importierte Bilder sind weiterhin statische Bilder; Animationen bleiben nicht erhalten. Die Formatunterstützung hängt vom Browser oder von der in TinyCAD Desktop enthaltenen Browser-Engine ab. Bei einer unlesbaren oder nicht unterstützten Datei wird ein Fehler angezeigt.

Sie können eine PNG- oder JPEG-Datei auch auf die Zeichnung ziehen, um sie an der Ablageposition zu platzieren.

## Verschieben und Größe ändern
{: #move-and-resize}

Klicken Sie auf ein Bild, um es auszuwählen. Ziehen Sie es am Bildkörper, um es zu verschieben, oder ziehen Sie an einem Eck- oder Kantengriff, um seine Größe zu ändern.

Die Eigenschaftenleiste unten zeigt bei ausgewähltem Bild einen Abschnitt **Bild** an. Aktivieren Sie **Seitenverhältnis beibehalten**, um beim Ändern der Größe das aktuelle Breiten-Höhen-Verhältnis beizubehalten. Deaktivieren Sie die Option, um Breite und Höhe unabhängig voneinander zu ändern. Beim Verschieben des Bildes ändert sich sein Seitenverhältnis nicht.

**Seitenverhältnis zurücksetzen** stellt die ursprünglichen Proportionen des sichtbaren Bildes wieder her und berücksichtigt dabei den Beschnitt. Die aktuelle Breite und die obere linke Position bleiben erhalten; die Höhe wird angepasst. Der aktuelle Status des Kontrollkästchens „Seitenverhältnis beibehalten“ bleibt unverändert. Das Zurücksetzen lässt sich rückgängig machen.

## Bildränder beschneiden
{: #clip-the-edges}

Verwenden Sie in den Bildeigenschaften **Links beschneiden (px)**, **Rechts beschneiden (px)**, **Oben beschneiden (px)** und **Unten beschneiden (px)**, um unerwünschte Ränder oder Bildteile auszublenden.

- Die Werte sind ganze Pixel, gemessen im Originalbild und unabhängig von der angezeigten Größe oder dem Raster der Zeichnung.
- Wenn Sie beispielsweise **Links beschneiden (px)** auf **20** setzen, werden die äußersten 20 Pixel an der linken Seite des Quellbilds ausgeblendet.
- Beim Beschneiden behalten die verbleibenden Pixel ihren bisherigen Maßstab und ihre Position bei; die sichtbare Begrenzung wird nach innen verschoben, statt das Bild zu strecken.
- In jeder Richtung muss mindestens ein Pixel erhalten bleiben. Die Bedienelemente begrenzen die Werte für jede Kante entsprechend.
- Setzen Sie einen Rand wieder auf **0**, um ihn wiederherzustellen. Beim Beschneiden werden keine Pixel aus dem eingebetteten Original entfernt.

**Rückgängig** und **Wiederholen** gelten für das Einfügen von Bildern und Änderungen ihrer Eigenschaften ebenso wie für das Verschieben und Ändern der Größe.

## Speichern und Ausgabe
{: #saving-and-output}

Bilder werden in die Zeichnungsdatei eingebettet, sodass die Originaldatei nicht an ihrem Importort verbleiben muss. Speichern Sie die Zeichnung wie gewohnt, damit Bilder, Einstellungen zum Beibehalten des Seitenverhältnisses und Beschnitt erhalten bleiben. Diese Einstellungen bleiben nach dem erneuten Öffnen erhalten und werden auch in komprimierten `.dzn`-Zeichnungen beibehalten.

Der Beschnitt gilt für jedes platzierte Bild einzeln, sodass separate Kopien unterschiedliche Teile desselben Bildes zeigen können. Das sichtbare Bild wird in die Druck-, PDF- und SVG-Ausgabe übernommen.
