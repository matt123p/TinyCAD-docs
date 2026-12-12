---
layout: default
---
# Organizzare progetti di grandi dimensioni
{: #organising-larger-designs}

Se uno schema sta diventando affollato, decidete se vi serve più spazio per il disegno, un posto in cui conservare file correlati oppure un circuito riutilizzabile.

| Esigenza | Come organizzarsi |
| --- | --- |
| Un singolo diagramma da inviare come un unico file | [Salvare un disegno autonomo](../Save-and-share/). |
| Più spazio per lo stesso circuito | [Aggiungere fogli](../Multiple-Sheet-Drawings/). Le etichette di rete identiche si collegano tra i fogli. |
| Disegni, schede tecniche e librerie insieme | [Aprire una cartella di progetto](../Projects/). Le schede dei file consentono di passare da un documento all'altro, mentre le schede dei fogli consentono di passare da un foglio all'altro all'interno di un disegno. |
| Un blocco circuitale da usare in più punti | [Inserire un disegno figlio in un disegno principale](../Hierarchical-Designs/). Ogni istanza ha connessioni proprie tramite porte denominate. |
| Un progetto portatile per un altro utente | [Raccogliere e verificare i file del progetto](../Share-projects/). |
| Una cronologia delle modifiche | [Usare Git in TinyCAD Desktop](../Project-Source-Control/). |

Un progetto può contenere disegni indipendenti. Inserire due file nella stessa cartella non li collega elettricamente.

<aside class="manual-ai-callout" markdown="1">

**Assistente IA · TinyCAD Desktop**

**Generare un sottoblocco riutilizzabile**

Chiedete all'assistente di disegnare il circuito in uno schema figlio e di etichettarne le connessioni. Fate corrispondere queste etichette ai pin che aggiungete al simbolo gerarchico.

[Connettere l'assistente IA](../AI-Setup/)
[Creare e riutilizzare un sottoblocco](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

## Provate con l'amplificatore stereo
{: #try-it-with-the-stereo-amplifier}

[Aprire il progetto dell'amplificatore stereo](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) ed espandere **Gerarchia (Hierarchy)**. Aprite U1, quindi U2. Entrambi usano lo stesso disegno dell'amplificatore mono. Confrontate le loro connessioni nel disegno principale prima di modificare il disegno figlio condiviso.

Usate Desktop, Workspace o un provider cloud connesso per i progetti. In TinyCAD Web con i soli file locali, potete comunque usare più fogli.
