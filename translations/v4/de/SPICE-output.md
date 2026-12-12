---
layout: default
---
# SPICE exportieren und Modelle anpassen
{: #export-spice-and-customise-models}

TinyCAD unterstützt sowohl [integrierte ngspice-Simulation](../Simulation/) als auch den SPICE-Netlist-Export für einen externen Simulator. Beides hängt von den SPICE-Vorlagen und der Pinzuordnung der Komponente ab. Das Aussehen eines Symbols allein beschreibt nicht sein elektrisches Verhalten.

Wenn Sie ein bereits in TinyCAD enthaltenes Modell auswählen möchten, beginnen Sie mit [Mitgelieferte SPICE-Modelle](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Modell vor dem Export prüfen**

Bitten Sie den Assistenten, ein geeignetes SPICE-Modell zu finden und dessen Anschlussreihenfolge mit den Symbolpins zu vergleichen. Überprüfen Sie jede vorgeschlagene Zuordnung und weisen Sie vor dem Export auf Annahmen hin.

**KI kann Fehler machen. Verlassen Sie sich bei kritischen Schaltungsentwürfen nicht auf KI.**
{: .manual-ai-warning}

[KI-Assistent verbinden](../AI-Setup/)
[SPICE-Modell finden und prüfen](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modelle, Vorlagen und Pinreihenfolge
{: #models-templates-and-pin-order}

Ein Widerstand kann ein natives SPICE-Element verwenden. Ein Transistor benötigt möglicherweise ein `.model`; für ein komplexeres Bauteil kann ein `.subckt` verwendet werden. Die SPICE-Einstellungen eines platzierten Symbols ordnen seine physischen Pinnummern den vom Modell erwarteten Anschlüssen zu. Prüfen Sie die Registerkarte **SPICE** in den Symboleigenschaften; Instanzattribute können die Symbolvorgaben überschreiben.

Vorlagen verwenden:

- **`%(pin)`** für den verbundenen Netzknoten der angegebenen TinyCAD-Pinnummer.
- **`$(attribute)`** für ein Komponentenattribut.
- **`refnum`** als speziell behandeltes Referenzsuffix, damit das SPICE-Bauteilpräfix der Vorlage erhalten bleibt.

Eine Widerstandsvorlage kann zum Beispiel so aussehen:

```text
R$(refnum) %(1) %(2) $(Value)
```

Für die Referenz R3, die Netze 7 und 9 sowie den Wert `10k` ergibt sich:

```spice
R3 7 9 10k
```

Das zugrunde liegende Modellvorlagenattribut ist **`$$SPICE`**; der Prologtext ist **`$$SPICE_PROLOG`**. Eine Vorlage kann Pins umordnen: Gehen Sie nicht davon aus, dass Schaltplanpin 1 der erste SPICE-Anschluss ist. Ein BJT-Element erwartet **Kollektor, Basis, Emitter**. Wenn ein Symbol die Basis mit 1, den Emitter mit 2 und den Kollektor mit 3 nummeriert, muss die Vorlage in dieser Reihenfolge `%(3) %(1) %(2)` einsetzen. Ein Subcircuit verwendet die Reihenfolge, die in seiner `.subckt`-Zeile deklariert ist; diese kann von der eines Bauteilgehäuses abweichen.

Lesen Sie das tatsächliche Symbol und Modell gemeinsam. Versorgungspins, verborgene Pins, Transistorvarianten und Operationsverstärkermodelle sind häufige Ursachen für Abweichungen. Ein generisches verhaltensbasiertes Modell im Stil des 741 ist kein vollständiges, vom Hersteller qualifiziertes 741-Makromodell.

## Ein Modell in der integrierten Simulation verwenden
{: #use-a-model-in-integrated-simulation}

1. Beginnen Sie mit einem [mitgelieferten Modell](../Bundled-SPICE-Models/) oder fügen Sie Ihrem Symbol eine geeignete benutzerdefinierte Vorlage hinzu. Vergewissern Sie sich, dass die Pinzuordnung mit der Anschlussreihenfolge des Modells übereinstimmt.
2. TinyCAD löst verknüpfte mitgelieferte Modelle automatisch auf. Wenn ein benutzerdefiniertes Modell externen Text benötigt, verwenden Sie **Setup → SPICE-Modelle**, um ihn mit einem logischen Dateinamen wie `part.lib`, `part.cir` oder `part.mod` einzubinden.
3. Lösen Sie Abhängigkeiten von `.include` und `.lib` über diese Einbindungen auf. Speichern Sie die Zeichnung, damit die benötigten Definitionen darin erhalten bleiben.
4. Verbinden Sie Masse **0**, legen Sie die Analyse unter **Setup** fest, führen Sie sie aus und prüfen Sie die Diagnosen.

Die verwaltete Engine ruft kein Modell von einer Website ab und liest keine beliebigen absoluten Pfade auf Ihrem Computer. Stellen Sie Abhängigkeiten ausdrücklich bereit. Sie führt außerdem keine beliebigen Shell-Befehle, `.control`-Skripte, Startdateien, extern bereitgestellten nativen Module oder dateigestützten Bauteilabhängigkeiten aus. Ein Herstellermodell, das simulatorspezifische Syntax verwendet, muss möglicherweise angepasst werden; „SPICE-kompatibel“ garantiert keine identischen Dialekte.

Das integrierte Simulationsblatt von TinyCAD enthält die Analysebefehle und das abschließende `.end`. **Ein veraltetes RUN-Symbol ist nicht erforderlich.** Übertragen Sie beim Anpassen einer exportorientierten Zeichnung die alten Analyseeinstellungen in Setup und löschen Sie ein veraltetes RUN-Symbol. Entfernen Sie Analyseanweisungen und `.end` aus allen verbleibenden Komponentenattributen; diese Befehle werden im integrierten Komponenten-Vorlagenpfad abgelehnt.

Prüfen Sie die Lizenz eines Herstellermodells, bevor Sie es weitergeben. Kontrollieren Sie die dokumentierte Pinreihenfolge, Einheiten, Modellannahmen und den unterstützten Simulator. Bewahren Sie die Herstellerdokumentation zusammen mit Ihren Modellierungsnotizen auf.

## Eine SPICE-Netlist prüfen und exportieren
{: #inspect-and-export-a-spice-netlist}

Eine Netlist ist eine Textbeschreibung der Bauteile und der Netzknoten, die sie verbinden. Masse heißt `0`. Typische Inhalte sind Modell-/Setup-Definitionen, Komponentenleitungen, Analyseanweisungen und ein abschließendes `.end`. Nützliche Prüffragen sind:

- Verweist jede Komponente auf das vorgesehene Modell und den richtigen Wert?
- Haben verbundene Pins die erwarteten Netznamen?
- Sind die Versorgungs-/Rückleitungsnetze vorhanden, einschließlich 0?
- Ist die Anschlussreihenfolge des Halbleiters oder Subcircuits korrekt?
- Sind alle Modelldefinitionen und eingebundenen Texte für die ausgewählte Engine verfügbar?

Öffnen Sie für das integrierte Setup **Simulationsblatt → Diagnosen → Schaltungstext generieren**, prüfen Sie die erweiterte Netlist und wählen Sie anschließend **Schaltung exportieren**, um `simulation.cir` zu speichern. Diese enthält die verwaltete Analyse und kann auf separate Modelldateien mit `.include` verweisen. Ein externer Simulator benötigt Kopien dieser Dateien an den angegebenen Speicherorten.

Verwenden Sie für den veralteten, vorlagenbasierten Export den separaten Befehl **Generate Spice NetList** im Menü File des Browsers oder im Menü Tools von Desktop. Er ist vom PCB-orientierten Dialog [Netlist generieren](../Generate-Netlist/) getrennt. Mit diesem Befehl werden die referenzierten mitgelieferten Definitionen eingebettet. Stellen Sie alle externen Abhängigkeiten bereit, die von benutzerdefinierten Vorlagen verwendet werden, und prüfen Sie, ob Analyse- und Ausführungsanweisungen für die externe Engine geeignet sind. Eine begleitende Tutorialdatei `.cir` kann ebenfalls direkt geprüft werden. **Öffnen Sie eine `.dzn`-Zeichnung in TinyCAD; eine `.cir`-Netlist ist keine TinyCAD-Zeichnungsdatei.**

### Veraltete Exportvorlagen
{: #legacy-export-templates}

Das exportorientierte Vorlagensystem unterstützt einen Modellrumpf pro Instanz sowie Prolog und Epilog pro Symbol. Identische Prologe/Epiloge werden nur einmal ausgegeben. Die Prioritäten reichen von 0 bis 9: Prologe werden von niedrig nach hoch ausgeführt; Epiloge werden so angeordnet, dass Priorität 0 zuletzt kommt.

In älteren Zeichnungen wird möglicherweise ein pinloses **RUN**-Symbol verwendet, dessen Prolog/Epilog Analyse- und Abschlussanweisungen für eine exportierte Netlist bereitstellt. Dies ist eine Exportkonvention und keine Anweisung, RUN zu einem integrierten Simulationsblatt hinzuzufügen. Prüfen Sie diese Anweisungen, bevor Sie die exportierte Datei in einem separaten Simulator ausführen.

### Bedingte Vorlagen
{: #conditional-templates}

Für exportorientierte/benutzerdefinierte Vorlagen werden unter anderem die folgenden bedingten Formen unterstützt:

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Bedingungen können verschachtelt werden. Prüfen Sie die erweiterte Netlist, statt eine komplexe Vorlage nur anhand ihres Quelltexts zu beurteilen.

## Numerische Schreibweise und Portabilität
{: #numerical-notation-and-portability}

In SPICE-Text steht **`M` für Milli**, genau wie `m`; verwenden Sie **`Meg`** für Mega. `1k`, `100n` und `10u` sind häufig verwendete Werte. Verwenden Sie explizite Modellparameter und Referenzen, statt sich auf nicht spezifizierte Standardwerte eines Simulators zu verlassen.

Die Dokumentation der externen ngspice-Befehlszeile behandelt eine umfangreichere Umgebung als die integrierte Engine von TinyCAD. Vollständige Angaben zu Elementsyntax, Modellen, Analysen und Kompatibilitätshinweisen finden Sie in der offiziellen [ngspice-Dokumentation](https://ngspice.sourceforge.io/docs.html) und im [Benutzerhandbuch](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Fahren Sie mit [So implementiert TinyCAD SPICE](../SPICE-Tutorial-11/) fort, um eine ausführliche Erklärung zu Engines, Symbolen und Netlists zu erhalten.

Für die integrierte Simulation [bereiten Sie eine Zeichnung vor](../Prepare-simulation/). Um eine Simulation an einen anderen TinyCAD-Benutzer zu senden, [speichern Sie die .dzn-Datei](../Simulation/#save-and-share-results).
