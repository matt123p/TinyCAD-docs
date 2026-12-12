---
layout: default
---
# De meegeleverde bibliotheken verkennen
{: #explore-the-supplied-libraries}

Meegeleverde bibliotheken zijn verzamelingen direct te plaatsen symbolen die TinyCAD zowel in de browser als in de Desktop-app aanbiedt. Ze omvatten zowel apparatuurindelingen als elektronische schakelingen. U kunt ze gebruiken zonder u aan te melden, een bibliotheekbestand te downloaden of een bibliotheekmap in te stellen.

## Een component zoeken en plaatsen
{: #find-and-place-a-component}

1. Open het bibliotheekpaneel aan de linkerkant. Gebruik de uitklapknop als het is ingeklapt.
2. Selecteer **Standard**. Met **Online** zoekt u in de online verzameling; **My Libraries** bevat uw eigen bibliotheekbestanden.
3. Gebruik **Choose a standard library** om een verzameling te selecteren. TinyCAD laadt telkens één standaardbibliotheek en onthoudt uw keuze op dit apparaat.
4. Blader door de lijst of typ een naam of beschrijving in **Search libraries...**. Elk resultaat heeft een voorbeeld van het artwork. Selecteer een resultaat om het grotere voorbeeld en de beschrijving te bekijken.
5. Sleep het voorbeeld van de component naar de tekening. Plaats het op het raster; druk op **Escape** of klik met de rechtermuisknop wanneer u klaar bent met het plaatsen van kopieën.

Als u de geselecteerde bibliotheek wijzigt, worden reeds geplaatste componenten niet verwijderd. De definities ervan zijn ingesloten in de tekening, zodat iemand die deze opent niet dezelfde bibliotheken hoeft te laden. Standaardbibliotheken zijn alleen-lezen; gebruik [aangepaste bibliotheken](../Custom-symbol-libraries/) wanneer u uw eigen symbooldefinities wilt beheren.

{% include video-player.html src="/v4/videos/simulation/libraries.mp4" poster="/v4/videos/simulation/libraries.jpg" caption="Kies een meegeleverde bibliotheek, zoek naar een switch met acht poorten en sleep deze naar een tekening." %}

## Bibliotheken voor apparatuur en indelingen
{: #equipment-and-layout-libraries}

Deze bibliotheken tonen de fysieke opstelling van apparatuur, printplaten, klemmen en aansluitingen. Ze helpen u uit te leggen **wat waarop wordt aangesloten**. Ze bevatten geen uitvoerbare firmware, mechanische simulatie of SPICE-modellen.

| Bibliotheek | Inhoud | Typisch gebruik |
| --- | --- | --- |
| **Network layout** — 47 symbolen | Consumentenrouters, switches en accesspoints; bijpassende 19-inch rackswitches, routers, firewalls, patchpanelen en blindpanelen | Kantoorbekabeling, thuisnetwerken en rackplannen |
| **Embedded processors and smart home** — 44 symbolen | Tien controllerboards, 26 sensor-/actuatormodules en acht displays | Een sensorstation, huisautomatisering of een embedded project prototypen |
| **Audio & Music** — 99 symbolen | Microfoons, mixers, interfaces, instrumenten, MIDI, computers, connectoren, hoofdtelefoons, luidsprekers, versterkers en podiumapparatuur | Optredens, studio's, podcasts, thuisopnamen, kerken en scholen |
| **Test & Measurement** — 78 symbolen | Voedingen, belastingen, oscilloscopen, meters, RF-instrumenten, probes, data-acquisitie, verwarmers, relais, besturingen, pompen en laboratoriumapparatuur | Laboratoriumverbindingen en experimentele opstellingen |
| **Motors & Motion** — 66 symbolen | DC- en borstelloze motoren, stappenmotoren, servomotoren, driverboards, encoders, eindschakelaars, solenoïdes, elektrische/pneumatische actuatoren en mechanische onderdelen | Robotica, automatisering en bedrading voor bewegingsbesturing |
| **Solar power and batteries** — 52 symbolen | Panelen, arrays, omvormers, batterijen, EV-laders, back-upapparatuur, beveiliging, bewaking en belastingen in huis | Een conceptueel energiesysteem voor thuis en de voedings-/besturingsverbindingen ervan |

### Network layout
{: #network-layout}

Ethernet-aansluitpunten bevinden zich in het midden van de aansluitingen. Eén punt staat voor een **volledige kabel**, niet voor acht afzonderlijke Ethernet-aders. Desktop-switches zijn beschikbaar met 4, 5, 8, 16 en 24 koperpoorten, waaronder PoE- en gemengde koper-/glasvezelopties. Rackindelingen omvatten configuraties met 8/16/24/48 poorten en SFP+-uplinks met twee of vier cages, plus aanvullende algemene planningsindelingen voor 10 en 32 koperpoorten. Zie deze als beschikbare symboolkeuzes, niet als de bewering dat elke indeling even gebruikelijk is. Lees de symboolnaam en de labels op het voorpaneel om het benodigde aantal poorten en de gewenste uplinkindeling te kiezen.

De 19-inch 1U-panelen hebben dezelfde afmetingen. Behoud de standaardschaal en stapel ze verticaal met een tussenruimte van **120 tekeneenheden** om een rack te vormen. Het [voorbeeld van een kantoornetwerk](../Bundled-Examples/#equipment-and-layout-examples) toont vier bijpassende panelen en langere verbindingen naar een accesspoint en een desktopswitch. Teken elke patchkabel naar het aansluitpunt van de betreffende aansluiting; het artwork van het paneel verbindt verschillende aansluitingen niet automatisch intern.

### Embedded processors and smart home
{: #embedded-processors-and-smart-home}

De controllerboards omvatten ESP32 DevKitC V4, ESP32-S3 DevKitC-1, NodeMCU ESP8266, LOLIN D1 mini, Raspberry Pi 3/4/5 en Arduino Uno/Nano/Mega-varianten. De sensormodules omvatten temperatuur-, vochtigheids-, licht-, druk-, aanraak- en passief-infraroodsensoren, naast uitgangen zoals zoemers. De PCB, de headerpads en de pinaanduidingen blijven zichtbaar; een klein functiepictogram duidt de sensor aan in plaats van een nietszeggende chiprechthoek.

De displayopties omvatten een I2C LCD1602 en 128×64 OLED, Waveshare 1.8-inch SPI LCD en 2.8-inch capacitief aanraak-LCD, Nextion 2.8-inch UART-aanraakdisplay en Waveshare 2.13/2.9/4.2-inch e-paper-assemblages. Elk symbool toont twee aanzichten van **één apparaat**: het scherm aan de linkerkant en de contacten aan de achterzijde/header aan de rechterkant. Alleen de contacten aan de achterzijde zijn elektrische aansluitpunten. Dubbele headers kunnen dezelfde hardwaresignalen beschikbaar stellen; het zijn geen extra onafhankelijke kanalen. Volg de labels en de vermelde revisie.

Controleer de vermelde boardrevisie voordat u bedrading aanlegt. Bij Raspberry Pi-headers zijn **fysieke pinnummers en BCM GPIO-namen verschillende nummeringssystemen**. De posities van de boardpinnen helpen bij een bedradingsschema, maar het artwork is geen PCB-footprint of productietekening. De voedingsrails, logische niveaus, stroomlimieten en pull-ups moeten nog steeds worden gecontroleerd aan de hand van de documentatie van de daadwerkelijke module.

### Audio-, laboratorium- en bewegingsverbindingen
{: #audio-laboratory-and-motion-connections}

Voor audioschema's stellen de meeste aansluitingen volledige kabels voor. Label microfoon-, lijn-, luidspreker-, hoofdtelefoon- en MIDI-routes zodat het doel ervan duidelijk is. Een getekende connector garandeert niet dat twee apparaten compatibele niveaus, gebalanceerde bedrading of dezelfde vereisten voor fantoomvoeding hebben.

Laboratorium- en bewegingssymbolen maken onderscheid tussen afzonderlijke elektrische aders, volledige kabels en vloeistofslangen. BNC-/USB-verbindingen stellen bijvoorbeeld kabels voor, terwijl de voedings-, logica- en motoraansluitingen van een motordriver afzonderlijke aders zijn. Onderdelen die uitsluitend mechanisch zijn, kunnen zonder elektrische aansluitingen zijn. Gebruik de pinaanduidingen en de symboolbeschrijving in plaats van aan te nemen dat elk zichtbaar kenmerk een aansluiting is.

**De symbolen voor Test & Measurement-apparatuur zijn afbeeldingen voor een opstellingsschema.** Gebruik voor instrumenten die gesimuleerde signalen verwerven **Simulation → Lab Equipment**; zie [bronnen en virtuele instrumenten](../Simulation-Sources-and-Instruments/).

Zonnesymbolen stellen volledige kabels of logische verbindingen voor. Ze beschrijven de systeemarchitectuur; ze specificeren geen afzonderlijke installatieaansluitingen, kabelclassificaties of volledige beveiligingsoplossing.

## Bibliotheken met simulatiemodellen
{: #libraries-with-simulation-models}

Gebruik deze verzamelingen wanneer u een [schakelsimulatie wilt uitvoeren](../Simulation/).

| Bibliotheek | Inhoud | Modelleringsdoel |
| --- | --- | --- |
| **SPICE essentials** — 29 symbolen | Passieve componenten, bronnen, diodes, leds, transistors, transformator, resonatoren, 741, LM358 en LM324 | Analoge componenten met een [meegeleverd model en vooraf ingestelde pinaansluiting](../Bundled-SPICE-Models/) |
| **Digital logic** — 28 symbolen | Poorten, tellers en geheugenelementen | Configureerbaar logisch gedrag geïmplementeerd met draagbare analoge SPICE-modellen |
| **Functional blocks** — 17 symbolen | ADC/DAC, communicatie-interfaces, toestandsmachines en programmeerbare I/O-blokken | Gedrag op systeemniveau verkennen zonder een volledige chip te implementeren |
| **Sensors and interfaces** — 10 symbolen | Gemodelleerde sensoren, een testpunt, analoge schakelaar en AM-modulator | Een geconfigureerde stimulus relateren aan een elektrische uitgang |

Deze modellen zijn benaderingen om gedrag te verkennen. Ze garanderen niet de prestaties van een apparaat van een genoemde fabrikant. De functionele microcontroller-, PLC- of FPGA-blokken voeren geen firmware of HDL uit. De bibliotheek **Digital logic** gebruikt analoge gedragsmodellen en kan in de browser worden uitgevoerd; de afzonderlijke [XSPICE-cursus](../XSPICE-Tutorial/) gebruikt de gebeurtenisgestuurde engine van Desktop.

Lees de eigenschappen, eenheden en pinaansluiting van elk model. Logische modellen kunnen verborgen voedingspinnen hebben met de namen **VCC** en **VSS**. Voorzie de bijbehorende voedingsnetten en verbind **VSS** met SPICE-aarde **0**. Een label met het woord GND maakt op zichzelf geen knooppunt 0 aan.

## Maak de bedrading ondubbelzinnig
{: #make-wiring-unambiguous}

Houd het raster ingeschakeld en beëindig draden op de daadwerkelijke aansluitpunten. Een draad die een niet-gerelateerde aansluiting of het eindpunt van een andere draad raakt, kan een elektrische verbinding tot stand brengen. Leid de draad om zulke punten heen; een ogenschijnlijk nette lijn is niet voldoende om de bedoelde netlist vast te leggen.

Ongebruikte apparaataansluitingen kunnen open blijven. Sommige meldingen van de circuitchecker over draden die binnenkomen op de fysieke paneelomtrekken zijn bij deze tekeningen te verwachten, maar ongewenste kortsluitingen en knooppunten moeten worden gecorrigeerd. Zie [Draden](../Wires/) voor elektrische connectiviteit en [Meegeleverde voorbeelden](../Bundled-Examples/) voor uitgewerkte indelingen met deze verzamelingen.
