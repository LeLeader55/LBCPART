const http = require("http");
const puppeteer = require("puppeteer");
const VIEWPORT = { width: 1920, height: 1080 };
const fs = require("fs");
const { Console } = require("console");
const open = require("open");
const fetch = require("node-fetch");
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });
const spin = require('@bob6664569/content-spinner');
const resizeAndCenterImage = require('./crop');
const createGif  = require('./gifPro');


// ---------------- DATA -----------------------------------//
function asyncWrapper(options) {
  return new Promise((resolve, reject) => {
    const request = http.request(options, (response) => {
      let data = "";
      response.on("data", (chunk) => (data += chunk));
      response.once("end", () => resolve(JSON.parse(data))); // ! resolve promise here
    });

    request.once("error", (err) => {
      reject(err); // ! if promise is not already resolved, then we can reject it here
    });

    // request.write(data);
    request.end();
  });
}

async function asyncBasicWrapper(asyncFunction, params = null) {
  try {
    const data = await asyncFunction(params)
    return data;
  }
  catch (error) {
    return error;
  }
}


const categorie = JSON.parse(process.env.categorie);


//------------------------------------------------------------TEXTES-------------------------------------------------------------------------------------//

const Text = [
  //0 CHAUDIERE G

  `🌿 **Une Transition Écologique à {Prix Réduit|Petit Prix|Coût Symbolique} :**
   Profitez de notre offre {exceptionnelle|incroyable|exclusive} sur une chaudière  pour seulement 1 euro ! Dites adieu aux chauffages {coûteux|onéreux} au gaz et au fioul, et embrassez une alternative écologique qui vous fera {économiser|réaliser des économies} sur le long terme.

2. 💸 **Économisez sur Vos Factures Énergétiques :**
 réalisez des {économies substantielles|importantes économies} sur vos factures de chauffage. source d'énergie {durable|écologique} et {abordable|à un prix abordable}, offrant un rendement énergétique {élevé|optimal} tout en préservant l'environnement.

3. 🔥 **Confort et Performance au Rendez-vous :**
   Profitez d'un confort thermique optimal a, garantissant une {chaleur constante|température stable} et {agréable|confortable} dans votre foyer. Sa performance supérieure en fait un choix {intelligent|judicieux} pour ceux cherchant à allier confort et {responsabilité environnementale|engagement écologique}.

4. 🌍 **Contribuez à la Protection de l'Environnement :**
  vous {réduisez|diminuez} votre empreinte carbone tout en contribuant à la {préservation|sauvegarde} de notre planète. Faites partie du mouvement pour des solutions énergétiques {durables|vertes}, sans compromis sur la qualité ni sur votre portefeuille.

N'hésitez plus, cette offre {exclusive|unique} à 1 euro est une opportunité à ne pas manquer ! Transformez votre système de chauffage dès aujourd'hui et participez activement à la transition énergétique. Contactez-nous dès maintenant pour plus d'informations. 🌿💡🏡`,


  // 1 CLIM
  ` **Profitez de la Climatisation à 1€ pour un Confort Optimal dans Votre Logement !**
  
Vous rêvez d'une maison {fraîche|cool|tempérée} en été et {chaleureuse|confortable|accueillante} en hiver, mais vous hésitez à investir dans une solution de climatisation ? Ne cherchez plus ! Grâce au programme de climatisation à 1€, vous pouvez maintenant bénéficier d'un confort thermique optimal dans votre maison, quel que soit le type de chauffage que vous utilisez, que ce soit au {gaz|fioul|bois}.

**Pourquoi opter pour la climatisation à 1€ ?**

1. **Maîtrise du Budget :** Le coût de l'installation de la climatisation est souvent perçu comme un frein, mais avec notre offre à 1€, vous maîtrisez votre budget en bénéficiant d'une climatisation performante sans vous ruiner.

2. **Économies d'Énergie :** Les systèmes de climatisation modernes sont conçus pour être {écoénergétiques|économiques|verts}, ce qui signifie des économies substantielles sur vos factures d'énergie. Vous contribuerez ainsi à la préservation de l'environnement tout en réduisant vos dépenses.

3. **Confort Personnalisé :** Les climatiseurs modernes offrent des fonctionnalités {avancées|innovantes|modernes}, permettant de réguler la température et l'humidité de votre intérieur selon vos préférences. Vous pouvez créer un environnement idéal, que vous soyez en train de vous détendre à la maison ou de travailler.

4. **Compatibilité avec Tous les Types de Chauffage :** Que vous chauffiez votre maison au {gaz|fioul|bois}, la climatisation à 1€ peut s'intégrer parfaitement à votre système existant, assurant ainsi un confort optimal tout au long de l'année.

**Comment bénéficier de cette offre exceptionnelle ?**

Le processus est simple et rapide :
1. **Vérification de l'éligibilité :** Assurez-vous que votre logement est éligible au programme en consultant nos critères d'admissibilité.
2. **Demande de Devis :** Contactez nos {experts|professionnels} pour obtenir un devis gratuit et personnalisé en fonction de vos besoins spécifiques.
3. **Installation Professionnelle :** Une fois le devis approuvé, notre équipe de {professionnels qualifiés|spécialistes} se chargera de l'installation de votre système de climatisation.

N'attendez plus pour vivre dans un environnement confortable et agréable tout au long de l'année ! La climatisation à 1€ rend désormais ce rêve accessible à tous. 


Contactez-nous dès aujourd'hui pour en savoir plus et faire de votre domicile un havre de bien-être.

`,

  // 2 PANNEAUX
  `
Dans le contexte actuel de {transition|évolution} énergétique et de recherche de solutions durables, l'{énergie solaire|énergie du soleil} se positionne comme l'une des alternatives les plus prometteuses. Les {panneaux solaires thermiques|dispositifs thermosolaires}, en particulier, offrent une solution écologique et économique pour le chauffage des habitations. Une initiative intéressante est celle des {panneaux solaires thermiques à 1 euro|installations thermiques solaires au coût symbolique de 1€}, sous certaines conditions.

**Qu'est-ce que l'offre des Panneaux Solaires Thermiques à 1 Euro ?**

L'initiative des {panneaux solaires thermiques à 1 euro|dispositifs solaires thermiques à coût symbolique de 1€} s'inscrit dans le cadre des incitations gouvernementales visant à encourager l'adoption d'{énergies renouvelables|sources d'énergie propres}. Ces panneaux solaires sont proposés à un coût symbolique pour les propriétaires, à condition que leur système de chauffage fonctionne avec une installation hydraulique.

**Fonctionnement des Panneaux Solaires Thermiques :**

Les {panneaux solaires thermiques|dispositifs thermosolaires} utilisent l'énergie du soleil pour chauffer un fluide caloporteur, généralement de l'eau, qui circule dans un système hydraulique. Ce fluide chauffé est ensuite utilisé pour alimenter le chauffage de l'habitation, réduisant ainsi la dépendance aux {énergies fossiles|sources d'énergie non renouvelables} et contribuant à la diminution des émissions de gaz à effet de serre.

**Conditions d'Éligibilité :**

Pour bénéficier de l'offre des {panneaux solaires thermiques à 1 euro|installations thermiques solaires à coût symbolique de 1€}, les propriétaires doivent répondre à certaines conditions. La principale exigence est d'avoir un système de chauffage fonctionnant à l'aide d'une installation hydraulique. Cette condition vise à maximiser l'efficacité du système solaire thermique en intégrant harmonieusement la technologie solaire avec le système de chauffage existant.

**Avantages de l'Initiative :**

Cette offre présente plusieurs avantages. Tout d'abord, elle permet de réduire significativement la facture énergétique en exploitant une source d'énergie propre et gratuite. Ensuite, elle contribue à la lutte contre le changement climatique en diminuant l'empreinte carbone des habitations. Enfin, en rendant les {panneaux solaires|dispositifs solaires} accessibles à un coût symbolique, l'initiative encourage une adoption plus large des énergies renouvelables.

En conclusion, les {panneaux solaires thermiques à 1 euro|dispositifs thermosolaires au coût symbolique de 1€} offrent une opportunité unique aux propriétaires équipés d'un système de chauffage hydraulique de faire un pas concret vers une maison plus écologique et économique. Cette initiative témoigne de l'engagement croissant en faveur des {énergies renouvelables|sources d'énergie durables}, positionnant le solaire thermique comme un choix viable et abordable pour tous.

`,
  //3
  `
  Éclairage LED pris en charge à {100%|la totalité} grâce aux CEE.

POUR {BÂTIMENT|STRUCTURE} AGRICOLE / INDUSTRIELLE / COLLECTIVITÉS ...

Remplacez votre système d'éclairage actuel {obsolète|démodé|vieillissant} ou énergivore par des solutions LED performantes offrant un meilleur confort d'éclairage.

La Livraison est également {TOTALEMENT|complètement|entièrement} prise en charge sur l'ensemble du territoire français !

Cela s'applique à {différents|divers|variés} types de luminaires comme les néons, lampadaires, ampoules, lustres, appliques, halogènes, candélabres, tubes, et autres.

MATÉRIEL {GARANTI|certifié} 5 ANS Norme NF-EN-13201

N'hésitez pas à nous contacter
  
  -----------------------------------------------------------------------------------------------------------------------------



`,
  //4 MPA

  `**Facilitez votre quotidien avec la Douche PMR à 1€ pour les Seniors de plus de 70 ans aux revenus modestes !**

**Pourquoi opter pour notre offre de Douche PMR à 1€ :**

1. **Sécurité Accrue :** Les douches PMR sont conçues pour garantir la sécurité des utilisateurs. Elles disposent de barres de maintien, d'un siège intégré et d'un accès aisé, offrant une expérience de douche sans tracas.

2. **Accessibilité Financière :** Nous comprenons les contraintes budgétaires auxquelles de nombreux seniors sont confrontés. C'est pourquoi nous proposons cette offre exceptionnelle à seulement 1€ pour les personnes de plus de 70 ans ayant des revenus modestes, afin de rendre ces installations cruciales plus accessibles.

3. **Confort Personnalisé :** Nos douches PMR sont non seulement fonctionnelles mais également conçues pour offrir un confort optimal. Les commandes simples, la hauteur ajustable et d'autres fonctionnalités personnalisables garantissent une expérience de douche adaptée à vos besoins spécifiques.

**Comment bénéficier de cette offre :**

1. **Vérifiez votre Éligibilité :** Pour profiter de cette offre spéciale, vous devez être âgé de plus de 70 ans et disposer de revenus modestes. Contactez-nous pour en savoir plus sur les critères d'éligibilité.

2. **Demande Simple :** Notre processus de demande est simple et sans tracas. Remplissez le formulaire de demande disponible sur notre site web ou contactez notre équipe dédiée pour obtenir de l'aide.

3. **Installation Professionnelle :** Une fois votre demande approuvée, notre équipe professionnelle s'occupera de l'installation de votre nouvelle douche PMR. Nous nous assurerons que tout est en ordre pour vous offrir une solution pratique et sécurisée.

`,

  //5
  `Poêle à Granulés Avant-gardiste à 1€ pour une Chaleur Confortable et Économique !**

- Cette {technologie futuriste époustouflante|joyau d'inventivité|véritable prouesse d'ingénierie} fusionne de manière magistrale avec divers systèmes de chauffage hydrauliques, qu'il s'agisse de {fioul innovant|carburant novateur}, de gaz, de bois ou d'une PAC.
- Avez-vous une envie irrésistible de vérifier votre éligibilité ? Entrez immédiatement en contact avec nous pour explorer un univers de possibilités nouvelles et étonnantes.

Explorez notre gamme polyvalente de poêles, chacun accompagné d'un {KIT FUMISTERIE (SORTIE VENTOUSE)|ensemble fumisterie complet avec sortie en ventouse}, pour une installation sans accrocs et une transition en douceur.

Optez pour une solution idéale, se substituant avec élégance aux foyers, inserts, feux à bois ou à pellets, pour une expérience de chauffage {exceptionnellement remarquable|extraordinairement innovante}.

Ne laissez absolument pas filer l'opportunité des économies et de l'écologie ! Contactez-nous sans plus tarder pour plonger dans les avantages de notre poêle à granulés à 1€

`,
  //6 PAC

  `♻️ {Système de Chauffage et Eau Chaude Sanitaire|Dispositif de Chauffage et Approvisionnement en Eau Chaude}

NON ÉLIGIBLE :

❌ {Demeure construite après 2005|Maison érigée à compter de l'an 2005}

Critères d'admission (POUR UNE PRISE EN CHARGE TOTALE - MAISON PASSOIRE) :

✔️ {Superficie de plus de 50 m2|Surface dépassant les 50 mètres carrés}
✔️ {TOUT TYPE DE SYSTÈMES DE CHAUFFAGE|CHAUFFAGES DE TOUTE NATURE}
✔️ {Isolation thermique préexistante jugée insatisfaisante|Isolation thermique insuffisante déjà en place}

Bénéficiez également de notre {programme de conseil énergétique|service de consultation pour l'efficacité énergétique} gratuit afin d'optimiser {l'efficacité de votre dispositif de chauffage|la performance de votre système de chauffage}.

Nos {experts|spécialistes} sont {disponibles|prêts} à vous {guider|assister} à chaque étape du processus, {de l'évaluation initiale|du diagnostic initial} à {la mise en œuvre|l'application} des {solutions énergétiques durables|options durables en matière d'énergie}.

Ne manquez {en aucun cas|sous aucun prétexte} cette {opportunité|chance} d'{améliorer le confort|accroître le bien-être} de votre {résidence|foyer}, tout en {contribuant|participant} à la {préservation|sauvegarde} de {l'environnement|la nature}.

Laissez-nous {vos coordonnées|votre information de contact} {sans plus tarder|maintenant même}, et {entamez|prenez} le {premier pas|début} vers {une demeure|un logement} {plus écoénergétique et économique|plus respectueuse de l'environnement et économique}.

''''''''''''''''''''''''''''`

];

const TextLEDINT = [
  `{DISPOSITIF|SUBVENTION|PRIME|TOTALEMENT} GRATUIT - {LED|ECLAIRAGE|LUMINAIRE}
        
{Éclairage LED|LED|Luminaire LED} {pris en charge à 100%|TOTALEMENT Financé|pris en charge Totalement} grâce aux CEE.

La Livraison est également TOTALEMENT prise en charge sur l'ensemble du territoire français !

CONDITIONS :
BATIMENT DE PLUS DE {2000M2|2000 metres carres}
6M SOUS {HAUTEUR|FEITAGE|PLAFOND}

{Il s'applique à différents types|Pour tous types|Toutes les sortes} de luminaires comme les néons, lampadaires, ampoules, lustres, appliques, halogènes, candélabres, tubes, et autres.

MATERIEL GARANTIE 5 ANS
Norme NF-EN-13201

N'hésitez pas à nous contacter.

IMPORTANT : Suite à une forte demande, merci de bien vouloir nous laisser vos coordonnées afin d'être rappelé au plus vite.

----
{rack | étagère}, {machine | équipement}, {outils | instruments}, {cisaille | couteau}, {moteur | propulseur}, {nettoyeur | laveur}, {presse | presse hydraulique}, {palettes | plateaux}, {fibre | matériau fibreux}, {groupe | ensemble}, {froid | système de réfrigération}, {usinage | procédé d'usinage}, {élévateur | ascenseur}, {rayonnage | étagères}, {fraiseuse | machine à fraiser}, {perceuse | foreuse}, {scierie | lieu de sciage}, {compresseur | dispositif de compression}, {interrupteur | commutateur}, {turbine | rotor}, {disques | plaques}, {cabine | habitacle}, {peinture | revêtement}, {armoire | placard}, {électrique | électrifié}, {électrogène | générateur électrique}, {robinet | valve}, {incendie | feu}, {pont | passerelle}, {tour | tour de production}, {pneu | pneumatique}, {atelier | espace de travail}, {chaudière | chaudière}, {air pulse | pulsation d'air}, {climatisation | système de climatisation}, {disjoncteur | coupe-circuit}, {porte | ouverture}, {chariot | wagon}, {container | conteneur}, {ventilateur | dispositif de ventilation}, {raboteuse | machine à raboter}, {vestiaire | salle de vestiaire}, {menuiserie | atelier de menuiserie}, {vanne | soupape}, {pvc | plastique PVC}, {tuyaux | conduites}, {inox | acier inoxydable}, {pression | force}, {aérotherme | appareil aérothermique}, {chauffage | système de chauffage}, {radiateurs | éléments radiants}, {thermostat | régulateur de température}`
];
const TextCalo = [
  `    ### {Optimisez Votre Efficacité Énergétique|Maximisez Votre Efficacité Énergétique|Améliorez Votre Performance Énergétique|Augmentez Votre Efficacité Énergétique|Optimisez Vos Rendements Énergétiques} {Sans Frais Initiaux|Sans Coûts Initiaux|Sans Dépenses Initiales|Sans Investissement Initial|Sans Frais de Démarrage}
    
    #### {Offre Spéciale pour les Secteurs Industriels, Collectivités et Tertiaires|Promotion pour les Secteurs Industriels, Collectivités et Tertiaires|Offre Exclusive pour les Secteurs Industriels, Collectivités et Tertiaires|Avantage Spécial pour les Secteurs Industriels, Collectivités et Tertiaires|Offre Unique pour les Secteurs Industriels, Collectivités et Tertiaires}
    
    ⚠️ {SECTEUR AGRICOLE NON ÉLIGIBLE, SAUF POUR LES UNITÉS DE PRODUCTION|SECTEUR AGRICOLE NON ADMISSIBLE, SAUF UNITÉS DE PRODUCTION|SECTEUR AGRICOLE EXCLU, SAUF UNITÉS DE PRODUCTION|SECTEUR AGRICOLE NON CONCERNÉ, EXCEPTÉ UNITÉS DE PRODUCTION|SECTEUR AGRICOLE INADMISSIBLE, SAUF POUR LES UNITÉS DE PRODUCTION} ⚠️
    
    #### {Réduction des Déperditions Énergétiques Jusqu'à 80%|Diminution des Pertes Énergétiques Jusqu'à 80%|Réduction des Pertes Thermiques Jusqu'à 80%|Diminution des Déperditions Thermiques Jusqu'à 80%|Baisse des Déperditions Énergétiques Jusqu'à 80%}
    
    **{Améliorez la performance énergétique de votre bâtiment avec notre service d'isolation des systèmes de chauffage et des conduits d'eau chaude|Optimisez la performance énergétique de votre bâtiment grâce à notre service d'isolation des systèmes de chauffage et des conduits d'eau chaude|Augmentez la performance énergétique de votre bâtiment avec notre service d'isolation thermique pour systèmes de chauffage et conduits d'eau chaude|Améliorez l'efficacité énergétique de votre bâtiment en isolant les systèmes de chauffage et les conduits d'eau chaude|Augmentez l'efficacité énergétique de votre bâtiment grâce à l'isolation des systèmes de chauffage et des conduits d'eau chaude}.**
    
    {Nos solutions d'isolation thermique vous offrent|Nos services d'isolation thermique vous proposent|Nos options d'isolation thermique vous garantissent|Nos dispositifs d'isolation thermique vous procurent|Nos systèmes d'isolation thermique vous assurent} :
    
    - **{Diminution des Déperditions Thermiques|Réduction des Déperditions Thermiques|Baisse des Déperditions Thermiques|Limitation des Déperditions Thermiques|Diminution des Pertes Thermiques}** : {Réduisez les pertes énergétiques jusqu'à 80%|Baissez les pertes énergétiques jusqu'à 80%|Diminuez les pertes énergétiques jusqu'à 80%|Limitez les pertes énergétiques jusqu'à 80%|Abaissez les pertes énergétiques jusqu'à 80%}.
    - **{Amélioration du Confort|Confort Amélioré|Confort Optimisé|Augmentation du Confort|Confort Accru}** : {Maintenez une température optimale dans vos installations tout au long de l'année|Assurez une température idéale dans vos installations toute l'année|Conservez une température optimale dans vos locaux toute l'année|Gardez une température confortable dans vos installations toute l'année|Soutenez une température parfaite dans vos installations tout au long de l'année}.
    - **{Durabilité et Longévité|Longévité et Durabilité|Robustesse et Longévité|Solidité et Durabilité|Résistance et Longévité}** : {Prolongez la durée de vie de vos équipements de chauffage grâce à une meilleure protection thermique|Allongez la durée de vie de vos équipements de chauffage avec une protection thermique améliorée|Augmentez la longévité de vos équipements de chauffage grâce à une protection thermique supérieure|Prolongez la vie de vos systèmes de chauffage avec une isolation thermique renforcée|Étendez la durée de vie de vos appareils de chauffage grâce à une isolation thermique efficace}.
    
    #### {Bénéfices Financiers et Techniques|Avantages Financiers et Techniques|Bénéfices Économiques et Techniques|Atouts Financiers et Techniques|Gains Financiers et Techniques}
    
    - **{Subventions Disponibles|Aides Financières Disponibles|Financements Disponibles|Primes Disponibles|Subventions Accessibles}** : {Profitez des Certificats d'Économies d'Énergie (CEE) pour financer intégralement votre projet d'isolation|Bénéficiez des Certificats d'Économies d'Énergie (CEE) pour couvrir intégralement votre projet d'isolation|Utilisez les Certificats d'Économies d'Énergie (CEE) pour financer totalement votre projet d'isolation|Accédez aux Certificats d'Économies d'Énergie (CEE) pour financer votre projet d'isolation|Obtenez des Certificats d'Économies d'Énergie (CEE) pour couvrir complètement votre projet d'isolation}.
    - **{Maintenance Réduite|Entretien Réduit|Maintenance Minimisée|Entretien Minimisé|Besoin de Maintenance Réduit}** : {Moins de stress sur vos systèmes de chauffage grâce à une isolation efficace, réduisant ainsi les besoins en maintenance|Moins de pression sur vos équipements de chauffage grâce à une isolation performante, réduisant les besoins en entretien|Réduction des contraintes sur vos systèmes de chauffage avec une isolation efficace, diminuant les besoins d'entretien|Diminution des sollicitations sur vos systèmes de chauffage grâce à une isolation adéquate, réduisant les besoins de maintenance|Moins de sollicitations sur vos systèmes de chauffage grâce à une isolation optimisée, réduisant ainsi les besoins en entretien}.
    - **{Retour sur Investissement|ROI|Rendement de l'Investissement|Retour Sur Capital|Retour sur l'Investissement}** : {Réalisez des économies sur vos factures énergétiques dès la première année|Gagnez des économies sur vos factures énergétiques dès la première année|Obtenez des économies sur vos coûts énergétiques dès la première année|Économisez sur vos dépenses énergétiques dès la première année|Bénéficiez d'économies sur vos factures énergétiques dès la première année}.
    
    #### {Vérifiez Votre Éligibilité|Confirmez Votre Éligibilité|Vérifiez votre Admissibilité|Assurez Votre Éligibilité|Confirmez Votre Admissibilité}
    
    {Laissez-nous votre numéro de téléphone pour une évaluation gratuite de votre admissibilité|Envoyez-nous votre numéro de téléphone pour une évaluation gratuite de votre éligibilité|Communiquez-nous votre numéro de téléphone pour une évaluation gratuite de votre admissibilité|Donnez-nous votre numéro de téléphone pour une évaluation gratuite de votre éligibilité|Partagez votre numéro de téléphone pour une évaluation gratuite de votre admissibilité}. {Ne manquez pas cette occasion de rendre votre infrastructure plus écoénergétique et rentable|Ne ratez pas cette opportunité de rendre votre infrastructure plus écoénergétique et rentable|Ne laissez pas passer cette chance de rendre votre infrastructure plus écoénergétique et rentable|Profitez de cette opportunité pour rendre votre infrastructure plus écoénergétique et rentable|Saisissez cette occasion pour rendre votre infrastructure plus écoénergétique et rentable}.
    
    **{Contactez-nous dès aujourd'hui|Appelez-nous dès aujourd'hui|Joignez-nous dès aujourd'hui|Prenez contact avec nous dès aujourd'hui|Entrez en contact avec nous dès aujourd'hui}** pour {démarrer votre projet d'isolation thermique et bénéficier d'une efficacité énergétique améliorée sans frais initiaux|lancer votre projet d'isolation thermique et profiter d'une efficacité énergétique accrue sans coûts initiaux|initier votre projet d'isolation thermique et obtenir une meilleure efficacité énergétique sans dépenses initiales|commencer votre projet d'isolation thermique et recevoir une efficacité énergétique augmentée sans frais de départ|débuter votre projet d'isolation thermique et améliorer votre efficacité énergétique sans frais de départ}.
  
  
    `
];

//    {rack | étagère}, {machine | équipement}, {outils | instruments}, {cisaille | couteau}, {moteur | propulseur}, {nettoyeur | laveur}, {presse | presse hydraulique}, {palettes | plateaux}, {fibre | matériau fibreux}, {groupe | ensemble}, {froid | système de réfrigération}, {usinage | procédé d'usinage}, {élévateur | ascenseur}, {rayonnage | étagères}, {fraiseuse | machine à fraiser}, {perceuse | foreuse}, {scierie | lieu de sciage}, {compresseur | dispositif de compression}, {interrupteur | commutateur}, {turbine | rotor}, {disques | plaques}, {cabine | habitacle}, {peinture | revêtement}, {armoire | placard}, {électrique | électrifié}, {électrogène | générateur électrique}, {robinet | valve}, {incendie | feu}, {pont | passerelle}, {tour | tour de production}, {pneu | pneumatique}, {atelier | espace de travail}, {chaudière | chaudière}, {air pulse | pulsation d'air}, {climatisation | système de climatisation}, {disjoncteur | coupe-circuit}, {porte | ouverture}, {chariot | wagon}, {container | conteneur}, {ventilateur | dispositif de ventilation}, {raboteuse | machine à raboter}, {vestiaire | salle de vestiaire}, {menuiserie | atelier de menuiserie}, {vanne | soupape}, {pvc | plastique PVC}, {tuyaux | conduites}, {inox | acier inoxydable}, {pression | force}, {aérotherme | appareil aérothermique}, {chauffage | système de chauffage}, {radiateurs | éléments radiants}, {thermostat | régulateur de température}.
const TextLuminaire = [
  /*  `**Titre : "Révolution Lumineuse pour les Entreprises - Économisez et Éclairez Vert ! 🌟"**
  
    1. 🌿 **Éclairez Vert, Économisez Gros :**
       Embrassez l'avenir avec notre initiative de {transformation|rénovation|modernisation} lumineuse ! Équipez-vous d'éclairages extérieurs {avancés|novateurs|sophistiqués} et réalisez des {économies d'énergie considérables|réductions énergétiques importantes} allant jusqu'à {5,5 fois|cinq fois et demie} votre consommation actuelle.
    
    2. 💡 **Financement Intégral - Lumière sur l'Économie :**
       Éliminez les obstacles financiers avec notre financement complet via les Certificats d'Économies d'Énergie (CEE). Passez à des solutions {économes en énergie|efficaces sur le plan énergétique} sans tracas financier.
    
    3. 🌐 **Éligibilité Simplifiée pour une Transformation Lumineuse :**
       Préparez-vous à illuminer votre espace extérieur ! Remplacez au moins 50 luminaires extérieurs, et vous serez éligible. Nous rendons la participation facile avec une démarche simple : numéro de SIRET valide et luminaires de plus de 2 ans.
    
    4. 🚚 **Livraison Prise en Charge - La Lumière à Votre Porte :**
       Où que vous soyez en France, la livraison est intégralement prise en charge. Facilitez votre passage à une illumination plus verte sans soucis logistiques.
    
    5. 🌈 **Adapté à Tous les Environnements - Lumière Personnalisée :**
       Notre programme s'adapte à divers espaces extérieurs : parkings, espaces publics, campings, entrepôts, etc. Des {projecteurs|spots} aux lampadaires, en passant par les appliques, nous transformons chaque coin en une œuvre lumineuse économe en énergie.
    
    6. 🌍 **Objectif Lumineux pour la Durabilité :**
       Notre objectif est clair : faciliter la transition énergétique des entreprises vers des solutions d'éclairage extérieur plus durables. Nous sommes en parfaite {harmonie|concordance} avec les exigences actuelles en matière de durabilité, réduisant ainsi l'empreinte énergétique un luminaire à la fois.
    
    Passez à la lumière éco-énergétique dès aujourd'hui ! Contactez-nous pour éclairer votre entreprise avec notre initiative {exceptionnelle|précieuse|inestimable}. 🌟💚🏢`
  ,
  
  */


  `
Luminaire intégralement pris en charge pour les sociétés
  
L'initiative de {transformation|rénovation|modernisation} des systèmes d'éclairage extérieur offre une opportunité {précieuse|inestimable|exceptionnelle} aux professionnels équipés d'éclairages extérieurs. En adoptant des solutions énergétiques {avancées|novatrices|sophistiquées}, il est possible d'optimiser les installations existantes et de réaliser des {économies d'énergie considérables|importantes réductions de consommation énergétique}.

Avantages clés de la transformation :

Économies d'Énergie : Grâce au remplacement des luminaires par des équipements tels que {projecteurs|spots}, appliques murales et barres LED, les économies d'énergie peuvent atteindre jusqu'à {5,5 fois|cinq fois et demie} la consommation actuelle.

Financement Intégral : Le financement complet via les Certificats d'Économies d'Énergie (CEE) facilite la transition vers des solutions plus {économes en énergie|efficaces sur le plan énergétique}.

Conditions d'Éligibilité : Pour participer, il est nécessaire de remplacer au moins 50 luminaires extérieurs. Ce programme est exclusivement dédié aux éclairages extérieurs.

Facilité d'Accès : Assurez-vous de disposer d'un numéro de SIRET valide et d'éclairages extérieurs âgés de plus de 2 ans pour être éligible.

Livraison Prise en Charge : La livraison est prise en charge intégralement sur l'ensemble du territoire français.

Adapté à Divers Environnements :

Ce programme s'adapte à une variété d'espaces extérieurs tels que parkings, espaces publics, campings, entrepôts, etc. Il couvre différents types de luminaires, y compris les néons, lampadaires, ampoules, lustres, appliques, halogènes, candélabres, tubes, et autres.

Objectif de l'Initiative :

L'objectif principal de cette initiative est de faciliter la transition énergétique pour les entreprises, en mettant en œuvre des solutions d'éclairage extérieur plus durables. Cela s'inscrit parfaitement dans l'{accord|harmonie|alignement} avec les exigences actuelles en matière de durabilité et contribue à la réduction de l'empreinte énergétique.

---------------------------------------------------------------------------------




`
]




const keywordMaterielAgricole = [
  'Tracteur, Charrue, Semoir, Moissonneuse, Faneuse',
  `Herse, Épandeur d'engrais, Déchaumeur, Trancheuse de sol, Pulvérisateur`,
  `Épandeur de fumier, Tondeuse agricole, Enrouleur d'irrigation, Épareuse, Débroussailleuse`,
  `Arracheuse de pommes de terre, Ramasseuse-pressoir, Épandeur de lisier, Faucheuse-conditionneuse, Bineuse`,
  `Chargeur frontal, Épandeur d'engrais liquide, Désileuse, Chariot télescopique, Cueilleur de maïs`,
  `Broyeur agricole, Système GPS agricole, Fourche à fumier, Épandeur de compost, Tarière agricole`,
  `Pulvérisateur agricole, Système d'irrigation goutte-à-goutte, Dérouleur de film plastique, Râteau andaineur, Cueilleur de betteraves`,
  `Chasse-neige agricole, Trémie de semence, Scarificateur agricole, Système de guidage automatique, Pressoir à huile`,
  `Cage de contention, Épandeur à fumier liquide, Système de pesée pour animaux, Charrue à disques, Vibroculteur`,
  'Pulvérisateur automoteur, Rouleau agricole, Abatteuse forestière, Chargeur frontal télescopique, Épandeur de sel agricole',
  `Épandeur de compost, Semoir pneumatique, Arracheuse de pommes de terre automotrice, Ramasseuse de pierres, Récupérateur d'eau de pluie agricole`,
  `Épareuse forestière, Tracteur compact, Broyeur de branches agricole, Enrouleur pour tuyau d'irrigation, Tarière hydraulique`,
  `Système de guidage par satellite, Système de gestion agricole, Récolteuse de tabac, Cultivateur à dents vibrantes, Système de pesée embarqué`,
  `Épandeur d'engrais centrifuge, Système de traite automatique, Charrue réversible, Tracteur à chenilles, Faucheuse à tambour`,
  `Dérouleur de bâche agricole, Pulvérisateur électrique, Ramasseuse de balles, Système d'arrosage automatisé, Tarière thermique`,
  `Rouleau agricole Cambridge, Broyeur de paille, Cultivateur rotatif, Cueilleur à maïs automoteur, Système d'aspiration des poussières agricoles`,
  `Semoir monograine, Herse étrille, Arracheuse de betteraves automotrice, Enrouleur de câble électrique agricole, Décompacteur agricole`,
  `Bineuse mécanique, Tracteur à transmission variable, Système de pesée pour silo, Ramasseuse-chargeuse, Pulvérisateur automatisé`,
  `Tarière à bulbes, Charrue à socs, Système d'éclairage pour tracteur, Broyeur de souches agricole, Cultivateur à disques`,
  `Dérouleur de fils électriques agricole, Système de triage des grains, Épareuse hydraulique, Chariot de récolte, Épandeur d'engrais pendulaire`,
  'Destratificateur d\'air, Brasseur d\'air industriel, Machine de production, Ligne de production automatisée, Robot de soudage',
  'Système de convoyage, Presse hydraulique, Fraiseuse CNC, Tour industriel, Machine à injection plastique',
  'Compresseur d\'air, Pompe industrielle, Chaudière industrielle, Équipement de levage, Grue mobile',
  'Transpalette électrique, Rayonnage industriel, Cabine de peinture, Système de filtration, Ventilateur industriel',
  'Sécheur industriel, Refroidisseur d\'eau, Four industriel, Dépoussiéreur, Machine de découpe laser',
  'Unité de contrôle numérique, Analyseur de gaz, Capteurs industriels, Automates programmables, Réducteur mécanique',
  'Vanne industrielle, Moteur électrique, Générateur, Batterie industrielle, Chargeur de batterie',
  'Équipement de test et mesure, Outils de maintenance industrielle, Équipement de sécurité industrielle, Lunettes de protection, Casque de sécurité',
  'Gants de travail, Chaussures de sécurité, Vêtements de travail, Détecteur de métaux, Balance industrielle',
  'Table élévatrice, Plateforme de travail, Ascenseur industriel, Palan électrique, Scie circulaire industrielle',
  'Perceuse à colonne, Meuleuse industrielle, Soudeuse MIG, Poste à souder TIG, Ensemble de vissage',
  'Clé dynamométrique, Scanner 3D industriel, Imprimante 3D industrielle, Matériel de nettoyage industriel, Aspirateur industriel',
  'Nettoyeur haute pression, Produits chimiques industriels, Lubrifiants industriels, Graisses techniques, Silos de stockage',
  'Conteneur industriel, Palette industrielle, Film de palettisation, Adhésifs industriels, Tuyaux industriels',
  'Câbles électriques, Disjoncteurs industriels, Éclairage LED industriel, Indicateurs LED, Caméra thermique',
  'Système de surveillance vidéo, Alarme industrielle, Système anti-incendie, Extincteurs, Station de recharge électrique industrielle'

]
const keywordMaterielIndustriel = [
  'Destratificateur d\'air, Brasseur d\'air industriel, Machine de production, Ligne de production automatisée, Robot de soudage',
  'Système de convoyage, Presse hydraulique, Fraiseuse CNC, Tour industriel, Machine à injection plastique',
  'Compresseur d\'air, Pompe industrielle, Chaudière industrielle, Équipement de levage, Grue mobile',
  'Transpalette électrique, Rayonnage industriel, Cabine de peinture, Système de filtration, Ventilateur industriel',
  'Sécheur industriel, Refroidisseur d\'eau, Four industriel, Dépoussiéreur, Machine de découpe laser',
  'Unité de contrôle numérique, Analyseur de gaz, Capteurs industriels, Automates programmables, Réducteur mécanique',
  'Vanne industrielle, Moteur électrique, Générateur, Batterie industrielle, Chargeur de batterie',
  'Équipement de test et mesure, Outils de maintenance industrielle, Équipement de sécurité industrielle, Lunettes de protection, Casque de sécurité',
  'Gants de travail, Chaussures de sécurité, Vêtements de travail, Détecteur de métaux, Balance industrielle',
  'Table élévatrice, Plateforme de travail, Ascenseur industriel, Palan électrique, Scie circulaire industrielle',
  'Perceuse à colonne, Meuleuse industrielle, Soudeuse MIG, Poste à souder TIG, Ensemble de vissage',
  'Clé dynamométrique, Scanner 3D industriel, Imprimante 3D industrielle, Matériel de nettoyage industriel, Aspirateur industriel',
  'Nettoyeur haute pression, Produits chimiques industriels, Lubrifiants industriels, Graisses techniques, Silos de stockage',
  'Conteneur industriel, Palette industrielle, Film de palettisation, Adhésifs industriels, Tuyaux industriels',
  'Câbles électriques, Disjoncteurs industriels, Éclairage LED industriel, Indicateurs LED, Caméra thermique',
  'Transformateur industriel, Groupe électrogène, Machine de conditionnement, Étiqueteuse automatique, Palettiseur',
  'Séparateur magnétique, Machine de tri optique, Pulvérisateur industriel, Broyeur à marteaux, Mélangeur industriel',
  'Extracteur de poussière, Filtre à air, Épurateur industriel, Système de climatisation, Humidificateur industriel',
  'Sécheur à bande, Four de recuit, Réacteur chimique, Cuve de fermentation, Système de chauffage radiant',
  'Réservoir de stockage, Cuve de mélange, Pompe péristaltique, Pompe centrifuge, Agitateur industriel',
  'Émulsionneur, Homogénéisateur, Déshumidificateur, Condenseur industriel, Distillateur industriel',
  'Évaporateur, Générateur de vapeur, Autoclave industriel, Stérilisateur industriel, Purificateur d\'air',
  'Détecteur de gaz, Moniteur de qualité de l\'air, Ventilateur d\'extraction, Extracteur d\'air, Filtration HEPA',
  'Système de suppression de poussière, Nettoyeur ultrason, Détecteur de fuite, Analyseur de vibrations, Compteur de particules',
  'Étalonneur, Analyseur de spectre, Analyseur de composition, Oscilloscope industriel, Thermomètre infrarouge',
  'Caméra d\'inspection, Endoscope industriel, Débitmètre, Anémomètre, Hygromètre industriel',
  'Manomètre, Transmetteur de pression, Capteur de température, Capteur de débit, Enregistreur de données',
  'Système SCADA, Logiciel de gestion de production, Système MES, Capteur IoT, Passerelle industrielle',
  'Ordinateur industriel, Écran tactile industriel, Automate programmable, Système d\'alimentation sans interruption, Onduleur industriel',
  'Barrière immatérielle de sécurité, Rideau lumineux de sécurité, Relais de sécurité, Interrupteur de sécurité, Système d\'arrêt d\'urgence',
  'Tapis roulant industriel, Convoyeur à bande, Convoyeur à rouleaux, Convoyeur à chaîne, Convoyeur à vis',
  'Chargeur à air, Système de manutention, Système de transport pneumatique, Ventilateur axial, Ventilateur centrifuge',
  'Pompe à vide, Pompe submersible, Pompe doseuse, Pompe à membrane, Pompe à vis excentrée',
  'Échangeur de chaleur, Tour de refroidissement, Refroidisseur industriel, Chiller, Système de réfrigération',
  'Calorifuge, Isolant thermique, Isolant acoustique, Protection anticorrosion, Peinture industrielle',
  'Revêtement de sol, Plancher technique, Dalle de sol industriel, Résine époxy, Revêtement antidérapant',
  'Portail industriel, Porte rapide, Rideau métallique, Porte sectionnelle, Porte coulissante industrielle',
  'Système de stockage, Racking industriel, Système de gestion de stock, Conteneur de stockage, Chariot élévateur',
  'Transpalette manuel, Chariot de manutention, Chariot porte-palette, Diable industriel, Plateau roulant',
  'Machine d\'emballage, Ensacheuse, Fardeleuse, Bandroleuse, Cercleuse automatique',
  'Balance de précision, Pont bascule, Balance de sol, Dynamomètre, Basculante industrielle',
  'Centrale d\'aspiration, Aspirateur centralisé, Système de dépoussiérage, Filtre à poussière, Séparateur cyclone',
  'Épurateur d\'air, Système de traitement de l\'air, Extracteur de fumée, Filtre électrostatique, Purificateur d\'eau',
  'Système d\'osmose inverse, Filtration UV, Adoucisseur d\'eau, Système de déminéralisation, Filtration membranaire',
  'Système de contrôle d\'accès, Badgeuse, Tourniquet industriel, Portillon automatique, Système de vidéosurveillance',
  

];


//------------------------------------------------------------TITLES-------------------------------------------------------------------------------------//

const titleLed = [
  " Hublots pour exterieur",
  "Lumières extérieures, spots, hublots, réglettes",
  "Luminaires pour l'exterieur",
  " Spots pour exterieur",
  "Exterieur - Lampadaires LED",
  "Lampes d'exterieur",
  "Subventions - led",
  "PROJECTEUR MURAL LED",
  "HUBLOT LED FILAIRE",
  "STREET LIGHT",
  "lampe solaire - exterieur",
  "led solaire exterieur",
  "luminaire solaire exterieur",
  "luminaire solaire exterieur - detecteur de mouvement",
  "led solaire exterieur - detecteur de mouvement",
  "luminaire solaire exterieur - detecteur de mouvement",



];

const titleLEDINT = [
  "Programme Luminaires Interieur",
  "PRIMES Luminaires intérieur",
  "Subventions Luminaires Interieur",
  "Programme LED Interieur",
  "PRIMES Eclairage Interieur",
  "AIDES Eclairage Interieur",
  "Subventions LED Interieur",
  "PRIMES LED Interieur",
  "AIDES LED Interieur",
  "Financer vos LED Interieur",
  "Financer votre Eclairage Interieur",
]

const titleCalo = [
  "{Calorifugeage - Dispositif Gratuit|Calorifugeage - Programme Gratuit|Calorifugeage - Service Gratuit|Calorifugeage - Offre Gratuite|Calorifugeage - Initiative Gratuite}",
  "{Calorifugeage avec CEE - Offre Spéciale|Calorifugeage avec CEE - Promotion Spéciale|Calorifugeage avec CEE - Offre Unique|Calorifugeage avec CEE - Offre Exceptionnelle|Calorifugeage avec CEE - Avantage Spécial}",
  "{Programme d'Isolation Thermique - CEE|Programme d'Isolation Thermique - Certificat d'Économies d'Énergie|Programme d'Isolation Thermique - Aide CEE|Programme d'Isolation Thermique - Financement CEE|Programme d'Isolation Thermique - Subvention CEE}",
  "{Isolation Thermique avec Aide CEE|Isolation Thermique avec Financement CEE|Isolation Thermique avec Subvention CEE|Isolation Thermique avec Certificat d'Économies d'Énergie|Isolation Thermique avec Aide Énergétique}",
  "{Aide Énergétique pour le Calorifugeage|Aide Financière pour le Calorifugeage|Subvention Énergétique pour le Calorifugeage|Financement Énergétique pour le Calorifugeage|Aide pour le Calorifugeage}",
  "{Calorifugeage - Subvention Professionnelle|Calorifugeage - Aide Professionnelle|Calorifugeage - Financement Professionnel|Calorifugeage - Support Professionnel|Calorifugeage - Subvention pour Professionnels}",
  "{Subvention CEE pour l'Isolation Thermique Hydraulique|Aide CEE pour l'Isolation Thermique Hydraulique|Financement CEE pour l'Isolation Thermique Hydraulique|Support CEE pour l'Isolation Thermique Hydraulique|Subvention pour l'Isolation Thermique Hydraulique avec CEE}",
  "{CEE pour l'Isolation Thermique|Certificat d'Économies d'Énergie pour l'Isolation Thermique|Aide CEE pour l'Isolation Thermique|Subvention CEE pour l'Isolation Thermique|Financement CEE pour l'Isolation Thermique}",
  "{Calorifugeage Optimisé avec CEE|Calorifugeage Efficace avec CEE|Calorifugeage Amélioré avec CEE|Calorifugeage Performant avec CEE|Calorifugeage avec Optimisation CEE}",
  "{Calorifugeage Éligible CEE|Calorifugeage Admissible CEE|Calorifugeage Recevant CEE|Calorifugeage Bénéficiant de CEE|Calorifugeage avec Certificat d'Économies d'Énergie}",
  "{Isolation Thermique des Réseaux Hydrauliques|Isolation Thermique pour Réseaux Hydrauliques|Isolation des Réseaux Hydrauliques|Isolation des Systèmes Hydrauliques|Isolation des Conduits Hydrauliques}",
  "{Dispositif d'Isolation Thermique pour Réseaux Hydrauliques|Programme d'Isolation Thermique pour Réseaux Hydrauliques|Service d'Isolation Thermique pour Réseaux Hydrauliques|Solution d'Isolation Thermique pour Réseaux Hydrauliques|Aide pour l'Isolation Thermique des Réseaux Hydrauliques}",
  "{Solutions de Calorifugeage - CEE Inclus|Solutions de Calorifugeage avec CEE|Options de Calorifugeage - CEE Compris|Programmes de Calorifugeage - CEE Inclus|Services de Calorifugeage - CEE Inclus}",
  "{Isolation Énergétique des Conduits - CEE|Isolation Énergétique des Réseaux - CEE|Isolation Thermique des Conduits - CEE|Isolation des Conduits - CEE|Isolation des Réseaux Hydrauliques - CEE}",
  "{Calorifugeage Professionnel - Aide CEE|Calorifugeage Professionnel avec CEE|Calorifugeage pour Professionnels - Aide CEE|Calorifugeage pour Entreprises - Aide CEE|Calorifugeage Expert - Aide CEE}",
  "{Subvention pour le Calorifugeage - Secteur Pro|Aide pour le Calorifugeage - Secteur Pro|Financement pour le Calorifugeage - Secteur Pro|Support pour le Calorifugeage - Secteur Pro|Subvention pour Calorifugeage Professionnel}",
  "{Isolation Thermique CEE pour Entreprises|Isolation Thermique CEE pour Sociétés|Isolation Thermique CEE pour Professionnels|Isolation Thermique CEE pour Secteurs Pro|Isolation Thermique CEE pour Corporations}",
  "{Aide Financière pour le Calorifugeage|Aide Économique pour le Calorifugeage|Subvention Financière pour le Calorifugeage|Support Financier pour le Calorifugeage|Financement pour le Calorifugeage}",
  "{Calorifugeage Intégralement Financé|Calorifugeage Complètement Financé|Calorifugeage Totalement Financé|Calorifugeage Financièrement Couvert|Calorifugeage avec Financement Intégral}",
  "{Programme de Calorifugeage pour Collectivités|Programme de Calorifugeage pour Communes|Programme de Calorifugeage pour Administrations Locales|Programme de Calorifugeage pour Municipalités|Programme de Calorifugeage pour Structures Collectives}",
  "{Économies d'Énergie avec le Calorifugeage|Réduction Énergétique avec le Calorifugeage|Efficacité Énergétique avec le Calorifugeage|Économie de Ressources avec le Calorifugeage|Optimisation Énergétique avec le Calorifugeage}",
  "{Calorifugeage des Réseaux Hydrauliques - Subvention|Calorifugeage des Réseaux Hydrauliques - Aide|Calorifugeage des Réseaux Hydrauliques - Financement|Calorifugeage des Réseaux Hydrauliques - Support|Calorifugeage des Réseaux Hydrauliques - Assistance}",
  "{CEE et Calorifugeage - Offre Complète|CEE et Calorifugeage - Programme Complet|CEE et Calorifugeage - Service Complet|CEE et Calorifugeage - Solution Complète|CEE et Calorifugeage - Dispositif Complet}",
  "{Isolation Thermique pour Industrie - CEE|Isolation Thermique Industrielle - CEE|Isolation Thermique pour Secteur Industriel - CEE|Isolation Thermique pour Entreprises Industrielles - CEE|Isolation pour Industrie - CEE}",
  "{Calorifugeage Éco-Responsable avec CEE|Calorifugeage Durable avec CEE|Calorifugeage Respectueux de l'Environnement avec CEE|Calorifugeage Vert avec CEE|Calorifugeage Écologique avec CEE}",
  "{Subvention Isolation Thermique - Secteur Tertiaire|Aide Isolation Thermique - Secteur Tertiaire|Financement Isolation Thermique - Secteur Tertiaire|Support Isolation Thermique - Secteur Tertiaire|Assistance Isolation Thermique - Secteur Tertiaire}",
  "{Calorifugeage Hydraulique - Financement CEE|Calorifugeage Hydraulique - Aide CEE|Calorifugeage Hydraulique - Subvention CEE|Calorifugeage Hydraulique - Support CEE|Calorifugeage Hydraulique - Financement Certificat d'Économies d'Énergie}",
  "{Aide Énergétique pour l'Isolation des Conduits|Support Énergétique pour l'Isolation des Conduits|Subvention Énergétique pour l'Isolation des Conduits|Financement Énergétique pour l'Isolation des Conduits|Aide pour l'Isolation des Conduits}",
  "{Calorifugeage Financé - Programme CEE|Calorifugeage Subventionné - Programme CEE|Calorifugeage Couvert - Programme CEE|Calorifugeage avec Aide - Programme CEE|Calorifugeage avec Subvention - Programme CEE}",
  "{Solutions d'Isolation Thermique avec Aide CEE|Solutions d'Isolation Thermique avec Financement CEE|Solutions d'Isolation Thermique avec Subvention CEE|Solutions d'Isolation Thermique avec Certificat d'Économies d'Énergie|Solutions d'Isolation Thermique avec Aide Énergétique}",
  "{Calorifugeage - Réduction des Pertes Énergétiques|Calorifugeage - Diminution des Pertes Énergétiques|Calorifugeage - Limitation des Pertes Énergétiques|Calorifugeage - Réduction des Déperditions Énergétiques|Calorifugeage - Baisse des Pertes Énergétiques}",

]



// ------ PAC ----//


//------------------------------------------------------------TITLES-------------------------------------------------------------------------------------//




function asyncWrapper(options) {
  return new Promise((resolve, reject) => {
    const request = http.request(options, (response) => {
      let data = "";
      response.on("data", (chunk) => (data += chunk));
      response.once("end", () => resolve(JSON.parse(data))); // ! resolve promise here
    });

    request.once("error", (err) => {
      reject(err); // ! if promise is not already resolved, then we can reject it here
    });

    // request.write(data);
    request.end();
  });
}

async function changeHypeIP() {
  try {
    const response = await axios.get(
      "https://api.hypeproxy.io/Utils/DirectRenewIp/73C8E850"
    );
    console.log("RES-IP", response);
    return response;
  } catch (error) {
    return error;
  }
}

function random(max) {
  const min = 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const optionsProfiles = {
  hostname: "127.0.0.1",
  port: 35000,
  path: "/profile/all",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
};

const optionsLaunchProfile = (browserId) => ({
  hostname: "127.0.0.1",
  port: 35000,
  // path: `/automation/launch/puppeteer/${browserId}`,
  path: `/automation/launch/puppeteer/${browserId}/cloud`,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
});

const optionsStopProfile = (browserId) => ({
  hostname: "127.0.0.1",
  port: 35000,
  // path: `/automation/launch/puppeteer/${browserId}`,
  path: `/profile/stop/${browserId}`,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
});

function sleepFor(sleepDuration) {
  var now = new Date().getTime();
  while (new Date().getTime() < now + sleepDuration) { }
}

function launchBot(puppeteerUrl, content, cities, times) {

  console.log("CONTENT POST", content);
  console.log("heure de postES", new Date().getHours)

  return new Promise(async (resolve, reject) => {



    const browserURL = puppeteerUrl;

    const browser = await puppeteer.connect({
      browserURL,
      defaultViewport: null,
    });

    const page = (await browser.pages())[0];

    await sleepFor(5000);
    var title = "";
    var texte = "";

    let loop = (puppeteerUrl, content, cities, times) => {
      console.log("TIMESSSSS", times);

      var randomPrice = 0;
      console.log(randomPrice);

      if (times === 0) {
        console.log("END");
        return resolve("finish");
      }

      (async () => {
        try {
          //SETING DATA

        
          const randomTitleLed = Math.floor(Math.random() * titleLed.length);
          const randomTitleCalo = Math.floor(Math.random() * titleCalo.length);
          const randomTexteLed = Math.floor(Math.random() * TextLuminaire.length);
          const randomTexteLedInt = Math.floor(Math.random() * TextLEDINT.length);


          function clickOnButtonContinuer() {
            return width * height;
          }


          const randomCategorie = Math.floor(Math.random() * categorie.length);
          const category = categorie[randomCategorie]


          console.log(category)

          const product = process.env.PRODUCT
          const pause = process.env.PAUSE
          console.log(pause);



          if (product.includes("LED")) {
            //let fileToUpload = `./watermark.jpg`
            title = titleLed[randomTitleLed]
            texte = spin(TextLuminaire[randomTexteLed])
            var image = `G:/Mon Drive/LBC BRICO/ledMaterielAgricole/led (${random(16)}).JPG`;
            console.log(image);
          }

          if (product.includes("LEDINT")) {
            //let fileToUpload = `./watermark.jpg`
            title = titleLEDINT[randomTexteLedInt]
            texte = spin(TextLEDINT[randomTexteLedInt])
            var image = `./imgsLedInt/ind (${random(40)}).JPG`;
            console.log(image);
          }

          if (product.includes("CALO")) {
            //let fileToUpload = `./watermark.jpg`
            title = spin(titleCalo[randomTitleCalo])
            // console.log('TextCalo[0]', TextCalo[0])

            const spinnedText = spin(TextCalo[0])
            await sleepFor(2000);

            texte = spinnedText;


            // console.log('TextCalo[0]', texte)
            var image = `G:/Mon Drive/LBC BRICO/matelas/MATELAS (${random(245)}).JPG`;
            console.log(image);
          }




          if (category.includes("Électroménager")) {
            var randomKeyWord = Math.floor(Math.random() * keywordÉlectroménager.length);
            var keyword = keywordÉlectroménager[randomKeyWord]

            var selectorEtat = '[id=react-select-5-placeholder]'
            var selectorEtatSubMenu = '[id=react-select-5-option-0]'

            var selectorTypeArticle = '[id=react-select-8-placeholder]'
            var selectorTypeArticleSubMenu = '[id=react-select-8-option-0]'

            var selectorPoids = '[id=react-select-7-placeholder]'


            console.log("categorie", "electro")
            console.log("keyword", keyword)

          }
          if (category.includes("Bricolage")) {
            var randomKeyWord = Math.floor(Math.random() * keywordBricolage.length);
            var keyword = keywordBricolage[randomKeyWord]
            var selectorEtat = '[id=react-select-4-placeholder]'
            var selectorEtatSubMenu = '[id=react-select-4-option-0]'

            var selectorTypeArticle = '[id=react-select-7-placeholder]'
            var selectorTypeArticleSubMenu = '[id=react-select-7-placeholder]'

            var selectorPoids = '[id=react-select-6-placeholder]'


            console.log("categorie", "brico")
            console.log("keyword", keyword)

          }
          if (category.includes("Jardin & Plantes")) {

            var randomKeyWord = Math.floor(Math.random() * keywordJardinage.length);
            var keyword = keywordJardinage[randomKeyWord]
            var selectorEtat = '[id=react-select-4-placeholder]'
            var selectorEtatSubMenu = '[id=react-select-4-option-0]'


            var selectorTypeArticle = '[id=react-select-7-placeholder]'
            var selectorTypeArticleSubMenu = '[id=react-select-7-placeholder]'

            var selectorPoids = '[id=react-select-6-placeholder]'

            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }
          if (category.includes("Ameublement")) {

            var randomKeyWord = Math.floor(Math.random() * keywordAmeublement.length);
            var keyword = keywordAmeublement[randomKeyWord]
            var selectorEtat = '[id=react-select-6-placeholder]'
            var selectorEtatSubMenu = '[id=react-select-4-option-0]'


            var selectorTypeArticle = '[id=react-select-9-placeholder]'
            var selectorTypeArticleSubMenu = '[id=react-select-7-placeholder]'

            var selectorPoids = '[id=react-select-8-placeholder]'

            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }
          if (category.includes("Décoration")) {

            var randomKeyWord = Math.floor(Math.random() * keywordDécoration.length);
            var keyword = keywordDécoration[randomKeyWord]
            var selectorEtat = '[id=react-select-5-placeholder]'
            var selectorEtatSubMenu = '[id=react-select-4-option-0]'


            var selectorTypeArticle = '[id=react-select-7-placeholder]'
            var selectorTypeArticleSubMenu = '[id=react-select-7-placeholder]'

            var selectorPoids = '[id=react-select-6-placeholder]'

            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }
          if (category.includes("Matériel agricole")) {

            var randomKeyWord = Math.floor(Math.random() * keywordMaterielAgricole.length);
            var keyword = keywordMaterielAgricole[randomKeyWord]


            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }

          if (category.includes("Équipements pour restaurants & hôtels")) {

            var randomKeyWord = Math.floor(Math.random() * keywordMaterielAgricole.length);
            var keyword = keywordMaterielAgricole[randomKeyWord]


            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }
          if (category.includes("Équipements industriels")) {

            var randomKeyWord = Math.floor(Math.random() * keywordMaterielAgricole.length);
            var keyword = keywordMaterielAgricole[randomKeyWord]


            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }



          // Define the image path, output directory, and output file name
          const imagePath = image; // Path to the specific image to modify
          const outputDir = './cropped_images'; // Directory to save the centered images
          const outputFileName = 'centered_image.jpg'; // Fixed output file name
          image2 = './cropped_images/centered_image.jpg';
          image = './cropped_images/positioned_image2.jpg';
          const imagePath2 = `./cropped_images/image2/img${random(2)}.jpg`; // Path to the second image to include in the GIF



          const outputFileNamegif = 'positioned_image2.jpg'; // Fixed output file name


// Call the main function from cropre.js with the specified paths
createGif(imagePath, imagePath2, outputDir, outputFileNamegif).catch(err => {
    console.error(err);
});

          const text = title; // Text to be added to the second image


          // Call the main function from cropre.js with the specified paths
        
          console.log("image path", image)

          // Call the main function from cropre.js with the specified paths
          resizeAndCenterImage(imagePath, outputDir, outputFileName).catch(err => {
            console.error(err);
          });


          //----------------------------------------------------------------------SUPRESSION CACHE-----------------------------------------------------------------------------------// 

          await sleepFor(3000);

          try {
            await page.$eval(
              'button[id="didomi-notice-agree-button"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (err) {
            console.log("NO DIDOMI NOTICE AGREE BUTTON");
          }

          await sleepFor(7000);

          console.log("Sous etape: clic dépot annonce")
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("a"))
              .filter((li) => {
                return li.innerText == "Déposer une annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
          await sleepFor(7000);

          //   await page.evaluate(() => {
          //     Array.from(document.querySelectorAll("button"))
          //       .filter((li) => {
          //         return li.innerText == "Quitter"; // filter il for specific text
          //       })
          //       .forEach((element) => {
          //         if (element) element.click(); // click on il with specific text
          //       });
          //   });
          //   await sleepFor(7000);


          //   await page.evaluate(() => {
          //     Array.from(document.querySelectorAll("a"))
          //       .filter((li) => {
          //         return li.innerText == "Déposer une annonce"; // filter il for specific text
          //       })
          //       .forEach((element) => {
          //         if (element) element.click(); // click on il with specific text
          //       });
          //   });

          //   await sleepFor(5000);
          //----------------------------------------------------------------------SUPRESSION CACHE-----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//

          console.log("Etape: Categorié + TITLE", title)


          try {
            await page.waitForSelector('input[name="subject"]');


            await page.type(
              'input[name="subject"]',
              title
            );
          } catch (error) {
            console.log('ERROR INPUT TITLE NOT FOUND')
          }

          await sleepFor(5000);

          const [buttonContinuer] = await page.$x(
            '//button[contains(., "Continuer")]'
          );

          if (buttonContinuer) {
            await buttonContinuer.click();
          }


          await sleepFor(5000);

          const [buttonChoisirAutreCategorie] = await page.$x(
            '//span[contains(., "Choisissez")]'
          );
          if (buttonChoisirAutreCategorie) {
            await buttonChoisirAutreCategorie.click();
          }

          await sleepFor(5000);

          const [buttonMaison] = await page.$x('//p[contains(., "Matériel professionnel")]');
          if (buttonMaison) {
            await buttonMaison.click();
          }
          await sleepFor(5000);
          const [buttonSousCategorie] = await page.$x(
            "//p[contains(., '" + category + "')]"
          );
          if (buttonSousCategorie) {
            await buttonSousCategorie.click();
          }



          await sleepFor(5000);
          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------DITES NOUS EN PLUS-----------------------------------------------------------------------------------//


          try {
            const [h3title] = await page.$x("//h3[contains(., 'Dites-nous en plus')]");
            if (h3title) {
              await page.$eval(
                '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
                (elem) => {
                  elem.click();
                }
              );
            }
          } catch (error) {
            console.log('ERROR INPUT TITLE NOT FOUND')
          }


          // try {
          //     await page.$eval(
          //         'button[data-qa-id="depositad-button-next-ad_params"]',
          //         (elem) => {
          //           elem.click();
          //         }
          //     );
          // } catch(error){
          //     console.log('ERROR SUBMIT NEXT DITES NOUS EN PLUS')
          // } 

          // try {
          //     await page.$eval(
          //         'div[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
          //         (elem) => {
          //           elem.click();
          //         }
          //     );
          // } catch(error){
          //     console.log('ERROR SUBMIT NEXT DITES NOUS EN PLUS')
          // } 

          //DEPOSER ANNONCE//

          //    try {
          //     console.log('CLICK NEXT BUTTON')
          //     await page.evaluate(() => {
          //         Array.from(document.querySelectorAll("button"))
          //           .filter((li) => {
          //             return li.innerText == "Continuer"; // filter il for specific text
          //           })
          //           .forEach((element) => {
          //            console.log(element)
          //             if (element) element.click(); // click on il with specific text
          //           });
          //       });
          // } catch(error){
          //     console.log('ERROR CONTINUER')
          // }



          //----------------------------------------------------------------------DITES NOS EN PLUS-----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//          await page.type(
          console.log("Etape: titres et descriptions")

          await sleepFor(8000);

          /*   await page.type(
               'textarea[id="body"]',
               // Text[5] +  keyword
               texte + keyword
             );
   */
          try {
            console.log('TYPEEEE TEXTAREA')
            await page.type(
              'textarea[name="body"]',
              //Text[1] +  keyword
              texte +  keyword
            );
          } catch (error) {
            console.log('ERROR TEXTAREA')
          }

          // await sleepFor(5000);

          // try {
          //     console.log('TYPEEEE DEPOSIT', texte)

          //     await page.type(
          //         'textarea[data-qa-id="depositad-text_body"]',
          //         //Text[1] +  keyword
          //         texte
          //         // texte + keyword
          //     );
          // } catch(error){
          //     console.log('ERROR TEXTAREA')
          // }




          await sleepFor(6000);

          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });

          await sleepFor(5000);
          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//




          //----------------------------------------------------------------------PRIX -----------------------------------------------------------------------------------//

          console.log("Etape: Prix")

          try {
            await page.type(
              'input[id="price_cents"]',
              JSON.stringify(randomPrice)
            );
          } catch (error) {
            console.log('ERROR PRICE')
          }

          try {
            await page.type(
              'input[id="price_price_cents"]',
              JSON.stringify(randomPrice)
            );
          } catch (error) {
            console.log('ERROR PRICE')
          }

          await sleepFor(6000);

          try {
            await page.$eval(
              '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT')
          }


          await sleepFor(6000);

          try {
            await page.$eval(
              'div[id="price"] button[data-qa-id="depositad-button-next-price"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT PRICE')
          }

          await sleepFor(6000);

          try {
            const [h3title] = await page.$x("//h3[contains(., 'Remise du bien')]");
            if (h3title) {
              await page.$eval(
                '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
                (elem) => {
                  elem.click();
                }
              );
            }
          } catch (error) {
            console.log('ERROR SHIPPING')
          }




          await sleepFor(6000);
          //----------------------------------------------------------------------PRIX-----------------------------------------------------------------------------------//



          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//
          console.log("Etape: photos")

          const inputUploadHandle = await page.$(
            'input[accept="image/jpeg, image/png, image/gif, image/heic, image/heif, image/tiff, image/webp"]'
          );
          let fileToUpload = image
          //    let fileToUpload = `G:/Mon Drive/LBC BRICO/MULTIPRODUITS/image (${random(100)}).PNG`;
          console.log(fileToUpload);
          try {
            await inputUploadHandle.uploadFile(fileToUpload);
          } catch (error) {
            console.log('ERROR UPLOAD FILE')
          }
          await sleepFor(15000);

          try {
            await page.$eval(
              'div[id="pictures"] button[data-qa-id="depositad-button-next-pictures"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT PICTURES')
          }



          await sleepFor(3000);

          try {
            await page.$eval(
              '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT PICTURES')
          }



          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          console.log("Etape: adresse")

          await sleepFor(5000);

          await page.focus('input[name="location"]');
          await page.click('input[name="location"]');

          await sleepFor(5000);

          const adressInput = await page.$('input[name="location"]');

          await adressInput.click({ clickCount: 3 });
          await adressInput.press("Backspace");

          await sleepFor(5000);

          await page.type(
            'input[name="location"]',
            cities[random(cities.length)].Nom_commune
          );

          await sleepFor(5000);

          // await page.click("ul > li:first-child");

          const adressButton = await page.$('input[name="location"]');

          await adressButton.press("Enter");

          await sleepFor(5000);

          try {
            await page.$eval(
              'button[data-qa-id="depositad-button-next-coordinates"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT LOCATION')
          }

          try {
            await page.$eval(
              '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT LOCATION')
          }


          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          // PHONE NUMBER//
          //SI NUMERO ALEATOIRE



          await sleepFor(6000);


          // PHONE NUMBER//
          try {
            await page.type(
              'input[id="escrow.lastname"]',
              'Myriam'
            );

            await page.type(
              'input[id="escrow.firstname"]',
              'Abel'
            );
            //DEPOSER ANNONCE//
          } catch (error) {
            console.log('ERROR CONFIRM')
          }

          await sleepFor(6000);

          try {
            await page.$eval(
              'button[data-qa-id="depositad-button-next-contact"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR CONFIRM')
          }

          try {
            await page.$eval(
              '[data-test-id="dynamic-deposit"] button[data-test-id="submit-next"]',
              (elem) => {
                elem.click();
              }
            );
          } catch (error) {
            console.log('ERROR SUBMIT NEXT')
          }

          //   await page.evaluate(() => {
          //     Array.from(document.querySelectorAll("button"))
          //       .filter((li) => {
          //         return li.innerText == "Continuer"; // filter il for specific text
          //       })
          //       .forEach((element) => {
          //         if (element) element.click(); // click on il with specific text
          //       });
          //   });


          await sleepFor(6000);


          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Déposer sans booster mon annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });

          //let randomTimeInMs = Math.random() * (10);



          // ---- ON MET l'annonce en pause --------------- //


          await sleepFor(100000);
          await page.waitForSelector('a[href="/deposer-une-annonce"]');

          await sleepFor(7000);

          await page.$eval('a[href="/deposer-une-annonce"]', (elem) => {
            elem.click();
          });



          // ---- ON MET l'annonce en pause --------------- //

          // /* 


          //  */
          //------------------------------------------------------------------DEPOSER ANNONCE---------------------------------------------//






          //await sleepFor(10000);
          if (times > 0) {
            loop(puppeteerUrl, content, cities, --times);
          }
        } catch (err) {
          console.log(`ERROR: Stop post ${times} with error :`, err);
          if (times > 0) {
            loop(puppeteerUrl, content, cities, --times);
          }
          // reject();
        }
      })();
    };
    return loop(puppeteerUrl, content, cities, times);
  });
}


let citiesJSON = fs.readFileSync("./cities.json");
let cities = JSON.parse(citiesJSON);
let promise = Promise.resolve();

async function update() {
  //(async () => {
  console.log('process.env.IP', process.env.IP)
  try {
    return await fetch(
      "https://api.hypeproxy.io/Utils/DirectRenewIp/" + process.env.IP

    );
  } catch (err) {
  }
  //})();
}


function bot(content) {
  return new Promise((resolve, reject) => {
    asyncBasicWrapper(async () => {
      // let browserId = profile.general_profile_information.browser_id;
      let browserId = content.browserId;
      console.log('CONTENT', content);

      await update();
      console.log('IP RENEW');
      await sleepFor(30000);
      // console.log('SWITCH IP');
      return asyncWrapper(optionsLaunchProfile(browserId));
    }).then(async (launchedInformations) => {
      const { puppeteerUrl } = launchedInformations;
      await sleepFor(40000);
      return await launchBot(
        puppeteerUrl,
        content,
        cities,
        content.numberOfPosts
      );
    })
      // .then(() => {
      //  let browserId = content.browserId;
      //  console.log("CLOSE BROWSER")
      // const res = asyncWrapper(optionsStopProfile(browserId));
      //  console.log('RESSS', res)
      //  await sleepFor(30000);
      //  return res;
      // })
      .then(async () => {
        console.log("BEFORE WAIT SLEEP CLOSE BROWSER")
        await sleepFor(20000);
        console.log("AFTER WAIT SLEEP CLOSE BROWSER")
        let browserId = content.browserId;
        return asyncWrapper(optionsStopProfile(browserId));
      })
      .then(() => {
        return resolve('END')
      })
      .catch(async (error) => {
        let browserId = content.browserId;
        console.log("CLOSE BROWSER", error)
        const res = asyncWrapper(optionsStopProfile(browserId));
        await sleepFor(50000);
        console.log("CLOSE BROWSER");
        return reject();
      });
  });
}

function launchBOTPRO() {
  asyncWrapper(optionsProfiles).then((accs) => {
    const randomizeAccountsOrder = accs.profileData
      .filter((profile) => profile.general_profile_information.profile_group === process.env.GROUP)
      .map(value => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
    console.log('randomizeAccountsOrder', randomizeAccountsOrder.length)
    for (let i = 0; i < randomizeAccountsOrder.length; i++) {
      promise = promise.then(() => {
        return bot({
          "nCOMPTE": "",
          "Compte": randomizeAccountsOrder[i].general_profile_information.profile_name,
          "browserId": randomizeAccountsOrder[i].general_profile_information.browser_id,
          "numberOfPosts": process.env.NB_POST,
          "price": "0"
        }).catch((err) => { console.log('ERROR BOT :', err); });
      });

    }
  })
}
launchBOTPRO(); //immediate execution

