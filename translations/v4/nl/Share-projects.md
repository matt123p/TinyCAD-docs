---
layout: default
---
# Projecten verplaatsen en delen
{: #move-and-share-projects}

Een bovenliggende tekening kan afhankelijk zijn van onderliggende tekeningen in andere mappen. Behoud de relatieve paden, zodat hetzelfde project op een andere computer kan worden geopend.

## Een bestaande tekening aan een project toevoegen
{: #bring-an-existing-drawing-into-a-project}

1. [Open een projectmap](../Projects/#open-switch-or-close-a-project). Maak onder **Bestanden (Files)** eventuele benodigde submappen.
2. Sleep lokale bestanden vanuit uw bestandsbeheerder naar de doelmap onder **Bestanden (Files)**. Als u de inhoud van een map wilt kopiëren, maakt u de map aan in TinyCAD en sleept u de bestanden ernaartoe. Bewaar de originelen totdat u de kopie hebt gecontroleerd.
3. Open de kopie vanuit **Bestanden (Files)**. Een bestand dat buiten het project is geopend, kan in een afzonderlijk venster of tabblad verschijnen.
4. Kopieer gedeelde **.tclib**-bestanden naar het project. Klik met de rechtermuisknop op elk bestand onder **Bestanden (Files)** en kies **Aan aangepaste bibliotheken toevoegen (Add to Custom Libraries)**. [Projectbibliotheken](../Projects/#project-libraries) legt uit hoe TinyCAD deze paden registreert.

## De overdracht voorbereiden
{: #prepare-the-handover}

- Gebruik **Alles opslaan (Save All)**. Neem de bovenliggende tekening, alle gekoppelde onderliggende tekeningen, het **.tcproject**-bestand van het project indien aanwezig, en alle bibliotheken en ondersteunende bestanden die de ontvanger nodig heeft op. Controleer bij het kopiëren op verborgen bestanden.
- Geef in een kort README-bestand aan welke tekening de bovenliggende tekening is. Vermeld eventuele externe afhankelijkheden en geef aan welke resultaten of exports actueel zijn.
- Controleer de map op privénotities en niet-gerelateerd materiaal. Voor een momentopname kopieert u de projectbestanden met hun submappen naar een aparte map en archiveert u deze. Laat de Git-geschiedenis weg, tenzij u die wilt delen. Zie voor doorlopend werk [broncodebeheer](../Project-Source-Control/).
- Houd bij cloudopslag rekening met de [toegangsbeperkingen van de provider](../Cloud-storage/#which-files-can-tinycad-access). Als u bestanden afzonderlijk downloadt, herstelt u de mapstructuur voordat u het project opnieuw opent.

## De kopie testen
{: #test-the-copy}

Open de gekopieerde map als project en open vervolgens de bovenliggende tekening. Vouw **Hiërarchie (Hierarchy)** uit en open elke onderliggende tekening. Als bij een symbool **?** wordt weergegeven, [herstelt u de koppeling](../Hierarchical-Designs/#update-symbols-and-repair-links). Controleer of de aangepaste bibliotheken verschijnen en vergelijk de [stuklijst van de bovenliggende tekening](../Bill-Of-Materials/#project-mode) met het origineel voordat u de kopie verspreidt.

![Gekopieerd stereoproject met Audio.tclib, de bovenliggende stereotekening, Mono amplifier.dsn en Power supply.dsn onder Bestanden](/v4/Images/tasks/stereo-files.png)

In deze kopie staan de bovenliggende tekening en beide onderliggende bestanden naast de gedeelde bibliotheek. **Hiërarchie (Hierarchy)** toont twee toepassingen van hetzelfde bestand met de mono-versterker, U1 en U2. U3 is gekoppeld aan de voeding.

![De opnieuw geopende stereoversterker heeft twee mono-versterkerinstanties en één onderliggende voedingstekening](/v4/Images/tasks/stereo-tree.png)
