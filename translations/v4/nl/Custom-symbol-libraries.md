---
layout: default
---
# Aangepaste symboolbibliotheken
{: #custom-symbol-libraries}

<aside class="manual-ai-callout" markdown="1">

[Voeg bibliotheeksymbolen toe met AI](../AI-Assistant/#build-a-reusable-library)

Open een aangepaste bibliotheek om deze te bewerken en vertel de TinyCAD-assistent welke onderdelen en behuizingen moeten worden toegevoegd. Upload de datasheets of vraag de assistent ze op te zoeken met een ChatGPT-verbinding met internettoegang. Controleer de gegenereerde symbolen en sla de bibliotheek vervolgens op.

</aside>

Op deze pagina worden taken op bibliotheekniveau behandeld: bibliotheken toevoegen aan TinyCAD, ze openen om ze te bewerken, nieuwe bibliotheekbestanden maken en eenvoudige acties voor symboolbeheer uitvoeren, zoals toevoegen, dupliceren, hernoemen en verwijderen.

Zie [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/) voor het doorzoeken van bibliotheken en het plaatsen van symbolen in een tekening. Zie [Een symbool bewerken](../Editing-a-Symbol/) voor het tekenen of wijzigen van het symbool zelf, inclusief pinnen en symbooleigenschappen.

Bibliotheekbestanden gebruiken de extensie `.tclib` en kunnen op uw computer worden opgeslagen of, met een cloudverbinding, in Google Drive, Microsoft OneDrive of Dropbox. Bibliotheken in OneDrive en Dropbox moeten zich in de speciale appmap van TinyCAD bevinden. Ze zijn onderling compatibel tussen de desktopversie van TinyCAD en de browserversie.

U kunt ook bibliotheken laden die zijn geschreven met de oudere v3-versie van TinyCAD.

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

#### Een bestaande bibliotheek openen vanuit een lokaal bestand
{: #open-an-existing-library-from-a-local-file}

1. Open een ander TinyCAD-webtabblad/-venster.
2. Gebruik **Open** om een bibliotheekbestand met de extensie `.tclib` te openen.
3. Houd dat tabblad open terwijl u met de bibliotheek werkt.

Zodra de bibliotheek is geopend, kunt u in dat venster door symbolen bladeren of symbolen naar uw tekening slepen, of de symbooldefinities in de bibliotheek bewerken.

#### Een OneDrive- of Dropbox-bibliotheek beschikbaar maken
{: #make-a-onedrive-or-dropbox-library-available}

Verbind de provider via het accountmenu. Kopieer het bestand `.tclib` naar de speciale appmap van TinyCAD of naar een projectsubmap en open het vervolgens met **Bestand → Openen**. Bibliotheken buiten de appmap zijn niet toegankelijk. Zie [Projecten](../Projects/) voor projectgebonden bibliotheeklijsten.

#### Een Google Drive-bibliotheek beschikbaar maken
{: #make-a-google-drive-library-available}

Als u al bibliotheken hebt gemaakt met de desktopversie van TinyCAD, verleent u TinyCAD web toegang tot elke bibliotheek:

1. Klik in Google Drive met de rechtermuisknop op het bestand `.tclib`.
2. Kies **Openen met -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Herhaal dit voor **elke** bibliotheek die u beschikbaar wilt maken.

Hierdoor wordt de bibliotheek geopend om deze te bewerken. Als u alleen toegang nodig hebt, kunt u dat tabblad/dat venster daarna sluiten.

**Opmerking:** Google Drive kan soms hoofdlettergevoelig werken. Als `TinyCAD` niet wordt weergegeven onder **Openen met**, controleert u of `.tclib` uit kleine letters bestaat.

Terug in uw tekensessie:

1. Open **Mijn bibliotheken**.
2. Klik op **Vernieuwen** naast **Mijn bibliotheken**.

<img src="/v4/Images/media2/image2.png" alt="My Libraries panel with the Refresh button used to reload available libraries" />

Na het vernieuwen worden bibliotheken weergegeven:

<img src="/v4/Images/media2/image4.png" alt="My Libraries panel listing available custom symbol libraries"  />

U kunt bibliotheken doorbladeren door ze uit te vouwen:

<img src="/v4/Images/media2/image3.png" alt="Library browser showing symbol search results and a preview button"  />

#### Een nieuwe bibliotheek maken
{: #creating-a-new-library}

Gebruik het menu-item **Nieuwe aangepaste bibliotheek**:

<img src="/v4/Images/media2/image5.png" alt="Menu with the New Custom Library command"/>

#### Een bibliotheek bewerken
{: #edit-a-library}

Bewerk een bestaande bibliotheek door deze in TinyCAD web te openen via de knop **Bewerken** bij de bibliotheek.

### Desktop-app
{: #desktop-app}

#### Bibliotheken toevoegen of verwijderen
{: #add-or-remove-libraries}

Voordat symbolen uit een bibliotheek kunnen worden gebruikt, moet de bibliotheek worden toegevoegd aan de lijst met bibliotheken onder **Mijn bibliotheken**.

![Zijpaneel van Mijn bibliotheken](/v4/Images/media/image9.png)

Klik op **Toevoegen** om een bibliotheek aan deze lijst toe te voegen. Er verschijnt een dialoogvenster voor bestandsselectie. Selecteer een bibliotheekbestand met de extensie `.tclib`.

Klik op het bewerkingspictogram van de bibliotheek om het bibliotheekvenster te openen en klik vervolgens op **Verwijderen** om een bibliotheek uit de lijst te verwijderen. Het bestand wordt hierdoor niet verwijderd; alleen de vermelding ervan wordt uit de lijst verwijderd.

#### Een bibliotheek bewerken
{: #edit-a-library-1}

Gebruik het dialoogvenster voor bibliotheekbewerking om de bibliotheek te selecteren en klik op **Bewerken**. Er wordt een nieuw venster geopend met miniaturen van de bibliotheek.

![Bibliotheekeditor met symboolminiaturen](/v4/Images/media/image10.png)

Gebruik het bibliotheekbewerkingsvenster om:

- Miniaturen van de symbolen in de bibliotheek te bekijken
- Nieuwe symbolen aan de bibliotheek toe te voegen
- Symbolen in de bibliotheek te verwijderen, te dupliceren en te hernoemen
- De afbeeldingen, pinnen, namen en attributen van een symbool te bewerken
- Symbolen van de ene bibliotheek naar de andere te verplaatsen

Selecteer een symbool door erop te klikken. Nadat het is geselecteerd, kunt u het in het hoofdvenster bewerken of de bedieningselementen gebruiken om het te dupliceren of te verwijderen.

Wanneer u klaar bent met het bewerken van de bibliotheek, slaat u deze op met de gebruikelijke opdrachten **Opslaan** of **Opslaan als**.

Zie [Een symbool bewerken](../Editing-a-Symbol/) voor de bewerkingsworkflow op symboolniveau.

#### Een nieuwe symboolbibliotheek maken
{: #creating-a-new-symbol-library}

Gebruik de knop **Nieuw** op het bibliotheekpaneel. Er wordt een nieuw venster geopend met een lege bibliotheek.

</div>

- Terug naar [Symbolen en bibliotheken](../Symbols-and-Libraries/)
- Terug naar [Inhoud v4](../CONTENTS/)
