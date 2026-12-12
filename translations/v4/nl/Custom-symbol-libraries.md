---
layout: default
---
# Aangepaste bibliotheken toevoegen en maken
{: #add-and-create-custom-libraries}

Deze pagina behandelt taken op bibliotheekniveau: bibliotheken toevoegen aan TinyCAD, ze openen om te bewerken, nieuwe bibliotheekbestanden maken en eenvoudige symboolbeheertaken uitvoeren, zoals toevoegen, dupliceren, hernoemen en verwijderen.

Zie [Symboolbibliotheken gebruiken](../Using-Symbol-Libraries/) voor het doorzoeken van bibliotheken en het plaatsen van symbolen in een tekening. Zie [Een symbool bewerken](../Editing-a-Symbol/) voor het tekenen of wijzigen van het symbool zelf, inclusief pinnen en symbooleigenschappen.

Bibliotheekbestanden gebruiken de extensie `.tclib` en kunnen op uw computer worden opgeslagen of, met een cloudverbinding, in Google Drive, Microsoft OneDrive of Dropbox. Bibliotheken in OneDrive en Dropbox moeten zich in de speciale appmap van TinyCAD bevinden. Ze zijn onderling compatibel tussen de desktopversie van TinyCAD en de browserversie.

U kunt ook bibliotheken laden die zijn geschreven met de verouderde v3-versie van TinyCAD.

<aside class="manual-ai-callout" markdown="1">

**AI-assistent · TinyCAD Desktop**

**Genereer symbolen voor uw bibliotheek**

Open een aangepaste bibliotheek en voeg de componentdatasheets toe. Vraag de assistent om bewerkbare symbolen in kleine batches toe te voegen, zodat u elke behuizing en elk pinnummer kunt controleren.

[De AI-assistent verbinden](../AI-Setup/)
[Symbolen aan een bibliotheek toevoegen](../AI-Tasks/#build-a-reusable-library)

</aside>

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser
{: #browser}

#### Een bestaande bibliotheek uit een lokaal bestand openen
{: #open-an-existing-library-from-a-local-file}

1. Open een ander TinyCAD-webtabblad/-venster.
2. Gebruik **Openen** om een bibliotheekbestand met de extensie `.tclib` te openen.
3. Houd dat tabblad open terwijl u met de bibliotheek werkt.

Zodra de bibliotheek is geopend, kunt u vanuit dat venster door symbolen bladeren of ze naar uw tekening slepen, of de symbooldefinities in de bibliotheek bewerken.

#### Een OneDrive- of Dropbox-bibliotheek beschikbaar maken
{: #make-a-onedrive-or-dropbox-library-available}

Verbind de provider via het accountmenu. Kopieer het bestand `.tclib` naar de speciale appmap van TinyCAD of naar een projectsubmap en open het vervolgens met **Bestand → Openen**. Bibliotheken buiten de appmap zijn niet toegankelijk. Zie [Projecten](../Projects/) voor projectspecifieke bibliotheeklijsten.

#### Een Google Drive-bibliotheek beschikbaar maken
{: #make-a-google-drive-library-available}

Als u al bibliotheken hebt die zijn gemaakt met de desktopversie van TinyCAD, verleent u TinyCAD web toegang tot elk ervan:

1. Klik in Google Drive met de rechtermuisknop op het bestand `.tclib`.
2. Kies **Openen met -> TinyCAD**.

<img src="/v4/Images/media2/image1.png" alt="Google Drive context menu showing Open with TinyCAD for a library file" style="width: 6.26806in; height: 4.54514in;" />

Herhaal dit voor **elke** bibliotheek die u beschikbaar wilt maken.

Met deze actie wordt de bibliotheek geopend om te bewerken. Als u alleen toegang nodig hebt, kunt u dat tabblad/venster daarna sluiten.

**Opmerking:** Google Drive kan soms hoofdlettergevoelig zijn. Als `TinyCAD` niet wordt weergegeven onder **Openen met**, controleer dan of `.tclib` uit kleine letters bestaat.

Ga terug naar uw tekensessie:

1. Open **Mijn bibliotheken**.
2. Klik naast **Mijn bibliotheken** op **Vernieuwen**.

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

Voordat u symbolen uit een bibliotheek kunt gebruiken, moet de bibliotheek worden toegevoegd aan de lijst met bibliotheken onder **Mijn bibliotheken**.

![Zijpaneel van Mijn bibliotheken](/v4/Images/media/image9.png)

Klik op **Toevoegen** om een bibliotheek aan deze lijst toe te voegen. Er verschijnt een dialoogvenster voor bestandsselectie. Selecteer een bibliotheekbestand met de extensie `.tclib`.

Klik op het bewerkingspictogram van de bibliotheek om het bibliotheekdialoogvenster te openen en klik vervolgens op **Verwijderen** om een bibliotheek uit de lijst te verwijderen. Hiermee wordt het bestand niet verwijderd; het wordt alleen uit de lijst verwijderd.

#### Een bibliotheek bewerken
{: #edit-a-library-1}

Gebruik het dialoogvenster voor bibliotheekbewerking om de bibliotheek te selecteren en klik op **Bewerken**. Er wordt een nieuw venster geopend met miniaturen van de bibliotheek.

![Bibliotheekeditor met symboolminiaturen](/v4/Images/media/image10.png)

Gebruik het bibliotheekbewerkingsvenster om:

- Miniaturen van de symbolen in de bibliotheek te bekijken
- Nieuwe symbolen aan de bibliotheek toe te voegen
- Symbolen in de bibliotheek te verwijderen, dupliceren en hernoemen
- De grafische weergave, pinnen, namen en attributen van een symbool te bewerken
- Symbolen van de ene bibliotheek naar een andere te verplaatsen

Selecteer een symbool door erop te klikken. Zodra het is geselecteerd, kunt u het in het hoofdvenster bewerken of de knoppen gebruiken om het te dupliceren of te verwijderen.

Wanneer u klaar bent met het bewerken van de bibliotheek, slaat u deze op met de gebruikelijke opdrachten **Opslaan** of **Opslaan als**.

Zie [Een symbool bewerken](../Editing-a-Symbol/) voor de bewerkingsworkflow op symboolniveau.

#### Een nieuwe symboolbibliotheek maken
{: #creating-a-new-symbol-library}

Gebruik de knop **Nieuw** in het bibliotheekpaneel. Er wordt een nieuw venster geopend met een lege bibliotheek.

</div>

[De bibliotheek aan een project toevoegen](../Projects/#project-libraries) om deze met de tekening te delen. Op Desktop kunt u [de bibliotheeklijst in mappen indelen](../Library-Folders/).
