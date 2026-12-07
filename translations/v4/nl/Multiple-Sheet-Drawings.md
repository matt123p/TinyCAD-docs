---
layout: default
---
# Tekeningen met meerdere bladen
{: #multiple-sheet-drawings}

Een TinyCAD-tekening kan meerdere schemabladen bevatten in **één bestand**. Elk blad heeft een eigen tekengebied en een tabblad onder het canvas. Gebruik de tabbladen om telkens op één blad te werken; samen beschrijven de schemabladen één circuit.

## Waarom meerdere bladen gebruiken?
{: #why-use-multiple-sheets}

Met meerdere bladen kunt u een ontwerp indelen in overzichtelijke secties, in plaats van alles op één overvolle pagina te proppen. Bijvoorbeeld:

| Blad | Wat erop kan staan |
| --- | --- |
| **Voeding** | Ingangsconnector, beveiliging, spanningsregelaars en voedingsrails |
| **Besturing** | Processor, klok, reset en programmeeraansluitingen |
| **Sensoren** | Meetingangen en de bijbehorende interfacecircuits |
| **Uitgangen** | Drivers, relais, motoren, displays of externe connectors |

Zo kunt u elke sectie eenvoudiger tekenen, beoordelen en op leesbare grootte afdrukken. U kunt verwante componenten bij elkaar houden, elke pagina een duidelijk doel geven en de pagina's in een handige leesvolgorde zetten. Voor een klein ontwerp is één blad mogelijk nog steeds overzichtelijker.

Een blad maakt deel uit van de huidige tekening. In de Projectmodus kunt u meerdere bladen combineren met [hiërarchische ontwerpen](../Hierarchical-Designs/). Plaats gekoppelde kindtekeningen op een willekeurig schemablad in het bovenliggende ontwerp. Elk kind kan ook meerdere bladen bevatten.

## Bladen maken en ertussen schakelen
{: #create-and-switch-sheets}

1. Open uw tekening en zoek de bladtabbladen onder het canvas.
2. Kies **+** naast de tabbladen. De knopinfo is **Nieuw blad toevoegen** (Add new sheet).
3. Voer een **Bladnaam** in, zoals `Control`, en kies **Toevoegen** (Add).
4. Het nieuwe blad wordt actief. Plaats er componenten en draden op, of verplaats geselecteerde items vanaf een ander blad met Knippen en plakken.
5. Selecteer het tabblad van een blad om ernaar terug te keren. Bij het wisselen van blad gaat de inhoud niet verloren.

Gebruik onderscheidende, beschrijvende namen zodat iemand die het schema leest de benodigde sectie kan vinden.

## Een blad hernoemen
{: #rename-a-sheet}

1. Selecteer het tabblad van het blad.
2. Open het kleine pijltjesmenu naast de naam.
3. Kies **Hernoemen** (Rename), voer de nieuwe **Bladnaam** in en kies vervolgens **Hernoemen** (Rename) in het dialoogvenster.

Door een blad te hernoemen verandert de paginanaam. Componentaanduidingen en netlabels worden niet hernoemd en elektrische verbindingen veranderen niet.

## De bladvolgorde wijzigen
{: #change-the-sheet-order}

Sleep een bladtabblad naar een ander tabblad om het blad op die positie te plaatsen. U kunt ook een tabblad selecteren, het pijltjesmenu openen en **Naar links verplaatsen** (Move left) of **Naar rechts verplaatsen** (Move right) kiezen om het blad telkens één positie te verplaatsen.

De volgorde wijzigen verandert de paginavolgorde, niet de componenten of de verbindingen in het circuit. Gebruik dit om de voedingssectie vooraan te zetten, verwante functies te groeperen of ondersteunende pagina's achter het hoofdcircuit te plaatsen. Sleep het **tabblad** als u de paginavolgorde wilt wijzigen; door een component te verslepen verplaatst u die component.

## Video: bladen indelen en verbinden met labels
{: #video-organise-sheets-and-connect-them-with-labels}

De uitleg begint met **Voorbeeld openen → SPICE-zelfstudie → divider**. Het hernoemt het blad Circuit naar Power, maakt Control aan, wijzigt de volgorde van de tabbladen en verplaatst vervolgens R2 naar Control. Overeenkomende OUT-labels en aardverbindingen met de naam 0 verbinden de deler opnieuw over de twee schemabladen. De weergave Netlist bevestigt dat R1 en R2 hetzelfde OUT-net delen.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Maak bladen aan, hernoem ze en wijzig de volgorde; verbind vervolgens een deler tussen Power en Control met overeenkomende labels." %}

Het voorbeeld bevat ook een blad Simulation met een kloksymbool. Op dat blad worden analyse-instellingen en resultaten opgeslagen; het is geen schemapagina. Alle schemabladen dragen nog steeds bij aan hetzelfde gesimuleerde circuit.

## Verbindingen tussen bladen maken
{: #make-connections-between-sheets}

Een draad kan niet fysiek doorlopen naar een andere pagina. Gebruik in plaats daarvan **elektrisch actieve labels met dezelfde naam** op de punten die u wilt verbinden. TinyCAD behandelt die punten op alle schemabladen in de tekening als één net.

Een spanningsregelaaruitgang met het label `+3V3` op Power kan bijvoorbeeld een processoringang met het label `+3V3` op Control voeden. Een signaal met het label `RESET` kan een resetcircuit op het ene blad verbinden met een processor op een ander blad. De labels moeten aan de bedoelde draden of pinnen zijn gekoppeld.

### Een gedeeld netlabel plaatsen
{: #place-a-shared-net-label}

1. Teken op het eerste blad de lokale draad naar de componentpin zoals gebruikelijk.
2. Selecteer het gereedschap **Label** en plaats het elektrische aansluitpunt ervan op die draad of pin. Tekst die er alleen naast staat, is niet voldoende.
3. Bewerk de labeltekst en geef deze een duidelijke naam, zoals `RESET` of `I2C_SDA`. Selecteer de labeltekst om deze te bewerken; vervang de standaardtekst `Label`.
4. Schakel over naar het andere blad en plaats nog een Label op de draad of pin die bij hetzelfde net moet horen.
5. Voer **precies dezelfde naam** in, inclusief spelling, spaties en hoofdletters.
6. Herhaal dit op eventuele andere bladen waar hetzelfde elektrische net nodig is.

Gebruik het [gereedschap Label](../Labels/), niet het [gereedschap Tekst](../Text/). Een notitie met de tekst RESET documenteert de tekening; een Label met de tekst RESET maakt een elektrische verbinding.

### Uitgewerkt voorbeeld: een deler over twee bladen
{: #worked-example-a-divider-on-two-sheets}

Splits de gewone 5 V-deler op in een voedingssectie en een belastingssectie:

| Blad | Componenten | Gedeelde verbindingen |
| --- | --- | --- |
| **Power** | V1 = 5 V en R1 = 1 kΩ | De uitgangsdraad van R1 heeft het label **OUT**; de retour van V1 is verbonden met aarde **0**. |
| **Control** | R2 = 1 kΩ | De bovenste pin van R2 heeft het label **OUT** en de onderste pin is verbonden met een aardingssymbool met de naam **0**. |

OUT verbindt R1 met R2 over de bladen heen. De overeenkomende aardnamen verbinden de retour van R2 met aarde 0 op Power. Er is geen draad tussen de pagina's getekend, maar het elektrische circuit is nog steeds V1 → R1 → R2 → retour. Met de oorspronkelijke waarden blijft de uitgangsspanning in het werkpunt 2,5 V.

In de video wordt R2 verplaatst met **Knippen en plakken**, waarbij de referentie behouden blijft in plaats van een tweede R2 te maken. Houd referenties uniek binnen de tekening wanneer u meer componenten toevoegt, zodat netlijsten en rapporten het bedoelde onderdeel kunnen aanwijzen.

## Labelnamen gelden voor de hele tekening
{: #label-names-apply-to-the-whole-drawing}

Gedeelde namen zijn handig, maar daarmee kunnen ook gemakkelijk onbedoeld niet-verwante secties worden verbonden. Een label met de naam `OUT` op drie verschillende bladen verbindt alle drie de locaties; de naam geldt niet alleen op de betreffende pagina. Gebruik specifiekere namen, zoals `SENSOR_OUT` en `AUDIO_OUT`, wanneer de signalen gescheiden moeten blijven.

Bladnamen en de volgorde van de tabbladen zorgen niet voor elektrische isolatie. Ook de vorm van een label is slechts een visuele conventie: gewone labels en invoer-, uitvoer- en bidirectionele labels met dezelfde naam horen bij hetzelfde net. Kies vormen om lezers te helpen de bedoelde signaalrichting te volgen, en namen om de verbindingen te bepalen.

[Voedingssymbolen](../Power-symbols/) bieden ook gedeelde, benoemde voedingsverbindingen. Houd namen consistent: `+3V3` en `3V3` zijn verschillende namen. Gebruik voor SPICE een echte verbinding met knooppunt **0**; een afzonderlijk net met de naam GND is niet automatisch de aardreferentie van de simulator.

## Verbindingen tussen bladen controleren
{: #check-the-cross-sheet-connections}

Gebruik het modusmenu van het onderste lijstpaneel om van **Symbolen** over te schakelen naar **Netlist**. Zoek het gedeelde label en controleer de verbonden componentreferenties en pinnummers. De kolom Sheet vermeldt het hoofditem dat door de rij wordt weergegeven; de kolom Symbols kan onderdelen van andere bladen op hetzelfde net bevatten. In het voorbeeld bevat OUT zowel R1 als R2.

Als de verbinding ontbreekt, controleer dan het aansluitpunt van het label en de exacte tekst op beide pagina's. Als niet-verwante onderdelen hetzelfde net delen, zoek dan elders in de tekening naar een hergebruikte labelnaam. [Ontwerpregelcontrole](../Design-Rules-Check/) kan helpen elektrische problemen op te sporen, maar kan niet bepalen of u twee netten met identieke namen gescheiden wilde houden.

Zie [Netlist-editor](../Netlist-Editor/) en [Labels](../Labels/) voor meer informatie. Voer in een simulatietekening de analyse opnieuw uit nadat u het circuit hebt gewijzigd, zodat het resultaat alle actuele schemabladen weerspiegelt.

## De volledige tekening opslaan
{: #save-the-complete-drawing}

Met **Opslaan** (Save) slaat u alle bladen samen op. Gewone tekeningen gebruiken `.dsn`; tekeningen met simulatie-inhoud gebruiken [`.dzn`](../Simulation/#dzn-simulation-drawings). U hoeft niet elk blad afzonderlijk op te slaan.

- Terug naar [Tekening](../User-guide/)
