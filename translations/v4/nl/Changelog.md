---
layout: default
---
# Wijzigingsgeschiedenis van TinyCAD
{: #tinycad-changelog}


## Nog niet uitgebracht
{: #unreleased}

- Maak verbinding met [Google Drive, Microsoft OneDrive of Dropbox](../Cloud-storage/) vanuit het accountmenu. OneDrive en Dropbox gebruiken een speciale TinyCAD-appmap; Google Drive gebruikt toegang per bestand. TinyCAD vraagt u zich aan te melden wanneer u een cloudbestand opent van een niet-verbonden provider. U kunt zich ook rechtstreeks aanmelden vanuit de projectkiezer. Er kan maar één provider tegelijk verbonden zijn. Een subtiele activiteitenindicator toont wachtende cloudbewerkingen.
- **Bestand → Openen** en **Recent openen** blijven beschikbaar binnen een project. Bestanden buiten het project worden in een afzonderlijk venster of tabblad geopend in de edities Browser, Desktop en Workspace.
- De interfacevertalingen omvatten alle negen ondersteunde talen, inclusief de broncodebeheer-, simulatie- en AI-verbindingsopties voor projecten.

- [Projectmodus](../Projects/) is beschikbaar in Desktop, Workspace en met Google Drive, Microsoft OneDrive of Dropbox. Sleep lokale bestanden naar de projectverkenner om ze naar het project of een submap te kopiëren. Gebruik in browser-cloudopslag **Project openen** om een project te openen, te maken of naar de prullenbak te verplaatsen.
- De [welkomstpagina](../Getting-started/#welcome-page) en menu's Bestand tonen recente projecten apart van zelfstandige tekeningen. De welkomstpagina bevat ook handleidingen en hulp vanuit de gemeenschap.
- [Hiërarchische ontwerpen](../Hierarchical-Designs/) kunnen verwijzen naar tekeningen binnen een project. Blader door het paneel **Hiërarchie** en gebruik [Ontwerpregels controleren](../Design-Rules-Check/) om fouten in gekoppelde bestanden te vinden. Bekijk een werkende hiërarchie in het [voorbeeld van de stereoversterker](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Desktop-[broncodebeheer](../Project-Source-Control/) omvat een vertakkingsgrafiek en opties voor het maken, wisselen en samenvoegen van vertakkingen.
- Wijzig het [lettertype en de grootte van symboolattributen](../Symbols/#change-the-font-and-size-of-symbol-attributes) voor geselecteerde symbolen, of stel standaardwaarden in voor de hele tekening. Gebruik [Draadeigenschappen](../Netlist-Editor/) om het type van het verbonden net te wijzigen.
- Gebruik **Opslaan als** om te kiezen waar u [stuklijsten](../Bill-Of-Materials/), [netlijsten](../Generate-Netlist/) en [VHDL-bestanden](../VHDL-output/) opslaat in Desktop, Workspace en verbonden cloudopslag. Desktop-projecten onthouden de exportbestemmingen voor elk schema. De browserwerkbalk groepeert SVG en PDF onder **Exporteren**, en netlijst-, SPICE- en VHDL-uitvoer onder **Genereren**.

## v4.1.2 — 24 november 2026
{: #v412--24-november-2026}
{: #v412}

Deze uitgave herstelt rechtstreeks afdrukken in Windows, verbetert de namen van standaardsymbolen uit de bibliotheek en breidt de meegeleverde SPICE-modelcatalogus uit.

### Afdrukken en pagina-instelling
{: #printing-and-page-setup}

- Met [Desktop-afdrukvoorbeeld](../Printing/) kunt u bladen selecteren en uw printer, papierformaat, afdrukstand, aantal exemplaren, kleurmodus en dubbelzijdige instellingen opslaan. **Afdrukken** stuurt de geselecteerde bladen rechtstreeks naar de gekozen printer of de standaardprinter van het systeem.
- **Geavanceerd afdrukken…** opent een PDF van de geselecteerde bladen. In Linux opent TinyCAD ook het systeemafdrukvenster en laat de PDF geopend als u annuleert. Rechtstreeks afdrukken werkt ook wanneer u TinyCAD start vanuit hulpmiddelen zoals de VS Code Snap op GNOME Wayland.
- [Paginaformaat](../Page-Size/) accepteert afmetingen in millimeters of inches.

### Symbolen en voorbeelden
{: #symbols-and-examples}

- Bij nieuw geplaatste standaardsymbolen uit de bibliotheek wordt het bewerkbare veld **Naam** standaard weergegeven. Dubbele naamlabels zijn uit de symbolentekeningen verwijderd.
- Meegeleverde tekeningen van apparatuur en netwerken tonen Markdown-opmaak in hun notities.

### Simulatie
{: #simulation}

- Zoek offline naar [meegeleverde SPICE-modellen](../Bundled-SPICE-Models/) in de symbooleditor of bij een geplaatst component. Alle 29 symbolen uit SPICE essentials hebben gekoppelde modellen en vooraf ingestelde pin-toewijzingen, waaronder OpenJellyBean-modellen voor de LM358 en LM324.
- Wanneer om SPICE-ondersteuning wordt gevraagd, kan de desktop-[AI-assistent](../AI-Assistant/) de catalogus doorzoeken, modeltekst en pin-toewijzingen bekijken en een model toevoegen of instellen.
- [KiCad-symboolimport](../Importing-Symbols-from-KiCAD/) behoudt ondersteunde ingebedde of bijbehorende SPICE-modellen als bewerkbare aangepaste definities, inclusief pin-toewijzingen en parameteroverschrijvingen.
- Standaardcomponenten in de SPICE- en XSPICE-handleidingen gebruiken gekoppelde modellen en behouden hun oorspronkelijke simulatieresultaten.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 november 2026
{: #v411--20-november-2026}
{: #v411}

- Linux Snap-startproblemen opgelost door de Electron-runtimebibliotheken mee te leveren en XWayland te gebruiken op Wayland-desktops.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 november 2026
{: #v410--18-november-2026}
{: #v410}

### Toegevoegd
{: #added}

- [AI-ondersteunde bewerking van symbolen, bibliotheken en schakelingen](../AI-Assistant/), inclusief bijgevoegde gegevensbladen/afbeeldingen, meegeleverd en online zoeken naar symbolen, rechtstreekse bewerkingen van het actieve document, ongedaan te maken wijzigingen, provider-/modelinstellingen en lokale Ollama-verbindingen.

- [Geïntegreerde simulatie](../Simulation/) met lokale ngspice in de browser en Desktop, met analyses van werkpunt, transiënt, AC, DC-sweep, ruis, overdrachtsfunctie en pool-nulpunt. [Gebeurtenisgestuurde XSPICE](../XSPICE/) wordt ondersteund in Desktop.
- [Bronnen, probes en virtuele instrumenten](../Simulation-Sources-and-Instruments/), waaronder oscilloscopen, multimeters, functiegeneratoren en laboratoriumvoedingen.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) voor afstemming, sweeps, benoemde metingen, vereisten, DC-overlays, tolerantieberekeningen, testgevallen en onderzoeken van vermogen en belasting.
- [Gecomprimeerde `.dzn`-tekeningen](../Simulation/#dzn-simulation-drawings) waarin de schakeling, modellen, simulatie-instellingen en optionele resultaten bij elkaar blijven. Uitvoergeschiedenis en resultaatexports ondersteunen vergelijking en delen; Opslaan zonder resultaten maakt een kleinere kopie.
- [Meegeleverde bibliotheken](../Bundled-Libraries/) voor netwerklay-outs, ingebedde kaarten en smarthomemodules, audio, laboratoriumapparatuur, motoren/beweging en zonne-energie-/batterijplanning, naast gemodelleerde SPICE-, logica-, functie- en sensorverzamelingen. Kies ze op het tabblad Standaard van de bibliotheekkiezer.
- [Zeven bewerkbare tekenvoorbeelden](../Bundled-Examples/) over de oorspronkelijke transistorschakeling, een kantoornetwerk, een ESP32-klimaat-/displaystation, een woning op zonne-energie en batterijen, een podcaststudio, een laboratoriumwerkbank en een motorbesturingswerkbank, met ingebedde symbolen en toelichtingen.
- [SPICE- en XSPICE-handleidingen](../Simulation-Tutorials/): elf analoge en zes digitale hoofdstukken, met 28 afzonderlijke uitvoerbare tekeningen, modeldefinities, analyse-instellingen en behouden referentiemetingen.
- [Lay-out opruimen](../Layout-Tidy-Up/) voor volledige bladen of geselecteerde items, met lage/middelmatige/hoge sterkte, annuleren, verbindingscontroles en één stap Ongedaan maken.

### Gewijzigd
{: #changed}

- Voorbeeld openen en Toelichting openen staan in de browser-titelbalk. Desktop biedt Bestand → Voorbeeld openen en Beeld → Toelichting weergeven.
- Het menu Beeld van Desktop bevat Grafieken weergeven; de simulatiemenuoptie op de werkbalk behoudt de schakeloptie voor grafieken.
- Automatische lay-out staat naast Simulatie op de werkbalk en is ook beschikbaar onder het menu Extra van Desktop.

### Opgelost
{: #fixed}

- Herstel de versleepbare voorbeelden van componenttekeningen in de resultaten van de kiezers Standaard, Mijn bibliotheken en Online.
- Verklein de tekeningen van ingebedde controllers, sensoren en displays tot praktische paginaformaten, met behoud van pinidentiteiten en bedradingsposities.
- Voorkom dat lay-outwijzigingen ongewenste verbindingen maken bij draadeinden, bochten of voetjes; verbeter pinaansluitingen en verwijder onnodige omwegen.
- Verwijder kleine aansluitlabelkaders die tekst in laboratorium- en bewegingsbesturingssymbolen overlappen, en werk de betreffende voorbeelden bij.
- Verbeter foutrapportage en diagnose voor simulaties, versterkerruns in de browser, uitgeklapte grafieken en onafhankelijke voorbeeld-/toelichtingspanelen.
- Pas de achtergrondkleur van de pagina toe wanneer linialen verborgen zijn en los een crash op bij het selecteren van een verborgen pin.

### Handleiding
{: #manual}

- Voeg een [handleiding voor afbeeldingen](../Images/) toe over kopiëren en plakken, bestandsimport en formaatconversie, vaste beeldverhouding, afsnijden van pixels en afbeeldingen opslaan met de tekening.

- Voeg een volledige [handleiding voor de AI-assistent](../AI-Assistant/) toe over het maken van symbolen/bibliotheken en schakelingen, providerinstellingen met schermafbeeldingen, lokale Ollama, documentbijlagen, voorbeeldprompts en controle van gegenereerde resultaten.

- Voeg handleidingen toe voor het vinden en gebruiken van meegeleverde bibliotheken en voorbeelden, en vervang de SPICE-beschrijving die alleen over export gaat door de geïntegreerde simulatieprocedure.
- Voeg referenties toe voor analyses, modellen, instrumenten, grafieken, metingen en probleemoplossing, met koppelingen naar de officiële documentatie van ngspice en XSPICE.
- Neem de volledige bestaande cursussen op, downloadbare tekeningen/netlijsten en tien videohandleidingen over bibliotheken, voorbeelden, lay-out opruimen, verbindingen over meerdere bladen en SPICE.
- Verduidelijk [verschillen tussen functies](../Feature-Differences/), waaronder compatibiliteit van `.dzn`- en Markdown-tekstvakken en XSPICE-ondersteuning in de browser.
- Werk de handleiding bij in alle acht ondersteunde talen, inclusief navigatie, nieuwe referentiepagina's, handleidingstekst en videobijschriften.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Deze uitgave voegt opgemaakte Markdown-notities, vector-SVG-uitvoer en bedieningsopties voor draadroutering toe.

- [Markdown-tekstvakken](../Text/#markdown-text-boxes): opgemaakte notities met lijsten, taaklijsten en codeblokken; dezelfde vectorrenderer voor de tekening, SVG-export en PDF.
- Live bronopmaak houdt bewerkbare markeringen zichtbaar en volgt het gekozen basislettertype, met overeenkomstige cursorplaatsing, selectie en tekstterugloop.
- [Draadrouteringsmodi](../Wires/#wire-routing-modes): een compacte keuzelijst voor routering onder 90°, 45° en Vrij, waarbij een actieve voorbeeldweergave behouden blijft.
- De vergrootglas-knop wordt alleen weergegeven na aanraakinvoer op het tekenblad.

## v4.0.10 — 6 november 2026
{: #v4010--6-november-2026}
{: #v4010}

- Houd de werkbalk van de editor zichtbaar wanneer bibliotheek- of schemapanelen meer verticale ruimte nodig hebben.

## v4.0.9 — 4 november 2026
{: #v409--4-november-2026}

### Toegevoegd
{: #added-1}

- [Aanraakbediening](../Touch-controls/), waaronder rechtstreeks bewerken, pannen met twee vingers
en zoomen met knijpen, en een vergrootglas met de bedieningselementen Klikken, Slepen/neerzetten, Menu en Sluiten voor nauwkeurige plaatsing.
- [Formaat wijzigen van het bibliotheekpaneel en symbolen sorteren](../Using-Symbol-Libraries/),
  waaronder alfabetische sortering van zoekresultaten.
- [Geselecteerde objecten tijdelijk verbergen](../User-guide/#temporarily-hiding-objects)
en een opdracht om alle verborgen objecten op het huidige blad weer zichtbaar te maken.
- Poolse interfacevertaling en vertaalde tekst in het dialoogvenster Symbool vervangen.

### Opgelost
{: #fixed-1}

- [Rasterzichtbaarheid en magnetisch uitlijnen](../Snap-to-Grid/) werken onafhankelijk van elkaar, en
  toetsenbordverplaatsingen houden rekening met uitgeschakeld magnetisch uitlijnen.
- Bitmapafbeeldingen worden weergegeven in geplaatste bibliotheeksymbolen.
- [Escape annuleert teken- en plaatsingsacties](../Shortcuts/), ook wanneer
  de focus op werkbalkbedieningselementen staat.
- Annuleren van de desktopmelding over niet-opgeslagen wijzigingen wist de wachtende afsluitopdracht.
- Zoomen met knijpen op het canvas stapelt niet langer met het zoomen van de browserpagina.
- Verbeterde positionering van het aanraakvergrootglas, aanwijzerfeedback, gebarenafhandeling en slepen.
- Verbeterd gedrag van het dialoogvenster Info in Desktop en macOS.

### Pakketten en onderhoud
{: #packaging-and-maintenance}

- Afhankelijkheden bijgewerkt om beveiligingslekken aan te pakken.
- Linux ARMv7-pakketten verwijderd omdat de Electron-runtime Linux x64 en ARM64 ondersteunt. Snap-pakketten zijn bedoeld voor x64; Debian-pakketten voor x64 en ARM64.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 mei 2026
{: #v408--3-may-2026}

- Rotatie van voedingssymbolen bij opslaan en opnieuw openen van een tekening opgelost.
- Draadnettypen behouden bij opslaan en laden, zodat draadkleuren consistent blijven.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 april 2026
{: #v407--13-april-2026}

- Afdrukken in de desktopapplicatie opgelost.
- Inzoomen met knijpen verbeterd om ongecontroleerd zoomen te voorkomen.
- Weergave van bibliotheeksymbolen aan de serverzijde toegevoegd.
- Automatisch taggen van productie-builds en aanmaken van GitHub-uitgaven.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 maart 2026
{: #v406--29-march-2026}

Deze uitgave bevat de ontwikkelwijzigingen van versie 4.0.5; er is geen afzonderlijke 4.0.5-tag of gepubliceerde GitHub-uitgave.

### Toegevoegd
{: #added-2}

- Automatische draadroutering.
- Symbool vervangen om een bestaand component te wijzigen in een ander bibliotheeksymbool.
- Automatisch scrollen tijdens slepen bij de rand van de tekening.
- Dubbelklikken om een volledige draad te selecteren en driemaal klikken om verder dan knooppunten en T-aansluitingen te selecteren.
- Een optie om de aansluitindicator van labels uit te schakelen.

### Opgelost en verbeterd
{: #fixed-and-improved}

- Bibliotheekmappen worden standaard geopend en uitgevouwen tijdens het zoeken.
- Tekstbewerking, sneltoetsen voor het klembord, navigatietoetsen en sneltoetsen voor opdrachten zijn verbeterd wanneer de tekening focus heeft.
- Selectie met Ctrl-klik, slepen van meerdere geselecteerde objecten en draaiknoppen opgelost.
- Teken- en selectierechthoeken kunnen in beide richtingen worden gesleept.
- Afsluiten op macOS opgelost en dubbel laden van bibliotheken op macOS verminderd.
- Labelpositionering, vertaling van de kleurenkiezer en verwerking van netlijsten op de achtergrond opgelost.
- Namen van Windows-installatieprogramma's en AppX-builds gecorrigeerd.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — brontag, 19 maart 2026
{: #v404--source-tag-19-march-2026}

- [Bibliotheekmappen](../Library-Folders/) toegevoegd om symboolbibliotheken te ordenen.
- Nederlandse interfacevertaling toegevoegd.
- Browser-buildartefacten en implementatie op GitHub Pages toegevoegd.
- Snap-pakketten opgelost.

[Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — brontag, 15 maart 2026
{: #v403--source-tag-15-march-2026}

- De afhandeling van het opstarten op macOS aangepast om een opstartprobleem op te lossen.

De brontag is 4.0.3, hoewel de pakketmetadata nog steeds 4.0.2 vermeldt.

[Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 maart 2026
{: #v402--14-march-2026}

- Het dialoogvenster voor sluiten met niet-opgeslagen wijzigingen in Linux opgelost.
- x64 Debian-pakketten toegevoegd naast de bestaande ARM-builds.
- Build-hulpmiddelen en pakketconfiguratie bijgewerkt.

[Downloads van de uitgave](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Broncodewijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — eerste brontag, 13 maart 2026
{: #v401--initial-source-tag-13-march-2026}

De eerste broncodeversie bevat al de TinyCAD-herschrijving voor gebruik in de browser en op de desktop, met schemabewerking, symboolbibliotheken, ondersteuning voor bestaande `.dsn`- en `.tclib`-bestanden en exportworkflows. Eerdere ontwikkeling is niet vastgelegd in deze repository.

[Eerste broncodesnapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)

- Terug naar [inhoud van v4](../CONTENTS/)
