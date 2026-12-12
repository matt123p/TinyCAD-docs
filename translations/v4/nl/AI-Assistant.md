---
layout: default
---
# Werken met de AI-assistent
{: #working-with-the-ai-assistant}

De AI-assistent van TinyCAD zet geschreven instructies, datasheets en circuitafbeeldingen om in bewerkbare symbolen en tekeningen. Hij werkt naast de gewone editor: u kunt hem vragen een circuit te maken, onderdelen toe te voegen aan de tekening die al geopend is, een symboolbibliotheek op te bouwen of een bestaande verbinding uit te leggen.

**Alleen desktop:** De AI-assistent (chatbot) is alleen beschikbaar in de TinyCAD Desktop App. Hij is niet beschikbaar in de browserversie.

Open **Chat** op de werkbalk in de Desktop App om de assistent te gebruiken. [Een provider verbinden](../AI-Setup/) en vervolgens [een teken- of bibliotheektaak proberen](../AI-Tasks/).

## Wat de assistent kan doen
{: #what-it-can-do}

| Taak | Hoe de assistent helpt |
| --- | --- |
| **Een componentsymbool maken** | Genereer bewerkbare tekeningen, fysieke pinnummers, pinnamen en elektrische typen op basis van een opgegeven component en behuizing. Voeg de datasheet van de fabrikant toe als de pinout van belang is. |
| **Een symboolbibliotheek maken of uitbreiden** | Voeg meerdere herbruikbare componenten toe aan de `.tclib`-bibliotheek die voor bewerking geopend is, inclusief namen, beschrijvingen en pinindelingen. Grotere verzamelingen kunnen in opeenvolgende batches worden opgebouwd. |
| **Een circuit tekenen** | Zoek geschikte symbolen, plaats onderdelen, stel waarden en referenties in, verbind pinnen met draden en labels en voeg toelichtende opmerkingen toe. |
| **Een bestaande tekening uitbreiden** | Voeg een connector, ontkoppelcondensator, sensor, driver of een ander functioneel blok toe, met behoud van de rest van de tekening. |
| **Een circuit uitleggen of inspecteren** | Lees de huidige tekening en netlist, beschrijf signaalpaden, identificeer de pinnen op een net en onderzoek de connectiviteit of fouten bij ontwerpregelcontroles. |
| **Een tekening reconstrueren op basis van een document** | Lees een bijgevoegde PDF of circuitafbeelding en maak een bewerkbaar uitgangspunt. Stel vragen over onduidelijke onderdelen of verbindingen. |
| **Een indeling opschonen** | Rangschik een heel blad of een opgegeven deel ervan opnieuw met behulp van de indelings- en verbindingscontroles van TinyCAD. |
| **Een resultaat exporteren** | Maak een downloadbare tekening of symboolbibliotheek wanneer u daar expliciet om vraagt. |

De resultaten zijn TinyCAD-objecten die u kunt selecteren, bewerken, bedraden en opslaan. In een tekening worden nieuw gemaakte symbolen geplaatst, klaar om te worden aangesloten. In een bibliotheek worden nieuwe componenten vermeldingen in die bibliotheek. U hoeft geen XML uit het gesprek te kopiëren of een afzonderlijke MCP-server te configureren.

De assistent zoekt eerst in de [meegeleverde bibliotheken](../Bundled-Libraries/) en doorzoekt zo nodig daarna de openbare verzameling op TinyCAD.net. Hij kan meegeleverde collecties doorzoeken die momenteel niet zijn geselecteerd in de bibliotheekkiezer. Voor het zoeken naar openbare symbolen is een internetverbinding nodig, ook wanneer u een lokaal AI-model gebruikt.

Voor herbruikbare onderdelen maakt of opent u eerst [een aangepaste bibliotheek om te bewerken](../Custom-symbol-libraries/) en opent u vervolgens Chat in dat bibliotheekvenster. Houd voor een circuit het bedoelde tekenvenster actief. Geef aan welk blad, welke componentreferenties of welk functioneel blok u bedoelt. Het ophalen en plaatsen van AI-symbolen ondersteunt momenteel **symbolen met één eenheid**; gebruik de gewone symbooleditor voor componenten met meerdere eenheden die de assistent niet kan importeren.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Maak in TinyCAD Desktop een symbool op basis van een datasheet. Wachttijden voor AI-verwerking worden weergegeven met 12× snelheid en op het scherm gemarkeerd; interacties en resultaten worden op normale snelheid weergegeven." %}

## Een verbinding instellen
{: #set-up-a-connection}

[Kies uw provider en maak verbinding](../AI-Setup/). Bekijk [privacy en opslaan](../AI-Setup/#settings-privacy-and-saving) voordat u bestanden uploadt.

## Kies uw volgende taak
{: #choose-your-next-task}

- [Datasheets en circuitafbeeldingen bijvoegen](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Een circuitblok genereren](../AI-Tasks/#generate-a-circuit-block) of [een subblok hergebruiken in een project](../AI-Tasks/#create-a-reusable-sub-block).
- [Een circuit tekenen](../AI-Tasks/#create-a-complete-circuit) of [een tekening uitbreiden](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Een component maken op basis van een datasheet](../AI-Tasks/#create-a-symbol-from-a-datasheet) of [een bibliotheek opbouwen](../AI-Tasks/#build-a-reusable-library).
- [Een SPICE-model vinden](../AI-Tasks/#find-or-attach-a-spice-model) of [aannames voor XSPICE controleren](../AI-Tasks/#check-xspice-assumptions).
- [Informatie over aankopen onderzoeken](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Wijzigingen beoordelen](../AI-Tasks/#review-an-edit) of [een verbinding analyseren](../AI-Setup/#troubleshooting).
