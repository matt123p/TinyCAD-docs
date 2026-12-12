---
layout: default
---
# Teken je eerste schakeling
{: #draw-your-first-circuit}

Verbind een batterij, een weerstand en een LED. Controleer vervolgens de bedrading en sla je tekening op als PDF.

<div class="example-circuit" id="example-circuit">
  <img src="/v4/Images/media/image1.png" alt="Battery, resistor and LED connected in a loop" />
  <div><strong>De voltooide schakeling</strong>
    <a href="/v4/examples/First%20Drawing.dsn" download><i class="bi bi-download" aria-hidden="true"></i> Voorbeeld downloaden (.dsn)</a>
  </div>
</div>

## Plaats de componenten
{: #place-the-components}
{: #symbol-libraries}

1. Kies **Nieuwe tekening** op de welkomstpagina.
2. Zoek in de symboolkiezer naar **batterij**. Sleep **Multi Cell Battery** naar het tekenblad.
3. Zoek naar **weerstand** en **LED**. Plaats van elk één exemplaar en druk vervolgens op <kbd>Esc</kbd>.

<details markdown="1">
<summary>Een component draaien, spiegelen of verplaatsen</summary>

Zie [componenten zoeken](../Symbols/) als een onderdeel ontbreekt.

Gebruik de knoppen voor draaien/spiegelen op de werkbalk om symbolen te oriënteren:

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />

Gebruik Ongedaan maken/Opnieuw als je een fout maakt:

<img src="/v4/Images/media/image6.png" alt="Undo and Redo toolbar buttons" />

Je tekening moet er ongeveer zo uitzien:

<img src="/v4/Images/media/image7.png" alt="Battery, resistor, and LED symbols placed on the drawing before wiring" style="width: 3.76042in; height: 2.52083in;" />

</details>

## Bedraad de schakeling
{: #wire-the-circuit}
{: #wiring-up-a-circuit}

1. Selecteer het gereedschap **Draad**.
2. Klik op een batterijaansluiting om een draad te beginnen.
3. Verplaats de aanwijzer naar de aansluiting van de weerstand en klik opnieuw om de draad te plaatsen.
4. Verbind de andere aansluiting van de weerstand met één pin van de LED. Verbind de overgebleven pin van de LED met de vrije batterijaansluiting. Volg de oriëntatie in het voorbeeld.
5. Druk op **Esc** om het bedraden te beëindigen.

Draden klikken vast op geldige verbindingspunten van symbolen. Een rode cirkel geeft een vastklikpunt aan.

Tip: druk op `W` op het toetsenbord om snel terug te keren naar de draadmodus.

Na het bedraden moet de schakeling er ongeveer zo uitzien:

<img src="/v4/Images/media/image8.png" alt="Example circuit after the battery, resistor, and LED have been wired together" style="width: 3.40625in; height: 2.38542in;" />

## Waarden en referenties instellen
{: #set-values-and-references}
{: #annotating-the-drawing}

Symbolen hebben componentwaarden en referenties nodig. In TinyCAD zijn dit doorgaans de velden **Name** en **Ref** van het symbool.

1. Klik op de batterij.
2. Ga naar het paneel **Symbol** onderaan.
3. Wijzig `BATTERY_2` in `9V`.
4. Wijzig de referentie in `B1`. De bibliotheek Analog begint met `B?`.

Herhaal dit voor de andere onderdelen:

- Weerstand: Name `1K`, Ref `R1`
- LED: Name `Red Led`, Ref `D1`

Als een naam/referentie verborgen is, gebruik je de selectievakjes om tekst op de tekening weer te geven of te verbergen.

## Videohandleiding
{: #video-walkthrough}

De video gebruikt de bibliotheek Analog en [Point-to-Point Wire](../Wires/#auto-routing) om elke verbinding automatisch te routeren. Je bibliotheek kan andere symboolnamen gebruiken.

{% include video-player.html src="/v4/videos/tasks/first-circuit.mp4" poster="/v4/videos/tasks/first-circuit.jpg" width=1280 height=880 caption="Plaats B1, R1 en D1 en verbind ze; controleer alle drie de netten, open de gedownloade tekening opnieuw en exporteer een PDF." %}

## Controleer de drie verbindingen
{: #check-the-three-connections}

Maak de selectie ongedaan. Schakel in het onderste paneel **Symbols** over naar [Netlist](../Netlist-Editor/). Controleer of er drie afzonderlijke verbindingen zijn. Beweeg de aanwijzer over elke rij en volg de markering.

| Verbinding | Verwachte componenten |
| --- | --- |
| Batterij naar weerstand | B1 en R1 |
| Weerstand naar LED | R1 en D1 |
| LED terug naar batterij | D1 en B1 |

Als een paar ontbreekt of alle drie de onderdelen dezelfde draad delen, [controleer dan de draadeindpunten](../Connection-problems/). In Desktop kun je ook [Design Rules Check uitvoeren](../Design-Rules-Check/).

## Laden en opslaan
{: #loading-and-saving}

<div class="manual-tabset" data-tabset="product-mode" data-modes="browser browser-cloud desktop" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Lokale bestanden in de browser
{: #browser-local-files}

Kies **Opslaan als** of **Opslaan** op de werkbalk. Voer desgevraagd **Eerste tekening** in en behoud de bestandsextensie die TinyCAD voorstelt. Als de browser een kopie downloadt, controleer je de bestandsnaam in Downloads. In de video wordt de kopie opnieuw geopend als **First Drawing.dzn**.

<img src="/v4/Images/media/image2.png" alt="The toolbar buttons for Save and Save As"  />

### Cloudopslag in de browser
{: #browser-cloud-storage}

Je eerste tekening is voltooid. Zo hernoem je deze:

1. Klik bovenaan op de naam van de tekening (bijvoorbeeld `tCad1.dsn`).
2. Hernoem deze naar `First Drawing.dsn`.
3. Druk op Enter.

<img src="/v4/Images/media/image13.png" alt="Editable drawing title field used to rename the current design" style="width: 4.15625in; height: 0.92708in;" />

Koppel Google Drive, Microsoft OneDrive of Dropbox via het accountmenu en gebruik vervolgens het pictogram **Opslaan**. OneDrive en Dropbox slaan bestanden op in de appmap van TinyCAD. Gebruik **Bestand → Openen** of **Recent geopend** om een tekening opnieuw te openen. Zie [Cloudopslag](../Cloud-storage/) voor informatie over machtigingen en projectmappen.

Nadat je je in TinyCAD hebt aangemeld bij Google Drive en toestemming hebt gegeven voor de menu-integratie, kun je rechtstreeks vanuit Drive **Openen met TinyCAD** gebruiken.

Zo laad je de tekening opnieuw vanuit Google Drive:

1. Open <https://drive.google.com/drive/>.
2. Zoek de tekening.
3. Klik met de rechtermuisknop en kies **Openen met → TinyCAD**.

<img src="/v4/Images/media/image14.png" alt="Google Drive context menu showing Open with TinyCAD for a drawing file" style="width: 5.09138in; height: 3.90625in;" />

Je kunt TinyCAD-ontwerpen ook hernoemen en verwijderen in Google Drive.

### Desktop-app
{: #desktop-app}

Je eerste tekening is voltooid. Zo sla je deze op vanuit de desktop-app:

1. Open **Bestand → Opslaan als**.
2. Kies een map op je computer.
3. Sla de tekening op als `First Drawing.dsn`.

Zo laad je de tekening later opnieuw:

1. Open **Bestand → Openen**.
2. Blader naar `First Drawing.dsn`.
3. Selecteer het bestand en open het.

TinyCAD Desktop en TinyCAD Web kunnen hetzelfde .dsn-bestand openen. Je kunt een kopie downloaden uit de cloudopslag en deze op je computer openen.

</div>

## Open de tekening opnieuw en maak een PDF
{: #reopen-the-drawing-and-make-a-pdf}

1. [Open de opgeslagen kopie opnieuw](../Save-and-share/) en controleer of B1, R1 en D1 nog steeds de waarden hebben die je hebt ingesteld.
2. Kies **Bestand → Exporteren → Exporteren naar PDF**. Gebruik in de browser de PDF-viewer om een kopie op te slaan.
3. Open de PDF. Controleer of alle drie de waarden leesbaar zijn en de schakeling op de pagina past. [Pas zo nodig het paginaformaat aan](../Page-Size/) en exporteer opnieuw.

Bewaar de tekening zodat je deze kunt bewerken. Teken vervolgens [een grotere schakeling](../User-guide/), [verken een project](../Organising-designs/) of [voer een simulatie uit met een voorbereide spanningsdeler](../First-simulation/).
