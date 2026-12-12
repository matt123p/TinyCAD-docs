---
layout: default
---
# Pinnen en elektrische eigenschappen definiëren
{: #define-pins-and-electrical-properties}

[Open het bibliotheeksymbool](../Editing-a-Symbol/#open-or-create-the-symbol) en houd de pakketillustratie uit het gegevensblad naast de editor. Controleer of deze het boven- of onderaanzicht toont.

## Pinnen toevoegen
{: #adding-pins}

Pinnen zijn het enige elektrisch actieve onderdeel van een symbool.

Stel voor elke pin het volgende in:

- **Pinnummer** (vereist en uniek binnen een onderdeel),
- **Pinnaam** (optioneel, maar sterk aanbevolen),
- **Elektrisch type** (vereist voor nauwkeurige DRC),
- **Pinstijl/-vorm** (visuele stijl),
- **Zichtbaarheid** van de pinnaam/-nummertekst, indien nodig.

Plaats de pinnen zorgvuldig op het raster, zodat bedrading in het schema eenvoudig is.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Videohandleiding die laat zien hoe u pinnen toevoegt."
%}

## Pinpaneel
{: #pin-panel}

Open in de bibliotheekeditor **Pinnen**. Stem het nummer naast elk aansluitpunt af op de pakketillustratie. In dit DB9-voorbeeld is pin 1 de aansluiting linksboven en is het elektrische type **Passief**.

![DB9-connector met pin 1 linksboven en het nummer en type Passief in de tabel Pinnen](/v4/Images/tasks/db-pin.png)

U kunt pinnen bewerken in het paneel **Pin** in het gebied van het **onderste paneel**.

Wijzigingen in het pinpaneel worden **direct toegepast**: elke wijziging van een veld voert onmiddellijk een
pinbijwerkactie uit (er is geen aparte stap met OK/Toepassen).

Onderdelen van het pinpaneel:

1. **Naam**
	- Selectievakje Weergeven (`show_name`)
	- Tekstveld Naam (`name`)
	- Selectievakje Centreren op pin (`centre_name`)
2. **Nummer**
	- Selectievakje Weergeven (`show_number`)
	- Tekstveld Nummer (`number`)
	- Numeriek veld Verschuiving (`number_pos`)
3. **Type**
	- Vervolgkeuzelijst Vorm (`which`)
	- Vervolgkeuzelijst Elektrisch (`elec`)
	- Numeriek veld Lengte (`length`, UI-bereik 5..50)

Opmerkingen:

- Vorm bepaalt het uiterlijk van het symbool en enkele speciale visuele eigenschappen.
- De vorm `Cross` en het elektrische type `Not Connected` tekenen beide een kruis als markering.
- De vormstijlen `Power` en `Hidden` worden weergegeven met de kleur van verborgen pinnen.

## Elektrische pintypen en DRC-gedrag
{: #pin-electrical-types-and-drc-behavior}

Het juiste elektrische type selecteren is essentieel. DRC gebruikt deze typen om
aansluitfouten op te sporen.

Huidige waarden in de TinyCAD v4-broncode (`elec`):

- `0` Ingang
- `1` Uitgang
- `2` Tristate
- `3` Open collector
- `4` Passief
- `5` Ingang/uitgang
- `6` Niet aangesloten
- `7` Vrij
- `8` Niet opgegeven
- `9` Voedingsingang
- `10` Voedingsuitgang
- `11` Open emitter

Algemene richtlijnen:

- Markeer daadwerkelijk aangestuurde signalen als **Uitgang**.
- Markeer signalen die alleen als ontvanger dienen als **Ingang**.
- Gebruik **Voedingsingang/Voedingsuitgang** wanneer de betekenis van voedingsaansluitingen van belang is voor DRC.
- Gebruik **Niet aangesloten** alleen voor pinnen die bewust niet aangesloten zijn.
- Gebruik **Vrij**/**Niet opgegeven** voorzichtig en consequent in een bibliotheek.

Praktische gevolgen voor DRC:

- Een onjuist pintype kan valse DRC-fouten veroorzaken (of echte fouten verbergen).
- Voedingspinnamen moeten overeenkomen met de beoogde voedingsnamen voor automatische werking.

## Voedings- en verborgen pinnen
{: #power-and-hidden-pins}

Voedings- en verborgen pinnen worden getoond tijdens het bewerken van het symbool, maar zijn doorgaans
verborgen wanneer het symbool in een tekening wordt geplaatst.

Specifiek voor **voedingspinnen** geldt:

- De pinnaam dient als naam van het voedingsnet.
- De verbinding wordt automatisch gemaakt wanneer de voedingsnamen overeenkomen.
- In de weergave van het geplaatste symbool worden normaal gesproken geen draden rechtstreeks naar deze verborgen voedingspinnen getekend.

Voor **verborgen pinnen** geldt:

- Ze zijn nog steeds elektrisch actief.
- Gebruik ze wanneer u zelf de pinvorm en pinlabels wilt tekenen.

Plaats een testkopie en verbind elke zichtbare pin met draden. [Controleer de pinnummers in de Netlist-weergave](../Netlist-Editor/), inclusief de voedingsaansluitingen. Ga terug naar de [validatiecontrolelijst](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
