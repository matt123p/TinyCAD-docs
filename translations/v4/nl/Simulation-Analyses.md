---
layout: default
---
# Een analyse kiezen
{: #choose-an-analysis}

Kies een analyse op het tabblad **Setup (Instelling)** van een [simulatieblad](../Simulation/). Selecteer de analyse op basis van de vraag waarop u antwoord wilt. Een tijdsdomeinsinusgolf en een AC-frequentiesweep zijn verschillende experimenten, ook als ze hetzelfde bronsymbool gebruiken.

| Analyse | Vraag | Belangrijkste uitvoer |
| --- | --- | --- |
| **Operating Point (Werkpunt)** | Wat zijn de DC-biasspanningen en -stromen? | Scalaire waarden |
| **Transient (Tijdsdomein)** | Wat gebeurt er na een verandering of tijdens herhaalde cycli? | Signalen als functie van de tijd |
| **AC** | Hoe verandert een klein signaal met de frequentie? | Complexe signalen als functie van de frequentie |
| **DC sweep (DC-sweep)** | Hoe verandert het DC-gedrag wanneer één onafhankelijke bron varieert? | Signalen als functie van de bronwaarde |
| **Noise (Ruis)** | Welke ruis bereikt de gekozen uitgang? | Spectrale en geïntegreerde ruisgrafieken |
| **Transfer Function (Overdrachtsfunctie)** | Wat is de kleinsignaal-DC-overdracht vanaf een benoemde bron? | Versterking en in-/uitgangsweerstand |
| **Pole-Zero (Polen-nulpunten)** | Waar liggen de polen en nulpunten van de ingestelde overdracht? | Complexe pool-/nulpuntresultaten |

## Werkpunt
{: #operating-point}

Met een werkpunt wordt een stationaire DC-oplossing gevonden. Ideale condensatoren zijn bij DC open schakelingen en ideale spoelen zijn kortsluitingen. Niet-lineaire componenten, zoals diodes en transistors, worden opgelost bij hun biascondities. Controleer dit voordat u de frequentierespons van een transistorversterker probeert te bepalen: een onjuist gebiaste transistor wordt gelineariseerd rond de verkeerde toestand.

Gebruik **Data (Gegevens)** voor knoopspanningen en takstromen. De spanning is ten opzichte van massa 0. De stroomrichting volgt de gedeclareerde volgorde van de aansluitingen van het component; een negatieve voedingsstroom kan eenvoudigweg betekenen dat de voeding vermogen levert. In de [DC-zelfstudie](../SPICE-Tutorial-02/) worden spanning, stroom en vermogen behandeld.

![Scalaire spannings- en stroomresultaten van de nieuwe werkpuntberekening van de spanningsdeler](../Images/simulation/simulation-data.png)

## Transient: gedrag in de tijd
{: #transient-behaviour-over-time}

Stel **Duration (Duur)** zo in dat de gebeurtenis en het deel van de respons dat u wilt meten erin vallen. Stel **Maximum step (Maximale stap)** klein genoeg in om de snelste relevante eigenschap te kunnen onderscheiden. Bij een puls kan dat de flank zijn, niet de herhalingsperiode. Een vloeiend ogende weergave kan overgangen die de solver niet heeft opgelost niet alsnog terughalen.

Voor een RC-laadcircuit is de tijdconstante `τ = R × C`. Met ongeveer vijf tijdconstanten is het grootste deel van de instelrespons van een systeem van de eerste orde zichtbaar. Simuleer voor rimpel of RMS voldoende cycli om een stationaire toestand te bereiken en meet een later tijdvenster, zodat de opstart niet onbedoeld wordt meegenomen.

De solver gebruikt adaptieve tijdstappen. De maximale stap begrenst de stapgrootte; dit garandeert geen gelijkmatig verdeelde bemonsteringspunten. Meetalgoritmen houden rekening met de werkelijke bemonsteringstijden. Inzoomen op de grafiek verandert de weergave, niet de tijdstap van de gegevensverzameling.

Standaard berekent een transiënte analyse eerst een DC-werkpunt. De optie voor beginvoorwaarden waarmee deze stap wordt overgeslagen, komt overeen met SPICE **UIC**. Gebruik deze bewust wanneer de opgegeven begintoestand deel uitmaakt van het experiment; het is geen algemene oplossing voor een onjuist aangesloten circuit. Zie [RC-laden](../SPICE-Tutorial-04/) en [gelijkrichting en rimpel](../SPICE-Tutorial-06/).

## AC: kleinsignaal-frequentierespons
{: #ac-small-signal-frequency-response}

Een AC-analyse berekent eerst het werkpunt, lineariseert daar de niet-lineaire componenten en berekent de respons op een kleine sinusvormige verstoring. De analyse voert **geen** sweep uit van een grote transiënte sinus die in afvlakking gaat. Gebruik een transiënte analyse voor afvlakking, vervorming en grote-signaaluitslagen.

Stel de begin- en stopfrequentie en het aantal punten per decade in. Een logaritmische sweep is nuttig bij onderzoek over meerdere grootteordes. Verhoog de frequentieresolutie rond een smalle resonantie of dicht bij elkaar liggende hoekfrequenties.

Stel de **AC amplitude (AC-amplitude)** en fase van de bron afzonderlijk in, los van de instellingen voor de transiënte golfvorm. Met een AC-amplitude van **1 V** en een fase van **0°** is een spanningsoverdracht met één ingang eenvoudig te interpreteren. Alleen een transiënte sinusamplitude instellen activeert geen AC-stimulus. Bereken voor een algemene ingang de complexe verhouding `V(out) / V(in)`; de uitgangsspanning alleen is niet altijd de versterking.

![AC-sweepinstellingen voor het meegeleverde RC-filter](../Images/simulation/ac-setup.png)

Voor een laagdoorlaatfilter van de eerste orde met R = 1 kΩ en C = 1 µF geldt `fc = 1 / (2πRC) ≈ 159.15 Hz`. Bij die frequentie heeft een filter met een doorlaatbandversterking van één een versterking van ongeveer 0,707, of −3,0103 dB, en een fase van ongeveer −45°. In de [filter-zelfstudie](../SPICE-Tutorial-05/) worden amplitude, dB en fase getoond.

![Werkelijke AC-resultaten van een nieuwe browseruitvoering van het RC-voorbeeld](../Images/simulation/ac-charts.png)

## DC-sweep
{: #dc-sweep}

Kies de **bronreferentie**, zoals `V1`, en voer begin-, eind- en stapwaarden in. De referentie verwijst naar een onafhankelijke spannings- of stroombron; het is geen netlabel. Kies een stap waarmee u van de beginwaarde naar de eindwaarde gaat.

Een DC-sweep lost een reeks biascondities op. Dit is nuttig voor een I-V-kromme van een diode of de statische overdrachtskromme van een versterker. De sweep modelleert niet hoe snel de bron verandert of welke lading tijdens een ramp wordt opgeslagen. Gebruik daarvoor een tijdsafhankelijke golfvorm en een transiënte analyse.

Deze analyse verschilt van een **sweep van één variabele in Circuit Explorer**, waarbij een geselecteerde analyse herhaaldelijk wordt uitgevoerd terwijl een numerieke component- of instellingsparameter verandert. U kunt bijvoorbeeld R1 langs vijf waarden sweepen en telkens een AC-analyse uitvoeren om filterhoekfrequenties te vergelijken.

## Ruis
{: #noise}

Geef de ingangsbron en de uitgangs-/referentieknooppunten op, gevolgd door het frequentiebereik en de resolutie. De uitgang is een spanningsverschil; controleer de gekozen referentie. Ruisanalyse gebruikt kleinsignaalruisbijdragen rond het werkpunt. Hiervoor zijn componentmodellen nodig die ruis ondersteunen; aan een ideaal ruisloos gedragsblok wordt niet automatisch het ruisspectrum van een fysiek component toegekend.

Selecteer de juiste resultaatgrafiek: **spectrale** dichtheid en **geïntegreerde** ruis zijn verschillende grootheden. Let op de weergegeven eenheden; een amplitudedichtheid in V/√Hz is geen spanning totdat deze over een gedefinieerde bandbreedte is geïntegreerd. Zie [ontwerponderzoeken](../SPICE-Tutorial-10/).

## Overdrachtsfunctie en polen-nulpunten
{: #transfer-function-and-pole-zero}

**Transfer Function (Overdrachtsfunctie)** (`.tf`) gebruikt een expliciet benoemde onafhankelijke bron en een uitgangspoort om de kleinsignaal-DC-versterking en de in-/uitgangsweerstand te berekenen. Dit is niet de volledige frequentiesweep van een AC-analyse. Controleer de bronreferentie en of de uitgang ten opzichte van het juiste knooppunt wordt gemeten.

Een **Pole-Zero-analyse (polen-nulpuntenanalyse)** onderzoekt de polen en nulpunten van de ingestelde kleinsignaaloverdracht. De poort- en overdrachtskeuzes zijn van belang: de analyse zoekt niet naar elk mogelijk gedrag van een schema. Interpreteer de resultaten in het complexe vlak samen met AC- en transiënte resultaten, en beschouw ze niet als vervanging voor een correct gebiased model.

## Temperatuur, eenheden en parameters
{: #temperature-units-and-parameters}

De temperatuur in Setup (Instelling) wordt opgegeven in **°C**. Deze is van invloed op componenten waarvan de modellen temperatuurafhankelijkheid implementeren; ze voegt geen thermische fysica toe aan een ideaal component. Met benoemde instellingsparameters kunt u een numerieke waarde hergebruiken in compatibele SPICE-expressies en bindings voor verkenningen.

Numerieke besturingselementen accepteren technische notatie, zoals `5ms`, `10us` en `1kHz`. In **SPICE-tekst** volgen achtervoegsels de SPICE-regels: `k` is kilo, `u` micro, `n` nano en **`m` of `M` betekent milli**. Schrijf **`Meg`** voor mega, zoals `1Meg` voor één megohm. Ga er niet van uit dat `1M` één miljoen betekent.

Een berekening van de tijdconstante of hoekfrequentie is een nuttige controle. Houd daarbij wel rekening met belasting: de uitgangsweerstand van een generator, de ingangsweerstand van een meter of een volgende trap kan de werkelijke respons veranderen.

Raadpleeg voor de volledige analysesyntaxis en het gedrag van modellen de officiële [ngspice-handleiding](https://ngspice.sourceforge.io/docs.html). Ga voor de besturingselementen van TinyCAD verder met [bronnen en instrumenten](../Simulation-Sources-and-Instruments/) of [grafieken en metingen](../Simulation-Charts-and-Measurements/).
