---
layout: default
---
# Modèles SPICE fournis
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[Trouver et associer des modèles SPICE avec AI](../AI-Assistant/#find-or-attach-a-spice-model)

Lors de la préparation d’un circuit pour la simulation, demandez à l’assistant TinyCAD d’associer les composants de votre conception aux modèles SPICE fournis. Il peut vérifier la correspondance des broches et associer les modèles à vos symboles. Demandez-lui de signaler les composants auxquels il manque encore un modèle.

</aside>

TinyCAD comprend un catalogue hors ligne de modèles SPICE. Utilisez un modèle fourni pour simuler un composant avec ngspice, comparer des composants candidats ou démarrer un modèle Custom à partir d’une définition connue comme fonctionnelle. Les modèles sont disponibles dans TinyCAD Web et dans l’application de bureau. Le sélecteur s’exécute localement une fois l’application chargée.

## Commencer avec un symbole modélisé
{: #start-with-a-modelled-symbol}

Ouvrez **Standard → SPICE essentials** dans le panneau latéral, ou utilisez **Simulation → SPICE components** dans la barre d’outils. Choisissez **More…** pour parcourir la bibliothèque complète de symboles. Les 29 symboles SPICE essentials possèdent tous un modèle fourni et une correspondance de broches prédéfinie. La plupart utilisent un modèle **TinyCAD Basic**. Le LM358 et le LM324 utilisent des modèles de boîtier OpenJellyBean complets.

Placez un symbole, sélectionnez-le dans le dessin et ouvrez **SPICE** dans le panneau inférieur **Symbol**. **Bundled** affiche le modèle associé et sa source. Les champs ordinaires du symbole, tels que **Value**, **Wiper** et **Initial Voltage**, continuent de contrôler les modèles TinyCAD Basic qui utilisent ces champs. Par exemple, réglez **Value** d’une résistance sur `10k` pour simuler 10 kΩ avec son modèle **Ideal resistor** par défaut.

![L’onglet SPICE du symbole placé indique que Bundled est sélectionné et propose des liens vers le modèle TinyCAD Basic de LED jaune.](/v4/Images/simulation/bundled-spice-properties.png)

Pour essayer cela dans un circuit complet, choisissez **Open Example → SPICE tutorial → divider** et sélectionnez l’une des résistances. Son onglet **SPICE** affiche le lien **Ideal resistor**. Modifiez la valeur de la résistance, puis relancez la configuration Operating Point de l’exemple. Le résultat conservé représente le circuit avant votre modification.

## Choisir et associer un modèle
{: #choose-and-attach-a-model}

1. Ouvrez l’onglet **SPICE** du symbole. Sélectionnez **Bundled**, puis **Find SPICE model…**.
2. Saisissez un numéro de pièce, un alias, un identifiant de modèle ou une famille de composants. Effacez le champ de recherche pour afficher les choix disponibles pour ce symbole.
3. Sélectionnez une ligne. Les détails sous le tableau indiquent la description du modèle, sa source, l’ordre des bornes et les éventuels paramètres réglables. Développez **View SPICE definition** pour afficher le modèle d’instance et les cartes de modèle ou sous-circuits qu’il utilise. Sélectionnez le lien de la source pour accéder à la définition d’origine ou à l’archive amont et au nom du fichier qu’elle contient.
4. Vérifiez la correspondance des broches et définissez les éventuelles substitutions de paramètres. Choisissez **Select SPICE model**. Dans un dessin, cela modifie le placement sélectionné et l’opération peut être annulée.

![Boîte de dialogue Find SPICE model pour une LED jaune. Le modèle circsim sélectionné affiche sa source et les numéros vérifiés des broches d’anode et de cathode.](/v4/Images/simulation/bundled-spice-picker.png)

La liste **SPICE essentials symbols** n’affiche que les modèles dont la correspondance est vérifiée pour la disposition des broches du symbole concerné. Certains symboles n’ont que le modèle Basic par défaut. Par exemple, une LED jaune propose son modèle Basic et le modèle circsim pour LED jaune. Un transistor NPN standard peut utiliser le modèle générique ou une solution de remplacement telle que `2N3904_OJ` d’OpenJellyBean, avec le collecteur, la base et l’émetteur déjà associés aux broches 3, 1 et 2.

Les **autres symboles**, y compris les placements anciens sans identité de bibliothèque, peuvent parcourir le catalogue complet correspondant à leur édition. Examinez les correspondances suggérées et sélectionnez une broche physique distincte pour chaque borne du modèle. Incluez les broches d’alimentation, même lorsqu’elles sont masquées sur le schéma. Utilisez le brochage vérifié du boîtier du symbole et l’ordre des bornes du modèle. Laissez hors de la correspondance les broches physiques omises par le modèle. Un symbole temporaire dont le nombre ou la fonction des broches est incorrect doit être corrigé avant de pouvoir représenter le composant.

![Correspondance manuelle des broches pour un symbole 741 dans une bibliothèque personnalisée, les cinq bornes circsim LM741 étant associées aux broches physiques 3, 2, 6, 7 et 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

L’exemple associe le modèle circsim `LM741` à un symbole 741 à l’aide des broches 3 (non-inverseuse), 2 (inverseuse), 6 (sortie), 7 (alimentation positive) et 4 (alimentation négative). Le modèle omet les broches de réglage du décalage. Pour un symbole de bibliothèque multiparti, TinyCAD propose les numéros de broches communs aux parties qui utiliseront le modèle. Choisissez un modèle de boîtier complet lorsque votre symbole et votre simulation nécessitent le boîtier complet.

Si le sélecteur affiche **No models match this search**, effacez la recherche ou essayez un terme plus général. Un symbole étiqueté peut ne proposer que ses choix vérifiés. Pour utiliser un autre modèle, vérifiez le brochage du composant et utilisez un [symbole de bibliothèque personnalisé](../Custom-symbol-libraries/) adapté ou une définition Custom.

## Choisir le niveau de détail approprié
{: #choose-the-right-level-of-detail}

| Ce que vous souhaitez étudier | Modèle par lequel commencer |
| --- | --- |
| Vérifier un diviseur, une constante de temps RC ou le comportement de base d’un circuit | Utilisez TinyCAD Basic. Les modèles idéaux sont utiles lorsque les parasites et les tolérances ne font pas partie de la question. |
| Étudier la polarisation, le gain, la tension directe d’une diode ou la commutation avec un composant particulier | Recherchez la référence exacte ou un équivalent documenté. Examinez la description et les hypothèses du modèle pour votre tension, courant, température et fréquence. |
| Étudier un substitut lorsqu’aucun modèle exact n’est disponible | Utilisez un candidat documenté interchangeable ou un modèle générique de la famille de composants. Vérifiez séparément les fonctions des broches du boîtier, la polarité de l’alimentation et les limites de fonctionnement. Indiquez les comportements que vous approximez. |
| Examiner une limite, comme le bruit, la plage de mode commun d’entrée, la dérive thermique ou un coin de procédé | Vérifiez si le modèle couvre explicitement cet effet. Au besoin, utilisez un modèle de fabricant ou de procédé approprié comme [définition Custom](../SPICE-output/#models-templates-and-pin-order). |

Les modèles fournis décrivent le comportement typique. Par exemple, le modèle circsim 741 représente le gain nominal, la bande passante, la vitesse de balayage, le décalage et le courant d’alimentation. Il utilise un étage d’entrée à haute impédance. Le modèle circsim de LED jaune représente le comportement électrique autour d’un ajustement à 2,10 V sous 20 mA. Le flux lumineux, les valeurs nominales du composant et le comportement dans le pire des cas nécessitent des éléments de preuve distincts.

## Définir une valeur par défaut de bibliothèque ou modifier une copie Custom
{: #set-a-library-default-or-edit-a-custom-copy}

- **Pour les placements futurs**, ouvrez une bibliothèque `.tclib` modifiable et sélectionnez le symbole. Ouvrez son onglet **SPICE** et utilisez le même sélecteur de modèles. Enregistrez la bibliothèque. La définition choisie devient celle par défaut pour les futurs placements issus de cette entrée. Les placements existants conservent leurs définitions enregistrées.
- **Pour un placement unique**, sélectionnez-le dans votre schéma et modifiez ses propriétés **SPICE**. C’est utile pour comparer côte à côte deux modèles dans le même dessin.
- **Pour modifier le texte du modèle**, sélectionnez **Custom** sur un symbole associé. TinyCAD copie le modèle d’instance et toutes les définitions nécessaires dans des champs modifiables, avec les broches associées. Pour les modèles qui comportent des définitions, la copie locale utilise des noms propres au placement afin de pouvoir fonctionner à côté de l’original fourni. Pour une résistance idéale, le modèle d’instance suffit à lui seul.

Revenir à **Bundled** restaure le modèle associé. Repassez à **Custom** pour retrouver vos modifications. Le mode sélectionné détermine la définition utilisée, et les deux réglages sont conservés après l’enregistrement et la réouverture. **Remove attached model** supprime l’association et restaure le modèle précédent, s’il a été enregistré.

Un [import SPICE KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) pris en charge apparaît sous **Custom**. Si vous souhaitez conserver cette définition importée pour de futurs placements, importez-la dans une bibliothèque modifiable et enregistrez-la.

## Exécuter, enregistrer et partager
{: #run-save-and-share}

1. Connectez les broches associées et les alimentations, y compris une connexion à la masse SPICE **0**.
2. Créez ou ouvrez une [feuille Simulation](../Simulation/), sélectionnez l’analyse dans **Setup**, puis choisissez **Run**. Les modèles fournis actifs sont résolus automatiquement. Utilisez **Setup → SPICE models** pour joindre les fichiers supplémentaires requis par un modèle Custom.
3. Ouvrez **Diagnostics → Generate circuit text** pour examiner les lignes d’instance développées et les références de modèles. Vérifiez l’ordre des broches et les réseaux d’alimentation si un résultat semble incorrect.

Les dessins conservent la révision de chaque modèle, les broches associées et les réglages de paramètres, avec une copie enregistrée de chaque pack référencé. Enregistrez le dessin pour partager le circuit et ses définitions de modèles. Les modèles XSPICE réservés à la version Desktop nécessitent toujours le moteur Desktop pour s’exécuter. **Generate Spice NetList** intègre les définitions fournies référencées à la sortie SPICE. Consultez [Modèles SPICE et sortie de netlist](../SPICE-output/#inspect-and-export-a-spice-netlist) pour les options d’exportation et la différence entre un jeu de simulation et un dessin.

## Contenu et sources du catalogue
{: #catalog-contents-and-sources}

TinyCAD Web comprend 97 modèles de catalogue. L’application de bureau ajoute trois définitions qui nécessitent XSPICE natif. Utilisez le lien figurant dans les détails de chaque modèle pour consulter sa source précise. TinyCAD fournit les avis de licence avec les packs, et ces avis sont également accessibles dans **About TinyCAD**.

| Pack | Modèles | Exemples |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Résistances, condensateurs et inductances idéaux, sources indépendantes, modèles de potentiomètre et de transformateur, semiconducteurs génériques, 741 et résonateurs |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diodes de signal et Schottky, diodes Zener, LED, canaux et boîtiers d’amplificateurs opérationnels, et potentiomètre |
| circsim | 15 | LM741, LED jaune, LM393, LM339, NE5532, NE555, optocoupleurs, régulateurs et MOSFET de puissance |
| Spice_Files | 14 | Diodes et LED génériques, pont redresseur, optocoupleurs, commutateur, relais, quartz de 16 MHz et transformateur 10:1 |
| Modèles spéciaux ngspice | 1 | Générateur de formes d’onde ICL8038 |
| Modèles spéciaux ngspice (Desktop) | 3 | Inverseur de tension LTC1044HV, régulateur LR8 et son amplificateur opérationnel auxiliaire |
| SkyWater SKY130 | 1 | Transistor PNP intégré nominal avec borne de substrat |
| GlobalFoundries GF180MCU | 3 | Condensateurs MIM nominaux de 1,0, 1,5 et 2,0 fF/µm² |
| IHP SG13G2 | 1 | Transistor PNP intégré pnpMPA nominal |

Les entrées de fonderie sont des modèles nominaux sélectionnés. Les kits de procédé complets fournissent des arborescences de modèles distinctes, des coins et une configuration du simulateur. Consultez la [référence du catalogue](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) pour l’inventaire des sources, les licences et les solutions de remplacement vérifiées pour SPICE essentials.

## Demander l’aide de l’assistant IA Desktop
{: #ask-the-desktop-ai-assistant}

Lorsque vous demandez explicitement de l’aide pour SPICE, l’[assistant IA Desktop](../AI-Assistant/) peut rechercher dans le catalogue local, examiner le texte et les sources des modèles et vérifier leur correspondance avec votre symbole. Il peut associer un modèle à un composant placé ou enregistrer un modèle comme valeur par défaut lors de l’ajout d’un nouveau composant de bibliothèque. Il demande confirmation avant de remplacer un modèle Custom existant. Pour les tâches ordinaires sur les schémas ou les symboles, il conserve les valeurs par défaut fournies.

Pour une comparaison en lecture seule, essayez : « Trouve un modèle SPICE fourni pour Q1. Compare l’ordre de ses bornes et ses limites à ceux du composant prévu. Ne modifie pas le dessin. »

Pour demander une modification, essayez : « Associe le modèle 2N3904 fourni à Q1 après avoir vérifié sa correspondance avec les broches physiques. Montre-moi la source et les hypothèses éventuelles. »
