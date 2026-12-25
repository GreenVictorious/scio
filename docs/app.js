{
const TH={
 histoire:{n:'Histoire',c:'#8a4b22',f:'#fff'},
 nature:{n:'Nature',c:'#1f6b3a',f:'#fff'},
 astro:{n:'Astronomie',c:'#0e1a40',f:'#fff'},
 physique:{n:'Physique',c:'#0b5c8a',f:'#fff'},
 ia:{n:'IA',c:'#3b3fb6',f:'#fff'},
 psycho:{n:'Psychologie',c:'#c2410c',f:'#fff'},
 philo:{n:'Philosophie',c:'#6b4e9b',f:'#fff'},
 jdr:{n:'Jeu de rôle',c:'#b3122e',f:'#fff'},
 cinema:{n:'Cinéma',c:'#e3b21c',f:'#1a1404',dk:1},
 langage:{n:'Langage',c:'#0f766e',f:'#fff'},
 art:{n:'Art',c:'#c2185b',f:'#fff'},
 medecine:{n:'Médecine',c:'#2a9d8f',f:'#fff'},
 musique:{n:'Musique',c:'#22262e',f:'#fff'},
 maths:{n:'Maths',c:'#c9e265',f:'#16200a',dk:1},
 mytho:{n:'Mythologie',c:'#2f2a6b',f:'#fff'},
 geo:{n:'Géographie',c:'#5b7f2a',f:'#fff'},
 cuisine:{n:'Cuisine',c:'#f4a3a8',f:'#2a0c10',dk:1},
 economie:{n:'Économie',c:'#4b5563',f:'#fff'},
 litterature:{n:'Littérature',c:'#7a2048',f:'#fff'},
 sport:{n:'Sport',c:'#d9480f',f:'#fff'},
 inventions:{n:'Inventions',c:'#0e7490',f:'#fff'},
 chimie:{n:'Chimie',c:'#10b981',f:'#04261b',dk:1},
 archi:{n:'Architecture',c:'#9a3412',f:'#fff'},
 jeuxvideo:{n:'Jeux vidéo',c:'#7c3aed',f:'#fff'},
 mode:{n:'Mode',c:'#d4a373',f:'#2b1a0a',dk:1},
 etiquette:{n:'Étiquette',c:'#a78bfa',f:'#1e1035',dk:1}
};
const K=[
['histoire','Cléopâtre est plus proche de nous que des pyramides','La grande pyramide date d\'environ 2560 av. J.-C. ; Cléopâtre meurt en 30 av. J.-C. Entre elles, 2 500 ans, plus qu\'entre Cléopâtre et nous. Pourquoi ça surprend : l\'Égypte des pharaons a duré 3 000 ans, et on range toute l\'Antiquité dans la même boîte. Pour Cléopâtre, les pyramides étaient déjà des ruines antiques.','Chronologie de l\'Égypte ancienne'],
['histoire','Les Vikings n\'avaient pas de casques à cornes','Aucun casque à cornes n\'a été retrouvé dans une tombe viking : le seul casque presque complet, celui de Gjermundbu, est une calotte de fer. Des cornes offriraient une prise à l\'ennemi. L\'image vient du costumier de l\'opéra de Wagner, L\'Anneau du Nibelung, en 1876, qui voulait des « barbares » spectaculaires.','Musée d\'histoire culturelle d\'Oslo'],
['histoire','La guerre la plus courte a duré moins d\'une heure','Le 27 août 1896, le sultan de Zanzibar, installé sans l\'accord britannique, refuse de partir. À l\'expiration de l\'ultimatum, la flotte britannique bombarde son palais en bois, défendu par quelques canons. Le palais brûle, le sultan fuit : 38 à 45 minutes. Une telle disproportion de forces ne laissait aucune chance.','Guerre anglo-zanzibarite, 1896'],
['histoire','Napoléon n\'était pas petit','Il mesurait 5 pieds 2 pouces… en pieds français. Or le pied du roi faisait 32,5 cm, contre 30,5 cm pour le pied anglais : 1,69 m en France, mais 1,57 m lu à l\'anglaise. Il était dans la moyenne de son époque. La caricature anglaise d\'un nabot colérique et son surnom de « petit caporal » ont fixé la légende.','Rapport d\'autopsie, 1821'],
['histoire','Oxford est plus ancienne que l\'Empire aztèque','On enseigne à Oxford dès 1096. Les Aztèques, eux, fondent Tenochtitlan en 1325 et ne dominent la région qu\'à partir de 1428, avant de tomber face à Cortés en 1521. L\'erreur vient de ce qu\'on confond l\'empire avec les très anciennes civilisations du Mexique, qui l\'avaient précédé de plusieurs millénaires.','Université d\'Oxford'],
['nature','La pieuvre a trois cœurs et du sang bleu','Son sang transporte l\'oxygène grâce à l\'hémocyanine, à base de cuivre, d\'où sa couleur bleue. Moins efficace que notre hémoglobine à fer, elle oblige à pomper fort : deux cœurs poussent le sang dans les branchies où il se recharge, le troisième l\'envoie dans le corps. Il s\'arrête quand elle nage, d\'où sa préférence pour ramper.','Biologie des céphalopodes'],
null,
null,
['nature','Le tardigrade a survécu au vide spatial','En 2007, des tardigrades déshydratés ont passé dix jours dans le vide spatial et certains se sont réveillés. Leur secret : en séchant, ils se recroquevillent, remplacent leur eau par des sucres qui figent leurs molécules comme dans du verre, et stoppent leur métabolisme. Une protéine, Dsup, protège même leur ADN des radiations.','Mission FOTON-M3'],
null,
['astro','Sur Vénus, un jour dure plus qu\'une année','Un jour, c\'est une rotation sur soi ; une année, un tour du Soleil. Vénus tourne si lentement (243 jours) qu\'elle fait le tour du Soleil (225 jours) avant d\'avoir fini un tour sur elle-même. Et elle tourne à l\'envers : le Soleil se lève à l\'ouest. Sans doute la faute des marées de son atmosphère épaisse, ou d\'un choc géant.','NASA'],
['astro','Le Soleil que tu vois a 8 minutes de retard','La lumière est rapide, 300 000 km par seconde, mais pas instantanée : pour franchir les 150 millions de km qui nous séparent du Soleil, il lui faut 8 minutes et 20 secondes. Tu vois donc le Soleil tel qu\'il était il y a 8 minutes. S\'il disparaissait, on ne s\'en apercevrait qu\'après ce délai, même par sa gravité.','Unité astronomique'],
null,
['astro','Plus d\'étoiles que de grains de sable','On compte en multipliant : environ 100 milliards d\'étoiles par galaxie, fois des centaines de milliards de galaxies, soit 10²² à 10²⁴ étoiles. Pour le sable, on divise le volume des plages et déserts par celui d\'un grain : 10¹⁸ à 10¹⁹. Les deux estimations sont grossières, mais l\'écart est si énorme que la conclusion tient.','Estimations d\'astronomes'],
['astro','Les pas d\'Armstrong sont toujours sur la Lune','Sur Terre, le vent, la pluie et le vivant effacent tout. La Lune n\'a ni air, ni eau, ni vie. Et sa poussière est faite de grains anguleux, jamais arrondis par l\'érosion, qui s\'emboîtent et gardent net le dessin de la semelle. Seuls les micrométéorites l\'usent, de l\'ordre d\'un millimètre par million d\'années.','Programme Apollo'],
null,
['physique','Tu ne touches jamais vraiment rien','Quand ta main se pose sur une table, les nuages d\'électrons de ses atomes et ceux de la table se repoussent à une distance minuscule : charges de même signe, et une règle quantique qui leur interdit d\'occuper le même état. Ce que tu ressens comme un contact, c\'est cette force de répulsion, pas de la matière qui se touche.','Électromagnétisme'],
['physique','Le verre ne coule pas avec le temps','On dit que les vitraux sont plus épais en bas parce que le verre coulerait. Faux : à température ambiante, sa viscosité est telle qu\'il faudrait bien plus que l\'âge de l\'univers. Le verre soufflé ancien sortait d\'épaisseur inégale, et les vitriers posaient le côté épais en bas, plus solide. Certains vitraux sont épais en haut.','Physique des verres'],
['physique','L\'humanité tiendrait dans un morceau de sucre','Un atome est presque entièrement vide : si le noyau avait la taille d\'une bille, l\'atome ferait celle d\'un stade, et presque toute la masse est dans le noyau. Si l\'on supprimait ce vide en tassant les noyaux les uns contre les autres, la matière des huit milliards d\'humains tiendrait dans le volume d\'un morceau de sucre.','Physique nucléaire'],
['physique','L\'eau chaude peut geler plus vite que la froide','C\'est l\'effet Mpemba, signalé en 1963 par un lycéen tanzanien. Plusieurs mécanismes peuvent jouer : l\'eau chaude s\'évapore plus, il en reste moins à geler ; elle a moins de gaz dissous ; des courants internes accélèrent ses échanges ; l\'eau froide reste plus longtemps liquide sous 0 °C. L\'effet n\'apparaît pas toujours.','Effet Mpemba'],
null,
null,
['ia','Le coup 37 qui a surpris les champions de go','En mars 2016, AlphaGo bat Lee Sedol 4 à 1. Son 37e coup de la 2e partie, sur la 5e ligne, est jugé une erreur. Mais AlphaGo a appris en jouant des millions de parties contre lui-même, sans les préjugés de la tradition : il évaluait qu\'un humain le jouerait une fois sur dix mille, et qu\'il renforçait tout son jeu.','DeepMind, match de Séoul'],
null,
['ia','Un modèle de langage lit en morceaux de mots','Les modèles de langage ne voient pas des lettres mais des « tokens » : des fragments fréquents comme « anti » ou « tion ». Lire lettre par lettre rendrait les textes trop longs ; un mot entier par unité imposerait des millions de mots rares. Comme ils ne voient pas les lettres, les compter dans un mot peut les piéger.','Tokenisation'],
null,
null,
null,
null,
null,
['philo','Le bateau de Thésée','Si l\'on remplace une à une toutes les planches d\'un navire, est-ce le même navire ? La matière a changé, mais la forme, la fonction et l\'histoire ont continué sans interruption. Et si l\'on rebâtit un bateau avec les vieilles planches, lequel est le vrai ? La même question vaut pour notre corps, dont les cellules se renouvellent.','Plutarque, Vie de Thésée'],
null,
null,
null,
null,
null,
['jdr','Le dé à 20 faces existait dans l\'Antiquité','L\'icosaèdre est un des cinq solides de Platon : 20 faces identiques, si bien que chacune a la même chance de sortir. Des dés à 20 faces en pierre ou en verre ont été retrouvés en Égypte, d\'époques ptolémaïque et romaine. Certains portent des lettres grecques : ils servaient peut-être à interroger les dieux.','Collections du Metropolitan Museum'],
null,
['jdr','La session zéro évite bien des disputes','Les disputes à table viennent souvent d\'attentes différentes : l\'un veut combattre, l\'autre explorer, un troisième ne supporte pas certains thèmes. Avant de jouer, on fixe le ton et les sujets à éviter. La carte X, proposée par John Stavropoulos, permet ensuite d\'écarter un contenu d\'un geste, sans avoir à se justifier.','Outils de sécurité en jeu de rôle'],
['jdr','« Oui, et… » : la règle des improvisateurs','Au théâtre d\'improvisation, on accepte l\'idée d\'un partenaire et on y ajoute quelque chose. Un « non » arrête l\'histoire et frustre l\'autre ; « oui, et… » la fait avancer et implique tout le monde. À la table, « oui, mais… » accepte l\'action en ajoutant une complication, plus intéressante qu\'un échec sec.','Théâtre d\'improvisation'],
['cinema','Le train des Lumière n\'a sans doute pas fait fuir la salle','On raconte que le public de L\'Arrivée d\'un train en gare de La Ciotat se serait enfui. Les témoignages d\'époque décrivent pourtant des spectateurs surpris et ravis, qui savaient assister à un spectacle. La légende naît plus tard, dans les années 1930, pour célébrer la puissance magique du cinéma, et s\'embellit à chaque récit.','Histoire du cinématographe'],
null,
['cinema','Le cri Wilhelm','Enregistré pour un western de 1951, ce cri a été réutilisé dans des centaines de films. Au départ, c\'était un bruitage d\'archives pratique et gratuit. Le monteur son Ben Burtt l\'a baptisé du nom d\'un personnage, Wilhelm, et glissé dans Star Wars par clin d\'œil. Ses collègues ont repris la blague : c\'est devenu une signature.','Distant Drums, 1951'],
['cinema','Pourquoi 24 images par seconde ?','Au temps du muet, on tournait à la manivelle, à cadence variable. Le son, lui, change de hauteur si la vitesse varie : avec le parlant, il fallait une cadence fixe. 24 images par seconde était le minimum pour un son correct sur la piste de la pellicule, tout en économisant une pellicule chère. Le compromis est resté.','Normes du cinéma sonore'],
null,
['langage','« OK » est né d\'une blague de journalistes','En 1839, des journaux de Boston s\'amusent à abréger des fautes volontaires : « oll korrect » pour « all correct » devient O.K. La mode passe, mais en 1840 la campagne du président Van Buren, surnommé « Old Kinderhook », crée des « O.K. Clubs ». Le sigle survit, et sa brièveté l\'a fait adopter dans toutes les langues.','Allen Walker Read, linguiste'],
['langage','L\'odeur de la pluie a un nom','Le pétrichor est l\'odeur de la terre sèche mouillée. Elle vient d\'huiles que les plantes libèrent pendant la sécheresse et de la géosmine, fabriquée par des bactéries du sol. Les gouttes qui frappent le sol projettent de minuscules bulles qui lancent ces molécules dans l\'air. Notre nez détecte la géosmine à l\'état de traces.','Bear et Thomas, Nature, 1964'],
['langage','Salaire vient du sel','Le latin salarium est lié à sal, le sel. Le sel était précieux : il conservait les aliments, et la via Salaria, la route du sel, menait à Rome. Mais aucun texte antique ne dit que les soldats étaient payés en sel. Le mot désignait peut-être une indemnité pour en acheter : la légende est née bien plus tard.','Étymologie latine'],
['histoire','La Grande Muraille ne se voit pas depuis l\'espace','Pour voir un objet de loin, compte sa largeur, pas sa longueur. Avec quelques mètres de large, la muraille vue de 400 km d\'altitude, c\'est un cheveu observé à plus de 3 km. Et elle a la couleur du sol qui l\'entoure. Le premier astronaute chinois, Yang Liwei, a confirmé en 2003 ne pas l\'avoir vue.','Agence spatiale chinoise, 2003'],
null,
['histoire','Il restait des mammouths au temps des pharaons','Sur le continent, les mammouths disparaissent il y a environ 10 000 ans, avec le réchauffement et la chasse. L\'île Wrangel, isolée par la montée des mers, n\'avait ni humains ni prédateurs : une petite population y a tenu jusqu\'à il y a environ 4 000 ans. La grande pyramide était déjà debout depuis plusieurs siècles.','Paléontologie arctique'],
null,
['nature','Les flamants sont roses à cause de ce qu\'ils mangent','À la naissance, les flamants sont gris. En filtrant l\'eau, ils mangent algues et petites crevettes riches en caroténoïdes, les pigments des carottes. Leur foie les transforme et les dépose dans les plumes, la peau et le jaune des œufs. Mal nourri, un flamant pâlit : les zoos ajoutent ces pigments à leur repas.','Biologie des oiseaux'],
['nature','Des corbeaux fabriquent leurs outils','Les larves sont cachées au fond de trous dans le bois, hors d\'atteinte du bec. Les corbeaux de Nouvelle-Calédonie taillent des brindilles en crochets pour les harponner, et certains assemblent plusieurs morceaux. Les jeunes apprennent en regardant les adultes, et chaque région a ses formes d\'outils, comme des traditions.','Cognition animale'],
null,
['astro','Le plus haut volcan connu est sur Mars','Olympus Mons culmine à 22 km, deux fois et demie l\'Everest. Sur Terre, les plaques bougent : un volcan glisse loin de sa source de lave et s\'éteint, puis un autre naît, comme à Hawaï. Mars n\'a pas de plaques : la lave sort au même endroit pendant des milliards d\'années et s\'empile. Sa faible gravité l\'empêche de s\'effondrer.','NASA, Mars Global Surveyor'],
['astro','Regarder le ciel, c\'est voir le passé','La lumière d\'Andromède, visible à l\'œil nu, a voyagé 2,5 millions d\'années : tu la vois telle qu\'elle était quand le genre Homo apparaissait. Plus on regarde loin, plus on remonte le temps. C\'est un outil : les télescopes observent les galaxies lointaines telles qu\'elles étaient jeunes, et reconstituent l\'histoire de l\'univers.','Distances cosmiques'],
['physique','Pourquoi le ciel est bleu, et pas violet','Les molécules d\'air, bien plus petites que la longueur d\'onde de la lumière, dévient surtout les ondes courtes : le bleu rebondit partout dans le ciel (diffusion de Rayleigh). Le violet l\'est plus encore, mais le Soleil en émet moins et nos yeux y sont peu sensibles. Au couchant, le bleu s\'est dispersé en route : reste le rouge.','Diffusion de Rayleigh'],
['physique','Un éclair est plus chaud que le Soleil','Un éclair fait passer des dizaines de milliers d\'ampères dans un canal d\'air de quelques centimètres, en quelques millionièmes de seconde. L\'air, mauvais conducteur, chauffe à 30 000 °C, cinq fois la surface du Soleil. Il se dilate si brutalement qu\'il produit une onde de choc : le tonnerre, qu\'on entend après l\'éclair.','NOAA, service météo américain'],
['physique','La banane est (un peu) radioactive','Elle contient du potassium, indispensable à nos cellules, dont une infime part (0,012 %) est du potassium 40, radioactif. Rien d\'inquiétant : ton corps régule son potassium, en manger plus ne l\'accumule pas. Ton propre corps produit ainsi environ 5 000 désintégrations par seconde. Un vol en avion irradie bien plus.','Radioactivité naturelle'],
null,
null,
['ia','L\'IA a connu des hivers','Dans les années 1970 et à la fin des années 1980, les chercheurs avaient promis traductions automatiques et machines intelligentes. Les ordinateurs étaient trop lents, les données trop rares, les systèmes trop rigides : les fonds se sont effondrés, les « hivers de l\'IA ». Le printemps actuel vient du calcul et des données.','Histoire de l\'IA'],
null,
['psycho','On se souvient du pic et de la fin','La mémoire ne garde pas le film entier, elle résume une expérience par son moment le plus intense et par sa fin, et oublie presque la durée. Kahneman l\'a montré : des patients dont l\'examen se terminait par une phase moins douloureuse en gardaient un meilleur souvenir, malgré plus de douleur au total.','Règle pic-fin, Kahneman'],
['psycho','Le test du marshmallow, revu et corrigé','Dans les années 1970, des enfants capables d\'attendre pour avoir deux friandises semblaient mieux réussir plus tard. Mais ils venaient surtout de la crèche de Stanford. En 2018, une étude sur 900 enfants variés montre un effet bien plus faible, lié au milieu : attendre est plus facile quand les promesses des adultes sont tenues.','Watts, Duncan et Quan, 2018'],
null,
null,
['philo','L\'âne de Buridan','Un âne affamé et assoiffé à égalité, entre un seau d\'eau et du foin, mourrait faute de choisir. L\'exemple attaque l\'idée que la volonté suit toujours la meilleure raison : face à deux biens égaux, elle serait bloquée. On l\'attribue à Buridan, mais l\'idée remonte à Aristote. En pratique, le hasard tranche.','Philosophie médiévale'],
['jdr','Les livres dont vous êtes le héros','En 1982, Le Sorcier de la montagne de feu propose de lire autrement : chaque paragraphe finit par des choix qui renvoient à d\'autres numéros, et les combats se règlent aux dés sur une feuille d\'aventure. Le livre devient un jeu sans meneur, en arbre, aux centaines de chemins. Le jeu de rôle en solitaire était né.','Fighting Fantasy, 1982'],
['jdr','Le jeu de rôle soigne aussi','Dans les années 1920, le psychiatre Jacob Levy Moreno invente le psychodrame : les patients rejouent des scènes de leur vie. Prendre la place d\'un autre aide à comprendre son point de vue, et répéter une situation difficile en sécurité donne de l\'assurance. Des thérapeutes utilisent aujourd\'hui le jeu de rôle sur table.','J. L. Moreno, psychodrame'],
['jdr','Quand on accusait les dés de satanisme','Dans les années 1980, aux États-Unis, des parents accusent les jeux de rôle d\'entraîner les jeunes vers l\'occultisme. Des faits divers tragiques sont attribués au jeu sans preuve, et ses démons pris pour de vraies incitations. Les enquêtes ne trouvent aucun lien : une « panique morale », qui a fait connaître le jeu.','Panique satanique, années 1980'],
['cinema','Méliès envoie le cinéma sur la Lune','En 1902, Georges Méliès réalise Le Voyage dans la Lune. Ancien illusionniste, il voit le cinéma comme une machine à illusions : arrêter la caméra fait apparaître ou disparaître un personnage, la surimpression crée des fantômes, les décors peints font le reste. Il invente ainsi les bases des effets spéciaux.','G. Méliès, 1902'],
['cinema','Hitchcock apparaît dans ses propres films','Hitchcock apparaît dans une quarantaine de ses films : il rate un bus, passe dans la rue. Au début, il faisait le figurant faute de moyens. Puis le public le guettait tant qu\'il plaça ses caméos tôt, pour ne pas distraire de l\'intrigue. Dans Lifeboat, tourné sur un canot, il figure dans une pub de journal pour un régime.','Filmographie d\'A. Hitchcock'],
null,
['langage','Barbare, c\'est « bla-bla »','Pour les Grecs, les barbaroi étaient ceux dont la langue sonnait comme « bar-bar », un charabia, comme notre « bla-bla ». Le mot désignait l\'étranger. Après les guerres contre les Perses, il devient péjoratif : celui qui ne vit pas selon les lois de la cité. Appliqué aux envahisseurs de Rome, il prend le sens de cruel.','Étymologie grecque'],
['langage','Le muscle est une petite souris','En latin, musculus signifie « petite souris » : les Romains formaient des diminutifs en -culus. Un muscle qui se contracte sous la peau leur évoquait une souris qui court sous un tissu. Les Grecs ont eu la même image : leur mot mys veut dire à la fois souris et muscle.','Étymologie latine'],
['langage','Ton français parle arabe','Algèbre vient d\'al-jabr, sucre de sukkar, magasin de makhāzin. Au Moyen Âge, le monde arabe était en avance en mathématiques, médecine, astronomie et commerce. L\'Europe a traduit ses livres, en Espagne et en Sicile, et emprunté les mots avec les savoirs. Le français compte ainsi des centaines de mots venus de l\'arabe.','Dictionnaires étymologiques'],
null,
null,
null,
['art','Van Gogh n\'a presque rien vendu','De son vivant, Van Gogh ne vend avec certitude qu\'un tableau marquant, La Vigne rouge, en 1890. Il a commencé à 27 ans et peint 900 toiles en dix ans, dans un style très neuf. C\'est Johanna, veuve de son frère Théo, qui expose ses toiles et publie ses lettres après leur mort : elle a bâti sa gloire.','Musée Van Gogh, Amsterdam'],
null,
null,
null,
['medecine','Autant de bactéries que de cellules','On répétait qu\'il y avait dix fois plus de bactéries que de cellules humaines en nous : une estimation rapide de 1972, jamais vérifiée. En 2016, un recomptage donne environ 38 000 milliards de bactéries pour 30 000 milliards de cellules, surtout des globules rouges. Un pour un : aller aux toilettes suffit à changer le rapport.','Sender, Fuchs et Milo, 2016'],
null,
null,
['musique','Pourquoi le la fait 440 Hz','La hauteur du la variait d\'une ville à l\'autre : un orchestre ne pouvait pas jouer avec l\'orgue d\'ailleurs, et le la montait, fatiguant les chanteurs. En 1939, une conférence fixe 440 vibrations par seconde, compromis proche des usages allemands et américains, grands fabricants d\'instruments et de radios.','Norme ISO 16'],
null,
['musique','Joyeux anniversaire avait des droits d\'auteur','La mélodie vient de Good Morning to All, une chanson des sœurs Hill de 1893. Des paroles d\'anniversaire y sont posées ensuite, et une société dépose un copyright en 1935 : 2 millions de dollars par an, et des films qui évitent la chanson. En 2015, un juge établit que ce droit ne couvrait pas les paroles. Elle est libre.','Tribunal fédéral de Californie, 2015'],
null,
null,
['maths','Le zéro a mis du temps à arriver','Sans zéro, pas de numération de position : les Romains devaient inventer des symboles (X, C, M), les Babyloniens laissaient un vide ambigu. Brahmagupta, en 628, fait du zéro un nombre qui se calcule. Un 2 vaut alors deux, vingt ou deux cents selon sa place. Arrivé en Europe avec Fibonacci en 1202, il met des siècles à s\'imposer.','Brahmagupta ; Fibonacci, Liber Abaci'],
['maths','23 personnes suffisent','Avec 23 personnes, plus d\'une chance sur deux que deux partagent leur anniversaire. Le secret : compter les paires, pas les gens. 23 personnes forment 253 paires. Chance que tous diffèrent : 364/365 × 363/365 × … × 343/365 ≈ 49 %. Il reste 51 %. On pense à « né le même jour que moi » : pour ça, il faudrait 253 personnes.','Paradoxe des anniversaires'],
['maths','Plie une feuille 42 fois, tu touches la Lune','Une feuille de 0,1 mm double d\'épaisseur à chaque pliage : 1 mm après 3 ou 4 pliages, 100 m après 20, 100 km après 30, 440 000 km après 42, au-delà de la Lune. Chaque pliage ajoute autant que tous les précédents réunis : c\'est la croissance exponentielle. En pratique, la feuille devient vite trop épaisse et trop courte.','Croissance exponentielle'],
['maths','Quelques décimales de pi suffisent','On connaît pi avec plus de cent mille milliards de décimales. Mais chaque décimale divise l\'erreur par dix : avec 15, la NASA calcule ses trajectoires au centimètre près sur des milliards de km ; une quarantaine donnent le tour de l\'univers observable à un atome près. Le reste sert à tester ordinateurs et algorithmes.','NASA JPL'],
null,
null,
['histoire','Au Moyen Âge, on savait que la Terre est ronde','Vers 240 av. J.-C., Ératosthène mesure même le tour de la Terre avec des ombres. Les lettrés médiévaux, comme Bède ou Thomas d\'Aquin, décrivent une Terre sphérique, et le globe des rois la représente. Le mythe d\'un Moyen Âge persuadé d\'une Terre plate est popularisé au XIXe siècle, pour opposer science et religion.','Histoire des sciences'],
['histoire','Un jeu de société vieux de 5 000 ans','Le senet, joué en Égypte dès 3000 av. J.-C., est l\'un des plus vieux jeux de plateau : 30 cases, des bâtonnets plats lancés à la place des dés. D\'abord simple jeu, il prend un sens religieux, le voyage de l\'âme vers l\'au-delà : on en dépose dans les tombes, dont celle de Toutânkhamon. Ses règles exactes sont perdues.','Égyptologie'],
['nature','Les requins sont plus vieux que les arbres','Les premiers requins apparaissent il y a plus de 400 millions d\'années, les premiers vrais arbres vers 385 millions. Les arbres ont dû inventer le bois, des racines profondes et des feuilles pour monter haut. Le corps des requins, hydrodynamique et bourré de sens, était déjà au point. Ils ont survécu à cinq extinctions massives.','Paléontologie'],
['nature','La crevette qui tire au pistolet','La crevette-pistolet referme sa pince si vite qu\'elle projette un jet d\'eau à plus de 100 km/h. La pression y chute tant qu\'une bulle de vapeur se forme. En implosant, elle libère une onde de choc qui assomme les proies, un claquement de plus de 200 décibels, un flash de lumière et des milliers de degrés.','Lohse et al., 2001'],
['nature','Le colibri vole en marche arrière','La plupart des oiseaux portent surtout en abaissant l\'aile. Le colibri fait pivoter ses ailes à l\'épaule et pousse dans les deux sens, en dessinant un huit des dizaines de fois par seconde. En inclinant ce huit, il fait du sur-place ou recule. Le coût est énorme : son cœur bat plus de 1 000 fois par minute en vol.','Ornithologie'],
null,
null,
['astro','Sur Mercure, une journée dure deux ans','Mercure fait le tour du Soleil en 88 jours et 3 tours sur elle-même pendant 2 tours du Soleil. Quand elle a fini une rotation, elle a aussi avancé sur son orbite : le Soleil n\'est pas revenu au même point de son ciel. Il faut 176 jours terrestres entre deux levers de Soleil. Une journée y dure deux de ses années.','NASA'],
null,
null,
null,
['ia','Deep Blue bat Kasparov','En mai 1997, Deep Blue d\'IBM bat le champion du monde Garry Kasparov en six parties. Il ne « comprend » pas le jeu : il examine 200 millions de positions par seconde, guidé par des connaissances fournies par des grands maîtres. Déstabilisé, Kasparov craque dans la dernière partie. Le calcul brut avait suffi.','IBM, New York, 1997'],
null,
null,
['psycho','Tu le vois partout depuis que tu le connais','Tu apprends un mot, et il apparaît partout. Le monde n\'a pas changé : ton cerveau filtre en permanence ce qui ne t\'importe pas, et ce mot, devenu familier, passe désormais le filtre. Tu le remarques, et tu crois à une coïncidence. Le linguiste Arnold Zwicky a appelé cela l\'illusion de fréquence.','A. Zwicky, 2005'],
['psycho','Ton cerveau est un gros consommateur','Le cerveau pèse 2 % du corps mais consomme 20 % de son énergie au repos. Ses neurones doivent sans cesse pomper des ions pour garder une différence de charge électrique entre l\'intérieur et l\'extérieur, sans laquelle aucun signal ne passe. Et il ne stocke presque rien : il dépend du sucre apporté en continu.','Neurophysiologie'],
null,
['philo','Le paradoxe du menteur','« Cette phrase est fausse. » Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie. Le piège vient de ce qu\'elle parle d\'elle-même. En 1931, Gödel en tire une phrase mathématique qui dit « je ne suis pas démontrable », et prouve que toute théorie assez riche contient des vérités indémontrables.','Eubulide de Milet'],
['philo','Le pari de Pascal','Pascal raisonne en joueur : on compare gains et pertes. Si Dieu existe, croire rapporte une vie éternelle, un gain infini ; s\'il n\'existe pas, on perd peu. Même avec une petite probabilité, l\'infini l\'emporte. Les critiques objectent qu\'on ne croit pas sur commande, et qu\'il faudrait savoir sur quel dieu parier.','B. Pascal, Pensées'],
['philo','« Ôte-toi de mon soleil »','Alexandre le Grand propose à Diogène, qui vit dans une jarre, de lui offrir ce qu\'il veut. Réponse : « Ôte-toi de mon soleil. » Diogène, philosophe cynique, prônait une vie simple, libérée des richesses et des conventions : en ne demandant rien, il montre que le plus puissant des rois n\'a rien à lui offrir.','Diogène Laërce ; Plutarque'],
null,
['jdr','Le d10 n\'est pas un solide de Platon','Les solides de Platon, aux faces toutes identiques et régulières, donnent les dés à 4, 6, 8, 12 et 20 faces ; aucun n\'a dix faces. Le d10 est une double pyramide décalée aux faces en losange, toutes identiques, donc équitables. Il a été ajouté pour tirer des pourcentages avec deux dés : un pour les dizaines, un pour les unités.','Géométrie des dés'],
null,
['cinema','Le pop-corn est arrivé avec la crise','Avant la crise de 1929, les cinémas chics refusaient le pop-corn, jugé sale et bruyant. Pendant la Grande Dépression, le public ne pouvait plus s\'offrir grand-chose, et le pop-corn coûtait quelques centimes. Les salles découvrent qu\'avec un maïs bon marché, il rapporte plus que les billets. Il les sauve, et reste.','Histoire des salles de cinéma'],
null,
['cinema','À quoi sert le clap ?','Au cinéma, l\'image et le son sont souvent enregistrés séparément. Le clap donne un instant précis : à l\'image, le moment où les branches se touchent ; au son, le claquement. Au montage, il suffit d\'aligner les deux pour tout synchroniser. Son ardoise indique aussi la scène et la prise, pour retrouver chaque plan.','Technique du tournage'],
null,
['langage','Boycott était un homme','En 1880, en Irlande, Charles Boycott gère les terres d\'un propriétaire et expulse des fermiers. La Ligue agraire prône une riposte sans violence : plus personne ne travaille, ne commerce ou ne parle avec lui. Sans ouvriers, la récolte coûte plus cher que ce qu\'elle rapporte. En quelques mois, son nom devient un verbe.','Irlande, 1880'],
['langage','La silhouette d\'un ministre','Étienne de Silhouette, contrôleur général des finances en 1759, impose économies et taxes très impopulaires. On appelle alors « à la silhouette » ce qui est réduit à l\'essentiel, dont les portraits en ombre découpée dans du papier noir, bien moins chers qu\'une peinture. Le mot finit par désigner le contour lui-même.','Étymologie française'],
['art','Il y a plusieurs Cri','Munch a fait plusieurs Cri : deux peintures, deux pastels, une lithographie. Au XIXe siècle, les artistes reprenaient souvent un motif clé pour l\'approfondir ou le vendre, et la lithographie permettait de diffuser l\'image en nombre. D\'où deux vols de deux versions à Oslo, en 1994 et 2004. Un pastel a fait 120 millions de dollars.','Musée Munch, Oslo'],
null,
null,
['medecine','Ton cœur bat 100 000 fois par jour','À 70 battements par minute, ton cœur bat plus de 100 000 fois par jour, 2,5 milliards de fois sur une vie, en éjectant 70 ml à chaque coup : 7 000 litres par jour. Il ne se fatigue pas car il a son propre stimulateur électrique, des cellules bourrées de mitochondries et ses propres artères, les coronaires.','Physiologie cardiaque'],
['medecine','L\'insuline a sauvé un garçon de 14 ans','Dans le diabète de type 1, le pancréas ne fait plus d\'insuline, l\'hormone qui fait entrer le sucre dans les cellules. Le sucre s\'accumule dans le sang tandis que le corps, affamé, brûle ses graisses et s\'empoisonne. En janvier 1922, à Toronto, Leonard Thompson, mourant, reçoit de l\'insuline extraite de pancréas : il revit.','Banting, Best et al., 1922'],
null,
null,
null,
['musique','Un morceau sans aucune note','En 1952, à la création de 4\'33" de John Cage, le pianiste ne joue rien pendant 4 minutes 33. Cage veut montrer que le silence n\'existe pas : toux, chaises, pluie sur le toit, cadrés par un concert, deviennent la musique. Il avait été marqué par une chambre sans écho où il entendait encore son sang et ses nerfs.','J. Cage, 1952'],
null,
['maths','Ton mélange de cartes est sans doute unique','52 ! = 52 × 51 × … × 1 : 52 choix pour la 1re carte, 51 pour la 2e, et ainsi de suite. On obtient un nombre de 68 chiffres. Même si chaque humain avait mélangé un jeu par seconde depuis le Big Bang, on n\'aurait pas exploré une fraction notable des ordres possibles. Un bon mélange donne presque sûrement un ordre inédit.','Combinatoire'],
['maths','Le nombre d\'or est partout… surtout dans les légendes','On l\'a vu dans le Parthénon, la Joconde ou les visages : en choisissant les mesures qui arrangent, on finit toujours par le trouver, et les mesures précises le démentent. En revanche, il est bien réel dans les plantes : les graines de tournesol suivent un angle lié au nombre d\'or, qui leur permet de se tasser sans trou.','Mathématiques et mythes']
].map((a,i)=>a&&({id:'k'+i,t:a[0],h:a[1],b:a[2],s:a[3]})).filter(Boolean);

const ICON={
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
 save:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
 share:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
 more:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const sv=b=>'<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="var(--m2)" opacity=".35"/>'+b+'</svg>';
const ART={
 histoire:sv('<ellipse cx="100" cy="178" rx="62" ry="8" fill="var(--m3)"/><rect x="52" y="150" width="96" height="22" rx="3" fill="var(--m1)"/><rect x="62" y="56" width="76" height="94" fill="var(--m1)"/><g fill="var(--m3)"><rect x="70" y="60" width="6" height="88"/><rect x="85" y="60" width="6" height="88"/><rect x="100" y="60" width="6" height="88"/><rect x="115" y="60" width="6" height="88"/><rect x="62" y="56" width="20" height="94" opacity=".5"/></g><path d="M44 56h112l-10-16H54z" fill="var(--m1)"/><path d="M40 36h120v8H40z" fill="var(--m1)"/><circle cx="56" cy="50" r="8" fill="none" stroke="var(--m1)" stroke-width="5"/><circle cx="144" cy="50" r="8" fill="none" stroke="var(--m1)" stroke-width="5"/>'),
 nature:sv('<ellipse cx="100" cy="182" rx="50" ry="7" fill="var(--m3)"/><path d="M100 172C40 150 30 70 100 22c70 48 60 128 0 150z" fill="var(--m1)"/><path d="M100 22c40 60 30 120 0 150z" fill="var(--m3)"/><path d="M100 180V40M100 80l-26-18M100 110l-34-20M100 140l-30-16M100 95l26-18M100 125l30-18" stroke="var(--m2)" stroke-width="4" fill="none" stroke-linecap="round"/>'),
 astro:sv('<g fill="var(--m1)"><circle cx="30" cy="40" r="3"/><circle cx="170" cy="30" r="2.5"/><circle cx="160" cy="170" r="3"/><circle cx="40" cy="160" r="2"/></g><circle cx="100" cy="100" r="50" fill="var(--m1)"/><path d="M100 50a50 50 0 0 1 0 100a70 70 0 0 0 0-100z" fill="var(--m3)"/><ellipse cx="100" cy="104" rx="88" ry="22" fill="none" stroke="var(--m1)" stroke-width="7" transform="rotate(-14 100 104)"/><path d="M50 112a50 50 0 0 0 100 0" fill="var(--m1)" transform="rotate(-14 100 104)" opacity="0"/><circle cx="84" cy="84" r="8" fill="var(--m2)"/><circle cx="112" cy="118" r="5" fill="var(--m2)"/>'),
 physique:sv('<g fill="none" stroke="var(--m1)" stroke-width="6"><ellipse cx="100" cy="100" rx="78" ry="28"/><ellipse cx="100" cy="100" rx="78" ry="28" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="78" ry="28" transform="rotate(120 100 100)"/></g><circle cx="100" cy="100" r="16" fill="var(--m1)"/><circle cx="105" cy="105" r="10" fill="var(--m3)"/><g fill="var(--m1)"><circle cx="178" cy="100" r="8"/><circle cx="61" cy="33" r="8"/><circle cx="61" cy="167" r="8"/></g>'),
 ia:sv('<g stroke="var(--m2)" stroke-width="3"><path d="M40 60L100 40M40 60L100 100M40 60L100 160M40 140L100 40M40 140L100 100M40 140L100 160M100 40L160 75M100 100L160 75M100 160L160 75M100 40L160 125M100 100L160 125M100 160L160 125"/></g><g fill="var(--m1)"><circle cx="40" cy="60" r="12"/><circle cx="40" cy="140" r="12"/><circle cx="100" cy="40" r="12"/><circle cx="100" cy="100" r="14"/><circle cx="100" cy="160" r="12"/><circle cx="160" cy="75" r="12"/><circle cx="160" cy="125" r="12"/></g><g fill="var(--m3)"><circle cx="104" cy="104" r="7"/><circle cx="164" cy="79" r="5"/><circle cx="164" cy="129" r="5"/></g>'),
 psycho:sv('<ellipse cx="100" cy="184" rx="44" ry="6" fill="var(--m3)"/><path d="M70 180v-30c-20-12-30-34-26-60 6-40 44-62 82-54 34 8 52 38 46 70l14 22-14 4v18c0 10-8 14-18 12l-16-2v20z" fill="var(--m1)"/><path d="M112 98a14 14 0 1 1-14-14a22 22 0 1 1-22 22a30 30 0 1 1 30 30" fill="none" stroke="var(--m3)" stroke-width="6" stroke-linecap="round"/>'),
 philo:sv('<ellipse cx="100" cy="184" rx="46" ry="6" fill="var(--m3)"/><path d="M60 60l8-30 22 20h20l22-20 8 30c14 30 12 80-40 120C48 140 46 90 60 60z" fill="var(--m1)"/><path d="M100 180C60 150 56 110 66 80c10 30 20 60 34 100z" fill="var(--m3)"/><circle cx="80" cy="78" r="18" fill="var(--m2)"/><circle cx="120" cy="78" r="18" fill="var(--m2)"/><circle cx="80" cy="78" r="8" fill="var(--m3)"/><circle cx="120" cy="78" r="8" fill="var(--m3)"/><path d="M94 96l6 10 6-10z" fill="var(--m3)"/><path d="M76 124q24 12 48 0M80 140q20 10 40 0" stroke="var(--m3)" stroke-width="4" fill="none"/>'),
 jdr:sv('<ellipse cx="100" cy="184" rx="56" ry="7" fill="var(--m3)"/><path d="M100 18l70 40v84l-70 40-70-40V58z" fill="var(--m1)"/><path d="M100 18l70 40-70 22zM170 58v84l-28-26zM100 182l42-66H58z" fill="var(--m3)"/><path d="M58 116l42-36 42 36zM100 18v62M30 58l70 22M30 142l28-26M100 182V116" stroke="var(--m3)" stroke-width="2.5" fill="none"/><text x="100" y="110" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="26" fill="var(--c)">20</text>'),
 cinema:sv('<path d="M20 150l160-26v26L20 176z" fill="var(--m1)"/><g fill="var(--c)"><rect x="34" y="152" width="10" height="8" transform="skewY(-9)"/><rect x="64" y="152" width="10" height="8" transform="skewY(-9)"/><rect x="94" y="152" width="10" height="8" transform="skewY(-9)"/><rect x="124" y="152" width="10" height="8" transform="skewY(-9)"/></g><circle cx="100" cy="82" r="62" fill="var(--m1)"/><path d="M100 20a62 62 0 0 1 0 124a80 80 0 0 0 0-124z" fill="var(--m3)"/><g fill="var(--c)"><circle cx="100" cy="46" r="15"/><circle cx="134" cy="72" r="15"/><circle cx="121" cy="112" r="15"/><circle cx="79" cy="112" r="15"/><circle cx="66" cy="72" r="15"/><circle cx="100" cy="82" r="6"/></g>'),
 langage:sv('<path d="M26 40h106a12 12 0 0 1 12 12v50a12 12 0 0 1-12 12H72l-26 22v-22H26a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" fill="var(--m1)"/><g fill="var(--m3)"><rect x="34" y="62" width="80" height="8" rx="4"/><rect x="34" y="82" width="56" height="8" rx="4"/></g><path d="M80 104h94a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12h-10v20l-24-20H80a12 12 0 0 1-12-12v-40a12 12 0 0 1 12-12z" fill="var(--m2)"/><g fill="var(--m1)"><circle cx="104" cy="136" r="7"/><circle cx="127" cy="136" r="7"/><circle cx="150" cy="136" r="7"/></g>')
,
 art:sv('<ellipse cx="100" cy="182" rx="60" ry="7" fill="var(--m3)"/><path d="M100 30c48 0 80 30 80 66 0 26-22 34-40 30-14-3-22 6-18 18 6 16-6 32-30 32-46 0-72-34-72-74S52 30 100 30z" fill="var(--m1)"/><path d="M100 30c-48 0-72 32-72 72 0 30 16 54 40 66-20-30-14-92 32-138z" fill="var(--m3)" opacity=".5"/><circle cx="130" cy="140" r="0" /><g><circle cx="70" cy="70" r="11" fill="var(--c)"/><circle cx="104" cy="58" r="11" fill="var(--m3)"/><circle cx="138" cy="72" r="11" fill="var(--m2)"/><circle cx="58" cy="106" r="11" fill="var(--m2)"/></g><ellipse cx="120" cy="140" rx="13" ry="10" fill="var(--c)"/><path d="M150 186l36-100 8 3-30 102z" fill="var(--m1)"/><path d="M186 86l6-16 8 4-6 15z" fill="var(--m3)"/>'),
 medecine:sv('<ellipse cx="100" cy="182" rx="56" ry="7" fill="var(--m3)"/><path d="M80 30h40v50h50v40h-50v50H80v-50H30V80h50z" fill="var(--m1)"/><path d="M80 30h20v140H80zM30 80h50v20H30z" fill="var(--m3)" opacity=".45"/><g transform="rotate(-35 150 150)"><rect x="124" y="136" width="56" height="26" rx="13" fill="var(--m2)"/><path d="M137 136h15v26h-15a13 13 0 0 1 0-26z" fill="var(--m1)"/></g>'),
 musique:sv('<ellipse cx="100" cy="184" rx="60" ry="7" fill="var(--m3)"/><path d="M78 40l92-18v110" stroke="var(--m1)" stroke-width="9" fill="none"/><path d="M78 40v112" stroke="var(--m1)" stroke-width="9"/><path d="M78 40l92-18v22l-92 18z" fill="var(--m1)"/><ellipse cx="60" cy="154" rx="24" ry="18" fill="var(--m1)" transform="rotate(-20 60 154)"/><ellipse cx="152" cy="134" rx="24" ry="18" fill="var(--m1)" transform="rotate(-20 152 134)"/><ellipse cx="54" cy="158" rx="12" ry="8" fill="var(--m3)" transform="rotate(-20 54 158)"/><ellipse cx="146" cy="138" rx="12" ry="8" fill="var(--m3)" transform="rotate(-20 146 138)"/>'),
 maths:sv('<ellipse cx="100" cy="184" rx="58" ry="7" fill="var(--m3)"/><path d="M28 168L100 40l72 128z" fill="none" stroke="var(--m2)" stroke-width="6" stroke-linejoin="round"/><path d="M28 168h144" stroke="var(--m2)" stroke-width="6"/><path d="M60 72h84" stroke="var(--m1)" stroke-width="14" stroke-linecap="round"/><path d="M82 74c0 30-4 60-16 86M120 74v70c0 12 8 18 20 12" stroke="var(--m1)" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M84 80c0 28-4 54-12 74" stroke="var(--m3)" stroke-width="5" fill="none" stroke-linecap="round"/>'),
 mytho:sv('<ellipse cx="100" cy="186" rx="44" ry="6" fill="var(--m3)"/><path d="M84 30h32v16c0 6 30 18 34 56 4 40-22 70-30 78H80c-8-8-34-38-30-78 4-38 34-50 34-56z" fill="var(--m1)"/><path d="M84 30h16v150H80c-8-8-34-38-30-78 4-38 34-50 34-56z" fill="var(--m3)" opacity=".35"/><path d="M84 54c-24-4-34 14-26 30M116 54c24-4 34 14 26 30" stroke="var(--m1)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54 110h92v14H54z" fill="var(--c)"/><path d="M58 113h8v8h8v-8h8v8h8v-8h8v8h8v-8h8v8h8v-8h8v8h8v-8" stroke="var(--m1)" stroke-width="2.5" fill="none"/><path d="M80 26h40" stroke="var(--m1)" stroke-width="8" stroke-linecap="round"/>'),
 geo:sv('<path d="M52 176h96" stroke="var(--m1)" stroke-width="8" stroke-linecap="round"/><path d="M100 160v16" stroke="var(--m1)" stroke-width="8"/><path d="M42 50a74 74 0 0 0 108 108" stroke="var(--m1)" stroke-width="6" fill="none"/><circle cx="100" cy="98" r="56" fill="var(--m1)"/><g fill="var(--c)" opacity=".85"><path d="M70 70c10-8 24-6 30 2 4 8-6 12-4 20 2 10-10 14-16 8-6-8-18-10-14-20 2-4 2-8 4-10z"/><path d="M112 96c10-4 24 2 26 12 2 12-8 22-16 20-8-2-6-12-12-16-4-4-6-12 2-16z"/><path d="M104 56c6-2 16 0 18 6-4 4-12 4-18-6z"/></g><path d="M100 42a56 56 0 0 1 0 112a80 56 0 0 0 0-112z" fill="var(--m3)" opacity=".4"/><g fill="none" stroke="var(--m3)" stroke-width="2"><ellipse cx="100" cy="98" rx="24" ry="56"/><path d="M44 98h112M52 70h96M52 126h96"/></g>'),
 cuisine:sv('<ellipse cx="100" cy="182" rx="62" ry="7" fill="var(--m3)"/><path d="M78 56c-8-12 8-18 0-30M100 56c-8-12 8-18 0-30M122 56c-8-12 8-18 0-30" stroke="var(--m2)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M40 96h120v54c0 16-12 28-28 28H68c-16 0-28-12-28-28z" fill="var(--m1)"/><path d="M40 96h40v82H68c-16 0-28-12-28-28z" fill="var(--m3)" opacity=".45"/><path d="M22 106h20M158 106h20" stroke="var(--m1)" stroke-width="10" stroke-linecap="round"/><path d="M34 92c0-14 30-22 66-22s66 8 66 22z" fill="var(--m1)"/><circle cx="100" cy="64" r="8" fill="var(--m1)"/><path d="M40 120h120" stroke="var(--c)" stroke-width="6"/>'),
 litterature:sv('<ellipse cx="100" cy="176" rx="70" ry="7" fill="var(--m3)"/><path d="M100 60C80 46 50 44 26 50v108c24-6 54-4 74 10z" fill="var(--m1)"/><path d="M100 60c20-14 50-16 74-10v108c-24-6-54-4-74 10z" fill="var(--m1)"/><path d="M100 60v108" stroke="var(--m3)" stroke-width="4"/><g stroke="var(--m3)" stroke-width="4" stroke-linecap="round"><path d="M42 74c14-3 30-2 44 4M42 94c14-3 30-2 44 4M42 114c14-3 30-2 44 4M114 78c14-6 30-7 44-4M114 98c14-6 30-7 44-4M114 118c14-6 30-7 44-4"/></g><path d="M140 22l14 0 0 50-7-7-7 7z" fill="var(--m2)"/>'),
 sport:sv('<ellipse cx="100" cy="180" rx="56" ry="7" fill="var(--m3)"/><circle cx="100" cy="98" r="66" fill="var(--m1)"/><g fill="none" stroke="var(--m3)" stroke-width="5"><path d="M34 98h132"/><path d="M100 32c-26 18-26 114 0 132M100 32c26 18 26 114 0 132"/><path d="M52 52c30 14 66 14 96 0M52 144c30-14 66-14 96 0"/></g><circle cx="76" cy="72" r="10" fill="var(--m2)" opacity=".7"/>'),
 inventions:sv('<ellipse cx="100" cy="184" rx="40" ry="6" fill="var(--m3)"/><path d="M100 24a54 54 0 0 0-30 99c6 5 8 12 8 20h44c0-8 2-15 8-20a54 54 0 0 0-30-99z" fill="var(--m1)"/><rect x="78" y="148" width="44" height="10" rx="3" fill="var(--m3)"/><rect x="82" y="162" width="36" height="10" rx="3" fill="var(--m3)"/><path d="M90 143l-8-48 18 14 18-14-8 48" fill="none" stroke="var(--m3)" stroke-width="5" stroke-linejoin="round"/><g stroke="var(--m2)" stroke-width="6" stroke-linecap="round"><path d="M100 6v6M30 34l5 5M170 34l-5 5M14 82h7M179 82h7"/></g>'),
 economie:sv('<ellipse cx="100" cy="184" rx="66" ry="7" fill="var(--m3)"/><g fill="var(--m2)"><rect x="112" y="110" width="18" height="70" rx="3"/><rect x="138" y="84" width="18" height="96" rx="3"/><rect x="164" y="56" width="18" height="124" rx="3"/></g><path d="M112 96l26-26 26-6 24-30" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 30h14v14" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g><ellipse cx="62" cy="172" rx="40" ry="12" fill="var(--m3)"/><rect x="22" y="146" width="80" height="26" fill="var(--m1)"/><ellipse cx="62" cy="146" rx="40" ry="12" fill="var(--m1)"/><rect x="22" y="120" width="80" height="26" fill="var(--m1)"/><path d="M22 146a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="120" rx="40" ry="12" fill="var(--m1)"/><path d="M22 120a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="94" rx="40" ry="12" fill="var(--m1)"/><rect x="22" y="94" width="80" height="26" fill="var(--m1)"/><path d="M22 94a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="94" rx="40" ry="12" fill="var(--m1)" stroke="var(--m3)" stroke-width="2"/><text x="62" y="101" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="20" fill="var(--c)">€</text></g>'),
 chimie:sv('<ellipse cx="100" cy="184" rx="58" ry="7" fill="var(--m3)"/><path d="M82 24h36v10h-6v44l44 82c5 10-2 20-13 20H57c-11 0-18-10-13-20l44-82V34h-6z" fill="var(--m1)"/><path d="M66 128h68l22 34c4 8-1 14-9 14H53c-8 0-13-6-9-14z" fill="var(--m3)"/><g fill="var(--m2)"><circle cx="92" cy="150" r="7"/><circle cx="112" cy="160" r="5"/><circle cx="104" cy="104" r="5"/><circle cx="98" cy="78" r="4"/></g>'),
 archi:sv('<ellipse cx="100" cy="184" rx="70" ry="7" fill="var(--m3)"/><path d="M28 70L100 26l72 44z" fill="var(--m1)"/><rect x="32" y="74" width="136" height="10" fill="var(--m1)"/><g fill="var(--m1)"><rect x="42" y="90" width="16" height="70"/><rect x="74" y="90" width="16" height="70"/><rect x="110" y="90" width="16" height="70"/><rect x="142" y="90" width="16" height="70"/></g><rect x="26" y="162" width="148" height="14" rx="2" fill="var(--m1)"/><path d="M100 40l26 16H74z" fill="var(--m3)"/>'),
 jeuxvideo:sv('<ellipse cx="100" cy="176" rx="66" ry="7" fill="var(--m3)"/><path d="M62 62h76c26 0 40 30 44 62 3 24-14 34-28 22l-20-18H66l-20 18c-14 12-31 2-28-22 4-32 18-62 44-62z" fill="var(--m1)"/><g fill="var(--m3)"><rect x="52" y="86" width="10" height="30" rx="2"/><rect x="42" y="96" width="30" height="10" rx="2"/></g><g fill="var(--m2)"><circle cx="138" cy="88" r="7"/><circle cx="152" cy="102" r="7"/><circle cx="124" cy="102" r="7"/><circle cx="138" cy="116" r="7"/></g>'),
 mode:sv('<ellipse cx="100" cy="184" rx="52" ry="7" fill="var(--m3)"/><path d="M92 30a10 10 0 1 1 14 9c-4 2-6 5-6 9v6" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100 54L34 84h132z" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M82 84h36l-4 24 38 68H48l38-68z" fill="var(--m1)"/><path d="M86 108h28" stroke="var(--m3)" stroke-width="6"/><path d="M100 108l-10 68h20z" fill="var(--m2)"/>'),
 etiquette:sv('<ellipse cx="100" cy="184" rx="62" ry="7" fill="var(--m3)"/><ellipse cx="100" cy="162" rx="74" ry="14" fill="var(--m2)"/><path d="M44 84h112v18c0 34-25 56-56 56S44 136 44 102z" fill="var(--m1)"/><path d="M155 96c24 0 28 36 0 40" stroke="var(--m1)" stroke-width="9" fill="none"/><ellipse cx="100" cy="84" rx="56" ry="10" fill="var(--m3)"/><path d="M84 66c-6-10 6-16 0-28M108 66c-6-10 6-16 0-28" stroke="var(--m2)" stroke-width="5" fill="none" stroke-linecap="round"/>'),
};

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dkey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today=()=>dkey(new Date());
const has=t=>Object.prototype.hasOwnProperty.call(TH,t);
const TIDS=Object.keys(TH);
ICON.check='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
ICON.plus='<svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg>';

/* state: everything stays on this device; anything read back is checked */
const DEF=()=>({likes:{},saves:{},follows:[],mine:[],seen:{},view:'feed',cur:'pour-toi',name:'',since:today(),onb:0,disc:1,aff:{},hist:{},fr:null,pals:[],inbox:[]});
const clean=r=>{const S=DEF();if(!r||typeof r!=='object')return S;
 const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},str=(x,n)=>typeof x==='string'?x.slice(0,n):'',num=(x,a,b)=>Number.isFinite(x)?Math.min(b,Math.max(a,x)):0,ids=x=>{const out={};for(const k in o(x))if(/^[mku]\d+$/.test(k))out[k]=num(o(x)[k],0,1e14)||1;return out};
 S.likes=ids(r.likes);S.saves=ids(r.saves);S.seen=ids(r.seen);
 S.follows=Array.isArray(r.follows)?[...new Set(r.follows.filter(has))]:[];
 S.mine=Array.isArray(r.mine)?r.mine.filter(k=>k&&/^u\d+$/.test(k.id)&&has(k.t)).slice(0,500).map(k=>({id:k.id,t:k.t,h:str(k.h,80),b:str(k.b,420),s:str(k.s,90),mine:1})):[];
 S.view=['feed','explore','saved','me','create','potes'].includes(r.view)?r.view:'feed';
 S.cur=r.cur==='pour-toi'||has(r.cur)?r.cur:'pour-toi';
 S.name=str(r.name,24);S.since=/^\d{4}-\d{1,2}-\d{1,2}$/.test(r.since)?r.since:today();
 S.onb=r.onb?1:0;S.disc=[0,1,2].includes(r.disc)?r.disc:1;
 for(const t in o(r.aff))if(has(t))S.aff[t]=num(r.aff[t],-30,60);
 const h=Object.entries(o(r.hist)).filter(([d,n])=>/^\d{4}-\d{1,2}-\d{1,2}$/.test(d)&&Number.isFinite(n)).slice(-120);for(const [d,n] of h)S.hist[d]=num(Math.round(n),0,1e5);
 const fr=o(r.fr);if(/^[23456789A-HJKMNP-Z]{8}$/.test(fr.id)&&/^[A-Za-z0-9_-]{43}$/.test(fr.tok))S.fr={id:fr.id,tok:fr.tok};
 if(S.fr){S.pals=(Array.isArray(r.pals)?r.pals:[]).filter(x=>x&&/^[23456789A-HJKMNP-Z]{8}$/.test(x.id)).slice(0,200).map(x=>({id:x.id,n:str(x.n,24)||'Un pote'}));S.inbox=(Array.isArray(r.inbox)?r.inbox:[]).filter(x=>x&&/^[km]\d{1,6}$/.test(x.k)&&/^[0-9A-Za-z_-]{1,40}$/.test(x.mid)).slice(0,100).map(x=>({mid:x.mid,k:x.k,n:str(x.n,24)||'Un pote',t:num(x.t,0,1e14),r:x.r?1:0}))}
 if(r.day===today()&&Number.isFinite(r.read)&&!S.hist[today()])S.hist[today()]=num(r.read,0,1e5);
 return S};
let S;try{S=clean(JSON.parse(localStorage.getItem('eclats-v1')))}catch(e){S=clean(null)}
const save=()=>{try{localStorage.setItem('eclats-v1',JSON.stringify(S))}catch(e){}};

const all=()=>S.mine.concat(K);
let IDX=null;const byId=id=>{if(!IDX){IDX=new Map();for(const k of all())IDX.set(k.id,k)}return IDX.get(id)};
const SER={};
let toastT;
const toast=(m,ms)=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms||1800)};
const vars=t=>`--c:${TH[t].c};--f:${TH[t].f}`;
/* public-domain pictures per theme: [file, caption, crop position, panel colour] */
const IMG=/*IMG*/{"histoire":[["img/histoire-1.webp","Delacroix, La Liberté guidant le peuple, 1830","50% 25%","#1c1816","delacroix|liberte\\ guidant\\ le\\ peuple|trois\\ glorieuses"],["img/histoire-2.webp","Tapisserie de Bayeux, XIe siècle","50% 40%","#322b23","bayeux|hastings|guillaume\\ le\\ conquerant"],["img/histoire-3.webp","David, Le Sacre de Napoléon, 1807","50% 55%","#2a2515","napoleon|bonaparte"]],"nature":[["img/nature-1.webp","Ernst Haeckel, Actiniae, 1904","50% 30%","#372c1f","haeckel|anemone\\ de\\ mer|anemones\\ de\\ mer"],["img/nature-2.webp","Ernst Haeckel, Trochilidae, 1904","50% 30%","#25261a","colibri"],["img/nature-3.webp","Ernst Haeckel, Orchidae, 1904","50% 30%","#312e1f","orchidee"]],"astro":[["img/astro-1.webp","Les Piliers de la création, télescope Hubble, NASA","50% 40%","#2c2620","piliers\\ de\\ la\\ creation|hubble|nebuleuse"],["img/astro-2.webp","La Terre vue d'Apollo 17, NASA, 1972","50% 50%","#24252a","apollo\\ 17|bille\\ bleue|vue\\ de\\ l'espace|vue\\ depuis\\ l'espace"]],"physique":[["img/physique-1.webp","Congrès Solvay, Bruxelles, 1927","50% 45%","#272727","solvay"],["img/physique-2.webp","William Blake, Newton, 1795","50% 50%","#2e2e28","newton|william\\ blake"]],"ia":[["img/ia-1.webp","L'ENIAC, US Army, vers 1946","50% 50%","#2b2b2b","eniac"]],"psycho":[["img/psycho-1.webp","Hermann Rorschach, planche I, 1921","50% 50%","#37261e","rorschach"],["img/psycho-2.webp","Van Gogh, Autoportrait, 1887","50% 30%","#1e1d19","van\\ gogh"]],"philo":[["img/philo-1.webp","Raphaël, L'École d'Athènes, 1511","50% 50%","#332c23","ecole\\ d'athenes|raphael|platon|aristote|pythagore|diogene|heraclite"],["img/philo-2.webp","David, La Mort de Socrate, 1787","50% 45%","#231810","socrate|cigue"],["img/philo-3.webp","Friedrich, Le Voyageur contemplant une mer de nuages, 1818","50% 30%","#18181a","friedrich|mer\\ de\\ nuages|sublime"]],"cinema":[["img/cinema-1.webp","Méliès, Le Voyage dans la Lune, 1902","50% 50%","#232323","melies|voyage\\ dans\\ la\\ lune"],["img/cinema-2.webp","Muybridge, The Horse in Motion, 1878","50% 40%","#2b2b2b","muybridge|cheval\\ au\\ galop"]],"art":[["img/art-1.webp","Hokusai, La Grande Vague de Kanagawa, vers 1831","35% 50%","#282e2d","hokusai|grande\\ vague|estampe|estampes|ukiyo"],["img/art-2.webp","Van Gogh, La Nuit étoilée, 1889","50% 40%","#161a1e","nuit\\ etoilee|van\\ gogh"],["img/art-3.webp","Vermeer, La Jeune Fille à la perle, vers 1665","50% 35%","#241f15","vermeer|jeune\\ fille\\ a\\ la\\ perle"]],"medecine":[["img/medecine-1.webp","Rembrandt, La Leçon d'anatomie, 1632","50% 40%","#201a12","rembrandt|lecon\\ d'anatomie|tulp|dissection"],["img/medecine-2.webp","Vésale, De humani corporis fabrica, 1543","50% 20%","#2f2c27","vesale|fabrica"]],"maths":[["img/maths-1.webp","Dürer, Melencolia I, 1514","50% 35%","#2b2b2b","durer|melencolia|carre\\ magique"],["img/maths-2.webp","Portrait de Luca Pacioli, 1495","50% 40%","#282c27","pacioli|partie\\ double"]],"mytho":[["img/mytho-1.webp","Botticelli, La Naissance de Vénus, vers 1485","50% 35%","#332f23","botticelli|venus|aphrodite"],["img/mytho-2.webp","Waterhouse, Ulysse et les Sirènes, 1891","50% 50%","#2a2120","sirene|sirenes|ulysse"]],"geo":[["img/geo-1.webp","La Bille bleue, Apollo 17, NASA, 1972","50% 50%","#1e2f31","bille\\ bleue|blue\\ marble"]],"litterature":[["img/litterature-1.webp","Fragonard, La Liseuse, vers 1770","50% 40%","#392819","fragonard|liseuse"]],"inventions":[["img/inventions-1.webp","Premier vol des frères Wright, 1903","50% 50%","#2c2b29","freres\\ wright|wright\\ flyer|premier\\ vol\\ motorise"],["img/inventions-2.webp","Léonard de Vinci, machine volante, vers 1488","50% 50%","#3a301b","machine\\ volante|ornithoptere"]],"chimie":[["img/chimie-1.webp","Joseph Wright of Derby, L'Alchimiste, 1771","50% 45%","#1c1916","alchimiste|alchimistes|alchimie|phosphore"],["img/chimie-2.webp","David, Lavoisier et son épouse, 1788","50% 30%","#1f1714","lavoisier"]],"etiquette":[["img/etiquette-1.webp","Renoir, Bal du moulin de la Galette, 1876","50% 40%","#272726","renoir|moulin\\ de\\ la\\ galette"]]}/*/IMG*/;
const hsh=x=>{let h=0;for(const c of String(x))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const pic=(t,seed)=>{const a=IMG[t];return a&&a.length?a[hsh(seed)%a.length]:null};
/* a card shows a picture only when its title names what the picture shows */
const nz=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let PRX=null;const PM={};
const picFor=k=>{if(k.id in PM)return PM[k.id];if(!PRX)PRX=Object.values(IMG).flat().filter(P=>P[4]).map(P=>[new RegExp('(^|[^a-z0-9])('+P[4]+')($|[^a-z0-9])'),P]);const h=nz(k.h);let r=null;for(const [x,P] of PRX)if(x.test(h)){r=P;break}return PM[k.id]=r};
const ini=h=>(String(h).replace(/^(les?|la|l'|l’|un|une|des|du|de|d'|d’)\s*/i,'').replace(/^[^\p{L}\p{N}]+/u,'')[0]||'?').toUpperCase();
const pv=P=>P?';--p:'+P[3]:'';
const pimg=(P,lazy)=>`<img src="${P[0]}" alt=""${lazy?' loading="lazy"':''} decoding="async" style="object-position:${P[2]}">`;
const pl=(n,w,f)=>n+' '+(n>1?(f||w+'s'):w);

/* card: say clearly whether this card goes deeper into the same topic or starts a new one */
const ARW={right:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',sub:'<svg viewBox="0 0 24 24"><path d="M6 4v8a4 4 0 0 0 4 4h9M15 12l4 4-4 4"/></svg>',spark:'<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>'};
const ctxOf=k=>k.serie?{i:k.n,n:k.of,next:SER[k.t+'|'+k.serie][k.n]?.h}:null;
const roleHTML=c=>c&&c.i>1?`<span class="role cont">${ARW.sub}${c.rel?'En lien':'Suite'} · ${c.i}/${c.n}</span>`:`<span class="role new">${ARW.spark}Nouveau sujet</span>`;
const nextHTML=c=>{if(!c)return '';
 if(c.i<c.n)return `<div class="nxt"><div class="up" data-a="next">${ARW.right}<span><b>Glisse → ${c.rel?'en lien':'partie '+(c.i+1)+'/'+c.n}</b>${esc(c.next||'')}</span></div><button class="pass" data-a="skip">↓ Autre sujet</button></div>`;
 return `<div class="nxt"><div class="up">${ARW.check}<span><b>${c.rel?'Fin des micas en lien':'Série terminée'}</b>Bravo, tu as fait le tour</span></div><button class="pass" data-a="skip">↓ Sujet suivant</button></div>`};
const cardHTML=(k,key,d,cx)=>{const th=TH[k.t],fol=S.follows.includes(k.t),c=cx===undefined?ctxOf(k):cx,P=picFor(k);return `<article class="card${P?' pic':th.dk?' dk':''}" data-id="${esc(k.id)}" data-key="${key}" style="${vars(k.t)}${pv(P)}">
${c?`<div class="segs" aria-hidden="true">${Array.from({length:c.n},(_,i)=>`<span${i<c.i?' class="on"':''}></span>`).join('')}</div>`:''}
${P?`<figure class="art">${pimg(P,1)}<figcaption>${esc(P[1])}</figcaption></figure>`:`<div class="art let" aria-hidden="true"><span>${esc(ini(k.h))}</span></div>`}
<div class="txt"><div class="kick">${roleHTML(c)}<button class="tag" data-go="${k.t}">${th.n}</button>${d?`<span class="disc">Découverte</span>`:''}${d&&!fol?`<button class="mini" data-follow="${k.t}" aria-pressed="false">+ Suivre</button>`:''}</div>${k.serie?`<div class="ser">Série en ${k.of} parties · ${esc(k.serie)}</div>`:c&&c.rel&&c.i===1?`<div class="ser">+ ${c.n-1} micas en lien, glisse →</div>`:''}<h2>${esc(k.h)}</h2><p>${esc(k.b)}</p>${k.s?`<small>${k.mine?'Par toi · ':''}Source : ${esc(k.s)}</small>`:(k.mine?'<small>Par toi</small>':'')}</div>
<div class="acts">
<button class="act like" data-a="like" aria-pressed="${!!S.likes[k.id]}"><i>${ICON.heart}</i>J'aime</button>
<button class="act" data-a="save" aria-pressed="${!!S.saves[k.id]}"><i>${ICON.save}</i>Garder</button>
<button class="act" data-a="share"><i>${ICON.share}</i>Partager</button>
<button class="act" data-a="more" aria-label="Plus de ${th.n}"><i>${ICON.more}</i>Thème</button>
</div>${nextHTML(c)}</article>`};

/* header */
const streak=()=>{let d=new Date(),n=0;if(!S.hist[dkey(d)])d.setDate(d.getDate()-1);while(S.hist[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n};
const head=()=>{$('stk').textContent=streak()+' j';$('tdy').textContent='· '+(S.hist[today()]||0)+" aujourd'hui"};
const chips=()=>{const f=S.follows,o=TIDS.filter(t=>!f.includes(t)),c=t=>`<button class="chip" data-chip="${t}" aria-pressed="${S.cur===t}"><i style="background:${TH[t].c}"></i>${TH[t].n}</button>`;
 $('chips').innerHTML=`<button class="chip" data-chip="pour-toi" aria-pressed="${S.cur==='pour-toi'}">Pour toi</button>`+f.map(c).join('')+(f.length&&o.length?'<span class="sep"></span>':'')+o.map(c).join('')};

/* personalised feed: followed themes first, a dose of discovery, unseen before seen, series kept whole */
let UNITS=null,POOL={},queue=[],last=null;
const BOOT=Date.now(),SERP=.2;
/* units per theme: i = independent micas (swipe gives related micas), s = whole series (swipe gives the next part) */
const units=()=>{if(UNITS)return UNITS;UNITS={};for(const t of TIDS)UNITS[t]={i:[],s:[]};const done=new Set();
 for(const k of all()){if(!k.serie){UNITS[k.t].i.push([k]);continue}const g=k.t+'|'+k.serie;if(done.has(g))continue;done.add(g);UNITS[k.t].s.push(SER[g])}return UNITS};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const order=u=>{const un=u.filter(x=>x.some(k=>!S.seen[k.id]));return shuffle(un).concat(shuffle(u.filter(x=>!un.includes(x))))};
const fill=t=>{const u=units()[t];if(!POOL[t])POOL[t]={i:[],s:[]};if(!POOL[t].i.length)POOL[t].i=order(u.i);if(!POOL[t].s.length)POOL[t].s=order(u.s)};
const fr=a=>!!a[0]&&a[0].some(k=>!S.seen[k.id]);
const fresh=t=>{fill(t);return fr(POOL[t].i)||fr(POOL[t].s)};
/* mostly independent micas, a whole series now and then; unseen first */
const nextUnit=t=>{fill(t);const P=POOL[t],fi=fr(P.i),fs=fr(P.s),ser=fs&&(!fi||Math.random()<SERP);return (ser?P.s:P.i).shift()||(ser?P.i:P.s).shift()};
const counts=m=>{const c={};for(const id in m){const k=byId(id);if(k)c[k.t]=(c[k.t]||0)+1}return c};
const weigh=(ts,lk)=>ts.map(t=>[t,Math.min(4,Math.max(.3,1+.12*(S.aff[t]||0)+.25*(lk[t]||0)))*(fresh(t)?1:.03)]);
const draw=w=>{let s=w.reduce((a,x)=>a+x[1],0)*Math.random();for(const [t,v] of w)if((s-=v)<=0)return t;return w[w.length-1][0]};
const pick=()=>{const out=[];
 if(S.cur!=='pour-toi'){for(let i=0;i<10;i++){const u=nextUnit(S.cur);if(!u)break;out.push({u,d:0})}return out}
 const F=S.follows.length?S.follows:TIDS,O=TIDS.filter(t=>!F.includes(t)),p=[.06,.2,.38][S.disc],lk=counts(S.likes);
 for(let i=0;i<12;i++){const disc=O.length&&Math.random()<p,pool=disc?O:F;let w=weigh(pool,lk);if(w.length>1&&last)w=w.filter(x=>x[0]!==last);const t=draw(w);last=t;const u=nextUnit(t);if(u)out.push({u,d:disc?1:0})}
 return out};
/* one unit per screen: scroll down for another topic, swipe sideways for the next part of a series, or a related mica */
const WS=new Map(),words=k=>{let w=WS.get(k.id);if(!w){w=new Set((k.h+' '+k.b).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{5,}/g)||[]);WS.set(k.id,w)}return w};
const related=(k,n)=>{const w=words(k);return all().filter(x=>x.t===k.t&&x.id!==k.id&&(!x.serie||x.serie!==k.serie)).map(x=>{let o=0;for(const v of words(x))if(w.has(v))o++;return [x,o+(S.seen[x.id]?-.6:0)+Math.random()*.5]}).sort((a,b)=>b[1]-a[1]).slice(0,n).map(a=>a[0])};
const unitHTML=(u,d,key)=>{if(u.length===1&&!u[0].mine){const l=[u[0],...related(u[0],4)];if(l.length>1)return `<section class="unit"><div class="lane">${l.map((k,i)=>cardHTML(k,key,d,{i:i+1,n:l.length,next:l[i+1]?.h,rel:1})).join('')}</div></section>`}
 return u.length>1?`<section class="unit"><div class="lane">${u.map(k=>cardHTML(k,key,d)).join('')}</div></section>`:`<section class="unit">${cardHTML(u[0],key,d)}</section>`};
const arm=f=>f.querySelectorAll('.unit:not([data-o])').forEach(x=>{x.dataset.o=1;x.querySelectorAll('.card').forEach(c=>io.observe(c));const r=x.querySelector('.lane');if(r&&!x.dataset.at&&r.querySelector('.ser')?.textContent.startsWith('Série')){const cs=[...r.children],i=cs.findIndex(c=>!S.seen[c.dataset.id]);if(i>0&&i<cs.length)r.scrollLeft=cs[i].offsetLeft}});
const more=()=>{const f=$('v-feed');
 if(!queue.length)queue=pick();if(!queue.length)return;
 const lid=f.lastElementChild?.querySelector('.card')?.dataset.id;if(queue[0].u[0].id===lid&&queue.length>1)queue.push(queue.shift());
 f.insertAdjacentHTML('beforeend',queue.splice(0,6).map(e=>unitHTML(e.u,e.d,'q')).join(''));arm(f);
 if(f.children.length>40){const cur=f.children[Math.round(f.scrollTop/f.clientHeight)];for(let i=0;i<15;i++){const c=f.firstElementChild;if(c===cur)break;c.querySelectorAll('.card').forEach(x=>io.unobserve(x));c.remove()}if(cur)f.scrollTop=cur.offsetTop}
};
const nextUnitEl=c=>{const f=$('v-feed'),u=c.closest('.unit');if(!u.nextElementSibling)more();const n=u.nextElementSibling;if(n)f.scrollTo({top:n.offsetTop,behavior:'smooth'})};
const step=(c,dir)=>{const r=c.closest('.lane'),n=dir>0?c.nextElementSibling:c.previousElementSibling;if(r&&n){r.scrollTo({left:n.offsetLeft,behavior:'smooth'});return}if(dir>0)nextUnitEl(c)};
/* reading signals: time spent on a card says what interests you */
let curId=null,curT0=0;
const leave=()=>{if(!curId)return;const k=byId(curId),dt=(Date.now()-curT0)/1000;if(k){if(dt>8)S.aff[k.t]=Math.min(60,(S.aff[k.t]||0)+1);else if(dt<1.5)S.aff[k.t]=Math.max(-30,(S.aff[k.t]||0)-.3)}curId=null};
const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const c=e.target,id=c.dataset.id,k=byId(id);if(!k)continue;
 document.querySelectorAll('#v-feed .card.on').forEach(x=>x!==c&&x.classList.remove('on'));c.classList.add('on');
 document.documentElement.style.setProperty('--amb',c.style.getPropertyValue('--p')||TH[k.t].c);
 if(curId!==id){leave();curId=id;curT0=Date.now()}
 if(!S.seen[id]){S.seen[id]=Date.now();const d=today();S.hist[d]=(S.hist[d]||0)+1;
  save();head()}
 if($('onb').hidden&&c.closest('.lane')&&!c.previousElementSibling&&!localStorage.getItem('scio-tip')){localStorage.setItem('scio-tip','1');toast('Glisse → pour approfondir · ↓ pour changer de sujet',4200)}
 const cs=$('v-feed').children,u=c.closest('.unit');if(u===cs[cs.length-3]||u===cs[cs.length-1])more()}},{root:$('v-feed'),threshold:.6});
const feed=firstId=>{const f=$('v-feed');io.disconnect();f.innerHTML='';queue=[];
 const k=firstId&&byId(firstId);
 if(k){f.innerHTML=unitHTML(k.serie?SER[k.t+'|'+k.serie]:[k],0,'f');f.firstElementChild.dataset.at=1;arm(f);const r=f.querySelector('.lane');if(r&&k.serie)r.scrollLeft=r.children[k.n-1].offsetLeft}
 more();f.scrollTop=0;chips();
 if(!f.children.length)f.innerHTML='<div class="empty">Aucune mica ici pour l\'instant.</div>'};

/* actions */
const sync=id=>document.querySelectorAll(`.card[data-id="${CSS.escape(id)}"]`).forEach(c=>{c.querySelector('[data-a=like]').setAttribute('aria-pressed',!!S.likes[id]);c.querySelector('[data-a=save]').setAttribute('aria-pressed',!!S.saves[id])});
const bump=(id,v)=>{const k=byId(id);if(k)S.aff[k.t]=Math.max(-30,Math.min(60,(S.aff[k.t]||0)+v))};
const like=(id,force)=>{if(force&&S.likes[id])return;if(S.likes[id]){delete S.likes[id];bump(id,-2)}else{S.likes[id]=Date.now();bump(id,2)}save();sync(id)};
const keep=id=>{if(S.saves[id]){delete S.saves[id];bump(id,-3);toast('Retiré de ta réserve')}else{S.saves[id]=Date.now();bump(id,3);toast('Gardé dans ta réserve')}save();sync(id)};
const follow=t=>{const i=S.follows.indexOf(t);if(i<0){S.follows.push(t);toast(TH[t].n+' rejoint tes thèmes')}else{S.follows.splice(i,1);toast(TH[t].n+' retiré de tes thèmes')}save();
 document.querySelectorAll(`[data-follow="${t}"]`).forEach(b=>{const f=S.follows.includes(t);b.setAttribute('aria-pressed',f);if(b.classList.contains('mini'))b.textContent=f?'Suivi':'+ Suivre';if(b.classList.contains('fol')){b.innerHTML=f?ICON.check:ICON.plus;b.setAttribute('aria-label',(f?'Ne plus suivre ':'Suivre ')+TH[t].n)}});
 if(S.view==='me')me()};

/* views */
const VIEWS=['feed','explore','saved','me','create','potes'];
const show=v=>{if(S.view==='feed'&&v!=='feed')leave();S.view=v;save();for(const x of VIEWS)$('v-'+x).hidden=x!==v;
 const nv=v==='create'?'me':v;document.querySelectorAll('nav button').forEach(b=>b.dataset.v===nv?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('app').classList.toggle('fv',v==='feed');$('chips').hidden=v!=='feed';
 if(v==='explore')themes();if(v==='saved')saved();if(v==='me')me();if(v==='create')prev();if(v==='potes'){potes();palsLoad();syncInbox(1)}};
const goTheme=t=>{S.cur=t;save();show('feed');feed()};
const open=id=>{show('feed');feed(id)};
/* shared links: #m=<id>.<title hash> opens that mica */
const SHARE_BASE='https://greenvictorious.github.io/scio/';
const tH=s=>{let h=5381;for(const c of s)h=(h*33+c.codePointAt(0))>>>0;return h.toString(36).slice(-5)};
const shareUrl=k=>SHARE_BASE+'#m='+k.id+'.'+tH(k.h);
let pendingShare=null;
const findShared=()=>{const m=/^#m=([km]\d{1,6})\.([0-9a-z]{1,5})$/.exec(location.hash);if(!m)return null;let k=byId(m[1]);if(!k||tH(k.h)!==m[2])k=K.find(x=>tH(x.h)===m[2])||null;return k};
const openShared=()=>{if(!/^#m=/.test(location.hash))return;const k=findShared();try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}if(!k){toast('Cette mica n\'existe plus');return}if(!S.onb){pendingShare=k.id;return}open(k.id);toast('Une mica partagée par un pote',2600)};
addEventListener('hashchange',()=>{openShared();openAmi()});

/* potes : une boîte aux lettres entre amis (Worker Cloudflare, server/worker.js) ; seuls des identifiants de micas circulent */
const API='https://scio.loron.workers.dev';
const PALS=!!API&&self===top;
const CODE=/^[23456789A-HJKMNP-Z]{8}$/;
const qrM=s=>{const N=33,b=[...new TextEncoder().encode(s)];if(b.length>62)return null;const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};put(4,4);put(b.length,8);b.forEach(x=>put(x,8));put(0,Math.min(4,512-bits.length));while(bits.length%8)bits.push(0);
 const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0;d.length<64;p^=1)d.push(p?17:236);
 const EX=[],LG=[];for(let i=0,x=1;i<255;i++){EX[i]=x;LG[x]=i;x<<=1;if(x&256)x^=285}const mul=(a,c)=>a&&c?EX[(LG[a]+LG[c])%255]:0;
 let g=[1];for(let i=0;i<18;i++){const n=Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mul(c,EX[i])});g=n}
 const rs=x=>{const r=Array(18).fill(0);for(const v of x){const f=v^r.shift();r.push(0);for(let j=0;j<18;j++)r[j]^=mul(g[j+1],f)}return r};
 const B=[d.slice(0,32),d.slice(32)],E=B.map(rs),cw=[];for(let i=0;i<32;i++)cw.push(B[0][i],B[1][i]);for(let i=0;i<18;i++)cw.push(E[0][i],E[1][i]);
 const M=[...Array(N)].map(()=>Array(N).fill(0)),F=[...Array(N)].map(()=>Array(N).fill(0)),set=(x,y,v)=>{M[y][x]=v?1:0;F[y][x]=1};
 for(const [cx,cy] of [[0,0],[N-7,0],[0,N-7]])for(let i=-1;i<8;i++)for(let j=-1;j<8;j++){const x=cx+j,y=cy+i;if(x<0||y<0||x>=N||y>=N)continue;const r=Math.max(Math.abs(i-3),Math.abs(j-3));set(x,y,r!==2&&r!==4)}
 for(let i=8;i<N-8;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(26+j,26+i,Math.max(Math.abs(i),Math.abs(j))!==1);
 const fm=0x5412,bit=i=>fm>>i&1;
 for(let i=0;i<6;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
 for(let i=0;i<8;i++)set(N-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,N-15+i,bit(i));set(8,N-8,1);
 let k=0;for(let r=N-1;r>=1;r-=2){if(r===6)r=5;for(let v=0;v<N;v++)for(let j=0;j<2;j++){const x=r-j,up=((r+1)&2)===0,y=up?N-1-v:v;if(F[y][x])continue;let on=k<cw.length*8?cw[k>>3]>>(7-(k&7))&1:0;k++;if((x+y)%2===0)on^=1;M[y][x]=on}}
 return M};
const qrSVG=s=>{const M=qrM(s);if(!M)return '';let p='';M.forEach((row,y)=>row.forEach((v,x)=>{if(v)p+=`M${x+4} ${y+4}h1v1h-1z`}));return `<svg class="qr" viewBox="0 0 41 41" role="img" aria-label="QR code"><rect width="41" height="41" fill="#fff"/><path d="${p}" fill="#000"/></svg>`};
let palBusy=0,lastSync=0,pendingAmi=null,SHK=null,SEL=new Set(),nameT=0;
const api=(p,o={})=>{const c=new AbortController(),tm=setTimeout(()=>c.abort(),9000);return fetch(API+p,{method:o.m||'GET',headers:Object.assign({'Content-Type':'application/json'},S.fr?{Authorization:'Bearer '+S.fr.id+'.'+S.fr.tok}:{}),body:o.b?JSON.stringify(o.b):undefined,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok){if(r.status===401&&S.fr&&p!=='/v1/hello')lost();throw {st:r.status}}return j}).catch(e=>{throw e&&e.st?e:{st:0}}).finally(()=>clearTimeout(tm))};
const errMsg=e=>e.st===0?'Pas de connexion, réessaie':e.st===429?'Trop d\'essais pour aujourd\'hui':'Oups, réessaie plus tard';
const lost=()=>{S.fr=null;S.pals=[];save();if(S.view==='potes')potes();toast('Ton accès potes a été réinitialisé')};
const badge=()=>{if(!PALS)return;const n=S.inbox.filter(x=>!x.r&&byId(x.k)).length,b=$('bdg');b.hidden=!n;b.textContent=n>9?'9+':n;document.querySelector('nav [data-v=potes]').setAttribute('aria-label','Potes'+(n?', '+pl(n,'mica reçue','micas reçues'):''))};
const ago=t=>{const s=(Date.now()-t)/1e3;return s<90?'à l\'instant':s<3600?'il y a '+Math.round(s/60)+' min':s<86400?'il y a '+Math.round(s/3600)+' h':'il y a '+pl(Math.round(s/86400),'jour')};
const potes=()=>{const v=$('v-potes');
 if(!S.fr){v.innerHTML=`<div class="pad"><h1>Potes</h1><p class="lead">Envoie des micas à tes potes : elles arrivent direct dans leur app Scio, dans cet onglet.</p>${pendingAmi?'<div class="inv"><p>Un pote t\'invite ! Choisis ton pseudo pour l\'ajouter.</p></div>':''}<form id="pa-on" style="margin-top:14px"><label for="pa-name">Ton pseudo, vu par tes potes<input id="pa-name" maxlength="24" placeholder="Ex. Léa" value="${esc(S.name)}" autocomplete="nickname" required></label><button class="btn" id="pa-go">${pendingAmi?'Activer et ajouter mon pote':'Activer'}</button></form><p class="hint">Pas de compte ni de mot de passe. Seuls ton pseudo, ta liste de potes et les micas envoyées passent par le serveur de Scio.</p></div>`;return}
 const rc=S.inbox.map(x=>{const k=byId(x.k);return k?`<button class="rcv${x.r?'':' new'}" data-rcv="${esc(x.mid)}" style="${vars(k.t)}"><b>${esc(k.h)}</b><small>De ${esc(x.n)} · ${ago(x.t)}</small></button>`:''}).join('');
 v.innerHTML=`<div class="pad"><h1>Potes</h1>
${pendingAmi?`<div class="inv"><p>Ajouter le pote au code <b>${pendingAmi}</b> ?</p><button class="btn" id="pa-ami">Ajouter</button></div>`:''}
<h2 class="sh">Reçues</h2>${rc||'<p class="hint">Les micas que tes potes t\'envoient arriveront ici.</p>'}
<h2 class="sh">Tes potes</h2>${S.pals.length?S.pals.map(p=>`<div class="pal"><span class="av sm" aria-hidden="true">${esc((p.n[0]||'?').toUpperCase())}</span><span>${esc(p.n)}</span><button class="x" data-unpal="${p.id}" aria-label="Retirer ${esc(p.n)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join(''):'<p class="hint">Pas encore de potes : montre-leur ton QR code ou ajoute leur code.</p>'}
<h2 class="sh">Ajouter un pote</h2><form class="addp" id="pa-add"><input id="pa-code" maxlength="10" placeholder="Son code" aria-label="Code de ton pote" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="btn">Ajouter</button></form>
<h2 class="sh">Ton code pote</h2><div class="mycode">${qrSVG(SHARE_BASE+'#ami='+S.fr.id)}<b>${S.fr.id}</b><p class="hint">Ton pote scanne ce QR code avec l'appareil photo de son téléphone, ou tape ton code.</p><button class="ghost" id="pa-inv">Inviter par message</button></div>
<p class="note">Une mica envoyée attend jusqu'à 60 jours que ton pote ouvre l'app.</p></div>`};
const palsLoad=()=>{if(!PALS||!S.fr)return;api('/v1/friends').then(a=>{if(!Array.isArray(a))return;S.pals=a.filter(x=>x&&CODE.test(x.id)).slice(0,200).map(x=>({id:x.id,n:String(x.n||'Un pote').slice(0,24)}));save();if(S.view==='potes'&&!document.activeElement?.closest('#v-potes form'))potes();if(!$('sheet').hidden)sheetList()}).catch(()=>{})};
const syncInbox=force=>{if(!PALS||!S.fr||palBusy||(!force&&Date.now()-lastSync<20000))return;palBusy=1;lastSync=Date.now();
 api('/v1/inbox').then(a=>{if(!Array.isArray(a)||!a.length)return;const have=new Set(S.inbox.map(x=>x.mid));const nw=a.filter(x=>x&&typeof x.id==='string'&&/^[0-9A-Za-z_-]{1,40}$/.test(x.id)&&!have.has(x.id)&&/^[km]\d{1,6}$/.test(x.m)).map(x=>({mid:x.id,k:x.m,n:String(x.n||'Un pote').slice(0,24),t:Math.min(Date.now(),+x.t||Date.now()),r:0}));
  if(nw.length){S.inbox=nw.reverse().concat(S.inbox).slice(0,100);save();badge();if(S.view==='potes')potes();toast(nw.length>1?pl(nw.length,'mica reçue','micas reçues')+' de tes potes':nw[0].n+' t\'a envoyé une mica',2600)}
  return api('/v1/inbox/ack',{m:'POST',b:{ids:a.map(x=>x&&x.id).filter(x=>typeof x==='string')}})}).catch(()=>{}).finally(()=>{palBusy=0})};
const addPal=raw=>{const c=String(raw||'').toUpperCase().replace(/[^0-9A-Z]/g,'');if(!CODE.test(c)){toast('Un code fait 8 caractères');return}if(c===S.fr.id){toast('C\'est ton propre code');return}
 api('/v1/friends',{m:'POST',b:{code:c}}).then(x=>{pendingAmi=null;if(!S.pals.some(p=>p.id===x.id))S.pals.push({id:x.id,n:String(x.n||'Un pote').slice(0,24)});save();potes();toast(String(x.n||'Ton pote').slice(0,24)+' fait partie de tes potes')}).catch(e=>toast(e.st===404?'Ce code n\'existe pas':errMsg(e)))};
const activate=()=>{const n=$('pa-name').value.trim().slice(0,24);if(!n){toast('Choisis un pseudo');return}const b=$('pa-go');b.disabled=true;
 api('/v1/hello',{m:'POST',b:{n}}).then(x=>{if(!CODE.test(x.id)||!/^[A-Za-z0-9_-]{43}$/.test(x.tok))throw {st:500};S.fr={id:x.id,tok:x.tok};if(!S.name.trim())S.name=n;save();potes();toast('C\'est activé !');if(pendingAmi)addPal(pendingAmi)}).catch(e=>{toast(errMsg(e));b.disabled=false})};
const openAmi=()=>{const m=/^#ami=([0-9A-Za-z]{8})$/.exec(location.hash);if(!m)return;try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}const c=m[1].toUpperCase();if(!PALS||!CODE.test(c)||(S.fr&&c===S.fr.id))return;if(S.pals.some(p=>p.id===c)){toast('Vous êtes déjà potes');return}pendingAmi=c;if(S.onb){closeSheet();show('potes')}};
const linkShare=k=>{const u=shareUrl(k),txt='« '+k.h+' » : à lire sur Scio';if(navigator.share)navigator.share({title:k.h,text:txt,url:u}).catch(()=>{});else navigator.clipboard.writeText(txt+'\n'+u).then(()=>toast('Lien copié')).catch(()=>toast('Copie impossible ici'))};
const sheetList=()=>{const l=$('sh-l');if(!S.fr||!S.pals.length){l.innerHTML=`<p class="hint" style="margin:0 0 6px">${S.fr?'Tu n\'as pas encore de potes dans Scio.':'Active les potes pour leur envoyer des micas direct dans leur app.'}</p><button class="ghost" data-v="potes">${S.fr?'Ajouter des potes':'Activer les potes'}</button>`;$('sh-go').hidden=true;return}
 $('sh-go').hidden=false;l.innerHTML=S.pals.map(p=>`<button class="to" data-to="${p.id}" aria-pressed="${SEL.has(p.id)}"><span class="av sm" aria-hidden="true">${esc((p.n[0]||'?').toUpperCase())}</span><span>${esc(p.n)}</span><i>${ICON.check}</i></button>`).join('');goBtn()};
const goBtn=()=>{const n=SEL.size,b=$('sh-go');b.disabled=!n;b.textContent=n?'Envoyer'+(n>1?' à '+n+' potes':''):'Choisis un pote'};
const openSheet=k=>{SHK=k;SEL=new Set();$('toast').classList.remove('on');$('sh-s').textContent=k.h;sheetList();$('sheet').hidden=false;palsLoad()};
const closeSheet=()=>{$('sheet').hidden=true;SHK=null};
const sendNow=()=>{const k=SHK,to=[...SEL];if(!k||!to.length)return;const b=$('sh-go');b.disabled=true;b.textContent='Envoi…';
 api('/v1/send',{m:'POST',b:{to,m:k.id}}).then(x=>{closeSheet();const n=+x.sent||0;if(!n){toast('Pas envoyée : vous n\'êtes plus potes ?');palsLoad();return}const p=S.pals.find(p=>p.id===to[0]);toast(n>1?'Envoyée à '+n+' potes':'Envoyée à '+(p?p.n:'ton pote'))}).catch(e=>{toast(errMsg(e));goBtn()})};
if(PALS){document.querySelector('nav').classList.add('n5');document.querySelector('nav [data-v=potes]').hidden=false}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncInbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sheet').hidden)closeSheet()});
document.addEventListener('submit',e=>{if(e.target.id==='pa-add'){e.preventDefault();addPal($('pa-code').value)}if(e.target.id==='pa-on'){e.preventDefault();activate()}});

const seenIn=t=>{let n=0,s=0;for(const k of all())if(k.t===t){n++;if(S.seen[k.id])s++}return [n,s]};
const tile=t=>{const v=TH[t],[n,s]=seenIn(t),f=S.follows.includes(t),P=pic(t,t+'~');return `<div class="tile${P?' pic':v.dk?' dk':''}" style="${vars(t)}${pv(P)}"><button class="go" data-go="${t}">${P?pimg(P,1):`<b class="tl" aria-hidden="true">${TH[t].n[0]}</b>`}<h3>${v.n}</h3><span>${pl(n,'mica')} · ${n?Math.round(100*s/n):0} % lu</span><span class="bar"><b style="width:${n?Math.max(2,100*s/n):0}%"></b></span></button><button class="fol" data-follow="${t}" aria-pressed="${f}" aria-label="${f?'Ne plus suivre':'Suivre'} ${v.n}">${f?ICON.check:ICON.plus}</button></div>`};
const themes=()=>{const f=S.follows,o=TIDS.filter(t=>!f.includes(t));
 $('themes').innerHTML=(f.length?`<h2 class="sh">Tes thèmes</h2><div class="grid">${f.map(tile).join('')}</div>`:'')+`<h2 class="sh">${f.length?'À découvrir':'Tous les thèmes'}</h2><div class="grid">${o.map(tile).join('')}</div>`};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let NX=null;
const row=(k,x)=>`<div class="row"><button class="th" data-open="${esc(k.id)}" style="${vars(k.t)}" aria-label="Ouvrir ${esc(k.h)}">${(P=>P?pimg(P,1):`<b class="tl">${esc(ini(k.h))}</b>`)(picFor(k))}</button><button data-open="${esc(k.id)}" style="text-align:left"><h3>${esc(k.h)}</h3><p>${TH[k.t].n}${k.serie?' · '+esc(k.serie):''} — ${esc(k.b)}</p></button>${x||''}</div>`;
const search=()=>{const q=norm($('q').value.trim()),r=$('results');$('themes').hidden=!!q;r.hidden=!q;if(!q)return;
 if(!NX)NX=all().map(k=>[norm(k.h+' '+(k.serie||'')+' '+k.b+' '+TH[k.t].n),k]);
 const ws=q.split(/\s+/),hit=NX.filter(([s])=>ws.every(w=>s.includes(w))).map(x=>x[1]).sort((a,b)=>norm(b.h).includes(q)-norm(a.h).includes(q));
 r.innerHTML=hit.length?`<p class="lead">${pl(hit.length,'résultat')}${hit.length>60?', les 60 premiers':''}</p>`+hit.slice(0,60).map(k=>row(k)).join(''):'<div class="empty"><p>Aucune mica ne correspond. Essaie un autre mot.</p></div>'};

const saved=()=>{const ids=Object.keys(S.saves).sort((a,b)=>S.saves[b]-S.saves[a]).filter(byId);
 $('savedLead').textContent=ids.length?`${pl(ids.length,'mica')} ${ids.length>1?'gardées':'gardée'} pour plus tard.`:'Les micas que tu gardes pour plus tard.';
 $('savedList').innerHTML=ids.length?ids.map(id=>row(byId(id),`<button class="x" data-unsave="${esc(id)}" aria-label="Retirer de la réserve">${ICON.x}</button>`)).join(''):`<div class="empty">${ICON.save}<p>Touche « Garder » sur une mica pour la retrouver ici.</p></div>`};

/* profile */
const score=()=>{const lk=counts(S.likes),sv=counts(S.saves),sn=counts(S.seen);return TIDS.map(t=>[t,Math.max(0,(S.follows.includes(t)?4:0)+(S.aff[t]||0)+2*(lk[t]||0)+3*(sv[t]||0)+.2*(sn[t]||0))]).sort((a,b)=>b[1]-a[1])};
const series=()=>{const on=[],done=[];for(const g in SER){const a=SER[g],s=a.filter(k=>S.seen[k.id]).length;if(s===a.length)done.push(g);else if(s)on.push([g,a,s,Math.max(...a.map(k=>S.seen[k.id]||0))])}on.sort((a,b)=>b[3]-a[3]);return {on,done}};
const DAYS='DLMMJVS';
const fmtDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})};
const me=()=>{const sc=score(),top=sc[0][1]>0?sc[0][0]:(S.follows[0]||'astro'),th=TH[top],{on,done}=series(),nSeen=Object.keys(S.seen).length,nLike=Object.keys(S.likes).length,st=streak();
 const wk=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);wk.push([DAYS[d.getDay()],S.hist[dkey(d)]||0,i===0])}const mx=Math.max(1,...wk.map(x=>x[1]));
 const tops=sc.filter(x=>x[1]>0).slice(0,6),tm=tops.length?tops[0][1]:1;
 const HP=pic(top,'me');$('v-me').innerHTML=`<div class="hero${HP?' pic':th.dk?' dk':''}" style="${vars(top)}${pv(HP)}">${HP?pimg(HP):''}<div><div class="av" aria-hidden="true">${esc((S.name.trim()[0]||'?').toUpperCase())}</div><input id="p-name" maxlength="24" placeholder="Ton pseudo" aria-label="Ton pseudo" value="${esc(S.name)}" autocomplete="nickname"><p>Curieux·se depuis le ${fmtDate(S.since)}${sc[0][1]>0?`<br>Thème phare : <b>${th.n}</b>`:''}</p></div>${HP?'':`<b class="tl" aria-hidden="true">${th.n[0]}</b>`}</div>
<div class="pad">
<div class="stats"><div class="stat hot"><b>${st}</b><span>${st>1?'jours d\'affilée':'jour d\'affilée'}</span></div><div class="stat"><b>${nSeen}</b><span>${nSeen>1?'micas lues':'mica lue'}</span></div><div class="stat"><b>${done.length}</b><span>${done.length>1?'séries terminées':'série terminée'}</span></div><div class="stat"><b>${nLike}</b><span>${nLike>1?'micas aimées':'mica aimée'}</span></div></div>
<h2 class="sh">Ta semaine</h2><div class="week">${wk.map(([l,n,t])=>`<div${t?' class="now"':''}><em>${n||''}</em><i style="height:${Math.round(100*n/mx)}%"></i>${l}</div>`).join('')}</div>
<h2 class="sh">Ce qui te passionne</h2>${tops.length?tops.map(([t,v])=>`<div class="aff" style="${vars(t)}"><span>${TH[t].n}</span><div><b style="width:${Math.max(4,Math.round(100*v/tm))}%"></b></div><span>${Math.round(100*v/tm)}</span></div>`).join('')+'<p class="hint">Calculé à partir de tes thèmes, tes j\'aime, ta réserve et le temps passé sur chaque mica.</p>':'<p class="hint">Lis, aime et garde des micas : ton profil se dessinera ici.</p>'}
<h2 class="sh">Séries en cours</h2>${on.length?on.slice(0,6).map(([g,a,s])=>{const k=a.find(x=>!S.seen[x.id]);return `<div class="ongo" style="${vars(a[0].t)}"><div><h3>${esc(a[0].serie)}</h3><small>${TH[a[0].t].n} · ${s}/${a.length}</small></div><button class="pill" data-open="${esc(k.id)}">Reprendre</button><span class="bar"><b style="width:${100*s/a.length}%"></b></span></div>`}).join(''):'<p class="hint">Quand tu commences une série, tu la retrouves ici pour la finir.</p>'}
<h2 class="sh">Tes thèmes</h2>${S.follows.length?`<div class="tags">${S.follows.map(t=>`<span style="${vars(t)}">${TH[t].n}</span>`).join('')}</div>`:'<p class="hint">Aucun thème suivi : ton fil pioche dans tout.</p>'}<button class="ghost" id="p-themes">Modifier mes thèmes</button>
<h2 class="sh">Découverte</h2><div class="segc" role="group" aria-label="Part de découverte dans le fil">${['Concentré','Équilibré','Curieux'].map((l,i)=>`<button data-disc="${i}" aria-pressed="${S.disc===i}">${l}</button>`).join('')}</div><p class="hint">${['Presque uniquement tes thèmes.','Environ une mica sur cinq vient d\'un thème que tu ne suis pas.','Beaucoup de surprises venues d\'autres thèmes.'][S.disc]}</p>
<h2 class="sh">Tes micas</h2><p class="hint" style="margin:0 0 10px">${S.mine.length?pl(S.mine.length,'mica écrite','micas écrites')+' par toi.':'Partage un fait qui t\'a marqué.'}</p><button class="btn" data-v="create">Écrire une mica</button>
<h2 class="sh">Tes données</h2><p class="hint" style="margin:0 0 10px">${S.fr?'Tout reste sur cet appareil, sauf ton pseudo, ta liste de potes et les micas que vous vous envoyez.':'Tout reste sur cet appareil : rien n\'est envoyé nulle part.'} ${self===top?'Fais une sauvegarde pour changer de téléphone.':'La sauvegarde se fait depuis l\'app installée.'}</p><div class="acts2">${self===top?'<button class="ghost" id="p-exp">Sauvegarder</button>':''}<button class="ghost" id="p-imp">Restaurer</button><button class="ghost" id="p-del">Tout effacer</button></div><input type="file" id="p-file" accept="application/json,.json" hidden>
<p class="note">Les images viennent de Wikimedia Commons : œuvres et photos du domaine public. Une mica n'affiche une image que si elle en parle.</p>
</div>`};

/* onboarding and theme picker */
let PK=new Set(),PKmin=3;
const picker=(first)=>{PK=new Set(S.follows);PKmin=first?3:1;$('onb-t').textContent=first?'Qu\'est-ce qui t\'intrigue ?':'Tes thèmes';$('onb-l').textContent=first?'Choisis au moins 3 thèmes pour composer ton fil. Les autres viendront parfois te surprendre.':'Ils forment le cœur de ton fil. Les autres restent à portée dans Explorer et en découverte.';$('onb-skip').textContent=first?'Passer pour l\'instant':'Annuler';
 $('pick').innerHTML=TIDS.map(t=>{const P=pic(t,t+'~');return `<button class="pk${P?' pic':TH[t].dk?' dk':''}" data-pick="${t}" aria-pressed="${PK.has(t)}" style="${vars(t)}${pv(P)}"><b class="ck">${ICON.check}</b>${P?pimg(P,1):`<b class="tl" aria-hidden="true">${TH[t].n[0]}</b>`}<span>${TH[t].n}</span></button>`}).join('');pkBtn();$('onb').hidden=false};
const pkBtn=()=>{const n=PK.size,b=$('onb-go');b.disabled=n<PKmin;b.textContent=n<PKmin?(PKmin>1?`Choisis ${PKmin-n} thème${PKmin-n>1?'s':''} de plus`:'Choisis un thème'):`C'est parti · ${pl(n,'thème')}`};

/* create */
$('f-theme').innerHTML=TIDS.map(k=>`<option value="${k}">${TH[k].n}</option>`).join('');
const draft=()=>({id:'u'+Date.now(),t:$('f-theme').value,h:$('f-title').value.trim()||'Ton titre ici',b:$('f-body').value.trim()||'Le texte de ta mica apparaîtra ici, tel qu\'il s\'affichera dans le fil.',s:$('f-src').value.trim(),mine:1});
const prev=()=>{$('prev').innerHTML=cardHTML(draft(),'p',0,null);$('f-cnt').textContent=$('f-body').value.length+' / 420';$('f-go').disabled=!($('f-title').value.trim()&&$('f-body').value.trim())};
$('form').addEventListener('input',prev);
$('form').addEventListener('submit',e=>{e.preventDefault();const d=draft();S.mine.unshift(d);IDX=null;UNITS=null;NX=null;POOL={};save();$('form').reset();prev();toast('Publié dans ton fil');S.cur='pour-toi';show('feed');feed(d.id)});

/* data: export, import, erase */
const exp=()=>{const b=new Blob([JSON.stringify({app:'scio',v:1,state:S})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='scio-sauvegarde-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Sauvegarde téléchargée')};
const imp=f=>{if(!f)return;if(f.size>5e6){toast('Fichier trop lourd');return}f.text().then(t=>{const o=JSON.parse(t);if(!o||o.app!=='scio'||!o.state)throw 0;S=clean(o.state);S.onb=1;save();IDX=null;UNITS=null;NX=null;POOL={};head();show('me');toast('Données restaurées')}).catch(()=>toast('Ce fichier n\'est pas une sauvegarde Scio'))};

/* events */
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-a]');if(!b)return;
 if(b.dataset.v){closeSheet();show(b.dataset.v);if(b.dataset.v==='feed'&&!$('v-feed').querySelector('.card'))feed();return}
 if(b.dataset.chip){goTheme(b.dataset.chip);b.scrollIntoView({inline:'center',block:'nearest'});return}
 if(b.dataset.go){goTheme(b.dataset.go);return}
 if(b.dataset.follow){follow(b.dataset.follow);return}
 if(b.dataset.open){open(b.dataset.open);return}
 if(b.dataset.unsave){keep(b.dataset.unsave);saved();return}
 if(b.dataset.pick){const t=b.dataset.pick;PK.has(t)?PK.delete(t):PK.add(t);b.setAttribute('aria-pressed',PK.has(t));pkBtn();return}
 if(b.dataset.disc){S.disc=+b.dataset.disc;queue=[];save();me();return}
 if(b.id==='onb-go'){S.follows=TIDS.filter(t=>PK.has(t));const first=!S.onb;S.onb=1;save();$('onb').hidden=true;queue=[];if(pendingAmi){show('potes');return}if(pendingShare){const id=pendingShare;pendingShare=null;S.cur='pour-toi';open(id);toast('Voici la mica de ton pote',2600);return}if(first||S.view==='feed'){S.cur='pour-toi';show('feed');feed()}else me();toast(first?'Ton fil est prêt':'Thèmes mis à jour');return}
 if(b.id==='onb-skip'){S.onb=1;save();$('onb').hidden=true;if(pendingAmi){show('potes');return}if(pendingShare){const id=pendingShare;pendingShare=null;open(id)}return}
 if(b.id==='sh-x'){closeSheet();return}
 if(b.id==='sh-go'){sendNow();return}
 if(b.id==='sh-link'){const k=SHK;closeSheet();if(k)linkShare(k);return}
 if(b.dataset.to){const id=b.dataset.to;SEL.has(id)?SEL.delete(id):SEL.add(id);b.setAttribute('aria-pressed',SEL.has(id));goBtn();return}
 if(b.dataset.rcv){const x=S.inbox.find(x=>x.mid===b.dataset.rcv);if(x){x.r=1;save();badge();open(x.k)}return}
 if(b.dataset.unpal){const p=S.pals.find(p=>p.id===b.dataset.unpal);if(p&&confirm('Retirer '+p.n+' de tes potes ?'))api('/v1/friends/'+p.id,{m:'DELETE'}).then(()=>{S.pals=S.pals.filter(x=>x.id!==p.id);save();potes()}).catch(e=>toast(errMsg(e)));return}
 if(b.id==='pa-ami'){addPal(pendingAmi);return}
 if(b.id==='pa-inv'){const u=SHARE_BASE+'#ami='+S.fr.id,t='Ajoute-moi sur Scio pour qu\'on s\'envoie des micas :';if(navigator.share)navigator.share({title:'Scio',text:t,url:u}).catch(()=>{});else navigator.clipboard.writeText(t+'\n'+u).then(()=>toast('Invitation copiée')).catch(()=>toast('Copie impossible ici'));return}
 if(b.id==='p-themes'){picker(false);return}
 if(b.id==='p-exp'){exp();return}
 if(b.id==='p-imp'){$('p-file').click();return}
 if(b.id==='p-del'){if(confirm('Effacer tout ton profil, tes j\'aime, ta réserve et tes micas sur cet appareil ?'+(S.fr?' Tes potes et tes micas reçues seront aussi effacés.':''))){const end=()=>{try{localStorage.removeItem('eclats-v1')}catch(x){}location.reload()};if(PALS&&S.fr)api('/v1/me',{m:'DELETE'}).then(end,end);else end()}return}
 const a=b.dataset.a,c=b.closest('.card');if(!a||!c)return;const id=c.dataset.id,k=byId(id);if(!k)return;
 if(a==='like')like(id);
 if(a==='save')keep(id);
 if(a==='share'){if(k.mine){const txt=k.h+'\n\n'+k.b+(k.s?'\n\nSource : '+k.s:'')+'\n\nÉcrit sur Scio';if(navigator.share)navigator.share({title:k.h,text:txt}).catch(()=>{});else navigator.clipboard.writeText(txt).then(()=>toast('Texte copié')).catch(()=>toast('Copie impossible ici'))}else if(PALS)openSheet(k);else linkShare(k)}
 if(a==='more')goTheme(k.t);
 if(a==='skip')nextUnitEl(c);
 if(a==='next')step(c,1);
});
document.addEventListener('input',e=>{if(e.target.id==='q')search();if(e.target.id==='p-name'){S.name=e.target.value.slice(0,24);save();if(PALS&&S.fr){clearTimeout(nameT);nameT=setTimeout(()=>{if(S.name.trim())api('/v1/name',{m:'POST',b:{n:S.name}}).catch(()=>{})},1500)}const av=document.querySelector('.av');if(av)av.textContent=(S.name.trim()[0]||'?').toUpperCase()}});
document.addEventListener('change',e=>{if(e.target.id==='p-file'){imp(e.target.files[0]);e.target.value=''}});
$('v-feed').addEventListener('dblclick',e=>{const c=e.target.closest('.card');if(!c||e.target.closest('button'))return;like(c.dataset.id,true);c.insertAdjacentHTML('beforeend','<svg class="burst" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>');setTimeout(()=>c.querySelector('.burst')?.remove(),750)});
let lastTap=0;$('v-feed').addEventListener('touchend',e=>{if(e.target.closest('button'))return;const n=Date.now();if(n-lastTap<300){e.preventDefault();e.target.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))}lastTap=n});
document.addEventListener('keydown',e=>{if(S.view!=='feed'||!$('onb').hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const f=$('v-feed');if(['ArrowDown','j'].includes(e.key)){e.preventDefault();f.scrollBy({top:f.clientHeight,behavior:'smooth'})}if(['ArrowUp','k'].includes(e.key)){e.preventDefault();f.scrollBy({top:-f.clientHeight,behavior:'smooth'})}const c=f.querySelector('.card.on');if(c&&['ArrowRight','l'].includes(e.key)){e.preventDefault();step(c,1)}if(c&&['ArrowLeft','h'].includes(e.key)){e.preventDefault();step(c,-1)}});
addEventListener('visibilitychange',()=>{if(document.hidden){leave();save()}else if(S.view==='feed'){const c=document.querySelector('#v-feed .card.on');if(c){curId=c.dataset.id;curT0=Date.now()}}});
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.classList.contains('qr'))t.style.opacity=0},true);
new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',$('hdr').offsetHeight+'px')).observe($('hdr'));

head();chips();show(S.view==='create'?'me':S.view);feed();if(!S.onb)picker(true);
fetch('micas.json').then(r=>r.json()).then(a=>{a.forEach((r,i)=>{if(!Array.isArray(r)||!has(r[0])||typeof r[1]!=='string'||typeof r[2]!=='string')return;const k={id:'m'+i,t:r[0],h:r[1],b:r[2],s:typeof r[3]==='string'?r[3]:''};if(typeof r[4]==='string'&&r[4]){k.serie=r[4];const g=k.t+'|'+k.serie;(SER[g]=SER[g]||[]).push(k);k.n=SER[g].length}K.push(k)});for(const g in SER)SER[g].forEach(k=>k.of=SER[g].length);IDX=null;UNITS=null;NX=null;POOL={};queue=[];
 if(S.view==='feed'){const f=$('v-feed'),c=f.querySelector('.card.on')||f.firstElementChild,u=c&&c.closest('.unit');
  if(!u||c.classList.contains('empty')||f.children.length<4||(u===f.firstElementChild&&!u.dataset.at&&(S.seen[c.dataset.id]||0)<BOOT))feed();
  else{while(u.nextElementSibling){u.nextElementSibling.querySelectorAll('.card').forEach(x=>io.unobserve(x));u.nextElementSibling.remove()}more()}}
 if(S.view==='explore')themes();if(S.view==='saved')saved();if(S.view==='me')me();if(S.view==='potes')potes();badge();openShared();openAmi();syncInbox(1)}).catch(()=>{});
}
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=1;location.reload()}});addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}))}
