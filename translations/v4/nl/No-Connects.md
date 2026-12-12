---
layout: default
---
# Ongebruikte pinnen markeren
{: #mark-unused-pins}

Geen-verbindingsmarkeringen geven aan dat een pin opzettelijk niet is aangesloten.

Gebruik ze wanneer een symboolpin niet in uw ontwerp wordt gebruikt, maar u dit
expliciet wilt maken voor iedereen die het schema leest en voor de controle van de ontwerpregels.

## Waar geen-verbindingsmarkeringen voor dienen
{: #what-no-connects-are-for}

- opzettelijk ongebruikte pinnen documenteren,
- dubbelzinnigheid tijdens de beoordeling verminderen,
- DRC-waarschuwingen/-fouten voorkomen voor pinnen die volgens het ontwerp open blijven.

Typische voorbeelden zijn ongebruikte logica-ingangen, ongebruikte opampkanalen of ongebruikte
connectorpinnen.

## Geen-verbindingsmarkeringen plaatsen
{: #how-to-place-no-connects}

1. Selecteer het gereedschap Geen verbinding (No Connect).
2. Plaats de markering direct op de ongebruikte pin (of het bedoelde open aansluitpunt).
3. Herhaal dit voor elke pin die opzettelijk niet is aangesloten.

Geen-verbindingsmarkeringen zijn eenvoudige markeringen: na het plaatsen kunt u ze verplaatsen of verwijderen,
maar verder kunt u ze niet bewerken.

## Aanbevolen werkwijzen
{: #best-practices}

- Gebruik geen-verbindingsmarkeringen consequent voor alle pinnen die opzettelijk open blijven.
- Plaats geen-verbindingsmarkeringen op pinnen die later bedraad moeten worden.
- [Controleer de verbindingen](../Checking/) na grote wijzigingen. Voer in Desktop de [controle van de ontwerpregels (Design Rules Check)](../Design-Rules-Check/) uit om nieuw ontstane niet-aangesloten pinnen op te sporen.
