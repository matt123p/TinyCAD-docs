---
layout: default
---
# Connecter un fournisseur et gérer la confidentialité
{: #connect-a-provider-and-manage-privacy}

Ouvrez **Chat** dans la barre d’outils de TinyCAD Desktop. Avant de joindre un dessin ou une fiche technique, consultez [ce qui est envoyé au fournisseur](#settings-privacy-and-saving).

## Configurer une connexion
{: #set-up-a-connection}

### 1. Choisir un fournisseur
{: #choose-a-provider}

1. Ouvrez **Chat** dans la barre d’outils.
2. Cliquez sur **Cliquez ici pour vous connecter et utiliser l’IA** ou sur l’engrenage **Paramètres de l’IA** dans l’en-tête du panneau.
3. Dans **Étape 1 — Choisir un fournisseur**, sélectionnez un fournisseur, puis cliquez sur **Suivant**.

![Paramètres de l’IA affichant l’étape Fournisseur](../Images/ai-assistant/setup-provider.png)

Vous pouvez connecter un seul fournisseur à la fois.

| Fournisseur dans TinyCAD | Prérequis |
| --- | --- |
| **ChatGPT** | Soit un compte ChatGPT payant admissible, avec **Se connecter avec ChatGPT**, soit une clé API OpenAI, avec **Utiliser une clé API**. La connexion au compte est disponible dans l’application de bureau. |
| **Anthropic Claude** | Une clé API depuis la [console Claude](https://platform.claude.com/settings/keys), avec un accès API et une facturation pour les modèles utilisés. |
| **Google Gemini** | Une clé API depuis [Google AI Studio](https://aistudio.google.com/apikey). Certains modèles disposent d’un niveau API gratuit limité ; disponibilité et quotas s’appliquent. |
| **Compatible OpenAI** | La clé API du service, son URL de base API et un modèle prenant en charge les appels d’outils. |
| **Ollama (hébergé localement)** | Un serveur Ollama local en cours d’exécution et un modèle installé prenant en charge les outils. Les modèles locaux ne nécessitent pas de clé API. |

Un abonnement au site Web de conversation habituel d’un fournisseur ne donne pas automatiquement accès à la facturation API ni à une clé API. L’option explicite de connexion au compte ChatGPT constitue une méthode de connexion distincte. Pour Gemini, l’assistant de configuration utilise une clé API ; se connecter au stockage Google Drive de TinyCAD ne connecte pas son assistant IA.

### 2. Connecter un compte ou une clé API
{: #connect-an-account-or-api-key}

#### Utiliser un compte ChatGPT
{: #use-a-chatgpt-account}

Dans TinyCAD Desktop, choisissez **ChatGPT**, puis **Se connecter avec ChatGPT** à l’étape 2.

1. Cliquez sur **Se connecter avec ChatGPT**. Terminez la connexion dans le navigateur externe.
2. Autorisez l’utilisation de votre forfait ChatGPT lorsque cela vous est demandé. Se connecter sans autoriser l’utilisation du forfait ne suffit pas pour envoyer des requêtes à l’IA.
3. Revenez à TinyCAD et choisissez un modèle lorsque l’assistant passe à l’étape 3.

Si un compte est mémorisé, l’écran propose **Continuer en tant que …** ou **Se connecter avec un autre compte**. TinyCAD ne conserve qu’un compte à la fois. Après la connexion, **Forfait ChatGPT utilisé** et **Gérer l’utilisation** s’affichent au-dessus de la zone de message. Le message affiché lors de la première utilisation précise que les requêtes utilisent le quota de votre forfait ou les crédits disponibles.

![Paramètres de l’IA de bureau proposant Se connecter avec ChatGPT ou Utiliser une clé API](../Images/ai-assistant/setup-chatgpt-desktop.png)

La connexion à ChatGPT nécessite un compte payant admissible ; les limites du compte, de l’espace de travail et de l’application s’appliquent toujours. En cas de refus d’une requête, le système ne bascule pas silencieusement vers la facturation par clé API. Consultez la [documentation OpenAI sur la connexion avec ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source) pour la connexion via un forfait de compte.

#### Utiliser une clé API
{: #use-an-api-key}

1. Créez une clé à l’aide du lien du fournisseur affiché à l’étape 2. Vérifiez que le projet ou le compte a accès aux modèles que vous comptez utiliser.
2. Pour **ChatGPT**, sélectionnez **Utiliser une clé API**. Les autres fournisseurs hébergés affichent directement leur page de saisie de clé.
3. Collez la clé dans **Clé API**. Elle est masquée ; **Afficher la clé API** la révèle pendant la saisie, si nécessaire.
4. Pour **Compatible OpenAI**, saisissez également l’**URL de base API** du service.
5. Cliquez sur **Suivant**. TinyCAD vérifie la connexion et récupère automatiquement les modèles disponibles.

![Saisie de la clé API ChatGPT avec un champ de clé masqué et des instructions du fournisseur](../Images/ai-assistant/setup-api-key.png)

Si un point de terminaison ne peut pas répertorier les modèles, TinyCAD demande un **ID de modèle** à l’étape 2. Saisissez l’identifiant exact du fournisseur et cliquez de nouveau sur **Suivant** ; un court message de salutation permet de le vérifier. Ces vérifications peuvent consommer le quota du fournisseur. En cas d’échec de connexion, l’assistant reste à l’étape 2 et affiche l’erreur.

Pour Gemini, créez ou sélectionnez un projet dans Google AI Studio et copiez sa clé API dans TinyCAD. La [page de tarification de l’API Gemini de Google](https://ai.google.dev/gemini-api/docs/pricing) explique quels modèles et usages sont admissibles au niveau gratuit. Les modèles payants ou une utilisation plus intensive peuvent nécessiter une facturation.

![Configuration de Google Gemini avec le lien vers la clé Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Choisir un modèle et un niveau de raisonnement
{: #pick-a-model-and-thinking-level}

Après une connexion réussie, choisissez un modèle dans **Étape 3 — Choisir le modèle**, réglez **Raisonnement**, puis cliquez sur **Terminer**.

![Sélection du modèle et curseur Raisonnement à l’étape finale de la configuration](../Images/ai-assistant/setup-model.png)

La liste de modèles de cette illustration est un exemple ; votre liste dépend du fournisseur, du point de terminaison et du compte. ChatGPT affiche les modèles Sol, Luna et Astra pris en charge et renvoyés par votre connexion. Les versions les plus récentes apparaissent en premier ; les modèles plus anciens se trouvent sous **Plus de modèles**, et jusqu’à six choix récents sont mémorisés.

Choisissez un modèle prenant en charge les **outils** afin qu’il puisse examiner et modifier les documents TinyCAD. Pour interpréter des images de circuits ou des fiches techniques contenant des schémas, choisissez également un modèle prenant en charge la **vision**. Un point de terminaison général de conversation textuelle ne convient pas à toutes les tâches.

Le **Raisonnement** va de **Minimal** à **Maximal**, avec **Moyen** comme valeur initiale. Les niveaux disponibles dépendent du fournisseur. Des réglages plus élevés peuvent prendre plus de temps et consommer davantage de quota ; Max correspond au réglage le plus élevé pris en charge par le fournisseur. Vous pouvez modifier le modèle et le niveau de raisonnement entre deux réponses à l’aide de l’icône du modèle à côté de la zone de message.

### Autre possibilité : utiliser Ollama en local
{: #alternative-use-local-ollama}

1. [Installez Ollama](https://ollama.com/download) et démarrez son serveur.
2. Téléchargez un modèle prenant en charge les [appels d’outils](https://docs.ollama.com/capabilities/tool-calling), en utilisant `ollama pull MODEL_NAME` avec le nom réel du modèle. Pour les tâches impliquant des images ou des PDF, vérifiez également sa prise en charge de la vision et sa capacité de contexte.
3. À l’étape du fournisseur dans TinyCAD, choisissez **Ollama (hébergé localement)**.
4. Utilisez l’**URL de l’API Ollama**, généralement `http://localhost:11434/v1`, puis cliquez sur **Suivant** pour répertorier les modèles installés.
5. Choisissez un modèle et un niveau de raisonnement, puis cliquez sur **Terminer**.

![Configuration d’Ollama affichant l’URL de l’API locale et les indications sur l’origine du navigateur](../Images/ai-assistant/setup-ollama.png)

La connexion Ollama accepte les URL localhost/boucle locale. Pour un serveur distant, choisissez **Compatible OpenAI**. Attribuez au modèle local un contexte suffisant pour la conversation et les outils TinyCAD ; consultez la [configuration du contexte d’Ollama](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Les requêtes destinées à Ollama en local sont envoyées directement au serveur local. Pour une inférence locale, choisissez un modèle exécuté localement : les modèles cloud configurés par l’intermédiaire d’un serveur Ollama peuvent tout de même utiliser un service cloud.

Une fois la connexion établie, [essayez une petite modification sur une copie de votre dessin](../AI-Tasks/).

## Paramètres, confidentialité et enregistrement
{: #settings-privacy-and-saving}

L’engrenage **Paramètres de l’IA** affiche le fournisseur et la méthode de connexion actuels, ainsi que les commandes de modèle/de raisonnement et **Enregistrer**. Pour une connexion par clé, il propose **Effacer la clé API** ; pour un compte ChatGPT, **Se déconnecter** ; pour Ollama en local, **Déconnecter Ollama**. Déconnectez d’abord le fournisseur pour en configurer un autre. **Annuler** conserve la connexion et les paramètres enregistrés existants.

![Paramètres de l’IA pour une connexion existante par clé API](../Images/ai-assistant/connection-settings.png)

Les clés API et l’historique des conversations restent dans la mémoire de l’application ; les clés ne sont pas enregistrées avec les préférences ni les dessins. Vous devez saisir de nouveau une clé API après un rechargement ou un redémarrage. Les préférences non secrètes relatives au fournisseur, au point de terminaison, au modèle et au raisonnement peuvent être mémorisées. L’autorisation du compte ChatGPT est gérée séparément par l’environnement d’exécution local et peut être conservée après un redémarrage ; l’application de bureau utilise le chiffrement sécurisé du système d’exploitation lorsqu’il est disponible.

Pour l’IA hébergée, les messages, les pièces jointes et le contenu ou les aperçus du document demandés par ses outils sont envoyés au fournisseur sélectionné. Les connexions hébergées par clé API envoient les requêtes directement au point de terminaison choisi ; TinyCAD ne fournit pas de relais vers le fournisseur. Les services compatibles doivent autoriser l’accès du navigateur (CORS) et utilisent normalement HTTPS ; localhost fait exception. Pour un flux de travail entièrement local, utilisez un modèle Ollama local et des documents de référence locaux fournis, et évitez les recherches de symboles en ligne et les modèles cloud.

Les composants et circuits générés doivent toujours faire l’objet d’une vérification technique. Vérifiez les brochages exacts des boîtiers, les puissances nominales, la tension d’alimentation, les niveaux logiques et les limites de fonctionnement à l’aide des véritables fiches techniques. La validation structurelle de TinyCAD, les vérifications des règles de conception et les vérifications des connexions de la disposition aident à détecter les erreurs ; elles ne prouvent pas que le circuit fonctionne, ne remplacent pas la simulation et n’établissent pas que le matériel a été testé.

## Dépannage
{: #troubleshooting}

| Symptôme | Vérifications à effectuer |
| --- | --- |
| **Chat est indisponible ou absent** | Utilisez une version actuelle de TinyCAD v4. Ouvrez le dessin ou la bibliothèque souhaité(e) et cherchez Chat dans sa barre d’outils. |
| **La connexion au compte ChatGPT est indisponible** | Utilisez TinyCAD Desktop. Si votre fournisseur le permet, vous pouvez également vous connecter avec une clé API. Autorisez l’ouverture de la fenêtre de connexion externe et l’utilisation du forfait ChatGPT lors de la demande de consentement. |
| **L’étape 2 ne passe pas à la suivante** | Lisez le message d’erreur de connexion. Vérifiez la clé, l’accès aux modèles, la facturation/le quota API, l’URL du point de terminaison et la connexion Internet. TinyCAD effectue cette vérification lorsque vous cliquez sur Suivant. |
| **Aucun modèle ne s’affiche** | Vérifiez l’accès auprès du fournisseur. Pour les points de terminaison qui ne permettent pas de découvrir les modèles, saisissez l’ID de modèle demandé. Installez un modèle compatible avec les outils avant de connecter Ollama. |
| **Impossible de se connecter à Ollama en local** | Démarrez le serveur, vérifiez l’URL de l’API locale, autorisez l’origine exacte de TinyCAD dans OLLAMA_ORIGINS, redémarrez Ollama et autorisez l’accès du navigateur au réseau local si cela vous est demandé. |
| **L’assistant répond, mais ne peut pas modifier le dessin ni lire les images** | Vérifiez la prise en charge des outils/de la vision par le modèle. Joignez une zone lisible recadrée ou un nombre réduit de pages PDF. |
| **Un outil indique que le dessin a changé** | Demandez à l’assistant de relire l’état actuel et de réessayer. Les modifications précédemment appliquées restent annulables avec Annuler. |
| **Une réponse s’interrompt à cause d’une limite du fournisseur** | Essayez une tâche plus courte ou diminuez le niveau de raisonnement. TinyCAD peut réessayer automatiquement les réponses incomplètes ; ces tentatives peuvent consommer du quota supplémentaire. Les modifications terminées restent annulables. |

Poursuivez avec les [bibliothèques de symboles personnalisées](../Custom-symbol-libraries/), la [modification des symboles](../Editing-a-Symbol/), la [mise au propre de la disposition](../Layout-Tidy-Up/) ou la [simulation](../Simulation/).
