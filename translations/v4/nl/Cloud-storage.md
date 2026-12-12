---
layout: default
---
# Cloudopslag verbinden
{: #connect-cloud-storage}

De browsereditor kan tekeningen en projecten opslaan op **Google Drive**, **Microsoft OneDrive** of **Dropbox**. Je kunt ook afzonderlijke lokale bestanden openen en opslaan zonder een cloudaccount te verbinden. De edities Desktop en Workspace gebruiken hun eigen bestandssysteem voor opslag; deze cloudverbindingen zijn daarin niet beschikbaar.

## Een provider verbinden
{: #connect-a-provider}

Kies **Bestand → Openen** en selecteer een provider om een cloudbestand te openen. Als die provider niet is verbonden, vraagt TinyCAD je om je aan te melden en wordt de bestandskiezer geopend zodra je verbinding hebt gemaakt. Je kunt ook op elk gewenst moment verbinding maken via de werkbalk.

1. Open [TinyCAD in je browser](https://online.tinycad.net/fs).
2. Open **Cloudverbindingen** in de rechterbovenhoek. Wanneer je verbonden bent, toont dezelfde knop de provider en je accountnaam. Klik op de naam om de acties direct te bekijken; er is geen extra submenu.
3. Kies **Verbinding maken met Google Drive**, **Verbinding maken met Microsoft OneDrive** of **Verbinding maken met Dropbox**.

   ![Menu Cloudverbindingen met opties om verbinding te maken met Google Drive, Microsoft OneDrive of Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lees de toelichting over de toegang en het gekoppelde [privacybeleid van TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) en kies vervolgens **Aanmelden**.

   ![Het dialoogvenster Verbinding maken met Dropbox van TinyCAD licht de toegang tot de app-map toe en toont de knop Aanmelden](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Rond het aanmelden en het geven van toestemming bij de provider af in het andere venster. Sta aanmeldingspop-ups toe als je browser deze blokkeert. Ga terug naar TinyCAD wanneer de verbinding tot stand is gebracht.

Er is slechts één cloudprovider tegelijk verbonden met TinyCAD. Als je verbinding maakt met een andere provider, worden de andere cloudverbindingen van TinyCAD afgemeld. Je wordt hierdoor niet afgemeld bij de eigen website van de provider en je bestanden worden niet verwijderd.

## Welke bestanden heeft TinyCAD toegang toe?
{: #which-files-can-tinycad-access}

| Provider | Toegankelijke bestanden |
| --- | --- |
| **Microsoft OneDrive** | De speciale app-map van TinyCAD, doorgaans onder `Apps/<application name>`, en de submappen daarvan. TinyCAD heeft geen toegang tot bestanden buiten die map. |
| **Dropbox** | De speciale app-map van TinyCAD en de submappen daarvan. De integratie gebruikt het toegangstype **App-map** van Dropbox, niet **Volledige Dropbox**. Bestanden buiten de speciale map zijn niet toegankelijk. |
| **Google Drive** | Bestanden en mappen die door TinyCAD zijn gemaakt of geüpload, plus bestanden die je expliciet met TinyCAD opent. TinyCAD kan niet door je andere Drive-bestanden bladeren. Google Drive bewaart ook de toepassingsspecifieke instellingen van TinyCAD. |

Voor OneDrive en Dropbox verplaats of kopieer je een bestaande tekening naar de speciale app-map met het eigen bestandsbeheer van de provider. Voor Google Drive geeft het aanmaken van een projectmap niet automatisch toestemming voor elk bestaand bestand daarin. Je kunt lokale tekeningen naar een project kopiëren door ze naar het paneel **Bestanden** van TinyCAD te slepen. Wanneer je je aanmeldt bij Google Drive, vraagt TinyCAD toestemming om in het menu **Openen met** van Drive te verschijnen. Zodra je toestemming geeft, kun je ondersteunde bestanden rechtstreeks vanuit Drive openen.

In het aanmeldvenster wordt de toestemming toegelicht voordat je die verleent. Als Dropbox om toegang tot **Volledige Dropbox** vraagt in plaats van toegang tot de app-map, annuleer dan en neem contact op met de beheerder van TinyCAD; deze toegangstypen worden afzonderlijk door Dropbox ingesteld.

## Projecten en gewone bestanden
{: #projects-and-ordinary-files}

Kies **Bestand → Project openen…** en selecteer een provider in de projectkiezer. Als je je moet aanmelden, gebruik dan de knop **Verbinding maken met** van de provider in de kiezer. Nadat je verbinding hebt gemaakt, kun je een bestaand project openen of een nieuw project maken.

De projectkiezer toont de mappen op het hoogste niveau binnen de toegankelijke opslag van de verbonden provider. Google Drive-projecten staan rechtstreeks in **Mijn Drive**; OneDrive- en Dropbox-projecten staan in de app-map van TinyCAD. Projecten kunnen submappen bevatten. Zie [Projecten](../Projects/) voor informatie over het maken, openen en verwijderen van projectmappen.

![Dialoogvenster Project openen met Microsoft OneDrive geselecteerd en de voorbeeldmap Stereo amplifier klaar om te openen](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Bestand → Openen** blijft beschikbaar wanneer een project geopend is. Een tekening in het project wordt geopend met de bestanden van het project. Een bestand buiten het project wordt geopend in een afzonderlijk TinyCAD-venster of browsertabblad, terwijl het huidige project en het niet-opgeslagen werk behouden blijven. **Recent openen** werkt volgens dezelfde regel. Dit gedrag geldt ook voor de edities Desktop en Workspace, die hun eigen bestandssystemen gebruiken.

Een kleine spinner in de titelbalk geeft aan dat er een cloudbewerking wordt uitgevoerd. De editor wordt hierdoor niet bedekt of vergrendeld. Wacht tot het opslaan is voltooid voordat je het venster sluit.

## Verbinding verbreken
{: #disconnect}

Klik op de accountnaam en kies **Verbinding verbreken<provider>**. TinyCAD verwijdert de verbindingscookie. Je cloudbestanden blijven bij de provider staan. De toestemming van de provider kan behouden blijven totdat je deze afzonderlijk intrekt in de accountinstellingen van die provider.

## Privacy en verbindingscookies
{: #privacy-and-connection-cookies}

Je provider verzorgt het aanmelden rechtstreeks. TinyCAD ontvangt of bewaart nooit je providerwachtwoord. TinyCAD ontvangt wel autorisatietokens en basisaccountgegevens, zoals je weergavenaam en account-ID, om de door jou gevraagde bewerkingen uit te voeren.

Deze gegevens worden vanaf het moment van verbinden maximaal 30 dagen bewaard in een versleutelde browsercookie met de kenmerken Secure en HttpOnly. Een afzonderlijke cookie voor de aanmeldingsprocedure blijft maximaal 10 minuten geldig. De backend ontsleutelt de cookie tijdelijk voor verzoeken aan de provider; deze cloudreferenties of profielen worden niet opgeslagen in de accountdatabase van TinyCAD.

De inhoud en metagegevens van cloudbestanden lopen tijdelijk via de backend van TinyCAD om de door jou gevraagde bewerkingen uit te voeren. TinyCAD bewaart geen serverkopieën van cloudbestanden, beoordeelt de inhoud niet handmatig en gebruikt die niet voor niet-gerelateerde analyses, advertenties of modeltraining. Je provider bewaart de bestanden volgens het eigen beleid. Je browser kan recente paden, providerinstellingen en de status van de projectinterface bewaren totdat je de browseropslag wist.

Zie het [privacybeleid van TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) voor informatie over bewaartermijnen, logboekregistratie en de afzonderlijke gegevensstromen voor openbare uploads en optionele AI-hulpmiddelen.
