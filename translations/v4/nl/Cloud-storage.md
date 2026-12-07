---
layout: default
---
# Cloudopslag
{: #cloud-storage}

De browsereditor kan tekeningen en projecten opslaan op **Google Drive**, **Microsoft OneDrive** of **Dropbox**. Je kunt ook afzonderlijke lokale bestanden openen en opslaan zonder een cloudaccount te koppelen. De edities Desktop en Workspace gebruiken hun eigen bestandssysteem en bieden deze cloudverbindingen niet.

## Een provider koppelen
{: #connect-a-provider}

Kies **Bestand → Openen** om een cloudbestand te openen en selecteer een provider. Als die provider niet is gekoppeld, vraagt TinyCAD je om je aan te melden en wordt de bestandskiezer geopend zodra je verbinding hebt gemaakt. Je kunt ook op elk moment een provider koppelen via de werkbalk.

1. Open [TinyCAD in je browser](https://online.tinycad.net/fs).
2. Open **Cloudverbindingen** in de rechterbovenhoek. Als er verbinding is, toont dezelfde knop de provider en je accountnaam. Klik op de naam om de beschikbare acties direct te zien; er is geen extra submenu.
3. Kies **Verbinden met Google Drive**, **Verbinden met Microsoft OneDrive** of **Verbinden met Dropbox**.

   ![Menu Cloudverbindingen met opties om verbinding te maken met Google Drive, Microsoft OneDrive of Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lees de uitleg over toegang en het gekoppelde [privacybeleid van TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) en kies vervolgens **Aanmelden**.

   ![Het dialoogvenster Verbinden met Dropbox van TinyCAD legt toegang tot de appmap uit en toont de knop Aanmelden](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Voltooi de aanmelding en toestemming bij de provider in het andere venster. Sta aanmeldingspop-ups toe als je browser deze blokkeert. Ga terug naar TinyCAD zodra de verbinding tot stand is gebracht.

Er is slechts één cloudprovider tegelijk verbonden met TinyCAD. Als je een andere provider koppelt, worden de andere TinyCAD-cloudverbindingen afgemeld. Je wordt hierdoor niet afgemeld bij de eigen website van de provider en je bestanden worden niet verwijderd.

## Tot welke bestanden heeft TinyCAD toegang?
{: #which-files-can-tinycad-access}

| Provider | Toegankelijke bestanden |
| --- | --- |
| **Microsoft OneDrive** | De speciale appmap van TinyCAD, gewoonlijk onder `Apps/<application name>`, en de submappen daarvan. TinyCAD heeft geen toegang tot bestanden buiten die map. |
| **Dropbox** | De speciale TinyCAD-appmap en de submappen daarvan. De integratie gebruikt het toegangstype **Appmap** van Dropbox, niet **Volledige Dropbox**. Bestanden buiten de speciale map zijn niet toegankelijk. |
| **Google Drive** | Bestanden en mappen die met TinyCAD zijn gemaakt of geüpload, plus bestanden die je expliciet met TinyCAD opent. TinyCAD kan niet door je andere Drive-bestanden bladeren. Google Drive bewaart ook de toepassingsspecifieke instellingen van TinyCAD. |

Verplaats of kopieer voor OneDrive en Dropbox een bestaande tekening naar de speciale appmap met de eigen bestandsbeheerder van de provider. Voor Google Drive worden bestaande bestanden in een projectmap niet automatisch allemaal geautoriseerd. Je kunt lokale tekeningen naar een project kopiëren door ze naar het paneel **Bestanden** van TinyCAD te slepen. Wanneer je je aanmeldt bij Google Drive, vraagt TinyCAD toestemming om in het menu **Openen met** van Drive te verschijnen. Nadat je die toestemming hebt gegeven, kun je ondersteunde bestanden rechtstreeks vanuit Drive openen.

In het aanmeldvenster wordt de toestemming toegelicht voordat je deze verleent. Als Dropbox om **Volledige Dropbox**-toegang vraagt in plaats van toegang tot de appmap, annuleer dan en neem contact op met de beheerder van TinyCAD; deze toegangstypen worden afzonderlijk geconfigureerd door Dropbox.

## Projecten en gewone bestanden
{: #projects-and-ordinary-files}

Kies **Bestand → Project openen…** en selecteer een provider in de projectkiezer. Als je je moet aanmelden, gebruik je de knop **Verbinden met** van de provider in de kiezer. Nadat je verbinding hebt gemaakt, kun je een bestaand project openen of een nieuw project maken.

De projectkiezer toont mappen op het hoogste niveau binnen de toegankelijke opslag van de verbonden provider. Google Drive-projecten staan rechtstreeks in **Mijn Drive**; OneDrive- en Dropbox-projecten staan in de appmap van TinyCAD. Projecten kunnen submappen bevatten. Zie [Projecten](../Projects/) voor informatie over het maken, openen en verwijderen van projectmappen.

![Het dialoogvenster Project openen met Microsoft OneDrive geselecteerd en de voorbeeldmap Stereo versterker klaar om te openen](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Bestand → Openen** blijft beschikbaar wanneer een project geopend is. Een tekening in het project wordt geopend met de bestanden van het project. Een bestand buiten het project wordt geopend in een apart TinyCAD-venster of browsertabblad; het huidige project en het niet-opgeslagen werk daarin blijven behouden. **Recent geopend** werkt volgens dezelfde regel. Dit gedrag geldt ook voor de edities Desktop en Workspace, die hun eigen bestandssystemen gebruiken.

Een kleine spinner in de titelbalk geeft aan dat er een cloudbewerking wordt uitgevoerd. De editor wordt hierdoor niet bedekt of vergrendeld. Wacht tot het opslaan is voltooid voordat je het venster sluit.

## Verbinding verbreken
{: #disconnect}

Klik op de accountnaam en kies **Verbinding verbreken<provider>**. TinyCAD verwijdert de verbindingscookie. Je cloudbestanden blijven bij de provider. De toestemming van de provider kan actief blijven totdat je deze afzonderlijk intrekt in de accountinstellingen van die provider.

## Privacy en verbindingscookies
{: #privacy-and-connection-cookies}

Je provider handelt de aanmelding rechtstreeks af. TinyCAD ontvangt of bewaart nooit het wachtwoord van je provider. TinyCAD ontvangt wel autorisatietokens en basisaccountgegevens, zoals je weergavenaam en account-ID, om de door jou gevraagde bewerkingen uit te voeren.

Deze gegevens worden vanaf het moment van verbinden maximaal 30 dagen bewaard in een versleutelde browsercookie met de kenmerken Secure en HttpOnly. Een aparte cookie voor de aanmeldingsprocedure blijft maximaal 10 minuten geldig. De backend ontsleutelt de cookie tijdelijk voor verzoeken aan de provider; deze slaat de cloudreferenties of profielen niet op in de accountdatabase van TinyCAD.

De inhoud en metagegevens van cloudbestanden gaan tijdelijk via de backend van TinyCAD om de door jou gevraagde bewerkingen uit te voeren. TinyCAD bewaart geen kopieën van cloudbestanden op de server, controleert de inhoud niet handmatig en gebruikt deze niet voor niet-gerelateerde analyses, advertenties of modeltraining. Je provider bewaart de bestanden volgens het eigen beleid. Je browser kan recente paden, providerinstellingen en de status van de projectinterface bewaren totdat je de opslag ervan wist.

Zie het [privacybeleid van TinyCAD](https://www.tinycad.net/Privacy#cloud-storage) voor informatie over bewaartermijnen, logboekregistratie en de afzonderlijke gegevensstromen voor openbare uploads en optionele AI-tools.
