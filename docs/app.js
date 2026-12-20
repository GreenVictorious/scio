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
 inventions:{n:'Inventions',c:'#0e7490',f:'#fff'}
};
const K=[
['histoire','Cléopâtre est plus proche de nous que des pyramides','La grande pyramide de Gizeh date d\'environ 2560 av. J.-C. Cléopâtre meurt en 30 av. J.-C., soit environ 2 500 ans plus tard. Entre elle et nous, il s\'est écoulé « seulement » un peu plus de 2 000 ans.','Chronologie de l\'Égypte ancienne'],
['histoire','Les Vikings n\'avaient pas de casques à cornes','Aucun casque à cornes n\'a été retrouvé dans une tombe viking. L\'image vient surtout des costumes créés pour l\'opéra L\'Anneau du Nibelung de Wagner, en 1876. Le seul casque viking presque complet connu, celui de Gjermundbu, est une simple calotte de fer.','Musée d\'histoire culturelle d\'Oslo'],
['histoire','La guerre la plus courte a duré moins d\'une heure','Le 27 août 1896, le Royaume-Uni bombarde le palais du sultan de Zanzibar. Le sultan fuit et le cessez-le-feu tombe après 38 à 45 minutes selon les récits. On la cite souvent comme la guerre la plus courte de l\'histoire.','Guerre anglo-zanzibarite, 1896'],
['histoire','Napoléon n\'était pas petit','On l\'a mesuré à 5 pieds 2 pouces… en unités françaises, soit environ 1,69 m. Les Anglais ont lu ce chiffre en pieds anglais, plus courts, et en ont tiré 1,57 m. Il avait en réalité une taille dans la moyenne des Français de son époque.','Rapport d\'autopsie, 1821'],
['histoire','Oxford est plus ancienne que l\'Empire aztèque','On enseigne à Oxford dès 1096. Tenochtitlan, la capitale aztèque, n\'est fondée qu\'en 1325. L\'université avait donc plus de deux siècles quand la cité naissait sur son lac.','Université d\'Oxford'],
['nature','La pieuvre a trois cœurs et du sang bleu','Deux cœurs poussent le sang vers les branchies, le troisième l\'envoie dans le reste du corps. Son sang transporte l\'oxygène grâce à l\'hémocyanine, une molécule à base de cuivre, d\'où sa couleur bleue.','Biologie des céphalopodes'],
['nature','Une forêt entière peut être un seul être vivant','Pando, en Utah, ressemble à une forêt de trembles. En réalité, ses quelque 47 000 troncs partagent un même système de racines et un même ADN. Ce clone pèse environ 6 000 tonnes, l\'un des organismes les plus lourds connus.','US Forest Service'],
['nature','Les loutres de mer se tiennent la main pour dormir','Pour ne pas dériver pendant leur sommeil, les loutres de mer flottent sur le dos en groupe et s\'agrippent les unes aux autres, ou s\'enroulent dans les algues. Ces radeaux peuvent réunir des dizaines d\'individus.','Monterey Bay Aquarium'],
['nature','Le tardigrade a survécu au vide spatial','En 2007, des tardigrades déshydratés ont voyagé dix jours à l\'extérieur d\'un satellite. Revenus sur Terre et réhydratés, une partie d\'entre eux s\'est réveillée et s\'est même reproduite. Ces animaux d\'un demi-millimètre se mettent en pause en séchant.','Mission FOTON-M3'],
['nature','Sous la forêt, un réseau de champignons','Les champignons mycorhiziens s\'enroulent autour des racines et forment un réseau qui échange eau, sucres et minéraux avec les arbres. On parle parfois de « wood wide web ». Jusqu\'où les arbres « s\'entraident » par ce réseau reste débattu chez les chercheurs.','Écologie forestière'],
['astro','Sur Vénus, un jour dure plus qu\'une année','Vénus met environ 243 jours terrestres à tourner sur elle-même, mais seulement 225 à faire le tour du Soleil. Et elle tourne à l\'envers : là-bas, le Soleil se lève à l\'ouest.','NASA'],
['astro','Le Soleil que tu vois a 8 minutes de retard','Sa lumière met environ 8 minutes et 20 secondes à parcourir les 150 millions de kilomètres qui nous séparent. Si le Soleil disparaissait, on ne le remarquerait qu\'au bout de ce délai.','Unité astronomique'],
['astro','Une cuillère d\'étoile à neutrons pèse un milliard de tonnes','Une étoile à neutrons concentre plus que la masse du Soleil dans une boule d\'une vingtaine de kilomètres. La matière y est si dense qu\'une cuillère à café pèserait de l\'ordre d\'un milliard de tonnes sur Terre.','Astrophysique stellaire'],
['astro','Plus d\'étoiles que de grains de sable','Selon les estimations, l\'univers observable compterait entre 10²² et 10²⁴ étoiles. Les plages et déserts de la Terre contiendraient environ 10¹⁸ à 10¹⁹ grains de sable. Il y aurait donc des milliers d\'étoiles par grain.','Estimations d\'astronomes'],
['astro','Les pas d\'Armstrong sont toujours sur la Lune','Sans vent ni pluie, rien n\'efface les empreintes laissées en 1969. Seuls les micrométéorites et le rayonnement les usent, très lentement. Elles pourraient tenir des millions d\'années.','Programme Apollo'],
['physique','Ton GPS utilise la relativité d\'Einstein','Les horloges des satellites GPS avancent d\'environ 38 microsecondes par jour par rapport aux nôtres : elles subissent moins la gravité et vont très vite. Sans correction, la position dériverait d\'une dizaine de kilomètres chaque jour.','Relativité restreinte et générale'],
['physique','Tu ne touches jamais vraiment rien','Quand ta main se pose sur une table, les électrons de ses atomes repoussent ceux de la table. Ce que tu ressens comme un contact est cette répulsion électromagnétique, à une distance minuscule.','Électromagnétisme'],
['physique','Le verre ne coule pas avec le temps','On dit que les vitraux anciens sont plus épais en bas parce que le verre coulerait lentement. Faux : à température ambiante, il faudrait des milliards d\'années. Les vitraux étaient inégaux dès leur fabrication, et on posait souvent le côté épais en bas.','Physique des verres'],
['physique','L\'humanité tiendrait dans un morceau de sucre','Un atome est presque entièrement vide : son noyau est 100 000 fois plus petit que lui. Si l\'on retirait tout ce vide, la matière de tous les humains se tasserait dans un volume proche de celui d\'un morceau de sucre.','Physique nucléaire'],
['physique','L\'eau chaude peut geler plus vite que la froide','C\'est l\'effet Mpemba, du nom d\'un lycéen tanzanien qui l\'a signalé en 1963. Évaporation, courants dans l\'eau, gaz dissous : plusieurs explications existent, et les physiciens débattent encore pour savoir quand et pourquoi il se produit.','Effet Mpemba'],
['ia','Le test de Turing est né d\'un jeu de salon','En 1950, Alan Turing propose de remplacer la question « les machines peuvent-elles penser ? » par un « jeu de l\'imitation » : un juge converse par écrit et doit deviner qui est la machine.','A. Turing, Computing Machinery and Intelligence'],
['ia','« Intelligence artificielle » date de 1956','L\'expression est choisie par John McCarthy pour un atelier d\'été au Dartmouth College. Ses organisateurs pensaient faire de grands progrès en deux mois avec une dizaine de chercheurs.','Conférence de Dartmouth'],
['ia','Le coup 37 qui a surpris les champions de go','En mars 2016, AlphaGo bat Lee Sedol 4 à 1. Dans la deuxième partie, son 37e coup est si inhabituel que les commentateurs le prennent pour une erreur. Il s\'avère décisif.','DeepMind, match de Séoul'],
['ia','Le facile est difficile pour une machine','Le paradoxe de Moravec, formulé dans les années 1980 : jouer aux échecs est relativement simple pour un ordinateur, alors que marcher, saisir un objet ou reconnaître un visage lui est très difficile. Ce qui nous semble naturel est le fruit de millions d\'années d\'évolution.','Hans Moravec'],
['ia','Un modèle de langage lit en morceaux de mots','Les grands modèles de langage ne voient pas des lettres ni des mots entiers, mais des « tokens » : des fragments fréquents comme « anti », « constitu » ou « tion ». C\'est une raison pour laquelle compter les lettres d\'un mot peut les piéger.','Tokenisation'],
['psycho','Moins on sait, plus on se surestime','En 1999, Dunning et Kruger observent que les moins performants à un test surestiment le plus leur score. Les plus compétents, eux, ont tendance à se sous-estimer. L\'ampleur de l\'effet est aujourd\'hui discutée, mais l\'idée a marqué.','Kruger et Dunning, 1999'],
['psycho','Tu as peut-être raté un gorille','Dans une expérience de 1999, on demande de compter des passes de ballon. Une personne déguisée en gorille traverse la scène : environ la moitié des participants ne la voient pas. C\'est la cécité d\'inattention.','Simons et Chabris, 1999'],
['psycho','On ne peut entretenir qu\'environ 150 relations','L\'anthropologue Robin Dunbar a relié la taille du cerveau des primates à celle de leurs groupes. Pour l\'humain, il estime à environ 150 le nombre de relations sociales stables qu\'on peut suivre.','Nombre de Dunbar'],
['psycho','On aime ce qu\'on a déjà vu','L\'effet de simple exposition : plus on rencontre un visage, un mot ou une mélodie, plus on tend à l\'apprécier, même sans s\'en souvenir. Robert Zajonc l\'a décrit en 1968.','R. Zajonc, 1968'],
['psycho','Une tâche inachevée trotte dans la tête','La psychologue Bluma Zeigarnik a observé que l\'on se souvient mieux des tâches interrompues que des tâches terminées. Les réplications sont inégales, mais l\'idée explique pourquoi les séries qui finissent en suspense nous accrochent.','Effet Zeigarnik, 1927'],
['philo','Le bateau de Thésée','Si l\'on remplace une à une toutes les planches d\'un navire, est-ce toujours le même navire ? Plutarque rapporte cette énigme. Elle pose une vraie question : qu\'est-ce qui fait qu\'une chose, ou une personne, reste elle-même ?','Plutarque, Vie de Thésée'],
['philo','La caverne de Platon','Des prisonniers enchaînés ne voient que des ombres projetées sur un mur et les prennent pour la réalité. L\'un d\'eux sort et découvre le monde. Platon y illustre le chemin difficile vers la connaissance.','Platon, La République, livre VII'],
['philo','Il faut imaginer Sisyphe heureux','Condamné à pousser éternellement un rocher qui retombe, Sisyphe est l\'image d\'une vie absurde. Camus conclut pourtant : « La lutte elle-même vers les sommets suffit à remplir un cœur d\'homme. »','A. Camus, Le Mythe de Sisyphe, 1942'],
['philo','Le rasoir d\'Ockham','Entre deux explications, préfère celle qui fait le moins d\'hypothèses. Ce principe porte le nom du moine Guillaume d\'Ockham, au XIVe siècle, même si sa formule célèbre a été écrite plus tard.','Guillaume d\'Ockham'],
['philo','Le voile d\'ignorance','Imagine choisir les règles d\'une société sans savoir quelle place tu y occuperas : riche ou pauvre, malade ou en bonne santé. Pour John Rawls, les règles choisies ainsi seraient justes.','J. Rawls, Théorie de la justice, 1971'],
['jdr','Le jeu de rôle est né des jeux de guerre','En 1974, Gary Gygax et Dave Arneson publient Donjons et Dragons. Au lieu de diriger des régiments de figurines, chaque joueur incarne un seul personnage. Un genre entier venait de naître.','Histoire du jeu de rôle'],
['jdr','Le dé à 20 faces existait dans l\'Antiquité','L\'icosaèdre est l\'un des cinq solides de Platon. Des dés à 20 faces en pierre ou en verre ont été retrouvés en Égypte, datant de l\'époque romaine et ptolémaïque. Les rôlistes ont ressuscité un très vieil objet.','Collections du Metropolitan Museum'],
['jdr','La santé mentale comme jauge de jeu','En 1981, L\'Appel de Cthulhu de Sandy Petersen introduit les points de Santé mentale : affronter l\'indicible fait perdre la raison au personnage. L\'horreur devient une mécanique.','Chaosium, 1981'],
['jdr','La session zéro évite bien des disputes','Avant la première partie, la table se réunit pour fixer le ton, les sujets à éviter et les attentes. Des outils comme la carte X, proposée par John Stavropoulos, permettent d\'écarter un contenu sans se justifier.','Outils de sécurité en jeu de rôle'],
['jdr','« Oui, et… » : la règle des improvisateurs','Au théâtre d\'improvisation, on accepte l\'idée d\'un partenaire et on y ajoute quelque chose. À la table, un meneur qui répond « oui, et… » ou « oui, mais… » plutôt que « non » garde l\'histoire vivante.','Théâtre d\'improvisation'],
['cinema','Le train des Lumière n\'a sans doute pas fait fuir la salle','On raconte que les spectateurs de L\'Arrivée d\'un train en gare de La Ciotat se seraient enfuis, terrifiés. Les historiens n\'en trouvent aucune trace sérieuse : c\'est probablement une légende née après coup.','Histoire du cinématographe'],
['cinema','Le même visage, trois émotions','Dans les années 1920, Lev Koulechov monte un même plan neutre d\'acteur après une assiette de soupe, un enfant mort ou une femme. Le public jure voir la faim, le chagrin ou le désir. Le montage crée le sens.','Effet Koulechov'],
['cinema','Le cri Wilhelm','Enregistré pour un western de 1951, ce cri a été réutilisé dans des centaines de films, dont Star Wars et Indiana Jones. Les monteurs son le glissent volontairement, comme une signature.','Distant Drums, 1951'],
['cinema','Pourquoi 24 images par seconde ?','Au temps du muet, la cadence variait. Avec le parlant, à la fin des années 1920, il fallait une vitesse fixe pour la bande-son : 24 images par seconde, assez fluide et pas trop coûteuse en pellicule.','Normes du cinéma sonore'],
['cinema','Le premier long métrage parlant chantait','Le Chanteur de jazz, en 1927, est surtout muet, mais ses scènes chantées et quelques répliques synchronisées font sensation. « Vous n\'avez encore rien entendu », dit Al Jolson.','The Jazz Singer, 1927'],
['langage','« OK » est né d\'une blague de journalistes','En 1839, des journaux de Boston s\'amusent à abréger des fautes volontaires : « oll korrect » pour « all correct » devient O.K. La mode passe, mais ce sigle-là survit et fait le tour du monde.','Allen Walker Read, linguiste'],
['langage','L\'odeur de la pluie a un nom','Le pétrichor est l\'odeur de la terre sèche mouillée par la pluie. Le mot a été inventé en 1964 par deux chercheurs australiens, Isabel Bear et Richard Thomas, à partir du grec « pierre » et « sang des dieux ».','Bear et Thomas, Nature, 1964'],
['langage','Salaire vient du sel','Le latin salarium est lié à sal, le sel. L\'idée que les soldats romains étaient payés en sel est séduisante mais probablement une légende ; le mot désignait peut-être une indemnité pour en acheter.','Étymologie latine'],
['histoire','La Grande Muraille ne se voit pas depuis l\'espace','C\'est une légende tenace. Large de quelques mètres seulement, et de la couleur du sol qui l\'entoure, la muraille est quasiment invisible à l\'œil nu depuis l\'orbite. Le premier astronaute chinois, Yang Liwei, a confirmé en 2003 qu\'il ne l\'avait pas vue.','Agence spatiale chinoise, 2003'],
['histoire','Les pyramides n\'ont pas été bâties par des esclaves','Près de Gizeh, les archéologues ont retrouvé le village des ouvriers et leurs tombes, installées au pied du monument royal. Ces travailleurs étaient nourris, soignés, et enterrés avec honneur : des équipes organisées, pas des esclaves enchaînés.','Fouilles du plateau de Gizeh, années 1990'],
['histoire','Il restait des mammouths au temps des pharaons','Sur l\'île Wrangel, au large de la Sibérie, une petite population de mammouths a survécu jusqu\'à il y a environ 4 000 ans. La grande pyramide était déjà debout depuis plusieurs siècles.','Paléontologie arctique'],
['nature','Les abeilles dansent pour indiquer les fleurs','De retour à la ruche, une butineuse fait une « danse frétillante » : l\'angle de sa course indique la direction par rapport au Soleil, sa durée indique la distance. Karl von Frisch a reçu le prix Nobel en 1973 pour l\'avoir décodée.','K. von Frisch, Nobel 1973'],
['nature','Les flamants sont roses à cause de ce qu\'ils mangent','À la naissance, leurs plumes sont grises. Leur couleur vient des pigments caroténoïdes contenus dans les algues et les petites crevettes qu\'ils filtrent. Mal nourri, un flamant pâlit.','Biologie des oiseaux'],
['nature','Des corbeaux fabriquent leurs outils','Les corbeaux de Nouvelle-Calédonie taillent des brindilles et des feuilles pour en faire des crochets, avec lesquels ils extraient des larves du bois. Certains combinent même plusieurs morceaux pour allonger leur outil.','Cognition animale'],
['astro','Saturne flotterait dans l\'eau','Saturne est la moins dense des planètes du système solaire : en moyenne, environ 0,7 gramme par centimètre cube, moins que l\'eau. Il faudrait une baignoire géante, mais en théorie, elle flotterait.','NASA'],
['astro','Le plus haut volcan connu est sur Mars','Olympus Mons culmine à environ 22 kilomètres, près de deux fois et demie la hauteur de l\'Everest. Sa base est presque aussi large que la France métropolitaine.','NASA, Mars Global Surveyor'],
['astro','Regarder le ciel, c\'est voir le passé','La lumière de la galaxie d\'Andromède, visible à l\'œil nu par nuit noire, a voyagé environ 2,5 millions d\'années. Elle est partie quand les premiers représentants du genre Homo apparaissaient en Afrique.','Distances cosmiques'],
['physique','Pourquoi le ciel est bleu, et pas violet','L\'air diffuse beaucoup plus la lumière bleue que la rouge : c\'est la diffusion de Rayleigh. Le violet est encore plus diffusé, mais le Soleil en émet moins, et nos yeux y sont peu sensibles.','Diffusion de Rayleigh'],
['physique','Un éclair est plus chaud que le Soleil','L\'air traversé par un éclair peut atteindre environ 30 000 °C, soit cinq fois la température de la surface du Soleil. Cet échauffement brutal fait exploser l\'air : c\'est le tonnerre.','NOAA, service météo américain'],
['physique','La banane est (un peu) radioactive','Elle contient du potassium, dont une infime partie est du potassium 40, radioactif. Rien d\'inquiétant : il faudrait en manger des millions d\'un coup pour subir une dose dangereuse. Ton propre corps en contient aussi.','Radioactivité naturelle'],
['ia','Le premier chatbot a troublé son créateur','En 1966, Joseph Weizenbaum crée ELIZA, un programme qui imite un psychothérapeute en reformulant les phrases. Il raconte que sa propre secrétaire lui a demandé de quitter la pièce pour parler seule avec la machine.','J. Weizenbaum, 1966'],
['ia','Le perceptron, ancêtre des réseaux de neurones','En 1958, Frank Rosenblatt présente une machine capable d\'apprendre à reconnaître des formes simples. La presse s\'emballe et promet des machines qui marcheront, parleront et auront conscience d\'elles-mêmes.','F. Rosenblatt, 1958'],
['ia','L\'IA a connu des hivers','Dans les années 1970, puis à la fin des années 1980, les promesses déçues ont fait chuter les financements de la recherche en IA. On appelle ces périodes les « hivers de l\'IA ». Le printemps actuel vient surtout de la puissance de calcul et des données.','Histoire de l\'IA'],
['psycho','Le placebo marche même quand on le sait','En 2010, des patients souffrant du côlon irritable ont reçu des pilules présentées clairement comme des placebos, sans principe actif. Ils ont pourtant rapporté plus d\'amélioration que le groupe sans traitement.','Kaptchuk et al., 2010'],
['psycho','On se souvient du pic et de la fin','Daniel Kahneman a montré qu\'on juge une expérience surtout par son moment le plus intense et par sa fin, et beaucoup moins par sa durée. Une fin agréable peut sauver le souvenir d\'un moment pénible.','Règle pic-fin, Kahneman'],
['psycho','Le test du marshmallow, revu et corrigé','Dans les années 1970, des enfants capables d\'attendre pour avoir deux friandises semblaient mieux réussir plus tard. En 2018, une étude plus large montre que l\'effet est bien plus faible et lié en grande partie au milieu familial.','Watts, Duncan et Quan, 2018'],
['philo','« Je sais que je ne sais rien »','Socrate n\'a jamais écrit cette phrase, et elle n\'apparaît pas telle quelle chez Platon. Dans l\'Apologie, il dit plutôt qu\'il ne croit pas savoir ce qu\'il ne sait pas. Une nuance qui fait toute sa sagesse.','Platon, Apologie de Socrate'],
['philo','Achille ne rattrapera jamais la tortue','Pour Zénon d\'Élée, quand Achille atteint le point de départ de la tortue, elle a avancé un peu ; et ainsi de suite, à l\'infini. Il a fallu attendre les mathématiques des séries infinies pour bien comprendre pourquoi Achille gagne quand même.','Zénon d\'Élée, Ve siècle av. J.-C.'],
['philo','L\'âne de Buridan','Un âne, affamé et assoiffé à égalité, placé entre un seau d\'eau et une botte de foin, mourrait faute de pouvoir choisir. On l\'attribue à Jean Buridan, mais on ne trouve pas l\'âne dans ses écrits ; l\'idée remonte à Aristote.','Philosophie médiévale'],
['jdr','Les livres dont vous êtes le héros','En 1982, Steve Jackson et Ian Livingstone publient Le Sorcier de la montagne de feu : au lieu de lire dans l\'ordre, on choisit son chemin de paragraphe en paragraphe et on lance les dés. Le jeu de rôle en solitaire était né.','Fighting Fantasy, 1982'],
['jdr','Le jeu de rôle soigne aussi','Dans les années 1920, le psychiatre Jacob Levy Moreno invente le psychodrame : les patients rejouent des situations de leur vie pour les comprendre et les transformer. Jouer un rôle peut aider à changer le sien.','J. L. Moreno, psychodrame'],
['jdr','Quand on accusait les dés de satanisme','Dans les années 1980, aux États-Unis, des groupes de parents ont accusé les jeux de rôle d\'entraîner les jeunes vers l\'occultisme. Les enquêtes n\'ont trouvé aucun lien. On parle aujourd\'hui de « panique morale ».','Panique satanique, années 1980'],
['cinema','Méliès envoie le cinéma sur la Lune','En 1902, Georges Méliès réalise Le Voyage dans la Lune, avec son obus planté dans l\'œil de l\'astre. Ancien illusionniste, il invente au passage de nombreux trucages, comme le fondu ou l\'arrêt de caméra.','G. Méliès, 1902'],
['cinema','Hitchcock apparaît dans ses propres films','Alfred Hitchcock fait une brève apparition dans une quarantaine de ses films : il passe dans une rue, rate un bus, ou apparaît sur une photo de journal. Le public le guettait tant qu\'il plaçait ces caméos tôt pour ne pas distraire de l\'intrigue.','Filmographie d\'A. Hitchcock'],
['cinema','L\'effet Vertigo','La caméra recule pendant que l\'objectif zoome : le personnage garde la même taille mais le décor s\'étire. Hitchcock l\'utilise en 1958 dans Sueurs froides pour montrer le vertige. On l\'appelle aussi travelling compensé.','Vertigo, 1958'],
['langage','Barbare, c\'est « bla-bla »','Pour les Grecs, les barbaroi étaient ceux dont la langue sonnait comme « bar-bar » : un charabia incompréhensible. Le mot ne désignait d\'abord pas la cruauté, mais simplement l\'étranger.','Étymologie grecque'],
['langage','Le muscle est une petite souris','En latin, musculus signifie « petite souris ». Les Romains trouvaient qu\'un muscle qui se contracte sous la peau ressemblait à une souris qui court.','Étymologie latine'],
['langage','Ton français parle arabe','Algèbre vient d\'al-jabr, sucre de sukkar, magasin de makhāzin (les entrepôts), jupe de jubba. Le français compte des centaines de mots venus de l\'arabe, souvent par l\'italien ou l\'espagnol.','Dictionnaires étymologiques'],
['art','La Joconde doit sa gloire à un vol','En 1911, Vincenzo Peruggia, un vitrier qui travaille au Louvre, part avec le tableau sous sa blouse. Pendant deux ans, les journaux du monde entier publient son portrait. Quand on la retrouve en 1913, elle est devenue la plus célèbre peinture du monde.','Musée du Louvre'],
['art','Les statues grecques étaient peintes','Le blanc du marbre antique est un accident du temps. Des traces de pigments montrent que les sculptures étaient souvent colorées : peau, vêtements, yeux. Notre idée d\'une Antiquité toute blanche vient en partie de la Renaissance.','Recherches sur la polychromie antique'],
['art','Le bleu qui valait plus que l\'or','L\'outremer était tiré du lapis-lazuli, une pierre extraite surtout en Afghanistan. Si cher que les commanditaires précisaient dans les contrats sa quantité, il était souvent réservé au manteau de la Vierge.','Histoire des pigments'],
['art','Van Gogh n\'a presque rien vendu','De son vivant, on ne connaît avec certitude qu\'une vente marquante : La Vigne rouge, achetée par la peintre Anna Boch en 1890. Il a peint près de 900 tableaux en une dizaine d\'années.','Musée Van Gogh, Amsterdam'],
['art','Lascaux découverte par des adolescents','En septembre 1940, quatre jeunes suivent un trou en Dordogne et découvrent des parois couvertes d\'aurochs, de chevaux et de cerfs peints il y a quelque 18 000 ans. La grotte est fermée au public depuis 1963 pour la protéger.','Ministère de la Culture'],
['medecine','Le médecin qui voulait qu\'on se lave les mains','En 1847, à Vienne, Ignace Semmelweis impose le lavage des mains aux médecins qui sortent de la salle d\'autopsie. La mortalité des accouchées chute. Ses collègues le rejettent pourtant : la théorie des microbes n\'existe pas encore.','I. Semmelweis, 1847'],
['medecine','La pénicilline, née d\'un oubli','En 1928, Alexander Fleming revient de vacances et remarque qu\'une moisissure a tué les bactéries d\'une de ses boîtes de culture. Il faudra une quinzaine d\'années à d\'autres chercheurs pour en faire un médicament.','A. Fleming, 1928'],
['medecine','Autant de bactéries que de cellules','On a longtemps répété qu\'il y avait dix fois plus de bactéries que de cellules humaines dans notre corps. Une estimation de 2016 corrige : le rapport est plutôt d\'environ un pour un.','Sender, Fuchs et Milo, 2016'],
['medecine','Le stéthoscope est né de la pudeur','En 1816, René Laennec doit examiner une jeune patiente. Gêné de coller son oreille contre sa poitrine, il roule un cahier en tube et entend le cœur mieux que jamais. Il fabrique ensuite un cylindre en bois.','R. Laennec, 1816'],
['medecine','Une maladie a disparu de la Terre','En 1980, l\'OMS déclare la variole éradiquée grâce à une vaste campagne de vaccination. C\'est la seule maladie humaine qu\'on ait fait disparaître. Elle avait tué des centaines de millions de personnes au XXe siècle.','Organisation mondiale de la santé'],
['musique','Pourquoi le la fait 440 Hz','Pendant des siècles, la hauteur du la variait d\'une ville à l\'autre. Une conférence internationale l\'a fixé à 440 vibrations par seconde en 1939, puis l\'ISO l\'a adopté. C\'est la note que donne le hautbois pour accorder l\'orchestre.','Norme ISO 16'],
['musique','Beethoven n\'entendait plus sa 9e','Lors de la création de sa Neuvième symphonie, en 1824, Beethoven est presque complètement sourd. À la fin, il continue de battre la mesure : une chanteuse doit le faire se retourner pour qu\'il voie la salle applaudir.','Vienne, 1824'],
['musique','Joyeux anniversaire avait des droits d\'auteur','La mélodie vient de Good Morning to All, une chanson pour enfants des sœurs Hill publiée en 1893. Une société en réclamait des droits jusqu\'à ce qu\'un tribunal américain les déclare invalides en 2015.','Tribunal fédéral de Californie, 2015'],
['musique','Les frissons musicaux libèrent de la dopamine','Une étude de 2011 a observé que les passages de musique qui donnent des frissons déclenchent une libération de dopamine, le même messager chimique que la nourriture ou les récompenses. Et le cerveau l\'anticipe juste avant le moment fort.','Salimpoor et al., 2011'],
['musique','Les plus vieux instruments ont 40 000 ans','En Allemagne, dans la grotte de Hohle Fels, on a retrouvé des flûtes taillées dans des os de vautour et de l\'ivoire de mammouth. Elles ont entre 35 000 et 40 000 ans environ.','Grottes du Jura souabe, UNESCO'],
['maths','Le zéro a mis du temps à arriver','Le mathématicien indien Brahmagupta donne des règles de calcul avec zéro en 628. Le zéro et les chiffres « arabes » arrivent en Europe grâce à Fibonacci, en 1202, et mettent des siècles à remplacer les chiffres romains.','Brahmagupta ; Fibonacci, Liber Abaci'],
['maths','23 personnes suffisent','Dans un groupe de 23 personnes, il y a plus d\'une chance sur deux que deux d\'entre elles aient le même anniversaire. Avec 70, c\'est presque certain. Notre intuition sous-estime le nombre de paires possibles.','Paradoxe des anniversaires'],
['maths','Plie une feuille 42 fois, tu touches la Lune','Une feuille de 0,1 mm double d\'épaisseur à chaque pliage. Après 42 pliages, elle mesurerait environ 440 000 km, plus que la distance Terre-Lune. En pratique, on n\'arrive pas à la plier plus d\'une dizaine de fois.','Croissance exponentielle'],
['maths','Quelques décimales de pi suffisent','On connaît pi avec plus de cent mille milliards de décimales. Pourtant, une quarantaine suffiraient pour calculer le tour de l\'univers observable à la taille d\'un atome d\'hydrogène près. La NASA en utilise une quinzaine pour ses missions.','NASA JPL'],
['maths','Monty Hall : il faut changer de porte','Une voiture est cachée derrière l\'une de trois portes. Tu en choisis une, puis le présentateur ouvre une autre porte, vide. Changer de choix fait passer tes chances de gagner de 1 sur 3 à 2 sur 3. Même des mathématiciens ont refusé d\'y croire.','Problème de Monty Hall'],
['histoire','Le béton romain se répare tout seul','Des chercheurs du MIT ont montré en 2023 que le béton romain contient de petits grains de chaux. Quand une fissure laisse entrer l\'eau, ils se dissolvent et la rebouchent. C\'est une des raisons pour lesquelles le Panthéon tient debout depuis 1 900 ans.','Seymour, Masic et al., 2023'],
['histoire','Au Moyen Âge, on savait que la Terre est ronde','Les savants grecs l\'avaient démontré, et les lettrés médiévaux le savaient. L\'idée d\'un Moyen Âge persuadé d\'une Terre plate est surtout une invention du XIXe siècle.','Histoire des sciences'],
['histoire','Un jeu de société vieux de 5 000 ans','Le senet, joué en Égypte dès environ 3000 av. J.-C., est l\'un des plus vieux jeux de plateau connus. On en a retrouvé dans la tombe de Toutânkhamon. Ses règles exactes restent une énigme.','Égyptologie'],
['nature','Les requins sont plus vieux que les arbres','Les premiers requins apparaissent il y a plus de 400 millions d\'années. Les premiers vrais arbres, il y a environ 385 millions d\'années. Les requins ont même survécu à cinq extinctions massives.','Paléontologie'],
['nature','La crevette qui tire au pistolet','En refermant sa pince à toute vitesse, la crevette-pistolet crée une bulle qui implose avec un claquement assourdissant. L\'implosion produit un bref flash de lumière et une chaleur de plusieurs milliers de degrés.','Lohse et al., 2001'],
['nature','Le colibri vole en marche arrière','Ses ailes battent des dizaines de fois par seconde en dessinant un huit. Il peut ainsi faire du sur-place devant une fleur, et reculer, ce que presque aucun autre oiseau ne sait faire.','Ornithologie'],
['astro','La Lune s\'éloigne de nous','Grâce à des miroirs posés sur la Lune par les missions Apollo, on mesure sa distance au laser. Elle s\'éloigne d\'environ 3,8 centimètres par an, à peu près la vitesse à laquelle poussent nos ongles.','Télémétrie laser lunaire'],
['astro','Vénus est plus chaude que Mercure','Mercure est plus proche du Soleil, mais c\'est Vénus la plus chaude : environ 465 °C au sol. Son épaisse atmosphère de gaz carbonique piège la chaleur. Un effet de serre poussé à l\'extrême.','NASA'],
['astro','Sur Mercure, une journée dure deux ans','Mercure fait le tour du Soleil en 88 jours, mais tourne si lentement sur elle-même qu\'il faut 176 jours terrestres entre deux levers de Soleil. Une journée y dure deux de ses années.','NASA'],
['physique','Un pendule a prouvé que la Terre tourne','En 1851, Léon Foucault suspend une boule de 28 kg sous la coupole du Panthéon. Le plan de son balancement tourne lentement au fil des heures : c\'est la Terre qui tourne dessous.','L. Foucault, 1851'],
['physique','Le pôle Nord magnétique se promène','Le pôle vers lequel pointent nos boussoles ne reste pas en place. Il a quitté le Canada et file vers la Sibérie, à plusieurs dizaines de kilomètres par an. Les cartes de navigation doivent être mises à jour régulièrement.','World Magnetic Model'],
['physique','Le froid a une limite','Rien ne peut être plus froid que −273,15 °C, le zéro absolu, où l\'agitation des atomes est minimale. On s\'en approche à quelques milliardièmes de degré en laboratoire, mais on ne peut jamais l\'atteindre.','Thermodynamique'],
['ia','Deep Blue bat Kasparov','En mai 1997, l\'ordinateur d\'IBM bat le champion du monde d\'échecs Garry Kasparov dans un match en six parties. Une première face à un champion du monde en titre.','IBM, New York, 1997'],
['ia','Robot veut dire corvée','Le mot vient du tchèque robota, le travail forcé. Il apparaît en 1920 dans la pièce R.U.R. de Karel Čapek, et c\'est son frère Josef qui le lui aurait soufflé.','K. Čapek, R.U.R., 1920'],
['ia','Le joueur d\'échecs mécanique était un humain','En 1770, Wolfgang von Kempelen présente le Turc, un automate qui bat les meilleurs joueurs d\'Europe. En réalité, un joueur caché dans le meuble actionnait les pièces. L\'illusion a duré des décennies.','Le Turc mécanique, 1770'],
['psycho','Tu le vois partout depuis que tu le connais','Tu apprends un mot nouveau, et soudain il apparaît partout. Ce n\'est pas le monde qui change, c\'est ton attention. Le linguiste Arnold Zwicky a appelé cela l\'illusion de fréquence.','A. Zwicky, 2005'],
['psycho','Ton cerveau est un gros consommateur','Il pèse environ 2 % de ton corps, mais consomme à peu près 20 % de ton énergie au repos. Penser, même sans bouger, a un coût.','Neurophysiologie'],
['psycho','L\'obéissance selon Milgram','Au début des années 1960, Stanley Milgram demande à des volontaires d\'envoyer des chocs électriques, faux, à un inconnu. Dans la version de base, 65 % vont jusqu\'au maximum sur ordre. Les méthodes de l\'étude sont aujourd\'hui critiquées.','S. Milgram, 1963'],
['philo','Le paradoxe du menteur','« Cette phrase est fausse. » Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie. Ce casse-tête, connu depuis les Grecs, a nourri la logique jusqu\'au XXe siècle.','Eubulide de Milet'],
['philo','Le pari de Pascal','Si Dieu existe et que tu crois, tu gagnes tout ; s\'il n\'existe pas, tu ne perds presque rien. Pascal en conclut qu\'il vaut mieux parier sur Dieu. Un des premiers usages du calcul des chances en philosophie.','B. Pascal, Pensées'],
['philo','« Ôte-toi de mon soleil »','Selon la légende, Alexandre le Grand propose à Diogène, qui vit dans une jarre, de lui offrir ce qu\'il veut. Le philosophe répond seulement de s\'écarter de son soleil. La liberté, pour lui, c\'était de n\'avoir besoin de rien.','Diogène Laërce ; Plutarque'],
['jdr','Pourquoi on dit « halfelin »','Les premières éditions de Donjons et Dragons parlaient de hobbits, empruntés à Tolkien. Après une menace juridique des ayants droit, ils deviennent des halflings, francisés en halfelins.','Histoire de D&D, fin des années 1970'],
['jdr','Le d10 n\'est pas un solide de Platon','Les cinq solides de Platon donnent les dés à 4, 6, 8, 12 et 20 faces. Le dé à 10 faces est un trapézoèdre pentagonal, une forme différente, ajoutée pour tirer facilement des pourcentages.','Géométrie des dés'],
['jdr','Des parties regardées par des millions de gens','Depuis 2015, des comédiens de doublage diffusent leurs parties de jeu de rôle en ligne avec Critical Role. En 2019, leur campagne pour en faire un dessin animé a récolté plus de 11 millions de dollars.','Kickstarter, 2019'],
['cinema','Le pop-corn est arrivé avec la crise','Dans les années 1930, la Grande Dépression pousse les cinémas américains à vendre du pop-corn : pas cher, facile à faire, très rentable. Il sauve de nombreuses salles et devient indissociable du cinéma.','Histoire des salles de cinéma'],
['cinema','Toy Story, le premier long métrage de synthèse','En 1995, Pixar sort le premier long métrage entièrement réalisé en images de synthèse. Il a fallu des centaines d\'ordinateurs et parfois plusieurs heures de calcul pour une seule image.','Pixar, 1995'],
['cinema','À quoi sert le clap ?','Au cinéma, l\'image et le son sont souvent enregistrés séparément. Le claquement sec du clap donne un repère net, à l\'image comme au son, pour les synchroniser au montage. Son ardoise indique aussi la scène et la prise.','Technique du tournage'],
['langage','La quarantaine durait quarante jours','En 1377, Raguse, l\'actuelle Dubrovnik, isole 30 jours les voyageurs pour se protéger de la peste. Venise porte ensuite la durée à 40 jours : en italien, quaranta giorni. Le mot est resté.','Histoire de la santé publique'],
['langage','Boycott était un homme','En 1880, en Irlande, Charles Boycott gère les terres d\'un propriétaire et expulse des fermiers. Toute la communauté refuse alors de travailler, de commercer ou de parler avec lui. Son nom devient un verbe.','Irlande, 1880'],
['langage','La silhouette d\'un ministre','Étienne de Silhouette, contrôleur général des finances en 1759, fut célèbre pour ses économies. Selon l\'explication la plus citée, on aurait appelé « à la silhouette » des portraits réduits à leur contour, faits à moindre coût.','Étymologie française'],
['art','Il y a plusieurs Cri','Edvard Munch a réalisé Le Cri en plusieurs versions : deux peintures, deux pastels, et une lithographie tirée à de nombreux exemplaires. L\'un des pastels a été vendu près de 120 millions de dollars en 2012.','Musée Munch, Oslo'],
['art','Michel-Ange a peint la Sixtine debout','On l\'imagine allongé sur le dos, mais il peignait debout sur un échafaudage, la tête renversée en arrière. Il s\'en plaint dans un poème où il décrit sa barbe pointant vers le ciel.','Chapelle Sixtine, 1508-1512'],
['art','Le Penseur était d\'abord Dante','Rodin le conçoit vers 1880 pour La Porte de l\'Enfer, inspirée de la Divine Comédie : il représente le poète méditant sur son œuvre. Agrandie, la statue devient une figure de la pensée elle-même.','Musée Rodin'],
['medecine','Ton cœur bat 100 000 fois par jour','À environ 70 battements par minute, cela fait plus de 100 000 par jour, et plus de deux milliards et demi sur une vie. Il pompe chaque jour plusieurs milliers de litres de sang.','Physiologie cardiaque'],
['medecine','L\'insuline a sauvé un garçon de 14 ans','En janvier 1922, à Toronto, Leonard Thompson, diabétique et mourant, reçoit le premier traitement à l\'insuline. Il reprend vie. Avant cela, le diabète de type 1 était une condamnation.','Banting, Best et al., 1922'],
['medecine','La première radio montrait une bague','En 1895, Wilhelm Röntgen découvre des rayons inconnus qu\'il appelle X. Il radiographie la main de sa femme, Anna Bertha : on y voit ses os et son alliance. Elle aurait dit avoir vu sa propre mort.','W. Röntgen, 1895'],
['musique','Do, ré, mi vient d\'un hymne','Au XIe siècle, le moine Guido d\'Arezzo nomme les notes avec les premières syllabes d\'un hymne latin : Ut queant laxis, Resonare fibris, Mira gestorum… Ut est ensuite devenu do, plus facile à chanter.','Guido d\'Arezzo'],
['musique','Le piano s\'appelait « doux-fort »','Vers 1700, Bartolomeo Cristofori invente un clavier à marteaux qui peut jouer doucement ou fort selon la force du doigt, contrairement au clavecin. Il l\'appelle gravicembalo col piano e forte.','B. Cristofori, Florence'],
['musique','Un morceau sans aucune note','En 1952, le pianiste de 4\'33" de John Cage s\'assoit et ne joue rien pendant quatre minutes trente-trois. La musique, ce sont les bruits de la salle : toux, chaises, pluie dehors.','J. Cage, 1952'],
['maths','Il y a des infinis plus grands que d\'autres','Georg Cantor a montré qu\'on peut associer chaque nombre entier à un nombre pair, ils sont donc aussi nombreux. Mais les nombres réels, eux, ne peuvent pas être numérotés : leur infini est plus grand.','G. Cantor, 1874'],
['maths','Ton mélange de cartes est sans doute unique','Un jeu de 52 cartes peut être ordonné de 52 ! façons, un nombre de 68 chiffres. Si tu le mélanges bien, l\'ordre obtenu n\'a très probablement jamais existé dans toute l\'histoire.','Combinatoire'],
['maths','Le nombre d\'or est partout… surtout dans les légendes','On l\'a vu dans le Parthénon, la Joconde ou les visages. Les mesures précises montrent souvent qu\'il n\'y est pas. En revanche, il apparaît vraiment dans certaines plantes, comme la disposition des graines de tournesol.','Mathématiques et mythes']
].map((a,i)=>({id:'k'+i,t:a[0],h:a[1],b:a[2],s:a[3]}));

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
 economie:sv('<ellipse cx="100" cy="184" rx="66" ry="7" fill="var(--m3)"/><g fill="var(--m2)"><rect x="112" y="110" width="18" height="70" rx="3"/><rect x="138" y="84" width="18" height="96" rx="3"/><rect x="164" y="56" width="18" height="124" rx="3"/></g><path d="M112 96l26-26 26-6 24-30" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 30h14v14" stroke="var(--m1)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g><ellipse cx="62" cy="172" rx="40" ry="12" fill="var(--m3)"/><rect x="22" y="146" width="80" height="26" fill="var(--m1)"/><ellipse cx="62" cy="146" rx="40" ry="12" fill="var(--m1)"/><rect x="22" y="120" width="80" height="26" fill="var(--m1)"/><path d="M22 146a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="120" rx="40" ry="12" fill="var(--m1)"/><path d="M22 120a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="94" rx="40" ry="12" fill="var(--m1)"/><rect x="22" y="94" width="80" height="26" fill="var(--m1)"/><path d="M22 94a40 12 0 0 0 80 0" stroke="var(--m3)" stroke-width="3" fill="none"/><ellipse cx="62" cy="94" rx="40" ry="12" fill="var(--m1)" stroke="var(--m3)" stroke-width="2"/><text x="62" y="101" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="20" fill="var(--c)">€</text></g>')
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
const DEF=()=>({likes:{},saves:{},follows:[],mine:[],seen:{},view:'feed',cur:'pour-toi',name:'',since:today(),onb:0,disc:1,aff:{},hist:{}});
const clean=r=>{const S=DEF();if(!r||typeof r!=='object')return S;
 const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},str=(x,n)=>typeof x==='string'?x.slice(0,n):'',num=(x,a,b)=>Number.isFinite(x)?Math.min(b,Math.max(a,x)):0,ids=x=>{const out={};for(const k in o(x))if(/^[mku]\d+$/.test(k))out[k]=num(o(x)[k],0,1e14)||1;return out};
 S.likes=ids(r.likes);S.saves=ids(r.saves);S.seen=ids(r.seen);
 S.follows=Array.isArray(r.follows)?[...new Set(r.follows.filter(has))]:[];
 S.mine=Array.isArray(r.mine)?r.mine.filter(k=>k&&/^u\d+$/.test(k.id)&&has(k.t)).slice(0,500).map(k=>({id:k.id,t:k.t,h:str(k.h,80),b:str(k.b,420),s:str(k.s,90),mine:1})):[];
 S.view=['feed','explore','saved','me','create'].includes(r.view)?r.view:'feed';
 S.cur=r.cur==='pour-toi'||has(r.cur)?r.cur:'pour-toi';
 S.name=str(r.name,24);S.since=/^\d{4}-\d{1,2}-\d{1,2}$/.test(r.since)?r.since:today();
 S.onb=r.onb?1:0;S.disc=[0,1,2].includes(r.disc)?r.disc:1;
 for(const t in o(r.aff))if(has(t))S.aff[t]=num(r.aff[t],-30,60);
 const h=Object.entries(o(r.hist)).filter(([d,n])=>/^\d{4}-\d{1,2}-\d{1,2}$/.test(d)&&Number.isFinite(n)).slice(-120);for(const [d,n] of h)S.hist[d]=num(Math.round(n),0,1e5);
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
const pl=(n,w,f)=>n+' '+(n>1?(f||w+'s'):w);

/* card: say clearly whether this card goes deeper into the same topic or starts a new one */
const ARW={right:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',sub:'<svg viewBox="0 0 24 24"><path d="M6 4v8a4 4 0 0 0 4 4h9M15 12l4 4-4 4"/></svg>',spark:'<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>'};
const ctxOf=k=>k.serie?{i:k.n,n:k.of,next:SER[k.t+'|'+k.serie][k.n]?.h}:null;
const roleHTML=c=>c&&c.i>1?`<span class="role cont">${ARW.sub}${c.rel?'En lien':'Suite'} · ${c.i}/${c.n}</span>`:`<span class="role new">${ARW.spark}Nouveau sujet</span>`;
const nextHTML=c=>{if(!c)return '';
 if(c.i<c.n)return `<div class="nxt"><div class="up" data-a="next">${ARW.right}<span><b>Glisse → ${c.rel?'en lien':'partie '+(c.i+1)+'/'+c.n}</b>${esc(c.next||'')}</span></div><button class="pass" data-a="skip">↓ Autre sujet</button></div>`;
 return `<div class="nxt"><div class="up">${ARW.check}<span><b>${c.rel?'Fin des micas en lien':'Série terminée'}</b>Bravo, tu as fait le tour</span></div><button class="pass" data-a="skip">↓ Sujet suivant</button></div>`};
const cardHTML=(k,key,d,cx)=>{const th=TH[k.t],fol=S.follows.includes(k.t),c=cx===undefined?ctxOf(k):cx;return `<article class="card${th.dk?' dk':''}" data-id="${esc(k.id)}" data-key="${key}" style="${vars(k.t)}">
${c?`<div class="segs" aria-hidden="true">${Array.from({length:c.n},(_,i)=>`<span${i<c.i?' class="on"':''}></span>`).join('')}</div>`:''}
<div class="art">${ART[k.t]}</div>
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
const units=()=>{if(UNITS)return UNITS;UNITS={};for(const t of TIDS)UNITS[t]=[];const done=new Set();
 for(const k of all()){if(!k.serie){UNITS[k.t].push([k]);continue}const g=k.t+'|'+k.serie;if(done.has(g))continue;done.add(g);UNITS[k.t].push(SER[g])}return UNITS};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nextUnit=t=>{if(!POOL[t]||!POOL[t].length){const u=units()[t],un=u.filter(x=>x.some(k=>!S.seen[k.id]));POOL[t]=shuffle(un).concat(shuffle(u.filter(x=>!un.includes(x))))}return POOL[t].shift()};
const counts=m=>{const c={};for(const id in m){const k=byId(id);if(k)c[k.t]=(c[k.t]||0)+1}return c};
const weigh=(ts,lk)=>ts.map(t=>[t,Math.min(4,Math.max(.3,1+.12*(S.aff[t]||0)+.25*(lk[t]||0)))]);
const draw=w=>{let s=w.reduce((a,x)=>a+x[1],0)*Math.random();for(const [t,v] of w)if((s-=v)<=0)return t;return w[w.length-1][0]};
const pick=()=>{const out=[];
 if(S.cur!=='pour-toi'){for(let i=0;i<10;i++){const u=nextUnit(S.cur);if(!u)break;out.push({u,d:0})}return out}
 const F=S.follows.length?S.follows:TIDS,O=TIDS.filter(t=>!F.includes(t)),p=[.06,.2,.38][S.disc],lk=counts(S.likes);
 for(let i=0;i<12;i++){const disc=O.length&&Math.random()<p,pool=disc?O:F;let w=weigh(pool,lk);if(w.length>1&&last)w=w.filter(x=>x[0]!==last);const t=draw(w);last=t;const u=nextUnit(t);if(u)out.push({u,d:disc?1:0})}
 return out};
/* one unit per screen: scroll down for another topic, swipe sideways (or tap) to go deeper in the same series */
const WS=new Map(),words=k=>{let w=WS.get(k.id);if(!w){w=new Set((k.h+' '+k.b).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{5,}/g)||[]);WS.set(k.id,w)}return w};
const related=(k,n)=>{const w=words(k);return all().filter(x=>x.t===k.t&&x.id!==k.id&&!x.serie).map(x=>{let o=0;for(const v of words(x))if(w.has(v))o++;return [x,o+(S.seen[x.id]?-.6:0)+Math.random()*.5]}).sort((a,b)=>b[1]-a[1]).slice(0,n).map(a=>a[0])};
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
 document.documentElement.style.setProperty('--amb',TH[k.t].c);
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
const VIEWS=['feed','explore','saved','me','create'];
const show=v=>{if(S.view==='feed'&&v!=='feed')leave();S.view=v;save();for(const x of VIEWS)$('v-'+x).hidden=x!==v;
 const nv=v==='create'?'me':v;document.querySelectorAll('nav button').forEach(b=>b.dataset.v===nv?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('app').classList.toggle('fv',v==='feed');$('chips').hidden=v!=='feed';
 if(v==='explore')themes();if(v==='saved')saved();if(v==='me')me();if(v==='create')prev()};
const goTheme=t=>{S.cur=t;save();show('feed');feed()};
const open=id=>{show('feed');feed(id)};

const seenIn=t=>{let n=0,s=0;for(const k of all())if(k.t===t){n++;if(S.seen[k.id])s++}return [n,s]};
const tile=t=>{const v=TH[t],[n,s]=seenIn(t),f=S.follows.includes(t);return `<div class="tile${v.dk?' dk':''}" style="${vars(t)}"><button class="go" data-go="${t}">${ART[t]}<h3>${v.n}</h3><span>${pl(n,'mica')} · ${n?Math.round(100*s/n):0} % lu</span><span class="bar"><b style="width:${n?Math.max(2,100*s/n):0}%"></b></span></button><button class="fol" data-follow="${t}" aria-pressed="${f}" aria-label="${f?'Ne plus suivre':'Suivre'} ${v.n}">${f?ICON.check:ICON.plus}</button></div>`};
const themes=()=>{const f=S.follows,o=TIDS.filter(t=>!f.includes(t));
 $('themes').innerHTML=(f.length?`<h2 class="sh">Tes thèmes</h2><div class="grid">${f.map(tile).join('')}</div>`:'')+`<h2 class="sh">${f.length?'À découvrir':'Tous les thèmes'}</h2><div class="grid">${o.map(tile).join('')}</div>`};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let NX=null;
const row=(k,x)=>`<div class="row"><button class="th" data-open="${esc(k.id)}" style="${vars(k.t)}" aria-label="Ouvrir ${esc(k.h)}">${ART[k.t]}</button><button data-open="${esc(k.id)}" style="text-align:left"><h3>${esc(k.h)}</h3><p>${TH[k.t].n}${k.serie?' · '+esc(k.serie):''} — ${esc(k.b)}</p></button>${x||''}</div>`;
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
 $('v-me').innerHTML=`<div class="hero${th.dk?' dk':''}" style="${vars(top)}"><div><div class="av" aria-hidden="true">${esc((S.name.trim()[0]||'?').toUpperCase())}</div><input id="p-name" maxlength="24" placeholder="Ton pseudo" aria-label="Ton pseudo" value="${esc(S.name)}" autocomplete="nickname"><p>Curieux·se depuis le ${fmtDate(S.since)}${sc[0][1]>0?`<br>Thème phare : <b>${th.n}</b>`:''}</p></div>${ART[top]}</div>
<div class="pad">
<div class="stats"><div class="stat hot"><b>${st}</b><span>${st>1?'jours d\'affilée':'jour d\'affilée'}</span></div><div class="stat"><b>${nSeen}</b><span>${nSeen>1?'micas lues':'mica lue'}</span></div><div class="stat"><b>${done.length}</b><span>${done.length>1?'séries terminées':'série terminée'}</span></div><div class="stat"><b>${nLike}</b><span>${nLike>1?'micas aimées':'mica aimée'}</span></div></div>
<h2 class="sh">Ta semaine</h2><div class="week">${wk.map(([l,n,t])=>`<div${t?' class="now"':''}><em>${n||''}</em><i style="height:${Math.round(100*n/mx)}%"></i>${l}</div>`).join('')}</div>
<h2 class="sh">Ce qui te passionne</h2>${tops.length?tops.map(([t,v])=>`<div class="aff" style="${vars(t)}"><span>${TH[t].n}</span><div><b style="width:${Math.max(4,Math.round(100*v/tm))}%"></b></div><span>${Math.round(100*v/tm)}</span></div>`).join('')+'<p class="hint">Calculé à partir de tes thèmes, tes j\'aime, ta réserve et le temps passé sur chaque mica.</p>':'<p class="hint">Lis, aime et garde des micas : ton profil se dessinera ici.</p>'}
<h2 class="sh">Séries en cours</h2>${on.length?on.slice(0,6).map(([g,a,s])=>{const k=a.find(x=>!S.seen[x.id]);return `<div class="ongo" style="${vars(a[0].t)}"><div><h3>${esc(a[0].serie)}</h3><small>${TH[a[0].t].n} · ${s}/${a.length}</small></div><button class="pill" data-open="${esc(k.id)}">Reprendre</button><span class="bar"><b style="width:${100*s/a.length}%"></b></span></div>`}).join(''):'<p class="hint">Quand tu commences une série, tu la retrouves ici pour la finir.</p>'}
<h2 class="sh">Tes thèmes</h2>${S.follows.length?`<div class="tags">${S.follows.map(t=>`<span style="${vars(t)}">${TH[t].n}</span>`).join('')}</div>`:'<p class="hint">Aucun thème suivi : ton fil pioche dans tout.</p>'}<button class="ghost" id="p-themes">Modifier mes thèmes</button>
<h2 class="sh">Découverte</h2><div class="segc" role="group" aria-label="Part de découverte dans le fil">${['Concentré','Équilibré','Curieux'].map((l,i)=>`<button data-disc="${i}" aria-pressed="${S.disc===i}">${l}</button>`).join('')}</div><p class="hint">${['Presque uniquement tes thèmes.','Environ une mica sur cinq vient d\'un thème que tu ne suis pas.','Beaucoup de surprises venues d\'autres thèmes.'][S.disc]}</p>
<h2 class="sh">Tes micas</h2><p class="hint" style="margin:0 0 10px">${S.mine.length?pl(S.mine.length,'mica écrite','micas écrites')+' par toi.':'Partage un fait qui t\'a marqué.'}</p><button class="btn" data-v="create">Écrire une mica</button>
<h2 class="sh">Tes données</h2><p class="hint" style="margin:0 0 10px">Tout reste sur cet appareil : rien n'est envoyé nulle part. ${self===top?'Fais une sauvegarde pour changer de téléphone.':'La sauvegarde se fait depuis l\'app installée.'}</p><div class="acts2">${self===top?'<button class="ghost" id="p-exp">Sauvegarder</button>':''}<button class="ghost" id="p-imp">Restaurer</button><button class="ghost" id="p-del">Tout effacer</button></div><input type="file" id="p-file" accept="application/json,.json" hidden>
</div>`};

/* onboarding and theme picker */
let PK=new Set(),PKmin=3;
const picker=(first)=>{PK=new Set(S.follows);PKmin=first?3:1;$('onb-t').textContent=first?'Qu\'est-ce qui t\'intrigue ?':'Tes thèmes';$('onb-l').textContent=first?'Choisis au moins 3 thèmes pour composer ton fil. Les autres viendront parfois te surprendre.':'Ils forment le cœur de ton fil. Les autres restent à portée dans Explorer et en découverte.';$('onb-skip').textContent=first?'Passer pour l\'instant':'Annuler';
 $('pick').innerHTML=TIDS.map(t=>`<button class="pk${TH[t].dk?' dk':''}" data-pick="${t}" aria-pressed="${PK.has(t)}" style="${vars(t)}"><b class="ck">${ICON.check}</b>${ART[t]}${TH[t].n}</button>`).join('');pkBtn();$('onb').hidden=false};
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
 if(b.dataset.v){show(b.dataset.v);if(b.dataset.v==='feed'&&!$('v-feed').querySelector('.card'))feed();return}
 if(b.dataset.chip){goTheme(b.dataset.chip);b.scrollIntoView({inline:'center',block:'nearest'});return}
 if(b.dataset.go){goTheme(b.dataset.go);return}
 if(b.dataset.follow){follow(b.dataset.follow);return}
 if(b.dataset.open){open(b.dataset.open);return}
 if(b.dataset.unsave){keep(b.dataset.unsave);saved();return}
 if(b.dataset.pick){const t=b.dataset.pick;PK.has(t)?PK.delete(t):PK.add(t);b.setAttribute('aria-pressed',PK.has(t));pkBtn();return}
 if(b.dataset.disc){S.disc=+b.dataset.disc;queue=[];save();me();return}
 if(b.id==='onb-go'){S.follows=TIDS.filter(t=>PK.has(t));const first=!S.onb;S.onb=1;save();$('onb').hidden=true;queue=[];if(first||S.view==='feed'){S.cur='pour-toi';show('feed');feed()}else me();toast(first?'Ton fil est prêt':'Thèmes mis à jour');return}
 if(b.id==='onb-skip'){S.onb=1;save();$('onb').hidden=true;return}
 if(b.id==='p-themes'){picker(false);return}
 if(b.id==='p-exp'){exp();return}
 if(b.id==='p-imp'){$('p-file').click();return}
 if(b.id==='p-del'){if(confirm('Effacer tout ton profil, tes j\'aime, ta réserve et tes micas sur cet appareil ?')){try{localStorage.removeItem('eclats-v1')}catch(x){}location.reload()}return}
 const a=b.dataset.a,c=b.closest('.card');if(!a||!c)return;const id=c.dataset.id,k=byId(id);if(!k)return;
 if(a==='like')like(id);
 if(a==='save')keep(id);
 if(a==='share'){const txt=k.h+'\n\n'+k.b+(k.s?'\n\nSource : '+k.s:'')+'\n\nLu sur Scio';if(navigator.share)navigator.share({title:k.h,text:txt}).catch(()=>{});else navigator.clipboard.writeText(txt).then(()=>toast('Texte copié')).catch(()=>toast('Copie impossible ici'))}
 if(a==='more')goTheme(k.t);
 if(a==='skip')nextUnitEl(c);
 if(a==='next')step(c,1);
});
document.addEventListener('input',e=>{if(e.target.id==='q')search();if(e.target.id==='p-name'){S.name=e.target.value.slice(0,24);save();const av=document.querySelector('.av');if(av)av.textContent=(S.name.trim()[0]||'?').toUpperCase()}});
document.addEventListener('change',e=>{if(e.target.id==='p-file'){imp(e.target.files[0]);e.target.value=''}});
$('v-feed').addEventListener('dblclick',e=>{const c=e.target.closest('.card');if(!c||e.target.closest('button'))return;like(c.dataset.id,true);c.insertAdjacentHTML('beforeend','<svg class="burst" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>');setTimeout(()=>c.querySelector('.burst')?.remove(),750)});
let tapT=0,tapAt=0;$('v-feed').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c||e.target.closest('button,a,.up,.kick'))return;const n=Date.now();clearTimeout(tapT);if(n-tapAt<300){tapAt=0;return}tapAt=n;if(String(getSelection())){return}tapT=setTimeout(()=>step(c,1),260)});
$('v-feed').addEventListener('dblclick',()=>clearTimeout(tapT));
let lastTap=0;$('v-feed').addEventListener('touchend',e=>{if(e.target.closest('button'))return;const n=Date.now();if(n-lastTap<300){e.preventDefault();e.target.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))}lastTap=n});
document.addEventListener('keydown',e=>{if(S.view!=='feed'||!$('onb').hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const f=$('v-feed');if(['ArrowDown','j'].includes(e.key)){e.preventDefault();f.scrollBy({top:f.clientHeight,behavior:'smooth'})}if(['ArrowUp','k'].includes(e.key)){e.preventDefault();f.scrollBy({top:-f.clientHeight,behavior:'smooth'})}const c=f.querySelector('.card.on');if(c&&['ArrowRight','l'].includes(e.key)){e.preventDefault();step(c,1)}if(c&&['ArrowLeft','h'].includes(e.key)){e.preventDefault();step(c,-1)}});
addEventListener('visibilitychange',()=>{if(document.hidden){leave();save()}else if(S.view==='feed'){const c=document.querySelector('#v-feed .card.on');if(c){curId=c.dataset.id;curT0=Date.now()}}});
new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',$('hdr').offsetHeight+'px')).observe($('hdr'));

head();chips();show(S.view==='create'?'me':S.view);feed();if(!S.onb)picker(true);
fetch('micas.json').then(r=>r.json()).then(a=>{a.forEach((r,i)=>{if(!Array.isArray(r)||!has(r[0])||typeof r[1]!=='string'||typeof r[2]!=='string')return;const k={id:'m'+i,t:r[0],h:r[1],b:r[2],s:typeof r[3]==='string'?r[3]:''};if(typeof r[4]==='string'&&r[4]){k.serie=r[4];const g=k.t+'|'+k.serie;(SER[g]=SER[g]||[]).push(k);k.n=SER[g].length}K.push(k)});for(const g in SER)SER[g].forEach(k=>k.of=SER[g].length);IDX=null;UNITS=null;NX=null;POOL={};queue=[];
 if(S.view==='feed'){const f=$('v-feed'),c=f.querySelector('.card.on')||f.firstElementChild;if(!c||c.classList.contains('empty')||f.children.length<4)feed()}
 if(S.view==='explore')themes();if(S.view==='saved')saved();if(S.view==='me')me()}).catch(()=>{});
}
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=1;location.reload()}});addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}))}
