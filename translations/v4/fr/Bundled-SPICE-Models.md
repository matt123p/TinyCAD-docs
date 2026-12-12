---
layout: default
---
# Rechercher et associer des modèles SPICE
{: #find-and-attach-spice-models}

TinyCAD inclut un catalogue hors ligne de modèles SPICE. Utilisez un modèle fourni pour simuler un composant avec ngspice, comparer des composants candidats ou démarrer un modèle personnalisé à partir d’une définition éprouvée. Les modèles sont disponibles dans TinyCAD Web et dans l’application de bureau. Le sélecteur fonctionne localement une fois l’application chargée.

<aside class="manual-ai-callout" markdown="1">

**Assistant IA · TinyCAD Desktop**

**Comparer des modèles SPICE avec l’IA**

Indiquez à l’assistant une référence de composant et un numéro de pièce. Demandez la source du modèle, l’ordre des bornes et ses limites. Comparez l’affectation proposée à la fiche technique exacte du boîtier.

**L’IA peut se tromper. Ne vous fiez pas à l’IA pour la conception de circuits critiques.**
{: .manual-ai-warning}

[Connecter l’assistant IA](../AI-Setup/)
[Rechercher et vérifier un modèle SPICE](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Commencer par un symbole avec modèle
{: #start-with-a-modelled-symbol}

Ouvrez **Standard → Éléments SPICE essentiels (SPICE essentials)** dans le panneau latéral, ou utilisez **Simulation → Composants SPICE (SPICE components)** dans la barre d’outils. Choisissez **Plus… (More…)** pour parcourir la bibliothèque complète de symboles. Les 29 symboles SPICE essentiels sont tous associés à un modèle fourni et à une affectation de broches prédéfinie. La plupart utilisent un modèle **TinyCAD Basic**. Le LM358 et le LM324 utilisent des modèles complets de boîtier OpenJellyBean.

Placez un symbole, sélectionnez-le dans le dessin, puis ouvrez **SPICE** dans le panneau inférieur **Symbole (Symbol)**. **Fourni (Bundled)** affiche le modèle associé et sa source. Les champs habituels du symbole, tels que **Valeur (Value)**, **Curseur (Wiper)** et **Tension initiale (Initial Voltage)**, continuent de piloter les modèles TinyCAD Basic qui utilisent ces champs. Par exemple, définissez la **Valeur (Value)** d’une résistance sur `10k` pour simuler 10 kΩ avec son modèle **Résistance idéale (Ideal resistor)** par défaut.

![L’onglet SPICE du symbole placé affiche « Fourni (Bundled) » sélectionné et renvoie au modèle TinyCAD Basic de LED jaune.](/v4/Images/simulation/bundled-spice-properties.png)

Pour essayer cette fonction dans un circuit complet, choisissez **Ouvrir un exemple (Open Example) → Tutoriel SPICE (SPICE tutorial) → diviseur (divider)**, puis sélectionnez l’une des résistances. Son onglet **SPICE** affiche le lien **Résistance idéale (Ideal resistor)**. Modifiez la valeur de la résistance, puis relancez la configuration Point de fonctionnement de l’exemple. Le résultat conservé représente le circuit avant votre modification.

## Choisir et associer un modèle
{: #choose-and-attach-a-model}

1. Ouvrez l’onglet **SPICE** du symbole. Sélectionnez **Fourni (Bundled)**, puis **Rechercher un modèle SPICE… (Find SPICE model…)**.
2. Saisissez un numéro de pièce, un alias, un ID de modèle ou une famille de composants. Effacez le champ de recherche pour afficher les choix disponibles pour ce symbole.
3. Sélectionnez une ligne. Les détails sous le tableau indiquent la description du modèle, sa source, l’ordre des bornes et les éventuels paramètres réglables. Développez **Afficher la définition SPICE (View SPICE definition)** pour voir le modèle d’instance et les cartes de modèle ou sous-circuits qu’il utilise. Sélectionnez le lien de source pour consulter la définition d’origine ou le nom du fichier membre dans l’archive amont.
4. Vérifiez l’affectation des broches et définissez les éventuelles substitutions de paramètres. Choisissez **Sélectionner le modèle SPICE (Select SPICE model)**. Dans un dessin, cela modifie le placement sélectionné et l’opération peut être annulée.

![Boîte de dialogue « Rechercher un modèle SPICE » pour une LED jaune. Le modèle circsim sélectionné affiche sa source et les numéros de broches vérifiés de l’anode et de la cathode.](/v4/Images/simulation/bundled-spice-picker.png)

Les **symboles SPICE essentiels** ne répertorient que les modèles dont l’affectation est vérifiée pour la disposition des broches du symbole. Certains n’ont que le modèle Basic par défaut. Par exemple, une LED jaune propose son modèle Basic et la LED jaune circsim. Un transistor NPN standard peut utiliser le modèle générique ou une solution de remplacement telle que `2N3904_OJ` d’OpenJellyBean, avec le collecteur, la base et l’émetteur déjà affectés respectivement aux broches 3, 1 et 2.

Les **autres symboles**, notamment les anciens placements dépourvus de l’identité de la bibliothèque, peuvent parcourir le catalogue complet de leur édition. Examinez les correspondances suggérées et affectez une broche physique distincte à chaque borne du modèle. Incluez les broches d’alimentation, même lorsqu’elles sont masquées sur le schéma. Utilisez le brochage vérifié du boîtier du symbole et l’ordre des bornes du modèle. Laissez hors de l’affectation les broches physiques omises par le modèle. Un symbole temporaire dont le nombre ou la fonction des broches est incorrect doit être corrigé avant de pouvoir représenter le composant.

![Affectation manuelle des broches d’un symbole 741 dans une bibliothèque personnalisée, avec les cinq bornes circsim LM741 affectées aux broches physiques 3, 2, 6, 7 et 4.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

L’exemple associe le modèle `LM741` de circsim à un symbole 741 à l’aide des broches 3 (non-inverseuse), 2 (inverseuse), 6 (sortie), 7 (alimentation positive) et 4 (alimentation négative). Le modèle ne comprend pas les broches de réglage du décalage. Pour un symbole de bibliothèque à plusieurs sections, TinyCAD propose les numéros de broche communs aux sections qui utiliseront le modèle. Choisissez un modèle complet de boîtier lorsque votre symbole et votre simulation nécessitent le boîtier complet.

Si le sélecteur affiche **Aucun modèle ne correspond à cette recherche (No models match this search)**, effacez la recherche ou essayez un terme plus général. Un symbole balisé peut ne proposer que ses choix vérifiés. Pour utiliser un autre modèle, vérifiez le brochage du composant et utilisez un [symbole de bibliothèque personnalisé](../Custom-symbol-libraries/) approprié ou une définition personnalisée.

## Choisir le bon niveau de détail
{: #choose-the-right-level-of-detail}

| Ce que vous voulez apprendre | Modèle à utiliser en premier |
| --- | --- |
| Vérifier un diviseur, une constante de temps RC ou le comportement de base d’un circuit | Utilisez TinyCAD Basic. Les modèles idéaux sont utiles lorsque les parasites et les tolérances ne sont pas concernés par la question. |
| Étudier la polarisation, le gain, la tension directe d’une diode ou la commutation avec un composant donné | Recherchez le composant exact ou un équivalent documenté. Examinez la description et les hypothèses du modèle pour votre tension, courant, température et fréquence. |
| Étudier un composant de remplacement lorsqu’aucun modèle exact n’est disponible | Utilisez un candidat de remplacement direct documenté ou un modèle générique de la famille de composants. Vérifiez séparément les fonctions des broches du boîtier, la polarité de l’alimentation et les limites de fonctionnement. Consignez les comportements que vous approchez. |
| Examiner une limite telle que le bruit, la plage de mode commun d’entrée, la dérive thermique ou un coin de procédé | Vérifiez si le modèle couvre explicitement cet effet. Au besoin, utilisez un modèle de fabricant ou de procédé approprié comme [définition personnalisée](../SPICE-output/#models-templates-and-pin-order). |

Les modèles fournis décrivent un comportement typique. Par exemple, le modèle 741 circsim représente le gain nominal, la bande passante, la vitesse de balayage, le décalage et le courant d’alimentation. Il utilise un étage d’entrée à haute impédance. Le modèle de LED jaune circsim représente le comportement électrique autour d’un ajustement à 2,10 V sous 20 mA. Le flux lumineux, les caractéristiques nominales du composant et le comportement dans le pire des cas nécessitent leurs propres éléments de preuve.

## Définir un modèle par défaut de bibliothèque ou modifier une copie personnalisée
{: #set-a-library-default-or-edit-a-custom-copy}

- **Pour les placements futurs**, ouvrez une bibliothèque `.tclib` modifiable et sélectionnez le symbole. Ouvrez son onglet **SPICE** et utilisez le même sélecteur de modèles. Enregistrez la bibliothèque. La définition choisie devient celle par défaut pour les placements futurs de cette entrée. Les placements existants conservent leurs définitions enregistrées.
- **Pour un seul placement**, sélectionnez-le sur votre schéma et modifiez ses propriétés **SPICE**. Cette option est utile pour comparer côte à côte deux modèles dans le même dessin.
- **Pour modifier le texte du modèle**, sélectionnez **Personnalisé (Custom)** sur un symbole associé. TinyCAD copie le modèle d’instance et toutes les définitions nécessaires dans des champs modifiables avec les broches affectées. Pour les modèles avec définitions, la copie locale utilise des noms propres au placement, afin de pouvoir fonctionner en parallèle de l’original fourni. Pour une résistance idéale, le modèle d’instance suffit à lui seul.

Revenir à **Fourni (Bundled)** restaure le modèle associé. Repassez à **Personnalisé (Custom)** pour retrouver vos modifications. Le mode sélectionné détermine la définition utilisée, et les deux réglages sont conservés après l’enregistrement et la réouverture. **Supprimer le modèle associé (Remove attached model)** supprime le lien et restaure le modèle précédent s’il avait été enregistré.

Un [import SPICE KiCad](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) pris en charge apparaît sous **Personnalisé (Custom)**. Pour conserver cette définition importée en vue de placements futurs, importez-la dans une bibliothèque modifiable et enregistrez-la.

## Exécuter, enregistrer et partager
{: #run-save-and-share}

1. Reliez les broches affectées et les alimentations, y compris une connexion à la masse SPICE **0**.
2. Créez ou ouvrez une [feuille de simulation](../Simulation/), sélectionnez l’analyse dans **Configuration (Setup)**, puis choisissez **Exécuter (Run)**. Les modèles fournis actifs sont résolus automatiquement. Utilisez **Configuration → Modèles SPICE (Setup → SPICE models)** pour associer les fichiers supplémentaires requis par un modèle personnalisé.
3. Ouvrez **Diagnostics → Générer le texte du circuit (Generate circuit text)** pour examiner les lignes d’instance développées et les références aux modèles. Vérifiez l’ordre des broches et les réseaux d’alimentation si un résultat semble incorrect.

Les dessins conservent la révision de chaque modèle, les broches affectées et les paramètres, ainsi qu’une copie enregistrée de chaque pack référencé. Enregistrez le dessin pour partager le circuit et ses définitions de modèles. Les modèles XSPICE réservés au Desktop nécessitent toujours le moteur Desktop pour être exécutés. **Générer la netlist Spice (Generate Spice NetList)** intègre les définitions fournies référencées dans la sortie SPICE. Consultez [Modèles SPICE et sortie de netlist](../SPICE-output/#inspect-and-export-a-spice-netlist) pour connaître les options d’exportation et la différence entre un fichier de simulation et un dessin.

## Contenu et sources du catalogue
{: #catalog-contents-and-sources}

TinyCAD Web comprend 97 modèles de catalogue. L’application de bureau ajoute trois définitions qui nécessitent XSPICE natif. Utilisez le lien figurant dans les détails de chaque modèle pour connaître sa source exacte. TinyCAD fournit les notices de licence avec les packs ; ces notices sont également disponibles dans **À propos de TinyCAD (About TinyCAD)**.

| Pack | Modèles | Exemples |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Résistances, condensateurs et inductances idéaux, sources indépendantes, modèles de potentiomètre et de transformateur, semi-conducteurs génériques, 741 et résonateurs |
| OpenJellyBean | 42 | BJT, MOSFET, JFET, diodes de signal et Schottky, diodes Zener, LED, canaux et boîtiers d’amplificateurs opérationnels, et un potentiomètre |
| circsim | 15 | LM741, LED jaune, LM393, LM339, NE5532, NE555, optocoupleurs, régulateurs et MOSFET de puissance |
| Spice_Files | 14 | Diodes et LED génériques, pont redresseur, optocoupleurs, interrupteur, relais, cristal de 16 MHz et transformateur 10:1 |
| Modèles spéciaux ngspice | 1 | Générateur de formes d’onde ICL8038 |
| Modèles spéciaux ngspice (Desktop) | 3 | Inverseur de tension LTC1044HV, régulateur LR8 et son amplificateur opérationnel auxiliaire |
| SkyWater SKY130 | 1 | Transistor PNP intégré nominal avec borne de substrat |
| GlobalFoundries GF180MCU | 3 | Condensateurs MIM nominaux de 1,0, 1,5 et 2,0 fF/µm² |
| IHP SG13G2 | 1 | Transistor PNP intégré nominal pnpMPA |

Les entrées de fonderie sont des modèles nominaux sélectionnés. Les kits de procédé complets fournissent des arborescences de modèles, des coins et une configuration de simulateur distincts. Consultez la [référence du catalogue](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) pour l’inventaire des sources, les licences et les solutions de remplacement vérifiées pour les éléments SPICE essentiels.

## Interroger l’assistant IA Desktop
{: #ask-the-desktop-ai-assistant}

Lorsque vous demandez explicitement de l’aide sur SPICE, l’[assistant IA Desktop](../AI-Assistant/) peut rechercher dans le catalogue local, examiner le texte et les sources des modèles, et vérifier l’affectation à votre symbole. Il peut associer un modèle à un composant placé ou enregistrer un modèle comme valeur par défaut lors de l’ajout d’un nouvel élément de bibliothèque. Il demande confirmation avant de remplacer un modèle personnalisé existant. Pour les opérations ordinaires sur les schémas ou les symboles, il conserve les valeurs par défaut fournies.

Pour une comparaison en lecture seule, essayez : « Trouve un modèle SPICE fourni pour Q1. Compare l’ordre de ses bornes et ses limites au composant prévu. Ne modifie pas le dessin. »

Pour demander une modification, essayez : « Associe le modèle 2N3904 fourni à Q1 après avoir vérifié l’affectation de ses broches physiques. Montre-moi la source et les éventuelles hypothèses. »
