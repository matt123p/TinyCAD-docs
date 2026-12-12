---
layout: default
---
# TinyCAD Web starten
{: #start-tinycad-web}

TinyCAD voor het web werkt in uw browser zonder installatie. Het opent `.dsn`- en gecomprimeerde `.dzn`-tekeningen en `.tclib`-bibliotheken die compatibel zijn met TinyCAD Desktop.

## Voordat u begint
{: #before-you-start}

Gebruik een actuele browser. Chrome of Edge biedt directe toegang tot lokale bestanden waar de browser dit ondersteunt; andere browsers kunnen de workflow voor lokaal uploaden en downloaden gebruiken. Sta het aanmeldingsvenster van de provider toe wanneer u verbinding maakt met cloudopslag. Lees de [Algemene voorwaarden](https://www.tinycad.net/TCs) en het [Privacybeleid](https://www.tinycad.net/Privacy).

## TinyCAD openen
{: #open-tinycad}

Ga naar <https://online.tinycad.net/fs>. U kunt in dezelfde browsereditor met een lokale tekening werken of verbinding maken met Google Drive, Microsoft OneDrive of Dropbox. Het oudere adres `/ga` is niet nodig om Google Drive te kiezen.

De welkomstpagina biedt **New drawing** en **Open file…**. Projectbesturingselementen zijn beschikbaar nadat een cloudprovider verbinding heeft gemaakt. Gebruik voor ondersteuning [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Een lokale tekening opslaan
{: #save-a-local-drawing}

Kies **New drawing** of **Open file… → Local file**. Sla op via de bestandskiezer van de browser, indien beschikbaar; download anders de opgeslagen kopie. Voor afzonderlijke lokale bestanden is geen cloudverbinding nodig. De browsereditie voor lokale bestanden maakt geen project aan dat door het bestandssysteem wordt ondersteund.

## Opslaan in cloudopslag
{: #save-in-cloud-storage}

1. Open **Cloud connections** in de titelbalk en kies een provider.
2. Lees de uitleg over toegang in het verbindingsvenster en kies **Sign in**.
3. Rond de aanmelding en toestemming bij de provider af en keer daarna terug naar TinyCAD.
4. Gebruik **File → Open** om een lokaal bestand of een verbonden provider te selecteren. Sla cloudbestanden weer op bij die provider.
5. Klik op de naam van de verbonden account om de verbinding te verbreken of van provider te wisselen. Bij aanmelden bij Google Drive wordt ook gevraagd om toestemming om **Open with TinyCAD** aan Drive toe te voegen.

TinyCAD houdt telkens één cloudprovider verbonden. OneDrive en Dropbox zijn beperkt tot de speciale appmap van TinyCAD en de submappen daarvan. Google Drive toont bestanden die TinyCAD maakt of uploadt, plus bestanden die u expliciet met TinyCAD opent. Zie [Cloudopslag](../Cloud-storage/) voor meer informatie over machtigingen.

## Een project starten
{: #start-a-project}

Kies na het verbinden **File → Open project…**. Selecteer de provider in het projectvenster, open vervolgens een bestaande map of kies **New project → Create and open**. Projectbesturingselementen zijn uitgeschakeld wanneer de browser niet is verbonden. Zie [Projecten](../Projects/) voor mapbewerkingen, gedeelde bibliotheken en gekoppelde schema's.

Wanneer een project is geopend, houden **Open** en **Open Recent** de tekeningen binnen dat project. Bestanden buiten het project worden in een afzonderlijk TinyCAD-venster of -tabblad geopend, zodat het huidige project behouden blijft.

## Privacy
{: #privacy}

Bij het bewerken van lokale tekeningen wordt de tekening niet geüpload via de integratie met cloudopslag. Cloudbewerkingen leiden bestandsinhoud en metagegevens tijdelijk via de backend van TinyCAD; TinyCAD bewaart geen serverkopieën van cloudbestanden en beoordeelt de inhoud daarvan niet handmatig. Wachtwoorden van providers worden nooit naar TinyCAD verzonden. Autorisatietokens en basisprofielgegevens worden bewaard in een versleutelde browsercookie, niet in de accountdatabase van TinyCAD. Lees [Privacy van cloudopslag](../Cloud-storage/#privacy-and-connection-cookies) en het [volledige privacybeleid](https://www.tinycad.net/Privacy#cloud-storage).

Optionele online zoekopdrachten, analyses, openbare uploads en AI-functies hebben afzonderlijke gegevensstromen. Het kiezen van een lokaal bestand schakelt deze functies niet automatisch uit.

## Volgende stap
{: #next-step}

Ga verder met [Uw eerste tekening](../Your-first-drawing/) of keer terug naar [Aan de slag](../Getting-started/).
