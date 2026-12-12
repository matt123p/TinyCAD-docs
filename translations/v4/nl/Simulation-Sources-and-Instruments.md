---
layout: default
---
# Bronnen, probes en instrumenten toevoegen
{: #add-sources-probes-and-instruments}

Het menu **Simulation** op de werkbalk bevat invoeggereedschappen voor **SPICE** en **Lab Equipment**. Kies een gereedschap en plaats het op een schema. Klik met de rechtermuisknop of druk op Escape om het plaatsen te annuleren. Gereedschappen die vanuit een Simulation-blad worden geselecteerd, schakelen over naar een schema om ze te plaatsen; de definities ervan worden in de tekening opgenomen.

## Onafhankelijke bronnen
{: #independent-sources}

Kies **Simulation → SPICE → Insert Source**. De editor wordt geopend voordat u de bron plaatst. Selecteer spanning of stroom en een signaaltype. Selecteer de behuizing van een geplaatste bron om de editor onderaan opnieuw te openen.

| Signaaltype | Geschikt voor | Te controleren instellingen |
| --- | --- | --- |
| DC | Instelpunten en een stabiele voeding | DC-waarde en polariteit |
| Sinus | Een periodieke analoge ingang | Offset, piekamplitude, frequentie, fase, vertraging en demping |
| Blok/puls | Schakelen en timing | Lage/hoge niveaus, vertraging, stijg-/daaltijd, pulsbreedte en periode |
| Driehoek | Een herhalende ramp | Niveaus, periode en ramptiming |
| Stuklijnig (PWL) | Een voorgeschreven reeks | Oplopende tijd-/waardeparen, één paar per regel |
| Exponentieel | Een gevormde overgang | Niveaus, vertragingen en tijdconstanten |
| FM | Frequentiemodulatie | Draaggolf- en modulatie-instellingen |

![De sinusbroneditor en golfvormvoorvertoning](../Images/simulation/source-settings.png)

De voorvertoning geeft de numerieke golfvorminstellingen weer. Gebruik deze om een onverwachte offset, piek of timing op te merken voordat u de simulatie start. Ongeldige instellingen verhinderen het starten. Het pictogram van een bron verandert met de golfvorm, en een stroombron behoudt zijn richtingspijl.

**AC-amplitude en fase zijn afzonderlijke instellingen** voor kleinsignaal-frequentieanalyse. Ze zijn onafhankelijk van de sinusamplitude voor transiënte analyse. Ook de DC-instelling van de bron en de transiënte golfvorm moeten zorgvuldig worden gekozen. Zie [analyses](../Simulation-Analyses/) en [de brontutorial](../SPICE-Tutorial-03/).

Nieuwe bronnen en probes gebruiken een compacte aansluitafstand van 8 mm. Bij oudere, grotere bedieningselementen is **Use compact symbol** beschikbaar in de editor onderaan. De conversie houdt de eerste aansluiting verankerd en verlengt bestaande verbindingen tot de aangepaste aansluitingen als één ongedaan te maken bewerking. Controleer die verbindingen nadat u de grootte hebt gewijzigd.

## Probes en aarde
{: #probes-and-ground}

| Gereedschap in **Simulation → SPICE** | Aansluiting | Betekenis |
| --- | --- | --- |
| **Insert Probe** | Eén punt op een net | Spanning ten opzichte van aarde 0 |
| **Insert Differential Probe** | + en − op twee netten | `V(+) − V(−)` |
| **Insert Current Probe** | In serie met een tak | Stroom van + naar − |
| **Insert Ground** | Op het referentienet van de schakeling | Verbindt het voedingssymbool Earth met waarde 0 |

Het plaatsen van een probe/aarde klikt vast op een draad en splitst deze op het aansluitpunt. Controleer de werkelijke positie en polariteit van de punt. Een stroomprobe is een **ideale spanningsbron van nul volt**: deze moet in serie staan. Wanneer u deze over een voeding plaatst, ontstaat kortsluiting. Verwijder of onderbreek de oorspronkelijke parallelle draad wanneer u een seriemeting invoegt.

De probevensters selecteren de acquisitie- en weergavemodus. Signalen van het werkpunt kunnen scalaire metingen weergeven; complexe AC-resultaten kunnen in reële, magnitude-, dB- en faseweergaven worden getoond. Als het vereiste resultaat ontbreekt of bij een gewijzigde schakeling hoort, geeft het venster aan waarom het niet beschikbaar is of opnieuw moet worden berekend.

### Gestuurde bronnen
{: #controlled-sources}

**Insert Controlled Source** biedt een spanningsgestuurde spanningsbron (**E**) of spanningsgestuurde stroombron (**G**). De uitgangspennen zijn +/−, genummerd 1/2; de besturingspennen zijn C+/C−, genummerd 3/4. Sluit beide zijden van de besturingang aan en controleer de overdrachtskarakteristiek in de editor. Een besturingspoort is geen voedingsaansluiting voor de uitgang.

## Virtuele laboratoriuminstrumenten
{: #virtual-laboratory-equipment}

Kies deze via **Simulation → Lab Equipment**. Dit zijn operationele modellen met acquisitiebediening. De gelijknamige afbeeldingen in **Standard → Test & Measurement** zijn bedoeld voor tekeningen van fysieke meetopstellingen en voeren geen simulatiemetingen uit.

Download voor een kant-en-klaar bedrade schakeling [Virtual laboratory.dzn](../examples/simulation/virtual-laboratory.dzn) en gebruik **File → Open**. Dit is een bijbehorend demonstratiebestand, geen benoemd item in de browser met meegeleverde voorbeelden.

### Oscilloscoop
{: #oscilloscope}

De oscilloscoop heeft twee differentiële kanalen: **1 A+**, **2 A−**, **3 B+**, **4 B−**. Sluit zowel de negatieve als de positieve ingang aan. De standaard ingangsbelasting is **1 MΩ**; deze kan een schakeling met hoge impedantie beïnvloeden.

Gebruik time/div en volts/div met het scherm van tien horizontale bij acht verticale divisies. De triggermodi zijn **Auto**, **Normal** en **Single**. **Acquire** vraagt tien tijddivisies aan transiënte gegevens op, met een maximale stap van ongeveer time/div gedeeld door 100. Als u de weergaveschaal na een simulatie wijzigt, wordt er geen nieuwe acquisitie uitgevoerd en worden ontbrekende flanken niet opgelost.

AC-koppeling verwijdert het tijdgewogen gemiddelde uit het weergegeven signaal; dit is geen fysiek analoog hoogdoorlaatmodel voor de ingang. GND-koppeling geeft nul weer terwijl de instrumentbelasting aangesloten blijft. De tijd-/niveauregelingen van de oscilloscoop helpen gegevens te onderzoeken; ze maken van een run met te weinig samples geen geldige timingmeting.

### Multimeter
{: #multimeter}

Gebruik **VΩ en COM** voor spanning of weerstand, en **A en COM** voor stroom. Een stroommeting moet in serie plaatsvinden. De standaard spanningsingang is **10 MΩ**; de stroommodus gebruikt een burden-weerstand van **1 Ω** en een nulvolt-meetbron. Als u de modus wijzigt, verandert dus de belasting van de schakeling en moet u de simulatie opnieuw uitvoeren.

DC geeft de betreffende stationaire/gemiddelde grootheid weer. AC gebruikt het tijdgewogen RMS na verwijdering van DC. Een waarde buiten het meetbereik wordt weergegeven als **OL**. Dit zijn gemodelleerde instrumenteigenschappen, zonder simulatie van zekering- of thermische uitval.

Weerstandsmeting is een afzonderlijke, tijdelijke meting zonder voeding. Onafhankelijke bronnen worden onderdrukt en instrumentaansluitingen worden voor de test losgekoppeld. Het ondersteunde netwerk bestaat uit R/C/L en probes: condensatoren zijn open bij DC en inductoren zijn kortsluitingen. Actieve componenten of niet-ondersteunde sjablonen maken de weerstandsmeting niet beschikbaar. Beschouw deze niet als een weerstandsmeting in de schakeling van een willekeurig gevoed elektronisch apparaat.

### Functiegenerator
{: #function-generator}

De generator levert sinus-, puls-/blok-, driehoek- en PWL-golfvormen met regelaars voor amplitude, offset, frequentie en timing. De voorvertoning toont de golfvorm **zonder belasting**. De standaard uitgangsweerstand van **50 Ω** betekent dat een aangesloten belasting de klemspanning kan verlagen.

Output Off benadert een open poort met **1 TΩ** lekweerstand. De kleinsignaal-AC-amplitude blijft afzonderlijk van de transiënte amplitude ingesteld. Controleer of de vereiste amplitude piek, piek-tot-piek of RMS is voordat u de geprogrammeerde golfvorm met een gemeten waarde vergelijkt.

### Laboratoriumvoeding
{: #bench-supply}

Stel de spanning, stroombegrenzing, uitgangsweerstand, inschakeling en optionele ramptijd in. Het model gebruikt een vloeiende gedragsmatige stroombegrenzing en een eindige weerstand; het venster toont de gemeten V/I en de werking in **CV/CC**. Als u de stroombegrenzing lager instelt dan de belasting vraagt, neemt de geleverde spanning af.

De voeding kan zowel stroom leveren als opnemen binnen dezelfde begrenzing. Dit is geen model van een schakelende voeding van een fabrikant en ook geen thermisch model. Een uitgeschakelde uitgang gebruikt een benadering met een lekweerstand van 1 TΩ. De ramp beïnvloedt de transiënte analyse; het DC-werkpunt gebruikt de uiteindelijk ingestelde spanning.

Numerieke eigenschappen van de generator en voeding kunnen worden gekoppeld aan [Circuit Explorer](../Simulation-Charts-and-Measurements/) voor tijdelijke afstemming of testcondities. In Desktop kunnen instrumentvensters in afzonderlijke vensters worden geopend; grafieken kunnen in beide producten als afzonderlijk venster worden geopend.

## Belasting maakt deel uit van het experiment
{: #loading-is-part-of-the-experiment}

Een ideale spanningsprobe en een oscilloscoopingang met belasting leveren niet dezelfde schakeling op. Houd bij het vergelijken van resultaten rekening met generatorimpedantie, meterbelasting, oscilloscoop-ingangsbelasting en gedeelde retourverbindingen. Gebruik een differentiële meting wanneer geen van beide uiteinden van het signaal aan aarde ligt. Als de simulatie mislukt nadat u een instrument hebt toegevoegd, controleer dan de bedrading en modus voordat u de solverinstellingen wijzigt.
