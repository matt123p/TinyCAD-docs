---
layout: default
---
# TinyCAD-wijzigingslogboek
{: #tinycad-changelog}

## Nog niet uitgebracht
{: #unreleased}

- Maak verbinding met [Google Drive, Microsoft OneDrive of Dropbox](../Cloud-storage/) via het accountmenu. OneDrive en Dropbox gebruiken een speciale TinyCAD-appmap; Google Drive gebruikt toegang per bestand. TinyCAD vraagt u zich aan te melden wanneer u een cloudbestand opent van een niet-verbonden provider. U kunt zich ook rechtstreeks aanmelden via de projectkiezer. Er is telkens maar één provider verbonden. Een subtiele activiteitsindicator toont werk dat nog in de cloud moet worden uitgevoerd.
- **Bestand → Openen** en **Recent geopend** blijven beschikbaar binnen een project. Bestanden buiten het project worden in een afzonderlijk venster of tabblad geopend in de edities Browser, Desktop en Workspace.
- De interfacevertalingen omvatten alle negen ondersteunde talen, inclusief de bedieningselementen voor Projectbronbeheer, simulatie en AI-verbinding.

- [Projectmodus](../Projects/) is beschikbaar in Desktop, Workspace en met Google Drive, Microsoft OneDrive of Dropbox. Sleep lokale bestanden naar de projectverkenner om ze naar het project of een submap te kopiëren. Gebruik in browser-cloudopslag **Project openen** om een project te openen, te maken of naar de prullenbak te verplaatsen.
- De [welkomstpagina](../Getting-started/#welcome-page) en de menu's Bestand tonen recente projecten afzonderlijk van zelfstandige tekeningen. De welkomstpagina bevat ook handleidingen en hulp van de community.
- [Hiërarchische ontwerpen](../Hierarchical-Designs/) kunnen tekeningen binnen een project koppelen. Blader door het paneel **Hiërarchie** en gebruik [Ontwerpregelscontrole](../Design-Rules-Check/) om fouten in gekoppelde bestanden op te sporen. Bekijk een werkende hiërarchie in het [voorbeeld van de stereo-versterker](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project).
- Desktop-[Bronbeheer](../Project-Source-Control/) omvat een vertakkingsdiagram en bedieningselementen voor het maken, wisselen en samenvoegen van vertakkingen.
- Wijzig het [lettertype en de grootte van symboolattributen](../Component-properties/#change-the-font-and-size-of-symbol-attributes) voor geselecteerde symbolen of stel standaardwaarden in voor de hele tekening. Gebruik [Draadeigenschappen](../Netlist-Editor/) om het type van het verbonden net te wijzigen.
- Gebruik **Opslaan als** om te kiezen waar u [materiaallijsten](../Bill-Of-Materials/), [netlijsten](../Generate-Netlist/) en [VHDL-bestanden](../VHDL-output/) opslaat in Desktop, Workspace en verbonden cloudopslag. Desktop-projecten onthouden de exportbestemming voor elk schema. De browserwerkbalk groepeert SVG en PDF onder **Exporteren** en netlijst-, SPICE- en VHDL-uitvoer onder **Genereren**.

## v4.1.2 — 24 november 2026
{: #v412--24-november-2026}
{: #v412}

Deze uitgave herstelt rechtstreeks afdrukken in Windows, verbetert de namen van symbolen in de standaardbibliotheek en breidt de meegeleverde catalogus met SPICE-modellen uit.

### Afdrukken en pagina-instelling
{: #printing-and-page-setup}

- Met [Afdrukvoorbeeld in Desktop](../Printing/) kunt u bladen selecteren en uw printer, papierformaat, afdrukstand, aantal exemplaren, kleurmodus en instellingen voor dubbelzijdig afdrukken opslaan. **Afdrukken** verstuurt de geselecteerde bladen rechtstreeks naar de gekozen printer of de standaardprinter van het systeem.
- **Geavanceerd afdrukken…** opent een PDF van de geselecteerde bladen. In Linux opent TinyCAD ook het systeemafdrukvenster en laat het de PDF open als u annuleert. Rechtstreeks afdrukken werkt ook wanneer u TinyCAD start vanuit hulpprogramma's zoals de VS Code Snap op GNOME Wayland.
- [Paginaformaat](../Page-Size/) accepteert afmetingen in millimeters of inches.

### Symbolen en voorbeelden
{: #symbols-and-examples}

- Nieuw geplaatste symbolen uit de standaardbibliotheek tonen standaard hun bewerkbare veld **Naam**. Dubbele naamlabels zijn uit de illustraties verwijderd.
- Meegeleverde tekeningen van apparatuur en netwerken tonen Markdown-opmaak in hun notities.

### Simulatie
{: #simulation}

- Zoek offline in [meegeleverde SPICE-modellen](../Bundled-SPICE-Models/) in de symbooleditor of op een geplaatst component. Alle 29 SPICE Essentials-symbolen hebben gekoppelde modellen en vooraf ingestelde pinafbeeldingen, waaronder OpenJellyBean-modellen voor de LM358 en LM324.
- Wanneer om SPICE-ondersteuning wordt gevraagd, kan de desktop-[AI-assistent](../AI-Assistant/) de catalogus doorzoeken, modeltekst en pinafbeeldingen inspecteren en een model koppelen of instellen.
- [KiCad-symboolimport](../Importing-Symbols-from-KiCAD/) behoudt ondersteunde ingesloten SPICE-modellen of modellen uit begeleidende bestanden als bewerkbare Custom-definities, inclusief pinafbeeldingen en parameteroverschrijvingen.
- Standaardonderdelen in de SPICE- en XSPICE-tutorials gebruiken gekoppelde modellen en behouden hun oorspronkelijke simulatieresultaten.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.2)

## v4.1.1 — 20 november 2026
{: #v411--20-november-2026}
{: #v411}

- Het opstarten van de Linux Snap is hersteld door de Electron-runtimebibliotheken mee te leveren en XWayland te gebruiken op Wayland-desktops.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.1)

## v4.1.0 — 18 november 2026
{: #v410--18-november-2026}
{: #v410}

### Toegevoegd
{: #added}

- [AI-ondersteunde bewerking van symbolen, bibliotheken en schakelingen](../AI-Assistant/), inclusief bijgevoegde gegevensbladen/afbeeldingen, meegeleverde en online symboolzoekfunctie, rechtstreekse bewerkingen van het actieve document, ongedaan te maken wijzigingen, provider-/modelinstellingen en lokale Ollama-verbindingen.

- [Geïntegreerde simulatie](../Simulation/) met lokale ngspice in de browser en Desktop, met analyses van het werkpunt, transiënt, AC, DC-sweep, ruis, overdrachtsfunctie en polen-nulpunten. [Gebeurtenisgestuurde XSPICE](../XSPICE/) wordt ondersteund in Desktop.
- [Bronnen, probes en virtuele instrumenten](../Simulation-Sources-and-Instruments/), waaronder oscilloscopen, multimeters, functiegeneratoren en laboratoriumvoedingen.
- [Circuit Explorer](../Simulation-Charts-and-Measurements/) voor afstemming, sweeps, benoemde metingen, vereisten, DC-overlay, tolerantietests, testgevallen en onderzoek van vermogen/belasting.
- [Gecomprimeerde `.dzn`-tekeningen](../Simulation/#dzn-simulation-drawings) waarin de schakeling, modellen, simulatie-instellingen en optionele resultaten bij elkaar blijven. Geschiedenis van simulaties en resultaat-exports ondersteunen vergelijken en delen; Opslaan zonder resultaten maakt een kleinere kopie.
- [Meegeleverde bibliotheken](../Bundled-Libraries/) voor netwerklay-outs, embedded boards en smart-homemodules, audio, laboratoriumapparatuur, motoren/beweging en planning van zonne-energie/accu's, naast gemodelleerde SPICE-, logica-, functionele en sensorcollecties. Selecteer ze op het tabblad Standaard van de bibliotheekkiezer.
- [Zeven bewerkbare tekenvoorbeelden](../Bundled-Examples/) over de oorspronkelijke transistorversterker, het kantoornetwerk, het ESP32-klimaat-/displaystation, de woning op zonne-energie/accu's, de podcaststudio, de laboratoriumwerkbank en de motorregelwerkbank, met ingesloten symbolen en uitleg.
- [SPICE- en XSPICE-tutorials](../Simulation-Tutorials/): elf analoge en zes digitale hoofdstukken, met 28 afzonderlijke uitvoerbare tekeningen, modeldefinities, analyse-instellingen en bewaarde referentiemetingen.
- [Lay-out opruimen](../Layout-Tidy-Up/) voor volledige bladen of geselecteerde items, met instellingen voor lage/gemiddelde/hoge sterkte, annuleren, verbindingscontroles en één stap Ongedaan maken.

### Gewijzigd
{: #changed}

- Voorbeeld openen en Uitleg staan in de browser-titelbalk. Desktop biedt Bestand → Voorbeeld openen en Beeld → Uitleg weergeven.
- Het menu Beeld van Desktop bevat Grafieken weergeven; het menu Simulatie op de werkbalk behoudt de schakelaar voor grafieken.
- Automatische lay-out staat naast Simulatie op de werkbalk en is ook beschikbaar in het menu Extra van Desktop.

### Opgelost
{: #fixed}

- Herstel versleepbare voorbeelden van componentillustraties in de resultaten van de selectievensters Standaard, Mijn bibliotheken en Online.
- Verklein de illustraties van embedded controllers, sensoren en displays tot praktische pagina-indelingen, met behoud van pinidentiteiten en bedradingsposities.
- Voorkom dat lay-outwijzigingen ongewenste verbindingen veroorzaken bij draadeinden, bochten of aansluitingen; verbeter pinuitgangen en verwijder onnodige omwegen.
- Verwijder kleine aansluitlabelvakjes die tekst in laboratorium- en bewegingsbesturingssymbolen overlappen en werk de betreffende voorbeelden bij.
- Verbeter foutrapportage en diagnostiek van simulaties, versterkersimulaties in de browser, uitklapvensters voor grafieken en afzonderlijke voorbeeld- en uitlegvensters.
- Pas de achtergrondkleur van de pagina toe wanneer linialen verborgen zijn en los een crash bij de selectie van een verborgen pin op.

### Handleiding
{: #manual}

- Voeg een [handleiding voor afbeeldingen](../Images/) toe over kopiëren en plakken, bestandsimport en formaatconversie, vaste beeldverhouding, bijsnijden van pixels en afbeeldingen samen met de tekening opslaan.

- Voeg een volledige [handleiding voor de AI-assistent](../AI-Assistant/) toe over het maken van symbolen/bibliotheken en schakelingen, providerinstellingen met schermafbeeldingen, lokale Ollama, documentbijlagen, voorbeeldprompts en beoordeling van gegenereerde resultaten.

- Voeg handleidingen toe voor het vinden en gebruiken van meegeleverde bibliotheken en voorbeelden, en vervang de SPICE-beschrijving die alleen over export ging door de geïntegreerde simulatieprocedure.
- Voeg naslaginformatie toe over analyses, modellen, instrumenten, grafieken, metingen en probleemoplossing, met links naar de officiële documentatie van ngspice en XSPICE.
- Neem de volledige bestaande cursussen, downloadbare tekeningen/netlijsten en tien videohandleidingen op over bibliotheken, voorbeelden, lay-out opruimen, verbindingen met meerdere bladen en SPICE.
- Verduidelijk [verschillen tussen functies](../Feature-Differences/), waaronder `.dzn` en compatibiliteit met Markdown-tekstvakken en ondersteuning voor XSPICE in de browser.
- Werk de handleiding bij in alle acht ondersteunde talen, met inbegrip van navigatie, nieuwe naslagpagina's, tutorialtekst en videobijschriften.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.1.0)

## v4.0.11
{: #v4011}
{: #v4011}

Deze uitgave voegt opgemaakte Markdown-notities, vectoruitvoer in SVG en besturingselementen voor draadrouting toe.

- [Markdown-tekstvakken](../Text/#markdown-text-boxes): opgemaakte notities met lijsten, taaklijsten en codeblokken; dezelfde vectorrenderer voor de tekening, SVG-export en PDF.
- Live bronopmaak houdt bewerkbare markeringen zichtbaar en volgt het gekozen basislettertype, met overeenkomstige cursorplaatsing, selectie en regelterugloop.
- [Draadroutingsmodi](../Wires/#wire-routing-modes): een compacte keuzelijst voor routing onder 90°, 45° en Vrij, met behoud van een actieve voorbeeldweergave.
- De vergrootglasknop verschijnt alleen na aanraakinvoer op het tekenblad.

## v4.0.10 — 6 november 2026
{: #v4010--6-november-2026}
{: #v4010}

- Houd de werkbalk van de editor zichtbaar wanneer de bibliotheek- of schemapanelen meer verticale ruimte nodig hebben.

## v4.0.9 — 4 november 2026
{: #v409--4-november-2026}

### Toegevoegd
{: #added-1}

- [Aanraakbediening](../Touch-controls/), waaronder directe bewerking, pannen met twee vingers
  en zoomen met knijpen, en een vergrootglas met de bedieningselementen Klikken, Slepen/neerzetten, Menu en Sluiten
  voor nauwkeurige plaatsing.
- [Formaat van bibliotheekpaneel wijzigen en symbolen sorteren](../Using-Symbol-Libraries/),
  inclusief alfabetische sortering van zoekresultaten.
- [Geselecteerde objecten tijdelijk verbergen](../Searching-your-Drawing/#temporarily-hiding-objects)
  en een opdracht om alle verborgen objecten op het huidige blad weer zichtbaar te maken.
- Poolse interfacevertaling en vertaalde tekst in het dialoogvenster Symbool vervangen.

### Opgelost
{: #fixed-1}

- [Rasterzichtbaarheid en magnetisch uitlijnen](../Snap-to-Grid/) werken onafhankelijk van elkaar, en
  verplaatsen met het toetsenbord houdt rekening met uitgeschakelde magnetische uitlijning.
- Bitmapafbeeldingen worden weergegeven in geplaatste bibliotheeksymbolen.
- [Met Escape worden teken- en plaatsingsacties geannuleerd](../Shortcuts/), ook wanneer
  de focus op werkbalkbedieningselementen staat.
- Als u de vraag om niet-opgeslagen wijzigingen op te slaan in Desktop annuleert, wordt de wachtende afsluiting gewist.
- Zoomen met knijpen op het canvas stapelt niet langer op met zoomen van de browserpagina.
- Plaatsing van het aanraakvergrootglas, aanwijzerfeedback, gebarenverwerking en slepen zijn verbeterd.
- Het gedrag van het dialoogvenster Info in Desktop en macOS is verbeterd.

### Pakketten en onderhoud
{: #packaging-and-maintenance}

- Afhankelijkheden bijgewerkt om beveiligingsproblemen aan te pakken.
- Linux ARMv7-pakketten verwijderd omdat de Electron-runtime Linux x64 en ARM64 ondersteunt. Snap-pakketten zijn bedoeld voor x64; Debian-pakketten voor x64 en ARM64.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.9)
· [Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/v4.0.8...v4.0.9)

## v4.0.8 — 3 mei 2026
{: #v408--3-may-2026}

- Rotatie van voedingssymbolen bij het opslaan en opnieuw openen van een tekening hersteld.
- Nettypen van draden behouden bij opslaan en laden, zodat de draadkleuren consistent blijven.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.8)
· [Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/v4.0.7...v4.0.8)

## v4.0.7 — 13 april 2026
{: #v407--13-april-2026}

- Afdrukken in de desktoptoepassing hersteld.
- Zoomen met knijpen verbeterd om ongecontroleerd zoomen te voorkomen.
- Serverzijdige rendering van bibliotheeksymbolen toegevoegd.
- Het taggen van productie-builds en het aanmaken van GitHub-releases geautomatiseerd.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/v4.0.7)
· [Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.6...v4.0.7)

## v4.0.6 — 29 maart 2026
{: #v406--29-march-2026}

Deze uitgave bevat de ontwikkelingswijzigingen die zijn doorgevoerd onder versie 4.0.5; er is geen afzonderlijke tag 4.0.5 of gepubliceerde GitHub-release.

### Toegevoegd
{: #added-2}

- Automatische draadrouting.
- Symbool vervangen om een bestaand component te wijzigen in een ander bibliotheeksymbool.
- Automatisch scrollen tijdens het slepen bij de rand van de tekening.
- Dubbelklikken om een volledige draad te selecteren en driemaal klikken om verder dan knooppunten en T-aansluitingen te selecteren.
- Een optie om de verbindingsindicator van labels uit te schakelen.

### Opgelost en verbeterd
{: #fixed-and-improved}

- Bibliotheekmappen zijn standaard geopend en worden uitgevouwen tijdens het zoeken.
- Tekstbewerking, sneltoetsen voor het klembord, navigatietoetsen en sneltoetsen zijn verbeterd wanneer de tekening de focus heeft.
- Selectie met Ctrl-klik, het slepen van meerdere geselecteerde objecten en draaiknoppen hersteld.
- Teken- en selectierechthoeken kunnen in beide richtingen worden gesleept.
- Afsluiten op macOS hersteld en dubbel laden van bibliotheken op macOS verminderd.
- Labelplaatsing, vertaling van de kleurkiezer en achtergrondverwerking van netlijsten hersteld.
- Namen van Windows-installatieprogramma's en AppX-builds gecorrigeerd.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.6)
· [Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.4...4.0.6)

## v4.0.4 — brontag, 19 maart 2026
{: #v404--source-tag-19-march-2026}

- [Bibliotheekmappen](../Library-Folders/) toegevoegd om symboolbibliotheken te ordenen.
- Nederlandse interfacevertaling toegevoegd.
- Buildartefacten voor de browser en implementatie naar GitHub Pages toegevoegd.
- Snap-pakkettering hersteld.

[Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.3...4.0.4)

## v4.0.3 — brontag, 15 maart 2026
{: #v403--source-tag-15-march-2026}

- De opstartafhandeling van macOS aangepast om een opstartprobleem op te lossen.

De brontag is 4.0.3, hoewel de pakketmetadata nog steeds 4.0.2 vermeldt.

[Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.2...4.0.3)

## v4.0.2 — 14 maart 2026
{: #v402--14-march-2026}

- Het dialoogvenster voor niet-opgeslagen wijzigingen bij afsluiten in Linux hersteld.
- Debian-pakketten voor x64 toegevoegd naast de bestaande ARM-builds.
- Buildhulpmiddelen en configuratie voor pakketverwerking bijgewerkt.

[Uitgaven downloaden](https://github.com/matt123p/TinyCADv4/releases/tag/4.0.2)
· [Bronwijzigingen](https://github.com/matt123p/TinyCADv4/compare/4.0.1...4.0.2)

## v4.0.1 — eerste brontag, 13 maart 2026
{: #v401--initial-source-tag-13-march-2026}

De eerste bronsnapshot bevat al de TinyCAD-herschrijving voor gebruik in browsers en op desktops, met schemabewerking, symboolbibliotheken, ondersteuning voor bestaande
`.dsn`- en `.tclib`-bestanden en exportprocedures. Eerdere ontwikkeling is niet in deze repository vastgelegd.

[Eerste bronsnapshot](https://github.com/matt123p/TinyCADv4/tree/4.0.1)
