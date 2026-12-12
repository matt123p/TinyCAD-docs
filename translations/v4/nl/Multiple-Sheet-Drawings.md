---
layout: default
---
# Meerdere bladen in één bestand gebruiken
{: #use-multiple-sheets-in-one-file}

Een TinyCAD-tekening kan meerdere schema-bladen in **één bestand** bevatten. Elk blad heeft een eigen tekengebied en een tabblad onder het canvas. Gebruik de tabbladen om steeds aan één blad te werken; samen beschrijven de schema-bladen één schakeling.

## Waarom meerdere bladen gebruiken?
{: #why-use-multiple-sheets}

Met meerdere bladen kunt u een ontwerp indelen in begrijpelijke secties, in plaats van alles op één overvolle pagina te proppen. Bijvoorbeeld:

| Blad | Wat het kan bevatten |
| --- | --- |
| **Voeding** | Ingangsconnector, beveiliging, spanningsregelaars en voedingsrails |
| **Besturing** | Processor, klok, reset- en programmeeraansluitingen |
| **Sensoren** | Meetingangen en hun interfacecircuits |
| **Uitgangen** | Drivers, relais, motoren, displays of externe connectoren |

Zo is elke sectie eenvoudiger te tekenen, controleren en op leesbare grootte af te drukken. U kunt verwante componenten bij elkaar houden, elke pagina een duidelijk doel geven en de pagina's in een bruikbare leesvolgorde plaatsen. Voor een klein ontwerp kan één blad nog steeds duidelijker zijn.

Een blad maakt deel uit van de huidige tekening. In de Project-modus kunt u meerdere bladen combineren met [hiërarchische ontwerpen](../Hierarchical-Designs/). Plaats gekoppelde onderliggende tekeningen op elk schema-blad in het bovenliggende ontwerp. Elk onderliggend ontwerp kan ook meerdere bladen hebben.

## Bladen maken en wisselen
{: #create-and-switch-sheets}

1. Open uw tekening en zoek de tabbladen onder het canvas.
2. Kies **+** naast de tabbladen. De tooltip luidt **Add new sheet**.
3. Voer een **Sheet Name** in, bijvoorbeeld `Control`, en kies **Add**.
4. Het nieuwe blad wordt actief. Plaats er componenten en draden op, of verplaats geselecteerde items vanaf een ander blad met Knippen en Plakken.
5. Selecteer het tabblad van een blad om ernaar terug te keren. Wisselen van blad verwijdert de inhoud ervan niet.

Gebruik onderscheidende, beschrijvende namen, zodat iemand die het schema leest de benodigde sectie kan vinden.

## Een blad hernoemen
{: #rename-a-sheet}

1. Selecteer het tabblad van het blad.
2. Open het kleine pijlmenu naast de naam.
3. Kies **Rename**, voer de nieuwe **Sheet Name** in en kies vervolgens **Rename** in het dialoogvenster.

Door de naam te wijzigen, verandert de paginanaam. Componentreferenties of netlabels worden niet hernoemd en elektrische verbindingen veranderen niet.

## De volgorde van bladen wijzigen
{: #change-the-sheet-order}

Sleep een bladtab naar een andere tab om het blad naar die positie te verplaatsen. U kunt ook een tab selecteren, het pijlmenu openen en **Move left** of **Move right** kiezen om het blad telkens één positie te verplaatsen.

De volgorde wijzigen verandert de paginavolgorde, niet de componenten of de verbindingen van de schakeling. Gebruik dit om de voedingssectie vooraan te plaatsen, verwante functies te groeperen of ondersteunende pagina's na de hoofdschakeling te zetten. Sleep de **tab** als u pagina's opnieuw wilt ordenen; als u een component sleept, verplaatst u die component.

## Video: bladen indelen en met labels verbinden
{: #video-organise-sheets-and-connect-them-with-labels}

De instructievideo begint met **Open Example → SPICE tutorial → divider**. De naam van het blad Circuit wordt gewijzigd in Power, vervolgens wordt Control gemaakt en worden de tabbladen opnieuw geordend; daarna wordt R2 naar Control verplaatst. Overeenkomende OUT-labels en aardverbindingen met de naam 0 verbinden de deler opnieuw over de twee schema-bladen. De Netlist-weergave bevestigt dat R1 en R2 hetzelfde OUT-net delen.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Maak bladen, wijzig hun namen en orden ze opnieuw. Gebruik vervolgens overeenkomende labels om een deler over Power en Control te verbinden." %}

Het voorbeeld bevat ook een blad Simulation met een klokpictogram. Dat blad bevat analyse-instellingen en resultaten; het is geen schemapagina. Alle schema-bladen dragen nog steeds bij aan dezelfde gesimuleerde schakeling.

## Verbindingen tussen bladen maken
{: #make-connections-between-sheets}

Een draad kan niet fysiek doorlopen naar een andere pagina. Gebruik in plaats daarvan **elektrisch actieve labels met dezelfde naam** op de punten die u wilt verbinden. TinyCAD behandelt die punten als één net op alle schema-bladen in de tekening.

Een uitgang van een spanningsregelaar met label `+3V3` op Power kan bijvoorbeeld een processoringang met label `+3V3` op Control voeden. Een signaal met label `RESET` kan een resetcircuit op het ene blad verbinden met een processor op een ander blad. De labels moeten aan de bedoelde draden of pinnen zijn bevestigd.

### Een gedeeld netlabel plaatsen
{: #place-a-shared-net-label}

1. Teken op het eerste blad de lokale draad naar de componentpin, zoals gebruikelijk.
2. Selecteer het gereedschap **Label** en plaats het elektrische aansluitpunt ervan op die draad of pin. Tekst die ernaast staat, volstaat niet.
3. Bewerk de labeltekst tot een duidelijke naam, zoals `RESET` of `I2C_SDA`. Selecteer de labeltekst om deze te bewerken; vervang de standaardtekst `Label`.
4. Ga naar het andere blad en plaats nog een Label op de draad of pin die met hetzelfde net verbonden moet worden.
5. Voer **precies dezelfde naam** in, inclusief spelling, spaties en hoofdlettergebruik.
6. Herhaal dit op eventuele andere bladen waar hetzelfde elektrische net nodig is.

Gebruik het [gereedschap Label](../Labels/), niet het [gereedschap Tekst](../Text/). Een notitie met de tekst RESET documenteert de tekening; een Label met de tekst RESET maakt een elektrische verbinding.

### Uitgewerkt voorbeeld: een deler op twee bladen
{: #worked-example-a-divider-on-two-sheets}

Splits de gewone 5 V-deler op in een voedingssectie en een belastingssectie:

| Blad | Componenten | Gedeelde verbindingen |
| --- | --- | --- |
| **Power** | V1 = 5 V en R1 = 1 kΩ | De uitgangsdraad van R1 heeft het label **OUT**; de retour van V1 is verbonden met aarde **0**. |
| **Control** | R2 = 1 kΩ | De bovenste pin van R2 heeft het label **OUT** en de onderste pin is verbonden met een aardingssymbool met de naam **0**. |

OUT verbindt R1 met R2 over de bladen heen. De overeenkomende aardingsnamen verbinden de retour van R2 met aarde 0 op Power. Er is geen draad tussen de pagina's getekend, maar de elektrische schakeling is nog steeds V1 → R1 → R2 → retour. Met de oorspronkelijke waarden blijft de uitgangsspanning bij het werkpunt 2,5 V.

In de video wordt R2 met **Knippen en Plakken** verplaatst, waarbij de referentie behouden blijft in plaats van een tweede R2 aan te maken. Houd bij het toevoegen van meer componenten de referenties uniek binnen de tekening, zodat netlijsten en rapporten het bedoelde onderdeel aanduiden.

## Labelnamen gelden voor de hele tekening
{: #label-names-apply-to-the-whole-drawing}

Gedeelde namen zijn handig, maar maken het ook gemakkelijk om per ongeluk niet-verwante secties met elkaar te verbinden. Een label met de naam `OUT` op drie verschillende bladen verbindt alle drie de locaties; de naam is niet lokaal aan elke pagina. Gebruik specifiekere namen, zoals `SENSOR_OUT` en `AUDIO_OUT`, wanneer de signalen gescheiden moeten blijven.

Bladnamen en tabvolgorde zorgen niet voor elektrische isolatie. De vorm van een label is ook slechts een visuele conventie: gewone, ingangs-, uitgangs- en bidirectionele labelstijlen met dezelfde naam behoren tot hetzelfde net. Kies vormen om lezers te helpen de beoogde signaalrichting te volgen, en namen om de verbindingen te bepalen.

[Voedingssymbolen](../Power-symbols/) bieden ook gedeelde aansluitingen met voedingsnamen. Houd namen consistent: `+3V3` en `3V3` zijn verschillende namen. Gebruik voor SPICE een echte verbinding met knooppunt **0**; een afzonderlijk net met de naam GND is niet automatisch de aardingsreferentie van de simulator.

## Verbindingen tussen bladen controleren
{: #check-the-cross-sheet-connections}

Gebruik het modusmenu van het onderste lijstpaneel om van **Symbols** naar **Netlist** te wisselen. Zoek het gedeelde label en controleer de verbonden componentreferenties en pinnummers. De kolom Sheet vermeldt het hoofditem dat door de rij wordt weergegeven; de kolom Symbols kan onderdelen van andere bladen op hetzelfde net bevatten. In het voorbeeld bevat OUT zowel R1 als R2.

Als de verbinding ontbreekt, controleer dan het bevestigingspunt van het label en de exacte tekst op beide pagina's. Als niet-verwante onderdelen hetzelfde net delen, zoek dan in de tekening naar een elders hergebruikte labelnaam. [Design Rules Check](../Design-Rules-Check/) kan elektrische problemen helpen opsporen, maar kan niet bepalen of u twee identiek benoemde netten gescheiden wilde houden.

Zie [Netlist Editor](../Netlist-Editor/) en [Labels](../Labels/) voor meer informatie. Voer in een simulatietekening de analyse opnieuw uit nadat u de schakeling hebt gewijzigd, zodat het resultaat alle actuele schema-bladen weerspiegelt.

## De volledige tekening opslaan
{: #save-the-complete-drawing}

Met **Save** worden alle bladen samen opgeslagen. Gewone tekeningen gebruiken `.dsn`; tekeningen met simulatie-inhoud gebruiken [`.dzn`](../Simulation/#dzn-simulation-drawings). U hoeft niet elk blad afzonderlijk op te slaan.
