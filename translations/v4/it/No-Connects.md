---
layout: default
---
# Contrassegnare i pin inutilizzati
{: #mark-unused-pins}

I marcatori di non connessione indicano che un pin è intenzionalmente lasciato scollegato.

Usali quando un pin di un simbolo non viene utilizzato nel progetto, ma vuoi renderlo
esplicito a chiunque legga lo schema elettrico e al verificatore delle regole di progetto.

## A cosa servono le non connessioni
{: #what-no-connects-are-for}

- documentare i pin inutilizzati intenzionalmente,
- ridurre le ambiguità durante la revisione,
- evitare avvisi/errori DRC per i pin lasciati aperti per scelta progettuale.

Gli esempi tipici includono ingressi logici inutilizzati, canali di amplificatori operazionali
liberi o pin di connettori inutilizzati.

## Come inserire le non connessioni
{: #how-to-place-no-connects}

1. Seleziona lo strumento No Connect (Nessuna connessione).
2. Posiziona il marcatore direttamente sul pin inutilizzato (o sul punto da lasciare aperto).
3. Ripeti per ogni pin intenzionalmente scollegato.

Le non connessioni sono semplici marcatori: dopo il posizionamento possono essere spostate o eliminate,
ma non possono essere modificate in altro modo.

## Buone pratiche
{: #best-practices}

- Usa le non connessioni in modo coerente su tutti i pin intenzionalmente lasciati aperti.
- Non inserire non connessioni sui pin che dovranno essere cablati in seguito.
- [Verifica le connessioni](../Checking/) dopo modifiche importanti. In Desktop, [esegui il controllo delle regole di progetto](../Design-Rules-Check/) per individuare i nuovi pin scollegati.
