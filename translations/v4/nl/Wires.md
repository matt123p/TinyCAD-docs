---
layout: default
---
# Componenten verbinden met draden
{: #connect-components-with-wires}

Draden vormen de elektrisch actieve verbindingen in een TinyCAD-schema.

Gebruik draadobjecten (geen annotatielijnen) als u connectiviteit nodig hebt voor DRC, netlijsten, SPICE-/PCB-export of verbindingen tussen bladen.

## Waarom draden belangrijk zijn
{: #why-wires-matter}

- Draden definiëren elektrische netten.
- Draden klikken vast aan symboolpinnen en andere geldige aansluitpunten.
- TinyCAD gebruikt draadconnectiviteit voor regelcontroles en gegenereerde uitvoer.

Annotatielijnen gebruiken in plaats van draden kan er visueel correct uitzien, maar voor hulpmiddelen is het circuit dan elektrisch niet verbonden.

## Draadrouteringsmodi
{: #wire-routing-modes}
{: #wire-routing-modes}

Selecteer in TinyCAD v4.0.11 met de keuzelijst naast Wire hoe nieuwe segmenten worden getekend.

| Modus | Gedrag |
|---|---|
| **90°** | Horizontale en verticale routering. |
| **45°** | Routering beperkt tot de 45°-richtingen van TinyCAD. |
| **Vrij** | Rechte segmenten onder elke willekeurige hoek. |

Als u een modus kiest, wordt Wire geactiveerd en blijft een eventuele actieve draadpreview behouden. U kunt van modus veranderen voordat u het volgende segment plaatst. Rasteruitlijning blijft een afzonderlijke instelling. Gebruik de naastgelegen [Point-to-Point Wire tool](#auto-routing) voor automatische routering tussen twee aansluitpunten.

![Werkbalkkeuzelijst voor draden met de opties 90°, 45° en Free.](../Images/wire-routing-modes.png)

## Draden plaatsen
{: #placing-wires}
{: #placing-wires}

1. Selecteer het gereedschap Wire.
2. Klik om te beginnen bij een geldig aansluitpunt - hoewel dit niet strikt noodzakelijk is. U kunt overal een draad plaatsen. U kunt zien of het aansluitpunt geldig is doordat een rode cirkel de verbinding aangeeft.
3. Klik om zo nodig hoeken/segmenten te plaatsen.
4. Eindig bij een ander geldig aansluitpunt OF
5. Klik met de rechtermuisknop om de draadmodus te beëindigen.

{% include video-player.html
	src="/v4/Images/video/Video 4.mp4"
	width=1602
	height=696
	caption="Videohandleiding waarin wordt getoond hoe u draden plaatst."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Downloaden
	</a>
</p>

## Automatische routering met Point-to-Point Wire
{: #auto-routing-with-point-to-point-wire}
{: #auto-routing}

**Point-to-Point Wire** bepaalt een route tussen twee aansluitpunten en plaatst
de draadsegmenten voor u. Dit is handig voor dagelijks muisgebruik en vooral
op een touchscreen, waar het eenvoudiger is om twee eindpunten aan te tikken dan elke hoek te plaatsen.

1. Selecteer **Point-to-Point Wire** naast de Wire-moduskeuzelijst op de werkbalk.
2. Klik of tik op de startpin van een symbool of op een bestaande draad. Een rode cirkel markeert
   een geldig aansluitpunt.
3. Beweeg naar de bestemmingspin of draad om een voorbeeld van de automatische route te zien.
4. Klik of tik op de bestemming om de volledige verbinding te plaatsen. TinyCAD selecteert
   de nieuwe draadsegmenten en sluit het routeringsgereedschap af. Selecteer **Point-to-Point
   Wire** opnieuw om nog een verbinding te maken.

Anders dan bij het gewone gereedschap Wire moeten beide eindpunten geldige aansluitpunten zijn;
klikken in een leeg gebied plaatst geen hoek. Klik met de rechtermuisknop om een onvoltooide
route te annuleren. Als u zelf de hoeken wilt kiezen, gebruikt u [Wire](#placing-wires).

Probeer de [voorbeeldtekening voor automatische routering](../examples/Auto-route%20example.dsn).
De weerstand en led staan op het raster, maar de verbinding ertussen ontbreekt.

Selecteer eerst Point-to-Point Wire en kies de rechterpin van R1.

![1. Begin met losgekoppelde R1 en D1. De rode cirkel markeert de startpin op R1.](../Images/wire-auto-route-start.png){: width="435" style="max-width: 50%;"}

Richt vervolgens op de bovenste pin van D1. In de preview ziet u de route en de hoek voordat
u deze bevestigt.

![2. Bekijk een voorbeeld van de automatische route naar D1. De rode cirkel markeert de bestemmingspin.](../Images/wire-auto-route.png){: width="435" style="max-width: 50%;"}

Klik of tik ten slotte op de pin van D1. TinyCAD plaatst alle segmenten in één handeling.

![3. Bevestig de bestemming om de volledige verbinding te plaatsen, inclusief de hoek.](../Images/wire-auto-route-complete.png){: width="435" style="max-width: 50%;"}

Op een touchscreen kunt u de twee eindpunten rechtstreeks aantikken. Richt bij kleine of dicht bij elkaar liggende
pinnen met het [vergrootglas](../Touch-controls/#precise-placement-with-the-loupe) op elk eindpunt en druk op **Click**. U hoeft niet langs de route te slepen of de hoeken ervan aan te tikken. Controleer de voltooide verbinding en pas de segmenten zo nodig aan.

## Uitlijnen en knooppunten
{: #snapping-and-junctions}

- Draden trekken magnetisch naar pinnen en bestaande draden.
- Knooppunten worden waar nodig automatisch toegevoegd.
- Kruisende draden zijn niet verbonden tenzij er een knooppunt aanwezig is.

## Een bestaande indeling opschonen
{: #tidying-an-existing-layout}

Gebruik [Layout tidy-up (Auto-layout)](../Layout-Tidy-Up/) om bestaande componenten, draden en labels op een heel blad of binnen een selectie opnieuw te rangschikken. Point-to-Point Wire maakt een nieuwe verbinding; Auto-layout ruimt bestaande verbindingen op.

## Draden bewerken
{: #editing-wires}

Klik eenvoudig op een draad om deze te bewerken. U kunt nu het volledige draadsegment verslepen door de draad zelf te verslepen, of de uiteinden verplaatsen door de verplaatsingsgrepen te verslepen.

[Controleer de verbonden pinnen](../Netlist-Editor/) of [herstel een ontbrekende verbinding](../Connection-problems/). Om voedingsnetten te markeren, [wijzigt u de netkleur en -dikte](../Netlist-Editor/#how-to-assign-a-type-to-a-net).
