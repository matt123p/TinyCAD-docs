---
layout: default
---
# Een symboolbibliotheek kiezen
{: #choose-a-symbol-library}

## Wat is een symboolbibliotheek?
{: #what-is-a-symbol-library}

Bij het ontwerpen van schakelingen is een **symboolbibliotheek** een verzameling schema-symbolen die in één bestand zijn opgeslagen. Elk symbool stelt een elektronisch component voor, zoals een weerstand, condensator, IC, connector, transistor of een ander onderdeel, als een gestandaardiseerde afbeelding met gedefinieerde elektrische aansluitpunten.

TinyCAD-symboolbibliotheken gebruiken de bestandsindeling `.tclib`. Eén bibliotheekbestand kan tientallen of honderden verwante symbolen bevatten, doorgaans ingedeeld op categorie of doel. U kunt bijvoorbeeld één bibliotheek hebben voor passieve componenten, een andere voor logische IC's en nog een voor connectoren.

## Waarvoor worden symboolbibliotheken gebruikt?
{: #what-are-symbol-libraries-used-for}

Symboolbibliotheken dienen verschillende belangrijke doelen bij het vastleggen van schema's:

- **Hergebruik in ontwerpen.** Zodra een symbool in een bibliotheek is gedefinieerd, kan het in elk schema worden geplaatst zonder het opnieuw te maken. Dit bespaart tijd en zorgt voor consistentie tussen projecten.
- **Gestandaardiseerde weergave.** Bibliotheken hanteren voor elk component een gemeenschappelijke visuele stijl en pinconfiguratie. Elke instantie van een 555-timer of opamp ziet er hetzelfde uit en heeft dezelfde pindefinities, waardoor verkeerde interpretaties worden voorkomen.
- **Elektrische correctheid.** Elk symbool bevat pininformatie — pinnamen, nummers en elektrische typen (ingang, uitgang, voeding, passief enz.). Deze gegevens sturen vervolgprocessen aan, zoals het genereren van netlijsten, ontwerpregelcontroles en export naar PCB-ontwerpprogramma's.
- **Ordening.** Door symbolen op functie, fabrikant of project in bibliotheken te groeperen, kunt u het juiste onderdeel gemakkelijk vinden. In TinyCAD kunt u alleen de bibliotheken laden die u voor een bepaald ontwerp nodig hebt.
- **Delen en samenwerken.** Bibliotheekbestanden kunnen worden gedeeld tussen teamleden of worden gedownload van de gemeenschap, zodat iedereen met dezelfde geverifieerde symbooldefinities werkt.

## Ingebouwde en aangepaste bibliotheken
{: #built-in-and-custom-libraries}

TinyCAD wordt geleverd met [meegeleverde bibliotheken](../Bundled-Libraries/) voor apparatuuropstellingen en gemodelleerde elektronische schakelingen. Selecteer **Standard** in de keuzelijst links en kies vervolgens een verzameling bij **Choose a standard library**. U hoeft geen afzonderlijke bibliotheek te importeren. Voor onderdelen die niet zijn opgenomen, kunt u:

- Uw eigen [aangepaste symboolbibliotheken maken](../Custom-symbol-libraries/)
- [Symbolen uit KiCad-bibliotheken importeren](../Importing-Symbols-from-KiCAD/)
- Extra bibliotheken downloaden van de TinyCAD.net-website

## Een bron kiezen
{: #choose-a-source}

| Als u beschikt over… | Kijk dan hier |
| --- | --- |
| Een gangbaar onderdeel of een gangbare componentfamilie | Kies **Standard** en [selecteer een meegeleverde verzameling](../Bundled-Libraries/). |
| Een specifiek onderdeelnummer | Kies **Online** en zoek op TinyCAD.net. Controleer het voorbeeld en de behuizing voordat u het plaatst. |
| Uw eigen .tclib-bestand | [Voeg de bibliotheek toe](../Custom-symbol-libraries/) en selecteer vervolgens **My Libraries**. |
| Een KiCad-bibliotheek | [Importeer de symbolen ervan](../Importing-Symbols-from-KiCAD/). |

[Zoek, bekijk een voorbeeld en plaats een component](../Symbols/) nadat u een bron hebt gekozen. Door een component te plaatsen, blijft de bibliotheekdefinitie ongewijzigd.

## Het formaat van het bibliotheekvenster aanpassen
{: #resizing-the-library-panel}

Sleep de rechterrand van het bibliotheekvenster om het breder of smaller te maken. Een breder
venster is handig voor lange symboolnamen en beschrijvingen. TinyCAD onthoudt de breedte
op dit apparaat wanneer lokale opslag beschikbaar is.

## Symbolen sorteren
{: #sorting-symbols}

Gebruik in **My Libraries** de sorteerknop naast de bibliotheekbedieningselementen om te wisselen
tussen **bibliotheekvolgorde**, **A tot Z** en **Z tot A**. De knopinfo vermeldt de huidige modus.
Het sorteren is van toepassing op symbolen binnen bibliotheken en op zoekresultaten, inclusief
online resultaten; de volgorde van uw bibliotheekbestanden of -mappen wordt niet gewijzigd. TinyCAD
onthoudt de sorteerwijze op dit apparaat wanneer lokale opslag beschikbaar is.

De browser- en Desktop-kiezer bieden de tabbladen **Standard**, **Online** en **My Libraries**. De bron en de keuze van de standaardbibliotheek worden op dit apparaat onthouden.

Als u grotere verzamelingen in Desktop wilt beheren, [groepeer bibliotheken in mappen](../Library-Folders/). Als u een definitie wilt aanpassen voor hergebruik, [bewerkt u het symbool](../Editing-a-Symbol/).
