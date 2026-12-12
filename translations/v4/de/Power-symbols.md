---
layout: default
---
# Stromversorgung und Masse hinzufügen
{: #add-power-and-ground}

Stromversorgungssymbole kennzeichnen die Verbindung zu benannten Stromversorgungsnetzen wie `GND`, `+5V`,
`VCC` oder `+3V3`.

Alle Stromversorgungssymbole mit demselben Namen gelten als elektrisch verbunden.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Videoanleitung zum Platzieren von Stromversorgungssymbolen."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Herunterladen
	</a>
</p>

## Funktionsweise von Stromversorgungssymbolen
{: #how-power-symbols-work}

- Die Netzverbindung basiert auf dem **Namen der Stromversorgung**.
- Die **Form** dient nur der visuellen Darstellung und verändert die Netzverbindung nicht.
- Ausrichtung und Form dienen der besseren Lesbarkeit und dem Zeichenstil.

Verwenden Sie im gesamten Entwurf einheitliche Namen, um eine Aufteilung der Stromversorgungsnetze zu vermeiden.

## Platzierungsregeln
{: #placement-rules}

1. Wählen Sie das Stromversorgungswerkzeug aus.
2. Legen Sie Ausrichtung, Form und Namen fest.
3. Platzieren Sie das Symbol und verbinden Sie es am Ende des Symbolanschlusses.

Verbinden Sie Leitungen mit dem Ende des Stromversorgungssymbolanschlusses (nicht nur in der Nähe der Grafik), damit die
Verbindung erkannt wird.

## Verborgene Stromversorgungsanschlüsse in Symbolen
{: #hidden-power-pins-on-symbols}

Einige Bibliothekssymbole verwenden verborgene Stromversorgungsanschlüsse (zum Beispiel viele Logikfamilien).
Diese Anschlüsse werden automatisch mit Stromversorgungsnetzen mit passenden Namen verbunden.

Verwenden Sie die von der Symbolbibliothek erwarteten Namen (zum Beispiel `VCC`/`GND`, wenn
erforderlich), damit automatische Stromversorgungsverbindungen korrekt funktionieren.

## Bearbeitung und Stile
{: #editing-and-styles}

Sie können die Form eines Stromversorgungssymbols ändern, indem Sie es auswählen und anschließend in
der Symbolleiste eine neue Form auswählen.

## Verhalten bei mehreren Blättern
{: #multi-sheet-behavior}

Die Namen der Stromversorgungsnetze sind im für die Netlistenerstellung verwendeten Entwurfskontext global.
Einheitliche Benennung über alle Blätter hinweg gewährleistet die beabsichtigte Stromversorgungsverbindung.

[Verborgene Versorgungsanschlüsse prüfen](../Symbol-pins/#power-and-hidden-pins) beim Erstellen eines Bibliothekssymbols. Für die Simulation [SPICE-Knoten 0 verbinden](../Simulation/#ground-connections-and-models). Ein Netz mit dem alleinigen Namen GND stellt diesen Bezug nicht her.
