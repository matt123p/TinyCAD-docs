---
layout: default
---
# Größere Schaltpläne organisieren
{: #organising-larger-designs}

Wenn ein Schaltplan zu voll wird, überlegen Sie, ob Sie mehr Zeichenfläche, einen Ort zum Ablegen zusammengehöriger Dateien oder eine Schaltung benötigen, die Sie mehrmals verwenden können.

| Was Sie benötigen | So organisieren Sie es |
| --- | --- |
| Ein einzelnes Diagramm, das Sie als eine Datei versenden können | [Eine eigenständige Zeichnung speichern](../Save-and-share/). |
| Mehr Platz für dieselbe Schaltung | [Blätter hinzufügen](../Multiple-Sheet-Drawings/). Identische Netzbezeichnungen verbinden diese Blätter miteinander. |
| Zeichnungen, Datenblätter und Bibliotheken an einem Ort | [Einen Projektordner öffnen](../Projects/). Datei-Tabs wechseln zwischen Dokumenten, Blatt-Tabs zwischen den Blättern einer Zeichnung. |
| Ein Schaltungsblock, der an mehreren Stellen verwendet wird | [Eine untergeordnete Zeichnung in einer übergeordneten platzieren](../Hierarchical-Designs/). Jede Platzierung hat über benannte Anschlüsse eigene Verbindungen. |
| Ein portables Design für andere Benutzer | [Die Projektdateien zusammenstellen und prüfen](../Share-projects/). |
| Eine Änderungshistorie | [Git in TinyCAD Desktop verwenden](../Project-Source-Control/). |

Ein Projekt kann unabhängige Zeichnungen enthalten. Zwei Dateien im selben Ordner abzulegen, verbindet sie nicht elektrisch.

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Einen wiederverwendbaren Teilblock erzeugen**

Bitten Sie den Assistenten, die Schaltung in einem untergeordneten Schaltplan zu zeichnen und ihre Verbindungen zu beschriften. Stimmen Sie diese Bezeichnungen auf die Pins ab, die Sie zum hierarchischen Symbol hinzufügen.

[Den KI-Assistenten verbinden](../AI-Setup/)
[Einen Teilblock erstellen und wiederverwenden](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Mit dem Stereoverstärker ausprobieren
{: #try-it-with-the-stereo-amplifier}

[Das Projekt „Stereoverstärker“ öffnen](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) und **Hierarchy** erweitern. Öffnen Sie U1 und anschließend U2. Beide verwenden dieselbe Zeichnung des Mono-Verstärkers. Vergleichen Sie ihre Verbindungen im übergeordneten Schaltplan, bevor Sie den gemeinsam genutzten untergeordneten Schaltplan ändern.

Verwenden Sie Desktop, Workspace oder einen verbundenen Cloud-Anbieter für Projekte. In TinyCAD Web mit ausschließlich lokalen Dateien können Sie weiterhin mehrere Blätter verwenden.
