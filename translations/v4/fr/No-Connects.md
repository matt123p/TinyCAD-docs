---
layout: default
---
# Marquer les broches inutilisées
{: #mark-unused-pins}

Les marqueurs de non-connexion indiquent qu’une broche est volontairement laissée sans connexion.

Utilisez-les lorsqu’une broche de symbole n’est pas utilisée dans votre conception, mais que vous souhaitez le signaler clairement à toute personne consultant le schéma ainsi qu’au vérificateur des règles de conception.

## À quoi servent les marqueurs de non-connexion
{: #what-no-connects-are-for}

- documenter les broches inutilisées intentionnellement,
- réduire les ambiguïtés lors de la vérification,
- éviter les avertissements/erreurs du DRC pour les broches laissées ouvertes par conception.

Les exemples courants incluent les entrées logiques inutilisées, les canaux d’ampli-op de réserve ou les broches de connecteur inutilisées.

## Comment placer des marqueurs de non-connexion
{: #how-to-place-no-connects}

1. Sélectionnez l’outil No Connect (No Connect tool).
2. Placez le marqueur directement sur la broche inutilisée (ou sur le point destiné à rester ouvert).
3. Répétez l’opération pour chaque broche volontairement laissée sans connexion.

Les marqueurs de non-connexion sont de simples marqueurs : ils peuvent être déplacés ou supprimés après leur placement, mais ne peuvent pas être modifiés autrement.

## Bonnes pratiques
{: #best-practices}

- Utilisez systématiquement des marqueurs de non-connexion sur toutes les broches volontairement laissées ouvertes.
- Ne placez pas de marqueurs de non-connexion sur des broches qui devront être câblées ultérieurement.
- [Vérifiez les connexions](../Checking/) après les modifications importantes. Dans Desktop, [exécutez la vérification des règles de conception (Design Rules Check)](../Design-Rules-Check/) pour détecter les nouvelles broches sans connexion.
