// Les fiches « faites main » : pas une définition de plus, mais une scène, comme dans un carnet.
// Format : "Mot": { scene: "…", aussi?: "l'autre sens", degainer?: "quand le placer", piege?: "…", origine?: "…" }
// Chaque fiche a sa forme : on ne remplit que ce qui vaut la peine d'être dit pour ce mot-là.
// Textes originaux, écrits pour l'appli. La définition courte (mots.js, mots-plus.js) reste pour les jeux.
const fiches = {
  "Opprobre": {
    scene: "Le village entier qui se tait quand tu passes, les rideaux qui bougent, les regards en coin à la boulangerie. La honte, mais pas celle qu'on garde pour soi : celle que les autres te collent sur le dos, en public.",
    degainer: "Quand un scandale éclabousse toute une famille : « Ce procès a jeté l'opprobre sur leur nom. »",
    piege: "C'est un nom masculin : « un opprobre », « l'opprobre est tombé ».",
  },
  "Histrion": {
    scene: "Ce comédien qui roule des yeux, hurle chaque réplique et attend les applaudissements avant même d'avoir fini. Dans la Rome antique, c'était le bouffon des tréteaux. Aujourd'hui, c'est aussi ce politicien qui transforme chaque plateau télé en numéro de cirque.",
    degainer: "Devant quelqu'un qui joue la comédie pour qu'on le regarde, plutôt que pour dire quelque chose.",
  },
  "Prolixe": {
    scene: "Tu demandes à ton oncle comment s'est passé son voyage. Quarante minutes plus tard, il en est encore à l'escale à Francfort. Il est prolixe : il met trois pages là où trois lignes suffisaient.",
    aussi: "Ça marche pour l'écrit : un mail prolixe, un roman prolixe.",
    degainer: "Pour te moquer gentiment de toi-même : « Pardon, je suis un peu prolixe ce soir. »",
  },
  "Falot": {
    scene: "Au dîner, il y avait Marc, Sophie, les cousins… et quelqu'un d'autre, mais personne n'arrive à se souvenir de qui. C'est le falot : pas méchant, pas désagréable, juste sans relief, comme une lumière qui éclaire à peine.",
    origine: "Un falot, c'était une grosse lanterne. Une lumière de falot, ça n'éblouit personne : une personne falote non plus.",
  },
  "Chantre": {
    scene: "Elle ne te parle que de ça : le vélo en ville, le vélo pour la santé, le vélo contre la pollution. À chaque dîner, elle chante ses louanges. C'est la chantre du vélo.",
    aussi: "À l'église, le chantre est celui qui lance et dirige les chants.",
    degainer: "« Se faire le chantre de… » : défendre une cause avec passion, presque en chantant.",
  },
  "Capillotracté": {
    scene: "Ton pote t'explique que s'il est en retard, c'est à cause de la pleine lune, qui a perturbé son réveil, qui a fait sonner sa voisine, qui… Stop. C'est capillotracté : tiré par les cheveux, au sens propre, mais en latin pour rire.",
    origine: "« Capillus », le cheveu, et « tractus », tiré. Un mot savant qui se moque des raisonnements forcés.",
  },
  "Pernicieux": {
    scene: "Le mal qui ne fait pas de bruit. Tu ne le vois pas venir : une petite habitude, une petite remarque, un petit doute… et un jour, les dégâts sont là. Se comparer aux autres sur les réseaux, par exemple : pas grave sur le moment, pernicieux sur la durée.",
    piege: "Ne le confonds pas avec « délétère » : le délétère est toxique, le pernicieux est toxique ET sournois.",
  },
  "Débonnaire": {
    scene: "Le grand-père qu'on n'arrive jamais à fâcher. Tu casses un vase, il hausse les épaules. Tu arrives en retard, il te sert un café. Doux, bienveillant, presque trop indulgent.",
    degainer: "« Sous ses airs débonnaires… » : la formule parfaite pour quelqu'un de gentil en apparence mais redoutable.",
    origine: "Autrefois « de bonne aire », de bonne race. Un roi carolingien était surnommé « le Débonnaire ».",
  },
  "Délétère": {
    scene: "Tu entres dans l'open space et tu le sens tout de suite : personne ne se parle, les sourires sont crispés, les portes claquent. L'ambiance est délétère. Elle empoisonne doucement tout le monde.",
    aussi: "Au sens propre, un gaz délétère est toxique : celui que respiraient les mineurs dans les galeries.",
    degainer: "Presque toujours avec « climat » ou « ambiance ».",
  },
  "Tergiverser": {
    scene: "« On prend la pizza ? Ou les sushis ? Non, attends… Tu préfères quoi, toi ? » Vingt minutes plus tard, toujours rien de commandé. Tu tergiverses : tu fais des détours pour ne pas trancher.",
    origine: "Du latin « tergum vertere », tourner le dos. Celui qui tergiverse tourne le dos à la décision.",
  },
  "Pantois": {
    scene: "Elle pose sa fourchette et annonce : « Je pars vivre au Japon le mois prochain. » Silence. Ta mère a la bouche entrouverte, ton père n'a plus de mots. Toute la tablée est restée pantoise.",
    degainer: "Presque toujours avec « rester » ou « laisser » : « Ça m'a laissé pantois. »",
  },
  "Outrecuidance": {
    scene: "Le stagiaire arrivé lundi qui corrige le chef devant ses propres clients. Ce n'est pas seulement de l'assurance : c'est se croire tellement au-dessus qu'on se permet l'impolitesse.",
    degainer: "« Il a eu l'outrecuidance de… » : la tournure classique, toujours suivie d'un acte qui fait hausser les sourcils.",
    origine: "« Outre » (au-delà) et « cuider » (croire, en ancien français) : se croire au-delà de ce qu'on est.",
  },
  "Narquois": {
    scene: "Tu reprends du dessert alors que tu as annoncé ton régime le matin même. Ton frère ne dit rien. Il te regarde juste, un petit sourire en coin. Ce sourire-là est narquois.",
    degainer: "Un air, un ton, un sourire narquois : c'est souvent dans le regard que ça se passe.",
  },
  "Désuétude": {
    scene: "Le baisemain, le vouvoiement des parents, les cartes postales de vacances… Personne ne les a interdits : on a simplement arrêté de les faire. Ils sont tombés en désuétude, comme un vieux manteau oublié au grenier.",
    aussi: "En droit, une loi peut tomber en désuétude : jamais abrogée, mais plus appliquée.",
    degainer: "L'expression reine : « tomber en désuétude ». Et l'adjectif : désuet.",
  },
  "Vitupérer": {
    scene: "Chaque matin, coincé dans les bouchons, il frappe le volant et vitupère contre les feux rouges, les cyclistes, le maire et la météo. Pas un murmure : une vraie colère à voix haute.",
    piege: "En usage courant, on dit « vitupérer contre quelque chose ». « Vitupérer quelqu'un » est plus littéraire.",
  },
  "Valétudinaire": {
    scene: "Un rhume en novembre, une migraine en décembre, le dos en janvier. Ta grand-tante ne sort jamais sans son châle et son petit flacon de pastilles. Elle est valétudinaire : la santé qui ne tient jamais bien.",
    origine: "Ironie du latin : « valetudo » voulait dire la santé, la bonne comme la mauvaise.",
  },
  "Doléances": {
    scene: "La réunion de copropriété : l'ascenseur en panne, les poubelles qui débordent, le voisin du 3e qui joue de la batterie. Chacun arrive avec sa liste. Ce sont des doléances : des plaintes qu'on adresse à quelqu'un qui pourrait y remédier.",
    origine: "En 1789, les Français ont rédigé des « cahiers de doléances » pour le roi. On connaît la suite.",
  },
  "Fatuité": {
    scene: "Il explique le football à un ancien champion du monde. Il corrige la prononciation d'un Italien sur un mot italien. Il est tellement content de lui qu'il en devient ridicule : c'est la fatuité.",
    origine: "Le défaut du « fat ». Les deux viennent du latin « fatuus », sot.",
  },
  "Contingence": {
    scene: "Si tu avais raté ce bus, tu ne l'aurais jamais rencontré. Votre histoire tient à ça : une minute de retard. C'est la contingence, ce qui aurait très bien pu ne pas arriver.",
    aussi: "Au pluriel, les « contingences », ce sont les petits soucis concrets : le loyer, les courses, les papiers.",
    degainer: "En philosophie, le contingent s'oppose au nécessaire.",
  },
  "Sardonique": {
    scene: "Le méchant du film a enfin enfermé le héros. Il se retourne lentement et éclate d'un rire froid, sans joie, qui se réjouit du malheur. Ce rire-là est sardonique.",
    origine: "Dans l'Antiquité, une plante de Sardaigne figeait le visage des mourants dans une grimace qui ressemblait à un rire.",
  },
  "Folâtrer": {
    scene: "Un dimanche de printemps, les enfants courent dans l'herbe sans but, se roulent par terre, rient pour rien. Ils folâtrent, comme des chiots lâchés dans un jardin.",
    degainer: "Pour des adultes aussi : « Au lieu de réviser, il folâtrait au soleil. »",
  },
  "Sommité": {
    scene: "Quand les autres chirurgiens ont un cas impossible, c'est elle qu'ils appellent. Elle est au sommet de sa discipline : une sommité.",
    aussi: "En botanique, les « sommités fleuries » sont les extrémités des plantes, celles qu'on cueille pour les tisanes.",
  },
  "Sobriquet": {
    scene: "Au collège, il était lent et un peu rêveur. Quelqu'un l'a appelé « la Tortue », et c'est resté jusqu'au bac. Un sobriquet, c'est ce surnom qu'on te colle, rarement pour te faire plaisir.",
    piege: "Un surnom peut être tendre ; un sobriquet a presque toujours une pointe de moquerie.",
  },
  "Apocryphe": {
    scene: "Tu vois passer sur les réseaux une belle phrase signée Einstein. Sauf qu'Einstein ne l'a jamais dite ni écrite. La citation est apocryphe : son origine ne tient pas.",
    aussi: "En religion, les évangiles apocryphes sont ceux que l'Église n'a pas retenus dans la Bible.",
    degainer: "Très utile sur Internet, où la moitié des citations virales sont apocryphes.",
  },
  "Cantilène": {
    scene: "La berceuse qu'une grand-mère fredonne à mi-voix, toujours la même, un peu triste, presque sans paroles. C'est une cantilène.",
    aussi: "Avec ironie, c'est la rengaine qu'on entend sans arrêt : « Toujours la même cantilène : c'était mieux avant. »",
  },
  "Coercitif": {
    scene: "Pas de discussion possible : une amende, une interdiction, une menace. Ce qui est coercitif t'oblige à obéir, que tu le veuilles ou non.",
    aussi: "On parle aujourd'hui de « contrôle coercitif » dans un couple : contrôler l'argent, les sorties, le téléphone de l'autre, parfois sans un seul coup.",
  },
  "Coterie": {
    scene: "Au festival, c'est toujours la même petite bande qui se donne les prix, se cite, se félicite, et regarde les autres de haut. Une coterie : un cercle fermé qui défend ses intérêts.",
    piege: "Toujours péjoratif. Une coterie, c'est plus fermé et plus calculateur qu'une simple bande d'amis.",
  },
  "Emphase": {
    scene: "« Mesdames et messieurs, j'ai l'immense honneur de vous annoncer… que le grille-pain est réparé. » Il parle avec emphase : beaucoup trop de grandeur pour pas grand-chose.",
    aussi: "En grammaire, l'emphase met un mot en relief : « Lui, je ne l'aime pas. »",
    piege: "Faux ami : en anglais, « emphasis » veut juste dire « insister ». En français, c'est souvent un excès.",
  },
  "Ergoter": {
    scene: "L'addition fait 84 euros. Il sort sa calculette, conteste le prix du café, demande si le pain était compris. On ne va pas ergoter pour deux euros, si ?",
    origine: "Du latin « ergo », donc : le mot préféré de ceux qui veulent toujours avoir le dernier mot.",
  },
  "Exhalaison": {
    scene: "Tu passes devant la boulangerie à six heures du matin : le pain chaud t'enveloppe. Dix mètres plus loin, la bouche d'égout. Deux exhalaisons, la meilleure et la pire.",
    origine: "Même famille qu'« exhaler » et qu'« haleine ».",
  },
  "Extatique": {
    scene: "Elle ouvre la lettre d'admission, la relit trois fois, puis lève les yeux, le visage illuminé, comme absente au monde. Elle est extatique, transportée de joie.",
    aussi: "Dans l'art religieux, les saints sont souvent peints extatiques, les yeux levés au ciel.",
    piege: "À ne pas confondre avec « statique », qui veut dire immobile.",
  },
  "Fabliau": {
    scene: "Un paysan malin, un curé gourmand, un mari trompé, et une chute qui fait rire toute la place du marché. Au Moyen Âge, on racontait ces petites histoires en vers : les fabliaux, ancêtres de nos sketchs.",
  },
  "Farder": {
    scene: "Avant d'entrer en scène, la comédienne se farde : poudre, rouge, khôl. Le rapport annuel aussi se farde : on arrange les chiffres pour qu'ils aient bonne mine.",
    degainer: "Parler « sans fard », c'est parler franchement, sans maquiller la vérité.",
  },
  "Faste": {
    scene: "Deux mots qui se cachent sous le même habit. Le nom, c'est le luxe éclatant d'un mariage royal, les dorures, les lustres. L'adjectif, c'est la bonne période, celle où tout réussit.",
    degainer: "« Une année faste » : une année où tout a marché.",
    piege: "Son contraire comme adjectif, c'est « néfaste ». Jour faste, jour néfaste.",
  },
  "Fat": {
    scene: "Il se recoiffe dans chaque vitrine et se croit irrésistible. Il est fat : vaniteux et un peu sot à la fois.",
    piege: "On prononce le t : « fatte ». Et rien à voir avec l'anglais « fat » (gros).",
  },
  "Fruste": {
    scene: "Imagine une vieille table de ferme : pas vernie, pas poncée, des nœuds dans le bois, mais elle a vu passer trois générations. C'est ça, être fruste : brut, sans finition, et pas forcément moins bon pour autant. Ça se dit d'un objet, d'une manière d'être, ou de ce cousin qui mange avec les doigts au mariage mais qui sera le premier à t'aider à déménager.",
    degainer: "Quand quelqu'un a le cœur sur la main et les manières d'un ours : « Un peu fruste, mais en or. »",
    piege: "Presque tout le monde dit « frustre ». Ça n'a rien à voir avec « frustré » : il n'y a pas de r après le t.",
  },
  "Galéjade": {
    scene: "« Le poisson que j'ai pêché ce matin ? Grand comme la barque, je te jure ! » Sur le port, tout le monde sourit. C'est une galéjade : une histoire énorme racontée avec aplomb, juste pour le plaisir.",
    origine: "Un mot de Provence. Le verbe, c'est « galéjer ». Et la légende veut qu'une sardine ait un jour bouché le port de Marseille.",
  },
  "Galvauder": {
    scene: "« Génie », « légende », « incroyable » : à force de les mettre partout, ces mots ne veulent plus rien dire. On les a galvaudés, usés jusqu'à la corde.",
    aussi: "On galvaude aussi un talent quand on le gâche dans des choses indignes de lui.",
  },
  "Gascon": {
    scene: "D'Artagnan, Cyrano : grande gueule, panache, et un peu d'exagération dans chaque récit. En littérature, le Gascon, c'est le fanfaron sympathique.",
    degainer: "« Une promesse de Gascon » : beaucoup de mots, peu d'actes.",
  },
  "Glose": {
    scene: "Dans les vieux manuscrits, les marges sont couvertes de petites notes griffonnées pour expliquer un passage difficile. Ce sont des gloses.",
    aussi: "Au bureau, les gloses, ce sont aussi les commentaires (pas toujours bienveillants) sur les vacances d'un collègue.",
    origine: "Le « glossaire » est de la même famille.",
  },
  "Hâbleur": {
    scene: "La première fois, il avait croisé une star dans un aéroport. La deuxième fois, ils avaient pris un verre. La troisième, ils étaient amis d'enfance. Le hâbleur gonfle ses histoires à chaque fois qu'il les raconte.",
    origine: "De l'espagnol « hablar », parler. Le hâbleur parle… surtout de lui.",
  },
  "Hâve": {
    scene: "Trois jours perdus en mer. Quand les sauveteurs les ont recueillis, les naufragés avaient le visage creusé, gris, les yeux enfoncés. Ils étaient hâves.",
    degainer: "Un mot court et très littéraire, pour un visage marqué par la faim, la fatigue ou la maladie.",
  },
  "Immuable": {
    scene: "Chaque dimanche depuis trente ans : croissant, journal, sieste. Il pleut, il neige, la Terre tremble : son rituel ne bouge pas. Il est immuable.",
    origine: "« Im » (pas) et « muable » (qui change), comme dans « mutation ».",
  },
  "Imprécation": {
    scene: "Chassée du village, la vieille femme se retourne sur le chemin, lève le bras et crie : « Que vos récoltes pourrissent ! » Ce n'est pas une insulte : c'est une imprécation, une malédiction lancée avec solennité.",
    piege: "Une insulte veut blesser ; une imprécation appelle le malheur.",
  },
  "Ingénu": {
    scene: "Pendant le repas de famille, l'enfant demande à voix haute pourquoi tonton ne parle plus à tata. Il ne pense pas à mal, il demande vraiment. C'est une question ingénue : naïve et sincère.",
    aussi: "Au théâtre, « l'ingénue » est le rôle de la jeune fille candide.",
    origine: "Voltaire a écrit « L'Ingénu » : un jeune Huron qui découvre la France avec un regard tout neuf.",
  },
  "Liturgie": {
    scene: "À l'église, chaque geste a sa place : les chants, les prières, l'ordre de la messe. C'est la liturgie. Et chez toi, le match du dimanche, avec le même fauteuil et les mêmes chips, est devenu une liturgie familiale.",
    degainer: "Au figuré, le mot apporte une touche d'ironie à un rituel du quotidien.",
  },
  "Magnanime": {
    scene: "Elle vient de remporter la finale. Au lieu de célébrer, elle traverse le court pour consoler son adversaire en larmes. Elle est magnanime : elle a une grande âme.",
    origine: "« Magna » (grande) et « anima » (âme).",
  },
  "Prosaïque": {
    scene: "La demande en mariage était parfaite : coucher de soleil, violons, larmes de joie. Puis, sur le chemin du retour : « Au fait, qui sort la poubelle ce soir ? » Retour au prosaïque.",
    origine: "De « prose » : ce qui ne s'élève jamais jusqu'à la poésie.",
  },
  "Psalmodier": {
    scene: "Le conférencier lit ses diapositives d'une voix qui ne monte jamais, ne descend jamais. Au troisième rang, quelqu'un s'endort. Il psalmodie, comme un moine qui chante les psaumes sur une seule note.",
  },
  "Roué": {
    scene: "Il connaît tous les tours : flatter au bon moment, promettre sans s'engager, faire croire que l'idée vient de toi. Un négociateur roué : habile et sans scrupules.",
    origine: "Au XVIIIe siècle, les compagnons de débauche du Régent méritaient, disait-on, « le supplice de la roue ». On les a appelés les roués.",
  },
  "Taxonomie": {
    scene: "Imagine un immense cabinet en bois avec des milliers de petits tiroirs étiquetés. Chaque être vivant a le sien : règne, famille, genre, espèce. C'est la taxonomie, l'art de ranger le monde.",
    aussi: "Hors de la biologie, c'est tout système de classement : les rayons d'un site de vente, par exemple.",
  },
  "Trivial": {
    scene: "Un mot à trois visages. Pour ta grand-mère, une blague triviale est vulgaire. Pour ton prof de maths, une solution triviale est évidente. Et pour tout le monde, parler de choses triviales, c'est parler de la météo.",
    origine: "Du latin « trivium », le carrefour : ce qu'on entend à tous les coins de rue.",
  },
  "Alcôve": {
    scene: "Dans les vieilles maisons, le lit était caché dans un renfoncement, derrière un rideau. Ce petit coin d'intimité s'appelle une alcôve. Les « secrets d'alcôve », ce sont donc les secrets d'amour.",
    origine: "De l'arabe « al-qubba », la petite pièce voûtée.",
  },
  "Allègre": {
    scene: "Samedi matin, il fait beau, le marché t'attend, tu n'as rien de prévu. Tu marches d'un pas allègre : vif, léger, de bonne humeur.",
    origine: "La même famille que l'allégresse, et que l'« allegro » des musiciens.",
  },
  "Cacochyme": {
    scene: "« Laisse, je vais porter ton sac. — Je ne suis pas encore un vieillard cacochyme ! » Le mot évoque le vieil homme qui tousse, boite et se plaint de tout, mais on l'emploie presque toujours pour rire.",
    origine: "Du grec : « mauvaises humeurs », les liquides du corps selon la médecine d'autrefois.",
  },
  "Chicaneur": {
    scene: "Il conteste chaque ligne de la facture, chaque article du règlement, chaque règle du Monopoly. Le chicaneur transforme le moindre détail en procès.",
    aussi: "Sur un circuit automobile, une chicane, c'est un passage en zigzag. Le chicaneur, lui, fait zigzaguer les conversations.",
  },
  "Claustral": {
    scene: "Les volets fermés, le silence, les journées toutes pareilles, sans voir personne. Il mène une vie claustrale, comme un moine dans son cloître.",
    origine: "La même famille que « claustrophobie », la peur d'être enfermé.",
  },
  "Déjeté": {
    scene: "La vieille clôture du jardin, penchée par des années de vent. L'arbre au bord de la falaise, tordu vers la mer. Ils sont déjetés : sortis de leur axe.",
    aussi: "En familier, après une nuit blanche, on peut se sentir « tout déjeté ».",
  },
  "Gastrolâtre": {
    scene: "Il choisit ses vacances selon les restaurants, parle de son dernier repas comme d'une œuvre d'art, et planifie le dîner pendant le déjeuner. Le gastrolâtre fait de son ventre un dieu.",
    origine: "Rabelais l'a rendu célèbre : « gaster » (le ventre) et « latreia » (l'adoration).",
  },
  "Grabat": {
    scene: "Une mansarde glacée, une paillasse posée à même le sol, une couverture trouée. Ce n'est pas un lit, c'est un grabat.",
    degainer: "Souvent dans les romans du XIXe siècle : « sur son grabat », pour dire la misère ou les derniers jours d'un malade.",
  },
  "Guigner": {
    scene: "Pendant le contrôle, il guigne la copie de son voisin, du coin de l'œil, l'air de rien. Et au bureau, elle guigne le poste de sa responsable depuis des mois.",
    piege: "Rien à voir avec la guigne (la malchance)… quoique, à force de guigner, on finit parfois par l'attraper.",
  },
  "Incurie": {
    scene: "Personne n'a repeint, personne n'a réparé, personne n'a signalé les fissures. Et un jour, le pont s'est effondré. Ce n'est pas un accident : c'est l'incurie, un manque total de soin.",
    origine: "« In » (pas) et « cura » (le soin). Plus grave que « négligence ».",
  },
  "Ineffable": {
    scene: "La mer au lever du jour, le premier cri d'un bébé, une musique qui te serre la gorge. Tu cherches les mots et aucun ne suffit. C'est ineffable.",
    aussi: "Avec ironie, on dit « l'ineffable » de quelqu'un dont le ridicule dépasse les mots.",
  },
  "Minauder": {
    scene: "Les yeux qui papillonnent, la petite voix, la mèche qu'on remet derrière l'oreille pour la photo. Elle minaude : elle prend des manières faussement mignonnes pour plaire.",
  },
  "Pavoiser": {
    scene: "Le 14 Juillet, la mairie sort les drapeaux. Ton équipe gagne un match sur dix, et ton frère sort les drapeaux aussi. Il n'y a vraiment pas de quoi pavoiser !",
    origine: "Le pavois était un grand bouclier sur lequel on hissait les rois francs pour les acclamer.",
  },
  "Pensum": {
    scene: "Remplir sa déclaration d'impôts, trier quinze ans de papiers, relire un rapport de quatre-vingts pages. Long, ennuyeux, obligatoire : un pensum.",
    aussi: "À l'école d'autrefois, c'était une punition écrite : copier cent fois la même phrase.",
    piege: "On prononce « pin-somme ».",
  },
  "Persiflage": {
    scene: "Il ne t'insulte jamais. Il te complimente, mais avec un ton si appuyé que toute la salle comprend qu'il se moque. C'est du persiflage : une moquerie élégante, enrobée de politesse.",
    origine: "Pense à « siffler » : on siffle quelqu'un, mais tout en douceur.",
  },
  "Saurien": {
    scene: "L'iguane immobile sur sa pierre, au soleil, qui te fixe sans cligner des yeux. C'est un saurien, de la famille des lézards.",
    aussi: "Au figuré, un regard de saurien est froid, immobile et un peu inquiétant.",
    origine: "Du grec « sauros », le lézard, comme dans « dinosaure ».",
  },
  "Superfluité": {
    scene: "Le troisième set de tasses, les câbles dont tu ne sais plus à quoi ils servent, les vêtements jamais portés. Le jour du déménagement, tu découvres toutes tes superfluités.",
    degainer: "Voltaire, avec malice : « Le superflu, chose très nécessaire. »",
  },
  "Sylphe": {
    scene: "Dans les vieilles légendes, les sylphes sont des esprits de l'air, invisibles et légers, qui dansent dans la brume du matin.",
    aussi: "Au féminin, une « sylphide », c'est une femme d'une grâce aérienne, comme une danseuse qui semble ne pas toucher le sol.",
  },
  "Télescoper": {
    scene: "Sur l'autoroute, le camion freine trop tard et télescope trois voitures. Dans un bon roman, le passé et le présent se télescopent aussi : ils se rentrent dedans.",
    origine: "Comme les tubes d'une longue-vue, qui rentrent les uns dans les autres.",
  },
  "Thésauriser": {
    scene: "Le dragon couché sur son tas d'or, qui ne dépense jamais une pièce. Ou ton oncle qui cache ses billets dans une boîte à chaussures. Ils thésaurisent : ils amassent sans jamais faire circuler.",
    origine: "La même racine que « trésor » (« thesaurus »).",
  },
  "Verdeur": {
    scene: "Quatre-vingts ans, et il grimpe encore aux arbres pour cueillir les cerises. Il a gardé la verdeur de sa jeunesse : la sève, la vigueur.",
    aussi: "La verdeur du langage, c'est sa crudité. Et un vin qui a de la verdeur est encore un peu acide.",
  },

  // Série 2
  "S'absoudre": {
    scene: "Il a menti, il le sait. Mais après une nuit de réflexion, il décide que « tout le monde fait pareil » et se sent beaucoup mieux. Il s'est absous tout seul, sans demander l'avis de personne.",
    aussi: "Absoudre quelqu'un, c'est le pardonner (le prêtre) ou le déclarer non coupable (le tribunal).",
    piege: "Absous au masculin, absoute au féminin. Jamais « absout ».",
  },
  "Allégation": {
    scene: "« Selon une source proche du dossier, le ministre aurait… » Rien n'est prouvé, mais c'est dit. Une allégation attend encore sa preuve, et elle peut tomber à l'eau.",
    degainer: "Pour rappeler à quelqu'un que ce qu'il raconte n'est pas encore un fait.",
  },
  "Amalgamer": {
    scene: "Trois casseurs dans une manifestation de dix mille personnes, et le lendemain on entend : « Les manifestants ont tout cassé. » C'est amalgamer : mettre tout le monde dans le même sac.",
    aussi: "Au sens propre, le dentiste amalgame des métaux pour boucher une carie.",
  },
  "Ambivalent": {
    scene: "Ta ville natale : tu l'as fuie dès tes dix-huit ans, et pourtant ton cœur se serre à chaque fois que tu y reviens. Ce que tu ressens pour elle est ambivalent : deux sentiments contraires, en même temps.",
    origine: "« Ambi », les deux, comme dans « ambidextre ».",
  },
  "Anachronisme": {
    scene: "Dans un film sur Napoléon, un figurant porte une montre au poignet. Les spectateurs les plus attentifs l'ont repéré tout de suite : un anachronisme, une chose qui n'est pas à sa place dans le temps.",
    aussi: "Le fax au bureau, en 2026 ? C'est un anachronisme aussi : un vestige d'une autre époque.",
  },
  "Apothicaire": {
    scene: "Une boutique sombre aux murs couverts de pots en faïence, une odeur d'herbes séchées, un homme qui broie des poudres dans un mortier. C'est l'apothicaire, le pharmacien d'autrefois.",
    degainer: "« Un compte d'apothicaire » : un partage d'addition qui tourne au calcul interminable.",
  },
  "Assertion": {
    scene: "« La Terre est plate. » Il le dit avec aplomb, sans sourciller, comme une évidence. C'est une assertion : une phrase qu'on présente comme vraie, qu'elle le soit ou non.",
    piege: "Une assertion affirme ; une allégation affirme sans preuve.",
  },
  "Auguste": {
    scene: "Quand le roi entre, l'auguste assemblée se lève dans un silence parfait : majestueux. Mais sous le chapiteau, l'auguste, c'est le clown au nez rouge qui trébuche sur ses grandes chaussures.",
    origine: "Du nom de l'empereur Auguste. Le clown l'a reçu par ironie.",
  },
  "Bringuebalant": {
    scene: "Le vieux bus de campagne qui grince à chaque virage, les vitres qui tremblent, le siège qui se décroche. Tout y est bringuebalant : rien ne tient vraiment.",
    origine: "On écrit aussi « brinquebalant ». Le mot fait le bruit du cahot quand on le prononce.",
  },
  "Cathartique": {
    scene: "Tu as pleuré tout le long du film, et en sortant tu te sens étrangement léger. Ce qui était coincé en toi est sorti. C'était cathartique.",
    origine: "La « catharsis », la purification en grec. Aristote pensait que la tragédie purgeait les passions du spectateur.",
  },
  "Cantonné": {
    scene: "Vingt ans à jouer la meilleure amie de l'héroïne, jamais l'héroïne elle-même. Elle était cantonnée aux seconds rôles, enfermée dans une case.",
    origine: "Un canton est un petit territoire : on y est cantonné.",
  },
  "Châtier": {
    scene: "Le roi châtie les traîtres. Mais l'écrivain, lui, châtie son style : il relit, il coupe, il polit jusqu'à ce que chaque phrase soit impeccable.",
    degainer: "« Une langue châtiée » : un français soigné, sans un mot de travers.",
    origine: "Le proverbe : « Qui aime bien châtie bien. »",
  },
  "Chérubin": {
    scene: "Les petits anges joufflus aux joues roses qui volettent au plafond des églises. Et, par ressemblance, le bébé qui dort enfin après trois histoires : « Notre chérubin. »",
    piege: "Dans la Bible, les chérubins sont pourtant des anges puissants, rien à voir avec des bébés.",
  },
  "Clivant": {
    scene: "Lance « la pizza à l'ananas » à un dîner et regarde la table se couper en deux camps. Un sujet clivant ne laisse pas de place au milieu.",
    origine: "Le clivage, en géologie, est la ligne où une roche se fend.",
  },
  "Confins": {
    scene: "Là où la route s'arrête, là où les cartes deviennent floues : aux confins de la Mongolie, aux confins du monde connu.",
    aussi: "Au figuré, la frontière entre deux domaines : « aux confins de la science et du rêve ».",
    piege: "Toujours au pluriel.",
  },
  "Consensus": {
    scene: "Deux heures de débat entre amis pour savoir où dîner. Puis quelqu'un dit « italien ? », et tout le monde hoche la tête. Un consensus s'est dégagé.",
    piege: "« Consensuel » est parfois péjoratif : fade, fait pour ne fâcher personne.",
  },
  "Crépiter": {
    scene: "Le soir, au chalet : les bûches qui crépitent dans la cheminée, la pluie qui crépite sur le toit de tôle. Un petit bruit sec, répété, presque rassurant.",
    degainer: "Les applaudissements crépitent aussi, quand ils partent de partout à la fois.",
  },
  "Décharné": {
    scene: "Le chien errant qui rôde près des poubelles : on voit ses côtes sous le pelage. Il est décharné, il n'a plus que la peau sur les os.",
    aussi: "Un arbre décharné, en hiver, n'a plus une seule feuille.",
  },
  "Détonner": {
    scene: "Un enterrement, tout le monde en noir… et lui, avec sa chemise hawaïenne. Il détonne : il est la note fausse du tableau.",
    piege: "DétoNNer (le ton, avec deux n) n'a rien à voir avec déToner (exploser, la détonation).",
  },
  "Discordance": {
    scene: "À 20 h il était chez lui, à 20 h 15 il était au bar, et à 20 h 30 il ne se souvient plus. Les enquêteurs relèvent des discordances : ses versions ne collent pas entre elles.",
    aussi: "En musique, la discordance, c'est quand les sons ne s'accordent pas et font grincer les dents.",
  },
  "Éberlué": {
    scene: "Tu rentres et tu trouves ton chat en train d'ouvrir le frigo tout seul. Tu restes planté là, les yeux ronds : éberlué.",
  },
  "Échine": {
    scene: "Un frisson te parcourt l'échine quand la porte grince dans la maison vide. Ton échine, c'est ton dos, ta colonne.",
    degainer: "« Courber l'échine » : se soumettre. « Refuser de courber l'échine » : garder sa fierté.",
  },
  "Écroué": {
    scene: "Au journal de 20 heures : « Le suspect a été écroué hier soir. » Traduction : il dort en prison, et son nom est inscrit au registre d'entrée.",
    origine: "L'écrou, c'est justement ce registre de la prison. Rien à voir avec la vis.",
  },
  "Enclin": {
    scene: "Quand il est fatigué, il voit tout en noir. Il est enclin au pessimisme, comme une pente sur laquelle il glisse naturellement.",
    piege: "Toujours suivi de « à » : « enclin à pardonner », « enclin à exagérer ».",
  },
  "Éolien": {
    scene: "Au large, les grandes hélices blanches tournent lentement : un parc éolien. Tout ce qui est éolien vient du vent.",
    origine: "Éole, le dieu grec des vents, qui les gardait enfermés dans une outre.",
  },
  "Épigraphe": {
    scene: "Tu ouvres un roman, et avant même le premier chapitre, une phrase de Baudelaire en italique. Elle donne le ton du livre entier : c'est l'épigraphe.",
    piege: "À ne pas confondre avec l'épitaphe, qui est gravée sur une tombe.",
  },
  "Épître": {
    scene: "Il voulait s'excuser. Il t'a envoyé six pages, avec des citations et un post-scriptum. Ce n'est plus une lettre, c'est une épître.",
    aussi: "Dans le Nouveau Testament, les épîtres sont les lettres des apôtres.",
  },
  "Ériger": {
    scene: "Sur la place, on érige une statue en son honneur. Et dans son salon, il a érigé la sieste en art de vivre.",
    degainer: "« S'ériger en juge » : se donner soi-même le droit de juger les autres.",
  },
  "Exhaustif": {
    scene: "Avant de partir en randonnée, elle fait la liste : gourde, lampe, pansements, crème solaire, chaussettes de rechange… Rien n'est oublié. Sa liste est exhaustive.",
    origine: "Du latin « épuiser » : on épuise le sujet jusqu'au bout.",
  },
  "Fac-similé": {
    scene: "Au musée, derrière la vitrine, le manuscrit original de Victor Hugo ? Non : un fac-similé, une copie si fidèle qu'on jurerait voir l'encre encore fraîche. L'original est trop fragile pour être exposé.",
    origine: "Du latin « fac simile », fais semblable. Le mot « fax » en vient.",
  },
  "Factieux": {
    scene: "Une nuit, un petit groupe d'officiers tente de s'emparer du palais. Ils ne représentent qu'eux-mêmes, mais veulent renverser le pouvoir. Ce sont des factieux.",
    origine: "Une faction, c'est un groupe qui se sépare pour comploter.",
  },
  "Faire fi de": {
    scene: "La météo annonçait l'orage, sa mère lui avait dit de prendre un parapluie. Faisant fi de tous les conseils, il est parti en t-shirt.",
    origine: "« Fi ! » était une exclamation de dégoût, comme « pouah ! ».",
  },
  "Félonie": {
    scene: "Au Moyen Âge, le chevalier avait juré fidélité à son seigneur. Il l'a vendu à l'ennemi. Ce n'est pas une simple trahison : c'est une félonie.",
    degainer: "Pour un joueur qui part chez le club rival, les supporters crient à la félonie.",
  },
  "Se fourvoyer": {
    scene: "Pendant des mois, les enquêteurs ont suivi la mauvaise piste, interrogé les mauvaises personnes. Ils se sont fourvoyés : ils ont fait fausse route.",
    origine: "« Fors », hors de, et « voie » : sortir du bon chemin.",
  },
  "Fustiger": {
    scene: "Le lendemain de la catastrophe, l'éditorial ne mâche pas ses mots : incompétence, mensonges, lâcheté. Il fustige le gouvernement, comme on fouetterait avec des mots.",
    origine: "Du latin « fustis », le bâton. Autrefois, fustiger, c'était frapper.",
  },
  "Gérontocratie": {
    scene: "Le bureau du parti a une moyenne d'âge de soixante-quinze ans, et le plus jeune attend son tour depuis vingt ans. C'est une gérontocratie : le pouvoir aux plus vieux.",
    origine: "« Géronto », le vieillard (comme dans gériatrie), et « cratie », le pouvoir.",
  },
  "Grabataire": {
    scene: "Sa grand-mère ne quitte plus son lit. On lui apporte ses repas, on lui fait la lecture, on reçoit les visites dans sa chambre. Elle est grabataire.",
  },
  "Grief": {
    scene: "La réunion de famille tourne mal : chacun ressort ses griefs, le cadeau oublié, la remarque de 2012, l'héritage de tante Lucie. Les reproches qu'on garde au chaud depuis des années.",
    degainer: "« Faire grief à quelqu'un de quelque chose » : le lui reprocher.",
  },
  "Hétéroclite": {
    scene: "Dans la vitrine du brocanteur : un casque viking, une théière anglaise, un vinyle de disco et un crâne de vache. Une collection hétéroclite, où rien ne va avec rien.",
  },
  "Hymen": {
    scene: "Dans les vieux romans, on ne se marie pas : on célèbre l'hymen des jeunes gens. Le mot est poétique et vient d'Hymen, le dieu grec des noces.",
    aussi: "Le mot a aussi un sens médical, en anatomie.",
  },
  "Incoercible": {
    scene: "En pleine réunion sérieuse, un collègue fait une grimace et tu sens le fou rire monter. Tu serres les dents, tu te pinces : rien à faire. Il est incoercible.",
    origine: "Le contraire de « coercitif » : aucune contrainte ne peut le retenir.",
  },
  "Infamant": {
    scene: "Même blanchi par la justice, il ne s'en est jamais remis. L'accusation était infamante : elle a laissé une marque de honte sur son nom.",
  },
  "Injonction": {
    scene: "« Sois heureux, mince, productif, détendu, et souris sur les photos. » Les réseaux sont pleins d'injonctions : des ordres qui ne disent pas leur nom.",
    degainer: "« Une injonction paradoxale » : « Sois spontané ! », un ordre impossible à respecter.",
  },
  "Ineptie": {
    scene: "« Les poissons rouges n'ont que trois secondes de mémoire. » Une ineptie, mille fois répétée, et pourtant fausse.",
    piege: "On prononce « i-nèp-si ».",
  },
  "Intangible": {
    scene: "Ta réputation, ta confiance, ton savoir : tu ne peux pas les toucher, et pourtant ils valent plus que tout le reste. Ce sont des biens intangibles.",
    aussi: "Ça veut aussi dire « sacré, qu'on ne modifie pas » : « Chez lui, la sieste est un principe intangible. »",
  },
  "Irrévérencieux": {
    scene: "Devant le président, l'humoriste fait une blague sur sa cravate. La salle s'étrangle de rire. Il est irrévérencieux : il ne s'incline devant personne.",
    origine: "La révérence, c'est le salut respectueux. L'irrévérencieux ne fait pas la révérence.",
  },
  "Larcin": {
    scene: "Trois pommes chapardées dans le verger du voisin, en rentrant de l'école. Un larcin : un tout petit vol, presque une bêtise d'enfant.",
  },
  "Libelliste": {
    scene: "Au XVIIIe siècle, sous le manteau, circulaient de petits textes anonymes qui ridiculisaient la reine. Leurs auteurs étaient des libellistes, l'ancêtre des comptes anonymes qui balancent des rumeurs.",
  },
  "Lie": {
    scene: "Au fond de la bouteille de vin, il reste un dépôt sombre qu'on évite de verser : la lie. Et quand quelqu'un parle de « la lie de la société », il parle des gens avec un mépris terrible.",
    degainer: "« Boire le calice jusqu'à la lie » : subir une épreuve jusqu'au bout.",
  },
  "Lorgnon": {
    scene: "Le vieux notaire sort de sa poche une paire de verres sans branches, les tient devant ses yeux, et se penche sur le testament. C'est un lorgnon.",
    origine: "De la même famille que « lorgner », regarder avec insistance.",
  },
  "Macrocosme": {
    scene: "Pour les alchimistes, ton corps est un petit univers qui reflète le grand. Le grand, c'est le macrocosme, l'univers entier vu comme un tout.",
    origine: "« Macro », grand, et « cosmos », le monde. Le petit s'appelle microcosme.",
  },
  "Magnificence": {
    scene: "Tu entres dans la galerie des Glaces : les lustres, les dorures, la lumière qui rebondit partout. Tu restes bouche bée devant tant de magnificence.",
    aussi: "C'est aussi la générosité d'un prince qui reçoit ses invités sans compter.",
  },
  "Métastase": {
    scene: "Un mot dur, qu'on entend dans les couloirs des hôpitaux : quand une maladie se propage loin de son point de départ.",
    aussi: "Au figuré, un mal qui s'étend : « La corruption a fait des métastases dans toute l'administration. »",
  },
  "Occlusion": {
    scene: "Rien ne passe plus : le conduit est bouché. C'est une occlusion, un mot qu'on croise surtout chez le médecin.",
    aussi: "Pour prononcer un p, tes lèvres se ferment complètement : c'est aussi une occlusion.",
  },
  "Omerta": {
    scene: "Tout le monde dans l'entreprise savait, et personne ne parlait, par peur ou par habitude. C'est l'omerta : la loi du silence.",
    origine: "Un mot venu du sud de l'Italie, celui de la mafia. « Briser l'omerta », c'est oser parler.",
  },
  "Onirique": {
    scene: "Des baleines qui volent au-dessus d'une ville, des escaliers qui ne mènent nulle part, une lumière violette. Le film a des images oniriques : on se croirait dans un rêve.",
    origine: "Du grec « oneiros », le rêve.",
  },
  "Oxymore": {
    scene: "« Un silence assourdissant », « une obscure clarté », « un doux poison ». Deux mots qui se battent, et de leur combat naît une image qui frappe.",
    origine: "Le mot est lui-même un oxymore : en grec, il veut dire « pointu-émoussé ».",
  },
  "Parasocial": {
    scene: "Tu connais son chat, son plat préféré et le prénom de sa mère. Tu as pleuré à l'annonce de sa rupture. Lui, il ne sait pas que tu existes. C'est une relation parasociale.",
    degainer: "Pour mettre un mot sur cet attachement aux streamers, influenceurs ou célébrités qu'on suit tous les jours.",
  },
  "Parfaire": {
    scene: "Elle parlait déjà bien espagnol. Elle est partie un an à Madrid pour le parfaire : donner la dernière touche.",
  },
  "Pérégrination": {
    scene: "Un bus raté au Pérou, une nuit dans un monastère, une rencontre dans un train bolivien. Il nous raconte ses pérégrinations : un voyage plein de détours et d'aventures.",
    origine: "La même racine que « pèlerin » (« peregrinus », l'étranger).",
  },
  "Peuchère": {
    scene: "« Peuchère, il a encore perdu ses clés ! » Avec l'accent du Midi, c'est un soupir qui veut tout dire : de la pitié, de la tendresse, un peu d'étonnement.",
    origine: "Du provençal « pecaire », pécheur.",
  },
  "Phraséologie": {
    scene: "« Nous allons mettre en œuvre une dynamique de transformation au service de l'ensemble des parties prenantes. » Beaucoup de mots, aucune idée. C'est de la phraséologie.",
    aussi: "Plus neutre, c'est la façon de tourner les phrases propre à un milieu : la phraséologie juridique, médicale…",
  },
  "Pourparlers": {
    scene: "Avant de signer quoi que ce soit, les deux camps se retrouvent autour d'une table, discutent, tâtent le terrain. Ce sont les pourparlers.",
    piege: "Toujours au pluriel.",
  },
  "Pudibond": {
    scene: "Sa tante couvre les statues nues du jardin avec des draps et change de chaîne à la moindre scène de baiser. Elle est pudibonde : gênée par tout ce qui touche au corps.",
    degainer: "Un mot qui se moque toujours un peu.",
  },
  "Rétropédaler": {
    scene: "Lundi, le ministre annonce une nouvelle taxe. Mardi, tollé général. Mercredi : « J'ai été mal compris. » Il rétropédale.",
    origine: "L'image du vélo dont on pédale à l'envers.",
  },
  "Saprelotte": {
    scene: "« Saprelotte ! J'ai oublié le gâteau dans le four ! » Un juron de grand-père, qui fait sourire plus qu'il ne choque.",
    origine: "Une déformation de « sacré nom », pour jurer sans jurer.",
  },
  "Somatique": {
    scene: "La veille de l'examen, tu as mal au ventre sans être malade. Le stress se manifeste dans ton corps : ce sont des symptômes somatiques.",
    degainer: "« Psychosomatique » : quand c'est l'esprit qui rend le corps malade.",
  },
  "Spoliation": {
    scene: "Pendant la guerre, des familles ont été dépouillées de leurs tableaux, de leurs maisons, de leurs commerces. Aujourd'hui encore, leurs descendants réclament les œuvres issues de ces spoliations.",
    piege: "Le verbe, c'est « spolier ». Rien à voir avec « spoiler » !",
  },
  "Suave": {
    scene: "Dans la gare, une voix douce et veloutée annonce le départ du train. Elle est suave : elle caresse l'oreille.",
    aussi: "Parfois ironique : un ton suave qui cache un piège.",
  },
  "Subversif": {
    scene: "Au XVIIIe siècle, on cachait certains livres sous le manteau parce qu'ils se moquaient du roi et de l'Église. Ils étaient subversifs : ils ébranlaient l'ordre établi.",
    origine: "« Subvertir », c'est renverser par en dessous.",
  },
  "Tanner": {
    scene: "« On peut avoir une glace ? Allez, une glace ! S'il te plaît ! » Les enfants t'ont tanné toute la journée. Tu as fini par céder.",
    aussi: "Le tanneur, lui, tanne les peaux pour en faire du cuir. Une peau tannée par le soleil est brunie et durcie.",
  },
  "Tellurique": {
    scene: "Trois heures du matin, les verres tremblent dans le placard. Une secousse tellurique : la Terre elle-même a bougé.",
    aussi: "Mars et Vénus sont des planètes telluriques, rocheuses comme la nôtre.",
    origine: "Tellus, la déesse romaine de la Terre.",
  },
  "Tiraillé": {
    scene: "D'un côté, le job stable et le salaire. De l'autre, la passion qui l'appelle depuis des années. Elle est tiraillée : tirée des deux côtés à la fois.",
  },
  "Torgnole": {
    scene: "Dans les films de cape et d'épée, la torgnole part avant le duel. Une bonne gifle, en langage familier.",
    degainer: "Ses cousines : la beigne, la baffe, la mandale, la taloche.",
  },
  "Versatile": {
    scene: "Adulé lundi, conspué mercredi, oublié vendredi. Le public est versatile : il change d'avis comme de chemise.",
    piege: "Faux ami ! En anglais, « versatile » veut dire polyvalent. En français, c'est un défaut.",
  },
  "Acrasie": {
    scene: "Il est une heure du matin. Tu sais que tu dois dormir. Tu le sais très bien. Et pourtant ton pouce continue de faire défiler l'écran. C'est l'acrasie : savoir ce qui est bon pour soi, et faire l'inverse.",
    origine: "Socrate et Aristote se demandaient déjà comment c'était possible.",
  },
  "Allégresse": {
    scene: "Le but de la victoire à la dernière minute : des inconnus s'embrassent, les klaxons hurlent, toute la ville danse. C'est l'allégresse, une joie qui déborde et se partage.",
  },
  "Aplomb": {
    scene: "Interrogée devant toute la classe, elle répond sans trembler, droite comme un I. Elle a de l'aplomb. Lui, en revanche, ment en te regardant dans les yeux : quel aplomb !",
    aussi: "Pour le maçon, un mur d'aplomb est bien vertical.",
    origine: "Le fil à plomb mesure la verticale : avoir de l'aplomb, c'est tenir droit.",
  },
  "Appétence": {
    scene: "Il ne peut pas passer devant une vieille église sans entrer, ni devant une ruine sans s'arrêter. Il a une appétence pour les vieilles pierres : une attirance naturelle.",
    origine: "La même famille que l'appétit.",
  },
  "Archaïque": {
    scene: "Le règlement de l'école interdit encore les stylos à bille. Il date de 1952. Il est archaïque : sorti d'un autre temps.",
    aussi: "En histoire, la Grèce archaïque est la période qui précède l'âge classique.",
  },
  "Binette": {
    scene: "« T'as vu sa binette quand il a ouvert le cadeau ? » Une binette, c'est une tête, une frimousse, dit avec tendresse ou moquerie.",
    aussi: "Au jardin, c'est l'outil qui sert à biner la terre. Et au Québec, une binette, c'est un émoji !",
  },
  "Bourlinguer": {
    scene: "Marin, cuisinier en Australie, guide en Patagonie : à cinquante ans, il a bourlingué sur tous les continents avant de s'installer dans un petit village.",
    origine: "À l'origine, un bateau qui bourlingue avance péniblement contre le vent et la houle.",
  },
  "Bravade": {
    scene: "Personne ne lui demandait rien. Mais devant les copains, il a sauté dans le lac glacé en janvier. Pure bravade : un défi pour montrer qu'il n'avait pas peur.",
  },
  "Calomnie": {
    scene: "Une rumeur lancée un lundi, et le vendredi tout le quartier y croit. Le démenti, lui, ne fera jamais autant de bruit. C'est la force de la calomnie.",
    origine: "Beaumarchais l'a dit mieux que personne : « Calomniez, calomniez, il en restera toujours quelque chose. »",
  },
  "Carabiné": {
    scene: "Le lendemain de la soirée, une migraine carabinée : comme un coup de carabine dans les tempes.",
    degainer: "Un rhume carabiné, une facture carabinée : tout ce qui est très fort.",
  },
  "Coalition": {
    scene: "Trois petits partis qui se détestaient hier s'allient aujourd'hui contre le grand favori. C'est une coalition : une union de circonstance contre un adversaire commun.",
  },
  "Conspuer": {
    scene: "L'arbitre siffle un penalty imaginaire. Quarante mille personnes se lèvent et le couvrent de sifflets. Il est conspué.",
    origine: "Du latin « conspuere », cracher sur.",
  },
  "Dogme": {
    scene: "« On a toujours fait comme ça. » Personne ne sait pourquoi, mais personne n'ose discuter. C'est devenu un dogme.",
    aussi: "En religion, un dogme est une vérité de foi.",
    degainer: "Dogmatique : quelqu'un qui affirme sans jamais accepter la discussion.",
  },
  "Embruns": {
    scene: "Sur la jetée, un jour de tempête, le vent arrache aux vagues une fine poussière d'eau salée qui te pique le visage. Ce sont les embruns.",
    piege: "Presque toujours au pluriel.",
  },
  "Effluves": {
    scene: "Le dimanche matin, des effluves de café et de pain grillé montent de la cuisine jusqu'à ta chambre. Tu te lèves sans qu'on ait besoin de t'appeler.",
    piege: "C'est un nom masculin : « des effluves enivrants ».",
  },
  "Embaumer": {
    scene: "En mai, le lilas embaume tout le jardin. Mais les Égyptiens embaumaient aussi leurs pharaons, pour que le corps traverse les siècles.",
    origine: "Le baume, une substance parfumée, est derrière les deux sens.",
  },
  "Endémique": {
    scene: "Le lémurien ne vit nulle part ailleurs qu'à Madagascar. Il est endémique de l'île.",
    aussi: "Au figuré, un mal endémique ne disparaît jamais : « Le chômage est endémique dans la région. »",
    piege: "Différent d'« épidémique » : une épidémie éclate puis passe.",
  },
  "Envenimer": {
    scene: "La dispute allait se calmer. Puis il a ajouté : « De toute façon, ta mère pense pareil. » Il a envenimé les choses : il a mis du poison dans la plaie.",
  },
  "Ésotérique": {
    scene: "Des grimoires d'alchimie, des symboles cachés, un savoir réservé à quelques initiés. Tout ça est ésotérique.",
    aussi: "Au quotidien : un exposé si technique que personne dans la salle n'a rien compris était « un peu ésotérique ».",
    piege: "Son contraire, « exotérique », veut dire accessible à tous.",
  },
  "Exproprier": {
    scene: "La famille vivait là depuis trois générations. Mais l'autoroute devait passer par leur jardin, et l'État les a expropriés, contre une indemnité.",
  },
  "Hégémonie": {
    scene: "Un seul moteur de recherche, un seul réseau social, une seule boutique en ligne pour tout le monde. L'hégémonie, c'est la domination sans rival.",
    origine: "Du grec « hêgemôn », le chef.",
  },
  "Illusoire": {
    scene: "Finir ce dossier ce soir, ranger tout l'appartement, et aller au sport ? C'est illusoire, et tu le sais.",
  },
  "Inopinément": {
    scene: "Le dîner était calme quand la sonnette a retenti : ton oncle, arrivé inopinément, une valise à la main.",
    degainer: "L'adjectif : « une visite inopinée ».",
  },
  "Malléable": {
    scene: "L'or est si malléable qu'on peut l'aplatir en feuilles plus fines qu'un cheveu. Un jeune esprit aussi est malléable : il se laisse façonner.",
    origine: "Le maillet du forgeron : « malleus ».",
  },
  "Mascarade": {
    scene: "Le verdict était décidé avant l'audience, les témoins avaient appris leur texte. Ce procès n'était qu'une mascarade.",
    aussi: "Au carnaval, une mascarade est un défilé de personnes masquées.",
  },
  "Mégalomane": {
    scene: "Il a fait accrocher son portrait dans chaque bureau et rebaptiser la cantine à son nom. Le patron est mégalomane : il a la folie des grandeurs.",
    degainer: "En familier : « mégalo ».",
  },
  "Missive": {
    scene: "Une enveloppe épaisse, une écriture penchée, un timbre ancien : ta grand-tante t'a envoyé une missive de quatre pages.",
    degainer: "Pour parler d'une lettre avec un peu de solennité, ou d'humour.",
  },
  "Neuroplasticité": {
    scene: "Chaque fois que tu apprends un mot, ton cerveau tisse de nouvelles connexions. Il n'est jamais figé : à vingt, cinquante ou quatre-vingts ans, il se recâble. C'est la neuroplasticité.",
    degainer: "Ce mot-là, en le lisant, tu viens d'en faire l'expérience.",
  },
  "Pérenne": {
    scene: "Un pansement sur la fuite, ça tient une semaine. Ils cherchent une solution pérenne : faite pour durer.",
    aussi: "Au jardin, une plante pérenne revient chaque année.",
  },
  "Polarisé": {
    scene: "Sur chaque sujet, deux camps qui se crient dessus et plus personne au milieu. Le débat est polarisé, comme les deux pôles d'un aimant.",
    aussi: "En familier, être polarisé sur quelque chose, c'est n'avoir plus que ça en tête. Et des lunettes polarisées filtrent les reflets.",
  },
  "Programmatique": {
    scene: "Dès les premières phrases, elle annonce tout : les trois réformes, le calendrier, les moyens. C'est un discours programmatique, qui expose un programme.",
  },
  "Risible": {
    scene: "« Mon chien a mangé ma clé USB. » Le professeur ne rit pas avec lui : il rit de lui. Son excuse est risible.",
    piege: "Ce qui est drôle fait rire avec soi ; ce qui est risible fait rire de soi.",
  },

  // Série 3
  "Ronchon": {
    scene: "Pas de café ce matin, la machine est en panne. Et le voilà ronchon jusqu'à midi : il grommelle contre la pluie, le bus, l'univers.",
    degainer: "Le verbe : « ronchonner ». Un mot qui grogne quand on le dit.",
  },
  "Sous-jacent": {
    scene: "Ils se disputent pour la vaisselle. Mais tout le monde sent bien que ce n'est pas vraiment la vaisselle. Il y a un malaise sous-jacent, caché sous la surface.",
    origine: "« Jacent », qui est couché : couché en dessous.",
  },
  "Tatillon": {
    scene: "Ton billet est un peu froissé. Le contrôleur le retourne, le lisse, l'observe à la lumière, puis te demande une pièce d'identité. Il est tatillon : pointilleux sur chaque détail.",
  },
  "Acerbe": {
    scene: "« Un premier roman qui aurait gagné à rester un premier brouillon. » La critique est acerbe : elle pique comme du citron sur une plaie.",
  },
  "Affres": {
    scene: "Le doute, la page blanche, les nuits à tourner en rond. Tout écrivain connaît les affres de la création : des tourments vécus de l'intérieur.",
    piege: "Toujours au pluriel : « les affres de la jalousie », « les affres de la mort ».",
  },
  "Ahuri": {
    scene: "Réveillé en sursaut au terminus, il regarde autour de lui, ne reconnaît rien, ne sait plus quel jour on est. Il a l'air ahuri.",
    degainer: "Une insulte gentille, à l'ancienne : « Espèce d'ahuri ! »",
  },
  "Ankylosé": {
    scene: "Six heures de train coincé contre la fenêtre. À l'arrivée, tu te lèves et tes jambes ne répondent plus : elles sont ankylosées.",
    aussi: "Au figuré : « une administration ankylosée par les habitudes », raide et incapable de bouger.",
  },
  "Antinomique": {
    scene: "« Liberté totale » et « surveillance totale » : on ne peut pas avoir les deux. Ces idées sont antinomiques.",
    origine: "« Anti » et « nomos », la loi : deux lois qui se contredisent.",
  },
  "Âprement": {
    scene: "Quatre-vingt-dixième minute, le score est nul, chaque ballon se dispute comme le dernier. Le titre est âprement disputé, sans que personne ne lâche rien.",
  },
  "Austère": {
    scene: "Une chambre de moine : un lit, une chaise, un crucifix, des murs blancs. Pas un tableau, pas une couleur. Le lieu est austère.",
    aussi: "Une personne austère ne sourit pas beaucoup. Et une « politique d'austérité » oblige à se serrer la ceinture.",
  },
  "Balivernes": {
    scene: "« J'ai pas pu venir parce que mon horoscope me le déconseillait. » Assez de balivernes : dis-moi la vérité !",
    degainer: "Ses cousines : les sornettes, les fadaises, les billevesées.",
  },
  "Baroque": {
    scene: "Entre dans une église de Rome : des anges qui débordent des murs, de l'or partout, des colonnes qui tournent sur elles-mêmes. C'est l'art baroque, l'art de l'excès.",
    aussi: "Au quotidien, une idée baroque est franchement bizarre : fêter Noël en juillet, par exemple.",
    origine: "Du portugais « barroco », une perle de forme irrégulière.",
  },
  "Blafard": {
    scene: "La lumière d'un néon à trois heures du matin dans un couloir d'hôpital. La lune sur un cimetière. Une pâleur sans vie : blafarde.",
  },
  "Boutade": {
    scene: "« Je ne suis pas en retard, c'est vous qui êtes en avance. » Il le dit en souriant, personne n'est vexé. C'est une boutade : un trait d'esprit lancé en passant.",
  },
  "Bribes": {
    scene: "À travers la cloison, tu n'entends que des bribes de leur dispute : « …jamais… », « …ta mère… », « …le chien ! ». Des petits morceaux, sans le reste.",
    piege: "Presque toujours au pluriel.",
  },
  "Brimades": {
    scene: "Le nouveau doit porter les plateaux de tout le monde, chanter à la cantine, ranger les vestiaires. Ce ne sont pas des blagues : ce sont des brimades, des humiliations imposées par plus fort que soi.",
  },
  "Burlesque": {
    scene: "Une peau de banane, puis deux, puis toute la salle de bal qui glisse en même temps. Le comique est si exagéré qu'il en devient absurde : c'est burlesque.",
    aussi: "Au cinéma, le burlesque, c'est le genre des films muets de Charlie Chaplin et Buster Keaton.",
  },
  "Masure": {
    scene: "Le toit percé, les volets qui pendent, des ronces jusqu'aux fenêtres. Ils l'ont achetée pour une bouchée de pain : une vieille masure qu'ils retapent pierre par pierre.",
  },
  "Chafouin": {
    scene: "Un visage étroit, des yeux qui ne te regardent jamais en face, un petit sourire en coin. Il a l'air chafouin : rusé et sournois.",
    aussi: "Depuis peu, on l'emploie aussi pour dire « un peu contrarié » : « Il est chafouin depuis qu'on a oublié son anniversaire. »",
  },
  "Chevrotant": {
    scene: "La vieille dame se lève pour remercier l'assemblée. L'émotion est trop forte : sa voix tremble, se casse, repart. Une voix chevrotante, comme celle d'une chèvre.",
  },
  "Chuinter": {
    scene: "La bouilloire chuinte doucement sur le feu, la cocotte-minute aussi. Un petit bruit sourd et sifflant.",
    aussi: "Quelqu'un qui chuinte prononce les s comme des ch : « un chaucichon ». Et la chouette, elle, chuinte pour de vrai : c'est son cri.",
  },
  "Colporter": {
    scene: "Elle sait tout sur tout le monde, et tout le monde finit par savoir ce qu'elle sait. Elle colporte les rumeurs de porte en porte.",
    origine: "Autrefois, le colporteur vendait des almanachs de village en village, sa marchandise accrochée au cou.",
  },
  "Conjurer": {
    scene: "« Je t'en conjure, ne lui dis rien ! » Ici, conjurer veut dire supplier. Mais les sorcières, elles, dansent pour conjurer le mauvais sort : pour l'éloigner.",
    aussi: "Et des conjurés, ce sont des comploteurs qui se réunissent la nuit.",
  },
  "Différend": {
    scene: "Les deux voisins ne se parlent plus depuis trois ans à cause de la hauteur de la haie. Ils ont un différend : un désaccord précis, qu'il faudra régler un jour.",
    piege: "Le nom s'écrit avec un d : un différenD. L'adjectif avec un t : différenT.",
  },
  "Courtiser": {
    scene: "Des fleurs chaque semaine, des lettres, des invitations refusées puis enfin acceptées. Il l'a courtisée pendant un an avant le premier rendez-vous.",
    aussi: "En campagne électorale, les candidats courtisent les électeurs indécis.",
    origine: "Vient de la cour du roi, où l'on flattait pour obtenir des faveurs.",
  },
  "Cuistrerie": {
    scene: "Citer du latin à la machine à café, corriger la prononciation des autres, glisser « comme le disait Spinoza » à propos de la photocopieuse. C'est de la cuistrerie : un savoir étalé pour écraser.",
  },
  "Déplorer": {
    scene: "Dans le communiqué de la mairie : « Nous déplorons le manque de places en crèche. » On le regrette profondément, et on le dit publiquement.",
    aussi: "Après un accident : « On déplore trois blessés. » Le mot vient de « pleurer ».",
  },
  "Déprécié": {
    scene: "Sa voiture neuve a perdu un tiers de sa valeur en sortant du garage. Elle s'est dépréciée.",
    aussi: "Une personne peut se sentir dépréciée quand on ne reconnaît pas ce qu'elle vaut.",
  },
  "Désappointement": {
    scene: "Il espérait le vélo. Il ouvre le paquet : des chaussettes. Il dit merci, mais son désappointement se lit sur son visage.",
  },
  "Désarroi": {
    scene: "L'usine ferme, l'annonce tombe un lundi matin. Les ouvriers restent sur le parking, sans savoir quoi faire, quoi dire, où aller. C'est le désarroi.",
    origine: "L'« arroi », c'était l'ordre, l'équipement. Le désarroi, c'est quand tout est sens dessus dessous.",
  },
  "Digression": {
    scene: "Il commence à raconter son voyage, puis parle de son chat, de la recette de sa grand-mère, de la météo de 1998… « Mais je digresse ! » Une digression, c'est un détour dans le récit.",
  },
  "Dissemblable": {
    scene: "Ce sont des jumeaux. Pourtant l'un est grand et bavard, l'autre petit et silencieux. Ils sont étonnamment dissemblables.",
  },
  "Dissension": {
    scene: "Dans le groupe, on ne se dispute plus pour le resto : on ne se parle plus. Des dissensions sont apparues, et le groupe se fissure.",
    piege: "Plus fort qu'un « différend » : ce n'est pas deux personnes, c'est tout le groupe qui se divise.",
  },
  "Échafauder": {
    scene: "Il gagnera au loto, achètera un bateau, ouvrira un restaurant sur une île… Il échafaude des plans, étage par étage, comme on monte un échafaudage.",
    degainer: "Souvent avec une pointe d'ironie : des plans aussi fragiles qu'un échafaudage.",
  },
  "Échoir": {
    scene: "Personne ne voulait faire le discours. On a tiré au sort, et la tâche lui est échue.",
    aussi: "Un loyer échoit le 1er du mois : il arrive à échéance.",
  },
  "Éclectique": {
    scene: "Dans sa playlist, un concerto de Mozart, un morceau de rap, une chanson réaliste et un générique de dessin animé. Ses goûts sont éclectiques.",
    origine: "Du grec « choisir » : l'éclectique choisit un peu partout.",
  },
  "Écrin": {
    scene: "La bague brille sur son coussin de velours, dans sa petite boîte. Cette boîte, c'est l'écrin. Et un village perdu dans les collines est « un écrin de verdure ».",
    degainer: "« Un écrin de verdure » : la formule préférée des brochures touristiques.",
  },
  "Émailler": {
    scene: "La journée a été émaillée d'incidents : le café renversé, le métro bloqué, la réunion annulée. Des petits événements semés un peu partout, comme des pierres brillantes dans un tissu.",
    aussi: "Au sens propre, on émaille une casserole en la recouvrant d'émail.",
  },
  "Empreint de": {
    scene: "Son discours d'adieu était empreint d'émotion : on la sentait dans chaque mot, chaque silence.",
    piege: "Empreint (marqué) ne s'écrit pas comme emprunt (ce qu'on emprunte).",
  },
  "Engranger": {
    scene: "Avant l'orage, les paysans rentrent le blé dans la grange. Et en championnat, l'équipe engrange les victoires, une à une, comme une réserve.",
  },
  "Escarre": {
    scene: "À l'hôpital, les soignants retournent régulièrement les patients qui ne peuvent plus bouger. Sinon, la peau s'abîme là où le corps appuie : ce sont les escarres.",
    piege: "C'est un nom féminin : « une escarre ».",
  },
  "Escarmouche": {
    scene: "Pas une bataille, juste quelques coups échangés à la frontière. Et à l'Assemblée, une petite pique entre deux ministres. Des escarmouches : des accrochages rapides.",
  },
  "Estropier": {
    scene: "La chute de cheval l'a estropié pour la vie. Mais la secrétaire, elle, estropie ton nom à chaque appel : elle l'écorche.",
  },
  "Étriller": {
    scene: "Six à zéro. L'équipe s'est fait étriller. Le lendemain, la presse a étrillé l'entraîneur à son tour.",
    origine: "L'étrille est une brosse en fer avec laquelle on frotte les chevaux. Sans douceur.",
  },
  "Fantasmagorie": {
    scene: "Au XVIIIe siècle, dans une salle obscure, une lanterne magique fait apparaître des fantômes sur la fumée. Les spectateurs hurlent. C'était une fantasmagorie, un spectacle d'illusions.",
    aussi: "Aujourd'hui : une ville illuminée à Noël peut être une fantasmagorie de couleurs.",
  },
  "Farfelu": {
    scene: "Son projet : ouvrir un bar à chats sur une péniche, avec des concerts de harpe. C'est farfelu, mais on a un peu envie d'y aller.",
  },
  "Rocambolesque": {
    scene: "Une évasion en hélicoptère, un faux passeport, une perruque, une poursuite en scooter. L'histoire est tellement rocambolesque qu'on la croirait inventée.",
    origine: "Rocambole était le héros d'un feuilleton du XIXe siècle, aux aventures toutes plus invraisemblables les unes que les autres.",
  },
  "Félon": {
    scene: "Le château tenait depuis des mois. Puis quelqu'un, de l'intérieur, a livré les plans à l'ennemi. Le félon, c'est celui qui trahit sa parole.",
  },
  "Flibustier": {
    scene: "Dans la mer des Caraïbes, les flibustiers attaquaient les galions espagnols chargés d'or. Aujourd'hui, un flibustier, c'est plutôt un filou qui t'arnaque avec le sourire.",
  },
  "Fluet": {
    scene: "Une silhouette mince, presque fragile, une voix fluette qui demande son chemin. On a envie de la protéger d'un coup de vent.",
  },
  "Fortuit": {
    scene: "Vingt ans sans se voir, et vous vous retrouvez assis côte à côte dans le même avion. Une rencontre fortuite : un pur hasard.",
    origine: "De Fortuna, la déesse du hasard.",
  },
  "Frivole": {
    scene: "Les vêtements, les potins, la couleur des serviettes : des conversations frivoles, légères, sans conséquence. Et parfois, c'est exactement ce dont on a besoin.",
  },
  "Galvaniser": {
    scene: "Mi-temps, trois buts de retard. L'entraîneur entre dans le vestiaire, parle cinq minutes, et l'équipe ressort transformée. Il les a galvanisés.",
    origine: "Galvani, un savant italien, faisait bouger des grenouilles mortes avec de l'électricité. D'où l'idée d'un choc qui ranime.",
  },
  "Gamberger": {
    scene: "Trois heures du matin, les yeux grands ouverts, à retourner sa proposition dans tous les sens. Tu as gambergé toute la nuit.",
  },
  "Glaner": {
    scene: "Après la moisson, les femmes ramassaient les épis oubliés dans les champs. Aujourd'hui, tu glanes des infos ici et là, sur un forum, dans un article, auprès d'un ami.",
    origine: "« Les Glaneuses », de Millet, est l'un des tableaux les plus célèbres du XIXe siècle.",
  },
  "Goguenard": {
    scene: "Tu rates ton troisième créneau devant la terrasse du café. Un vieux monsieur te regarde, les bras croisés, un sourire en coin. Il est goguenard.",
  },
  "Graillon": {
    scene: "La friteuse du voisin du dessous tourne depuis midi. Toute la cage d'escalier sent le graillon, et tes vêtements aussi.",
  },
  "Hagard": {
    scene: "Ils sortent des décombres, couverts de poussière, les yeux grands ouverts mais comme vides. Leur regard est hagard : affolé et perdu à la fois.",
  },
  "Hédonisme": {
    scene: "Une sieste au soleil, un bon vin, un livre, des amis. Pas de grand projet : le plaisir comme boussole. C'est l'hédonisme.",
    origine: "Du grec « hêdonê », le plaisir. Épicure en était un adepte… modéré.",
  },
  "Humer": {
    scene: "Il fait tourner le vin dans son verre, ferme les yeux, et respire longuement. Il hume, avant même de goûter.",
  },
  "Imputable": {
    scene: "La voiture a quitté la route. Le rapport est clair : l'accident est imputable au verglas, pas au conducteur.",
    degainer: "Le verbe, « imputer », veut dire attribuer une faute ou une dépense à quelqu'un.",
  },
  "Impérissable": {
    scene: "Des années plus tard, tu te souviens encore de chaque chanson, de chaque visage, de l'odeur de l'herbe. Ce concert t'a laissé un souvenir impérissable.",
  },
  "Implacable": {
    scene: "Le chronomètre, la marée, la logique d'un bon raisonnement : rien ne les arrête, rien ne les attendrit. Ils sont implacables.",
    origine: "« Placare », apaiser : l'implacable ne s'apaise jamais.",
  },
  "Incommensurable": {
    scene: "Tellement grand qu'on ne trouve pas de règle assez longue pour le mesurer. Une joie incommensurable… ou, avec humour, une bêtise incommensurable.",
  },
  "Indéfectible": {
    scene: "Ils se sont rencontrés en CP. Déménagements, disputes, mariages, trente ans ont passé : ils s'appellent encore chaque dimanche. Leur amitié est indéfectible.",
  },
  "Indubitablement": {
    scene: "Tu as goûté tous les croissants du quartier. Celui-là, c'est le meilleur. Indubitablement. Sans le moindre doute.",
  },
  "Inéluctable": {
    scene: "Les jours raccourcissent, les feuilles tombent, la rentrée approche. La fin de l'été est inéluctable : on ne peut rien contre elle.",
    origine: "Du latin « luctari », lutter : ce contre quoi on ne peut pas lutter.",
  },
  "Insipide": {
    scene: "Une soupe de cantine sans sel ni poivre. Ou un film où il ne se passe rien pendant deux heures. Les deux sont insipides : sans saveur.",
  },
  "Interstice": {
    scene: "Un matin d'été, un rayon de soleil passe par l'interstice des volets et vient se poser sur ton oreiller.",
  },
  "Intrinsèque": {
    scene: "Une pièce d'or garde sa valeur même si tout le monde la trouve démodée : sa valeur est intrinsèque, elle fait partie d'elle-même.",
    piege: "Son contraire, « extrinsèque », désigne ce qui vient de l'extérieur.",
  },
  "Lancinant": {
    scene: "Une douleur dans la mâchoire, qui revient par élancements, toute la nuit. Ou une question qui tourne en boucle : et si j'avais dit oui ? Les deux sont lancinantes.",
  },
  "Limbes": {
    scene: "Le projet n'est pas abandonné, mais il n'avance plus. Il flotte quelque part, entre deux réunions. Il est dans les limbes.",
    aussi: "Dans la tradition chrétienne, les limbes étaient le séjour des âmes des enfants morts sans baptême.",
  },
  "Liminalité": {
    scene: "Un aéroport à quatre heures du matin : tu n'es plus parti, pas encore arrivé, entre deux fuseaux horaires et deux vies. C'est la liminalité.",
    origine: "« Limen », le seuil, en latin.",
  },
  "Nébuleux": {
    scene: "Tu lui demandes comment il compte rembourser. Sa réponse : « On verra, il y a des pistes, ça devrait aller. » C'est nébuleux, flou comme un ciel couvert.",
    aussi: "En astronomie, une nébuleuse est un immense nuage de gaz et de poussières.",
  },
  "Notoire": {
    scene: "Tout le monde le sait, personne ne le croit plus : c'est un menteur notoire.",
    degainer: "« Il est de notoriété publique que… » : tout le monde est au courant.",
  },
  "Oisiveté": {
    scene: "Après quarante ans de travail, il savoure enfin son oisiveté : pas d'horaire, pas de réveil, rien d'autre à faire que regarder passer les nuages.",
    origine: "Le proverbe la condamne (« l'oisiveté est mère de tous les vices »), mais les philosophes de l'Antiquité en faisaient un art.",
  },
  "Orée": {
    scene: "Une petite cabane, là où les champs s'arrêtent et où les arbres commencent : à l'orée du bois.",
    degainer: "« À l'orée du XXIe siècle » : une façon élégante de dire « au début ».",
  },
  "Palabres": {
    scene: "Deux heures de réunion, quinze avis différents, toujours aucune décision. « Assez de palabres, on vote ! »",
    origine: "En Afrique de l'Ouest, l'« arbre à palabres » est un lieu où l'on discute ensemble des affaires du village.",
  },
  "Palliatif": {
    scene: "Du scotch sur le tuyau qui fuit : ça tient, pour l'instant. Ce n'est pas une réparation, c'est un palliatif.",
    aussi: "Les soins palliatifs soulagent la douleur des malades en fin de vie.",
  },
  "Pantagruélique": {
    scene: "Le repas de Noël chez ta grand-mère : sept plats, trois desserts, et une deuxième tournée de fromage. Un repas pantagruélique.",
    origine: "Pantagruel est le géant affamé des romans de Rabelais.",
  },
  "Pédant": {
    scene: "« En fait, on ne dit pas “au final”, c'est un barbarisme. » Il corrige tout le monde, cite des auteurs à chaque phrase, et soupire quand on ne connaît pas. Il est pédant.",
  },
  "Perplexe": {
    scene: "Le mode d'emploi du meuble est en japonais, il reste trois vis et l'armoire penche. Tu te grattes la tête, perplexe.",
  },
  "Pilori": {
    scene: "Au Moyen Âge, on attachait les condamnés à un poteau, sur la place du marché, pour que tout le monde vienne se moquer d'eux. C'était le pilori. Aujourd'hui, il suffit parfois d'un tweet.",
    degainer: "« Clouer quelqu'un au pilori » : le livrer au mépris de tous.",
  },
  "Pittoresque": {
    scene: "Des volets bleus, une fontaine sur la place, un vieux monsieur qui joue aux boules. Le village est pittoresque : il donne envie de le peindre.",
    origine: "De l'italien « pittore », le peintre.",
  },
  "Pompeux": {
    scene: "Fanfare, discours de vingt minutes et ruban tricolore… pour inaugurer un rond-point. La cérémonie était pompeuse.",
  },
  "Porte-étendard": {
    scene: "Elle n'a pas inventé la cause animale, mais c'est elle qu'on voit partout, en première ligne, à défendre les bêtes. Elle en est devenue le porte-étendard.",
    origine: "À l'armée, le porte-étendard marchait en tête du défilé avec le drapeau.",
  },
  "Pourvoir": {
    scene: "Depuis la mort de son père, il pourvoit aux besoins de toute la famille. Et sur l'annonce : « Poste de directeur à pourvoir », c'est-à-dire à remplir.",
    piege: "Au passé simple : « il pourvut », pas « il pourvit ».",
  },
  "Précepte": {
    scene: "Sa grand-mère lui a transmis un seul précepte, qu'il applique depuis toujours : ne jamais se coucher fâché.",
  },
  "Prérogative": {
    scene: "Dissoudre l'Assemblée, accorder une grâce : le président peut le faire, et lui seul. Ce sont ses prérogatives.",
  },
  "Proférer": {
    scene: "Avant de claquer la porte, il a proféré des menaces que tout l'étage a entendues.",
    degainer: "Presque toujours avec des mots négatifs : menaces, injures, jurons.",
  },
  "Prodiguer": {
    scene: "Elle a trente ans de métier, et elle prodigue ses conseils à tous les nouveaux, sans compter, sans rien attendre en retour.",
    origine: "La même famille que « l'enfant prodigue », celui qui avait tout dépensé.",
  },
  "Puritain": {
    scene: "Dans sa famille, on ne parlait jamais d'amour, on ne dansait pas, on ne riait pas trop fort à table. Une éducation puritaine.",
    origine: "Les Puritains étaient des protestants anglais très stricts. Certains sont partis fonder des colonies en Amérique.",
  },
  "Racoleur": {
    scene: "« Vous ne croirez JAMAIS ce qui est arrivé à cette star ! » Un titre racoleur : il t'attire avec des moyens faciles.",
  },
  "Récrimination": {
    scene: "Le bruit des voisins, la poussière, le facteur en retard, la mairie qui ne fait rien : il ne s'arrête jamais. Ses récriminations lassent tout le quartier.",
  },
  "Recéler": {
    scene: "Ce vieux grenier recèle des trésors : des lettres d'amour, une épée, des photos de famille jamais vues.",
    aussi: "En droit, recéler, c'est garder des objets volés. Le receleur revend le butin.",
  },
  "Renfrogné": {
    scene: "Les bras croisés, les sourcils froncés, le regard fixé sur son assiette. Il est resté renfrogné tout le repas, sans dire pourquoi.",
  },
  "Révulser": {
    scene: "L'injustice le révulse. Il ne peut pas la voir sans avoir un haut-le-cœur, comme si tout se retournait à l'intérieur.",
    aussi: "Des yeux révulsés sont tournés vers le haut, souvent avant un évanouissement.",
  },
  "Rictus": {
    scene: "Il essaie de sourire pour la photo, mais il a mal au dos. Résultat : un rictus, une grimace crispée qui ressemble vaguement à un sourire.",
  },
  "Saltimbanque": {
    scene: "Sur la place du village, ils montent leurs tréteaux, jonglent, font des acrobaties et repartent le lendemain. Les saltimbanques.",
    origine: "De l'italien « saltare in banco », sauter sur l'estrade.",
  },
  "Sciemment": {
    scene: "Ce n'était pas un oubli. Il savait très bien ce qu'il faisait : il a sciemment caché l'information.",
    piege: "On prononce « si-a-man ».",
  },
  "Sermonner": {
    scene: "Rentré à trois heures du matin, il a eu droit à une heure de sermon dans la cuisine. Sa mère l'a sermonné, comme un prêtre du haut de sa chaire.",
  },
  "Sidération": {
    scene: "La nouvelle tombe, et tu restes là. Tu ne peux plus bouger, plus penser, plus parler. Ce n'est pas de la faiblesse : c'est la sidération, une réaction du corps face au choc.",
    origine: "À l'origine : être frappé par les astres (« sidus », l'étoile).",
  },
  "Simagrées": {
    scene: "Les soupirs, les yeux au ciel, la main sur le front. « Arrête tes simagrées et dis-moi ce que tu veux. »",
    piege: "Toujours au pluriel.",
  },
  "Sommation": {
    scene: "Un courrier recommandé : « Vous êtes sommé de payer sous huit jours. » C'est une sommation, le dernier avertissement avant que les choses ne se gâtent.",
    aussi: "Avant de disperser une foule, la police fait aussi des sommations.",
  },
  "Sordide": {
    scene: "Une chambre au fond d'une impasse, le papier peint décollé, l'odeur de moisi. Et dans le journal, une histoire d'héritage entre frères qui finit au tribunal. Les deux sont sordides : sales, et moralement répugnantes.",
  },

  // Série 4
  "Sournois": {
    scene: "Il te sourit en face, et dès que tu as tourné le dos, il raconte à tout le bureau que tu es incompétent. Le sournois n'attaque jamais de front.",
    aussi: "Un mal peut être sournois aussi : une douleur sournoise s'installe sans prévenir.",
  },
  "Substantifique moelle": {
    scene: "Tu as lu trois cents pages, tu en retiens trois idées, mais ce sont les bonnes. Tu as tiré la substantifique moelle du livre : ce qu'il a de meilleur, de plus nourrissant.",
    origine: "Rabelais, dans le prologue de Gargantua : il compare le lecteur à un chien qui ronge un os pour en sucer la moelle.",
  },
  "Supputation": {
    scene: "« S'il a dit ça à Julie, c'est sûrement qu'il veut partir, donc que… » Trois heures de supputations entre amis pour une phrase de deux mots. Des calculs, des hypothèses, et aucune certitude.",
  },
  "Syllogisme": {
    scene: "Tous les hommes sont mortels. Socrate est un homme. Donc Socrate est mortel. Trois marches, et on arrive à une conclusion inévitable : c'est un syllogisme.",
    piege: "Gare au faux syllogisme : « Tous les chats sont mortels. Socrate est mortel. Donc Socrate est un chat. »",
    origine: "Aristote l'a mis au point il y a plus de deux mille ans.",
  },
  "Tournebouler": {
    scene: "Cette lettre l'a tourneboulé : il relit chaque ligne, se lève, se rassoit, ne sait plus ce qu'il ressent. Tout est sens dessus dessous dans sa tête.",
  },
  "Turlupiner": {
    scene: "Tu as fermé la porte à clé ? Sûrement. Mais tu n'en es pas certain, et ça te turlupine pendant tout le trajet. Une petite idée qui gratte, qui tracasse, sans vouloir te lâcher.",
    origine: "Turlupin était un comédien farceur du XVIIe siècle.",
  },
  "Vénéneux": {
    scene: "Un champignon magnifique au pied du chêne, rouge à pois blancs. Ne le cueille pas : il est vénéneux, il contient du poison.",
    piege: "Une plante ou un champignon est vénéneux (on s'empoisonne en le mangeant). Un serpent est venimeux (il t'injecte son venin).",
  },
  "Vipérin": {
    scene: "Elle ne dit jamais de gros mots. Mais chaque petite phrase est calculée pour piquer là où ça fait mal. Elle a une langue vipérine.",
    degainer: "Presque toujours dans l'expression « une langue de vipère », ou « vipérine ».",
  },
  "Vociférer": {
    scene: "Le client hurle dans la boutique, rouge de colère, le doigt tendu vers le vendeur. Il vocifère : il crie des injures à pleine voix.",
  },
  "Véhémence": {
    scene: "Elle a défendu son projet avec une telle véhémence que personne n'a osé la contredire. Une force passionnée, presque violente, dans chaque mot.",
  },
  "Velléité": {
    scene: "Chaque 1er janvier, il s'inscrit à la salle de sport. Il y va deux fois. Ce n'est pas une volonté, c'est une velléité : une petite intention qui ne passe jamais à l'action.",
    degainer: "L'adjectif « velléitaire » : quelqu'un qui commence tout et ne finit rien.",
  },
  "Célérité": {
    scene: "Tu commandes le soir, le colis est sur ton palier le lendemain matin. Quelle célérité !",
    degainer: "Un mot soutenu pour remercier quelqu'un de sa rapidité : « Merci pour votre célérité. »",
  },
  "Attester": {
    scene: "Le médecin signe un papier : il atteste que tu étais bien malade ce jour-là. Attester, c'est certifier, avec sa signature ou sa parole.",
    aussi: "Un mot attesté dans la langue est un mot dont on a trouvé des traces écrites.",
  },
  "Bocage": {
    scene: "En Normandie ou en Bretagne : des petits champs bordés de haies épaisses, de talus et d'arbres, des chemins creux entre les deux. C'est le bocage.",
  },
  "Idiome": {
    scene: "Entre jumeaux, entre amis d'enfance, dans un village de montagne : un parler à eux, avec des mots qu'eux seuls comprennent. C'est un idiome.",
    piege: "Rien à voir avec « idiot ». En anglais, « idiom » veut dire expression toute faite.",
  },
  "S'impatroniser": {
    scene: "Il est venu dîner un soir. Trois semaines plus tard, il a sa brosse à dents dans la salle de bains et choisit les programmes télé. Il s'est impatronisé : il s'est installé en maître.",
  },
  "Abortif": {
    scene: "Un mot qu'on croise d'abord en médecine, pour un produit qui interrompt une grossesse.",
    aussi: "Au figuré, un projet abortif est un projet mort-né, qui n'aboutit jamais.",
  },
  "Ostéologie": {
    scene: "Dans le laboratoire, un squelette entier attend sur la table. L'ostéologue examine chaque os pour savoir l'âge, le sexe, les maladies de la personne. C'est l'ostéologie, la science des os.",
    origine: "Du grec « osteon », l'os, comme dans ostéopathe.",
  },
  "Exhalation": {
    scene: "Inspire… et expire lentement. Ce long souffle qui sort de toi, c'est l'exhalation.",
    piege: "Ne pas confondre avec l'exhalaison, qui est l'odeur ou la vapeur qui se dégage.",
  },
  "Mulâtre": {
    scene: "Un mot qu'on croise dans les romans anciens, écrits à l'époque de l'esclavage et des colonies. Il désignait une personne née d'un parent blanc et d'un parent noir, et il vient de « mulet » : il porte donc en lui le mépris raciste de cette époque.",
    degainer: "À comprendre quand on le lit, jamais à employer. Aujourd'hui, on dit « métis ».",
  },
  "Prôneur": {
    scene: "Il ne parle que de son régime miracle, de sa méthode, de son coach. Le prôneur vante sa trouvaille à tout le monde, avec insistance.",
    origine: "Le prône, c'est le sermon du dimanche : le prôneur prêche.",
  },
  "Messeoir": {
    scene: "« Un peu d'audace ne vous messied pas, mademoiselle. » Dans les salons d'autrefois, messeoir voulait dire ne pas convenir, ne pas aller bien.",
    degainer: "Presque toujours à la forme négative, pour un compliment élégant : « Cela ne vous messied pas. »",
  },
  "Dénoter": {
    scene: "Il range ses chaussettes par couleur et ses livres par taille. Ça dénote un certain goût de l'ordre : ça le révèle, sans qu'il le dise.",
  },
  "Séditieux": {
    scene: "Des tracts glissés sous les portes la nuit, des appels à prendre les armes contre le roi. Ce sont des écrits séditieux : ils appellent ouvertement à la révolte.",
  },
  "Pamphlétaire": {
    scene: "Quelques pages, une plume trempée dans le vitriol, et un puissant ridiculisé dans tout Paris. Le pamphlétaire écrit court et frappe fort.",
  },
  "Arriéré": {
    scene: "Trois mois de loyer impayés : ce sont des arriérés, une dette en retard.",
    aussi: "Comme adjectif, c'est dépassé, en retard sur son époque. Pour une personne, le mot est blessant : mieux vaut l'éviter.",
  },
  "Sornettes": {
    scene: "« J'ai vu un OVNI au-dessus de la boulangerie, il m'a fait coucou. » Sornettes ! Des histoires sans queue ni tête.",
  },
  "Cahute": {
    scene: "Trois planches, une tôle, une porte qui ferme mal : la cahute du jardinier au fond du potager. Un abri de fortune.",
  },
  "Contentieux": {
    scene: "Les deux familles ne se parlent plus depuis l'histoire du mur mitoyen. Il y a un vieux contentieux entre elles : un conflit jamais réglé.",
    aussi: "Dans une entreprise, le service contentieux s'occupe des litiges qui vont devant la justice.",
  },
  "Figure de proue": {
    scene: "À l'avant des grands voiliers, une statue de sirène ou de guerrier fend les vagues la première. Dans un mouvement, la figure de proue est la personnalité qu'on voit en premier, celle qui incarne la cause.",
  },
  "Répudier": {
    scene: "Les dettes du grand-père dépassent ce qu'il possédait. Ses petits-enfants préfèrent répudier la succession : refuser l'héritage.",
    aussi: "Dans certaines sociétés anciennes, un mari pouvait répudier sa femme. Et au figuré, on répudie les idées de sa jeunesse.",
  },
  "Grimer": {
    scene: "Dans la loge, la maquilleuse creuse les rides, blanchit les cheveux, ajoute une cicatrice. En une heure, la jeune actrice a soixante-dix ans. On l'a grimée.",
  },
  "Guilleret": {
    scene: "Il siffle en marchant, salue les voisins, fait un petit saut au-dessus d'une flaque. Ce matin, il est tout guilleret.",
  },
  "Méphitique": {
    scene: "Le vieux puits, la cave jamais aérée, les égouts : un air qui empeste et qui pourrait bien te rendre malade. Un air méphitique.",
    origine: "Méphitis était la déesse romaine des vapeurs empoisonnées.",
  },
  "Mausolée": {
    scene: "Un tombeau si grand qu'on pourrait y habiter. Le Taj Mahal, en Inde, est un mausolée : un empereur l'a fait construire pour son épouse morte.",
    origine: "Mausole, roi d'Asie Mineure, s'est fait construire un tombeau si spectaculaire qu'il compte parmi les Sept Merveilles du monde.",
  },
  "Pinacle": {
    scene: "Hier encore inconnue, elle est aujourd'hui portée au pinacle : tous les journaux l'adorent, on la cite partout. Elle est au sommet.",
    piege: "Plus on monte au pinacle, plus la chute est rude : la presse adore aussi faire redescendre.",
  },
  "Rédimer": {
    scene: "Dans les vieux récits, le héros cherche à rédimer sa faute : par un sacrifice, un acte de courage, une vie entière à réparer. Se racheter.",
    degainer: "La rédemption, c'est le même mot.",
  },
  "Apoplexie": {
    scene: "Dans les romans du XIXe siècle, le vieux baron devient rouge, porte la main à son cœur et s'écroule : il est frappé d'apoplexie, une perte de connaissance brutale.",
    aussi: "Avec humour : « En voyant la facture, il a failli faire une apoplexie. »",
  },
  "Ablution": {
    scene: "Avant la prière, il se lave les mains, le visage, les pieds, toujours dans le même ordre. Ce sont ses ablutions.",
    aussi: "Avec humour, tes « ablutions matinales », c'est ta douche.",
  },
  "Timoré": {
    scene: "Il n'ose ni demander une augmentation, ni goûter un plat nouveau, ni prendre la parole en réunion. Il est timoré : la peur de mal faire le retient toujours.",
  },
  "Toiser": {
    scene: "Elle entre dans la boutique de luxe en baskets. La vendeuse la regarde des pieds à la tête, lentement, sans un sourire. Elle la toise : elle la mesure du regard, de haut.",
    origine: "La toise était une ancienne mesure de longueur. On toisait les gens pour les mesurer, puis pour les juger.",
  },
  "Véloce": {
    scene: "Le guépard bondit, et en trois secondes il est déjà loin. Véloce : rapide et agile à la fois.",
    origine: "Le vélo vient de là : le vélocipède avance avec les pieds, rapidement.",
  },
  "Hirsute": {
    scene: "Il sort de sa tente après trois jours de festival : cheveux dressés dans tous les sens, barbe en broussaille. Il est hirsute.",
  },
  "Inique": {
    scene: "Le plus pauvre paie l'amende, le plus riche s'en sort avec un sourire. Ce jugement est inique : profondément injuste.",
    degainer: "Le nom : une iniquité.",
  },
  "Sagacité": {
    scene: "Un seul coup d'œil sur la scène, et le détective a compris : la tasse encore tiède, la fenêtre entrouverte. La sagacité, c'est l'esprit qui comprend vite et juste.",
  },
  "Diligence": {
    scene: "Elle a traité ton dossier en une heure, sans une erreur. Elle a fait preuve de diligence : rapide et soigneuse.",
    aussi: "Dans les westerns, la diligence est aussi la voiture à chevaux attaquée par les bandits.",
  },
  "Cabale": {
    scene: "Des rumeurs lancées en même temps par plusieurs personnes, des sifflets organisés à la première d'une pièce. Ce n'est pas un hasard : c'est une cabale, un complot pour faire tomber quelqu'un.",
  },
  "Obvier": {
    scene: "Pour obvier aux embouteillages du vendredi, il part le jeudi soir. Obvier, c'est prendre les devants pour qu'un problème n'arrive pas.",
    piege: "On obvie « à » quelque chose.",
  },
  "Pluralisme": {
    scene: "Des journaux de gauche, de droite, du centre, des religions et des cultures différentes qui cohabitent : c'est le pluralisme, la coexistence de plusieurs voix.",
  },
  "Exergue": {
    scene: "Dans son rapport, elle a mis en exergue un seul chiffre, en gros, en haut de la page. Mettre en exergue, c'est mettre en valeur, bien en évidence.",
    aussi: "C'est aussi la citation placée en tête d'un livre, comme une épigraphe.",
  },
  "Dessein": {
    scene: "Il ne s'est pas assis à côté d'elle par hasard. C'était à dessein : il avait un projet, une intention bien précise.",
    piege: "Dessein (l'intention) ne s'écrit pas comme dessin (le crayon).",
  },
  "Feudataire": {
    scene: "Au Moyen Âge, le seigneur confiait une terre à un vassal. En échange, celui-ci lui devait fidélité et service. Le vassal était son feudataire.",
    origine: "La même famille que « féodal » et « fief ».",
  },
  "Exhorter": {
    scene: "Sur le banc de touche, l'entraîneur se lève, frappe dans ses mains : « Allez ! On y croit ! » Il exhorte ses joueurs à se battre.",
  },
  "Nébuleuse": {
    scene: "Au télescope, une tache de lumière colorée dans le noir : un nuage géant de gaz et de poussières où naissent les étoiles. C'est une nébuleuse.",
    aussi: "Au figuré : un ensemble flou, aux contours mal définis. « Une nébuleuse de petits groupes. »",
  },
  "Férir": {
    scene: "La forteresse s'est rendue avant même que les assaillants n'arrivent. Ils l'ont prise sans coup férir : sans combattre, sans aucun effort.",
    piege: "Le verbe ne survit plus que dans cette expression. Il voulait dire « frapper ».",
  },
  "Fomenter": {
    scene: "Dans l'arrière-salle d'une taverne, à voix basse, ils préparent la révolte de demain. Ils fomentent des troubles.",
  },
  "S'enticher": {
    scene: "Il y a une semaine, elle ne connaissait pas le jazz. Aujourd'hui, elle ne jure que par lui et achète des vinyles. Elle s'en est entichée, d'un coup.",
    degainer: "Souvent avec une pointe d'ironie : on se doute que ça ne durera pas.",
  },
  "Affable": {
    scene: "La concierge te salue par ton prénom, prend des nouvelles de ta mère, t'aide avec tes courses. Elle est affable : aimable et accueillante.",
  },
  "Faîte": {
    scene: "Tout en haut du toit, sur la ligne qui le couronne, un merle chante. Il est sur le faîte. Et au figuré, une carrière peut atteindre son faîte : son sommet.",
    piege: "Avec un accent circonflexe, comme sur « fête ».",
  },
  "Peccadille": {
    scene: "Un biscuit volé dans la boîte, un retard de cinq minutes. Une peccadille : une toute petite faute, pas de quoi en faire une histoire.",
  },
  "Ressentiment": {
    scene: "Il ne lui a jamais pardonné ce mot prononcé il y a dix ans. Il n'en parle pas, mais il le garde en lui, intact. C'est du ressentiment.",
  },
  "Tribulation": {
    scene: "Le train annulé, la valise perdue, l'hôtel complet : il nous raconte en riant les tribulations de son voyage.",
    degainer: "Presque toujours au pluriel.",
  },
  "Émoi": {
    scene: "Une lettre anonyme arrive à la mairie, et c'est tout le village qui est en émoi. Un trouble, une émotion vive, qui se répand.",
  },
  "Indicible": {
    scene: "Certaines douleurs, certaines joies dépassent les mots. Les survivants parlent d'une horreur indicible : impossible à raconter.",
    degainer: "Proche d'« ineffable », mais plus souvent utilisé pour la souffrance.",
  },
  "Éluder": {
    scene: "« Et ton travail, ça avance ? — Tiens, tu as vu le temps qu'il fait ? » Il élude la question : il l'esquive habilement.",
  },
  "Polype": {
    scene: "Au fond de la mer, de minuscules animaux mous construisent ensemble les récifs de corail. Ce sont des polypes.",
    aussi: "Chez le médecin, un polype est une petite excroissance bénigne.",
  },
  "Amnistie": {
    scene: "Une loi est votée, et des condamnations sont effacées comme si elles n'avaient jamais existé. C'est une amnistie.",
    origine: "La même famille qu'« amnésie » : l'oubli.",
  },
  "Diocèse": {
    scene: "Chaque évêque a son territoire, avec ses paroisses et ses églises. C'est son diocèse.",
  },
  "Diaphane": {
    scene: "Un rideau de soie si fin que la lumière du matin passe au travers. Une peau si pâle qu'on devine les veines. Diaphane.",
  },
  "Omnipotent": {
    scene: "Il décide de tout, contrôle tout, signe tout. Dans son entreprise, le patron est omnipotent : tout-puissant.",
    origine: "« Omni », tout, et « potens », qui peut.",
  },
  "Sollicitude": {
    scene: "Elle t'apporte une soupe quand tu es malade, t'envoie un message pour savoir si tu es bien rentré. Sa sollicitude te touche : une attention douce, un peu inquiète.",
  },
  "Péricliter": {
    scene: "Les clients se font rares, les étagères se vident, la vitrine se ternit. Le petit commerce périclite : il décline, il va à sa perte.",
  },
  "Postérité": {
    scene: "Il ne sera pas célèbre de son vivant, mais il est sûr d'une chose : la postérité lui rendra justice. Les générations futures, et la mémoire qu'on leur laisse.",
  },
  "Incidemment": {
    scene: "Au milieu de la conversation sur les vacances, il glisse, incidemment, qu'il a démissionné. En passant, comme un détail.",
  },
  "Fulminer": {
    scene: "Il a appris qu'on l'avait doublé pour la promotion. Il fulmine dans son bureau, il tape du poing, il menace de tout faire sauter.",
    origine: "Du latin « fulmen », la foudre.",
  },
  "Volubile": {
    scene: "Elle enchaîne les phrases sans respirer, saute d'un sujet à l'autre, et tu n'arrives pas à placer un mot. Elle est volubile.",
  },
  "Exaction": {
    scene: "Des soldats qui pillent les villages, des fonctionnaires qui rackettent les habitants. Ce sont des exactions : des violences et des abus commis par ceux qui ont le pouvoir.",
  },
  "Leitmotiv": {
    scene: "Dans le film, la même musique revient chaque fois que le méchant apparaît. Et chez ta grand-mère, le même leitmotiv : « Couvre-toi, tu vas attraper froid. »",
    origine: "Un mot allemand venu de l'opéra de Wagner : le « motif conducteur ».",
  },
  "Adultérer": {
    scene: "Du miel coupé au sirop de sucre, un vin allongé d'eau. On l'a adultéré : on l'a falsifié en le mélangeant.",
  },
  "Agoniste": {
    scene: "Quand tu plies le bras, le biceps se contracte : c'est l'agoniste. Le triceps, de l'autre côté, se relâche : c'est l'antagoniste.",
  },
  "Séculier": {
    scene: "Le prêtre de ta paroisse vit dans le monde, au milieu des gens : c'est un prêtre séculier. Le moine, lui, vit à l'écart, dans son monastère.",
    aussi: "Plus largement, séculier veut dire civil, non religieux : le « bras séculier », c'est la justice ordinaire.",
  },
  "Laïus": {
    scene: "On lui a demandé de dire deux mots pour le pot de départ. Vingt minutes plus tard, il est toujours là. Son laïus est interminable.",
  },
  "Ascèse": {
    scene: "Lever à cinq heures, pas de sucre, pas d'écran, une heure de méditation. Il s'impose une ascèse : une discipline stricte, faite de privations choisies.",
  },
  "Manichéen": {
    scene: "Dans ce film, les gentils sont tout gentils et les méchants tout méchants. Aucune nuance : c'est manichéen.",
    origine: "Mani, un prophète perse, enseignait que le monde est un combat entre le Bien et le Mal.",
  },
  "Iconoclaste": {
    scene: "Elle met de la musique électronique dans un opéra de Mozart et du ketchup sur un plat de grand chef. Elle est iconoclaste : elle bouscule les traditions.",
    origine: "À l'origine, les iconoclastes détruisaient les images religieuses : « briseurs d'icônes ».",
  },
  "Gavroche": {
    scene: "Un gamin des rues, gouailleur, débrouillard, qui n'a peur de rien et se moque des puissants. On dit encore « un gavroche » pour un enfant de Paris effronté.",
    origine: "Gavroche est un personnage des Misérables de Victor Hugo, qui chante sur les barricades.",
  },
  "Concomitant": {
    scene: "Il a commencé à boire du café le jour même où il a commencé à mal dormir. Les deux sont concomitants : ils arrivent en même temps. Reste à savoir si l'un cause l'autre.",
  },
  "Probité": {
    scene: "Il trouve un portefeuille plein de billets dans la rue et le rapporte, au centime près. Sa probité est sans faille : une honnêteté irréprochable.",
  },
  "Irrémissiblement": {
    scene: "Il a franchi la ligne, et il le sait : il est irrémissiblement perdu à ses yeux. Sans retour, sans pardon possible.",
  },
  "Récuser": {
    scene: "L'avocat se lève : ce juge connaît l'accusé, il ne peut pas être impartial. Il le récuse : il refuse qu'il juge l'affaire.",
    aussi: "On récuse aussi un argument : on conteste sa valeur.",
  },
  "Sinistrose": {
    scene: "Les informations du soir, la météo grise, la facture d'électricité. Tout le monde déprime, tout le monde dit que tout va mal. C'est la sinistrose, un pessimisme qui se propage.",
  },
  "Prélat": {
    scene: "Évêques, archevêques, cardinaux en robe pourpre : les hauts dignitaires de l'Église sont des prélats.",
  },
  "Reddition": {
    scene: "Le drapeau blanc monte au-dessus de la forteresse. Les soldats sortent, les armes baissées. C'est la reddition.",
    piege: "Ne pas confondre avec « rédaction ».",
  },
  "Impérieux": {
    scene: "Un ton qui ne laisse pas le choix : « Tu restes ici. » Ou un besoin qui ne peut pas attendre : une envie impérieuse de dormir. Impérieux, c'est ce qui commande.",
  },
  "Providence": {
    scene: "Tu n'as plus un sou, et le matin même, tu trouves un billet dans une vieille poche. C'est la providence : une chance inespérée, presque un cadeau du ciel.",
    aussi: "Pour les croyants, la Providence est la sagesse de Dieu qui gouverne le monde.",
  },
  "Nécromancien": {
    scene: "Dans la crypte, à la lueur des bougies, il trace un cercle sur le sol et appelle les morts pour qu'ils lui révèlent l'avenir. C'est le nécromancien.",
    origine: "Du grec « nekros », le mort, et « manteia », la divination.",
  },
  "Archange": {
    scene: "Au-dessus des anges, les archanges : Michel qui terrasse le dragon, Gabriel qui porte les grandes annonces.",
  },
  "Sépulcre": {
    scene: "Une pierre lourde, une crypte silencieuse, une plaque presque effacée. Le sépulcre est le tombeau, dit avec solennité.",
    degainer: "« Un silence de sépulcre » : un silence de mort.",
  },
  "Despote": {
    scene: "Il gouverne seul, ne rend de comptes à personne, fait taire ceux qui le contestent. C'est un despote.",
    aussi: "En famille aussi : « un petit despote » qui fait la loi à la maison.",
  },
  "Chimérique": {
    scene: "Un château en Espagne, une fortune faite en un an sans travailler. Ce projet est chimérique : il n'existe que dans les rêves.",
    origine: "La Chimère, monstre de la mythologie grecque à tête de lion, corps de chèvre et queue de serpent.",
  },
  "Absolution": {
    scene: "Au confessionnal, le prêtre écoute, puis prononce les mots qui lavent la faute. C'est l'absolution, le pardon.",
  },
  "Succube": {
    scene: "Dans les légendes du Moyen Âge, un démon prend l'apparence d'une femme d'une beauté irrésistible et visite les hommes dans leur sommeil. C'est la succube.",
  },
  "Fiducie": {
    scene: "Tu confies tes biens à quelqu'un de confiance, qui les gère pour toi selon des règles précises. C'est une fiducie, un contrat fondé sur la confiance.",
    origine: "Du latin « fiducia », la confiance.",
  },
  "Monolithe": {
    scene: "Un bloc de pierre immense, d'une seule pièce, dressé au milieu de la plaine depuis des milliers d'années. C'est un monolithe.",
    aussi: "Au figuré, un parti ou un groupe monolithique forme un bloc uni, sans aucune voix discordante.",
  },

  // Série 5
  "Élider": {
    scene: "Personne ne dit « le ami » ni « je aime ». La voyelle saute d'elle-même et laisse une apostrophe à sa place : l'ami, j'aime. On l'a élidée.",
    aussi: "Au figuré, élider une question, c'est la faire disparaître discrètement de la discussion.",
  },
  "Hoirie": {
    scene: "Chez le notaire, un mot qui sent la poussière des vieux actes : l'hoirie, c'est l'héritage.",
    degainer: "« Une avance d'hoirie » : de l'argent donné par un parent de son vivant, à valoir sur l'héritage.",
  },
  "Cénobite": {
    scene: "Les moines qui mangent ensemble, prient ensemble et dorment sous le même toit sont des cénobites. Celui qui part seul dans le désert, lui, est un ermite.",
    origine: "Du grec « koinos bios », la vie en commun.",
  },
  "Bigotisme": {
    scene: "Elle compte les signes de croix de ses voisins à la messe et juge ceux qui n'y vont pas. Ce n'est pas de la foi, c'est du bigotisme : une dévotion étroite qui surveille les autres.",
  },
  "Villégiature": {
    scene: "Une maison louée au bord de la mer, des journées sans horaire, une chaise longue à l'ombre. Ils sont en villégiature.",
    degainer: "Un mot délicieusement rétro pour dire « en vacances ».",
  },
  "Tacite": {
    scene: "Personne ne l'a jamais dit, mais tout le monde le sait : le premier qui se lève fait le café. C'est un accord tacite.",
    aussi: "En droit, la « tacite reconduction » renouvelle un contrat si personne ne dit non.",
  },
  "Démagogue": {
    scene: "« Moins d'impôts, plus de vacances, et tout sera gratuit ! » Il dit à la foule exactement ce qu'elle veut entendre, même ce qu'il ne pourra jamais tenir. C'est un démagogue.",
    origine: "Du grec : celui qui « mène le peuple ».",
  },
  "Alexithymie": {
    scene: "« Ça va ? — Je sais pas. » Pas par pudeur : il ne sait vraiment pas mettre de nom sur ce qu'il ressent. L'alexithymie, c'est cette difficulté à identifier et dire ses émotions.",
    origine: "Du grec : « sans mots pour les émotions ».",
  },
  "Myriade": {
    scene: "Allongé dans un champ, loin des villes, tu lèves les yeux : une myriade d'étoiles. Tellement qu'on renonce à compter.",
    origine: "En grec, « myrias » voulait dire dix mille.",
  },
  "Vitrifier": {
    scene: "Le sable chauffé à très haute température devient du verre : on le vitrifie. Et un regard glacial peut vitrifier toute une salle.",
    aussi: "Sur un parquet, on passe un vitrificateur pour le rendre brillant et dur.",
  },
  "Malingre": {
    scene: "Un enfant maigre, pâle, toujours enrhumé, qui flotte dans ses vêtements. On le dit malingre.",
  },
  "Dépréciation": {
    scene: "La voiture neuve perd un quart de sa valeur dès la première année. C'est la dépréciation.",
    aussi: "On parle aussi de la dépréciation d'une monnaie, ou d'une personne qu'on rabaisse.",
  },
  "Éructer": {
    scene: "Après trois bières, il éructe bruyamment. Et quand il est en colère, il éructe des insultes, comme on rote : sans retenue.",
  },
  "Colloque": {
    scene: "Trois jours dans un amphithéâtre, des spécialistes venus du monde entier qui présentent leurs recherches sur un même sujet. C'est un colloque.",
  },
  "Obturation": {
    scene: "Le dentiste nettoie la carie et la bouche avec une pâte blanche. C'est une obturation.",
    aussi: "En photo, l'obturateur s'ouvre et se ferme pour laisser entrer la lumière.",
  },
  "Élucider": {
    scene: "Personne ne comprenait comment le voleur était entré. Puis l'enquêtrice remarque la trappe sous le tapis. Le mystère est élucidé.",
    origine: "Du latin « lucidus », clair, comme « lucide ».",
  },
  "Furibond": {
    scene: "Il sort du garage, la facture à la main, rouge, les yeux exorbités. Il est furibond.",
  },
  "Belligérant": {
    scene: "Deux pays en guerre s'assoient enfin à la même table. Les belligérants négocient une trêve.",
    degainer: "Pour un enfant qui se dispute avec son frère, avec humour : « Les belligérants sont priés de passer à table. »",
  },
  "Soliloque": {
    scene: "Seule dans sa cuisine, elle parle à voix haute : « Bon, où j'ai mis mes clés… et pourquoi je suis venue ici ? » C'est un soliloque.",
    aussi: "Au théâtre, c'est un monologue où le personnage pense tout haut.",
  },
  "Loisible": {
    scene: "« Il vous est loisible de partir avant la fin. » Traduction : vous avez le droit, personne ne vous retient.",
  },
  "Cariatide": {
    scene: "Sur l'Acropole d'Athènes, six statues de femmes portent le toit d'un temple sur leur tête, depuis plus de deux mille ans. Ce sont les cariatides.",
  },
  "Polypier": {
    scene: "Un récif de corail, c'est une immense cité : des millions de petits polypes qui ont bâti ensemble un squelette commun. Ce squelette s'appelle le polypier.",
  },
  "Métonymie": {
    scene: "« On boit un verre ? » Tu ne vas pas boire le verre, mais ce qu'il contient. « Lire un Zola », c'est lire un livre de Zola. La métonymie désigne une chose par une autre qui lui est liée.",
  },
  "Gloser": {
    scene: "Elle a mis une robe rouge au mariage, et toute la soirée, les tantes ont glosé sur ce choix. Commenter longuement, souvent pour critiquer.",
  },
  "Archaïsme": {
    scene: "« Icelle », « jadis », « occire » : des mots d'un autre temps, qu'on n'emploie plus. Ce sont des archaïsmes.",
    degainer: "Pour faire sourire, glisse un archaïsme bien choisi : « Je vais de ce pas occire ce moustique. »",
  },
  "Quidam": {
    scene: "« Un quidam s'est garé devant mon portail. » Quelqu'un, n'importe qui, dont on ne connaît pas le nom.",
    piege: "On prononce « ki-dam ».",
  },
  "Vivisection": {
    scene: "Un mot dur, de laboratoire : opérer un animal vivant pour la recherche. Il a provoqué de grands débats sur la souffrance animale.",
  },
  "Tératologique": {
    scene: "Dans les cabinets de curiosités d'autrefois, des bocaux de formol conservaient des veaux à deux têtes. La tératologie, c'est l'étude des malformations.",
    aussi: "Au figuré, tératologique veut dire monstrueux : « un projet tératologique ».",
    origine: "Du grec « teras », le monstre.",
  },
  "Camaïeu": {
    scene: "Un salon tout en bleus : bleu ciel, bleu canard, bleu nuit. Une seule couleur, toutes ses nuances. C'est un camaïeu.",
  },
  "Déclivité": {
    scene: "La rue descend si fort vers le port que les vélos dévalent sans pédaler. La déclivité est impressionnante : la pente.",
  },
  "Désagrégation": {
    scene: "La vieille statue de grès s'effrite, grain par grain, sous la pluie. Et le groupe d'amis, lui, se défait petit à petit. C'est la désagrégation.",
  },
  "Vicissitude": {
    scene: "La faillite, puis la fortune, puis la maladie, puis la guérison. Il a connu toutes les vicissitudes de la vie : ses hauts, et surtout ses bas.",
    piege: "Presque toujours au pluriel.",
  },
  "Noroît": {
    scene: "Sur le port breton, le vieux marin lève le nez : « Le noroît se lève, on rentre. » Le vent du nord-ouest, qui annonce le gros temps.",
  },
  "Isthme": {
    scene: "Une bande de terre étroite entre deux mers, comme un pont naturel. Le canal de Panama a été creusé à travers un isthme.",
    piege: "On ne prononce ni le h ni le t : « isme ».",
  },
  "Fondrière": {
    scene: "Le chemin de campagne après l'orage : des trous remplis de boue où la voiture s'enfonce jusqu'aux essieux. Des fondrières.",
  },
  "Misanthrope": {
    scene: "Il vit seul au bout du chemin, ne répond pas au bonjour, trouve les gens hypocrites et bruyants. Il fuit le genre humain : c'est un misanthrope.",
    origine: "Molière en a fait une comédie : « Le Misanthrope », avec Alceste qui ne supporte pas les mensonges des salons.",
  },
  "Fongible": {
    scene: "Tu prêtes un billet de dix euros à un ami. Il ne te rendra pas ce billet-là, mais un autre, et ça revient au même. L'argent est fongible : remplaçable par l'identique.",
    aussi: "Les NFT ont fait connaître le contraire : « non fongible », un objet numérique unique.",
  },
  "Syzygie": {
    scene: "La Terre, la Lune et le Soleil parfaitement alignés, comme trois perles sur un fil. C'est la syzygie, le moment des éclipses et des grandes marées.",
    degainer: "Un des mots les plus étranges de la langue française : de quoi briller au Scrabble.",
  },
  "Maraude": {
    scene: "Des enfants qui se glissent dans le verger du voisin pour chaparder des pommes : c'est la maraude.",
    aussi: "Un taxi en maraude roule à la recherche de clients. Et les « maraudes » sont aussi les tournées des bénévoles auprès des sans-abri.",
  },
  "Innervé": {
    scene: "Le bout des doigts est l'une des parties les plus innervées du corps : des milliers de terminaisons nerveuses, c'est pour ça qu'une coupure au doigt fait si mal.",
  },
  "Épiphénomène": {
    scene: "Les journaux en parlent comme d'une révolution, mais dans trois mois plus personne n'y pensera. C'est un épiphénomène : un fait secondaire, de surface.",
  },
  "Amphigouri": {
    scene: "« Dans une perspective de transversalité systémique, l'enjeu est de recontextualiser le paradigme… » Personne n'a rien compris, et peut-être même pas lui. C'est de l'amphigouri.",
  },
  "Vindicatif": {
    scene: "Tu lui as pris sa place de parking il y a trois ans. Il s'en souvient, et il attend son heure. Il est vindicatif : il aime se venger.",
  },
  "Parachever": {
    scene: "Le tableau est fini. Ou presque : un dernier reflet dans l'œil, une ombre à adoucir. Le peintre parachève son œuvre.",
  },
  "Épiphonème": {
    scene: "Après avoir raconté toute l'histoire, le conteur conclut d'une phrase qui claque, comme une morale : c'est l'épiphonème.",
    degainer: "« Tant de fiel entre-t-il dans l'âme des dévots ? » : Boileau termine ainsi un récit, par une exclamation qui résume tout.",
  },
  "Avilir": {
    scene: "Mentir pour une promotion, écraser les autres pour un peu de pouvoir. Il s'avilit : il se rend méprisable, il se rabaisse.",
  },
  "Flegme": {
    scene: "La maison brûle, tout le monde court. Lui prend son manteau, son chapeau, et sort tranquillement en disant : « Il fait un peu chaud, non ? » Quel flegme !",
    degainer: "« Le flegme britannique » : le calme légendaire des Anglais.",
  },
  "Assonance": {
    scene: "« Tout s'en va, tout s'efface » : le même son de voyelle revient et donne une musique à la phrase. C'est une assonance.",
    piege: "L'assonance répète des voyelles ; l'allitération répète des consonnes.",
  },
  "Abhorrer": {
    scene: "Les endives, le bruit des couverts sur l'assiette, les gens qui arrivent en retard. Il abhorre tout ça : il le déteste profondément.",
  },
  "Menuiser": {
    scene: "Dans l'atelier, l'odeur de la sciure, le rabot qui glisse, une table qui prend forme. Menuiser, c'est travailler le bois.",
    aussi: "Au figuré, un écrivain menuise ses phrases : il les façonne avec patience.",
  },
  "Jurisprudence": {
    scene: "Le juge hésite. Mais un autre tribunal a déjà tranché un cas presque identique il y a dix ans. Cette décision fait jurisprudence : elle sert de référence.",
  },
  "Quorum": {
    scene: "Assemblée générale de l'association : il faut au moins la moitié des membres pour voter. Il en manque deux. Le quorum n'est pas atteint, on reporte.",
  },
  "S'enquérir": {
    scene: "Elle passe chez la voisine pour s'enquérir de sa santé : demander de ses nouvelles.",
    piege: "Ça se conjugue comme « acquérir » : je m'enquiers, il s'est enquis.",
  },
  "Asynchrone": {
    scene: "Tu laisses un message vocal, il répond trois heures plus tard. Vous ne parlez pas en même temps : la conversation est asynchrone.",
  },
  "Agraire": {
    scene: "Les champs, les fermes, la terre qu'on cultive, et qui la possède. Une réforme agraire redistribue les terres agricoles.",
  },
  "Rétrocession": {
    scene: "La commune avait acheté le terrain pour y faire un parc. Le projet est abandonné, et le terrain est rendu à son ancien propriétaire. C'est une rétrocession.",
  },
  "Ambages": {
    scene: "« Je vais te le dire sans ambages : ton gâteau est raté. » Sans détour, franchement, sans tourner autour du pot.",
    piege: "Le mot ne s'emploie plus que dans « sans ambages ».",
  },
  "Paganisme": {
    scene: "Zeus, Odin, Isis : avant l'arrivée des grandes religions monothéistes, les peuples honoraient de nombreux dieux. Les chrétiens ont appelé ça le paganisme.",
    origine: "Du latin « paganus », le paysan : c'est dans les campagnes que les anciens cultes ont résisté le plus longtemps.",
  },
  "Véniel": {
    scene: "Un mensonge pour ne pas vexer quelqu'un, un dernier carré de chocolat volé. Des péchés véniels : légers, faciles à pardonner.",
  },
  "Consubstantialité": {
    scene: "Un mot de théologien : être d'une seule et même substance. Il a été au cœur des grands débats de l'Église sur le Père et le Fils.",
    degainer: "Au figuré, pour deux choses inséparables : « la consubstantialité de l'auteur et de son œuvre ».",
  },
  "Métempsycose": {
    scene: "Et si, après la mort, ton âme passait dans le corps d'un chat, d'un aigle, d'un autre humain ? C'est la métempsycose : la réincarnation d'un corps à l'autre.",
    origine: "Pythagore y croyait, dit-on : il aurait reconnu la voix d'un ami dans les cris d'un chien battu.",
  },
  "Antonomase": {
    scene: "« C'est un vrai Harpagon » pour un avare, « un Apollon » pour un bel homme, « un don Juan » pour un séducteur. L'antonomase, c'est un nom propre devenu nom commun.",
  },
  "Misopédie": {
    scene: "Le restaurant interdit aux enfants, le voisin qui soupire à chaque cri du parc. La misopédie, c'est l'aversion pour les enfants.",
  },
  "Impermanence": {
    scene: "Les fleurs de cerisier tombent après une semaine, la vague efface le château de sable. Rien ne dure : c'est l'impermanence.",
    origine: "Une idée au cœur du bouddhisme : accepter que tout change apaise la souffrance.",
  },
  "Affliction": {
    scene: "Le jour de l'enterrement, la famille est accablée, silencieuse. Une affliction profonde : un chagrin qui écrase.",
  },
  "Lithophanie": {
    scene: "Une plaque de porcelaine blanche, sans rien de particulier. Puis tu la places devant une bougie, et un paysage apparaît, tout en nuances de lumière. C'est une lithophanie.",
  },
  "Moribond": {
    scene: "Le vieux café du coin, plus de clients, plus de lumière, plus de musique. Il est moribond : sur le point de mourir.",
    aussi: "Au sens propre, un malade moribond vit ses dernières heures.",
  },
  "Moult": {
    scene: "« Après moult hésitations, il a enfin commandé. » Un mot de chevalier pour dire « beaucoup », qu'on emploie aujourd'hui pour sourire.",
    piege: "On prononce le t : « moulte ».",
  },
  "Cosmogonique": {
    scene: "Au commencement, un œuf cosmique, un géant découpé, un dieu qui sépare la lumière des ténèbres. Chaque peuple a son récit cosmogonique : son histoire de la naissance du monde.",
  },
  "Indolence": {
    scene: "Allongé dans un hamac, un bras qui pend, il regarde passer les nuages sans la moindre intention de bouger. Quelle douce indolence.",
  },
  "Guigne": {
    scene: "Pneu crevé, parapluie oublié, train annulé, le tout le même jour. Il a la guigne : la malchance lui colle aux baskets.",
    aussi: "Une guigne, c'est aussi une petite cerise sucrée. Et « je m'en soucie comme d'une guigne » : je m'en fiche complètement.",
  },
  "Agrégateur": {
    scene: "Une seule appli, et tous tes journaux, blogs et podcasts au même endroit. C'est un agrégateur : il rassemble des contenus venus de partout.",
  },
  "Pérorer": {
    scene: "Au dîner, il pérore depuis une heure sur l'économie mondiale, en citant des chiffres approximatifs et sans laisser personne en placer une.",
  },
  "Anamorphose": {
    scene: "Dans un tableau de Holbein, une forme étrange flotte aux pieds de deux ambassadeurs. Place-toi sur le côté, et la forme devient un crâne. C'est une anamorphose.",
  },
  "Contumace": {
    scene: "L'accusé a fui à l'étranger. Le procès a lieu quand même, sans lui : il est jugé par contumace.",
  },
  "Colliger": {
    scene: "Pendant des années, il a recopié chaque proverbe entendu dans son village, dans un grand cahier. Il a colligé tout un trésor de sagesse populaire.",
  },
  "Élégie": {
    scene: "Un poème qui pleure : un amour perdu, un ami mort, une jeunesse envolée. C'est une élégie.",
  },
  "Tripot": {
    scene: "Une arrière-salle enfumée, des cartes poisseuses, des types louches qui misent leur paie. Un tripot : une maison de jeu mal famée.",
  },
  "Corporation": {
    scene: "Les boulangers, les menuisiers, les tailleurs de pierre : au Moyen Âge, chaque métier avait sa corporation, avec ses règles, ses fêtes et ses secrets.",
  },
  "Rupestre": {
    scene: "Dans la grotte de Lascaux, des chevaux, des taureaux et des cerfs dessinés sur la paroi il y a dix-sept mille ans. C'est l'art rupestre.",
  },
  "S'enorgueillir": {
    scene: "Le petit village s'enorgueillit d'avoir vu naître un champion du monde : il en tire une immense fierté, et l'a écrit en grand sur un panneau à l'entrée.",
  },
  "Agréer": {
    scene: "« Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées. » Agréer, c'est accepter, bien recevoir.",
    aussi: "Un artisan « agréé » a reçu l'approbation officielle.",
  },
  "Nachave": {
    scene: "« Allez, on nachave ! » Un mot d'argot venu des Manouches : partir, s'en aller, filer.",
  },
  "Frise chronologique": {
    scene: "Sur le mur de la classe, une longue bande de papier : la préhistoire, l'Antiquité, le Moyen Âge… Chaque événement à sa place. C'est la frise chronologique.",
  },
  "Bon an mal an": {
    scene: "Certaines années sont bonnes, d'autres mauvaises, mais en moyenne la vigne donne deux mille bouteilles, bon an mal an.",
  },
  "Servile": {
    scene: "Il rit à toutes les blagues du patron, même les mauvaises, et lui porte son café sans qu'on le demande. Il est servile : soumis, sans dignité.",
    aussi: "Une « imitation servile » copie sans aucune originalité.",
  },
  "Obséquieux": {
    scene: "« Mais bien sûr, Monsieur ! Tout de suite, Monsieur ! Quel honneur, Monsieur ! » Le serveur est obséquieux : poli à l'excès, surtout pour son pourboire.",
  },
  "Promptement": {
    scene: "À peine la sonnette a-t-elle retenti que le majordome est déjà à la porte. Il a répondu promptement : sans perdre une seconde.",
  },
  "Se départir de": {
    scene: "Même au milieu de la tempête, le capitaine ne se départait jamais de son calme. Il ne l'abandonnait pas.",
    piege: "Se conjugue comme « partir » : il ne se départ pas (et non « départit »).",
  },
  "Autocratique": {
    scene: "Une seule personne décide de tout, pas de parlement, pas de justice indépendante, pas de presse libre. Le régime est autocratique.",
  },
  "Fiacre": {
    scene: "Paris, 1880 : un cheval, un cocher en chapeau haut-de-forme, une voiture qu'on hèle dans la rue. Le fiacre, l'ancêtre du taxi.",
    origine: "Les premières voitures de louage stationnaient devant une auberge à l'enseigne de saint Fiacre.",
  },
  "Acéré": {
    scene: "La lame du couteau, la griffe du chat, la plume d'un critique : tout ce qui est acéré coupe, pointe et blesse.",
  },
  "Léonin": {
    scene: "Une crinière léonine, une démarche léonine : ce qui rappelle le lion.",
    aussi: "Une « clause léonine », dans un contrat, donne tout à un seul : la part du lion.",
  },
  "Hémistiche": {
    scene: "« Rodrigue, as-tu du cœur ? » : six syllabes, un souffle, puis la seconde moitié du vers. Chacune de ces moitiés est un hémistiche.",
  },
  "Corinthien": {
    scene: "Lève les yeux vers le haut d'une colonne grecque : si son chapiteau est couvert de feuilles d'acanthe sculptées, comme un bouquet de pierre, il est corinthien.",
  },
  "Dussé-je": {
    scene: "« Je finirai ce roman, dussé-je y passer mes nuits ! » Une tournure d'un autre siècle qui veut dire « même si je devais ».",
    degainer: "Pour donner un ton de serment à une promesse, avec un peu d'humour.",
  },
  "Pertinacité": {
    scene: "Vingt refus d'éditeurs, et elle envoie son manuscrit une vingt et unième fois. Sa pertinacité force le respect : une obstination qui ne lâche rien.",
  },
  "Opiniâtreté": {
    scene: "Chaque matin, la même vague revient contre le même rocher. Et des siècles plus tard, elle l'a creusé. C'est l'opiniâtreté : une persévérance acharnée.",
    aussi: "Parfois, c'est aussi de l'entêtement.",
  },
  "Rembruni": {
    scene: "Il souriait encore. Puis il a lu le message, et son visage s'est rembruni : l'ombre est passée dessus.",
  },
  "Houri": {
    scene: "Dans la tradition islamique, les houris sont des compagnes célestes promises au paradis. Les poètes d'Orient en ont fait une image de la beauté.",
    aussi: "Dans la littérature française, « une houri » désigne parfois, au figuré, une femme d'une grande beauté.",
  },
  "Axiome": {
    scene: "« Par deux points passe une seule droite. » On ne le démontre pas : on part de là. C'est un axiome, le premier pas d'un raisonnement.",
    degainer: "Pour une règle de vie qu'on pose sans discuter : « Mon axiome : jamais de réunion avant dix heures. »",
  },
  "Détirer": {
    scene: "À la sortie du lavoir, deux femmes tiennent chacune un bout du drap et tirent dessus pour le défroisser. Elles le détirent.",
  },
  "Moucheture": {
    scene: "Le pelage du léopard, les ailes d'un papillon, une robe à petits points : toutes ces petites taches sont des mouchetures.",
  },
  "Métaphysiquement": {
    scene: "Physiquement, tu es dans ton lit. Métaphysiquement, tu te demandes pourquoi il y a quelque chose plutôt que rien. Au-delà de la matière, du côté des grandes questions.",
  },

  // Série 6
  "Frac": {
    scene: "Le chef d'orchestre monte sur l'estrade, se retourne, et deux longues basques noires dansent derrière lui. Il porte le frac, l'habit de cérémonie à queue-de-pie.",
  },
  "Probe": {
    scene: "Le caissier aurait pu garder la différence, personne ne l'aurait su. Il a couru dans la rue pour rendre la monnaie. Un homme probe : honnête jusqu'au scrupule.",
    degainer: "Le nom, c'est la probité.",
  },
  "Expédient": {
    scene: "Plus d'argent pour le loyer ? Il vend sa guitare, emprunte à un cousin, fait des petits boulots au noir. Il vit d'expédients : des solutions de fortune pour s'en sortir au jour le jour.",
  },
  "Entériner": {
    scene: "Tout le monde s'était déjà organisé comme ça depuis des mois. La réunion n'a fait qu'entériner la décision : la rendre officielle.",
  },
  "Mansarde": {
    scene: "Sous les toits de Paris, une chambre aux murs penchés, une lucarne sur les cheminées. C'est la mansarde de l'étudiant, du poète pauvre, du peintre qui commence.",
    origine: "D'après l'architecte François Mansart, qui a rendu ces toits à pans brisés célèbres.",
  },
  "Fallacieux": {
    scene: "« Tu ne peux pas critiquer le chef, tu n'as jamais été chef. » L'argument sonne bien, mais il est fallacieux : il cherche à te tromper.",
  },
  "Dogmatique": {
    scene: "Il ne discute pas : il annonce. « C'est comme ça, point. » Toute objection est une hérésie. Il est dogmatique.",
  },
  "Bocager": {
    scene: "Des haies bocagères bordent les prés normands, pleines de mûres en septembre et d'oiseaux toute l'année. Bocager : qui appartient au bocage.",
  },
  "Patelin": {
    scene: "« Mais oui, mon petit, faites-moi confiance… » Une voix pateline : douce, mielleuse, et pas du tout sincère.",
    aussi: "En familier, un patelin, c'est aussi un petit village : rien à voir.",
    origine: "Maître Pathelin, avocat rusé d'une farce du Moyen Âge, qui embobinait ses clients.",
  },
  "Inflexion": {
    scene: "Au milieu de la phrase, sa voix change légèrement, plus douce. Cette inflexion en dit plus que les mots.",
    aussi: "En politique, une inflexion, c'est un léger changement de direction.",
  },
  "Se sustenter": {
    scene: "Après six heures de randonnée, on s'arrête au refuge pour se sustenter : un bout de pain, du fromage, et les forces reviennent.",
    degainer: "Pour dire « manger » avec un sourire : « Il est temps de se sustenter. »",
  },
  "Substanter": {
    scene: "Un vieux mot pour nourrir quelqu'un, lui donner de quoi subsister. On le croise surtout dans les vieux livres.",
    piege: "Aujourd'hui, on dit plutôt « sustenter ».",
  },
  "Entrave": {
    scene: "Au pré, on attache une corde aux pattes du cheval pour qu'il ne s'enfuie pas : c'est une entrave. Au bureau, une procédure de quinze pages peut devenir une entrave tout aussi efficace.",
  },
  "Thaumaturge": {
    scene: "Au Moyen Âge, on disait que les rois de France guérissaient les malades en les touchant. On les croyait thaumaturges : faiseurs de miracles.",
    aussi: "Au figuré, un thaumaturge est un magicien qui accomplit l'impossible.",
  },
  "Paladin": {
    scene: "Roland et ses compagnons, chevaliers de Charlemagne, sans peur et sans reproche, qui combattent pour une noble cause. Ce sont les paladins.",
    aussi: "Au figuré, un paladin est un défenseur ardent : « le paladin des causes perdues ».",
  },
  "Basilic": {
    scene: "Dans les bestiaires du Moyen Âge, un serpent couronné dont un seul regard suffit à tuer. On combattait le basilic avec un miroir, pour qu'il se foudroie lui-même.",
    aussi: "Et dans ta cuisine, le basilic, c'est l'herbe du pesto. Même nom, autre destin.",
  },
  "Mandragore": {
    scene: "Sa racine ressemble à un petit corps humain. Selon la légende, elle hurle quand on l'arrache, et son cri rend fou. Les sorciers la recherchaient pour leurs philtres.",
    origine: "La plante existe vraiment : elle est toxique, ce qui a nourri toutes ces légendes.",
  },
  "Hippogriffe": {
    scene: "La tête et les ailes d'un aigle, le corps d'un cheval. Dans les romans de chevalerie de la Renaissance, des héros chevauchaient l'hippogriffe jusqu'à la Lune.",
    origine: "Inventé par le poète italien l'Arioste, dans le Roland furieux.",
  },
  "Phénix": {
    scene: "Quand il sent la mort venir, l'oiseau de feu s'embrase dans son nid. Et de ses cendres renaît un nouveau phénix, plus beau que le premier.",
    aussi: "Au figuré, un phénix est une personne exceptionnelle, unique. Et « renaître de ses cendres », c'est se relever après une catastrophe.",
  },
  "Cerbère": {
    scene: "Aux portes des Enfers grecs, un chien à trois têtes veille : personne n'entre vivant, personne ne sort mort.",
    degainer: "La secrétaire qui filtre tous les appels du directeur ? Un vrai cerbère.",
  },
  "Némésis": {
    scene: "Dans chaque histoire de super-héros, il y a l'ennemi juré, celui qui revient toujours, qui le connaît par cœur. C'est sa némésis.",
    origine: "Némésis était la déesse grecque de la vengeance, qui punissait l'orgueil démesuré.",
  },
  "Léviathan": {
    scene: "Dans la Bible, un monstre marin colossal, qu'aucun homme ne peut vaincre.",
    aussi: "Le philosophe Hobbes a donné ce nom à l'État tout-puissant, qui protège les gens en échange de leur obéissance.",
  },
  "Arcanes": {
    scene: "Les couloirs du ministère, les dîners discrets, les décisions prises avant les réunions. Les arcanes du pouvoir : des secrets réservés à quelques initiés.",
    aussi: "Dans le tarot, les cartes sont aussi des arcanes : majeurs et mineurs.",
  },
  "Titan": {
    scene: "Avant les dieux de l'Olympe, il y avait les Titans, des géants qui régnaient sur le monde. Zeus les a vaincus et enfermés sous la terre.",
    aussi: "Au figuré, un titan est quelqu'un d'une puissance hors norme : « un titan de l'industrie ».",
  },
  "Régicide": {
    scene: "21 janvier 1793 : Louis XVI monte sur l'échafaud. Tuer un roi, c'est un régicide, et ceux qui ont voté sa mort ont été appelés les régicides.",
  },
  "Usurpateur": {
    scene: "Le roi légitime est en exil. Sur le trône siège un autre, qui a pris la couronne par la ruse ou la force. C'est l'usurpateur.",
  },
  "Graal": {
    scene: "Les chevaliers de la Table ronde ont passé leur vie à chercher le Graal, la coupe sacrée. Seuls les plus purs pouvaient l'approcher.",
    degainer: "Au figuré, le Graal, c'est le but ultime d'une longue quête : « Ce contrat, c'est le Graal. »",
  },
  "Oracle": {
    scene: "À Delphes, une prêtresse assise sur un trépied rendait les réponses du dieu Apollon, toujours énigmatiques. On venait de toute la Grèce consulter l'oracle.",
    aussi: "Aujourd'hui, on appelle « oracle » quelqu'un dont l'avis fait autorité.",
  },
  "Pandémonium": {
    scene: "Dans « Le Paradis perdu » de Milton, les anges déchus bâtissent leur capitale au fond de l'Enfer : Pandémonium, le palais de tous les démons. Depuis, le mot désigne un lieu de chaos bruyant, une cohue infernale.",
    degainer: "C'est le nom de cette appli : un joyeux chaos de mots, où chacun peut trouver le sien.",
    origine: "Inventé par Milton en 1667, à partir du grec : « pan », tout, et « daimon », démon.",
  },
  "Alchimiste": {
    scene: "Dans une cave enfumée, entre les alambics et les vieux grimoires, il cherche à changer le plomb en or et à distiller l'élixir de longue vie.",
    origine: "Newton lui-même a écrit plus de pages sur l'alchimie que sur la physique.",
  },
  "Chimère": {
    scene: "Une tête de lion, un corps de chèvre, une queue de serpent, et du feu qui sort de sa gueule. La Chimère des Grecs.",
    aussi: "Au figuré, une chimère est un rêve impossible : « courir après des chimères ».",
  },
  "Hydre": {
    scene: "Hercule tranche une tête du serpent de Lerne. Deux repoussent à la place. C'est l'hydre : plus on la combat, plus elle grandit.",
    degainer: "Pour un problème qui renaît sans cesse : « l'hydre de la corruption ».",
  },
  "Avatar": {
    scene: "Dans l'hindouisme, le dieu Vishnou descend sur Terre sous différentes formes : un poisson, une tortue, un prince. Chacune est un avatar.",
    aussi: "Aujourd'hui, ton avatar, c'est ton personnage dans un jeu vidéo ou ta photo de profil.",
  },
  "Sosie": {
    scene: "Dans le métro, tu croises quelqu'un qui ressemble trait pour trait à ton prof de maths. Même nez, même moustache. C'est son sosie.",
    origine: "Sosie est le serviteur d'Amphitryon : le dieu Mercure prend son apparence pour le tromper.",
  },
  "Tartuffe": {
    scene: "Il prie à voix haute, parle de vertu, condamne les autres, et pendant ce temps, il essaie de prendre la maison et la femme de son hôte. C'est un tartuffe : un hypocrite qui joue la piété.",
    origine: "Le personnage de Molière, dont la pièce a été interdite pendant cinq ans.",
  },
  "Harpagon": {
    scene: "Il compte les morceaux de sucre, éteint la lumière dès que tu sors d'une pièce, et cache son argent dans le jardin. Un vrai Harpagon.",
    origine: "Le héros de « L'Avare » de Molière, qui crie « Au voleur ! » quand on lui prend sa cassette.",
  },
  "Rodomontade": {
    scene: "« Moi, je l'aurais mis au tapis en dix secondes ! » Il n'a jamais mis les pieds dans une salle de boxe. Ce sont des rodomontades : de la vantardise.",
    origine: "Rodomont, un guerrier fanfaron du Roland furieux de l'Arioste.",
  },
  "Gargantuesque": {
    scene: "Un sandwich de cinquante centimètres, un plateau de fruits de mer pour deux qui nourrirait dix personnes. Une portion gargantuesque.",
    origine: "Gargantua, le géant de Rabelais, qui buvait le lait de dix-sept mille vaches.",
  },
  "Ubuesque": {
    scene: "Pour obtenir le formulaire A, il faut le formulaire B, qui exige le formulaire A. C'est ubuesque : absurde, grotesque et un peu cruel.",
    origine: "Ubu roi, la pièce d'Alfred Jarry, qui fit scandale en 1896 dès le premier mot.",
  },
  "Lilliputien": {
    scene: "Une maison de poupée avec des tasses grandes comme un ongle. Tout y est lilliputien.",
    origine: "Lilliput, le pays des tout petits hommes dans « Les Voyages de Gulliver », de Swift.",
  },
  "Cassandre": {
    scene: "Elle avait prévenu que l'entreprise allait couler. Personne ne l'a écoutée. Elle a joué les Cassandre.",
    origine: "Apollon avait donné à Cassandre le don de prédire l'avenir, puis l'a maudite : personne ne la croirait jamais. Elle avait annoncé la chute de Troie.",
  },
  "Pygmalion": {
    scene: "Il l'a découverte dans un petit bar, lui a appris à chanter, à tenir la scène, et en a fait une star. C'était son Pygmalion.",
    origine: "Dans la mythologie, Pygmalion sculpte une statue si belle qu'il en tombe amoureux, et la déesse Aphrodite lui donne vie.",
  },
  "Mécène": {
    scene: "Sans lui, le jeune peintre serait mort de faim. Il lui paie un atelier, achète ses toiles, le présente aux galeries. C'est son mécène.",
    origine: "Mécène était un riche ami de l'empereur Auguste, qui protégeait les poètes Virgile et Horace.",
  },
  "Faustien": {
    scene: "Le savoir absolu, la jeunesse éternelle, le pouvoir sans limite, et en échange, ton âme. Un pacte faustien.",
    origine: "Faust, le savant de la légende allemande, qui vend son âme au diable Méphistophélès.",
  },
  "Prométhéen": {
    scene: "Voler le feu aux dieux pour le donner aux hommes, quitte à être enchaîné à un rocher pour l'éternité. Une ambition prométhéenne défie les limites humaines.",
  },
  "Bovarysme": {
    scene: "Elle s'imagine une vie de roman, des bals, des amants, des voyages, et trouve son quotidien d'une platitude insupportable. C'est le bovarysme.",
    origine: "Emma Bovary, l'héroïne de Flaubert, nourrie de romans sentimentaux, qui ne supporte pas sa vie de province.",
  },
  "Donquichottesque": {
    scene: "Il se bat seul contre une multinationale, avec une pétition et beaucoup de courage. Généreux, naïf, un peu fou : c'est donquichottesque.",
    origine: "Don Quichotte, le chevalier de Cervantès, qui charge des moulins à vent en les prenant pour des géants.",
  },
  "Byzantin": {
    scene: "Trois heures à débattre pour savoir si la virgule va avant ou après les guillemets. Une discussion byzantine : subtile à l'excès, et parfaitement inutile.",
    origine: "On raconte que pendant le siège de Constantinople, en 1453, les théologiens débattaient du sexe des anges.",
  },
  "Immanentisme": {
    scene: "Dieu n'est pas un vieux barbu au-dessus des nuages : il est dans les arbres, les étoiles, en toi. Tout ce qui est divin est dans le monde lui-même. C'est l'immanentisme.",
    origine: "Spinoza le résumait en trois mots : « Dieu, c'est-à-dire la Nature. »",
  },
  "Dépraver": {
    scene: "Les mauvaises fréquentations, l'argent facile, et peu à peu, le jeune homme honnête se perd. On l'a dépravé : corrompu.",
    aussi: "On peut aussi dépraver le goût : « Trop de sucre a dépravé son palais. »",
  },
  "Subdivision": {
    scene: "Le livre est divisé en parties, les parties en chapitres, les chapitres en sections. Chaque section est une subdivision.",
  },
  "Fantasmatique": {
    scene: "Le voisin qu'il imagine espion, la fortune qui l'attend à Las Vegas : tout ça est fantasmatique, ça n'existe que dans sa tête.",
  },
  "Gnostique": {
    scene: "Aux premiers siècles de notre ère, des groupes croyaient détenir un savoir secret, capable de libérer l'esprit prisonnier de la matière. Les gnostiques.",
  },
  "Ancillaire": {
    scene: "Dans les romans du XIXe siècle, les « amours ancillaires », ce sont les liaisons des maîtres avec leurs servantes.",
    aussi: "Aujourd'hui, ancillaire veut dire secondaire : « une tâche ancillaire ».",
  },
  "Enjôleur": {
    scene: "Un sourire en coin, un compliment bien placé, une voix qui caresse. Il est enjôleur : il te séduit avec des mots doux… et tu te méfies un peu.",
  },
  "Laconique": {
    scene: "Tu lui envoies un long message plein d'émotion. Il répond : « Ok. » Une réponse laconique.",
    origine: "Les Spartiates venaient de Laconie. Philippe de Macédoine leur écrivit : « Si j'entre en Laconie, je raserai Sparte. » Ils répondirent : « Si. »",
  },
  "Enchâsser": {
    scene: "Le joaillier fixe le diamant dans sa monture d'or, griffe par griffe. Il l'enchâsse.",
    aussi: "On enchâsse aussi une citation dans un texte, comme une pierre précieuse.",
  },
  "Dispendieux": {
    scene: "Un mariage dans un château, trois cents invités, un feu d'artifice. C'est dispendieux : ça coûte très cher.",
    piege: "Ce qui est cher est dispendieux ; la personne qui dépense trop est dépensière.",
  },
  "Anticlérical": {
    scene: "Il ne s'en prend pas à la foi des gens, mais refuse que les curés se mêlent de l'école ou de la politique. Il est anticlérical.",
  },
  "Fureter": {
    scene: "Dans la brocante, elle ouvre chaque tiroir, soulève chaque carton, regarde sous chaque table. Elle furète, comme un furet dans son terrier.",
  },
  "Superlatif": {
    scene: "« Le plus beau », « très grand », « extrêmement drôle » : tout ce qui monte au plus haut degré est un superlatif.",
    aussi: "Au figuré : « Il parle toujours en superlatifs », tout est le meilleur ou le pire.",
  },
  "Épigramme": {
    scene: "Quatre vers, une pointe à la fin, et la victime est ridiculisée dans tout Paris. Voltaire en était le maître.",
  },
  "Saillie": {
    scene: "En plein dîner un peu ennuyeux, elle lance une remarque si drôle et si inattendue que toute la table éclate de rire. Une saillie : un trait d'esprit qui jaillit.",
    aussi: "C'est aussi ce qui dépasse d'un mur : une saillie de pierre.",
  },
  "Rondo": {
    scene: "Un refrain, un couplet, le refrain, un autre couplet, le refrain encore. La musique fait la ronde : c'est un rondo.",
  },
  "Emmiellé": {
    scene: "« Ma chère amie, vous êtes si charmante aujourd'hui… » Des paroles emmiellées : sucrées en surface, et pas forcément sincères.",
  },
  "Jeter sa gourme": {
    scene: "À vingt ans, il a fait la fête, des voyages fous, des amours de trois semaines. Il a jeté sa gourme : ses premières folies de jeunesse, avant de se poser.",
    origine: "La gourme était une maladie des jeunes chevaux : une fois passée, ils étaient tranquilles.",
  },
  "Sophistique": {
    scene: "« Rien n'existe, et si quelque chose existait, on ne pourrait pas le connaître. » Un raisonnement brillant, habile, et pourtant faux. C'est un raisonnement sophistique.",
    origine: "Les sophistes, dans la Grèce antique, enseignaient l'art de convaincre. Socrate les accusait de défendre n'importe quoi pour de l'argent.",
  },
  "Épris": {
    scene: "Il ne pense qu'à elle, il relit ses messages, il sourit tout seul dans le bus. Il est épris.",
    aussi: "On peut aussi être épris d'une idée : « épris de liberté ».",
  },
  "Cassolette": {
    scene: "Dans les temples anciens, de petits vases où brûlaient des encens. Et dans les restaurants, une cassolette de Saint-Jacques arrive bouillante dans son petit plat.",
  },
  "Cothurne": {
    scene: "Les acteurs tragiques de la Grèce antique portaient de hautes chaussures pour paraître plus grands que les mortels. Ce sont les cothurnes.",
    degainer: "« Chausser le cothurne » : prendre un ton tragique et solennel.",
  },
  "Épanchement": {
    scene: "Tard dans la nuit, après une bouteille de vin, il raconte tout : son enfance, ses peurs, son chagrin. Un épanchement : un cœur qui déborde.",
  },
  "Albâtre": {
    scene: "Une pierre blanche, si fine qu'on voit la lumière au travers. Les poètes parlent d'un « teint d'albâtre » pour une peau très pâle.",
  },
  "Recrudescence": {
    scene: "L'épidémie semblait finie. Puis, en novembre, les cas remontent d'un coup. C'est une recrudescence : un retour en force.",
  },
  "Odalisque": {
    scene: "Allongée sur des coussins de soie, de dos, le visage tourné vers nous : la Grande Odalisque, d'Ingres, au Louvre. Une femme du harem, telle que l'imaginaient les peintres européens.",
  },
  "Sérail": {
    scene: "Le palais du sultan à Istanbul, ses jardins, ses appartements secrets. C'était le sérail.",
    aussi: "Au figuré, le sérail, c'est le milieu fermé du pouvoir : « Il a grandi dans le sérail ».",
  },
  "Anachorète": {
    scene: "Seul dans une grotte au milieu du désert, il prie, jeûne et ne parle à personne pendant des années. C'est un anachorète.",
    degainer: "Pour quelqu'un qui ne sort jamais de chez lui : « Il vit en anachorète. »",
  },
  "Thébaïde": {
    scene: "Une maison isolée dans la montagne, pas de réseau, pas de voisins, juste le silence. Sa thébaïde : un refuge pour se retirer du monde.",
    origine: "La Thébaïde était une région du désert d'Égypte où vivaient les premiers ermites chrétiens.",
  },
  "Ficher": {
    scene: "Un poignard fiché dans la porte, une flèche fichée dans un arbre : planté par la pointe.",
    aussi: "Être « fiché » par la police, c'est être inscrit sur un fichier. Et en familier, « fiche-moi la paix ».",
  },
  "Cabrioler": {
    scene: "Les chevreaux dans le pré sautent, se retournent en l'air, retombent et repartent. Ils cabriolent.",
  },
  "Derechef": {
    scene: "Il trébucha, se releva, et trébucha derechef. De nouveau, une deuxième fois.",
    degainer: "Un mot littéraire qui fait sourire dans un texto : « Je t'écris derechef. »",
  },
  "S'adonner": {
    scene: "Le week-end, elle s'adonne à la poterie : elle y consacre tout son temps, toute son attention.",
  },
  "Prompt": {
    scene: "Un mot de travers, et il s'emporte. Il est prompt à la colère : rapide à réagir.",
    degainer: "« Prompt rétablissement ! » : guéris vite.",
  },
  "Abdication": {
    scene: "Le roi renonce au trône, signe le document, et rend sa couronne. C'est l'abdication.",
    aussi: "Au figuré, abdiquer, c'est renoncer, abandonner la lutte.",
  },
  "Glossaire": {
    scene: "À la fin du manuel, une liste de mots difficiles avec leur explication. C'est le glossaire.",
  },
  "Babillard": {
    scene: "Elle parle de tout, de rien, du temps, de la voisine, sans jamais s'arrêter. Babillarde comme un oiseau dans un buisson.",
    aussi: "Au Québec, un babillard, c'est un panneau d'affichage.",
  },
  "Fronder": {
    scene: "Dans les couloirs, ils critiquent la direction, contestent chaque décision, font circuler des pétitions. Ils frondent.",
    origine: "La Fronde fut une révolte contre le pouvoir royal, quand Louis XIV était enfant.",
  },
  "Vicié": {
    scene: "Une pièce fermée depuis des jours, l'air lourd et confiné. L'air est vicié.",
    aussi: "Un raisonnement vicié est faussé dès le départ.",
  },
  "Brocarder": {
    scene: "Les humoristes s'en donnent à cœur joie : chaque soir, le ministre est brocardé à la télévision. Moqué, raillé, tourné en ridicule.",
  },
  "Péristyle": {
    scene: "Autour de la cour intérieure de la villa romaine, une rangée de colonnes abrite une galerie du soleil. C'est le péristyle.",
  },
  "Sigisbée": {
    scene: "À Venise, au XVIIIe siècle, une dame mariée sortait accompagnée d'un gentilhomme galant qui portait son éventail, l'escortait au théâtre, lui faisait la conversation. C'était son sigisbée.",
  },
  "Néologisme": {
    scene: "« Courriel », « divulgâcher », « procrastiner » à une époque : des mots tout neufs, inventés pour nommer quelque chose de nouveau. Ce sont des néologismes.",
  },
  "Scission": {
    scene: "Le groupe de rock se sépare en deux : le chanteur part fonder un nouveau groupe avec le batteur. C'est une scission.",
  },
  "Transiger": {
    scene: "Il veut vendre sa voiture deux mille euros, l'acheteur en propose mille cinq cents. Ils transigent à mille sept cent cinquante.",
    degainer: "« Je ne transige pas sur mes principes » : je ne ferai aucune concession.",
  },
  "Répugner": {
    scene: "L'odeur de poisson pourri lui répugne : elle le dégoûte.",
    aussi: "« Répugner à » faire quelque chose, c'est être réticent : « Il répugne à demander de l'aide. »",
  },
  "Flétrir": {
    scene: "Le bouquet de roses oublié sur la table, les pétales qui noircissent et pendent. Les fleurs sont flétries.",
    aussi: "Au figuré, flétrir quelqu'un, c'est le condamner publiquement, le déshonorer.",
  },
  "Sentine": {
    scene: "Tout au fond du navire, sous les cales, l'eau sale, la vase et les rats s'accumulent. C'est la sentine.",
    aussi: "Au figuré, une sentine est un lieu de corruption : « la sentine de tous les vices ».",
  },
  "Anoblir": {
    scene: "Le roi frappe l'épaule du marchand du plat de son épée : le voici chevalier. Il est anobli.",
    aussi: "Au figuré, une belle action anoblit celui qui la fait.",
  },
  "Soufflet": {
    scene: "Dans les romans de cape et d'épée, une insulte, un soufflet, et le duel est fixé au lendemain. Le soufflet, c'est la gifle.",
    aussi: "Le soufflet, c'est aussi l'instrument en cuir qui attise le feu dans la cheminée.",
  },
  "Paralytique": {
    scene: "Depuis son accident, il ne peut plus bouger les jambes. Il est paralytique.",
  },
  "Madrier": {
    scene: "Sur le chantier, deux ouvriers portent une poutre épaisse, lourde, posée sur leurs épaules. C'est un madrier.",
  },
  "Fange": {
    scene: "Les chevaux s'enfoncent jusqu'aux genoux dans la boue épaisse du chemin. C'est la fange.",
    aussi: "Au figuré, « tomber dans la fange », c'est tomber dans la bassesse, l'abjection.",
  },
  "Pourceau": {
    scene: "Un mot littéraire pour le porc. On l'entend surtout dans les vieilles fables et les jurons d'antan.",
    degainer: "« Jeter des perles aux pourceaux » : offrir quelque chose de précieux à quelqu'un qui ne saura pas l'apprécier.",
  },
  "Liard": {
    scene: "Une pièce de cuivre de rien du tout, sous l'Ancien Régime. « Il n'a pas un traître liard » : il n'a pas un sou.",
  },

  // Série 7
  "Prouesse": {
    scene: "Autrefois, c'était le chevalier qui terrassait seul dix ennemis. Aujourd'hui, c'est ton neveu qui a rangé sa chambre sans qu'on le lui demande. Une prouesse : un exploit, petit ou grand.",
  },
  "Congédier": {
    scene: "Le patron le convoque, lui tend une enveloppe, et lui montre la porte. Il l'a congédié : renvoyé.",
    aussi: "On congédie aussi un visiteur trop bavard : « Il est tard, je ne vous retiens pas. »",
  },
  "Métacognition": {
    scene: "Tu relis ta leçon trois fois et tu te dis : « Attends, est-ce que je comprends vraiment, ou est-ce que je reconnais juste les mots ? » Penser à sa propre façon de penser, c'est la métacognition.",
    degainer: "C'est exactement ce que fait le jeu « Réviser » : vérifier ce que tu sais vraiment.",
  },
  "Antiphrase": {
    scene: "Il renverse son café sur sa chemise blanche, juste avant l'entretien. « Bravo, magnifique, quelle journée ! » Il dit le contraire de ce qu'il pense, et tout le monde comprend : c'est une antiphrase.",
  },
  "Brahmane": {
    scene: "Dans la société hindoue traditionnelle, en haut de l'échelle, les prêtres et les lettrés qui gardaient les textes sacrés. Ce sont les brahmanes.",
    degainer: "Dans « Siddhartha » de Hermann Hesse, le héros est un jeune brahmane qui quitte tout.",
  },
  "Bobèche": {
    scene: "Sur le chandelier, autour de la bougie, une petite coupelle recueille la cire qui coule. C'est la bobèche.",
    aussi: "En argot ancien, la bobèche, c'était la tête : « se monter la bobèche », se faire des idées.",
  },
  "Bilieux": {
    scene: "Dès le réveil, il trouve à redire au café, au journal et au soleil. Il est bilieux : sombre, irritable, toujours prêt à s'emporter.",
    origine: "Les médecins d'autrefois pensaient que trop de bile rendait coléreux. C'est la théorie des humeurs.",
  },
  "Stigmate": {
    scene: "Les façades criblées d'impacts, des décennies après la guerre : la ville en porte encore les stigmates. Des marques qui ne s'effacent pas.",
    aussi: "Au pluriel, les stigmates sont aussi les plaies du Christ, apparues selon la tradition sur le corps de certains saints.",
  },
  "Déguenillé": {
    scene: "Sur le parvis de l'église, un enfant en vêtements troués, la chemise en lambeaux, tend la main. Il est déguenillé.",
  },
  "Fangeux": {
    scene: "Les chevaux peinent sur le chemin fangeux, enfoncés jusqu'aux genoux. Plein de boue.",
    aussi: "Au figuré, une affaire fangeuse est sale, abjecte.",
  },
  "Humoral": {
    scene: "Le sang, la bile jaune, la bile noire, le flegme : pendant des siècles, les médecins pensaient que ces quatre humeurs gouvernaient la santé et le caractère. Une médecine humorale.",
  },
  "Languissamment": {
    scene: "Étendue sur le divan, elle tourne languissamment les pages d'un roman, sans vraiment lire. Mollement, avec une langueur de dimanche après-midi.",
  },
  "Coter": {
    scene: "Chez l'antiquaire, chaque objet a son étiquette : on l'a coté, on lui a donné un prix.",
    aussi: "« Être bien coté », c'est être estimé. Et en Bourse, une action cotée a un prix public.",
  },
  "Amphitryon": {
    scene: "Il a préparé le repas, ouvert les meilleures bouteilles, et veille à ce que chaque verre soit plein. C'est notre amphitryon : l'hôte qui régale.",
    origine: "Molière, dans « Amphitryon » : « Le véritable Amphitryon est l'Amphitryon où l'on dîne. »",
  },
  "Saturnales": {
    scene: "À Rome, en décembre, pendant quelques jours, tout était à l'envers : les esclaves étaient servis par leurs maîtres, on jouait, on buvait. C'étaient les Saturnales.",
    aussi: "Au figuré, une période de fête et de désordre : « les saturnales du Nouvel An ».",
  },
  "Courroucer": {
    scene: "La nouvelle du mensonge parvient aux oreilles du roi. Son visage se ferme, sa voix tonne : il est courroucé.",
    degainer: "Un mot de tragédie pour dire « fâché », parfait pour dramatiser avec humour : « Mon chat est courroucé, je lui ai servi des croquettes au poulet. »",
  },
  "Lambris": {
    scene: "Des murs couverts de boiseries sculptées et dorées, des plafonds peints. Ce sont les lambris.",
    degainer: "« Sous les lambris dorés » : dans le luxe des palais du pouvoir.",
  },
  "Tonnant": {
    scene: "« Silence ! » Une voix tonnante résonne dans la salle, et tout le monde se fige.",
  },
  "Palingénésie": {
    scene: "Les saisons qui reviennent, les civilisations qui renaissent de leurs cendres. Certains philosophes imaginaient le monde comme une suite de renaissances : la palingénésie.",
    origine: "Du grec « palin », de nouveau, et « genesis », naissance.",
  },
  "Perron": {
    scene: "Trois marches de pierre devant la porte du château. Les mariés y posent pour la photo, et les invités attendent en bas. C'est le perron.",
  },
  "Vestibule": {
    scene: "Tu pousses la porte, tu enlèves ton manteau, tu poses tes clés. Tu es dans le vestibule, la pièce d'entrée.",
  },
  "Croître": {
    scene: "La graine devient pousse, la pousse devient arbre. Elle croît.",
    piege: "Croître garde son accent circonflexe pour ne pas le confondre avec croire : « il croît » (il grandit), « il croit » (il pense).",
  },
  "Morne": {
    scene: "Un dimanche de novembre, la pluie, une plaine sans arbre, et un silence où personne n'a envie de parler. Tout est morne.",
  },
  "Marmiton": {
    scene: "Dans les cuisines du château, le petit apprenti épluche les oignons, récure les marmites et court chercher le sel. C'est le marmiton.",
  },
  "Vétille": {
    scene: "Ils se disputent depuis une heure pour savoir qui a oublié d'acheter le pain. Une vétille ! Une chose sans importance.",
  },
  "Vergeter": {
    scene: "Avant de sortir, le valet brosse le manteau de son maître avec une petite brosse dure. Il le vergète.",
  },
  "Émérite": {
    scene: "Elle monte à cheval depuis quarante ans : elle franchit les obstacles sans même y penser. Une cavalière émérite.",
    aussi: "Un « professeur émérite » est un professeur retraité qui garde son titre, en hommage à sa carrière.",
  },
  "Étiolé": {
    scene: "Une plante oubliée dans un placard pousse quand même, mais toute pâle et frêle, à la recherche de la lumière. Elle est étiolée.",
    aussi: "Au figuré, un enthousiasme qui s'étiole perd sa vigueur peu à peu.",
  },
  "Malachite": {
    scene: "Une pierre d'un vert profond, veinée comme du bois. Les tsars de Russie en ont fait des salons entiers.",
  },
  "Amoindrir": {
    scene: "« Oui, il a gagné, mais il avait de la chance. » Il cherche à amoindrir son mérite : à le rendre plus petit.",
  },
  "Amenuiser": {
    scene: "Le temps passe, les secours n'arrivent pas, et les chances de retrouver les randonneurs s'amenuisent : elles diminuent peu à peu.",
  },
  "Narghilé": {
    scene: "Dans un café d'Istanbul, la fumée passe dans un vase d'eau qui glougloute avant d'arriver à la bouche. C'est le narghilé, qu'on appelle aussi chicha.",
  },
  "Prédicateur": {
    scene: "Du haut de la chaire, il tonne contre les vices et appelle au repentir. C'est le prédicateur.",
  },
  "Apostat": {
    scene: "Il a abandonné la religion de son enfance, ou le parti qu'il a défendu toute sa vie. Pour ceux qu'il a quittés, c'est un apostat.",
  },
  "Renégat": {
    scene: "Il a trahi les siens pour passer à l'ennemi. Pour son ancien camp, c'est un renégat.",
    origine: "Du XVIe au XVIIIe siècle, on appelait renégats les chrétiens passés à l'islam qui rejoignaient les corsaires de la Méditerranée.",
  },
  "Passementerie": {
    scene: "Les galons dorés d'un uniforme, les franges d'un rideau, les glands au bout d'un cordon. Toute cette parure s'appelle la passementerie.",
  },
  "Décrépitude": {
    scene: "Le vieux manoir : les volets qui pendent, le lierre qui dévore les murs, le toit qui s'effondre. Il tombe en décrépitude.",
  },
  "Décrépiter": {
    scene: "Jette une pincée de gros sel dans le feu : il éclate en petits craquements. Il décrépite.",
    piege: "Rien à voir avec décrépit : ici, c'est le bruit du sel qui éclate.",
  },
  "Pétulant": {
    scene: "Elle parle avec les mains, saute de sa chaise, rit fort, invente dix projets par minute. Elle est pétulante : une vivacité qui déborde.",
  },
  "Vénal": {
    scene: "Pour un peu d'argent, ce juge rend le verdict qu'on lui demande. Il est vénal : il se vend.",
  },
  "Œillade": {
    scene: "À travers la salle, un regard rapide, complice, un sourire à peine esquissé. Une œillade.",
  },
  "Repaître": {
    scene: "Le loup se repaît de sa proie : il se nourrit avec avidité.",
    aussi: "Au figuré, « se repaître d'illusions », c'est s'en nourrir, s'y complaire.",
  },
  "Paître": {
    scene: "Les moutons paissent tranquillement dans la prairie : ils broutent.",
    degainer: "« Envoyer paître quelqu'un » : le renvoyer sans ménagement.",
  },
  "Impunément": {
    scene: "Il triche depuis des années, impunément : sans jamais être puni.",
  },
  "Carlisme": {
    scene: "Dans l'Espagne du XIXe siècle, des guerres civiles ont éclaté pour savoir qui devait régner : les partisans de don Carlos, frère du roi défunt, contre ceux de sa nièce Isabelle. C'est le carlisme.",
  },
  "Nobiliaire": {
    scene: "Comte, marquis, baron : ce sont des titres nobiliaires.",
  },
  "Grisette": {
    scene: "Paris, XIXe siècle : une jeune couturière en robe d'étoffe grise, coquette, rieuse, qui fait battre le cœur des étudiants. C'est la grisette des romans de Balzac.",
  },
  "Laudanum": {
    scene: "Une teinture d'opium, quelques gouttes dans un verre d'eau pour calmer la douleur ou l'insomnie. Au XIXe siècle, bien des écrivains en prenaient, parfois jusqu'à la dépendance.",
  },
  "Synchrone": {
    scene: "Les nageuses plongent, tournent et ressortent exactement au même moment, au même rythme. Elles sont synchrones.",
  },
  "Contractile": {
    scene: "Le cœur se serre et se relâche des dizaines de fois par minute, toute une vie. C'est un muscle contractile.",
  },
  "Hardiesse": {
    scene: "Il a osé interrompre le roi pour défendre son ami. Une hardiesse qui aurait pu lui coûter la tête.",
  },
  "Mutin": {
    scene: "Un petit sourire en coin, un clin d'œil, une moue espiègle : un air mutin.",
    aussi: "Autrefois, les mutins étaient des marins révoltés contre leur capitaine.",
  },
  "Dévotieux": {
    scene: "Agenouillée chaque matin à l'église, elle prie avec une ardeur dévotieuse.",
    degainer: "Un mot vieilli, qu'on croise dans les romans anciens.",
  },
  "Onagre": {
    scene: "Dans les plaines d'Asie, un âne sauvage galope plus vite qu'un cheval. C'est l'onagre.",
    aussi: "Les Romains ont donné son nom à une catapulte, qui ruait comme l'animal en lançant ses pierres.",
  },
  "Héraldique": {
    scene: "Un lion d'or sur fond rouge, trois fleurs de lys, une tour d'argent. Chaque blason se lit comme un texte : c'est l'héraldique, la science des armoiries.",
  },
  "Macaronique": {
    scene: "« Ego sum le patron de cette maisonus ! » Du faux latin mélangé au français, pour faire rire. C'est du latin macaronique.",
  },
  "Affabulation": {
    scene: "Il a sauvé un enfant de la noyade, rencontré une star et gagné au loto, tout ça la même semaine. Ce n'est plus un récit, c'est de l'affabulation.",
  },
  "Septentrional": {
    scene: "La Norvège, la Suède, la Finlande : l'Europe septentrionale, celle du nord.",
    origine: "Du latin « septem triones », les sept bœufs : les sept étoiles de la Grande Ourse, qui indiquent le nord.",
  },
  "Carolingien": {
    scene: "Charlemagne, couronné empereur à Rome en l'an 800, et ses descendants. C'est la dynastie carolingienne.",
  },
  "Réprouver": {
    scene: "Ses parents réprouvent son choix : ils le désapprouvent fortement.",
    aussi: "Un réprouvé est rejeté par tous, ou damné.",
  },
  "Épigone": {
    scene: "Après le génie, viennent les imitateurs : ils reprennent son style, ses tics, sans jamais retrouver l'étincelle. Ce sont ses épigones.",
  },
  "Élisabéthain": {
    scene: "Londres, fin du XVIe siècle : les théâtres en bois, Shakespeare qui écrit Hamlet. C'est le théâtre élisabéthain, sous le règne d'Élisabeth Ire.",
  },
  "Tronqué": {
    scene: "« Il a dit qu'il détestait les enfants. » Oui, mais il avait ajouté : « qui crient au cinéma ». La citation est tronquée : il en manque une partie.",
  },
  "Césure": {
    scene: "« Rodrigue, as-tu du cœur ? // Tout autre que mon père… » Au milieu de l'alexandrin, après la sixième syllabe, une petite pause. C'est la césure.",
  },
  "Aède": {
    scene: "Dans la Grèce antique, un poète aveugle s'assoit près du feu, prend sa lyre, et chante pendant des heures la guerre de Troie. C'est l'aède.",
    origine: "Homère en est la figure légendaire.",
  },
  "S'atteler": {
    scene: "On attelle le cheval à la charrette. Et toi, ce matin, tu t'attelles enfin au rangement du garage : tu t'y mets, avec énergie.",
  },
  "Polycentrique": {
    scene: "Pas une seule capitale qui décide de tout, mais plusieurs villes, plusieurs centres de pouvoir. Le pays est polycentrique.",
  },
  "Synchronique": {
    scene: "Une photo de la langue française aujourd'hui, à un instant précis, sans se demander d'où viennent les mots. C'est une étude synchronique.",
    piege: "Le contraire, diachronique, étudie l'évolution dans le temps.",
  },
  "Gnomique": {
    scene: "« Qui sème le vent récolte la tempête. » Une vérité morale en une phrase, facile à retenir. C'est de la poésie gnomique.",
  },
  "Péroraison": {
    scene: "L'avocat se lève pour la dernière partie de sa plaidoirie, la voix vibrante, la main sur le cœur. C'est la péroraison : la conclusion du discours.",
    aussi: "Avec ironie, c'est une fin de discours pompeuse et interminable.",
  },
  "Ptolémaïque": {
    scene: "La Terre immobile au centre, et autour d'elle, le Soleil, la Lune et les planètes qui tournent. Pendant plus de mille ans, c'était l'univers ptolémaïque, jusqu'à Copernic.",
  },
  "Canevas": {
    scene: "Une grosse toile quadrillée sur laquelle la grand-mère brode un bouquet de roses. C'est le canevas.",
    aussi: "Au figuré, le canevas est la trame d'un récit ou d'un projet, avant de le remplir.",
  },
  "Sarabande": {
    scene: "Une danse lente et grave de la cour de Louis XIV. Et dans ta tête, au moment de faire les comptes, une sarabande de chiffres qui tournent sans fin.",
  },
  "Se mouvoir": {
    scene: "La danseuse se meut avec une grâce qui fait oublier qu'elle a un corps : elle se déplace comme portée par l'air.",
  },
  "Convoler": {
    scene: "Après quinze ans de vie commune, ils ont enfin décidé de convoler en justes noces : de se marier.",
    degainer: "Toujours avec un petit sourire.",
  },
  "Versification": {
    scene: "Compter les syllabes, placer la rime, respecter la césure : c'est la versification, l'art de construire des vers.",
  },
  "Pied-de-mouche": {
    scene: "Dans un traitement de texte, ce petit signe ¶ qui marque la fin d'un paragraphe : c'est le pied-de-mouche.",
    piege: "À ne pas confondre avec les « pattes de mouche » : une écriture minuscule et illisible.",
  },
  "Patère": {
    scene: "Dans l'entrée, accrochés au mur, des crochets où pendent les manteaux et les chapeaux. Ce sont des patères.",
  },
  "Jésuitique": {
    scene: "Il ne ment pas vraiment, il arrange la vérité avec des raisonnements si habiles qu'on ne sait plus où est le faux. Un raisonnement jésuitique.",
    origine: "Une allusion polémique, née des querelles du XVIIe siècle contre les jésuites.",
  },
  "Colifichet": {
    scene: "Des porte-clés, des petits bibelots en plastique, des bracelets de fête foraine. Des colifichets : des babioles sans valeur.",
  },
  "Paraphe": {
    scene: "Le notaire te demande de mettre tes initiales en bas de chaque page du contrat. C'est ton paraphe.",
  },
  "Pontife": {
    scene: "Le souverain pontife, c'est le pape. Mais le pontife, c'est aussi ce critique qui parle de tout avec suffisance, comme s'il détenait la vérité.",
  },
  "Entomologiste": {
    scene: "Une loupe, un filet à papillons, des boîtes pleines de scarabées épinglés. L'entomologiste étudie les insectes.",
  },
  "Nomenclature": {
    scene: "Chaque plante, chaque animal, chaque élément chimique a son nom bien rangé dans une grande liste. C'est la nomenclature.",
  },
  "Huppé": {
    scene: "La huppe de la mésange, ces plumes dressées sur la tête. Et dans les beaux quartiers, des gens huppés : riches et de haut rang.",
  },
  "Galuchat": {
    scene: "Une peau de raie au grain perlé, comme de minuscules billes : on en recouvre les étuis de luxe et les poignées de sabres japonais. C'est le galuchat.",
  },
  "Chevrier": {
    scene: "Dans la montagne, au son des clochettes, un homme conduit son troupeau de chèvres vers les alpages. C'est le chevrier.",
  },
  "Haquet": {
    scene: "Dans les rues pavées du vieux Paris, une longue charrette étroite, sans rebords, chargée de tonneaux de vin. C'est un haquet.",
  },
  "Agate": {
    scene: "Une pierre tranchée qui révèle des cercles de couleurs, comme les cernes d'un arbre. C'est l'agate.",
    aussi: "Dans la cour de récré, une agate, c'est aussi une belle bille de verre.",
  },
  "Potence": {
    scene: "Sur la place, la potence attend le condamné. Un instrument de pendaison.",
    aussi: "Plus paisiblement, une potence est aussi un support en équerre, comme celui d'une lampe d'atelier.",
  },
  "Cavalièrement": {
    scene: "Il l'a quittée par un simple texto, sans un mot de plus. Il l'a traitée cavalièrement : avec une désinvolture impolie.",
  },
  "Papier brouillard": {
    scene: "Au temps des plumes et de l'encre, on posait un papier épais et doux sur la page pour boire l'encre avant qu'elle ne tache. C'est le papier brouillard, le buvard.",
  },
  "Glaise": {
    scene: "Les mains du potier dans une terre grise, humide et collante, qui prend forme sur le tour. C'est la glaise.",
  },
  "Gnomon": {
    scene: "Sur le cadran solaire, une tige plantée au centre projette son ombre sur les heures. C'est le gnomon.",
  },
  "Tocard": {
    scene: "Aux courses, le cheval que personne ne joue, celui qui finit toujours dernier. Et par extension, celui qu'on trouve nul : un tocard.",
    degainer: "Argot, à garder pour les copains.",
  },
  "Boloss": {
    scene: "Dans la cour, le naïf qu'on se permet de racketter ou de ridiculiser, parce qu'il ne réagit pas. En argot, c'est le boloss.",
    degainer: "Argot de cour de récré, qui a fait le tour de la France dans les années 2000.",
  },
  "Mytho": {
    scene: "Il a été pilote de chasse, mannequin, et il a joué au foot avec une star. Tout le monde le sait : c'est un mytho.",
    origine: "De « mythomane », celui qui invente sans cesse des histoires.",
  },
  "Bouffon": {
    scene: "Autrefois, à la cour, le fou du roi faisait rire et avait le droit de tout dire. Aujourd'hui, en argot, un bouffon, c'est celui qu'on ne prend pas au sérieux.",
  },
  "Charo": {
    scene: "En soirée, il colle tout le monde, enchaîne les phrases de drague lourdes et ne comprend pas quand on lui dit non. En argot, c'est un charo.",
    origine: "De « charognard », qui tourne autour de sa proie.",
  },
  "Zinzin": {
    scene: "Il parle à ses plantes, dort avec un casque de vélo, et collectionne les bouchons de liège. Il est un peu zinzin : bizarre, un peu fou.",
    aussi: "En Bourse, « les zinzins », ce sont les investisseurs institutionnels : les banques, les assurances.",
  },
  "Soupape": {
    scene: "Sur la cocotte-minute, un petit clapet siffle et laisse échapper la vapeur avant que tout n'explose. C'est la soupape.",
    aussi: "Au figuré, le sport, la musique, une balade : une soupape de sécurité pour relâcher la pression.",
  },
  "Chiquenaude": {
    scene: "Un doigt replié, une détente, et la petite boule de papier traverse la table. Une chiquenaude.",
    aussi: "Au figuré, la petite impulsion qui met tout en branle : « Il a suffi d'une chiquenaude pour lancer sa carrière. »",
  },
  "Platine": {
    scene: "Le vinyle tourne sur la platine, le bras se pose délicatement sur le sillon.",
    aussi: "C'est aussi le plateau d'un microscope, où l'on pose la lame. Et le platine (au masculin) est un métal précieux.",
  },

  // Série 8
  "Mugir": {
    scene: "Dans le pré, la vache lève la tête et pousse un long cri grave. Elle mugit. Et la nuit de tempête, c'est le vent qui mugit dans la cheminée.",
  },
  "Laminoir": {
    scene: "À l'usine, deux énormes cylindres écrasent une barre de métal rougeoyante jusqu'à en faire une feuille fine. C'est le laminoir.",
    degainer: "« Passer au laminoir » : se faire broyer, écraser, par une épreuve ou une critique.",
  },
  "Salicine": {
    scene: "Depuis l'Antiquité, on mâchait de l'écorce de saule contre la fièvre et la douleur. La substance amère qui agit, c'est la salicine : l'ancêtre de l'aspirine.",
    origine: "Du latin « salix », le saule.",
  },
  "Houppe": {
    scene: "Le petit pompon de duvet pour se poudrer le visage, la touffe de plumes sur la tête d'un oiseau. C'est une houppe.",
    aussi: "Riquet à la houppe, le prince laid mais spirituel du conte de Perrault, en portait une sur la tête.",
  },
  "Infusible": {
    scene: "Le creuset du forgeron résiste à la chaleur du four sans jamais fondre. Il est infusible.",
    piege: "Rien à voir avec l'infusion de tisane : ici, fondre, c'est la fusion.",
  },
  "Incarnat": {
    scene: "Elle rougit, et un rouge vif et frais lui monte aux joues. L'incarnat de ses joues la trahit.",
  },
  "Phtisie": {
    scene: "Une toux qui ne guérit pas, des joues creuses, une pâleur de cire. Dans les romans du XIXe siècle, les héroïnes romantiques mouraient de phtisie : la tuberculose.",
    piege: "On prononce « ftizi ».",
  },
  "Éclectisme": {
    scene: "Dans sa bibliothèque, Platon côtoie des mangas, des livres de cuisine et un traité d'astronomie. Son éclectisme est réjouissant : il puise partout.",
  },
  "Pyrrhonien": {
    scene: "« Tu es sûr que le soleil se lèvera demain ? Comment peux-tu le savoir ? » Il doute de tout, même de ses doutes. C'est un pyrrhonien.",
    origine: "Pyrrhon, philosophe grec qui conseillait de suspendre son jugement sur tout.",
  },
  "Racornissement": {
    scene: "Un vieux morceau de cuir oublié au soleil devient dur, sec, ratatiné, comme de la corne. Au fil des années, son cœur a connu le même racornissement.",
  },
  "Se récrier": {
    scene: "« Moi ? Paresseux ? Jamais de la vie ! » À peine l'accusation lancée, il se récrie : il proteste haut et fort.",
  },
  "Épigastre": {
    scene: "Juste sous les côtes, au milieu, ce creux où tu sens le trac avant un examen. C'est l'épigastre.",
  },
  "Plexus": {
    scene: "Un coup au creux du ventre, et tu as le souffle coupé. Tu as été touché au plexus solaire, un entrelacs de nerfs en forme de soleil.",
  },
  "Monomanie": {
    scene: "Il ne parle que de trains. Au petit-déjeuner, au mariage de sa sœur, à l'enterrement de son oncle : des trains. C'est une monomanie, une idée fixe.",
  },
  "Fêlure": {
    scene: "Une fine ligne sur la tasse, presque invisible, mais elle est là. Et sous le sourire, une fêlure : une blessure intime que personne ne voit.",
  },
  "Hypocondres": {
    scene: "Les médecins anciens pensaient que la mélancolie naissait sous les côtes, de chaque côté du ventre : dans les hypocondres.",
    origine: "C'est de là que vient « hypocondriaque » : celui qui s'inquiète sans cesse de sa santé.",
  },
  "Prostration": {
    scene: "Après l'annonce, il reste assis, le regard vide, incapable de bouger ou de parler. Il est en pleine prostration.",
  },
  "Lymphatique": {
    scene: "Mou, lent, toujours fatigué, il traîne les pieds et bâille à midi. Les médecins d'autrefois l'auraient dit de tempérament lymphatique.",
    aussi: "En médecine, le système lymphatique transporte la lymphe dans le corps.",
  },
  "Ombilic": {
    scene: "Le nombril, en langage savant. Et Delphes, pour les Grecs, était l'ombilic du monde : son centre.",
  },
  "Sis": {
    scene: "« Une maison sise au 12, rue des Lilas. » Chez le notaire, on n'est pas situé : on est sis.",
  },
  "S'égailler": {
    scene: "La cloche sonne, la porte s'ouvre, et les enfants s'égaillent dans la cour comme une volée de moineaux.",
    piege: "Rien à voir avec « s'égayer » : on se disperse, on ne s'amuse pas.",
  },
  "Nasse": {
    scene: "Un panier en osier en forme d'entonnoir : le poisson entre facilement, mais ne trouve jamais la sortie. C'est une nasse.",
    aussi: "Au figuré, une nasse est un piège dont on ne peut pas sortir.",
  },
  "Soupente": {
    scene: "Sous l'escalier ou sous le toit, un petit réduit où l'on cache les balais, les valises et les vieux cartons. C'est la soupente.",
  },
  "Baldaquin": {
    scene: "Un grand lit de château, avec quatre colonnes et un toit de velours rouge d'où tombent des rideaux. Un lit à baldaquin.",
  },
  "Anthologie": {
    scene: "Les plus beaux poèmes d'amour de la langue française, choisis un à un et réunis en un seul livre. C'est une anthologie.",
    origine: "Du grec : « cueillette de fleurs ».",
  },
  "Oisel": {
    scene: "Chez les poètes de la Renaissance, le petit oiseau qui chante au printemps s'appelle l'oisel.",
  },
  "Toponymie": {
    scene: "Pourquoi « Montmartre » ? Le mont des martyrs. Pourquoi « Fontainebleau » ? Une fontaine. La toponymie raconte l'histoire cachée dans les noms de lieux.",
  },
  "Nonsense": {
    scene: "Un chat qui disparaît en ne laissant que son sourire, un chapelier qui fête son non-anniversaire. L'absurde à l'anglaise, logique et fou à la fois : le nonsense.",
    origine: "Lewis Carroll et Edward Lear en sont les maîtres.",
  },
  "Anglomane": {
    scene: "Il boit son thé à 17 heures, dit « indeed » à chaque phrase et porte du tweed en plein été. Il est anglomane.",
  },
  "Pétrarquisant": {
    scene: "« Je brûle et je gèle, je vis et je meurs. » L'amour dit en contradictions brûlantes, à la manière du poète italien Pétrarque. Un poème pétrarquisant.",
  },
  "Choir": {
    scene: "Épuisé, il se laisse choir dans le fauteuil. Choir, c'est tomber, en plus élégant.",
    degainer: "« Laisser choir quelqu'un » : le laisser tomber, l'abandonner.",
  },
  "Flexueux": {
    scene: "Une rivière qui serpente en courbes douces dans la vallée. Son cours est flexueux.",
  },
  "Acanthe": {
    scene: "Lève les yeux vers le chapiteau d'une colonne grecque : ces grandes feuilles sculptées et découpées sont des feuilles d'acanthe.",
  },
  "Prodrome": {
    scene: "La fièvre légère, les courbatures : les prodromes de la grippe. Et le grondement lointain, le prodrome de l'orage. Un signe qui annonce ce qui vient.",
  },
  "Vertugadin": {
    scene: "Sous la robe d'une reine du XVIe siècle, un cerceau qui fait bouffer la jupe sur les hanches comme une cloche. C'est le vertugadin.",
  },
  "Cotte": {
    scene: "Le chevalier enfile sa cotte de mailles : des milliers de petits anneaux de fer entrelacés, lourds et froids.",
  },
  "Casuistique": {
    scene: "Mentir est mal, sauf pour sauver une vie, sauf si la vie est celle d'un méchant, sauf si… À force de distinguer les cas, on finit par tout justifier. C'est la casuistique.",
  },
  "Truculent": {
    scene: "Il parle fort, jure avec saveur, raconte des histoires énormes et rit à s'en décrocher la mâchoire. Un personnage truculent : haut en couleur.",
  },
  "Pourfendre": {
    scene: "D'un coup d'épée, le chevalier pourfend le dragon. Et l'éditorialiste, lui, pourfend les hypocrites : il les attaque avec fougue.",
  },
  "Senestre": {
    scene: "À gauche, en vieux français. Sur un blason, la senestre, c'est le côté gauche de l'écu (la droite, c'est dextre).",
    origine: "La même famille que « sinistre » : la gauche était le côté de mauvais augure.",
  },
  "Tétin": {
    scene: "Un vieux mot pour le bout du sein. Au XVIe siècle, le poète Clément Marot lui a consacré un « blason » célèbre, un poème qui chante une partie du corps.",
  },
  "Bévue": {
    scene: "Il appelle sa nouvelle compagne par le prénom de son ex, devant toute la famille. Une bévue monumentale.",
  },
  "Rosaire": {
    scene: "Assise au fond de l'église, la vieille dame fait glisser entre ses doigts les grains d'un grand chapelet, en murmurant une prière à chacun. C'est son rosaire.",
  },
  "Assentiment": {
    scene: "Il regarde son père, qui hoche lentement la tête. Il a son assentiment : son accord.",
  },
  "Aigreur": {
    scene: "« Bravo, tu as réussi, toi au moins. » Les mots sont gentils, mais le ton est amer. Il répond avec aigreur.",
    aussi: "Les aigreurs d'estomac, elles, sont des remontées acides.",
  },
  "Saillir": {
    scene: "Sous la colère, les veines saillent sur son front : elles ressortent, elles font relief.",
  },
  "Despotisme": {
    scene: "Un seul homme décide, tous obéissent, et personne n'a de recours. C'est le despotisme.",
    degainer: "Au XVIIIe siècle, on parlait de « despotisme éclairé » pour des rois absolus qui se voulaient amis des philosophes.",
  },
  "Ostracisme": {
    scene: "Depuis qu'il a parlé à la direction, plus personne ne mange avec lui à la cantine. Il subit l'ostracisme de ses collègues.",
    origine: "À Athènes, on écrivait sur un tesson de poterie (« ostrakon ») le nom de celui qu'on voulait bannir pour dix ans.",
  },
  "Intussusception": {
    scene: "Un mot de biologiste : la nourriture qui pénètre au cœur des tissus vivants pour les faire grandir. Balzac l'emploie pour un savoir qu'on assimile si profondément qu'il devient presque une intuition.",
  },
  "Morbifique": {
    scene: "Les miasmes, l'air vicié, l'eau croupie : tout ce qui, pour les médecins anciens, était morbifique, cause de maladie.",
  },
  "Ilote": {
    scene: "À Sparte, des esclaves appartenant à l'État cultivaient les terres pendant que les citoyens s'entraînaient à la guerre. Ce sont les ilotes.",
    aussi: "Au figuré, un ilote est une personne réduite à la misère et à la servitude.",
  },
  "Paria": {
    scene: "Depuis le scandale, plus personne ne l'invite, ne lui répond, ne le salue. Il est devenu un paria.",
    origine: "En Inde, le mot désignait ceux qu'on plaçait hors de toute caste.",
  },
  "Bâter": {
    scene: "Avant le départ, le muletier charge l'âne : il le bâte, il pose sur son dos la selle qui porte les sacs.",
    degainer: "« Un âne bâté » : un ignorant complet.",
  },
  "Mors": {
    scene: "La pièce de métal dans la bouche du cheval, reliée aux rênes : en tirant dessus, le cavalier le dirige. C'est le mors.",
    degainer: "« Prendre le mors aux dents » : s'emballer, foncer sans plus rien écouter.",
  },
  "Quinteux": {
    scene: "Un jour charmant, le lendemain odieux, sans qu'on sache pourquoi. Il est quinteux : d'humeur capricieuse.",
    aussi: "C'est aussi celui qui a des quintes de toux.",
  },
  "Châtrer": {
    scene: "Castrer un animal, en langage ancien. Et au figuré, châtrer un texte, c'est le couper au point de lui retirer toute sa force.",
  },
  "Quaker": {
    scene: "Des vêtements simples, pas de prêtres, des réunions en silence où chacun parle quand l'esprit le pousse, et un refus de la guerre. Ce sont les quakers, nés en Angleterre au XVIIe siècle.",
  },
  "S'astreindre": {
    scene: "Chaque matin, même fatigué, même sous la pluie, il s'astreint à courir trente minutes. Il s'y oblige.",
  },
  "Phlogistique": {
    scene: "Pour les chimistes d'avant Lavoisier, ce qui brûle perd un fluide invisible, le phlogistique. Lavoisier a montré que c'était l'inverse : la combustion prend de l'oxygène.",
  },
  "Complexion": {
    scene: "Fragile, robuste, ardente, délicate : la complexion, c'est la constitution du corps et du tempérament.",
  },
  "Inféodé": {
    scene: "Ce journal répète mot pour mot tout ce que dit son propriétaire. Il lui est inféodé : entièrement soumis.",
    origine: "À l'origine, une terre inféodée était donnée en fief à un vassal.",
  },
  "Indolent": {
    scene: "Allongé au soleil, il laisse passer les heures. Le moindre effort lui semble une montagne. Il est indolent.",
  },
  "Promontoire": {
    scene: "Une pointe de roche haute qui s'avance dans la mer, battue par les vagues, avec un phare au bout. C'est un promontoire.",
  },
  "Glapir": {
    scene: "La nuit, dans le bois, un cri aigu et bref : le renard glapit. Et le petit chien du voisin aussi, à chaque passage du facteur.",
  },
  "Factice": {
    scene: "Elle rit à toutes les blagues, sourit à tout le monde, mais quelque chose sonne faux. Sa gaieté est factice.",
  },
  "Prescience": {
    scene: "Elle a refusé de monter dans l'avion sans savoir pourquoi. Ce jour-là, il y a eu un orage terrible. Une prescience : comme si elle avait su avant.",
  },
  "Artificieux": {
    scene: "Des sourires calculés, des mensonges habiles, des pièges bien posés. Un esprit artificieux : plein de ruse.",
  },
  "Circonspect": {
    scene: "Avant de signer, il relit chaque ligne, pose trois questions, et demande un délai. Il est circonspect : prudent.",
  },
  "Incisif": {
    scene: "Trois phrases, pas une de plus, et l'argument de l'adversaire s'effondre. Son style est incisif : tranchant.",
    aussi: "Les incisives sont tes dents de devant, celles qui coupent.",
  },
  "Postillon": {
    scene: "Il parle avec passion, si près de toi que tu reçois quelques gouttes de salive. Des postillons !",
    aussi: "Autrefois, le postillon était le cocher qui menait les chevaux de la diligence.",
  },
  "Défait": {
    scene: "Il sort de l'hôpital après une nuit blanche, pâle, les traits tirés, les yeux rouges. Il a le visage défait.",
  },
  "Aversion": {
    scene: "Les araignées, le bruit de la craie sur le tableau, les gens qui mâchent la bouche ouverte. Il a une aversion pour tout ça : un dégoût profond.",
  },
  "Dissonance": {
    scene: "Au milieu de la mélodie, deux notes qui grincent ensemble. Une dissonance.",
    degainer: "La « dissonance cognitive » : quand on fait le contraire de ce qu'on croit, et qu'on s'arrange pour ne pas le voir.",
  },
  "Frugifère": {
    scene: "Les branches du vieux pommier ploient sous les fruits. L'arbre est frugifère : il porte des fruits.",
  },
  "Évasé": {
    scene: "Une coupe de champagne, une jupe qui s'élargit vers le bas, un vase en forme de tulipe ouverte. Tout ce qui s'élargit vers l'ouverture est évasé.",
  },
  "Anfractuosité": {
    scene: "Dans la falaise, une cavité irrégulière où niche une mouette. Une anfractuosité.",
  },
  "Redan": {
    scene: "Le long des remparts, le mur avance et recule en dents de scie, pour que les défenseurs puissent tirer sur les côtés. Ce sont des redans.",
  },
  "Palissé": {
    scene: "Les poiriers sont attachés contre le mur du potager, leurs branches étalées comme des bras. Ce sont des arbres palissés.",
  },
  "Glaïeul": {
    scene: "De longues tiges dressées, couvertes de fleurs du bas jusqu'en haut, rouges, roses ou blanches. Ce sont des glaïeuls.",
  },
  "Frêne": {
    scene: "Un grand arbre au bois clair, dur et souple, dont on faisait les manches d'outils et les arcs. C'est le frêne.",
  },
  "Boulingrin": {
    scene: "Dans le parc du château, un parterre de gazon parfaitement tondu, entouré de bordures. C'est le boulingrin.",
    origine: "De l'anglais « bowling green », la pelouse où l'on joue aux boules.",
  },
  "Arpent": {
    scene: "« Il possède quelques arpents de vigne au flanc du coteau. » Une ancienne mesure de terre, environ un demi-hectare.",
  },
  "Vaporeux": {
    scene: "Un matin de brume, les collines sont floues, comme peintes à l'aquarelle. Le paysage est vaporeux.",
    aussi: "Une robe vaporeuse est légère, aérienne.",
  },
  "Antédiluvien": {
    scene: "Le téléphone de son grand-père : à clapet, sans écran couleur, avec une antenne. Il est antédiluvien.",
    origine: "Littéralement : d'avant le Déluge.",
  },
  "Irisé": {
    scene: "Une bulle de savon au soleil, une flaque d'essence, la gorge d'un pigeon : des reflets aux couleurs de l'arc-en-ciel. Irisés.",
  },
  "Rocailleux": {
    scene: "Un chemin de montagne plein de cailloux qui roulent sous les pieds. Et la voix du vieux chanteur, rugueuse et grave : rocailleuse.",
  },
  "Capucin": {
    scene: "Un moine franciscain en robe brune avec un long capuchon pointu. C'est un capucin.",
    aussi: "Le cappuccino lui doit son nom, par sa couleur. Et un capucin, c'est aussi un petit singe d'Amérique.",
  },
  "Emprunté": {
    scene: "Au mariage, il ne sait pas quoi faire de ses mains, se tient trop droit, sourit trop. Il a l'air emprunté : raide de gêne.",
  },
  "Gauche": {
    scene: "Il renverse son verre, se cogne à la porte, ne sait pas comment dire bonjour. Il est gauche : maladroit.",
    origine: "La main gauche était jugée la moins habile : d'où ce sens.",
  },
  "Pataud": {
    scene: "Le chiot aux grosses pattes qui trébuche sur ses propres oreilles. Il est pataud : lourd et maladroit.",
  },
  "Empoté": {
    scene: "Il met dix minutes à ouvrir un pot de confiture et finit par le faire tomber. Qu'il est empoté !",
  },
  "Malhabile": {
    scene: "Une main malhabile qui tremble en enfilant une aiguille. Qui manque d'adresse.",
  },
  "Godiche": {
    scene: "Elle reste plantée là, la bouche ouverte, sans savoir quoi dire ni quoi faire. Un peu godiche : maladroite et un peu niaise.",
  },
  "Balourd": {
    scene: "Il marche sur les pieds de tout le monde et dit exactement ce qu'il ne faut pas dire. Un balourd : lourd de corps et d'esprit.",
  },
  "Daron": {
    scene: "« Mon daron rentre à 19 heures, faut que je range avant. » Le daron, c'est le père ; la daronne, la mère.",
    origine: "Un argot très ancien : les voleurs du XVIIIe siècle l'employaient déjà.",
  },
  "Poucave": {
    scene: "Il a tout raconté au surveillant. Dans la cour, la nouvelle fait le tour : c'est une poucave, une balance.",
    origine: "Du romani, la langue des Roms.",
  },
  "Chouraver": {
    scene: "« On m'a chouravé mon vélo ! » Volé, en argot.",
    origine: "Du romani.",
  },
  "Marave": {
    scene: "« Viens pas me chercher ou je te marave. » Te frapper, en argot.",
    origine: "Du romani.",
  },
  "Gadjo": {
    scene: "Pour les Roms, le gadjo, c'est celui qui n'est pas rom. Puis le mot est passé dans l'argot pour dire « un gars ».",
    degainer: "Au féminin : une gadji.",
  },
  "Narvalo": {
    scene: "« T'es un narvalo, toi ! » Un fou, un idiot, en argot.",
    origine: "Du romani.",
  },
  "Michto": {
    scene: "En romani, michto voulait dire « beau, bien ». En argot d'aujourd'hui, une michto, c'est quelqu'un qui s'intéresse surtout à ton argent.",
  },
  "Pénave": {
    scene: "« Viens, j'te pénave un truc. » Je te dis, je te raconte, en argot.",
    origine: "Du romani « phenav », je dis.",
  },
  "Seum": {
    scene: "Battu au dernier moment, à la dernière seconde du match. Il a le seum : la rage, la frustration.",
    origine: "De l'arabe « sèmm », le venin.",
  },
  "Zbeul": {
    scene: "Les gamins sont rentrés, et en dix minutes, le salon est un champ de bataille. Ils ont foutu le zbeul.",
    origine: "De l'arabe.",
  },

  // Série 9
  "Flouze": {
    scene: "« T'as du flouze pour le resto ? » L'argent, en argot.",
    origine: "De l'arabe « flous ».",
  },
  "Thune": {
    scene: "« J'ai pas une thune ce mois-ci. » L'argent, encore. Au XIXe siècle, une thune était une pièce de cinq francs.",
  },
  "Blase": {
    scene: "« C'est quoi ton blase ? » Ton nom, ton surnom, dans le vieil argot des voyous.",
  },
  "Bled": {
    scene: "Un village perdu sans boulangerie, où le bus passe deux fois par semaine : un bled. Et pour beaucoup, « le bled », c'est aussi le pays d'origine de la famille, où l'on retourne l'été.",
    origine: "De l'arabe « bilad », le pays.",
  },
  "Tchatche": {
    scene: "Il vendrait du sable dans le désert : il parle, il charme, il ne s'arrête jamais. Il a la tchatche.",
  },
  "Chelou": {
    scene: "Un type qui rôde devant l'immeuble depuis une heure, capuche sur la tête. C'est chelou.",
    origine: "Le verlan de « louche » : on retourne les syllabes.",
  },
  "Vénère": {
    scene: "Il a attendu le bus quarante minutes sous la pluie, et il est passé plein. Il est vénère.",
    origine: "Le verlan d'« énervé ».",
  },
  "Ouf": {
    scene: "« Ce concert, c'était ouf ! » Incroyable, dingue.",
    origine: "Le verlan de « fou ».",
  },
  "Bader": {
    scene: "Dimanche soir, la pluie, le travail demain : il bade. Un coup de blues.",
    origine: "De l'anglais « bad ».",
  },
  "Palsambleu": {
    scene: "« Palsambleu, monsieur, vous m'insultez ! » Un juron de mousquetaire, adouci pour ne pas jurer sur le sang de Dieu.",
  },
  "Morbleu": {
    scene: "« Morbleu ! Le traître m'a échappé ! » « Mort de Dieu », déguisé en « bleu » pour éviter le blasphème.",
  },
  "Parbleu": {
    scene: "« Tu viendras ? — Parbleu ! » Évidemment ! Un juron de bonne humeur, adouci de « par Dieu ».",
  },
  "Diantre": {
    scene: "« Diantre, que c'est cher ! » Le diable, mais déguisé en mot poli.",
  },
  "Fichtre": {
    scene: "Tu découvres la facture du garagiste : « Fichtre ! » De l'étonnement, avec un soupçon d'admiration.",
  },
  "Ventre-saint-gris": {
    scene: "Le juron favori du roi Henri IV, le « bon roi » qui voulait une poule au pot dans chaque marmite le dimanche.",
  },
  "Saperlipopette": {
    scene: "« Saperlipopette, j'ai encore perdu mes lunettes ! » Un juron qui fait sourire, cousin de saprelotte.",
  },
  "Maraud": {
    scene: "« Hors d'ici, maraud ! » Dans les comédies de Molière, le maître chasse le valet coquin d'un coup de canne. Un vaurien.",
  },
  "Faquin": {
    scene: "Il se prend pour un grand seigneur, et ce n'est qu'un homme de rien. « Faquin ! » : méprisable et prétentieux.",
  },
  "Gredin": {
    scene: "« Ah, le gredin, il m'a volé ma montre ! » Un malhonnête, une crapule.",
  },
  "Malandrin": {
    scene: "Sur les routes du Moyen Âge, dans la forêt, des brigands attendaient les voyageurs. Les malandrins.",
  },
  "Pendard": {
    scene: "« Pendard ! » crie le vieil homme au valet qui l'a trompé. Un vaurien qui mériterait la corde.",
  },
  "Bélître": {
    scene: "« Va-t'en, bélître ! » Un gueux, un homme de rien, dans la bouche des seigneurs d'autrefois.",
  },
  "Butor": {
    scene: "Il bouscule tout le monde et ne s'excuse jamais. Quel butor !",
    aussi: "Le butor est aussi un oiseau des marais, au cri sourd comme un mugissement.",
  },
  "Gougnafier": {
    scene: "Il a monté l'étagère de travers et a cassé deux verres en le faisant. Un gougnafier : un bon à rien.",
  },
  "Paltoquet": {
    scene: "Petit, prétentieux et parfaitement insignifiant, il donne des ordres à tout le monde. Un paltoquet.",
  },
  "Olibrius": {
    scene: "Chapeau melon, chaussettes dépareillées, il fait des discours aux pigeons. Un drôle d'olibrius.",
  },
  "Malotru": {
    scene: "Il mâche la bouche ouverte, coupe la parole et rote à table. Un malotru : un mal élevé.",
  },
  "Goujat": {
    scene: "Il lui a laissé payer l'addition et a passé la soirée à regarder son téléphone. Un goujat : sans aucune délicatesse.",
  },
  "Pignouf": {
    scene: "Il jette ses papiers par terre et parle fort au cinéma. Un pignouf : un rustre.",
  },
  "Sacripant": {
    scene: "« Ah, le petit sacripant ! » Le chenapan qui a mangé tous les gâteaux et nie, la bouche pleine de crème.",
    origine: "Sacripant est un personnage du Roland furieux de l'Arioste.",
  },
  "Bachi-bouzouk": {
    scene: "« Bachi-bouzouk ! » Une insulte rendue célèbre par le capitaine Haddock, le grand ami de Tintin.",
    origine: "À l'origine, les bachi-bouzouks étaient des soldats irréguliers de l'Empire ottoman.",
  },
  "Scélérat": {
    scene: "« Ah, le scélérat ! » Celui qui a commis un crime et n'en a aucun remords.",
  },
  "Jean-foutre": {
    scene: "Il promet tout, ne tient rien, et disparaît au premier problème. Un jean-foutre : à qui on ne peut pas se fier.",
  },
  "Galvaudé": {
    scene: "« Incroyable », « légendaire », « génial » : à force de les coller partout, ces mots sont galvaudés. Ils ne veulent plus rien dire.",
  },
  "Probant": {
    scene: "Trois études, mille patients, des résultats clairs. Les preuves sont probantes : elles convainquent.",
  },
  "Phrénologie": {
    scene: "Au XIXe siècle, des savants palpaient les bosses du crâne pour y lire le génie, la ruse ou le crime. La phrénologie était une fausse science.",
    degainer: "C'est de là que vient « avoir la bosse des maths ».",
  },
  "Épigénétique": {
    scene: "Deux jumeaux ont exactement le même ADN. Pourtant, avec les années, leur santé diverge : le stress, l'alimentation, le sport ont allumé ou éteint certains gènes. C'est l'épigénétique.",
  },
  "Commissure": {
    scene: "Au coin de ses lèvres, un léger pli remonte : elle sourit sans le vouloir. La commissure des lèvres la trahit.",
  },
  "Gastrolâtrie": {
    scene: "Il planifie son week-end autour d'un seul restaurant et parle de son dessert comme d'une révélation. C'est la gastrolâtrie : le culte du ventre.",
  },
  "Acuité": {
    scene: "L'aigle repère un lapin à un kilomètre. Et le détective remarque le détail que personne n'a vu. Une acuité impressionnante : un sens, un esprit d'une finesse aiguë.",
  },
  "S'arroger": {
    scene: "Personne ne l'a élu, personne ne l'a nommé. Il s'est arrogé le droit de décider pour tout le monde.",
  },
  "Abscons": {
    scene: "Un mode d'emploi traduit trois fois, un contrat écrit pour ne pas être compris. Un texte abscons : obscur.",
  },
  "Décorum": {
    scene: "Les tapis rouges, les uniformes, les discours, les petits fours. Tout le décorum d'une cérémonie officielle, parfois plus impressionnant que ce qu'on célèbre.",
  },
  "Sylvothérapie": {
    scene: "Une heure en forêt, les mains sur l'écorce d'un chêne, à respirer lentement. La sylvothérapie promet du calme au contact des arbres.",
  },
  "Adage": {
    scene: "« Comme dit l'adage, qui va lentement va sûrement. » Une vieille formule de sagesse, transmise de génération en génération.",
  },
  "Pampre": {
    scene: "Sous la tonnelle, les rameaux de vigne chargés de feuilles et de grappes dorées. Ce sont les pampres.",
  },
  "Lutin": {
    scene: "Dans les contes, un petit génie espiègle qui cache tes clés et noue les crins des chevaux la nuit. C'est un lutin.",
    aussi: "Comme adjectif, lutin veut dire malicieux et vif : « un air lutin ».",
  },
  "Langes": {
    scene: "Autrefois, on enveloppait les nouveau-nés serrés dans des linges, de la tête aux pieds. Les langes.",
    degainer: "« Dans les langes » : à ses tout débuts.",
  },
  "Rusticité": {
    scene: "Une table en bois brut, un pain de campagne, des manières franches et un peu rudes. Le charme de la rusticité.",
  },
  "Teiller": {
    scene: "Dans les fermes d'autrefois, on battait les tiges de lin pour en détacher la fibre, qui deviendrait du fil. On teillait le lin.",
  },
  "Purpurin": {
    scene: "En septembre, les grappes purpurines pendent sous les feuilles de vigne : d'un rouge pourpre, profond.",
  },
  "Lustre": {
    scene: "Le grand chandelier de cristal au plafond du salon, c'est un lustre. Et l'éclat d'un meuble bien ciré, c'est aussi son lustre.",
    aussi: "Un lustre, c'est enfin une période de cinq ans : « depuis des lustres », depuis très longtemps.",
  },
  "Plantureux": {
    scene: "Un repas plantureux, une récolte plantureuse : de l'abondance, à profusion.",
  },
  "Capucinade": {
    scene: "« Il faut être sage, mes enfants, et obéir à vos parents… » Un sermon plat, prévisible, sans aucune étincelle. Une capucinade.",
  },
  "Bistre": {
    scene: "Un brun noirâtre, la couleur de la suie. Après un été au soleil, le marin a le teint bistre.",
  },
  "Damné": {
    scene: "Pour les croyants, le damné est condamné à l'enfer pour l'éternité. Et dans la bouche de ta grand-mère : « Cette damnée machine ne marche jamais ! »",
  },
  "Baraka": {
    scene: "Trois fois, il a échappé de justesse à l'accident. Il a la baraka : une chance qui le protège.",
    origine: "De l'arabe : la bénédiction.",
  },
  "Neuvaine": {
    scene: "Neuf jours de suite, la même prière, pour demander une guérison, un miracle. C'est une neuvaine.",
  },
  "Serein": {
    scene: "Après une belle journée d'été, au coucher du soleil, une humidité fine tombe sur le jardin. « Rentrons, voilà le serein. »",
    aussi: "Comme adjectif, serein veut dire calme, paisible : « un ciel serein ».",
  },
  "Tonique": {
    scene: "Une douche froide, un air de montagne, une musique entraînante : tout ce qui réveille et fortifie est tonique.",
    degainer: "Balzac le dit d'une passion : même la haine peut être un tonique.",
  },
  "Tracassier": {
    scene: "Il vérifie à quelle heure tu arrives, combien de temps dure ta pause, si ton bureau est bien rangé. Un chef tracassier : qui embête pour des riens.",
  },
  "Opiniâtre": {
    scene: "Elle a recommencé son examen quatre fois, et l'a réussi la cinquième. Opiniâtre : elle ne lâche jamais.",
    aussi: "Une toux opiniâtre, elle, refuse de partir.",
  },
  "Quinte": {
    scene: "En plein concert, un spectateur est pris d'une toux violente, interminable, qu'il n'arrive pas à arrêter. Une quinte de toux.",
  },
  "Trappiste": {
    scene: "Lever à trois heures, silence presque total, travail des champs et prière. Les moines trappistes mènent une vie d'une grande austérité.",
    aussi: "Ils sont aussi connus pour leurs bières et leurs fromages.",
  },
  "Gaillardement": {
    scene: "À quatre-vingts ans, il gravit la colline gaillardement, en sifflotant, devant les jeunes essoufflés.",
  },
  "Endimanché": {
    scene: "Costume trop serré, chaussures cirées, cheveux plaqués : le petit garçon se tient raide à la communion de sa cousine. Il est endimanché.",
  },
  "Réprimer": {
    scene: "Pendant l'enterrement, il sent un fou rire monter. Il serre les lèvres, il le réprime.",
    aussi: "Réprimer une révolte, c'est l'étouffer par la force.",
  },
  "Effarouché": {
    scene: "Le faon lève la tête au moindre bruit, prêt à bondir dans les fourrés. Il est effarouché.",
  },
  "Ménétrier": {
    scene: "Aux noces du village, sur une estrade de fortune, le violoneux fait danser tout le monde jusqu'à l'aube. C'est le ménétrier.",
  },
  "Grimaud": {
    scene: "Un vieux mot pour un air chagrin, renfrogné, maussade. Autrefois, on traitait aussi de grimaud un mauvais écrivain.",
  },
  "Racornir": {
    scene: "Le cuir oublié au soleil se dessèche et se ratatine. La vie a racorni son cœur, comme de la corne.",
  },
  "Morceler": {
    scene: "À chaque héritage, le grand domaine est partagé entre les enfants, puis les petits-enfants. Il a été morcelé en petites parcelles.",
  },
  "Abolir": {
    scene: "Une loi votée, et l'esclavage n'existe plus aux yeux du droit. On l'a aboli.",
  },
  "Dichotomie": {
    scene: "Le corps d'un côté, l'esprit de l'autre. Le bien, le mal. Une dichotomie coupe le monde en deux camps opposés.",
  },
  "Basquine": {
    scene: "Une jupe ample, brodée, qui tournoie dans les danses espagnoles et basques. La basquine.",
  },
  "Lascif": {
    scene: "Une danse lente, des hanches qui ondulent, un regard qui s'attarde. Le mouvement est lascif : il évoque les plaisirs des sens.",
  },
  "Rutilant": {
    scene: "La voiture de collection sort du garage, rouge vif, chromes étincelants. Elle est rutilante.",
  },
  "Argentin": {
    scene: "Un rire clair et pur, comme une cuillère d'argent contre un verre de cristal. Un rire argentin.",
    piege: "Rien à voir avec l'Argentine, même si le mot argentin désigne aussi ses habitants.",
  },
  "Guttural": {
    scene: "Une voix qui vient du fond de la gorge, grave et rauque, comme un grondement. Une voix gutturale.",
  },
  "Pervenche": {
    scene: "Au printemps, dans les sous-bois, de petites fleurs bleu-mauve tapissent le sol. Ce sont des pervenches.",
    aussi: "Et les yeux pervenche ont cette couleur douce.",
  },
  "Râle": {
    scene: "Dans la chambre silencieuse, un souffle rauque, lent, qui s'arrête parfois. Le râle des derniers instants.",
    aussi: "Le râle est aussi un oiseau des marais.",
  },
  "Ondine": {
    scene: "Dans les légendes germaniques, une nymphe aux longs cheveux vit au fond des lacs et attire les chevaliers. C'est l'ondine.",
  },
  "Sylphide": {
    scene: "Un génie féminin de l'air, léger comme une brume. Et la danseuse étoile qui semble flotter au-dessus de la scène : une sylphide.",
  },
  "Vaudeville": {
    scene: "Un amant caché dans le placard, un mari qui rentre plus tôt, une porte qui claque, un quiproquo de plus. C'est un vaudeville.",
  },
  "Voltiger": {
    scene: "Un papillon voltige de fleur en fleur sans jamais se poser vraiment. Et les feuilles mortes voltigent dans le vent d'automne.",
  },
  "Paillardise": {
    scene: "Les chansons de fin de banquet, grivoises et joyeuses, qu'on chante en tapant sur la table. La paillardise.",
  },
  "Dialectique": {
    scene: "Une idée, puis son contraire, puis de leur choc naît une troisième idée, plus riche. C'est la dialectique : l'art de penser en confrontant les opposés.",
  },
  "Mouvoir": {
    scene: "Le vent meut les ailes du moulin. Et dans un roman, ce sont les passions qui meuvent les personnages : elles les font agir.",
  },
  "Dandy": {
    scene: "Gilet de soie, canne à pommeau, mot d'esprit toujours prêt. Pour lui, l'élégance n'est pas un détail : c'est un art de vivre. C'est un dandy.",
    origine: "Baudelaire et Oscar Wilde en ont fait une figure littéraire.",
  },
  "Duire": {
    scene: "« Si cela vous duit, monsieur. » Un très vieux mot pour dire « convenir, plaire ».",
  },
  "Inanité": {
    scene: "Trois heures de réunion pour décider de la couleur des trombones. L'inanité de la chose saute aux yeux : vaine, vide, inutile.",
  },
  "Lubie": {
    scene: "Hier, il voulait apprendre le cor de chasse. Aujourd'hui, élever des escargots. Encore une lubie : un caprice soudain.",
  },
  "Méritoire": {
    scene: "Il a appris à lire à soixante-dix ans. C'est méritoire : digne d'éloge.",
  },
  "Dévergondage": {
    scene: "Des nuits de fête, des excès, et plus aucune retenue. Dans les romans moralisateurs, c'est le dévergondage.",
  },
  "Pâture": {
    scene: "Le pré où les vaches broutent, c'est une pâture. Et les livres, pour un esprit curieux, sont une pâture inépuisable.",
    degainer: "« Jeter en pâture » : livrer quelqu'un à la curiosité ou à la méchanceté du public.",
  },
  "Tintamarre": {
    scene: "Les casseroles, les klaxons, les cris, la fanfare qui joue faux. Un tintamarre à rendre fou.",
  },
  "Charivari": {
    scene: "Autrefois, quand un vieux veuf épousait une jeune fille, les villageois venaient faire un vacarme de casseroles sous leurs fenêtres. C'était le charivari.",
  },
  "Orpiment": {
    scene: "Un minéral jaune d'or, éclatant, que les peintres broyaient pour leurs pigments. Mais attention : c'est de l'arsenic.",
  },
  "Pâtre": {
    scene: "Sur la colline, appuyé sur son bâton, il garde son troupeau en jouant de la flûte. Le pâtre des poèmes antiques.",
  },
  "Poindre": {
    scene: "À l'horizon, une lueur pâle : le jour commence à poindre. Et dans ta tête, une idée point doucement.",
  },
  "Essaim": {
    scene: "Un nuage d'abeilles qui bourdonne autour de la reine. Un essaim. Et à la sortie de l'école, un essaim d'enfants s'éparpille dans la rue.",
  },
  "Hypocras": {
    scene: "Au banquet du château, on sert un vin chaud, sucré au miel, parfumé de cannelle et de gingembre. L'hypocras du Moyen Âge.",
  },
  "Bombance": {
    scene: "Le soir de la victoire, toute la troupe fait bombance : un festin, des chants, du vin à volonté.",
  },
  "Éthéré": {
    scene: "Une musique si légère, si pure, qu'elle semble ne pas toucher terre. Éthérée.",
  },
  "Galvanique": {
    scene: "Au XIXe siècle, on parlait de « fluide galvanique » pour l'électricité née d'une réaction chimique, comme dans une pile.",
  },
  "Cicérone": {
    scene: "À Rome, un vieil homme t'emmène dans les ruelles, te raconte chaque fontaine et chaque légende. C'est ton cicérone.",
    origine: "D'après Cicéron, le grand orateur romain : les guides parlaient autant que lui.",
  },
  "Esquisse": {
    scene: "Quelques traits de crayon, rapides, qui donnent déjà l'idée du tableau à venir. C'est l'esquisse.",
  },

  // Série 10
  "Sellier": {
    scene: "Dans son atelier qui sent le cuir, il coud à la main une selle pour un cheval de course, point par point. C'est le sellier.",
    degainer: "Les grandes maisons de luxe sont nées dans des ateliers de selliers.",
  },
  "Sédition": {
    scene: "Des soldats refusent d'obéir, des tracts appellent à marcher sur le palais. La ville est au bord de la sédition : la révolte contre l'autorité.",
  },
  "Ode": {
    scene: "Un poème qui chante, qui célèbre : une ode à la mer, à l'amitié, à une ville aimée. Ronsard en écrivait à sa belle.",
    degainer: "Avec humour : « Ce plat de pâtes est une ode à la simplicité. »",
  },
  "Abîme": {
    scene: "Au bord de la falaise, tu regardes en bas et tu ne vois pas le fond. Un abîme.",
    aussi: "La « mise en abyme », avec l'ancienne graphie, c'est une image dans l'image : le tableau qui contient un petit tableau, qui contient un tableau encore plus petit…",
  },
  "Rimailleur": {
    scene: "« Mon amour, tu es mon toujours, comme un tambour qui fait des tours. » Il aligne les rimes sans aucun talent. C'est un rimailleur.",
  },
  "Auvent": {
    scene: "La pluie se met à tomber : tout le monde se serre sous le petit toit au-dessus de la porte de la boulangerie. Sous l'auvent.",
  },
  "Pochade": {
    scene: "Quelques coups de pinceau rapides, au bord de la Seine, en une heure, pour saisir la lumière. Une pochade.",
    aussi: "En littérature, une pochade est une œuvre légère, écrite vite, pour s'amuser.",
  },
  "Fourbu": {
    scene: "Après la randonnée de vingt kilomètres, il s'effondre sur le canapé, les jambes en coton. Il est fourbu.",
  },
  "Ténuité": {
    scene: "Un fil de soie d'araignée, à peine visible dans la lumière du matin. Sa ténuité est stupéfiante.",
  },
  "Frai": {
    scene: "Au printemps, les saumons remontent la rivière pour pondre. C'est le temps du frai.",
  },
  "Cavatine": {
    scene: "À l'opéra, l'héroïne s'avance seule sur scène et chante un air court, tendre, qui fait frissonner la salle. Une cavatine.",
  },
  "Schlague": {
    scene: "Dans les vieilles armées, le soldat qui désobéissait recevait des coups de baguette. La schlague. Et « vivre sous la schlague », c'est subir une discipline brutale.",
  },
  "Heiduque": {
    scene: "Dans les grandes maisons du XVIIIe siècle, un laquais habillé à la hongroise, avec moustache et dolman brodé : le heiduque.",
  },
  "Encan": {
    scene: "Les meubles du château vendus un par un au plus offrant, sous le marteau du commissaire-priseur. Tout est à l'encan.",
    degainer: "« Mettre à l'encan » : vendre au plus offrant, y compris ce qui ne devrait pas se vendre (son honneur, sa conscience).",
  },
  "Désargenté": {
    scene: "Un nom à rallonge, un château qui tombe en ruine, et plus un sou en poche. Le jeune aristocrate désargenté.",
  },
  "Égrapper": {
    scene: "Pendant les vendanges, on détache les grains de raisin de leur rafle avant de les presser. On les égrappe.",
  },
  "Chansonnier": {
    scene: "Sur la scène d'un petit cabaret, il chante l'actualité de la semaine en se moquant des puissants. C'est un chansonnier.",
  },
  "S'épancher": {
    scene: "Après minuit, autour d'une tasse de thé, elle s'épanche : tout ce qu'elle gardait depuis des mois sort enfin.",
  },
  "Outrager": {
    scene: "Insulter un juge en pleine audience, cracher sur un monument aux morts. Ce n'est pas une offense, c'est un outrage.",
  },
  "Complaisamment": {
    scene: "Il raconte complaisamment ses exploits de jeunesse, en s'écoutant parler, ravi de lui-même.",
  },
  "Réséda": {
    scene: "Dans le jardin de la grand-mère, de petites fleurs discrètes qui embaument tout le soir. Le réséda.",
  },
  "Ottomane": {
    scene: "Dans le salon oriental, un canapé bas et profond, couvert de coussins brodés, sur lequel on s'allonge pour fumer le narghilé. Une ottomane.",
  },
  "Insidieusement": {
    scene: "Le doute s'est installé insidieusement : une petite remarque, puis une autre, et un jour tu ne fais plus confiance à personne.",
  },
  "Airain": {
    scene: "Les cloches, les statues antiques, les canons d'autrefois : de l'airain, l'ancien nom du bronze.",
    degainer: "« Un cœur d'airain » : un cœur dur, que rien ne touche.",
  },
  "Boudoir": {
    scene: "Au XVIIIe siècle, un petit salon intime, tendu de soie rose, où une dame recevait ses amis proches. Le boudoir.",
    origine: "De « bouder » : c'est là qu'on allait se retirer quand on boudait.",
  },
  "Aiguillon": {
    scene: "Le bouvier pique ses bœufs avec un bâton à pointe pour les faire avancer. Et l'aiguillon de la jalousie pousse à faire des folies.",
  },
  "Flegmatique": {
    scene: "La maison est en feu, l'alarme hurle, et lui termine tranquillement sa tasse de thé. Il est flegmatique.",
  },
  "Perfidie": {
    scene: "Il l'embrasse sur la joue en public, et l'a dénoncée la veille au patron. Quelle perfidie !",
  },
  "Cou-de-pied": {
    scene: "La danseuse tend le pied, et la partie bombée sur le dessus forme une courbe parfaite. C'est le cou-de-pied.",
    piege: "Rien à voir avec un coup de pied !",
  },
  "Ménechme": {
    scene: "Dans la rue, tu croises ton propre visage : même nez, même sourire, même démarche. Ton ménechme : ton sosie parfait.",
    origine: "D'après « Les Ménechmes », une comédie de Plaute sur deux jumeaux qu'on confond.",
  },
  "Rançonner": {
    scene: "Les brigands arrêtent la diligence et exigent de l'or pour laisser repartir les voyageurs. Ils les rançonnent.",
  },
  "Relater": {
    scene: "Le journaliste relate les faits un par un, dans l'ordre, sans rien oublier.",
  },
  "Tiquer": {
    scene: "Quand le vendeur a annoncé le prix, il a tiqué : un petit mouvement de sourcil, à peine visible.",
  },
  "Fricassée": {
    scene: "Des morceaux de poulet qui mijotent dans une sauce crémeuse aux champignons, comme chez la grand-mère. Une fricassée.",
  },
  "Receleur": {
    scene: "Dans une arrière-boutique, il achète les bijoux volés à moitié prix et les revend plus loin. C'est le receleur.",
  },
  "Componction": {
    scene: "Les mains jointes, la tête baissée, la voix grave : il prend un air de componction pour faire la morale, mais personne n'y croit.",
  },
  "Fortin": {
    scene: "Au bord du désert, un petit fort de pierre avec une poignée de soldats qui guettent l'horizon. Un fortin.",
  },
  "Impie": {
    scene: "Pour les dévots, celui qui se moque de Dieu, rit pendant la messe et mange gras le vendredi est un impie.",
  },
  "Homélie": {
    scene: "À la messe, après la lecture, le prêtre parle aux fidèles : c'est l'homélie.",
    degainer: "Au figuré, une homélie est un long sermon moralisateur : « Épargne-moi ton homélie. »",
  },
  "Anthropophage": {
    scene: "Dans les vieux récits d'explorateurs, les naufragés redoutaient les peuples anthropophages : mangeurs de chair humaine.",
  },
  "Janissaire": {
    scene: "L'infanterie d'élite de l'Empire ottoman, redoutée dans toute l'Europe, avec ses grands bonnets blancs. Les janissaires.",
  },
  "Supplétif": {
    scene: "L'armée régulière ne suffit plus : on recrute des troupes supplétives, qui viennent en renfort.",
  },
  "Intestin": {
    scene: "Comme adjectif, intestin veut dire « à l'intérieur ». Des guerres intestines déchirent un pays de l'intérieur.",
  },
  "Cocagne": {
    scene: "Un pays imaginaire où les rivières sont de vin, où les maisons sont en gâteau et où il suffit d'ouvrir la bouche pour qu'une alouette rôtie y tombe. Le pays de Cocagne.",
    aussi: "Le mât de cocagne est un poteau glissant au sommet duquel on accroche des prix à décrocher.",
  },
  "Gondolier": {
    scene: "À Venise, debout à l'arrière de sa gondole noire, il manie sa longue rame en chantant. Le gondolier.",
  },
  "Avanie": {
    scene: "Insulté devant tout le monde, renvoyé sans un merci, moqué dans le journal. Il a subi avanie sur avanie.",
  },
  "Éraillé": {
    scene: "Après le concert, il a hurlé toute la nuit : le lendemain, sa voix est éraillée, cassée, rauque.",
  },
  "Credo": {
    scene: "« Ne jamais remettre au lendemain ce qu'on peut faire le jour même. » C'est son credo : le principe auquel il croit.",
    origine: "Du latin « je crois », le premier mot de la prière chrétienne.",
  },
  "Exhortation": {
    scene: "« Levez-vous ! Battez-vous ! N'abandonnez jamais ! » Le discours de l'entraîneur à la mi-temps est une exhortation.",
  },
  "Épistémologique": {
    scene: "« Comment savons-nous ce que nous savons ? Qu'est-ce qu'une preuve ? » Ce sont des questions épistémologiques.",
  },
  "Productiviste": {
    scene: "Produire plus, plus vite, toujours plus, comme si c'était un but en soi. Une logique productiviste.",
  },
  "Antiroman": {
    scene: "Pas d'intrigue, pas de héros, pas de fin : un livre qui refuse toutes les règles du roman. Un antiroman.",
  },
  "Métaroman": {
    scene: "Le narrateur s'adresse à toi, le lecteur, et commente le livre que tu es en train de lire. Calvino l'a fait dans « Si par une nuit d'hiver un voyageur ». C'est un métaroman.",
  },
  "Démentir": {
    scene: "Le lendemain de la rumeur, le ministre publie un communiqué : « C'est faux. » Il dément.",
  },
  "Polyphonique": {
    scene: "Un roman où chaque chapitre est raconté par un personnage différent, avec sa voix, sa vérité. Un roman polyphonique.",
  },
  "Rabelaisien": {
    scene: "Des banquets énormes, des rires gras, des mots inventés, une joie de vivre débordante. Un esprit rabelaisien.",
  },
  "Ménippée": {
    scene: "Un mélange de prose et de vers, de sérieux et de bouffonnerie, pour se moquer des puissants. La satire ménippée.",
  },
  "Anglophilie": {
    scene: "Thé à cinq heures, humour pince-sans-rire et pluie adorée. Son anglophilie ne connaît pas de limites.",
  },
  "Picaresque": {
    scene: "Un jeune vagabond rusé, sans un sou, qui traverse le pays de maître en maître, en survivant grâce à ses tours. Le roman picaresque est né en Espagne.",
  },
  "Paraphraser": {
    scene: "Au lieu de donner son avis, il répète la question de l'examen avec d'autres mots, en plus long. Il paraphrase.",
  },
  "Effusion": {
    scene: "À l'aéroport, des embrassades, des larmes, des cris de joie : des effusions de retrouvailles.",
    aussi: "« Sans effusion de sang » : sans qu'une goutte de sang soit versée.",
  },
  "Maestria": {
    scene: "Le pianiste joue sans partition, les mains volent sur le clavier. Quelle maestria !",
  },
  "Caracoler": {
    scene: "Le cavalier fait tourner son cheval en petits cercles devant la foule, pour le plaisir de se montrer. Il caracole.",
    degainer: "« Caracoler en tête des sondages » : être loin devant, avec aisance.",
  },
  "Apologue": {
    scene: "Le lièvre trop sûr de lui, la tortue qui avance sans s'arrêter. Une petite histoire, une grande leçon : c'est un apologue.",
  },
  "Irréfutable": {
    scene: "Une vidéo, trois témoins, ses empreintes partout. La preuve est irréfutable.",
  },
  "Sérénissime": {
    scene: "Venise, ses canaux, ses palais et ses doges, s'appelait autrefois la Sérénissime République.",
  },
  "Péremptoire": {
    scene: "« C'est comme ça, et pas autrement. » Un ton péremptoire, qui n'admet aucune réponse.",
  },
  "Arithmomanie": {
    scene: "Il compte les marches de chaque escalier, les fenêtres de chaque immeuble, les carreaux de chaque sol. C'est de l'arithmomanie : le besoin de tout compter.",
  },
  "Feindre": {
    scene: "Elle feint la surprise devant le cadeau, alors qu'elle l'a trouvé dans le placard la semaine dernière.",
  },
  "Copernicien": {
    scene: "Pendant des siècles, la Terre était au centre. Copernic y a mis le Soleil. Une révolution copernicienne, c'est un renversement complet du point de vue.",
  },
  "Ecclésiastique": {
    scene: "Prêtres, évêques, moines : ce sont des ecclésiastiques, des membres du clergé.",
  },
  "Eudémonisme": {
    scene: "Le but de la vie ? Être heureux, et tout le reste en découle. C'est l'eudémonisme.",
    origine: "Du grec « eudaimonia », le bonheur.",
  },
  "Bourru": {
    scene: "Il grogne, il ne dit jamais merci, mais il est le premier à venir réparer ta voiture un dimanche. Bourru, mais en or.",
  },
  "Avaliser": {
    scene: "Le projet était prêt depuis des mois. Il ne manquait que la signature du directeur pour l'avaliser : le valider officiellement.",
  },
  "Sociobiologie": {
    scene: "Pourquoi les fourmis se sacrifient pour la colonie ? Pourquoi les singes se toilettent ? La sociobiologie cherche les racines biologiques des comportements sociaux.",
  },
  "Typologie": {
    scene: "Le gros dormeur, le lève-tôt, l'insomniaque : une typologie des dormeurs, un classement par types.",
  },
  "Asocialité": {
    scene: "Il ne répond pas aux invitations, ne salue pas ses voisins, fuit toute conversation. Une asocialité assumée.",
  },
  "Infinitésimal": {
    scene: "Une goutte d'encre dans l'océan. Une différence infinitésimale : infiniment petite.",
  },
  "Dilettante": {
    scene: "Un peu de piano, un peu de peinture, un peu de poterie, et tout ça pour le plaisir, sans jamais se prendre au sérieux. Un dilettante.",
  },
  "Polygraphe": {
    scene: "Des romans, des essais, des articles sur la cuisine, l'histoire et les étoiles. Il écrit sur tout : c'est un polygraphe.",
  },
  "Paradigme": {
    scene: "Pendant des siècles, on pensait que la Terre était plate. Puis le modèle a changé, et toute la pensée a basculé. Un changement de paradigme.",
  },
  "Protéiforme": {
    scene: "Musicien, peintre, cuisinier, acteur : un artiste protéiforme, qui change sans cesse de forme.",
    origine: "Protée, dieu marin grec, se transformait en lion, en serpent, en eau pour échapper à ceux qui voulaient l'interroger.",
  },
  "Synoptique": {
    scene: "Un grand tableau qui montre toutes les étapes du projet d'un seul coup d'œil. Un tableau synoptique.",
  },
  "Limitrophe": {
    scene: "La Belgique, le Luxembourg, l'Allemagne, la Suisse, l'Italie, l'Espagne… Les pays limitrophes de la France touchent sa frontière.",
  },
  "Pulvisculaire": {
    scene: "Un bonheur fait de mille petites choses : une odeur, un rayon de soleil, un mot gentil. Un bonheur pulvisculaire, en fine poussière.",
  },
  "Hypermétrope": {
    scene: "Il lit les panneaux au loin sans problème, mais tient le menu à bout de bras. Il est hypermétrope.",
  },
  "Gemme": {
    scene: "Rubis, saphir, émeraude : des gemmes, des pierres précieuses.",
    aussi: "Le sel gemme, lui, est extrait des mines, et non de la mer.",
  },
  "Crible": {
    scene: "Au jardin, on secoue la terre dans un grand tamis pour en retirer les cailloux. Le crible.",
    degainer: "« Passer au crible » : examiner dans les moindres détails.",
  },
  "Indocile": {
    scene: "Le cheval refuse la selle, se cabre, mord. Il est indocile : il n'obéit pas.",
  },
  "Choyer": {
    scene: "Couvertures chaudes, soupe maison, petits mots tendres : sa grand-mère la choie quand elle est malade.",
  },
  "Vortex": {
    scene: "L'eau qui tourbillonne en descendant dans le lavabo. Et sur les réseaux, un vortex de vidéos qui t'aspire pendant des heures.",
  },
  "Indiciaire": {
    scene: "Le détective remonte au coupable à partir d'un mégot, d'une trace de boue, d'un mot de travers. Une méthode indiciaire : fondée sur des indices.",
  },
  "Sémiotique": {
    scene: "Pourquoi le rouge veut dire « stop » ? Pourquoi une colombe veut dire « paix » ? La sémiotique étudie les signes et leur sens.",
  },
  "Superfétatoire": {
    scene: "Après trois explications claires, une quatrième serait superfétatoire : inutile, en trop.",
  },
  "Compacité": {
    scene: "Une boule de neige bien tassée, qui ne s'effrite pas. Sa compacité la rend redoutable.",
  },
  "Missel": {
    scene: "À la messe, la grand-mère ouvre un petit livre usé aux pages dorées, où sont écrites toutes les prières. Son missel.",
  },
  "Marâtre": {
    scene: "Dans les contes, la nouvelle femme du père qui maltraite Cendrillon : la marâtre.",
  },
  "Intrication": {
    scene: "Des fils emmêlés si serrés qu'on ne sait plus où commence l'un et où finit l'autre. Une intrication.",
    aussi: "En physique quantique, deux particules intriquées restent liées, même à des années-lumière l'une de l'autre.",
  },
  "Prosaïsme": {
    scene: "Il lui offre des fleurs et un poème… et elle répond : « Tu as pensé à acheter du pain ? » Le prosaïsme de la vie quotidienne.",
  },
  "Livide": {
    scene: "En apprenant la nouvelle, il devient livide : d'une pâleur grise, presque bleutée.",
  },
  "Égotisme": {
    scene: "Il ne parle que de lui, analyse chacune de ses émotions, et s'étonne que les autres ne s'y intéressent pas autant. L'égotisme : le culte de soi.",
    origine: "Stendhal a adopté le mot pour ses « Souvenirs d'égotisme ».",
  },
  "Mesquinerie": {
    scene: "Il compte au centime près qui a bu combien de bières pour partager l'addition. Quelle mesquinerie !",
  },
  "Snob": {
    scene: "Il ne boit que du café d'Éthiopie, n'écoute que des vinyles et lève les yeux au ciel quand tu cites une chanson connue. Il est snob.",
  },
  "Centrifuge": {
    scene: "Le manège tourne de plus en plus vite, et tu te sens plaqué contre la paroi. C'est la force centrifuge, qui pousse loin du centre.",
  },

  // Série 11
  "Affleurer": {
    scene: "À marée basse, des rochers affleurent à la surface de l'eau. Et dans un roman, une tristesse affleure sous chaque phrase drôle : elle apparaît à peine, à fleur.",
  },
  "Sulfureux": {
    scene: "Une odeur d'œuf pourri près des sources volcaniques : c'est le soufre. Et un écrivain sulfureux sent le soufre lui aussi : il fait scandale.",
  },
  "Pathos": {
    scene: "Violons, larmes, ralenti, enfant perdu sous la pluie : le film en fait trop. Trop de pathos, tout ce qui cherche à émouvoir, jusqu'à l'excès.",
  },
  "Punctiforme": {
    scene: "Vue de très loin, une étoile n'a pas de taille : c'est juste un point lumineux. Une source punctiforme.",
  },
  "Canonique": {
    scene: "La recette de la vraie carbonara, sans crème, celle qui fait référence : la version canonique.",
    aussi: "En religion, le droit canonique est celui de l'Église. Et « l'âge canonique », c'est un âge respectable.",
  },
  "Immédiateté": {
    scene: "Un message envoyé, une réponse attendue dans la seconde, une vidéo qui démarre sans attendre. Nous vivons dans l'immédiateté : sans délai, sans intermédiaire.",
  },
  "S'estomper": {
    scene: "Les années passent, et le visage de ce premier amour s'estompe : les contours deviennent flous, comme une photo au soleil.",
  },
  "Entropie": {
    scene: "Ta chambre se met en désordre toute seule. Ton café refroidit tout seul. Jamais l'inverse. C'est l'entropie : la tendance de tout à se défaire.",
  },
  "Équidistant": {
    scene: "Pour que personne ne fasse plus de route que l'autre, ils choisissent un village pile au milieu, équidistant de leurs deux villes.",
  },
  "Patrouiller": {
    scene: "Comme verbe ancien, patrouiller voulait dire tripoter sans précaution : « Ne patrouille pas les pêches, tu vas les abîmer ! »",
    aussi: "Aujourd'hui, une patrouille fait des rondes pour surveiller : les soldats patrouillent dans les rues.",
  },
  "Ampoulé": {
    scene: "« En cette aube radieuse de notre glorieuse entreprise commune… » pour annoncer la réunion de lundi. Le style est ampoulé : gonflé comme une ampoule.",
  },
  "Corrélatif": {
    scene: "La chaleur monte, et les ventes de glaces montent avec. Les deux vont de pair : elles sont corrélatives.",
  },
  "Transversal": {
    scene: "Savoir parler en public, s'organiser, travailler en équipe : ça sert dans tous les métiers. Ce sont des compétences transversales.",
  },
  "Contingent": {
    scene: "Chaque région a reçu son contingent de vaccins : sa part, son nombre.",
    aussi: "Comme adjectif, contingent veut dire « qui aurait pu ne pas arriver », comme la contingence.",
  },
  "Iconographique": {
    scene: "Pour le livre, elle a cherché pendant des mois les tableaux, les gravures et les photos d'époque. Un énorme travail iconographique.",
  },
  "Abasourdi": {
    scene: "Il a gagné au loto. Il fixe le ticket, puis l'écran, puis le ticket. Il est abasourdi, comme assommé.",
  },
  "Radiesthésiste": {
    scene: "Un pendule au bout des doigts, il arpente le champ en disant qu'il va trouver l'eau sous la terre. C'est un radiesthésiste.",
    piege: "Aucune étude sérieuse n'a jamais confirmé ses pouvoirs.",
  },
  "Étatiste": {
    scene: "Les trains, l'énergie, la santé : pour l'étatiste, l'État doit tout gérer lui-même. Un mot de science politique, qui décrit une doctrine.",
  },
  "Vivandière": {
    scene: "Sur les champs de bataille de Napoléon, une femme suivait la troupe avec son tonnelet d'eau-de-vie et son panier de pain. La vivandière.",
  },
  "Trépidation": {
    scene: "Le métro qui vibre sous tes pieds, la ville qui ne dort jamais, la vie à cent à l'heure. La trépidation.",
  },
  "Stridence": {
    scene: "Le cri d'une alarme, une craie sur le tableau, un sifflet d'arbitre dans l'oreille. Une stridence qui transperce.",
  },
  "Impondérable": {
    scene: "Tout était prévu : le vol, l'hôtel, les visites. Puis une grève, un volcan, une valise perdue. Les impondérables.",
  },
  "Soutane": {
    scene: "Une longue robe noire boutonnée du col jusqu'aux pieds, que portaient les prêtres. La soutane.",
  },
  "Hypergamie": {
    scene: "Dans les romans de Balzac, l'ambitieux épouse une héritière plus riche et mieux née que lui. Un mariage d'ascension sociale : l'hypergamie.",
  },
  "Tyranneau": {
    scene: "Chef du club de pétanque, il fait la loi, distribue les punitions et adore donner des ordres. Un tyranneau : un petit tyran sur un petit royaume.",
  },
  "Jacobin": {
    scene: "En 1789, dans un ancien couvent de moines jacobins à Paris, des révolutionnaires se réunissent. Ils veulent une République forte et centralisée. Ce sont les Jacobins.",
    aussi: "Aujourd'hui, on dit « jacobin » de quelqu'un qui préfère que tout soit décidé depuis Paris.",
  },
  "Zélé": {
    scene: "Le stagiaire arrive à 7 heures, repart à 22 heures, et propose de laver la voiture du patron. Il est zélé : peut-être un peu trop.",
  },
  "Imminent": {
    scene: "Le ciel devient noir, le vent se lève, les premières gouttes tombent. L'orage est imminent.",
    piege: "Ne pas confondre avec « éminent » (remarquable).",
  },
  "Retors": {
    scene: "Il te sourit, te fait signer, et tu découvres trois mois plus tard la petite clause qui te coûte cher. Un homme d'affaires retors.",
  },
  "Cataclysme": {
    scene: "Un séisme, un raz-de-marée, une ville rasée en quelques minutes. Un cataclysme.",
    degainer: "Avec humour : « La disparition de ma tasse préférée : un cataclysme. »",
  },
  "Omnipotence": {
    scene: "Il contrôle la télé, les juges, l'armée. Son omnipotence fait peur : la toute-puissance.",
  },
  "Démiurge": {
    scene: "Chez Platon, un artisan divin façonne le monde à partir du chaos. Le démiurge.",
    aussi: "Aujourd'hui, un architecte qui dessine une ville entière ou un romancier qui crée tout un univers est un démiurge.",
  },
  "Remontrance": {
    scene: "« Tu rentres trop tard, tu ne ranges rien, tu ne m'écoutes jamais… » Chaque soir, les mêmes remontrances.",
  },
  "Fastueux": {
    scene: "Des lustres de cristal, une fontaine de champagne, des musiciens en habit. Un mariage fastueux.",
  },
  "Déclamatoire": {
    scene: "Il parle de son chat comme on lit une tragédie de Racine, la main sur le cœur. Un ton déclamatoire.",
  },
  "Ossianique": {
    scene: "Des landes écossaises noyées de brume, des héros morts au combat, des bardes qui pleurent. Un paysage ossianique.",
    origine: "D'après Ossian, un barde légendaire dont un poète du XVIIIe siècle prétendait avoir retrouvé les chants : Napoléon en raffolait.",
  },
  "Giroflée": {
    scene: "Sur les vieux murs, des fleurs jaunes et pourpres au parfum doux de miel. Les giroflées.",
    degainer: "« Une giroflée à cinq feuilles » : une gifle, la main laissant cinq doigts sur la joue.",
  },
  "Méandre": {
    scene: "Vue d'avion, la rivière dessine des boucles qui reviennent sur elles-mêmes. Ce sont des méandres.",
    aussi: "Au figuré, les méandres de l'administration sont ses détours interminables.",
  },
  "Triptyque": {
    scene: "Dans l'église, un tableau en trois panneaux : le centre, et deux volets qu'on peut refermer. Un triptyque.",
  },
  "Apothéose": {
    scene: "Le feu d'artifice monte, monte, et la dernière gerbe illumine tout le ciel. C'est l'apothéose.",
    origine: "À l'origine, l'élévation d'un héros ou d'un empereur au rang des dieux.",
  },
  "Enchevêtrement": {
    scene: "Les câbles derrière la télé : on ne sait plus lequel va où. Un enchevêtrement.",
  },
  "Tamiser": {
    scene: "Le pâtissier fait passer la farine au tamis. Et un abat-jour tamise la lumière : il l'adoucit.",
  },
  "Chaland": {
    scene: "Sur le canal, un bateau plat et lourd, chargé de sable, avance lentement. Un chaland.",
    aussi: "Autrefois, le chaland était aussi le client d'une boutique, d'où « achalandé ».",
  },
  "Pommadé": {
    scene: "Des cheveux plaqués et brillants comme dans les films des années 30. Il est pommadé.",
    aussi: "Au figuré : affecté, trop soigné pour être sincère.",
  },
  "Spectral": {
    scene: "Dans le brouillard, une silhouette pâle, floue, qui semble flotter. Une apparition spectrale.",
  },
  "Édulcoré": {
    scene: "Le conte original finissait très mal. La version pour enfants est édulcorée : adoucie au point de perdre sa force.",
  },
  "Tare": {
    scene: "Le menteur, le colérique, le paresseux : chacun a sa tare, son défaut grave.",
    aussi: "Sur une balance, « faire la tare », c'est retirer le poids du récipient.",
  },
  "Mansuétude": {
    scene: "Le juge aurait pu être sévère. Il a choisi la douceur, l'indulgence. Il a fait preuve de mansuétude.",
  },
  "Déréliction": {
    scene: "Seul, sans personne vers qui se tourner, avec le sentiment que même le ciel l'a oublié. La déréliction : un abandon total.",
  },
  "Douairière": {
    scene: "Une vieille dame très digne, avec perles et canne, qui règne sur le salon familial. La douairière.",
  },
  "Se draper": {
    scene: "Elle se drape dans un grand châle de soie. Et lui, accusé, se drape dans sa dignité : il prend un air noble pour ne pas répondre.",
  },
  "Objecter": {
    scene: "« C'est une super idée ! — Je peux objecter une chose ? On n'a pas d'argent. » Objecter, c'est opposer un argument.",
  },
  "Condescendance": {
    scene: "« C'est mignon, ce que tu fais. » Un sourire, une petite tape sur l'épaule, et le message est clair : il se croit au-dessus. Quelle condescendance !",
  },
  "Convexe": {
    scene: "Le dos d'une cuillère, bombé vers toi. Il est convexe. Le creux, de l'autre côté, est concave.",
  },
  "Enserrer": {
    scene: "Le lierre enserre le vieux chêne, de plus en plus fort, année après année.",
  },
  "Fourrager": {
    scene: "Elle fourrage dans son sac à la recherche de ses clés : tout sort, rien ne se trouve.",
  },
  "Érudit": {
    scene: "Il cite de mémoire Homère, Montaigne et un traité chinois du IVe siècle. Un érudit : son savoir est immense, nourri de lectures.",
  },
  "Enluminé": {
    scene: "Dans le vieux livre d'heures, chaque première lettre est peinte d'or et de bleu, entourée de fleurs et de petits personnages. Un manuscrit enluminé.",
  },
  "Zoomorphe": {
    scene: "Des cruches en forme de chouette, des chapiteaux sculptés de lions, des nuages qui ressemblent à des chats. Tout ce qui a forme animale est zoomorphe.",
  },
  "Tolstoïen": {
    scene: "Un roman immense, des familles entières, des guerres, et une question morale au cœur de tout. Une fresque tolstoïenne.",
  },
  "Bamboche": {
    scene: "Musique jusqu'à l'aube, bouteilles qui se vident, danses sur les tables. Une nuit de bamboche.",
  },
  "Féodalité": {
    scene: "Le seigneur donne une terre et sa protection ; le vassal lui jure fidélité et le sert à la guerre. Toute une société bâtie ainsi : la féodalité.",
  },
  "Fanfaron": {
    scene: "« Moi, je l'aurais battu les yeux fermés ! » Il bombe le torse, mais il n'a jamais rien fait. Un fanfaron.",
  },
  "Dilapidateur": {
    scene: "Héritier d'une fortune, il a tout dépensé en trois ans : voitures, fêtes, casino. Un dilapidateur.",
  },
  "Gruger": {
    scene: "Un faux artisan, un devis gonflé, un chèque encaissé, et plus de nouvelles. Elle s'est fait gruger.",
  },
  "Hussard": {
    scene: "Des cavaliers rapides au dolman brodé, sabre au clair, qui chargent en tête. Les hussards.",
    degainer: "« À la hussarde » : brutalement, sans délicatesse.",
  },
  "Matrone": {
    scene: "À Rome, la mère de famille respectée qui régnait sur la maison. Aujourd'hui, une femme d'âge mûr, imposante, qui ne se laisse pas faire.",
  },
  "Spéculaire": {
    scene: "Un reflet, un double, une image qui renvoie l'autre comme dans un miroir. Un jeu spéculaire.",
    origine: "Du latin « speculum », le miroir.",
  },
  "Caravansérail": {
    scene: "Sur la route de la soie, une grande auberge fortifiée où les caravanes de chameaux s'arrêtent pour la nuit. Un caravansérail.",
    aussi: "Au figuré, un lieu où se croisent des gens venus de partout.",
  },
  "Contemporanéité": {
    scene: "Molière et Louis XIV vivaient à la même époque : leur contemporanéité explique bien des choses dans ses pièces.",
  },
  "Bougonner": {
    scene: "Il range la vaisselle en marmonnant des reproches entre ses dents. Il bougonne.",
  },
  "Équivoque": {
    scene: "« Je te verrai ce soir. » Une promesse ou une menace ? Le ton est équivoque : il peut s'entendre de deux façons.",
  },
  "Condottiere": {
    scene: "Dans l'Italie de la Renaissance, les villes payaient des chefs de mercenaires pour faire leurs guerres. Les condottieri.",
  },
  "Didactique": {
    scene: "Un livre qui explique, un musée qui enseigne en jouant, un professeur qui veut que tu comprennes. Didactique.",
  },
  "Philistinisme": {
    scene: "« La peinture, ça sert à rien. Les livres, ça sert à rien. » L'indifférence fière à toute forme de culture. Le philistinisme.",
  },
  "Corporéité": {
    scene: "Ton cœur qui bat, tes mains qui ont froid, ta fatigue du soir. Tu n'es pas qu'un esprit : c'est ta corporéité.",
  },
  "Incorruptibilité": {
    scene: "On lui a offert de l'argent, des places, des honneurs. Il a tout refusé. Son incorruptibilité est légendaire.",
    origine: "Robespierre était surnommé « l'Incorruptible ».",
  },
  "Coryphée": {
    scene: "Dans le théâtre grec, devant le chœur, un acteur parle au nom de tous. Le coryphée.",
    aussi: "Au figuré, le meneur d'un groupe, d'un mouvement.",
  },
  "Rigorisme": {
    scene: "Pas de dessert, pas de rire à table, pas de sortie le dimanche : une morale appliquée sans aucune souplesse. Le rigorisme.",
  },
  "Puritanisme": {
    scene: "Un regard sévère sur tous les plaisirs, la danse, le vin, les baisers. Le puritanisme.",
  },
  "Émancipé": {
    scene: "À dix-huit ans, elle a quitté la maison, trouvé un travail, pris son propre appartement. La voilà émancipée : libre de toute tutelle.",
  },
  "Inhérent": {
    scene: "La fatigue fait partie du métier de jeune parent. Elle lui est inhérente : elle en fait partie par nature.",
  },
  "Cancans": {
    scene: "« Tu as vu qui sort avec qui ? » Au marché, sur le palier, à la sortie de l'école : les cancans vont bon train.",
  },
  "Convenances": {
    scene: "Ne pas parler la bouche pleine, ne pas arriver les mains vides, ne pas poser de questions sur le salaire. Les convenances.",
  },
  "Piètre": {
    scene: "Il voulait impressionner au karaoké. Il a chanté faux, oublié les paroles et fait piètre figure.",
  },
  "Promiscuité": {
    scene: "Dans le métro aux heures de pointe, collé contre des inconnus, le nez dans un sac à dos. La promiscuité.",
  },
  "Aseptique": {
    scene: "Au bloc opératoire, tout est stérilisé, sans un seul microbe. Aseptique.",
    aussi: "Au figuré, un bureau aseptique est froid, impersonnel, sans vie.",
  },
  "Impalpable": {
    scene: "Une poussière si fine qu'on ne la sent pas entre les doigts. Une tristesse qu'on ne peut nommer. Impalpables.",
  },
  "Holocauste": {
    scene: "Dans l'Antiquité, un sacrifice où l'animal offert aux dieux était entièrement brûlé.",
    aussi: "Le mot désigne aussi l'extermination des Juifs d'Europe par les nazis ; on emploie aussi le mot hébreu Shoah.",
  },
  "Incongru": {
    scene: "Un éclat de rire pendant un enterrement, un maillot de bain à un entretien d'embauche. Incongru : déplacé.",
  },
  "Misanthropie": {
    scene: "Il trouve les gens bruyants, hypocrites, égoïstes, et préfère la compagnie de son chien. La misanthropie.",
  },
  "Misogyne": {
    scene: "« Les femmes ne savent pas conduire. » Ce n'est pas une blague, c'est du mépris. Misogyne.",
  },
  "Présupposer": {
    scene: "En disant « Tu as arrêté de fumer ? », tu présupposes qu'il fumait : tu le tiens pour acquis sans le dire.",
  },
  "Épier": {
    scene: "Derrière le rideau, la voisine épie le moindre va-et-vient de la rue.",
  },
  "Juxtaposition": {
    scene: "Une église gothique à côté d'un gratte-ciel de verre. Une juxtaposition saisissante : côte à côte, sans lien.",
  },
  "Byronien": {
    scene: "Un héros sombre, beau, tourmenté, révolté contre le monde et ses règles. Un héros byronien.",
    origine: "D'après le poète anglais Lord Byron, mort de fièvre en Grèce, où il était venu soutenir la guerre d'indépendance.",
  },
  "Conjuration": {
    scene: "Une nuit, dans une cave, des conjurés jurent de renverser le prince. C'est une conjuration.",
    aussi: "C'est aussi une formule pour chasser les démons.",
  },
  "Carbonari": {
    scene: "Dans l'Italie du XIXe siècle, une société secrète se réunissait en se disant charbonniers, pour libérer et unifier le pays. Les carbonari.",
  },
  "Crisser": {
    scene: "Des pneus qui freinent sur l'asphalte, la neige sous les bottes, un ongle sur un tableau. Ça crisse.",
  },
  "Vocatif": {
    scene: "« Ô Rome, unique objet de mon ressentiment ! » Quand on appelle quelqu'un ou quelque chose directement, on emploie le vocatif.",
  },
  "Contrit": {
    scene: "La tête basse, les yeux sur ses chaussures, il bredouille des excuses. Il a l'air contrit : il regrette vraiment.",
  },
  "Ledit": {
    scene: "« Le locataire s'engage à entretenir le jardin. Ledit jardin comprend un potager. » Ledit : celui dont on vient de parler.",
  },
  "Autocompassion": {
    scene: "Tu as raté ton examen. Au lieu de te traiter d'idiot, tu te parles comme tu parlerais à un ami. C'est l'autocompassion.",
  },
  "Tabou": {
    scene: "L'argent, la mort, la santé mentale : dans certaines familles, on n'en parle jamais. Ce sont des tabous.",
    origine: "Un mot polynésien, rapporté par l'explorateur Cook : ce qui est sacré et interdit.",
  },
  "Consteller": {
    scene: "Une nuit d'été à la campagne : le ciel constellé d'étoiles. Et sa robe de soirée, constellée de petites perles.",
    degainer: "Pour un parcours semé d'épreuves : « Une vie constellée d'obstacles. »",
  },
  "Germer": {
    scene: "La graine se fend, une petite pousse verte apparaît. Elle germe. Et dans ta tête, une idée commence à germer.",
  },
  "Pictural": {
    scene: "La lumière sur la mer à six heures du soir, les couleurs du marché : une scène très picturale, on dirait un tableau.",
  },
  "Revêtir": {
    scene: "Le juge revêt sa robe noire avant d'entrer dans la salle. Et l'affaire, elle, revêt une importance capitale : elle prend cet aspect.",
  },

  // Série 12
  "Étreinte": {
    scene: "Sur le quai de la gare, après deux ans d'absence, ils se serrent si fort qu'ils en oublient le train. Une étreinte.",
  },
  "Intériorité": {
    scene: "Il ne dit presque rien, mais le roman nous fait entendre tout ce qui bouillonne en lui : ses doutes, ses peurs, ses rêves. Son intériorité.",
  },
  "Halo": {
    scene: "Les soirs de brume, un cercle de lumière pâle entoure la lune et chaque réverbère. Un halo.",
    aussi: "Au figuré, une star avance dans un halo de mystère.",
  },
  "Informe": {
    scene: "Une masse de pâte à modeler écrasée par un enfant, une silhouette dans le brouillard. Informe : sans forme nette.",
  },
  "Piété": {
    scene: "Chaque matin, à genoux devant la petite statue, elle prie. Sa piété est discrète et profonde.",
    aussi: "La « piété filiale », c'est l'amour respectueux d'un enfant pour ses parents.",
  },
  "Cruauté": {
    scene: "Le chat qui joue longtemps avec la souris avant de l'achever. La cruauté : le goût de faire souffrir.",
  },
  "Étoffe": {
    scene: "Chez le tailleur, il touche les rouleaux de laine, de soie, de velours. Des étoffes.",
    degainer: "« Avoir l'étoffe d'un chef » : avoir les qualités qu'il faut.",
  },
  "Tsigane": {
    scene: "Au coin du feu, un violon s'emballe, de plus en plus vite, et tout le monde se met à danser. La musique tsigane.",
    origine: "Les Tsiganes sont un peuple venu de l'Inde il y a des siècles, dispersé dans toute l'Europe.",
  },
  "Affect": {
    scene: "En psychologie, tes émotions, tes sentiments, ce que tu ressens avant même de le penser : tes affects.",
  },
  "Comble": {
    scene: "Il arrive en retard à son propre mariage, et en plus il a oublié les alliances. C'est le comble !",
    aussi: "Les combles, au pluriel, ce sont aussi les greniers sous le toit.",
  },
  "Transcender": {
    scene: "Sur scène, le chanteur fatigué disparaît : la musique le porte, le dépasse, l'élève. Elle le transcende.",
  },
  "Dévoué": {
    scene: "Trente ans au service de la même famille, toujours présente, toujours fidèle. Une gouvernante dévouée.",
  },
  "Chahuter": {
    scene: "Le prof tourne le dos : boulettes de papier, bruits d'animaux, rires étouffés. La classe chahute.",
  },
  "Unanimité": {
    scene: "« Qui est pour la pizza ? » Toutes les mains se lèvent. Adopté à l'unanimité.",
    degainer: "« Il ne fait pas l'unanimité » : certains l'aiment, d'autres non.",
  },
  "Charrette": {
    scene: "Une petite voiture à deux roues tirée par un âne.",
    aussi: "Au bureau, « être en charrette », c'est travailler toute la nuit pour finir à temps. Et « une charrette », c'est aussi une vague de licenciements.",
  },
  "Burn-out": {
    scene: "Des mois à tout donner, à dormir mal, à ne jamais dire non. Puis un matin, impossible de se lever. Le burn-out : un épuisement profond causé par le travail.",
  },
  "Vérolé": {
    scene: "Autrefois, un visage vérolé portait les traces de la variole. Aujourd'hui, en familier, un fichier vérolé est infecté par un virus.",
  },
  "Différenciant": {
    scene: "Cent boulangeries dans la ville, mais la sienne a un four à bois. C'est son atout différenciant.",
  },
  "Marginal": {
    scene: "Un détail marginal dans le rapport, une note en bas de page. Secondaire.",
    aussi: "Une personne marginale vit à l'écart des normes de la société.",
  },
  "Néoclassique": {
    scene: "L'Arc de triomphe, la Madeleine à Paris : des colonnes, des frontons, comme dans la Rome antique. C'est le style néoclassique, à la mode sous Napoléon.",
  },
  "Contrecoup": {
    scene: "La banque fait faillite à New York. Par contrecoup, une petite usine ferme en Bretagne.",
  },
  "Extrapoler": {
    scene: "Il a vu deux Parisiens pressés, et il en conclut que tous les Parisiens sont désagréables. Il extrapole.",
  },
  "Hyperbole": {
    scene: "« Je meurs de faim ! », « Je t'ai dit mille fois ! » Personne ne meurt, personne n'a compté. C'est une hyperbole : on exagère pour frapper.",
  },
  "Hyperboliser": {
    scene: "Un petit rhume devient « la pire grippe de sa vie ». Il hyperbolise tout.",
  },
  "Hypocrisie": {
    scene: "Il donne des leçons de générosité et ne laisse jamais de pourboire. Quelle hypocrisie !",
  },
  "Culpabilité": {
    scene: "Il a oublié l'anniversaire de sa mère. Toute la soirée, une petite voix lui reproche. La culpabilité.",
  },
  "Libéral": {
    scene: "Des parents libéraux laissent leurs enfants choisir. Un donateur libéral donne sans compter.",
    aussi: "En politique et en économie, le mot désigne une doctrine qui défend les libertés individuelles et le libre marché.",
  },
  "Subliminal": {
    scene: "Une image glissée dans un film, si brève que tu ne la vois pas consciemment. Et pourtant, elle t'a marqué. Un message subliminal.",
  },
  "Privatif": {
    scene: "« In- » dans « inutile », « dé- » dans « défaire », « a- » dans « amoral » : ces préfixes privatifs disent le manque ou le contraire.",
    aussi: "Un jardin privatif est réservé à un seul logement.",
  },
  "Rhétorique": {
    scene: "Le bon avocat ne dit pas seulement la vérité : il la construit, il choisit ses mots, son rythme, ses silences. C'est la rhétorique.",
    aussi: "Péjoratif : « Tout ça, c'est de la rhétorique » : de beaux discours vides.",
  },
  "Solvable": {
    scene: "Avant de prêter, la banque vérifie que tu pourras rembourser. Que tu es solvable.",
  },
  "Prohairesis": {
    scene: "La pluie, le trafic, l'avis des autres : ça ne dépend pas de toi. Ta façon d'y répondre, si. Cette faculté de choisir, Épictète l'appelait la prohairesis.",
  },
  "Interjection": {
    scene: "« Ah ! », « Hélas ! », « Aïe ! », « Fichtre ! » Des petits mots qui jaillissent avec l'émotion. Des interjections.",
  },
  "Voluptueux": {
    scene: "Un bain chaud, un carré de chocolat qui fond, des draps de soie. Un plaisir voluptueux, raffiné.",
  },
  "Travestissement": {
    scene: "Au carnaval, le travestissement est roi : masques, perruques, costumes. Et au figuré, travestir la vérité, c'est la déguiser.",
  },
  "Fugitif": {
    scene: "Le prisonnier évadé court dans la forêt : c'est un fugitif. Et l'arc-en-ciel, qui disparaît après cinq minutes, est un phénomène fugitif.",
  },
  "Dériseur": {
    scene: "Un vieux mot pour celui qui tourne tout en dérision, qui se moque de tout et de tous.",
  },
  "Rossinien": {
    scene: "L'orchestre accélère, monte, monte encore, avec des violons qui pétillent. Un crescendo rossinien.",
    origine: "Rossini, compositeur italien du « Barbier de Séville », célèbre pour ses crescendos endiablés.",
  },
  "Parqué": {
    scene: "Dans le car, trente touristes parqués comme des moutons. Enfermés à l'étroit.",
  },
  "Mantra": {
    scene: "En méditation, une syllabe répétée doucement, encore et encore. Un mantra.",
    aussi: "Au quotidien : « Un jour à la fois », c'est son mantra.",
  },
  "Doter": {
    scene: "La mairie a doté l'école d'une bibliothèque toute neuve. Elle l'en a pourvue.",
    aussi: "Autrefois, on dotait sa fille : on lui donnait une dot pour son mariage.",
  },
  "Cuber": {
    scene: "Le forestier mesure les troncs pour calculer le volume de bois. Il les cube.",
  },
  "Accabler": {
    scene: "Le soleil de plomb l'accable. Et ses collègues l'accablent de reproches : ils l'écrasent sous leur poids.",
  },
  "Corrupteur": {
    scene: "Dans les romans moraux, il entraîne le jeune homme innocent vers le jeu, l'alcool et la débauche. Le corrupteur.",
  },
  "Sentinelle": {
    scene: "Devant la tour, un soldat monte la garde toute la nuit, fusil à l'épaule. La sentinelle.",
  },
  "Savamment": {
    scene: "Un peu de sel, un peu de sucre, une pincée de piment : un plat savamment dosé.",
  },
  "Grailler": {
    scene: "« On va grailler ? J'ai trop la dalle. » Manger, en argot.",
  },
  "Lège": {
    scene: "Un navire lège rentre au port sans cargaison, léger et haut sur l'eau.",
    aussi: "Par extension, lège veut dire faible : « une concurrence assez lège ».",
  },
  "Protestantisme": {
    scene: "Au XVIe siècle, Luther puis Calvin contestent l'autorité du pape et appellent à revenir à la Bible. De cette Réforme naît le protestantisme.",
  },
  "Syphilis": {
    scene: "Une maladie qui a terrifié l'Europe pendant des siècles. Dans « Candide », Pangloss en est rongé, et il trouve encore le moyen de dire que tout est pour le mieux.",
  },
  "Écaillé": {
    scene: "La vieille porte bleue de la maison de vacances, dont la peinture part en petites plaques. Écaillée.",
  },
  "Providentiel": {
    scene: "Panne d'essence au milieu de nulle part, et soudain une dépanneuse surgit. Une arrivée providentielle.",
  },
  "Pédagogue": {
    scene: "Elle prend un sujet impossible et te le rend limpide, avec patience et une bonne histoire. Une vraie pédagogue.",
  },
  "Leibnizien": {
    scene: "« Nous vivons dans le meilleur des mondes possibles. » C'est l'idée leibnizienne, dont Voltaire se moque dans « Candide ».",
  },
  "Antifinaliste": {
    scene: "Le monde n'a pas de but caché, rien n'est écrit d'avance : les choses arrivent, c'est tout. Une pensée antifinaliste.",
  },
  "Allègrement": {
    scene: "Il traverse la ville allègrement, en sifflotant. Mais attention : il dépasse aussi allègrement son budget, avec un peu trop de légèreté.",
  },
  "Exalter": {
    scene: "Le poète exalte la beauté de la mer. Et la victoire exalte toute la ville : elle l'enthousiasme.",
  },
  "Cristallin": {
    scene: "L'eau d'un torrent de montagne, si pure qu'on voit chaque caillou au fond. Cristalline.",
    aussi: "Une voix cristalline est claire et pure.",
  },
  "Sémantique": {
    scene: "« Ce n'est pas un mensonge, c'est une vérité arrangée. » Ce n'est qu'une question de sémantique : de sens des mots.",
  },
  "Se rassasier": {
    scene: "Après la longue marche, il mange, et mange encore, jusqu'à être enfin rassasié.",
  },
  "Fragmentation": {
    scene: "Le vase tombe et éclate en mille morceaux. Et l'attention, entre les notifications, se fragmente aussi.",
  },
  "Polynymie": {
    scene: "Le poète portugais Pessoa écrivait sous des dizaines de noms, chacun avec sa vie, son style, sa biographie. La polynymie.",
  },
  "Fresque": {
    scene: "Au plafond de la chapelle Sixtine, Michel-Ange a peint sur l'enduit encore frais. Une fresque.",
    aussi: "Au figuré, un grand roman qui embrasse toute une époque est une fresque.",
  },
  "Spécificité": {
    scene: "La raclette, le reblochon, la tartiflette : chaque région a sa spécificité, ce qui n'appartient qu'à elle.",
  },
  "Gradation": {
    scene: "« Va, cours, vole, et nous venge ! » Chaque verbe va plus vite que le précédent. C'est une gradation.",
  },
  "Sommaire": {
    scene: "Au début du livre, la liste des chapitres : le sommaire.",
    aussi: "Comme adjectif : court, expéditif. « Une justice sommaire » ne prend pas le temps d'examiner.",
  },
  "Topographique": {
    scene: "Les collines, les rivières, les chemins, tout dessiné avec précision. Une carte topographique.",
  },
  "Ferveur": {
    scene: "Le stade entier qui chante pour son équipe sous la pluie. Une ferveur brûlante.",
  },
  "S'avérer": {
    scene: "Le petit hôtel paraissait miteux sur les photos. Il s'est avéré charmant.",
    piege: "« S'avérer vrai » est un pléonasme : avérer veut déjà dire « vrai ».",
  },
  "Brodé": {
    scene: "Sur le mouchoir de la grand-mère, des initiales brodées au fil bleu, point par point.",
  },
  "Sexophobie": {
    scene: "La peur, le malaise ou l'hostilité devant tout ce qui touche à la sexualité. La sexophobie.",
  },
  "Bestiaire": {
    scene: "Au Moyen Âge, de grands livres enluminés décrivaient les animaux, vrais ou fabuleux : le lion, la licorne, le pélican. Des bestiaires.",
    degainer: "L'appli a le sien, plein de créatures à découvrir.",
  },
  "Dévorant": {
    scene: "Une faim dévorante après la piscine. Une passion dévorante, qui consume tout le reste.",
  },
  "Ariostesque": {
    scene: "Des chevaliers qui volent sur des hippogriffes, des fous qui vont chercher leur raison sur la Lune, des aventures qui s'entrelacent avec ironie. Une fantaisie ariostesque.",
    origine: "D'après l'Arioste, l'auteur du Roland furieux, que Calvino adorait.",
  },
  "Abduction": {
    scene: "Le gazon est mouillé. Il a dû pleuvoir cette nuit. Partir d'un indice pour deviner l'explication la plus probable : c'est l'abduction, le raisonnement du détective.",
  },
  "Abdiquer": {
    scene: "Le roi retire sa couronne et la pose sur la table. Il abdique.",
    aussi: "Au figuré, abdiquer, c'est renoncer : « Il a abdiqué devant les difficultés. »",
  },
  "Absolutiste": {
    scene: "« L'État, c'est moi. » Un roi qui ne rend de comptes à personne. Un régime absolutiste.",
  },
  "Abscisse": {
    scene: "Sur le graphique, la ligne horizontale en bas : l'abscisse. La ligne verticale : l'ordonnée.",
  },
  "Adéquation": {
    scene: "Il aime les animaux, il est devenu vétérinaire. Une adéquation parfaite entre ce qu'il est et ce qu'il fait.",
  },
  "Affranchir": {
    scene: "Le maître signe un papier : l'esclave est libre. Il l'a affranchi.",
    aussi: "Affranchir une lettre, c'est payer le timbre. Et en argot, « affranchir quelqu'un », c'est le mettre au courant.",
  },
  "Affûté": {
    scene: "Le couteau du chef, aiguisé au point de trancher une tomate sans l'écraser. Affûté. Et après une bonne nuit, ton esprit l'est aussi.",
  },
  "Aliénant": {
    scene: "Le même geste, huit heures par jour, sur une chaîne d'usine, sans jamais savoir à quoi il sert. Un travail aliénant.",
  },
  "Allitération": {
    scene: "« Pour qui sont ces serpents qui sifflent sur vos têtes ? » Les s qui se répètent font entendre les serpents. C'est une allitération.",
    origine: "Racine, dans « Andromaque ».",
  },
  "Amadouer": {
    scene: "Un sourire, un compliment, une part de gâteau : il essaie d'amadouer sa mère avant d'annoncer la mauvaise note.",
  },
  "Amoncellement": {
    scene: "Sur son bureau, des piles de papiers, de livres et de tasses vides. Un amoncellement.",
  },
  "Anathème": {
    scene: "Au Moyen Âge, l'Église chasse un hérétique de la communauté des croyants. Elle jette l'anathème sur lui.",
    aussi: "Aujourd'hui, « jeter l'anathème », c'est condamner solennellement.",
  },
  "Ânonner": {
    scene: "« Le… pe… petit… cha… chat… » L'enfant lit en butant sur chaque syllabe. Il ânonne.",
  },
  "Anticléricalisme": {
    scene: "Au XIXe siècle, dans les cafés, on caricature les curés et on refuse qu'ils dirigent l'école. L'anticléricalisme.",
  },
  "Antonyme": {
    scene: "Chaud et froid. Grand et petit. Jour et nuit. Des antonymes : des mots de sens contraire.",
  },
  "Apogée": {
    scene: "La victoire en finale, le stade debout, son nom en une de tous les journaux. L'apogée de sa carrière.",
  },
  "Arborescence": {
    scene: "Dans ton ordinateur, un dossier contient des dossiers, qui en contiennent d'autres. Une arborescence, comme les branches d'un arbre.",
  },
  "Ardemment": {
    scene: "Elle souhaite ardemment réussir ce concours : de tout son cœur, avec passion.",
  },
  "Autodérision": {
    scene: "« Moi, danser ? J'ai le rythme d'un frigo. » Se moquer de soi avant que les autres ne le fassent. L'autodérision.",
  },
  "Badinage": {
    scene: "Des mots légers, des taquineries, un peu de galanterie, rien de grave. Le badinage.",
  },
  "Barbarisme": {
    scene: "« Ils croivent », « vous faisez », « malgré que » : des mots déformés. Des barbarismes.",
  },
  "Bas-relief": {
    scene: "Sur le mur du monument, des soldats sculptés qui se détachent à peine de la pierre. Un bas-relief.",
  },
  "Bluffeur": {
    scene: "Il n'a qu'une paire de deux, mais il mise tout en souriant. Au poker, c'est un bluffeur redoutable.",
  },
  "Boursouflure": {
    scene: "Une cloque sur la peinture, une enflure sur la peau. Et dans un discours, des grands mots qui gonflent sans rien dire : de la boursouflure.",
  },
  "Brassage": {
    scene: "Dans le marché de la ville, des épices d'Afrique, des fruits d'Asie, des langues de partout. Un brassage des cultures.",
  },
  "Cajoleur": {
    scene: "Il se colle à toi, te fait des yeux doux et te dit que tu es la meilleure… juste avant de demander un service. Cajoleur.",
  },
  "Calomnier": {
    scene: "Elle a inventé de toutes pièces une histoire de vol pour salir son collègue. Elle l'a calomnié.",
  },
  "Candeur": {
    scene: "« Pourquoi le monsieur dort dans la rue ? » La question d'un enfant, posée avec toute sa candeur : une innocence sans méfiance.",
  },
  "Carillonner": {
    scene: "Dimanche matin, les cloches de l'église carillonnent pour le mariage. Et la voisine carillonne la nouvelle à tout le quartier.",
  },

  // Série 13
  "Castagne": {
    scene: "« Ça va finir en castagne ! » À la sortie du bal, les esprits s'échauffent et les poings partent. La bagarre, en argot.",
  },
  "Cénacle": {
    scene: "Chaque jeudi soir, dans l'arrière-salle d'un café, les mêmes six poètes se lisent leurs vers. Un cénacle : un petit cercle d'initiés.",
    origine: "Le Cénacle était la salle où Jésus partagea son dernier repas avec ses apôtres.",
  },
  "Chipoter": {
    scene: "Il pousse les petits pois sur le bord de l'assiette, goûte un bout de viande, soupire. Il chipote.",
    aussi: "On chipote aussi sur des détails : « On ne va pas chipoter pour cinq minutes. »",
  },
  "Circonspection": {
    scene: "Il examine le champignon, le sent, consulte son livre, demande l'avis d'un voisin. Il le mange avec circonspection : avec une prudence réfléchie.",
  },
  "Clinquant": {
    scene: "Des chaînes en or massif, une montre énorme, une voiture dorée. Tout brille, mais rien n'a de goût. C'est clinquant.",
  },
  "Concasser": {
    scene: "Dans le mortier, le cuisinier écrase grossièrement les grains de poivre. Il les concasse.",
  },
  "Conciliant": {
    scene: "« Tu veux le film d'action ? D'accord, et on regarde ta comédie demain. » Elle est conciliante : elle cherche l'accord.",
  },
  "Concis": {
    scene: "« Je suis venu, j'ai vu, j'ai vaincu. » César résume une guerre en six mots. Concis.",
  },
  "Congénère": {
    scene: "Le chien aboie dès qu'il croise un de ses congénères au parc : un autre chien.",
    degainer: "Souvent avec ironie : « Il se méfie de ses congénères humains. »",
  },
  "Connotation": {
    scene: "« Mère » et « maman » désignent la même personne. Mais « maman » a une connotation de tendresse que « mère » n'a pas : un sens second, une couleur.",
  },
  "Conscientiser": {
    scene: "Une campagne d'affiches, une vidéo choc, un témoignage : on cherche à conscientiser les gens, à leur faire prendre conscience.",
  },
  "Consterner": {
    scene: "La nouvelle tombe : l'usine ferme. Silence dans la salle, regards baissés. Tout le monde est consterné.",
  },
  "Controversé": {
    scene: "La moitié de la salle l'adore, l'autre veut le faire taire. Un auteur controversé.",
  },
  "Courbettes": {
    scene: "Il se plie en deux devant le directeur, rit à toutes ses blagues et lui porte sa mallette. Il fait des courbettes.",
  },
  "Crémaillère": {
    scene: "Autrefois, on accrochait la marmite dans la cheminée à une tige crantée : la crémaillère. La pendre, c'était le dernier geste de l'emménagement, qu'on fêtait avec les amis.",
    degainer: "« Pendre la crémaillère » : fêter son nouveau logement.",
  },
  "Créationnisme": {
    scene: "Pour les créationnistes, chaque animal a été créé tel quel par Dieu, et l'évolution n'existe pas. Une croyance, pas une théorie scientifique.",
  },
  "Cryptologue": {
    scene: "Pendant la guerre, dans un manoir anglais, des cryptologues ont passé des nuits à casser le code secret des Allemands.",
  },
  "Cultuel": {
    scene: "Une église, une mosquée, une synagogue : ce sont des lieux cultuels, consacrés au culte.",
    piege: "Ne pas confondre avec « culturel ».",
  },
  "Dardé": {
    scene: "Elle tourne la tête, et son regard noir est dardé sur lui, comme une flèche.",
  },
  "Déchanter": {
    scene: "Il pensait que vivre à Paris, ce serait les cafés et les musées. Puis il a vu le loyer. Il a vite déchanté.",
  },
  "Déconcertant": {
    scene: "Il répond à chaque question par une autre question, en souriant. Déconcertant : ça te déroute.",
  },
  "Décousu": {
    scene: "Il commence par sa grand-mère, passe au foot, revient à ses impôts. Son discours est décousu : sans fil logique.",
  },
  "Dédaigner": {
    scene: "On lui offre un poste, il hausse les épaules et dédaigne la proposition, trop fier pour l'accepter.",
  },
  "Dédouaner": {
    scene: "« Ce n'est pas ma faute, c'est le système. » Il cherche à se dédouaner : à se libérer de sa responsabilité.",
    aussi: "Au sens propre, dédouaner une marchandise, c'est payer les droits de douane.",
  },
  "Se défausser": {
    scene: "Aux cartes, tu te débarrasses de ta carte la plus faible. Tu te défausses. Et au bureau, il se défausse du dossier sur son collègue.",
  },
  "Déférent": {
    scene: "Il se lève quand la vieille dame entre, l'appelle « madame », lui tend la meilleure chaise. Il est déférent.",
  },
  "Déferlement": {
    scene: "Les portes du magasin s'ouvrent pour les soldes : un déferlement de clients, comme une vague.",
  },
  "Défrichement": {
    scene: "Couper les ronces, arracher les souches, rendre la terre cultivable : le défrichement.",
    aussi: "Au figuré, c'est le premier travail sur un sujet nouveau.",
  },
  "Démanteler": {
    scene: "La police a démantelé le réseau : arrêté les chefs, saisi l'argent, fermé les planques. Tout est détruit.",
  },
  "Dénigrer": {
    scene: "Il ne rate jamais une occasion de dire que le travail de sa collègue est médiocre. Il la dénigre.",
  },
  "Dépeindre": {
    scene: "En quelques lignes, l'écrivain dépeint le village : les toits rouges, l'odeur de pain, le vieux chien sur la place.",
  },
  "Dépit": {
    scene: "Battu au dernier moment, il jette sa raquette par terre. Du chagrin mêlé de colère : du dépit.",
    degainer: "« En dépit de » : malgré. « Il est sorti en dépit de la pluie. »",
  },
  "Dépotoir": {
    scene: "Derrière le hangar, des vieux frigos, des pneus, des sacs éventrés. Un dépotoir.",
  },
  "Désillusion": {
    scene: "Il croyait que l'artiste qu'il admirait était un modèle de gentillesse. Puis il l'a rencontré. Quelle désillusion !",
  },
  "Désolation": {
    scene: "Après l'incendie, la forêt noire et fumante à perte de vue. Un paysage de désolation.",
  },
  "Discutailler": {
    scene: "Une heure à discutailler pour savoir si on met la nappe rouge ou la bleue. Des discussions sans fin sur des riens.",
  },
  "Dislocation": {
    scene: "Après la guerre, l'empire se défait, morceau par morceau. C'est la dislocation.",
    aussi: "En médecine, une épaule disloquée est sortie de son articulation.",
  },
  "Dissociation": {
    scene: "Séparer l'homme de l'œuvre, le travail de la vie privée, l'huile de l'eau. Une dissociation.",
  },
  "Dixit": {
    scene: "« La vie, c'est comme une bicyclette : il faut avancer pour ne pas perdre l'équilibre. » Einstein dixit : comme l'a dit Einstein.",
  },
  "Dudit": {
    scene: "« Le propriétaire dudit terrain s'engage… » Du terrain dont on vient de parler. La langue des notaires.",
  },
  "Écrouelles": {
    scene: "Le jour du sacre, le roi de France touchait les malades en disant : « Le roi te touche, Dieu te guérit. » Il était censé guérir les écrouelles, une maladie des ganglions.",
  },
  "Elliptique": {
    scene: "« Et alors ? — Et alors, rien. » Une réponse elliptique : elle laisse beaucoup de choses sous-entendues.",
    aussi: "En géométrie, une forme elliptique est un ovale. La Terre tourne autour du Soleil sur une orbite elliptique.",
  },
  "Émanation": {
    scene: "Une odeur qui monte des égouts, une chaleur qui sort de la terre. Des émanations.",
    aussi: "Au figuré, ce comité est l'émanation du peuple : il en provient.",
  },
  "Émasculer": {
    scene: "Au sens propre, castrer. Au figuré, émasculer une loi, c'est lui retirer tout ce qui faisait sa force.",
  },
  "Emblématique": {
    scene: "La tour Eiffel, emblématique de Paris : elle la symbolise mieux que n'importe quel monument.",
  },
  "Éminemment": {
    scene: "Un sujet éminemment sensible : au plus haut point.",
  },
  "Enchâssement": {
    scene: "Le diamant serti dans sa monture d'or. Et dans « Les Mille et Une Nuits », des histoires dans les histoires, comme des poupées russes. L'enchâssement.",
  },
  "Enchatonner": {
    scene: "Le bijoutier place la pierre dans le petit logement en or de la bague, le chaton, et referme les griffes. Il l'enchatonne.",
  },
  "Encyclique": {
    scene: "Une lettre solennelle du pape, envoyée aux évêques du monde entier sur une grande question. Une encyclique.",
  },
  "Enflure": {
    scene: "Après la piqûre de guêpe, le bras gonfle. L'enflure.",
    aussi: "Au figuré, l'enflure du style, c'est l'emphase. Et en familier, « espèce d'enflure ! » est une insulte.",
  },
  "Enguirlander": {
    scene: "Pour Noël, on enguirlande le sapin. Et quand il rentre à trois heures du matin, sa mère l'enguirlande : elle le réprimande vertement.",
  },
  "Ensorceleur": {
    scene: "Un sourire, une voix, un regard dont on ne peut se détacher. Un charme ensorceleur.",
  },
  "Entacher": {
    scene: "Une seule tache de vin sur la nappe blanche. Et une seule erreur peut entacher une carrière parfaite.",
  },
  "Escampette": {
    scene: "Le chat a renversé le vase. Il a pris la poudre d'escampette : il s'est enfui à toutes pattes.",
  },
  "Esquiver": {
    scene: "Le boxeur penche la tête, et le coup passe à côté. Il esquive. Et toi, tu esquives la question de ta tante sur tes projets.",
  },
  "Esthétisme": {
    scene: "Chez lui, chaque objet est choisi pour sa beauté, chaque livre aligné par couleur. Un culte de l'esthétisme.",
  },
  "Exécration": {
    scene: "Le traître est maudit par tout le village. Il est l'objet de l'exécration générale : une haine violente.",
  },
  "Exhaler": {
    scene: "Les roses exhalent leur parfum dans la chaleur du soir. Et le mourant exhale son dernier soupir.",
  },
  "Exhausser": {
    scene: "La maison est trop basse : on l'exhausse d'un étage.",
    piege: "Exhausser (rendre plus haut) ≠ exaucer (réaliser un vœu).",
  },
  "Exhaustivité": {
    scene: "Le dictionnaire veut tous les mots, sans exception. Il vise l'exhaustivité.",
  },
  "Exorbitant": {
    scene: "Vingt euros pour un café sur la place Saint-Marc ! Un prix exorbitant.",
    origine: "Littéralement : qui sort de l'orbite.",
  },
  "Exsangue": {
    scene: "Après l'accident, il est blanc comme un linge, vidé de son sang. Exsangue.",
    aussi: "Au figuré, un pays exsangue a été épuisé par la guerre.",
  },
  "Extase": {
    scene: "Devant le coucher de soleil sur la mer, elle oublie tout : le temps, le lieu, elle-même. L'extase.",
  },
  "Fastidieux": {
    scene: "Recopier à la main deux cents adresses, une par une. Une tâche fastidieuse : longue et monotone.",
  },
  "Farandole": {
    scene: "Au mariage, quelqu'un prend une main, puis une autre, et toute la salle se met à serpenter entre les tables. Une farandole.",
  },
  "Fioriture": {
    scene: "Des volutes, des dorures, des petits anges partout. Trop de fioritures.",
    degainer: "« Sans fioritures » : simplement, sans ornement.",
  },
  "Folichon": {
    scene: "Un dimanche de pluie, rien à la télé, le frigo vide. Ce n'est pas folichon.",
  },
  "Foisonnement": {
    scene: "Dans la jungle, des fleurs, des lianes, des insectes partout. Un foisonnement de vie.",
  },
  "Forceps": {
    scene: "Au sens propre, une pince pour aider un bébé à naître. Au figuré, un accord obtenu au forceps : avec énormément de peine.",
  },
  "Fourvoyer": {
    scene: "Un faux panneau, un GPS qui se trompe, et le voilà fourvoyé dans un chemin de terre. Égaré.",
  },
  "Fragmentaire": {
    scene: "Des pages manquantes, des phrases coupées. Le manuscrit retrouvé est fragmentaire.",
  },
  "Funeste": {
    scene: "Ce jour funeste où le navire a sombré. Une décision funeste, qui a mené au désastre.",
  },
  "Futile": {
    scene: "Des disputes futiles pour la place sur le canapé : sans importance.",
  },
  "Galéjer": {
    scene: "« Il a attrapé un poisson grand comme le bateau ! » Il galèje, à la marseillaise : il raconte des histoires inventées pour faire rire.",
  },
  "Geôlier": {
    scene: "Un trousseau de clés à la ceinture, il ferme les cellules chaque soir. Le geôlier.",
  },
  "Girouette": {
    scene: "Sur le toit de la ferme, un coq de fer qui tourne au gré du vent. Une girouette.",
    aussi: "Au figuré, une personne qui change d'avis au moindre souffle.",
  },
  "Niaque": {
    scene: "Score défavorable, deux minutes à jouer, et elle ne lâche rien. Elle a la niaque : la rage de gagner.",
  },
  "Goret": {
    scene: "Un petit cochon rose qui se roule dans la boue. Un goret.",
    aussi: "En familier, « espèce de goret ! » : un sale, un malpropre.",
  },
  "Goule": {
    scene: "Dans les légendes arabes, un démon qui rôde dans les cimetières la nuit et dévore les cadavres. La goule.",
  },
  "Héraut": {
    scene: "Sur la place du marché, un homme en livrée sonne la trompette et proclame la nouvelle loi du roi. Le héraut.",
    piege: "Ne pas confondre avec « héros ».",
  },
  "Hérésie": {
    scene: "Au Moyen Âge, contester un dogme de l'Église pouvait mener au bûcher. C'était une hérésie.",
    degainer: "Avec humour : « Mettre de la crème dans une carbonara ? Une hérésie ! »",
  },
  "Hybride": {
    scene: "Une voiture qui roule à l'essence et à l'électricité, une rose croisée de deux variétés. Hybride.",
  },
  "Idiomatique": {
    scene: "« It's raining cats and dogs » : il pleut des chats et des chiens, en anglais. Une expression idiomatique : propre à une langue, intraduisible mot à mot.",
  },
  "Idyllique": {
    scene: "Une petite maison au bord d'un lac, des montagnes au loin, le silence. Un cadre idyllique.",
  },
  "Illusionniste": {
    scene: "Il fait disparaître une colombe dans son chapeau et réapparaître ta montre dans ta poche. Un illusionniste.",
  },
  "Impotent": {
    scene: "Depuis sa chute, le vieil homme ne peut plus marcher qu'avec peine, aidé de deux cannes. Il est impotent.",
  },
  "Imputer": {
    scene: "On impute l'accident au mauvais temps : on lui en attribue la faute.",
  },
  "Inaltérable": {
    scene: "L'or ne rouille jamais, même après mille ans sous la terre. Inaltérable. Comme leur amitié.",
  },
  "Incomber": {
    scene: "« Il vous incombe de prévenir les familles. » Cette charge vous revient, à vous.",
  },
  "Inconduite": {
    scene: "Dans les romans anciens, un fils renvoyé de l'école pour inconduite : une mauvaise conduite morale.",
  },
  "Induire": {
    scene: "Un panneau mal placé peut induire les automobilistes en erreur : les tromper.",
  },
  "Inébranlable": {
    scene: "Les vagues frappent, la tempête souffle : le phare reste debout. Inébranlable. Comme sa confiance en toi.",
  },
  "Inquisiteur": {
    scene: "Au Moyen Âge, le juge de l'Inquisition interrogeait les suspects d'hérésie. L'inquisiteur.",
    aussi: "« Un regard inquisiteur » fouille et soupçonne.",
  },
  "Insaisissable": {
    scene: "La police le traque depuis des années, il change de nom, de ville, de visage. Un voleur insaisissable.",
  },
  "Insubordonné": {
    scene: "Le soldat refuse l'ordre, tourne le dos à l'officier. Il est insubordonné.",
  },
  "Insuffler": {
    scene: "L'entraîneur insuffle du courage à son équipe : il le leur fait passer, comme un souffle.",
  },
  "Insurrection": {
    scene: "Des barricades dans les rues, la foule qui marche sur le palais. Une insurrection : un soulèvement contre le pouvoir.",
  },
  "Intercaler": {
    scene: "Entre deux rendez-vous, elle intercale un café avec une amie : elle le glisse entre les deux.",
  },
  "Intransitif": {
    scene: "« Il dort. » Pas besoin de complément. Dormir est un verbe intransitif. « Il mange une pomme » : manger, lui, est transitif.",
  },
  "Intrigant": {
    scene: "Il flatte l'un, trahit l'autre, glisse un mot à l'oreille du patron. Un intrigant qui manœuvre pour arriver à ses fins.",
    piege: "Ne pas confondre avec « intriguant » (le participe : en intriguant).",
  },
  "Irruption": {
    scene: "En pleine réunion, la porte s'ouvre à la volée et un livreur entre en criant. Une irruption.",
    piege: "Irruption (entrer brusquement) ≠ éruption (sortir brusquement, comme un volcan).",
  },
  "Jalonner": {
    scene: "Des cailloux blancs marquent le chemin du randonneur. Et sa vie a été jalonnée d'épreuves.",
  },
  "Jongleur": {
    scene: "Au Moyen Âge, il allait de château en château, chantait, racontait des histoires et lançait des balles en l'air. Le jongleur.",
  },
  "Jubiler": {
    scene: "Son rival a raté son examen. Il ne dit rien, mais intérieurement, il jubile.",
  },
  "Lapidaire": {
    scene: "« Non. » Une réponse lapidaire : brève et frappante, comme gravée dans la pierre.",
    aussi: "Le lapidaire, c'est aussi l'artisan qui taille les pierres précieuses.",
  },
  "Lichette": {
    scene: "« Juste une lichette de gâteau, pas plus ! » Un tout petit morceau.",
  },

  // Série 14
  "Loquace": {
    scene: "D'habitude, il répond par oui ou par non. Mais ce soir, après deux verres, il raconte toute sa vie. Il est loquace.",
  },
  "Locution": {
    scene: "« Au fur et à mesure », « tout à coup », « à cause de » : des mots soudés ensemble, qu'on ne sépare pas. Des locutions.",
  },
  "Latent": {
    scene: "Personne ne dit rien, mais le conflit est là, sous la surface, prêt à éclater. Un conflit latent.",
  },
  "Liturgique": {
    scene: "Les chants, les couleurs des habits du prêtre, l'ordre des prières : tout ce qui est liturgique concerne les rites du culte.",
  },
  "Mandibule": {
    scene: "Sous la loupe, la fourmi serre une miette entre ses deux pinces. Ses mandibules.",
  },
  "Manigancer": {
    scene: "Ils se taisent dès que tu entres, et échangent des regards complices. Qu'est-ce qu'ils manigancent ?",
  },
  "Marsouin": {
    scene: "Au large de la Bretagne, un petit dauphin gris sort la tête de l'eau. Un marsouin.",
    aussi: "Les soldats de l'infanterie de marine sont surnommés les marsouins.",
  },
  "Médisance": {
    scene: "« Tu sais ce qu'on dit sur elle ? » Les ragots malveillants qui courent de bouche en bouche. La médisance.",
    piege: "La médisance dit du mal de quelqu'un, même si c'est vrai ; la calomnie invente.",
  },
  "Mélopée": {
    scene: "Dans le désert, un chamelier chante, toujours sur les mêmes notes, une mélodie lente et triste. Une mélopée.",
  },
  "Ménagerie": {
    scene: "Deux chats, un chien, un lapin, trois poissons et un perroquet qui parle. Chez eux, c'est une vraie ménagerie.",
  },
  "Minaudier": {
    scene: "Petite voix, battements de cils, moue boudeuse pour obtenir ce qu'il veut. Il est minaudier.",
  },
  "Monocorde": {
    scene: "Le conférencier parle sans aucune variation de ton, comme une seule corde de violon. Une voix monocorde.",
  },
  "Mosaïque": {
    scene: "À Ravenne, des milliers de petits cubes de verre et de pierre forment le visage d'un empereur. Une mosaïque.",
    aussi: "Au figuré, une ville est une mosaïque de cultures.",
  },
  "Mystification": {
    scene: "Le faux Vermeer exposé dans un grand musée pendant des années. Une mystification magistrale.",
  },
  "Narguer": {
    scene: "Il a eu la dernière part de gâteau, et il la mange lentement devant toi en souriant. Il te nargue.",
  },
  "Néfaste": {
    scene: "Les écrans avant de dormir ont un effet néfaste sur le sommeil : nuisible.",
  },
  "Obnubilé": {
    scene: "Il ne parle que de son nouveau téléphone, ne pense qu'à lui, n'entend plus rien d'autre. Il est obnubilé.",
  },
  "Obsolète": {
    scene: "Les disquettes, le Minitel, le fax : des technologies obsolètes, hors d'usage.",
  },
  "Octosyllabe": {
    scene: "« Maître Corbeau, sur un arbre perché » : huit syllabes. Un octosyllabe.",
  },
  "Officieux": {
    scene: "« Ce n'est pas encore annoncé, mais c'est sûr à 99 %. » Une information officieuse.",
  },
  "Oisif": {
    scene: "Pas de travail, pas de projet, pas d'obligation : il passe ses journées à regarder passer les nuages. Il est oisif.",
  },
  "Olfactif": {
    scene: "L'odeur du pain chaud, du chlore, de l'herbe coupée : ta mémoire olfactive te ramène des années en arrière.",
  },
  "Onéreux": {
    scene: "Un week-end à Venise en plein carnaval : onéreux. Ça coûte cher.",
  },
  "Opulence": {
    scene: "Des lustres de cristal, une piscine intérieure, trois voitures de luxe. Ils vivent dans l'opulence.",
  },
  "Orfèvre": {
    scene: "Penché sur son établi, l'artisan cisèle un calice d'argent. L'orfèvre.",
    degainer: "« Être orfèvre en la matière » : s'y connaître parfaitement.",
  },
  "Ostentation": {
    scene: "Il sort sa montre en or toutes les cinq minutes pour regarder l'heure. Quelle ostentation !",
  },
  "Outrance": {
    scene: "Maquillage à outrance, gestes à outrance, cris à outrance. L'excès en tout.",
  },
  "Pacotille": {
    scene: "Des bijoux qui noircissent après deux jours, des souvenirs en plastique made in ailleurs. De la pacotille.",
  },
  "Panard": {
    scene: "« Aïe, il m'a marché sur le panard ! » Le pied, en argot.",
    degainer: "« C'est le panard ! » : c'est le pied, un grand plaisir.",
  },
  "Papoter": {
    scene: "Sur le banc du parc, deux voisines papotent depuis une heure : le temps, les petits-enfants, la recette de la tarte.",
  },
  "Parabole": {
    scene: "Le fils qui dilapide tout, revient, et que son père accueille en fête. Une histoire simple pour une grande leçon : une parabole.",
    aussi: "En maths, une parabole est une courbe. Et sur le toit, l'antenne parabolique en a la forme.",
  },
  "Parages": {
    scene: "« Tu es dans les parages ? Passe prendre un café ! » Dans le coin, les environs.",
  },
  "Parasitisme": {
    scene: "Le gui qui pousse sur l'arbre et se nourrit de sa sève. Et le colocataire qui vide ton frigo sans jamais rien acheter. Du parasitisme.",
  },
  "Parodique": {
    scene: "Un faux journal télévisé où le présentateur annonce que les pigeons ont pris le pouvoir. Une émission parodique.",
  },
  "Pâtir": {
    scene: "Ses notes ont pâti de ses nuits de jeux vidéo : elles en ont souffert.",
  },
  "Patois": {
    scene: "Sa grand-mère parle encore le patois du village, des mots que ses petits-enfants ne comprennent plus.",
  },
  "Se pavaner": {
    scene: "Nouvelle veste, lunettes de soleil, il traverse la terrasse lentement pour qu'on le voie. Il se pavane, comme un paon.",
  },
  "Pépère": {
    scene: "Un dimanche pépère : canapé, plaid et série. Tranquille, sans souci.",
    aussi: "En familier, c'est aussi le grand-père.",
  },
  "Pépite": {
    scene: "Dans la rivière, le chercheur d'or secoue son tamis, et un petit éclat jaune brille. Une pépite.",
    aussi: "Au figuré, une pépite est un trésor caché : un petit restaurant, un livre méconnu.",
  },
  "Péripétie": {
    scene: "Le train annulé, le chauffeur perdu, l'hôtel complet : notre voyage a connu bien des péripéties.",
  },
  "Personnification": {
    scene: "« Le vent hurle », « la ville s'éveille », « la mort frappe à la porte ». On donne une vie humaine à ce qui n'en a pas. C'est la personnification.",
  },
  "Pestilence": {
    scene: "Les poubelles en plein été, après une grève de dix jours. Une pestilence.",
    aussi: "Autrefois, une pestilence était aussi une épidémie, comme la peste.",
  },
  "Pétoche": {
    scene: "Une porte qui grince dans le noir, et il se cache sous la couette. Il a la pétoche : la peur.",
  },
  "Phylogénie": {
    scene: "L'homme et le chimpanzé, cousins ; la baleine et l'hippopotame, aussi. La phylogénie dessine l'arbre de famille de tous les êtres vivants.",
  },
  "Piastre": {
    scene: "Une vieille pièce dans un coffre de pirate. Et au Québec, « une piasse », c'est un dollar.",
  },
  "Piédestal": {
    scene: "La statue du général, perchée sur son socle de marbre. Le piédestal.",
    degainer: "« Mettre quelqu'un sur un piédestal » : l'idolâtrer.",
  },
  "Pinailler": {
    scene: "« Tu as écrit 3,5 alors que c'est 3,49. » On ne va pas pinailler pour un centime ! Ergoter sur des détails.",
  },
  "Platonique": {
    scene: "Ils s'écrivent des lettres passionnées depuis des années, sans jamais s'être embrassés. Un amour platonique.",
  },
  "Plénitude": {
    scene: "Assis au sommet de la montagne après cinq heures de marche, le soleil qui se lève, plus rien ne manque. La plénitude.",
  },
  "Plérôme": {
    scene: "Pour les gnostiques des premiers siècles, au-delà de notre monde imparfait existe un royaume de lumière pure, la plénitude divine. Le plérôme.",
  },
  "Pognon": {
    scene: "« T'as du pognon pour le resto ? » De l'argent, en argot.",
  },
  "Pointilleux": {
    scene: "Il vérifie que les couverts sont parfaitement alignés et que le pli de la serviette est droit. Pointilleux.",
  },
  "Poseur": {
    scene: "Il cite des philosophes qu'il n'a pas lus et prend des airs pensifs devant les tableaux. Un poseur.",
  },
  "Potasser": {
    scene: "La veille de l'examen, elle potasse ses fiches jusqu'à minuit : elle révise avec acharnement.",
  },
  "Prémices": {
    scene: "Les premiers bourgeons en février, les prémices du printemps. Les tout premiers signes.",
    piege: "Prémices (les débuts) ≠ prémisses (les points de départ d'un raisonnement).",
  },
  "Prémunir": {
    scene: "Un vaccin avant le voyage, une assurance avant l'hiver : on se prémunit contre les ennuis.",
  },
  "Prestidigitateur": {
    scene: "Une pièce passe d'une main à l'autre, disparaît, réapparaît derrière ton oreille. Le prestidigitateur.",
    origine: "« Doigts prestes » : des doigts rapides.",
  },
  "Primeur": {
    scene: "« Je te réserve la primeur de la nouvelle ! » Tu es le premier à la savoir.",
    aussi: "Les primeurs, ce sont aussi les premiers fruits et légumes de la saison.",
  },
  "Prisme": {
    scene: "Un rayon de soleil traverse le bloc de verre et ressort en arc-en-ciel sur le mur. Un prisme.",
    aussi: "Au figuré, voir le monde à travers le prisme de ses peurs, c'est le voir déformé.",
  },
  "Proscrire": {
    scene: "Dans la cuisine du chef, le micro-ondes est proscrit : interdit. Et sous la Terreur, les ennemis de la Révolution étaient proscrits : bannis.",
  },
  "Psaume": {
    scene: "« Le Seigneur est mon berger, je ne manque de rien. » Un chant sacré de la Bible. Un psaume.",
  },
  "Putréfaction": {
    scene: "Dans le compost, les épluchures se décomposent, lentement. La putréfaction.",
  },
  "Quémander": {
    scene: "Le chien s'assoit près de la table, la tête penchée, les yeux humides, et quémande un bout de viande.",
  },
  "Raboter": {
    scene: "La porte frotte contre le sol : le menuisier passe le rabot pour enlever quelques millimètres de bois.",
    aussi: "Au figuré, on rabote un budget : on le réduit.",
  },
  "Ravissement": {
    scene: "Elle ouvre la boîte, et découvre le petit chiot. Ses yeux s'illuminent : le ravissement.",
  },
  "Rebelotte": {
    scene: "À la belote, le joueur pose la reine d'atout après le roi et annonce : « Rebelotte ! »",
    degainer: "« Et rebelotte ! » : et ça recommence.",
  },
  "Reliquaire": {
    scene: "Dans la cathédrale, une petite boîte en or, couverte de pierres précieuses, contient un os de saint. Le reliquaire.",
  },
  "Reluire": {
    scene: "Les chaussures cirées, l'argenterie astiquée, la voiture lavée. Tout reluit.",
    degainer: "« Passer la brosse à reluire » : flatter.",
  },
  "Remembrement": {
    scene: "Autrefois, un paysan avait vingt petits champs dispersés. On les a regroupés en un seul grand. Le remembrement.",
  },
  "Résignation": {
    scene: "Le train est annulé, il n'y en a pas d'autre avant demain. Il soupire et s'assoit. La résignation.",
  },
  "Ressasser": {
    scene: "Cette dispute d'il y a trois ans, il la ressasse encore chaque soir : il y repense sans cesse.",
  },
  "Rétorquer": {
    scene: "« Tu es toujours en retard ! — Et toi, toujours en avance ! » rétorque-t-il. Il renvoie l'argument.",
  },
  "Rétribuer": {
    scene: "Trois jours de travail pour le déménagement, et il refuse d'être rétribué. Il ne veut pas être payé.",
  },
  "Réverbère": {
    scene: "Dans la rue pavée, la nuit, les lampes de fer forgé jettent des cercles de lumière jaune. Les réverbères.",
  },
  "Roublard": {
    scene: "Il connaît tous les trucs pour ne jamais payer sa tournée. Un vieux roublard : rusé et malin.",
  },
  "Roupillon": {
    scene: "Après le déjeuner, vingt minutes sur le canapé : un petit roupillon.",
  },
  "Rugissement": {
    scene: "Dans la savane, un rugissement fait trembler l'air : le lion. Et le moteur de la moto de sport aussi.",
  },
  "Sacramentel": {
    scene: "« Je vous déclare mari et femme. » Les mots qu'on prononce toujours, à l'identique, au moment solennel. Une formule sacramentelle.",
  },
  "Sagouin": {
    scene: "Un petit singe d'Amérique du Sud. Et en familier, celui qui mange en mettant de la sauce partout : un sagouin.",
  },
  "Salvateur": {
    scene: "Après trois heures de marche au soleil, une source d'eau fraîche. Salvatrice : elle sauve.",
  },
  "Sanctuariser": {
    scene: "Cette forêt est protégée pour toujours, personne ne pourra jamais y construire. On l'a sanctuarisée.",
    aussi: "Au figuré : « Je sanctuarise mon dimanche : pas de travail. »",
  },
  "Savourer": {
    scene: "La première bouchée de fraise de l'été : tu fermes les yeux et tu prends ton temps. Tu la savoures.",
  },
  "Sédentarité": {
    scene: "Assis au bureau, assis dans la voiture, assis devant la télé. La sédentarité : vivre sans presque bouger.",
  },
  "Séminal": {
    scene: "Ce premier album a inspiré tous les groupes qui sont venus après. Une œuvre séminale : fondatrice.",
  },
  "Servilement": {
    scene: "Il répète servilement chaque mot du patron, sans jamais oser donner son avis.",
  },
  "Servitude": {
    scene: "Le serf ne pouvait ni quitter sa terre, ni se marier sans l'accord du seigneur. La servitude.",
  },
  "Somptuosité": {
    scene: "Les plafonds dorés, les miroirs, les tapisseries : la somptuosité de Versailles.",
  },
  "Souillon": {
    scene: "Dans les vieux contes, la petite servante de cuisine couverte de suie, qu'on appelait par mépris la souillon.",
  },
  "Stridulation": {
    scene: "Une après-midi d'été en Provence : le chant des cigales, sans fin. Leur stridulation.",
  },
  "Succinct": {
    scene: "« Résume-moi le film en trois mots. » Une réponse succincte : brève.",
    piege: "On prononce « suk-sin ».",
  },
  "Surélever": {
    scene: "La maison est inondable : on la surélève d'un mètre sur des pilotis.",
  },
  "Tarauder": {
    scene: "Est-ce qu'il a eu raison de partir ? La question le taraude, le ronge, nuit après nuit.",
  },
  "Tarir": {
    scene: "En plein été, la source finit par tarir : plus une goutte.",
    degainer: "« Ne pas tarir d'éloges » : faire des compliments sans fin.",
  },
  "Tarpin": {
    scene: "« Il fait tarpin chaud ! » À Marseille, tarpin veut dire très, beaucoup.",
  },
  "Tartarinade": {
    scene: "Il raconte avoir chassé le lion en Afrique… alors qu'il n'a jamais quitté son village. Une tartarinade.",
    origine: "Tartarin de Tarascon, le héros vantard d'Alphonse Daudet.",
  },
  "Taxinomie": {
    scene: "Règne, embranchement, classe, ordre, famille, genre, espèce. Le rangement du vivant en tiroirs. La taxinomie.",
    piege: "On dit aussi « taxonomie ».",
  },
  "Télégraphique": {
    scene: "« Arrivé. Fatigué. Rappelle demain. » Pas un mot de trop. Un style télégraphique.",
    origine: "Au temps du télégraphe, chaque mot coûtait cher.",
  },
  "Tendancieux": {
    scene: "Le journal ne cite que les témoins qui vont dans son sens. Un article tendancieux : il cache mal son parti pris.",
  },
  "Terreau": {
    scene: "Une terre noire et riche où tout pousse. Le terreau.",
    aussi: "Au figuré, la misère est le terreau de la révolte : le milieu où elle grandit.",
  },
  "Titulariser": {
    scene: "Après des années de contrats précaires, elle est enfin titularisée : son poste devient définitivement le sien.",
  },
  "Tollé": {
    scene: "L'annonce de la hausse des prix déclenche un tollé : des cris d'indignation de partout.",
  },
  "Transcendantalisme": {
    scene: "Thoreau part vivre seul deux ans dans une cabane au bord d'un lac, pour écouter la nature et lui-même. C'est l'esprit du transcendantalisme américain.",
  },
  "Transgressif": {
    scene: "Un artiste qui expose ce qu'on n'ose pas montrer, qui brise les tabous de son époque. Une œuvre transgressive.",
  },
  "Trimer": {
    scene: "Douze heures par jour sur le chantier, sous la pluie, pour un petit salaire. Il trime.",
  },
  "Trinquer": {
    scene: "« À ta santé ! » Les verres s'entrechoquent. On trinque.",
    aussi: "En familier, trinquer, c'est aussi subir les conséquences : « Ce sont toujours les mêmes qui trinquent. »",
  },
  "Trois-mâts": {
    scene: "Toutes voiles dehors, un grand voilier à trois mâts fend l'océan. Un trois-mâts.",
  },

  // Série 15
  "Unilatéral": {
    scene: "Il a décidé seul de rompre le contrat, sans demander l'avis de l'autre partie. Une décision unilatérale : d'un seul côté.",
  },
  "Va-tout": {
    scene: "Il ne lui reste qu'une poignée de jetons. Il les pousse tous au centre de la table. Il joue son va-tout : il risque tout.",
  },
  "Verticalité": {
    scene: "Les gratte-ciel de New York, tout en hauteur. Leur verticalité donne le vertige.",
    aussi: "Dans une entreprise, la verticalité, c'est une hiérarchie où les ordres descendent d'en haut.",
  },
  "Vitupération": {
    scene: "Le critique publie trois pages de reproches furieux contre le film. Une vitupération : un blâme violent.",
  },
  "Volage": {
    scene: "Une semaine avec l'une, la suivante avec l'autre, jamais de promesse. Un cœur volage.",
  },
  "Volatil": {
    scene: "Ouvre un flacon de parfum, et l'odeur se répand puis disparaît : le parfum est volatil, il s'évapore.",
    aussi: "Au figuré, un marché volatil change brutalement d'un jour à l'autre.",
  },
  "Martingale": {
    scene: "Au casino, il double sa mise à chaque perte, persuadé qu'il finira forcément par gagner. Sa martingale le ruine en une soirée.",
    aussi: "C'est aussi la demi-ceinture cousue au dos d'un manteau.",
  },
  "Corrélat": {
    scene: "La liberté a un corrélat : la responsabilité. L'une ne va pas sans l'autre.",
  },
  "Inusité": {
    scene: "« Gourgandine », « vespasienne », « ribaude » : des mots que plus personne n'emploie. Ils sont inusités.",
  },
  "Rétrospectivement": {
    scene: "Sur le moment, il trouvait ce job horrible. Rétrospectivement, c'est là qu'il a tout appris.",
  },
  "Pêle-mêle": {
    scene: "Dans la valise, chaussettes, livres, chargeur et brosse à dents, jetés pêle-mêle.",
  },
  "Synapse": {
    scene: "Entre deux neurones, un minuscule espace où passe le message nerveux. Chaque fois que tu apprends un mot, de nouvelles synapses se renforcent.",
  },
  "Archétype": {
    scene: "Le vieux sage, le héros qui part à l'aventure, le mentor qui meurt : des personnages qu'on retrouve dans toutes les histoires. Des archétypes.",
  },
  "Comptine": {
    scene: "« Am, stram, gram, pic et pic et colégram… » Le doigt qui passe d'un enfant à l'autre pour désigner celui qui « l'est ». Une comptine.",
  },
  "Balbutiant": {
    scene: "Les premiers mots d'un bébé, hésitants. Et l'aviation en 1905 : une science encore balbutiante, à ses tout débuts.",
  },
  "Continuum": {
    scene: "Le passé, le présent, le futur forment une ligne sans coupure. Un continuum.",
    aussi: "Einstein parle du continuum espace-temps.",
  },
  "Objectiver": {
    scene: "Elle écrit sa colère sur une feuille, puis la relit comme si c'était celle d'une autre. Elle objective son émotion pour mieux la comprendre.",
  },
  "Précariser": {
    scene: "Des contrats d'un mois, renouvelés ou pas au dernier moment. On précarise les salariés : on rend leur vie instable.",
  },
  "Atypique": {
    scene: "Ancien boulanger devenu astronaute, puis peintre : un parcours atypique.",
  },
  "S'étioler": {
    scene: "La plante oubliée dans le placard pâlit, s'allonge, se fane. Elle s'étiole. Et une amitié qu'on n'entretient pas aussi.",
  },
  "Paupérisation": {
    scene: "Un quartier où les commerces ferment un à un, où les familles s'appauvrissent année après année. La paupérisation.",
  },
  "Écumer": {
    scene: "La mer en furie écume contre les rochers. Et lui écume les brocantes chaque dimanche, pour tout rafler.",
  },
  "Repu": {
    scene: "Après le repas de Noël, il se cale dans le fauteuil, déboutonne sa ceinture et soupire : « Je suis repu. »",
  },
  "Joute": {
    scene: "Deux chevaliers en armure se lancent l'un contre l'autre au galop, lance en avant. Une joute.",
    degainer: "« Une joute verbale » : un duel de mots, comme dans le duel d'insultes de l'appli.",
  },
  "Podagre": {
    scene: "Le gros orteil gonflé, brûlant, impossible à poser par terre. La podagre, la goutte du pied, maladie des gourmets d'autrefois.",
    origine: "Lucien de Samosate, auteur grec du IIe siècle, en a fait une tragédie comique.",
  },
  "Comédon": {
    scene: "Devant le miroir, un petit point noir sur le nez. Un comédon.",
  },
  "Docte": {
    scene: "D'une voix docte, il explique l'histoire de la fourchette depuis l'Antiquité. Savant, avec une pointe de pédanterie.",
  },
  "Dais": {
    scene: "Au-dessus du trône, un toit de velours brodé d'or, soutenu par quatre colonnes. Le dais.",
  },
  "Combinatoire": {
    scene: "Avec cinq chemises et quatre pantalons, combien de tenues ? Vingt. C'est de la combinatoire : l'art de compter les combinaisons.",
  },
  "Aristotélicien": {
    scene: "Classer, définir, raisonner pas à pas, chercher la juste mesure entre deux excès. Une démarche aristotélicienne.",
  },
  "Immutabilité": {
    scene: "Les lois de la physique ne changent pas, ici ou à l'autre bout de l'univers. Leur immutabilité est rassurante.",
  },
  "Jaspe": {
    scene: "Une pierre dure aux veines rouges, vertes ou jaunes, qu'on polissait pour en faire des coupes et des bijoux. Le jaspe.",
  },
  "Péripatéticien": {
    scene: "Aristote enseignait en marchant sous les arcades du Lycée, ses élèves derrière lui. Ses disciples étaient appelés les péripatéticiens.",
    piege: "Au féminin, « péripatéticienne » est devenu, par plaisanterie, un mot pour prostituée.",
  },
  "Subversion": {
    scene: "Des affiches détournées, des chansons moqueuses, des idées qui sapent l'autorité de l'intérieur. La subversion.",
  },
  "Atomisme": {
    scene: "Il y a vingt-cinq siècles, Démocrite affirme que tout est fait de grains invisibles et de vide. L'atomisme, deux mille ans avant le microscope.",
  },
  "Onguent": {
    scene: "Dans un petit pot de faïence, une pommade à l'odeur de plantes que la guérisseuse étale sur la brûlure. Un onguent.",
  },
  "Salace": {
    scene: "À la fin du banquet, l'oncle se lance dans une blague grivoise qui fait rougir toute la table. Une plaisanterie salace.",
  },
  "Empyrée": {
    scene: "Pour les Anciens, au-dessus de tous les cieux, la sphère de feu pur où vivaient les dieux. L'empyrée.",
  },
  "Badin": {
    scene: "Un ton léger, une plaisanterie par-ci par-là, rien de sérieux. Une conversation badine.",
  },
  "Camus": {
    scene: "Un nez court et aplati, comme celui d'un carlin. Un nez camus.",
  },
  "Pendeloque": {
    scene: "Les gouttes de cristal qui pendent du lustre et tintent au moindre courant d'air. Des pendeloques.",
  },
  "Spadassin": {
    scene: "Dans une ruelle sombre de Venise, un homme payé pour tuer attend, la main sur son épée. Un spadassin.",
  },
  "Frontispice": {
    scene: "Tu ouvres un vieux livre, et face au titre, une gravure représente l'auteur entouré d'allégories. Le frontispice.",
    aussi: "C'est aussi la façade principale d'un grand bâtiment.",
  },
  "Pamphlet": {
    scene: "Quelques pages imprimées en secret, distribuées sous le manteau, qui ridiculisent le ministre. Un pamphlet.",
  },
  "Occultisme": {
    scene: "Tarot, alchimie, séances de spiritisme, livres de magie : le monde des forces cachées. L'occultisme.",
  },
  "Prêche": {
    scene: "Du haut de la chaire, le prêtre fait son prêche du dimanche. Et ton frère te fait le sien sur ton alimentation.",
  },
  "Édifiant": {
    scene: "La vie d'un saint, racontée pour donner l'exemple : une histoire édifiante.",
    degainer: "Avec ironie : « Le reportage sur le gaspillage était édifiant. » Très instructif, et pas rassurant.",
  },
  "Hâtif": {
    scene: "Il l'a vue sourire à un autre, et il en a conclu qu'elle le trompait. Une conclusion hâtive : faite trop vite.",
  },
  "Psychorigide": {
    scene: "Dîner à 19 h 00 précises, pas 19 h 05. Le même chemin, les mêmes habitudes, et la panique au moindre changement. Il est psychorigide.",
  },
  "Préjudice": {
    scene: "Le voisin a abattu son arbre par erreur. Il a subi un préjudice et demande réparation.",
  },
  "Grog": {
    scene: "Un soir d'hiver, enrhumé, une tasse fumante de rhum, d'eau chaude, de citron et de miel entre les mains. Un grog.",
    origine: "D'après le surnom d'un amiral anglais du XVIIIe siècle, qui fit couper d'eau le rhum de ses marins.",
  },
  "Dissoner": {
    scene: "Deux notes qui grincent ensemble au milieu de la chanson. Elles dissonent.",
  },
  "Dépérir": {
    scene: "Privé de soleil, le rosier perd ses feuilles une à une. Il dépérit. Et le petit commerce aussi, sans clients.",
  },
  "Belek": {
    scene: "« Fais belek, le bus arrive ! » Attention, en argot.",
    origine: "De l'arabe.",
  },
  "Gratter": {
    scene: "« Il me gratte toujours une clope. » Soutirer quelque chose, en argot.",
    aussi: "Et « gratter », c'est aussi gagner un peu, grappiller : « gratter quelques minutes de sommeil ».",
  },
  "Reliure": {
    scene: "Un vieux livre aux tranches dorées, la couverture en cuir patiné qui craque quand on l'ouvre. Sous la reliure, trois siècles de lecteurs.",
  },
  "Esthète": {
    scene: "Il choisit sa tasse selon la couleur du thé et refait trois fois le bouquet sur la table. Un esthète, pour qui la beauté passe avant tout.",
  },
  "Abysses": {
    scene: "À des milliers de mètres sous la mer, dans le noir complet, des poissons lumineux et des créatures jamais vues. Les abysses.",
    aussi: "Au figuré, les abysses de l'âme sont ses gouffres les plus profonds.",
  },
  "Abyssal": {
    scene: "Une fosse océanique abyssale, sans fond visible. Et, avec humour, une ignorance abyssale.",
  },
  "Déclin": {
    scene: "Les colonnes effondrées, les routes envahies d'herbe : l'empire romain en déclin. Il perd sa force, lentement.",
  },
  "Illustre": {
    scene: "« Nous avons ce soir à notre table un hôte illustre. » Tout le monde se retourne : un grand écrivain, célèbre et admiré.",
    degainer: "Avec humour : « un illustre inconnu ».",
  },
  "Habitus": {
    scene: "La façon de tenir sa fourchette, de parler, ce qu'on trouve beau ou vulgaire : tout ça, on l'a appris sans s'en rendre compte, dans son milieu. L'habitus.",
    origine: "Le sociologue Pierre Bourdieu a rendu ce mot célèbre.",
  },
  "Osciller": {
    scene: "Le pendule de l'horloge oscille, de gauche à droite. Et lui oscille entre rire et larmes.",
  },
  "Complaisance": {
    scene: "Il se regarde dans chaque vitrine, se raconte ses propres succès. Une complaisance envers soi-même.",
    aussi: "C'est aussi une indulgence trop grande : « un certificat de complaisance ».",
  },
  "Âpreté": {
    scene: "Le vent glacé qui coupe le visage, le goût d'un vin trop jeune : de l'âpreté, de la rudesse.",
    degainer: "« L'âpreté au gain » : l'avidité acharnée pour l'argent.",
  },
  "Desperado": {
    scene: "Dans les westerns, le hors-la-loi recherché partout, qui n'a plus rien à perdre et tire le premier. Un desperado.",
  },
  "S'arc-bouter": {
    scene: "La voiture est en panne au milieu de la côte. Il s'arc-boute contre le coffre, les pieds bien plantés, et pousse de toutes ses forces.",
  },
  "Prévarication": {
    scene: "Un fonctionnaire qui accepte de l'argent pour fermer les yeux sur un dossier. Une prévarication : il trahit les devoirs de sa charge.",
  },
  "Triumvirat": {
    scene: "À Rome, César, Pompée et Crassus se partagent le pouvoir à trois. Un triumvirat.",
    degainer: "Pour trois amis qui décident de tout : « le triumvirat du bureau ».",
  },
  "Apologie": {
    scene: "Dans son discours, il fait l'apologie de la lenteur : il la défend, en fait l'éloge.",
    piege: "En anglais, « apology » veut dire excuse : faux ami.",
  },
  "Girandole": {
    scene: "Sur la table du banquet, un grand chandelier à plusieurs branches couvertes de bougies. Une girandole.",
    aussi: "C'est aussi une guirlande de lumières, ou une gerbe de feu d'artifice qui tourne.",
  },
  "Dix-neuviémisme": {
    scene: "De grandes fresques familiales, des héros ambitieux, des descriptions de salons : un roman d'aujourd'hui marqué par le goût du XIXe siècle. Du dix-neuviémisme.",
  },
  "Tardif": {
    scene: "Des pommes qui mûrissent en novembre, un premier amour à soixante ans. Tardifs, mais pas moins doux.",
  },
  "Primo, secundo": {
    scene: "« Primo, tu ranges ta chambre. Secundo, tu fais tes devoirs. » Premièrement, deuxièmement, avec une touche de latin.",
  },
  "Entrelacs": {
    scene: "Sur la pierre celtique, des lignes qui se croisent et se recroisent sans fin. Des entrelacs.",
  },
  "Romanesquement": {
    scene: "Ils se sont rencontrés sous la pluie, en ramassant le même livre tombé. Romanesquement : comme dans un roman.",
  },
  "Interrelation": {
    scene: "Les abeilles, les fleurs, le pommier, les oiseaux : tout dépend de tout dans le verger. Des interrelations.",
  },
  "Épilogue": {
    scene: "Le roman est fini, mais une dernière page raconte ce que sont devenus les personnages dix ans plus tard. L'épilogue.",
  },
  "Altérité": {
    scene: "Voyager, rencontrer quelqu'un qui pense, vit, croit autrement, et accepter qu'il soit différent sans vouloir le changer. L'altérité.",
  },
  "Aphorisme": {
    scene: "« Connais-toi toi-même. » Trois mots, une vérité. Un aphorisme : une pensée brève qui frappe.",
  },
  "Religiosité": {
    scene: "Il ne va jamais à l'église, mais allume une bougie avant chaque examen. Une religiosité vague, plus sentie que pratiquée.",
  },
  "Esthétisant": {
    scene: "Des images magnifiques, des couleurs parfaites… et une histoire vide. Un film esthétisant : la forme avant le fond.",
  },
  "Vitalisme": {
    scene: "La vie n'est pas qu'une machine faite de matière : il y a en elle un élan, une force. C'est la pensée du vitalisme.",
  },
  "Intelligentsia": {
    scene: "Les écrivains, les professeurs, les philosophes qui débattent dans les journaux : l'intelligentsia d'un pays.",
    origine: "Le mot est né en Russie au XIXe siècle.",
  },
  "Idylle": {
    scene: "Un été, deux adolescents, des promenades au bord du lac et des lettres le soir. Une idylle : un amour tendre et naïf.",
  },
  "Potentialité": {
    scene: "Dans une graine, il y a tout l'arbre à venir, en puissance. Une potentialité.",
  },
  "Prépondérant": {
    scene: "Dans la décision, l'avis du médecin a été prépondérant : il a pesé plus que tous les autres.",
  },
  "Bureaucratique": {
    scene: "Trois formulaires, quatre guichets, six semaines d'attente pour un tampon. Un enfer bureaucratique.",
  },
  "Forcené": {
    scene: "Barricadé chez lui, il hurle et menace la police. Un forcené : fou furieux.",
    aussi: "« Un travail forcené » est acharné, sans pause.",
  },
  "Inintelligible": {
    scene: "Une ordonnance griffonnée, un message brouillé par le vent. Inintelligible : impossible à comprendre.",
  },
  "Cocaïnomane": {
    scene: "Sherlock Holmes, dans les romans de Conan Doyle, était cocaïnomane : dépendant à la cocaïne.",
  },
  "Pope": {
    scene: "Une longue barbe, une robe noire, un grand chapeau cylindrique. Le pope, prêtre de l'Église orthodoxe, en Russie ou en Grèce.",
  },
  "Rédemption": {
    scene: "Ancien voleur, il consacre sa vie aux enfants des rues. Il cherche sa rédemption : racheter ses fautes.",
  },
  "Comparse": {
    scene: "Le chef de la bande fait le coup, et son comparse surveille la rue. Un complice de second plan.",
    aussi: "Au théâtre, un comparse est un figurant.",
  },
  "Univoque": {
    scene: "« Non. » Pas d'interprétation possible. Une réponse univoque : un seul sens.",
    piege: "Son contraire : équivoque.",
  },
  "Ennoblir": {
    scene: "Son courage dans l'épreuve l'a ennobli : il l'a rendu plus grand moralement.",
    piege: "Ennoblir (donner de la grandeur) ≠ anoblir (donner un titre de noblesse).",
  },
  "Tsariste": {
    scene: "Des palais d'or, une police secrète, un empereur tout-puissant : la Russie tsariste, avant la révolution de 1917.",
  },
  "Prolétarien": {
    scene: "Les ouvriers des usines, des mines, des docks : le monde prolétarien.",
  },
  "Partisan": {
    scene: "Il est partisan de la semaine de quatre jours : il prend parti pour elle.",
    aussi: "Pendant la guerre, les partisans se cachaient dans les forêts pour résister.",
  },
  "Ruisseler": {
    scene: "La pluie ruisselle sur les vitres, la sueur ruisselle sur son front. Couler à flots.",
  },
  "Ébauche": {
    scene: "Quelques traits de fusain sur la toile, une silhouette à peine dessinée. L'ébauche du tableau.",
  },
  "Sibyllin": {
    scene: "« Tu comprendras le moment venu. » Et il part sans rien ajouter. Une réponse sibylline : mystérieuse.",
    origine: "Les sibylles, prêtresses de l'Antiquité, rendaient des oracles obscurs.",
  },
  "Rejeton": {
    scene: "Au pied du vieux tronc coupé, une jeune pousse verte. Un rejeton.",
    aussi: "En familier : « Elle est venue avec ses trois rejetons. » Ses enfants.",
  },
  "Décantation": {
    scene: "On laisse reposer le vin, et le dépôt tombe doucement au fond. C'est la décantation.",
    aussi: "Au figuré, laisser une idée en décantation, c'est la laisser mûrir avant de décider.",
  },

  // Série 16
  "Soubresaut": {
    scene: "Endormi dans le train, il sursaute soudain, tout le corps secoué. Un soubresaut.",
    aussi: "Au figuré : « des soubresauts d'envie », de brusques accès qui reviennent.",
  },
  "Verve": {
    scene: "Il raconte son voyage avec tant d'esprit et d'entrain que toute la table pleure de rire. Quelle verve !",
    degainer: "« Ma spécialité, ce n'est pas la verve, c'est la nourriture » : à chacun son talent.",
  },
  "Gastrique": {
    scene: "Trop de fête, trop de fromage, trop de vin : le lendemain, de petits nœuds dans l'estomac. Des troubles gastriques.",
  },
  "Affairiste": {
    scene: "Il achète, revend, fait des montages compliqués, et ferme les yeux sur tout ce qui rapporte. Un affairiste : le profit avant les scrupules.",
  },
  "Réfractaire": {
    scene: "Les briques du four résistent à des milliers de degrés : elles sont réfractaires.",
    aussi: "Une personne réfractaire résiste, refuse. « Je ne suis pas réfractaire à l'idée » : je ne suis pas contre.",
  },
  "Ramification": {
    scene: "Le tronc se divise en branches, les branches en rameaux, les rameaux en brindilles. Des ramifications.",
    aussi: "Une affaire peut avoir des ramifications jusqu'à l'étranger.",
  },
  "Allégorie": {
    scene: "Une femme aux yeux bandés, une balance à la main : c'est la Justice. Une idée abstraite qui prend corps. Une allégorie.",
  },
  "Lyrique": {
    scene: "Un poème où le poète crie son amour, son chagrin, sa joie à la première personne. Lyrique.",
    aussi: "L'art lyrique, c'est aussi l'opéra.",
  },
  "Aliénation": {
    scene: "Huit heures par jour à faire le même geste, sans savoir à quoi il sert, et le soir on ne se reconnaît plus. L'aliénation : devenir étranger à soi-même.",
  },
  "Solennité": {
    scene: "Le silence dans la salle, les robes noires, le juge qui se lève. Toute la solennité d'un procès.",
  },
  "Assomption": {
    scene: "En philosophie, l'assomption, c'est le fait d'accepter, d'assumer pleinement : l'assomption du négatif, c'est regarder le pire en face.",
    aussi: "Le 15 août, les catholiques fêtent l'Assomption : la montée de Marie au ciel.",
  },
  "Hérissé": {
    scene: "Le chat face au chien : le dos rond, les poils dressés. Hérissé.",
    aussi: "Au figuré, une réalité hérissée de difficultés.",
  },
  "Chérir": {
    scene: "Une vieille lettre de sa mère, gardée dans un tiroir depuis trente ans, relue les soirs de tristesse. Il la chérit.",
  },
  "Fourmillement": {
    scene: "Vue d'en haut, la place du marché : des gens partout, qui vont, viennent, se croisent. Un fourmillement.",
    aussi: "Et après être resté assis en tailleur, des fourmillements dans les jambes.",
  },
  "Esquisser": {
    scene: "En trois coups de crayon, elle esquisse un visage. Et lui esquisse un sourire : il le commence à peine.",
  },
  "Terminologie": {
    scene: "« Myocarde », « tachycardie », « infarctus » : chaque métier a ses mots. La terminologie médicale.",
  },
  "Encéphale": {
    scene: "Le cerveau, le cervelet, le tronc cérébral : tout ce qui loge dans la boîte crânienne. L'encéphale.",
  },
  "Névrosé": {
    scene: "Il vérifie dix fois que la porte est fermée, s'inquiète de tout, ne dort pas. En familier, on le dit névrosé.",
  },
  "Converger": {
    scene: "Toutes les routes de la région convergent vers la grande ville. Et tous les indices convergent vers le jardinier.",
  },
  "Surabondance": {
    scene: "Trois cents chaînes de télé, et rien à regarder. Une surabondance qui étouffe.",
  },
  "Congestionné": {
    scene: "Après avoir crié, il a le visage rouge et gonflé. Congestionné.",
    aussi: "Les routes du vendredi soir aussi sont congestionnées : bouchées.",
  },
  "Méridional": {
    scene: "L'accent qui chante, les cigales, les platanes : la France méridionale, celle du sud.",
  },
  "Melting-pot": {
    scene: "Dans une rue de New York, on entend dix langues, on mange vingt cuisines. Un melting-pot.",
  },
  "Dialectal": {
    scene: "Un mot que seuls les gens de la vallée emploient. Un mot dialectal, d'un parler régional.",
  },
  "Plébéien": {
    scene: "À Rome, d'un côté les patriciens, les grandes familles ; de l'autre, la plèbe, le peuple. Les plébéiens.",
  },
  "Va-nu-pieds": {
    scene: "Un gamin des rues, pieds nus sur les pavés, vêtements trop grands. Un va-nu-pieds.",
  },
  "Braillard": {
    scene: "Au fond du bus, un groupe chante à tue-tête et parle si fort que tout le monde les entend. Des braillards.",
  },
  "Néoréalisme": {
    scene: "Rome, après la guerre : des films tournés dans la rue, avec de vrais ouvriers et de vrais enfants, sur la misère de tous les jours. Le néoréalisme italien.",
  },
  "Sabbat": {
    scene: "Dans le judaïsme, du vendredi soir au samedi soir, le jour de repos. Le sabbat.",
    aussi: "Dans les légendes, le sabbat est aussi l'assemblée des sorcières à minuit, autour d'un feu.",
  },
  "Gynécée": {
    scene: "Dans la maison grecque antique, la partie réservée aux femmes. Le gynécée.",
    aussi: "Par extension, un lieu où vivent surtout des femmes.",
  },
  "Fausset": {
    scene: "Il imite sa tante avec une petite voix aiguë et forcée. Une voix de fausset.",
  },
  "Grotesque": {
    scene: "Un clown avec un nez énorme, des chaussures géantes, qui se prend pour un roi. Ridicule et bizarre : grotesque.",
  },
  "Flaubertien": {
    scene: "Chaque phrase relue à voix haute, chaque mot pesé, des jours sur un paragraphe. Un perfectionnisme flaubertien.",
    origine: "Flaubert passait ses phrases au « gueuloir » : il les hurlait pour vérifier leur rythme.",
  },
  "Marteler": {
    scene: "Le forgeron martèle le fer rouge. Et le professeur martèle chaque mot de la règle, pour qu'elle rentre bien.",
  },
  "S'enliser": {
    scene: "La voiture s'enfonce dans le sable, les roues tournent dans le vide. Elle s'enlise. Comme les négociations, qui n'avancent plus.",
  },
  "Breloque": {
    scene: "Sur son bracelet, un petit cœur, une tour Eiffel, un fer à cheval. Des breloques.",
  },
  "Opale": {
    scene: "Une pierre laiteuse qui, quand on la tourne, s'allume de reflets bleus, verts, roses. Une opale.",
  },
  "Plutonien": {
    scene: "Le granit s'est formé dans les profondeurs brûlantes de la Terre, lentement refroidi. Une roche plutonienne.",
    origine: "Pluton, dieu des Enfers.",
  },
  "Raptus": {
    scene: "Calme d'ordinaire, il est pris soudain d'un accès de colère incontrôlable, puis retombe. Un raptus.",
  },
  "Saphique": {
    scene: "Un poème d'amour d'une femme pour une autre femme. Saphique.",
    origine: "Sappho, poétesse grecque de l'île de Lesbos, au VIIe siècle avant notre ère.",
  },
  "Amoralité": {
    scene: "Le bien, le mal ? Il ne se pose même pas la question. Ce n'est pas de la méchanceté : c'est de l'amoralité, l'absence de morale.",
    piege: "Amoral (sans morale) ≠ immoral (contre la morale).",
  },
  "Coercition": {
    scene: "Menaces, amendes, prison : tous les moyens pour forcer quelqu'un à obéir. La coercition.",
  },
  "Émaner": {
    scene: "Une grande douceur émane d'elle : elle s'en dégage, comme une lumière.",
  },
  "Mezouzah": {
    scene: "À l'entrée d'une maison juive, fixé au montant de la porte, un petit étui contient un parchemin avec un verset de la Torah. La mezouzah.",
  },
  "Aride": {
    scene: "Un désert de cailloux, pas une goutte d'eau. Aride.",
    aussi: "Au figuré, un sujet aride est austère et sans charme.",
  },
  "Sédimenter": {
    scene: "Au fond du lac, la boue se dépose, couche après couche, depuis des siècles. Elle sédimente.",
    aussi: "Au figuré, les souvenirs sédimentent dans la mémoire.",
  },
  "Oscillation": {
    scene: "Le balancier de l'horloge qui va et vient. Et l'humeur qui passe du rire aux larmes. Des oscillations.",
  },
  "Se camper": {
    scene: "Il se plante au milieu du salon, les mains sur les hanches, le menton levé. Il se campe, prêt à en découdre.",
  },
  "Coi": {
    scene: "La question l'a pris de court : il reste coi, sans un mot.",
    degainer: "« Je m'en irai coi » : je partirai sans rien dire.",
  },
  "Immanent": {
    scene: "La justice ne vient pas d'en haut : elle est dans les choses mêmes. Une justice immanente.",
  },
  "Mnémonique": {
    scene: "« Mais où est donc Ornicar ? » pour retenir mais, ou, et, donc, or, ni, car. Un moyen mnémonique.",
  },
  "Métrique": {
    scene: "Compter les syllabes, les accents, les rimes d'un vers. La métrique.",
    aussi: "Le système métrique, lui, c'est le mètre, le litre, le kilo.",
  },
  "Paroxyton": {
    scene: "En espagnol, « casa » se prononce en appuyant sur l'avant-dernière syllabe. Un mot paroxyton.",
  },
  "Proparoxyton": {
    scene: "« Música », « teléfono » : en espagnol, l'accent tombe sur la troisième syllabe en partant de la fin. Des mots proparoxytons.",
  },
  "Ostraciser": {
    scene: "Plus personne ne lui adresse la parole, on l'exclut des repas, des sorties. On l'ostracise.",
  },
  "Déléguer": {
    scene: "Elle ne peut pas tout faire seule : elle confie les courses à l'un, les invitations à l'autre. Elle délègue.",
  },
  "Ormeau": {
    scene: "Dans les vieux poèmes, les bergers se reposent à l'ombre d'un tendre ormeau, un jeune orme.",
    aussi: "En Bretagne, l'ormeau est aussi un coquillage nacré très recherché.",
  },
  "Délasser": {
    scene: "Après la semaine, un bain chaud et un livre pour se délasser : se reposer.",
  },
  "Languir": {
    scene: "« Languirai-je encore longtemps ? » Attendre, s'impatienter, en perdant ses forces.",
  },
  "Ritournelle": {
    scene: "Le petit refrain qui revient entre les couplets. Et la même plainte qu'il répète sans cesse : toujours la même ritournelle.",
  },
  "La nue": {
    scene: "Dans les poèmes, le ciel et les nuages s'appellent la nue. « La nue enflammée » d'un coucher de soleil.",
    degainer: "« Porter aux nues » : couvrir d'éloges. « Tomber des nues » : être stupéfait.",
  },
  "Déblatérer": {
    scene: "Depuis une heure, il déblatère contre son voisin : le bruit, la haie, la voiture. Dire du mal, longuement.",
  },
  "Clystère": {
    scene: "Dans « Le Malade imaginaire », l'apothicaire arrive avec sa grosse seringue pour soigner Argan par l'arrière. Un clystère : un lavement.",
  },
  "Détersif": {
    scene: "« Un petit clystère détersif », écrit l'apothicaire de Molière sur sa facture : un lavement qui nettoie.",
  },
  "Catholicon": {
    scene: "Un remède miracle qui guérirait tout, de la fièvre à la mélancolie. Les médecins de Molière le prescrivaient : le catholicon.",
  },
  "Rhubarbe": {
    scene: "En compote, ses tiges roses sont acidulées. Mais chez Molière, la rhubarbe était surtout un remède purgatif.",
  },
  "Rosat": {
    scene: "Du miel parfumé aux pétales de rose : du miel rosat, remède doux des apothicaires.",
  },
  "Julep": {
    scene: "Une potion sucrée, parfumée, pour calmer les nerfs avant de dormir. Le julep.",
  },
  "Soporatif": {
    scene: "« Un julep soporatif et somnifère » : chez Molière, l'apothicaire invente un mot pour dire qu'il fait dormir.",
  },
  "Purgatif": {
    scene: "Un remède pour vider l'intestin, le grand traitement des médecins de Molière. Purgatif.",
  },
  "Corroboratif": {
    scene: "« Une potion purgative et corroborative » : qui purge, puis qui donne des forces. Le jargon des médecins du XVIIe siècle.",
  },
  "Séné": {
    scene: "Une plante venue d'Orient, laxative, que les apothicaires prescrivaient à tour de bras. Le séné.",
  },
  "Astringent": {
    scene: "Une lotion qui resserre les pores de la peau, un fruit vert qui assèche la bouche. Astringent.",
  },
  "Carminatif": {
    scene: "Une tisane de fenouil après un repas trop lourd, pour chasser les gaz. Un remède carminatif.",
  },
  "Dulcorer": {
    scene: "Une potion trop amère : l'apothicaire ajoute du sirop pour la dulcorer, l'adoucir en sucrant.",
  },
  "Lénifier": {
    scene: "Un baume qui apaise la brûlure. Et des paroles qui calment, parfois trop : des propos lénifiants.",
  },
  "Bézoard": {
    scene: "Une petite boule dure trouvée dans l'estomac de certaines chèvres, qu'on croyait capable de neutraliser les poisons. Le bézoard.",
  },
  "Carogne": {
    scene: "« Carogne ! » crie Argan à sa servante qui lui tient tête. Une vieille injure de Molière pour une femme qu'on juge méchante.",
  },
  "Carne": {
    scene: "Un steak dur comme une semelle : de la carne. Et un vieux cheval fatigué, aussi.",
    aussi: "Dans la vieille langue, la carne, c'est aussi l'angle, le coin d'une pierre ou d'un volet.",
  },
  "S'égosiller": {
    scene: "Il crie le prénom de son chien dans tout le parc, jusqu'à en perdre la voix. Il s'égosille.",
  },
  "Ouïr": {
    scene: "« Je suis prêt à vous ouïr. » Entendre, écouter, dans la langue d'autrefois.",
    degainer: "Il survit dans « par ouï-dire » et dans « l'ouïe ».",
  },
  "S'aheurter": {
    scene: "Elle s'est aheurtée à cette idée et rien ne l'en fera démordre. S'obstiner, en vieux français.",
  },
  "Invective": {
    scene: "« Menteur ! Incapable ! Traître ! » Des paroles violentes lancées à la figure. Des invectives.",
  },
  "Démordre": {
    scene: "Il a dit que la Terre était plate, et il n'en démordra pas, même devant les photos de la NASA.",
  },
  "Bagatelle": {
    scene: "« Ce cadeau ? Une bagatelle ! » Une chose de peu de valeur.",
    degainer: "Avec ironie : « Il a dépensé la bagatelle de dix mille euros. »",
  },
  "Effronterie": {
    scene: "Pris la main dans le sac, il demande en plus qu'on lui rende la monnaie. Quelle effronterie !",
  },
  "Impertinence": {
    scene: "La servante de Molière répond à son maître, le contredit, se moque de lui. Une impertinence délicieuse.",
  },
  "Doucereux": {
    scene: "« Mais oui, ma chérie, tout ce que tu voudras… » Un ton doucereux, sucré en surface, et faux.",
  },
  "Complaire": {
    scene: "« Je ne songe qu'à vous complaire. » Chercher à faire plaisir, en tout.",
    aussi: "« Se complaire dans » : y prendre plaisir, parfois un peu trop.",
  },
  "Tressaillir": {
    scene: "Une porte claque dans le silence, et elle tressaille, le cœur battant.",
  },
  "Aplanir": {
    scene: "Le bulldozer aplanit le terrain. Et un bon médiateur aplanit les difficultés entre deux familles.",
  },
  "Quérir": {
    scene: "« Allez quérir le médecin, vite ! » Aller chercher, dans la langue de Molière.",
  },
  "Usurier": {
    scene: "Il te prête cent euros, et en exige deux cents à la fin du mois. Un usurier.",
  },
  "Polichinelle": {
    scene: "Un personnage de théâtre bossu, au nez crochu, qui fait rire les enfants. Polichinelle.",
    degainer: "« Un secret de Polichinelle » : un secret que tout le monde connaît.",
  },
  "Intermède": {
    scene: "Entre deux actes de la pièce, des danseurs et des musiciens viennent divertir le public. Un intermède.",
    aussi: "Plus largement, une pause entre deux moments : « un intermède ensoleillé entre deux averses ».",
  },
  "Sérénade": {
    scene: "Sous le balcon, à la nuit tombée, un amoureux joue de la guitare pour sa belle. Une sérénade.",
  },
  "Négoce": {
    scene: "Du vin, des épices, des étoffes achetés ici, revendus là. Le négoce.",
  },
  "Dragonne": {
    scene: "La boucle de cuir au bout du bâton de ski, qu'on passe au poignet pour ne pas le perdre. La dragonne.",
  },
  "Inexorable": {
    scene: "Les grains du sablier qui tombent, un par un, sans qu'on puisse rien y faire. La marche inexorable du temps.",
  },
  "Luth": {
    scene: "Un instrument au dos bombé comme une poire, aux cordes pincées, roi des cours de la Renaissance. Le luth.",
  },

  // Série 17, la dernière
  "Poitevin": {
    scene: "Les marais aux canaux verts, le chabichou, le Futuroscope : tout ce qui vient du Poitou est poitevin.",
  },
  "Impudent": {
    scene: "Pris en train de mentir, il te regarde droit dans les yeux et recommence. Impudent : insolent, sans la moindre honte.",
  },
  "Pistole": {
    scene: "« Deux pistoles pour ce cheval ! » Dans les romans de cape et d'épée, on paie en pièces d'or : des pistoles.",
  },
  "Croquignole": {
    scene: "Une pichenette sur le bout du nez, pour taquiner. Une croquignole.",
    aussi: "C'est aussi un petit biscuit sec. Et en familier, « croquignolet » veut dire mignon.",
  },
  "Céans": {
    scene: "« Le maître de céans vous attend au salon. » Ici, dans cette maison, dans la langue de Molière.",
  },
  "Se dédire": {
    scene: "Hier, il avait promis de venir. Aujourd'hui, il se dédit : il revient sur sa parole.",
    degainer: "Dans Molière : « Je me dédis de tout ce que je disais. »",
  },
  "Mander": {
    scene: "« Mandez le notaire ! » Le roi fait venir quelqu'un, le convoque. Il le mande.",
  },
  "Révérer": {
    scene: "Dans le village, on révère la vieille institutrice : on l'honore avec un profond respect.",
  },
  "Héliotrope": {
    scene: "Le matin face à l'est, le soir face à l'ouest : ses fleurs suivent le soleil toute la journée. L'héliotrope.",
    origine: "Du grec : « qui se tourne vers le soleil ».",
  },
  "Dorénavant": {
    scene: "« Dorénavant, je me lèverai à six heures. » À partir de maintenant… au moins jusqu'à lundi.",
  },
  "Appendre": {
    scene: "Dans le temple, le guerrier vainqueur suspend son bouclier en offrande aux dieux. Il l'append.",
  },
  "Augurer": {
    scene: "Un beau soleil le jour du mariage : de quoi bien augurer de l'avenir. Prévoir d'après des signes.",
    origine: "À Rome, les augures lisaient l'avenir dans le vol des oiseaux.",
  },
  "Mièvre": {
    scene: "Des cœurs roses, des petits chats et des phrases sucrées. Un film mièvre : d'une gentillesse fade.",
    aussi: "Chez Molière, mièvre voulait dire au contraire vif et malicieux : un enfant « mièvre et éveillé ».",
  },
  "Régent": {
    scene: "Louis XV n'a que cinq ans quand il devient roi. Philippe d'Orléans, un prince de la famille, gouverne à sa place : c'est le Régent.",
    aussi: "Dans les collèges d'autrefois, le régent était le professeur.",
  },
  "Gnoséologique": {
    scene: "« Comment pouvons-nous connaître le monde ? » Une question gnoséologique, qui porte sur la connaissance elle-même.",
  },
  "Phénoménologie": {
    scene: "Ne te demande pas ce qu'est vraiment une tasse de café : décris comment elle t'apparaît, sa chaleur, son odeur, sa couleur. C'est la démarche de la phénoménologie.",
  },
  "Vectoriel": {
    scene: "Une flèche qui a une direction et une force : le vent qui pousse le voilier vers le nord-est. Un vecteur.",
    aussi: "Une image vectorielle peut s'agrandir à l'infini sans devenir floue.",
  },
  "Monade": {
    scene: "Pour Leibniz, l'univers est fait de petites unités simples, sans parties, chacune reflétant le monde entier à sa façon. Les monades.",
  },
  "Réfraction": {
    scene: "Plonge une paille dans un verre d'eau : elle a l'air cassée à la surface. C'est la réfraction : la lumière dévie en changeant de milieu.",
  },
  "Bipartition": {
    scene: "La cellule se divise en deux cellules identiques. Une bipartition.",
  },
  "Anthropologique": {
    scene: "Pourquoi tous les peuples racontent-ils des histoires, fêtent-ils les morts, partagent-ils la nourriture ? Des questions anthropologiques.",
  },
  "Égratigner": {
    scene: "Le chat t'égratigne la main en jouant. Et le critique égratigne gentiment le film : une petite pique, pas plus.",
  },
  "Bidimensionnel": {
    scene: "Une feuille de papier, un dessin, un écran : hauteur et largeur, pas de profondeur. Bidimensionnel.",
  },
  "Tâtonner": {
    scene: "La lumière est coupée : il avance dans le noir, la main sur le mur, à la recherche de l'interrupteur. Il tâtonne.",
    aussi: "Au figuré, on tâtonne avant de trouver la bonne méthode.",
  },
  "Substituer": {
    scene: "Pas de beurre ? Elle substitue de l'huile d'olive : elle la met à la place.",
  },
  "Vélocité": {
    scene: "Les doigts du pianiste courent sur les touches à une vitesse folle. Une vélocité impressionnante.",
  },
  "Cachet": {
    scene: "Sur l'enveloppe, la cire rouge et le sceau du roi : le cachet.",
    aussi: "Une vieille maison qui « a du cachet » a un charme bien à elle. Un cachet d'aspirine, c'est un comprimé. Et le cachet d'un artiste, c'est sa paie.",
  },
  "Chauler": {
    scene: "Dans les vergers, au printemps, on peint le bas des troncs en blanc pour les protéger. On les chaule.",
  },
  "Cognassier": {
    scene: "Au fond du jardin, un arbre aux fruits jaunes, durs, au parfum incroyable, qu'on ne mange qu'en gelée. Le cognassier, l'arbre des coings.",
  },
  "Se cabrer": {
    scene: "Un serpent sur le chemin, et le cheval se dresse sur ses pattes arrière. Il se cabre.",
    aussi: "Au figuré, quelqu'un se cabre quand il refuse brusquement.",
  },
  "Étrille": {
    scene: "À l'écurie, une brosse en fer à dents courtes pour nettoyer le poil du cheval. L'étrille.",
    aussi: "C'est aussi un petit crabe des côtes bretonnes.",
  },
  "Proue": {
    scene: "À l'avant du navire, la pointe qui fend les vagues. La proue.",
    piege: "L'arrière, c'est la poupe.",
  },
  "Ténu": {
    scene: "Un fil de soie, un murmure, un espoir. Si fin qu'on le perçoit à peine : ténu.",
  },
  "Prosodie": {
    scene: "La musique d'une phrase : où on appuie, où on monte, où on ralentit. Un Québécois et un Marseillais disent les mêmes mots avec une autre prosodie.",
  },
  "Esplanade": {
    scene: "Devant le château, un immense espace plat et dégagé, où l'on se promène le dimanche. L'esplanade.",
  },
  "Encapuchonné": {
    scene: "Sous la pluie, une silhouette encapuchonnée traverse la place, la tête cachée sous un capuchon.",
  },
  "Labile": {
    scene: "Un parfum qui s'évapore, une humeur qui change d'une minute à l'autre, une trace qui s'efface. Labile : instable.",
  },
  "Crécerelle": {
    scene: "Au bord de l'autoroute, un petit faucon roux reste immobile dans le ciel, battant des ailes sur place, avant de plonger. La crécerelle.",
  },
  "Photogramme": {
    scene: "Un film, c'est vingt-quatre images fixes par seconde. Chacune d'elles est un photogramme.",
  },
  "Crânerie": {
    scene: "Il traverse le champ de tir en sifflotant, les mains dans les poches. Une bravoure un peu provocante : de la crânerie.",
  },
  "Promptitude": {
    scene: "Le serveur remplit ton verre avant même qu'il soit vide. Quelle promptitude !",
  },
  "Inclination": {
    scene: "Dès l'enfance, il avait une inclination pour la musique : un penchant naturel.",
    degainer: "Chez Molière : « avoir de l'inclination pour quelqu'un », c'est être attiré par lui.",
  },
  "Dannunzien": {
    scene: "Des capes, des poèmes enflammés, des amours théâtrales, des vols au-dessus de Vienne en pleine guerre. Un style dannunzien.",
    origine: "Gabriele D'Annunzio, poète italien flamboyant du début du XXe siècle.",
  },
  "Phalangiste": {
    scene: "Dans l'Espagne des années 1930, un mouvement fasciste en chemises bleues, qui soutint Franco. Ses membres étaient les phalangistes.",
  },
  "Understatement": {
    scene: "Sous un déluge, un Anglais lève les yeux et dit : « Un peu humide, aujourd'hui. » Dire moins qu'on ne pense, avec flegme : l'understatement.",
  },
  "Pléiade": {
    scene: "Une pléiade de stars sur le tapis rouge : un groupe de personnes remarquables.",
    aussi: "La Pléiade, au XVIe siècle, c'étaient sept poètes réunis autour de Ronsard et Du Bellay.",
  },
  "Néopositivisme": {
    scene: "« Si on ne peut pas le vérifier par l'expérience ou la logique, ça n'a pas de sens. » La règle stricte des néopositivistes de Vienne, au XXe siècle.",
  },
  "Érotomane": {
    scene: "En psychiatrie, l'érotomane est persuadé qu'une personne, souvent célèbre, est secrètement amoureuse de lui.",
  },
  "Soûlard": {
    scene: "Accoudé au comptoir dès dix heures du matin, il ne sait plus très bien qui il est. Un soûlard.",
  },
  "Vacuité": {
    scene: "Trois heures de discours, et pas une idée. La vacuité du propos : le vide.",
  },
  "Parturiente": {
    scene: "À la maternité, la sage-femme encourage la parturiente : la femme en train d'accoucher.",
  },
  "Ethnologue": {
    scene: "Elle a vécu deux ans dans un village d'Amazonie, à noter les rites, les mythes, les gestes du quotidien. C'est une ethnologue.",
  },
  "Se ramifier": {
    scene: "La rivière se ramifie en mille bras dans le delta. Et un réseau criminel se ramifie dans tout le pays.",
  },
  "Techniciste": {
    scene: "« Une appli réglera le problème. » Pour lui, la technique résout tout. Une vision techniciste.",
  },
  "Symbolisme": {
    scene: "« Il pleure dans mon cœur comme il pleut sur la ville. » Verlaine ne décrit pas sa tristesse, il la suggère. C'est le symbolisme.",
  },
  "Philologie": {
    scene: "Comparer les vieux manuscrits, retrouver le texte original, comprendre chaque mot dans sa langue d'époque. La philologie.",
  },
  "Rudesse": {
    scene: "La rudesse d'un hiver en montagne. Et celle d'un vieux paysan, qui cache souvent un cœur tendre.",
  },
  "S'enclore": {
    scene: "Il s'enclôt dans son jardin, derrière de hauts murs, et ne voit plus personne. Il se retranche.",
  },
  "Luire": {
    scene: "Dans la nuit, les yeux du chat luisent. Et une lueur d'espoir luit au bout du tunnel.",
  },
  "Voirie": {
    scene: "Les rues, les trottoirs, les égouts, les poubelles : tout ce que la mairie entretient. La voirie.",
    aussi: "Jadis, la voirie était aussi le dépôt d'ordures.",
  },
  "S'appesantir": {
    scene: "« Je ne vais pas m'appesantir sur les détails. » Je ne vais pas insister longuement.",
  },
  "Poreux": {
    scene: "Une éponge, une brique, une pierre ponce : pleines de petits trous qui laissent passer l'eau. Poreuses.",
    aussi: "Au figuré, une frontière poreuse laisse tout passer.",
  },
  "Bariolé": {
    scene: "Un châle mexicain aux rayures rouges, jaunes, vertes, bleues, toutes mélangées. Bariolé.",
  },
  "Exégète": {
    scene: "Il passe sa vie à expliquer chaque phrase d'un seul livre, mot par mot, depuis quarante ans. Un exégète.",
  },
  "Anthropomorphe": {
    scene: "Une racine de mandragore qui ressemble à un petit bonhomme, un robot à deux bras et deux jambes. Anthropomorphe : en forme humaine.",
  },
  "Appendice": {
    scene: "À la fin du livre, des cartes et des documents en plus : l'appendice.",
    aussi: "Dans le ventre, un petit prolongement de l'intestin qui peut s'enflammer : l'appendicite.",
  },
  "Cantique": {
    scene: "À Noël, dans l'église, toute l'assemblée chante ensemble un chant religieux. Un cantique.",
  },
  "Borgésien": {
    scene: "Une bibliothèque infinie, un livre dont les pages se multiplient, un labyrinthe de miroirs. Un récit borgésien.",
    origine: "Jorge Luis Borges, écrivain argentin, maître des paradoxes et des labyrinthes.",
  },
  "Prosateur": {
    scene: "Victor Hugo était poète, mais aussi un immense prosateur : il écrivait en prose, comme dans « Les Misérables ».",
  },
  "Régir": {
    scene: "Les lois de la gravité régissent le mouvement des planètes. Et un règlement régit la vie de l'immeuble.",
  },
  "Ontologique": {
    scene: "« Pourquoi y a-t-il quelque chose plutôt que rien ? » La question ontologique par excellence : celle de l'être.",
  },
  "Contigu": {
    scene: "Deux chambres contiguës, séparées par une simple porte. Juste à côté.",
  },
  "Confluent": {
    scene: "À Lyon, le Rhône et la Saône se rejoignent à la pointe de la ville. Le confluent.",
  },
  "Écheveau": {
    scene: "Un fil de laine enroulé en boucle, que le chat a emmêlé dans tout le salon. Un écheveau.",
    aussi: "Au figuré, l'enquêteur démêle l'écheveau d'une affaire.",
  },
  "Inanition": {
    scene: "Perdus dans le désert depuis dix jours, sans vivres. Ils meurent d'inanition.",
    aussi: "Dans « L'Enfer » de Dante, le comte Ugolin, enfermé dans une tour, meurt de faim avec ses fils.",
  },
  "Fructifier": {
    scene: "Les arbres fructifient à la fin de l'été. Et l'argent placé fructifie : il rapporte.",
  },
  "Polyèdre": {
    scene: "Un dé, une pyramide, un diamant taillé : des volumes aux faces planes. Des polyèdres.",
  },
  "Lourdaud": {
    scene: "Il marche sur les pieds de sa cavalière, renverse son verre et rit trop fort. Quel lourdaud !",
  },
  "Corpus": {
    scene: "Tous les poèmes de Baudelaire réunis pour être étudiés en classe. Le corpus.",
  },
  "Cosmogonie": {
    scene: "Au début, le chaos. Puis la nuit pond un œuf, d'où naît l'amour, qui crée le monde. Chaque peuple a sa cosmogonie : son récit de la naissance de l'univers.",
  },
  "Morcelé": {
    scene: "Un territoire morcelé en mille petites parcelles, un récit morcelé en fragments. Divisé en petits morceaux.",
  },
  "Épars": {
    scene: "Après la tempête, des branches éparses dans le jardin. Dispersées çà et là.",
  },
  "Marmoréen": {
    scene: "Une peau d'une blancheur parfaite, un visage froid, immobile. Marmoréen, comme une statue de marbre.",
  },
  "Démotique": {
    scene: "Les Égyptiens avaient l'écriture sacrée des hiéroglyphes, et une écriture plus simple, de tous les jours. Le démotique.",
    aussi: "En Grèce, le démotique est la langue parlée par le peuple.",
  },
  "Vernaculaire": {
    scene: "Au Moyen Âge, les savants écrivent en latin, mais au marché, on parle la langue du pays. La langue vernaculaire.",
  },
  "S'ossifier": {
    scene: "Le cartilage du bébé se durcit peu à peu et devient de l'os. Il s'ossifie.",
    aussi: "Au figuré, une institution qui ne change plus s'ossifie : elle se fige.",
  },
  "Diaspora": {
    scene: "Des familles parties il y a des générations, qui vivent à Montréal, à Paris ou à Dakar, et gardent la langue et les recettes du pays. Une diaspora.",
  },
  "Débauchard": {
    scene: "Fêtes, alcool, nuits blanches, et rien d'autre. Dans les romans d'autrefois, un vieux débauchard.",
  },
  "Cautériser": {
    scene: "Sur le champ de bataille, on brûlait la plaie au fer rouge pour arrêter le sang. On la cautérisait.",
    aussi: "Au figuré, le temps cautérise les blessures du cœur.",
  },
  "Prosélytisme": {
    scene: "Il veut absolument te convertir à son régime, à sa religion, à son groupe de musique. Du prosélytisme.",
  },
  "Tchi": {
    scene: "« T'as rien compris ? — Non, tchi. » Rien du tout, en argot.",
  },
  "Bougre": {
    scene: "« C'est un bon bougre » : un brave type. « Bougre d'idiot ! » : espèce d'idiot. Et « Bougre ! » : un juron à l'ancienne.",
  },
  "Se débrider": {
    scene: "Timide toute la soirée, il monte sur la table au dernier morceau et danse comme un fou. Il se débride : il se lâche.",
  },
  // Série 18 (note du 25 novembre : Calvino, Voltaire, Le Malade imaginaire)
  "Mégoter": {
    scene: "Au resto entre amis, il sort sa calculette pour savoir qui a pris un café de plus. Il mégote : il chipote sur des centimes.",
    degainer: "« Ne mégotons pas sur notre plaisir. » Parfait pour commander le dessert sans culpabiliser.",
    origine: "Vient de « mégot » : au départ, ramasser les bouts de cigarette pour en tirer encore deux bouffées. L'image de l'économie de bouts de chandelle est restée.",
  },
  "Harnachement": {
    scene: "Selle, bride, mors, sangles, étriers : tout ce qu'on met sur un cheval avant de partir. Et quand ton pote part en randonnée avec trois sacs, deux bâtons et une lampe frontale, c'est aussi un harnachement.",
  },
  "Hégélien": {
    scene: "Deux amis se disputent : l'un veut la mer, l'autre la montagne. Ils finissent en Corse, où il y a les deux. Un hégélien te dirait que la contradiction a été dépassée.",
    piege: "Le fameux « thèse, antithèse, synthèse » est presque toujours attribué à Hegel, mais lui-même ne l'a quasiment jamais formulé ainsi : c'est plutôt Fichte et des commentateurs qui l'ont figé en recette.",
  },
  "Malignité": {
    scene: "Il te complimente sur ta coupe devant tout le monde, avec un petit sourire qui veut dire le contraire. Ce n'est pas une méchanceté franche : c'est de la malignité.",
    aussi: "En médecine, on parle de la malignité d'une tumeur : sa capacité à s'étendre.",
  },
  "Condisciple": {
    scene: "Vingt ans après, tu croises quelqu'un qui avait le même prof de philo que toi, au même lycée. Pas forcément un ami : un condisciple, quelqu'un qui a appris à la même école.",
  },
  "Professer": {
    scene: "« Il professe une admiration sans bornes pour Molière » : il le dit haut et fort, à qui veut l'entendre.",
    aussi: "Professer, c'est aussi enseigner : d'où le « professeur ».",
  },
  "Culbute": {
    scene: "Le gamin fait une culbute dans l'herbe, les pieds par-dessus la tête. Et l'entreprise qui fait la culbute, elle, a la tête dans le mur.",
    aussi: "Chez les commerçants, « faire la culbute », c'est revendre au double du prix d'achat. Le même mot pour la faillite et pour le jackpot.",
  },
  "Humorisme": {
    scene: "Pendant deux mille ans, les médecins ont cru que tout se jouait entre quatre liquides : le sang, le flegme, la bile jaune et la bile noire. Trop de l'un, et tu tombais malade. C'était l'humorisme.",
    origine: "Il en reste des mots qu'on emploie tous les jours : sanguin, flegmatique, colérique (la bile) et mélancolique (« bile noire » en grec). Et « être de bonne humeur », c'est avoir ses liquides bien dosés.",
    aussi: "Chez Calvino et d'autres écrivains, l'humorisme désigne aussi une manière de regarder le monde avec humour.",
  },
  "Pars construens": {
    scene: "Tu critiques le plan de tes amis pendant dix minutes. Puis quelqu'un te dit : « D'accord, et toi, tu proposes quoi ? » Il te demande ta pars construens : la partie qui construit.",
    origine: "Expression de Francis Bacon, au XVIIe siècle : d'abord la pars destruens (démolir les idées fausses), puis la pars construens (bâtir à la place).",
  },
  "Cosmologue": {
    scene: "Elle passe ses journées à se demander quelle forme a l'univers, d'où il vient et comment il finira. Elle est cosmologue.",
    aussi: "À ne pas confondre avec l'astronome, qui observe les astres, ni avec le cosmonaute, qui y va.",
  },
  "Axiomatique": {
    scene: "Au Monopoly, on ne discute pas le fait de toucher 200 en passant par la case départ : c'est une règle de base. L'ensemble de ces règles de départ, c'est l'axiomatique du jeu.",
  },
  "Maboule": {
    scene: "« Il a fait 300 kilomètres pour une crêpe ? Il est complètement maboule ! »",
    origine: "De l'arabe « mahbûl », fou, ramené d'Afrique du Nord par les soldats au XIXe siècle.",
  },
  "Pataphysique": {
    scene: "Pourquoi la tartine tombe-t-elle toujours côté beurre ? Un pataphysicien prendrait la question très au sérieux et inventerait une solution parfaitement absurde.",
    origine: "Inventée par Alfred Jarry (le père d'Ubu roi) : « la science des solutions imaginaires ». Un Collège de 'Pataphysique existe vraiment depuis 1948, et c'est en son sein qu'est né l'Oulipo.",
  },
  "Circularité": {
    scene: "« Pourquoi faut-il lui faire confiance ? — Parce qu'il est honnête. — Comment tu le sais ? — Il me l'a dit. » Le raisonnement tourne en rond : c'est de la circularité.",
  },
  "Téméraire": {
    scene: "Sauter du plongeoir de dix mètres le premier jour où tu sais nager : c'est courageux, mais surtout téméraire.",
    origine: "Charles le Téméraire, duc de Bourgogne, a mérité son surnom : il est mort en 1477 en attaquant Nancy en plein hiver avec une armée épuisée.",
  },
  "Universaux": {
    scene: "Tu as vu des milliers de chats. Mais « le chat » en général, celui qui n'est ni roux ni tigré, existe-t-il quelque part ? Au Moyen Âge, des philosophes se sont écharpés là-dessus pendant des siècles : la querelle des universaux.",
  },
  "Gnose": {
    scene: "Certains groupes antiques promettaient que tu serais sauvé non par tes actes, mais parce qu'on t'aurait révélé un savoir secret. Cette connaissance réservée aux initiés, c'est la gnose.",
    origine: "Du grec « gnôsis », connaissance. Quand le savant Thomas Huxley a voulu dire en 1869 qu'on ne peut pas savoir si Dieu existe, il a inventé le mot « agnostique » : celui qui est sans gnose.",
  },
  "Paradoxal": {
    scene: "Plus tu as de choix au restaurant, moins tu arrives à choisir. C'est paradoxal : ça va contre le bon sens, et pourtant c'est vrai.",
  },
  "Insuppressible": {
    scene: "Le fou rire en plein enterrement : tu essaies de le retenir, il revient. Il est insuppressible.",
  },
  "Calembour": {
    scene: "« Le comble pour un électricien ? Ne pas être au courant. » Un jeu sur deux sens du même son : c'est un calembour.",
    degainer: "Victor Hugo trouvait que c'était « la fiente de l'esprit qui vole ». Utile pour accueillir le calembour d'un ami en levant les yeux au ciel.",
  },
  "Algébriser": {
    scene: "Transformer « j'ai trois fois plus de billes que toi, plus deux » en « y = 3x + 2 », c'est algébriser : mettre le monde en formules.",
    origine: "Algèbre vient de l'arabe « al-jabr », remettre en place. En Espagne, un « algebrista » était aussi celui qui remettait les os déboîtés.",
  },
  "Antithétique": {
    scene: "Le jour et la nuit, la cigale et la fourmi, Jean qui rit et Jean qui pleure : des paires qui s'opposent point par point. Elles sont antithétiques.",
  },
  "Mathématisable": {
    scene: "La trajectoire d'un ballon, oui. Le chagrin d'une rupture, beaucoup moins. La question de ce qui est mathématisable passionnait Calvino.",
  },
  "Sizain": {
    scene: "Six vers, et c'est fini : une petite strophe ramassée, qu'on peut apprendre par cœur en marchant. C'est un sizain.",
    aussi: "Ses voisins : le quatrain (4 vers), le quintil (5), le huitain (8), le dizain (10).",
  },
  "Désopilant": {
    scene: "Ton oncle imite la voisine au repas de Noël, et toute la table pleure de rire. Il était désopilant.",
    origine: "« Désopiler », c'était déboucher : on disait « désopiler la rate », parce qu'on croyait que le rire débouchait cet organe et chassait la mélancolie.",
  },
  "Sans heurt": {
    scene: "Le déménagement s'est fait sans heurt : pas un carton cassé, pas une dispute. Tout a glissé.",
  },
  "Analogiquement": {
    scene: "« Le cœur est une pompe » : on comprend le cœur analogiquement, en le comparant à une chose qu'on connaît déjà.",
  },
  "Se heurter à": {
    scene: "Tu proposes ton idée, sûr de toi, et tu te heurtes à un « non » poli mais ferme. Comme une porte vitrée que tu n'avais pas vue.",
  },
  "Oulipo": {
    scene: "Écrire un roman entier sans jamais utiliser la lettre « e » : Georges Perec l'a fait (La Disparition, 1969). C'est l'esprit de l'Oulipo : s'imposer une contrainte pour inventer.",
    origine: "OUvroir de LIttérature POtentielle, fondé en 1960 par Raymond Queneau et François Le Lionnais. Italo Calvino en est devenu membre.",
    degainer: "Raymond Queneau a écrit Cent mille milliards de poèmes : 10 sonnets découpés en bandes, qu'on peut combiner. Il faudrait plus de 190 millions d'années pour tous les lire.",
  },
  "Rire homérique": {
    scene: "Un fou rire si énorme qu'on ne peut plus s'arrêter, à en avoir mal au ventre : un rire homérique.",
    origine: "Dans l'Iliade d'Homère, les dieux de l'Olympe sont pris d'un « rire inextinguible » en voyant Héphaïstos, le dieu boiteux, faire le service en clopinant.",
  },
  "Incommunicable": {
    scene: "L'odeur de la maison de ta grand-mère, ce qu'elle te fait : tu peux essayer de l'expliquer, ça ne passera jamais tout à fait. C'est incommunicable.",
  },
  "Réticence": {
    scene: "« J'émets quelques réticences » : je ne dis pas non, mais je traîne des pieds.",
    aussi: "En rhétorique, la réticence, c'est s'arrêter au milieu d'une phrase pour laisser deviner la suite : « Si je n'étais pas si bien élevé… »",
  },
  "Prodigalité": {
    scene: "Il paie la tournée à tout le bar, offre des fleurs à des inconnues et finit le mois avec des pâtes. Sa prodigalité est légendaire.",
    aussi: "Le « fils prodigue » de la parabole est celui qui a dilapidé sa part d'héritage, puis est revenu.",
  },
  "Annexer": {
    scene: "Ton frère part en voyage, et à son retour tu as annexé sa chambre : ta console, ton linge, tes posters. Tu l'as rattachée à ton territoire.",
    aussi: "On annexe aussi un document à un dossier : c'est l'annexe, à la fin.",
  },
  "Fenil": {
    scene: "Dans les vieilles fermes, on grimpait par une échelle au-dessus de l'étable : c'était le fenil, où l'on gardait le foin bien au sec.",
    origine: "Du latin « fenum », le foin. Le foin lui-même vient du même mot.",
  },
  "Mythico-rituel": {
    scene: "Le gâteau d'anniversaire : une histoire (on grandit d'un an), un geste répété (souffler les bougies), un vœu secret. Un petit moment mythico-rituel, mi-récit, mi-cérémonie.",
  },
  "Aux antipodes": {
    scene: "Lui se lève à 5 heures pour courir, elle se couche à 5 heures en rentrant de soirée. Leurs vies sont aux antipodes.",
    origine: "Du grec « pieds opposés » : les antipodes, ce sont les gens qui vivent de l'autre côté de la Terre et marchent, en quelque sorte, pieds contre nos pieds.",
  },
  "Point de suture": {
    scene: "Chez le médecin, c'est le fil qui referme une plaie. Au figuré, c'est ce qui recoud deux mondes : un livre peut être le point de suture entre la science et la poésie.",
  },
  "Atemporel": {
    scene: "Une chemise blanche, une chanson de Brassens, un conte de fées : ça ne date d'aucune époque. C'est atemporel.",
  },
  "Charrier": {
    scene: "Après l'orage, le fleuve charrie des branches, de la boue, parfois une chaise de jardin. Il emporte tout dans son courant.",
    aussi: "« Faut pas charrier ! » : faut pas exagérer. Et « charrier quelqu'un », c'est le taquiner.",
  },
  "En aval": {
    scene: "Si tu jettes un bateau en papier dans la rivière, tu le retrouveras en aval : plus bas, là où va le courant. En amont, c'est vers la source.",
    origine: "« À val », c'est vers la vallée. Et « avaler » voulait d'abord dire « faire descendre » : on avalait un tonneau dans la cave avant d'avaler sa soupe.",
  },
  "Remous": {
    scene: "Derrière le pilier du pont, l'eau tourne sur elle-même : ce sont des remous. Et l'annonce d'un mariage surprise provoque, elle, des remous dans la famille.",
  },
  "Sarment": {
    scene: "En hiver, le vigneron taille la vigne et ramasse les jeunes branches coupées : les sarments. Ils brûlent vite et très chaud, parfaits pour griller des côtelettes.",
  },
  "Agronome": {
    scene: "Pourquoi ce champ donne moins de blé que celui d'à côté ? Le sol, l'eau, les semences : l'agronome mène l'enquête.",
    aussi: "Antoine Parmentier, agronome, a fait accepter la pomme de terre en France au XVIIIe siècle.",
  },
  "Dissidence": {
    scene: "Dans le groupe de randonnée, trois personnes refusent l'itinéraire et prennent un autre chemin. Une petite dissidence : on se sépare du groupe parce qu'on n'est plus d'accord avec sa ligne.",
  },
  "Diptyque": {
    scene: "Deux films qui se répondent, deux livres qui racontent la même histoire de deux côtés : c'est un diptyque.",
    origine: "Du grec « plié en deux » : au départ, deux tablettes de bois reliées par une charnière, comme un livre de deux pages.",
  },
  "Tantième": {
    scene: "« Rendez-vous au tantième du mois » : tel jour, à préciser. C'est le « tant » des comptes, quand on ne veut pas dire le chiffre.",
  },
  "Pusillanime": {
    scene: "Il voulait demander une augmentation, puis s'est dit que ce n'était pas le moment. Ni la semaine suivante. Ni l'année d'après. Il est pusillanime : il manque d'audace.",
    origine: "Du latin « petite âme ». Son contraire, c'est « magnanime » : une grande âme.",
  },
  "Alléguer": {
    scene: "En retard, il allègue une grève de bus. Il avance une raison pour se justifier, vraie ou non.",
  },
  "Plagiaire": {
    scene: "Il recopie le devoir de sa voisine, change trois mots et signe. C'est un plagiaire.",
    origine: "À Rome, le « plagiarius » était celui qui enlevait des enfants ou des esclaves pour les revendre. Le poète Martial a traité ainsi un homme qui récitait ses vers comme s'ils étaient les siens : un voleur d'enfants de l'esprit.",
  },
  "Pentateuque": {
    scene: "La Genèse, l'Exode, le Lévitique, les Nombres et le Deutéronome : les cinq premiers livres de la Bible, que la tradition juive appelle la Torah.",
    origine: "Du grec « cinq étuis » : les rouleaux étaient rangés dans des étuis.",
  },
  "Quadrige": {
    scene: "Quatre chevaux de front tirant un char : c'est un quadrige. Il y en a un en bronze tout en haut de l'arc de triomphe du Carrousel, à Paris, et un autre sur la porte de Brandebourg, à Berlin.",
  },
  "Frugalité": {
    scene: "Du pain, un fruit, un peu de fromage, et elle est heureuse. Sa frugalité n'est pas de la privation : c'est le goût du peu.",
    origine: "Du latin « frux », les fruits de la terre.",
  },
  "Transmigration": {
    scene: "L'âme qui quitte un corps à la mort pour aller vivre dans un autre, humain ou animal : c'est la transmigration, qu'on appelle aussi métempsycose.",
    aussi: "Le mot désigne aussi le déplacement de tout un peuple vers un autre pays.",
  },
  "Guère": {
    scene: "« Je ne le connaissais guère » : à peine, presque pas.",
    origine: "Paradoxe savoureux : « guère » vient d'un mot germanique qui voulait dire « beaucoup ». « Ne… guère », c'est donc « pas beaucoup ».",
  },
  "Dévot": {
    scene: "Tous les matins à la messe, chapelet à la main : elle est dévote, très attachée à sa religion.",
    piege: "Chez Molière, le « faux dévot » (Tartuffe) affiche sa piété pour mieux manipuler. Selon le ton, le mot peut donc piquer.",
  },
  "Samaritain": {
    scene: "Ta voiture tombe en panne sous la pluie, et un inconnu s'arrête pour t'aider à pousser. C'est un bon samaritain.",
    origine: "Dans une parabole de l'Évangile, un homme blessé est ignoré par deux passants respectés, puis secouru par un habitant de Samarie, peuple alors méprisé.",
  },
  "Roitelet": {
    scene: "Un minuscule oiseau à crête jaune, l'un des plus petits d'Europe. Et un roi d'un tout petit pays, qui se croit puissant : un roitelet.",
  },
  "Triumvir": {
    scene: "César, Pompée et Crassus se partagent Rome. Chacun des trois est un triumvir.",
    aussi: "Leur alliance à trois, c'est le triumvirat.",
  },
  "Brigandage": {
    scene: "Des hommes armés guettaient les diligences sur les routes de forêt pour les dévaliser : c'était le brigandage.",
    origine: "Un « brigand », à l'origine, c'était simplement un soldat à pied d'une brigade. Certains ont mal tourné.",
  },
  "Impiété": {
    scene: "Rire pendant une cérémonie religieuse, profaner un lieu de culte : pour les croyants, c'est une impiété, un manque de respect envers le sacré.",
  },
  "Déplorable": {
    scene: "Après la fête, l'appartement est dans un état déplorable : on ne peut que le regretter.",
  },
  "Pharisien": {
    scene: "Il fait la morale à tout le monde sur l'honnêteté, puis triche aux impôts. Un pharisien : vertueux en façade.",
    origine: "Les pharisiens étaient un courant juif très attaché à la Loi. Les Évangiles les montrent souvent en conflit avec Jésus, et le mot a pris au figuré le sens d'hypocrite.",
  },
  "Épiscopal": {
    scene: "Le palais épiscopal, l'anneau épiscopal : tout ce qui touche à l'évêque.",
    origine: "Du grec « episkopos », surveillant. C'est le même mot qui a donné « évêque », après des siècles d'usure.",
  },
  "Presbytérien": {
    scene: "En Écosse, une grande Église protestante n'a pas d'évêques : elle est dirigée par des « anciens » élus. Ce sont les presbytériens.",
    origine: "Du grec « presbyteros », ancien. Le mot « prêtre » vient de la même racine.",
  },
  "Interpoler": {
    scene: "Un copiste glisse dans un vieux texte une phrase qui n'y était pas, et tout le monde finit par croire qu'elle est de l'auteur. Le passage a été interpolé.",
  },
  "Énergumène": {
    scene: "Il crie dans le bus, gesticule et apostrophe tout le monde. Un vrai énergumène.",
    origine: "En grec, l'« energoumenos » était un possédé : quelqu'un « travaillé » par un démon.",
  },
  "Prosélyte": {
    scene: "Il vient de découvrir le jeûne intermittent, et il en parle à chaque repas. Un prosélyte : un nouveau converti, plein de zèle.",
  },
  "Faction": {
    scene: "Dans le club, un petit groupe se réunit en douce pour renverser le président. C'est une faction.",
    aussi: "« Être de faction », c'est monter la garde, comme une sentinelle devant sa guérite.",
  },
  "Rapine": {
    scene: "Les pillards passent, prennent les récoltes, le bétail, l'argent. La rapine, c'est le vol par la force.",
  },
  "Pythagoricien": {
    scene: "Pour les pythagoriciens, tout est nombre : la musique, les astres, l'âme.",
    aussi: "Ils avaient des règles étranges : ne pas manger de fèves, ne pas ramasser ce qui était tombé, ne pas tisonner le feu avec un couteau.",
  },
  "Stoïcien": {
    scene: "Ton train est annulé. Tu ne t'énerves pas : tu ne peux rien y changer, alors tu sors un livre. Un vrai stoïcien.",
    origine: "Du grec « stoa », portique : Zénon enseignait sous un portique peint d'Athènes. On dit encore « rester stoïque ».",
  },
  "Essénien": {
    scene: "Une communauté juive de l'Antiquité qui vivait à l'écart, dans le désert, en mettant tout en commun.",
    aussi: "En 1947, des bergers ont découvert dans des grottes de Qumrân, près de la mer Morte, des manuscrits que beaucoup d'historiens attribuent à ce groupe.",
  },
  "Fripon": {
    scene: "Il a piqué le dernier biscuit et fait semblant de rien, avec un sourire en coin. Petit fripon !",
    aussi: "Chez Molière, « friponne » se dit tendrement à une petite fille espiègle, et « un sot fripon » est un coquin bête.",
  },
  "Prodige": {
    scene: "À six ans, il jouait du Mozart au piano : un enfant prodige. Et une source qui jaillit d'un rocher sec, c'est un prodige au sens de miracle.",
  },
  "Sectateur": {
    scene: "Il cite son maître à chaque phrase et défend sa doctrine bec et ongles. C'est un sectateur, un partisan très fervent.",
  },
  "Généalogie": {
    scene: "Ta tante a passé l'hiver dans les archives et remonté la famille jusqu'en 1720. Elle a dressé votre généalogie.",
  },
  "Fadaise": {
    scene: "Il t'a servi une heure de compliments creux et de banalités : des fadaises.",
    degainer: "« Que de fadaises ! » : pour balayer un discours sans intérêt.",
  },
  "La lie du peuple": {
    scene: "Vieilles expressions méprisantes pour désigner les plus pauvres et les plus humbles : « né dans la lie du peuple ».",
    origine: "La lie, c'est le dépôt au fond d'une bouteille de vin. D'où aussi « boire le calice jusqu'à la lie » : endurer jusqu'au bout.",
    piege: "C'est méprisant : à reconnaître dans un vieux texte, pas à employer pour parler de quelqu'un.",
  },
  "Subsister": {
    scene: "De l'ancien château, il ne subsiste qu'une tour : c'est tout ce qui reste debout.",
    aussi: "Subsister, c'est aussi arriver à vivre : « Il subsistait de petits boulots. »",
  },
  "Conjecturer": {
    scene: "Des miettes sur la table, la boîte de gâteaux vide, ton frère qui évite ton regard : tu peux conjecturer ce qui s'est passé.",
  },
  "Parvis": {
    scene: "La grande place devant Notre-Dame, où les touristes prennent leurs photos : c'est le parvis.",
    origine: "Du latin « paradisus », le paradis : c'était le jardin qui précédait les églises.",
  },
  "Répréhensible": {
    scene: "Garder la monnaie quand la caissière s'est trompée en ta faveur : ce n'est pas un crime, mais c'est répréhensible.",
  },
  "Réfuter": {
    scene: "« La Terre est plate. » Tu sors une photo prise depuis l'espace : tu réfutes, tu prouves que c'est faux.",
    piege: "Réfuter, ce n'est pas juste contester : c'est démontrer. Dire « je réfute ces accusations » sans preuve, c'est seulement les nier.",
  },
  "Transfigurer": {
    scene: "Quand elle parle de son métier, son visage change, elle s'illumine. Sa passion la transfigure.",
  },
  "Sépulcre blanchi": {
    scene: "Costume impeccable, sourire parfait, discours vertueux, et des comptes cachés partout. Un sépulcre blanchi : beau dehors, pourri dedans.",
    origine: "Dans l'Évangile de Matthieu, Jésus compare ainsi les hypocrites à des tombeaux peints en blanc, beaux à voir, mais pleins d'ossements.",
  },
  "Daigner": {
    scene: "Après trois messages sans réponse, il daigne enfin répondre : « ok ». Comme s'il te faisait une faveur.",
  },
  "Déroger": {
    scene: "Elle a toujours refusé de travailler le dimanche, mais pour ton anniversaire elle déroge à sa règle.",
    origine: "Sous l'Ancien Régime, un noble qui faisait du commerce ou travaillait de ses mains « dérogeait » : il pouvait perdre sa noblesse.",
  },
  "Panégyriste": {
    scene: "Au pot de départ, un collègue fait un discours si élogieux qu'on croirait parler d'un saint. Le panégyriste du jour.",
    origine: "Le panégyrique, en grec, était le discours prononcé devant l'assemblée de tout le peuple, à l'occasion d'une grande fête.",
  },
  "Ameuter": {
    scene: "Il crie au voleur dans la rue et, en deux minutes, il a ameuté tout le quartier.",
    origine: "De « meute » : rassembler les chiens pour la chasse. Ameuter une foule, c'est la lancer comme une meute.",
  },
  "En butte à": {
    scene: "Nouveau dans la classe, il est en butte aux moqueries : c'est sur lui que tout le monde tire.",
    origine: "La butte, c'était le tertre de terre derrière la cible, sur lequel les archers s'exerçaient.",
  },
  "Sacerdotal": {
    scene: "La soutane, le col blanc, les gestes de la messe : tout ce qui appartient au prêtre et à sa fonction est sacerdotal.",
  },
  "Gibet": {
    scene: "Sur une colline à l'entrée des villes, on pendait les condamnés et on les laissait là, pour l'exemple. C'était le gibet.",
    aussi: "Le gibet de Montfaucon, à Paris, pouvait accrocher des dizaines de corps à la fois. Le poète François Villon, condamné à la pendaison puis gracié, a écrit la Ballade des pendus.",
  },
  "Inférer": {
    scene: "Ses chaussures sont pleines de sable et il a un coup de soleil : tu en infères qu'il revient de la plage.",
  },
  "Inepte": {
    scene: "« Mettre de l'eau dans l'essence pour économiser ? » Une idée inepte : absurde de bout en bout.",
    origine: "Du latin « ineptus », qui n'est pas apte, pas adapté.",
  },
  "Galimatias": {
    scene: "La notice du meuble en kit, traduite trois fois par un logiciel : un pur galimatias.",
    degainer: "Molière, dans Le Malade imaginaire, se moque des médecins dont l'art consiste en « un pompeux galimatias ».",
    origine: "Origine inconnue. Une légende parle d'un avocat qui, plaidant en latin pour un certain Mathias, se serait emmêlé et aurait dit « galli Mathias » au lieu de « gallus Mathiae ».",
  },
  "Deutéronome": {
    scene: "Le cinquième livre de la Bible, où Moïse, avant de mourir, rappelle au peuple toute la loi.",
    origine: "Du grec « deuxième loi » : la loi redite une seconde fois.",
  },
  "Bélial": {
    scene: "Dans les vieux textes religieux et les grimoires, Bélial est le nom d'un démon, figure de la perversité.",
    origine: "De l'hébreu, avec l'idée de « sans valeur ».",
  },
  "Proditoirement": {
    scene: "Il t'a serré la main en souriant, puis t'a dénoncé dans ton dos. Il a agi proditoirement : en traître.",
    origine: "Du latin « proditor », le traître.",
  },
  "Païen": {
    scene: "Les dieux de l'Olympe, les esprits des forêts, les fêtes du solstice : ce qui vient des religions anciennes, avant le christianisme, est païen.",
    origine: "Du latin « paganus », paysan : c'est dans les campagnes que les vieux cultes ont résisté le plus longtemps.",
  },
  "Copiste": {
    scene: "Avant l'imprimerie, des moines passaient des mois à recopier un livre à la plume, lettre après lettre. C'étaient les copistes.",
    aussi: "On leur doit des fautes célèbres, que les spécialistes traquent encore en comparant les manuscrits.",
  },
  "Rustique": {
    scene: "Une table en chêne brut, un pain de campagne, un vin du coin : un repas rustique, simple et robuste.",
    origine: "Du latin « rus », la campagne.",
  },
  "Supplicié": {
    scene: "Les gravures anciennes montrent les suppliciés sur la place publique, face à la foule.",
  },
  "Fatras": {
    scene: "Le tiroir de la cuisine : élastiques, piles mortes, clés de nulle part, notices. Un fatras. Et un discours mal préparé peut aussi être un fatras d'idées.",
  },
  "Saducéen": {
    scene: "Un courant juif de l'Antiquité, lié aux prêtres du Temple de Jérusalem.",
    aussi: "Contrairement aux pharisiens, les saducéens ne croyaient pas à la résurrection des morts.",
  },
  "Conférer": {
    scene: "Le jury lui confère le titre de docteur : il le lui accorde officiellement.",
    aussi: "Le petit « cf. » dans les livres est l'abréviation du latin « confer » : compare, va voir.",
  },
  "Oint": {
    scene: "Les rois de France étaient oints à Reims : on leur versait de l'huile sainte sur le front pour les consacrer.",
    origine: "« Messie » (en hébreu) et « Christ » (en grec) veulent tous deux dire « l'oint ».",
  },
  "Schisme": {
    scene: "Le groupe de musique se divise en deux camps qui ne se parlent plus. Un vrai schisme.",
    origine: "Du grec « schisma », fente, déchirure. Le plus célèbre : en 1054, l'Église de Rome et celle de Constantinople se séparent.",
  },
  "Ramas": {
    scene: "Un ramas de vieux journaux dans la cave. Et, avec mépris, « un ramas de brigands » : une bande de gens peu recommandables.",
  },
  "Diacre": {
    scene: "Pendant la messe, à côté du prêtre, celui qui lit l'Évangile et l'aide : c'est le diacre.",
    origine: "Du grec « diakonos », serviteur.",
  },
  "Concile": {
    scene: "Tous les évêques réunis pour trancher les grandes questions de l'Église : c'est un concile. Celui de Nicée, en 325, a fixé le credo chrétien.",
  },
  "Traditeur": {
    scene: "Sous les persécutions romaines, certains chrétiens livraient leurs livres saints aux autorités pour avoir la vie sauve. On les appelait les traditeurs.",
    origine: "Du latin « tradere », livrer. Le même mot a donné « traître »… et « tradition », ce qu'on livre aux générations suivantes.",
  },
  "Récognition": {
    scene: "Le moment où Ulysse, revenu déguisé, est reconnu par sa vieille nourrice grâce à une cicatrice : c'est une scène de récognition.",
  },
  "De même farine": {
    scene: "« Lui et ses copains, c'est de même farine » : des gens du même genre, et pas du meilleur.",
  },
  "Prose cadencée": {
    scene: "Ce n'est pas de la poésie, pas de rimes, pas de vers, et pourtant ça se lit comme une musique. C'est de la prose cadencée.",
  },
  "Apprêts": {
    scene: "Les apprêts de la fête : guirlandes, plats, chaises à déplacer. Tout ce qu'on prépare avant le grand moment.",
  },
  "Assujettir": {
    scene: "« Un père à ses vœux vous veut assujettir », écrit Molière : il veut vous soumettre à sa volonté.",
    aussi: "Aujourd'hui, on est surtout « assujetti à la TVA » : soumis à cet impôt.",
  },
  "Appas": {
    scene: "Chez les auteurs classiques, une belle personne fait valoir ses appas : ses charmes.",
    origine: "« Appas » et « appât » étaient le même mot. Au XVIIe siècle, on les a séparés : l'appât pour la pêche, les appas pour la séduction.",
  },
  "Tantôt": {
    scene: "« Vous eussiez été ici tantôt » : vous auriez dû être là tout à l'heure.",
    aussi: "Dans le Nord et en Belgique, « à tantôt » veut dire « à cet après-midi » ou « à tout à l'heure ». Et « tantôt il rit, tantôt il pleure » : parfois l'un, parfois l'autre.",
  },
  "Ma mie": {
    scene: "« Ma mie, apportez-moi mon chapeau. » Une façon ancienne et tendre de dire « mon amie, ma chère ».",
    origine: "On disait « m'amie », comme « m'amour ». L'oreille a mal coupé, et c'est devenu « ma mie ».",
  },
  "Distinguo": {
    scene: "« Je ne mens pas : je ne dis pas toute la vérité. » Il fait un distinguo, une distinction subtile.",
    degainer: "Thomas Diafoirus, dans Le Malade imaginaire, répond à tout par « Distinguo » : la parodie du savant qui coupe les cheveux en quatre.",
  },
  "Nego consequentiam": {
    scene: "« Tu as raté ton bus, donc ta journée est fichue. — Nego consequentiam ! » Je nie la conséquence : l'un n'entraîne pas l'autre.",
    aussi: "Une formule des débats en latin des vieilles écoles, que Molière met dans la bouche du pédant Thomas Diafoirus.",
  },
  "Frais émoulu": {
    scene: "Frais émoulu de son école de commerce, il veut déjà tout réorganiser dans l'entreprise.",
    origine: "« Émoudre », c'est aiguiser sur la meule. Une lame frais émoulue sort tout juste de chez le rémouleur : neuve et bien tranchante.",
  },
  "Douaire": {
    scene: "Autrefois, le mari réservait une part de ses biens pour que sa femme puisse vivre s'il mourait avant elle. C'était le douaire.",
    aussi: "D'où la « douairière » : la veuve qui en profitait, puis, par moquerie, une vieille dame à l'air hautain.",
  },
  "S'ôter de la vue": {
    scene: "« Si tu me le permets, j'aimerais m'ôter de ta vue et vaquer à différentes occupations variées et équilibrées. » La façon la plus élégante de dire « je m'en vais ».",
  },
  "Se mettre en peine": {
    scene: "« Ne vous mettez pas en peine pour moi » : ne vous inquiétez pas, ne vous donnez pas tout ce mal.",
  },
  "Prendre congé": {
    scene: "Il se lève, salue chacun, remercie l'hôtesse : il prend congé.",
    aussi: "« Je ne puis me dispenser de prendre congé de vous » : le grand style de Molière pour dire au revoir.",
  },
  "Duriuscule": {
    scene: "Le jeune médecin prend le pouls d'Argan et déclare, très sérieux, qu'il est « duriuscule, pour ne pas dire dur ».",
    aussi: "Faux latin de Molière pour se moquer des médecins qui habillent des banalités en latin.",
  },
  "Parenchyme": {
    scene: "Le tissu qui fait le vrai travail d'un organe, la chair du foie ou du poumon : c'est le parenchyme.",
    degainer: "Les Diafoirus du Malade imaginaire parlent doctement du « parenchyme splénique » : du jargon pour impressionner.",
  },
  "Splénique": {
    scene: "Tout ce qui concerne la rate est splénique.",
    origine: "Du grec « splên », la rate. Les Anglais en ont tiré « spleen », et Baudelaire l'a pris pour nommer sa mélancolie : on croyait la rate siège de l'humeur noire.",
  },
  "Pylore": {
    scene: "La petite porte musclée au bas de l'estomac, qui s'ouvre pour laisser passer la nourriture vers l'intestin.",
    origine: "Du grec « pylôros », le gardien de la porte.",
  },
  "Cholédoque": {
    scene: "Le canal qui conduit la bile du foie jusqu'à l'intestin. Les médecins de Molière en font un mot savant pour éblouir.",
    origine: "Du grec : « qui reçoit la bile ».",
  },
  "Désennuyer": {
    scene: "Un jeu de cartes, une histoire, une chanson pour désennuyer le malade : le distraire, chasser l'ennui.",
  },
  "Contrefaire": {
    scene: "Elle contrefait la voix de sa mère au téléphone pour excuser son absence. Contrefaire, c'est imiter pour tromper ; ou feindre, faire semblant.",
    aussi: "D'où la contrefaçon : le faux sac de luxe.",
  },
  "Langueur": {
    scene: "Un dimanche d'été, la chaleur, les volets mi-clos : une douce langueur, on n'a envie de rien.",
    aussi: "Chez les auteurs classiques, les « douces langueurs » sont celles de l'amour.",
  },
  "Une prise de casse": {
    scene: "Chez Molière, l'apothicaire prescrit « une prise de casse » : une dose de laxatif.",
    origine: "La casse est le fruit d'un arbre, le cassier : une longue gousse noire dont la pulpe purge.",
  },
  "Embéguiné": {
    scene: "« Toujours embéguiné de ses apothicaires » : Argan ne jure que par eux, il en est entiché.",
    origine: "De « béguin », un petit bonnet. Être embéguiné, c'est avoir la tête coiffée d'une idée. D'où aussi « avoir le béguin ».",
  },
  "Ne voir goutte": {
    scene: "Coupure de courant en pleine nuit : on n'y voit goutte.",
    origine: "Comme « ne… pas » (un pas) ou « ne… point » (un point), le vieux français disait « ne… goutte » ou « ne… mie » (une miette) : pas même une goutte.",
  },
  "Si fait": {
    scene: "« Tu n'as pas fini tes devoirs ? — Si fait ! » Une façon ancienne de dire « mais si ».",
  },
  "Spécieux": {
    scene: "« Si tu m'aimais vraiment, tu me prêterais ta voiture. » Ça a l'air logique, mais ça ne tient pas : un argument spécieux.",
    origine: "Du latin « speciosus », beau à voir. Il a gardé la belle apparence et perdu la vérité.",
  },
  "Babil": {
    scene: "Le babil d'un bébé, le gazouillis des oiseaux le matin : un bavardage léger qui ne s'arrête pas.",
    degainer: "Molière parle d'« un spécieux babil, qui vous donne des mots pour des raisons et des promesses pour des effets ».",
  },
  "Impétuosité": {
    scene: "Il se jette dans la discussion avec impétuosité : sans réfléchir, emporté comme un torrent.",
  },
  "Purgation": {
    scene: "Saignées, lavements, purgations : la médecine du XVIIe siècle vidait les malades pour les soigner.",
    aussi: "Au figuré, une purgation, c'est une purification de l'âme.",
  },
  "Avoir une dent contre": {
    scene: "Depuis qu'il lui a volé sa place de parking, elle a une dent contre lui : elle lui en veut, pour longtemps.",
  },
  "Rabattre le caquet": {
    scene: "Il se vantait d'être imbattable aux échecs. Ta petite sœur l'a battu en dix coups : ça lui a rabattu le caquet.",
    origine: "Le caquet, c'est le gloussement de la poule. On dit aussi « rabaisser le caquet ».",
  },
  "Prendre à tâche de": {
    scene: "Elle a pris à tâche de lire un classique par mois : elle s'y applique comme à une mission.",
  },
  "Nigaud": {
    scene: "Il cherche ses lunettes depuis dix minutes, alors qu'il les a sur le nez. Gros nigaud !",
  },
  "Malavisé": {
    scene: "Envoyer un message énervé à son patron à deux heures du matin : malavisé. Il a agi sans réfléchir.",
  },
  "Jaser": {
    scene: "Il rentre à l'aube avec une inconnue : demain, tout le village va jaser.",
  },
  "Lèse-majesté": {
    scene: "Insulter le roi, c'était un crime de lèse-majesté. Aujourd'hui, dire à un fan de foot que son équipe joue mal, c'en est presque un.",
    origine: "« Lèse » vient du latin « laesa », blessée : la majesté blessée. Molière invente même « un crime de lèse-Faculté », quand on désobéit à son médecin.",
  },
  "Rompre commerce": {
    scene: "« Je romps commerce avec vous » : le médecin furieux, dans Le Malade imaginaire, cesse toute relation avec Argan.",
    aussi: "« Commerce », dans la vieille langue, c'est la fréquentation : « d'un commerce agréable » veut dire « agréable à fréquenter ».",
  },
  "Carabistouilles": {
    scene: "« Pas de carabistouilles ! » : pas d'histoires, pas de balivernes.",
    aussi: "Un mot de Belgique et du Nord de la France, qui sonne déjà comme une farce.",
  },
  "Vaquer": {
    scene: "« Je vous laisse vaquer à vos occupations » : je vous laisse à ce que vous avez à faire.",
    origine: "Du latin « vacare », être vide, être libre. Les « vacances » viennent du même mot.",
  },
  "Lewis-carrollien": {
    scene: "Un chat qui disparaît en laissant son sourire, une reine qui veut la sentence avant le verdict : c'est absurde, et pourtant ça suit une logique. C'est lewis-carrollien.",
    aussi: "Lewis Carroll, l'auteur d'Alice au pays des merveilles, était aussi professeur de mathématiques à Oxford.",
  },
  "Loi de Murphy": {
    scene: "Tu laves ta voiture, il pleut. Tu changes de file au péage, l'autre avance. La loi de Murphy : tout ce qui peut mal tourner finira par mal tourner.",
    origine: "Edward Murphy était un ingénieur de l'armée de l'air américaine. En 1949, des capteurs installés à l'envers sur un test de décélération lui auraient inspiré la formule.",
  },
  "Neutrino": {
    scene: "Une particule si fuyante qu'elle traverse ton corps, les murs et la Terre entière sans rien toucher.",
    origine: "En 1930, Wolfgang Pauli imagine cette particule et s'excuse presque : il a inventé une chose qu'on ne pourra peut-être jamais détecter. Enrico Fermi la baptise en italien : « le petit neutre ». On l'a détectée en 1956.",
    aussi: "Certains physiciens pensent que c'est grâce à lui qu'il reste de la matière dans l'univers : va voir la notion « Le milliardième de trop ».",
  },
  // Série 19 : note du 2026-11-26 (Voltaire, Le Malade imaginaire, onglet retrouvé)
  "Apostolique": {
    scene: "Le représentant du pape dans un pays s'appelle le « nonce apostolique » : un ambassadeur, mais en soutane.",
    origine: "Du grec « apostolos », l'envoyé. Les apôtres sont, au sens propre, des envoyés en mission.",
  },
  "Impudence": {
    scene: "Il arrive avec une heure de retard, se sert le dernier morceau de gâteau et demande pourquoi on ne l'a pas attendu : quelle impudence !",
    origine: "Du latin « pudere », avoir honte, comme « pudeur ». L'impudent est celui à qui la honte ne rend jamais visite.",
  },
  "Sibylle": {
    scene: "Ta tante qui prédit, à chaque repas de famille, qui va divorcer et qui va déménager : la sibylle du clan.",
    origine: "Dans l'Antiquité, les sibylles rendaient des oracles en transe, comme celle de Cumes, près de Naples. Leurs réponses étaient si obscures qu'elles ont donné un autre mot : « sibyllin ».",
  },
  "Fourberie": {
    scene: "Faire croire à son père qu'on a été enlevé par des pirates pour lui soutirer de l'argent : la fourberie dans toute sa splendeur.",
    aussi: "C'est l'intrigue des Fourberies de Scapin (Molière, 1671), et sa réplique culte : « Que diable allait-il faire dans cette galère ? »",
  },
  "Prophétesse": {
    scene: "Cassandre annonce la chute de Troie, personne ne la croit, et Troie tombe. Le destin des prophétesses : avoir raison trop tôt.",
    origine: "Apollon lui avait donné le don de prophétie, puis, vexé qu'elle le repousse, l'avait condamnée à ne jamais être crue.",
  },
  "Iniquité": {
    scene: "Punir toute la classe pour la bêtise d'un seul : une iniquité que tout le monde a vécue au moins une fois.",
    origine: "Du latin « iniquus », pas égal, pas juste. C'est le contraire exact de l'équité.",
  },
  "Décréditer": {
    scene: "Une seule rumeur bien placée suffit à décréditer quelqu'un dans tout le village.",
    origine: "Mot du temps de Voltaire, remplacé depuis par « discréditer ». Il sent la poudre et les perruques.",
  },
  "Poix": {
    scene: "Dans les films de siège, on renverse de la poix brûlante du haut des remparts sur les assaillants.",
    origine: "La poix, résine de pin, servait à rendre étanches les tonneaux et les coques des bateaux. Elle nous a laissé « poisseux » : collant comme de la poix.",
  },
  "Pilorier": {
    scene: "Un tweet maladroit, et le voilà pilorié par des milliers d'inconnus avant midi.",
    origine: "Le pilori était un poteau ou une tour où l'on exposait les condamnés aux moqueries de la foule. Celui des Halles, à Paris, était le plus célèbre.",
  },
  "Subjuguer": {
    scene: "Elle a chanté trois notes et toute la salle était subjuguée, sans un bruit.",
    origine: "Du latin « sub jugum », sous le joug : le vaincu passait courbé sous des lances croisées. Aujourd'hui, on subjugue plutôt par le charme.",
  },
  "Proscription": {
    scene: "En 43 avant J.-C., Octave, Antoine et Lépide affichent des listes de noms à abattre : la tête de Cicéron y figure.",
    origine: "Du latin « proscribere », afficher publiquement. Les proscriptions romaines étaient des listes placardées : quiconque tuait un nom inscrit touchait une récompense.",
  },
  "Facétie": {
    scene: "Remplacer le sucre par du sel le 1er avril : une facétie qui ne fait rire que celui qui l'a faite.",
    origine: "Du latin « facetus », élégant, spirituel. La facétie, à l'origine, était une plaisanterie fine, pas un coussin péteur.",
  },
  "Rémunérateur": {
    scene: "Un petit boulot rémunérateur, c'est celui qui paie assez pour qu'on oublie un peu l'ennui.",
    aussi: "Voltaire parlait d'un « Dieu rémunérateur et vengeur » : un Dieu qui récompense les bons et punit les méchants, utile selon lui pour que les gens restent honnêtes.",
  },
  "Putatif": {
    scene: "Dans les feuilletons, il y a toujours un père putatif qui découvre au dernier épisode que l'enfant n'est pas de lui.",
    origine: "Du latin « putare », croire, estimer. Le père putatif est celui que l'on croit être le père. Joseph est le plus célèbre d'entre eux.",
  },
  "Disert": {
    scene: "Interrogé à l'improviste, il a parlé dix minutes sans une hésitation, clair et brillant : un orateur disert.",
    origine: "Du latin « disertus », habile à parler. Un compliment rare, à garder pour quelqu'un qui le mérite vraiment.",
  },
  "Logos": {
    scene: "Pour les Grecs, le monde n'est pas un chaos : une raison l'organise, et cette raison parle. C'est le logos.",
    origine: "En grec, « logos » veut dire à la fois la parole et la raison. Il se cache dans tous nos « -logie » : biologie, psychologie, la science qui parle de la vie, de l'âme.",
    aussi: "L'Évangile de Jean commence par « Au commencement était le Logos », que l'on traduit par « le Verbe ».",
  },
  "Expier": {
    scene: "Il a oublié l'anniversaire de sa compagne : il expie en faisant la vaisselle pendant un mois.",
    origine: "Du latin « expiare », purifier par un sacrifice. On expiait ses fautes devant les dieux ; aujourd'hui, plutôt devant les gens qu'on a vexés.",
  },
  "Isiaque": {
    scene: "À Pompéi, on visite encore un petit temple isiaque : des Romains venaient y prier une déesse égyptienne.",
    origine: "D'Isis, la grande déesse d'Égypte. Son culte s'est répandu dans tout l'Empire romain, jusqu'à Paris : une vieille légende fait même venir le nom de Paris d'Isis, mais c'est une fausse étymologie.",
  },
  "Extirper": {
    scene: "Extirper un aveu à son petit frère, c'est comme arracher une mauvaise herbe : il faut tirer doucement, jusqu'à la racine.",
    origine: "Du latin « stirps », la souche, la racine. Extirper, c'est arracher avec la racine, pour que ça ne repousse pas.",
  },
  "Consubstantiel": {
    scene: "Pour certains, l'humour et la tristesse sont consubstantiels : l'un ne va jamais sans l'autre.",
    origine: "En 325, le concile de Nicée déclare le Fils « consubstantiel » au Père. Le débat portait sur un seul mot grec, « homoousios » (même substance) contre « homoiousios » (substance semblable) : une seule lettre, le iota.",
    aussi: "C'est de là que viendrait l'expression « ne pas changer d'un iota ».",
  },
  "Codex": {
    scene: "Tu tournes les pages de ton livre de poche ? Tu tiens un codex, l'invention qui a remplacé les rouleaux.",
    origine: "En latin, « codex » désignait un tronc d'arbre, puis des tablettes de bois reliées. Les Romains ont fini par coudre des pages ensemble, et le livre moderne est né.",
  },
  "Hérétique": {
    scene: "Mettre de l'ananas sur une pizza, en Italie, c'est presque hérétique.",
    origine: "Du grec « hairesis », le choix. L'hérétique, c'est d'abord celui qui choisit par lui-même au lieu de suivre la doctrine.",
  },
  "Anathématiser": {
    scene: "Le chef cuisinier a anathématisé la crème dans la carbonara : interdite, maudite, à jamais.",
    origine: "Du grec « anathema », ce qui est mis à part. Le mot désignait d'abord une offrande déposée au temple, puis ce qu'on écarte avec horreur : la malédiction.",
  },
  "Quaternité": {
    scene: "Trois mousquetaires qui sont quatre : c'est la quaternité d'Athos, Porthos, Aramis et d'Artagnan.",
    origine: "Mot savant forgé sur la Trinité. Dans les querelles de théologie, accuser quelqu'un d'adorer une « quaternité », c'était l'accuser d'avoir ajouté une quatrième personne à Dieu.",
    aussi: "Le psychanalyste Carl Jung aimait ce mot : pour lui, le nombre quatre symbolisait la totalité.",
  },
  "Transsubstantiation": {
    scene: "Le mot le plus long de ta collection, peut-être. Il décrit ce que croient les catholiques à la messe : le pain et le vin changent de substance.",
    origine: "Du latin « trans », au-delà, et « substantia », la substance. Le dogme est fixé au concile de Latran en 1215.",
  },
  "Talapoin": {
    scene: "Chez Voltaire, le talapoin est un moine lointain qu'il met en scène pour montrer que chaque peuple croit détenir la seule vérité.",
    origine: "Du portugais « talapão », emprunté à une langue de Birmanie. Le mot désignait les moines bouddhistes du Siam et de Birmanie.",
    aussi: "C'est aussi le nom d'un tout petit singe d'Afrique.",
  },
  "Santon": {
    scene: "À Noël, en Provence, on installe les santons dans la crèche : le berger, le meunier, le boulanger, même le maire du village.",
    origine: "Le provençal « santoun » veut dire « petit saint ». Le même mot désigne aussi, chez les voyageurs d'autrefois, un ermite musulman vénéré.",
  },
  "Marabout": {
    scene: "Au zoo, ce grand oiseau chauve au long bec, immobile et sérieux, c'est un marabout.",
    origine: "De l'arabe « murabit », l'homme du couvent fortifié : un saint homme musulman. L'oiseau tiendrait son nom de son allure grave et solitaire, comme un ermite en méditation.",
  },
  "Épithète": {
    scene: "« Achille aux pieds légers », « l'Aurore aux doigts de rose » : chez Homère, chaque héros a son épithète, comme une signature.",
    origine: "Du grec « epitheton », ce qui est ajouté. Les rois de France en collectionnaient : le Bel, le Hardi, le Bien-Aimé.",
  },
  "Parricide": {
    scene: "Œdipe tue son père sans savoir qui il est : le parricide le plus célèbre de la littérature.",
    origine: "Du latin « parricida ». À Rome, le parricide était cousu dans un sac avec un chien, un coq, une vipère et un singe, puis jeté au fleuve.",
  },
  "Iconolâtre": {
    scene: "À Byzance, aux VIIIe et IXe siècles, on s'est battu pour savoir s'il fallait détruire les images saintes. En face des iconoclastes, les iconolâtres les défendaient.",
    origine: "Du grec « eikôn », l'image, et « latreia », l'adoration. Le mot était souvent lancé comme un reproche par leurs adversaires.",
  },
  "Supputer": {
    scene: "Avant de proposer un rendez-vous, il suppute ses chances : deux sur dix, trois si elle a bien dormi.",
    origine: "Du latin « supputare », calculer. On y retrouve « putare », compter, comme dans l'anglais « computer », l'ordinateur : la machine qui suppute.",
  },
  "S'amender": {
    scene: "Après trois retards, il promet de s'amender : réveil à 6 h, deux alarmes, et un café prêt la veille.",
    origine: "Du latin « emendare », corriger une faute. L'amende que l'on paie vient de la même famille : on corrige sa faute en payant.",
  },
  "Renchérir": {
    scene: "Tu dis que le film était long ; ton ami renchérit : « Long ? J'ai eu le temps de vieillir. »",
    origine: "De « cher » : renchérir, c'est d'abord faire monter le prix. On a gardé l'idée d'en rajouter, avec des mots.",
  },
  "Surplis": {
    scene: "Les enfants de chœur portent un surplis blanc, léger et plissé, par-dessus leur aube.",
    origine: "Du latin « superpellicium », par-dessus la pelisse. Dans les églises glaciales du Moyen Âge, les prêtres portaient une fourrure, et le surplis se mettait par-dessus.",
  },
  "Étole": {
    scene: "Les stars des années 1950 portaient une étole de vison sur les épaules pour monter les marches.",
    origine: "Du latin « stola », la longue robe des matrones romaines. Le prêtre en porte une aussi, une bande de tissu brodée autour du cou.",
  },
  "Chanoine": {
    scene: "« Mener une vie de chanoine » : se lever tard, bien manger, et ne pas trop se fatiguer.",
    origine: "Du grec « kanôn », la règle : les chanoines vivaient selon une règle, près de la cathédrale. Leur réputation de confort est restée dans l'expression.",
  },
  "Sophisme": {
    scene: "« Tout ce qui est rare est cher ; un cheval bon marché est rare ; donc un cheval bon marché est cher. » Un sophisme : ça a l'air logique, et c'est faux.",
    origine: "Des sophistes grecs, professeurs d'éloquence payés pour apprendre à gagner n'importe quel débat. Socrate et Platon les ont accusés de préférer la victoire à la vérité.",
  },
  "Socinien": {
    scene: "Voltaire, qui se méfiait des Églises, avait un faible pour les sociniens : des croyants qui voulaient une foi raisonnable.",
    origine: "De Fausto Sozzini, dit Socin, un théologien italien du XVIe siècle qui refusait la Trinité. Ses disciples se sont surtout installés en Pologne.",
  },
  "Anabaptiste": {
    scene: "Pour un anabaptiste, un bébé ne peut pas choisir sa foi : on se fait baptiser adulte, en connaissance de cause.",
    origine: "Du grec « ana », de nouveau, et « baptizein », plonger dans l'eau : ceux qui rebaptisent. Les Amish et les mennonites en sont les héritiers.",
  },
  "Piétiste": {
    scene: "Au XVIIe siècle, en Allemagne, des luthériens lassés des grands sermons se réunissent chez eux pour lire la Bible et prier simplement : ce sont les piétistes.",
    origine: "De « piété ». Le mouvement a marqué Bach, dont beaucoup de textes de cantates en sont imprégnés.",
  },
  "Poularde": {
    scene: "Le menu de Noël du grand-père : une poularde de Bresse, des marrons, et un silence religieux autour de la table.",
    origine: "De « poule ». La plus célèbre recette lyonnaise s'appelle la « poularde demi-deuil » : des lamelles de truffe noire glissées sous la peau blanche.",
  },
  "Inviolablement": {
    scene: "Deux amis d'enfance qui se sont juré de garder un secret, et qui l'ont gardé inviolablement pendant quarante ans.",
    origine: "De « violer », au sens ancien d'enfreindre : un serment inviolable est un serment que rien ne peut briser.",
  },
  "Clameur": {
    scene: "Le but à la dernière minute, et une clameur monte du stade jusqu'à la ville.",
    origine: "Du latin « clamare », crier. En Normandie, la « clameur de haro » permettait à quiconque subissait une injustice de crier « Haro ! » pour faire tout arrêter. D'où « crier haro sur quelqu'un ».",
  },
  "Mâchelière": {
    scene: "Le dentiste de 1750 aurait parlé de vos dents mâchelières : vos molaires, celles du fond, qui écrasent tout.",
    origine: "De « mâcher ». Un mot simple et imagé, que la médecine a remplacé par le latin « molaire » (la meule).",
  },
  "Coagulé": {
    scene: "La sauce oubliée au frigo : un bloc coagulé qu'on n'ose plus toucher.",
    origine: "Du latin « coagulum », la présure, ce qui fait cailler le lait. Coaguler, c'est d'abord faire du fromage.",
  },
  "Séculaire": {
    scene: "Un chêne séculaire au milieu du village : il a vu passer plus de générations que le cimetière.",
    origine: "Du latin « saeculum », le siècle. À Rome, les Jeux séculaires ne revenaient qu'une fois par siècle : personne ne pouvait les voir deux fois. Horace écrivit un chant pour ceux de 17 avant J.-C.",
  },
  "Harangue": {
    scene: "Le capitaine qui harangue son équipe dans le vestiaire, à la mi-temps, quand on perd 2 à 0.",
    origine: "Probablement d'un mot germanique désignant le cercle, l'assemblée : on haranguait la foule réunie en rond.",
  },
  "Imposture": {
    scene: "Le faux médecin qui exerçait depuis dix ans sans diplôme : une imposture découverte par hasard.",
    aussi: "Molière en a fait une pièce : Tartuffe ou l'Imposteur, interdite pendant cinq ans parce qu'elle dérangeait les dévots.",
  },
  "Spinoziste": {
    scene: "Quand Einstein disait croire au « Dieu de Spinoza », il parlait en spinoziste : un Dieu qui est la nature elle-même, pas un juge dans le ciel.",
    origine: "De Baruch Spinoza, philosophe d'Amsterdam du XVIIe siècle, qui polissait des lentilles de lunettes pour vivre. Sa formule : « Dieu, c'est-à-dire la Nature ».",
  },
  "Théiste": {
    scene: "Voltaire se disait théiste : il croyait en un grand horloger de l'univers, mais pas aux Églises.",
    origine: "Du grec « theos », dieu. Le théiste croit en Dieu ; l'athée (a-theos), non.",
  },
  "Équité": {
    scene: "Partager une pizza entre quatre, quand l'un a faim et l'autre pas : l'égalité donne quatre parts égales, l'équité donne à chacun ce qu'il lui faut.",
    origine: "Du latin « aequus », égal, juste. La même racine que « équilibre » et « équateur ».",
  },
  "Friponnerie": {
    scene: "Faire passer son frère devant soi dans la file pour garder la meilleure place au cinéma : une petite friponnerie.",
    origine: "De « fripon », qui viendrait de « friper », chiffonner, et plus anciennement « dévorer goulûment » : le fripon était d'abord un gourmand qui chipe.",
  },
  "Janséniste": {
    scene: "Un régime sans sucre, sans alcool, sans dessert et sans sortie : c'est un mode de vie janséniste.",
    origine: "De Jansénius, évêque d'Ypres. Les jansénistes du XVIIe siècle, autour de l'abbaye de Port-Royal, pensaient que seule la grâce de Dieu sauve. Pascal les a défendus dans Les Provinciales.",
  },
  "Moliniste": {
    scene: "Jansénistes contre molinistes : la grande querelle du XVIIe siècle, entre ceux qui croient que tout est décidé d'avance et ceux qui croient au libre choix.",
    origine: "De Luis de Molina, jésuite espagnol, qui défendait la liberté humaine face à la grâce divine. Voltaire se moquait des deux camps.",
  },
  "Calcédoine": {
    scene: "Dans la boutique de minéraux, une pierre laiteuse et bleutée qui laisse passer la lumière : une calcédoine.",
    origine: "De Chalcédoine, ancienne ville grecque en face de Byzance, sur le Bosphore. Une pierre qui porte le nom d'un port.",
  },
  "Volupté": {
    scene: "Le premier bain chaud après une journée de randonnée sous la pluie : la volupté à l'état pur.",
    origine: "Du latin « voluptas », le plaisir. Épicure en faisait le but de la vie, mais un plaisir calme, loin des excès : un verre d'eau, du pain et des amis.",
  },
  "Indubitable": {
    scene: "Il est indubitable qu'un lundi matin sans café est une épreuve.",
    origine: "Du latin « dubitare », douter. Un mot élégant pour éviter de dire « c'est sûr ».",
  },
  "Âcreté": {
    scene: "L'âcreté de la fumée d'un feu de pneus, qui pique les yeux et la gorge.",
    origine: "Du latin « acer », piquant, aigu. Au figuré, on parle aussi de l'âcreté d'une remarque, qui laisse un goût amer.",
  },
  "Féculence": {
    scene: "Monsieur Purgon reproche à Argan « la féculence de ses humeurs » : un corps plein de dépôts troubles, à purger d'urgence.",
    origine: "Du latin « faecula », la lie du vin. Les « féculents » de nos assiettes (pâtes, riz, pommes de terre) viennent de la même famille : la fécule, c'est ce qui se dépose au fond.",
  },
  "Bradypepsie": {
    scene: "Le premier palier de la malédiction de Monsieur Purgon, dans Le Malade imaginaire : « Je veux que vous tombiez dans la bradypepsie… »",
    origine: "Du grec « bradus », lent, et « pepsis », digestion. Purgon fait ensuite dégringoler Argan, marche après marche : dyspepsie, apepsie, lienterie, dysenterie, hydropisie… jusqu'à la mort.",
  },
  "Dyspepsie": {
    scene: "Le repas de mariage trop riche, et la nuit d'après passée à soupirer : une dyspepsie de compétition.",
    origine: "Du grec « dys », mal, et « pepsis », digestion. Deuxième marche de l'escalier de malédictions de Monsieur Purgon.",
  },
  "Apepsie": {
    scene: "Troisième marche de la malédiction de Purgon : après la digestion lente, puis difficile, plus de digestion du tout.",
    origine: "Du grec « a- », sans, et « pepsis », digestion. Molière aligne les termes savants comme un médecin qui prononce une sentence.",
  },
  "Lienterie": {
    scene: "Dans la bouche de Monsieur Purgon, le mot sonne comme une menace solennelle. En réalité, il désigne un banal et très peu glorieux dérangement intestinal.",
    origine: "Du grec « leios », lisse, et « enteron », intestin : les aliments glissent sans être digérés. Tout le comique de Molière est là : de grands mots pour de petites misères.",
  },
  "Hydropisie": {
    scene: "Dernière marche avant la mort dans la malédiction de Purgon : « …et de l'hydropisie dans la privation de la vie ».",
    origine: "Du grec « hudôr », l'eau. Le corps gonfle d'eau : on parle aujourd'hui d'œdème. Beethoven en souffrait à la fin de sa vie.",
  },
  "Trépas": {
    scene: "« Passer de vie à trépas » : une façon poétique, presque douce, de dire mourir.",
    origine: "De « trépasser », passer au-delà (« tres », au-delà, et « passer »). Le trépas, c'est la frontière qu'on franchit.",
  },
  "Fluxion": {
    scene: "Une rage de dents et la joue qui enfle : votre grand-mère aurait dit que vous aviez une fluxion.",
    origine: "Du latin « fluere », couler : on croyait que les humeurs du corps coulaient vers l'endroit malade. La « fluxion de poitrine » était le nom ancien de la pneumonie.",
  },
  "Fiévrotte": {
    scene: "Toinette, déguisée en médecin, méprise les petites maladies : « je dédaigne de m'amuser à ces fiévrottes ». Elle veut du sérieux, de la vraie fièvre.",
    origine: "Diminutif de « fièvre », comme « menotte » pour « main ». Un mot délicieux pour une maladie de rien.",
  },
  "Pleurésie": {
    scene: "Les romans du XIXe siècle sont pleins d'héroïnes qui meurent de pleurésie après avoir pris froid sous la pluie.",
    origine: "Du grec « pleura », le côté, les côtes : la plèvre enveloppe les poumons. Rien à voir avec les pleurs, malgré les apparences.",
  },
  "Néphrétique": {
    scene: "Une colique néphrétique : une douleur dans le dos si violente qu'on la compare souvent à un accouchement.",
    origine: "Du grec « nephros », le rein. Les néphrologues, médecins des reins, portent la même racine.",
  },
  "Conglutiner": {
    scene: "Le riz trop cuit qui se conglutine au fond de la casserole en une seule masse.",
    origine: "Du latin « gluten », la colle. Le gluten du pain, qui rend la pâte élastique, vient de la même famille.",
  },
  "Oraison funèbre": {
    scene: "« Madame se meurt ! Madame est morte ! » : le cri de Bossuet, en 1670, au début de l'oraison funèbre d'Henriette d'Angleterre, fit pleurer toute la cour.",
    origine: "Du latin « oratio », le discours. Bossuet en a fait un art : on les étudie encore comme des chefs-d'œuvre d'éloquence.",
  },
  "Panégyrique": {
    scene: "Au pot de départ, le chef fait le panégyrique de son collègue : trente ans de génie, de dévouement et de bonne humeur. Les collègues se regardent.",
    origine: "Du grec « panêguris », l'assemblée de tout le peuple : le panégyrique était le discours prononcé devant la foule réunie pour une grande fête.",
  },
  "Surcroît": {
    scene: "Il a perdu ses clés, et de surcroît il pleut.",
    origine: "De « croître », grandir : le surcroît, c'est ce qui pousse en plus. « Pour un surcroît de désespoir », dit-on chez Molière, quand le malheur en rajoute.",
  },
  "Inopiné": {
    scene: "Une visite inopinée de ta belle-mère un dimanche à 9 h : le salon n'a jamais été rangé aussi vite.",
    origine: "Du latin « opinari », penser, avoir une opinion : l'inopiné est ce qu'on n'avait pas pensé du tout.",
  },
  "Hégélianisme": {
    scene: "Une dispute, puis une réconciliation, et un couple plus fort qu'avant : c'est presque de l'hégélianisme appliqué.",
    origine: "De Hegel, philosophe allemand mort en 1831, pour qui l'histoire avance en dépassant ses contradictions.",
    aussi: "La célèbre formule « thèse, antithèse, synthèse » n'est presque jamais employée par Hegel lui-même : elle vient surtout de ses commentateurs.",
  },
  "Maboul": {
    scene: "« Il veut traverser la Manche à la nage en janvier ? Il est complètement maboul ! »",
    origine: "De l'arabe maghrébin « mahbul », fou, rapporté par les soldats français d'Algérie au XIXe siècle. Comme « toubib » ou « kif-kif ».",
  },
  "Manichéisme": {
    scene: "Dans les dessins animés, il y a les gentils et les méchants : un monde manichéen, sans aucune zone grise.",
    origine: "De Mani, prophète perse du IIIe siècle, pour qui le monde était un combat entre la Lumière et les Ténèbres. Saint Augustin a été manichéen pendant près de dix ans avant de se convertir.",
  },
  "Homérique": {
    scene: "La chaise qui se dérobe sous l'oncle au milieu de son discours : un rire homérique, impossible à arrêter.",
    origine: "Dans l'Iliade, les dieux de l'Olympe sont pris d'un « rire inextinguible » en voyant Héphaïstos, le dieu boiteux, leur servir à boire en se dandinant. Le premier fou rire de la littérature.",
  },
  "Antipodes": {
    scene: "Son frère vit en Nouvelle-Zélande : quand il se couche, elle se lève. Ils sont littéralement aux antipodes.",
    origine: "Du grec « anti », contre, et « pous, podos », le pied : ceux qui ont les pieds contre les nôtres, de l'autre côté de la Terre.",
    aussi: "Près de la Nouvelle-Zélande, il existe de vraies îles des Antipodes, à peu près à l'opposé de la Normandie.",
  },
  "Contiguïté": {
    scene: "La contiguïté des appartements parisiens : on entend le voisin éternuer, et on lui dit « à vos souhaits ».",
    origine: "Du latin « contingere », toucher. Deux choses contiguës se touchent, sans rien entre elles.",
  },
  "Cadencé": {
    scene: "Le pas cadencé des soldats au défilé du 14 Juillet, tous en même temps, comme une seule machine.",
    origine: "Du latin « cadere », tomber : la cadence, c'est la façon dont les sons ou les pas retombent, régulièrement. Molière parle de « prose cadencée » pour un texte qui sonne comme une musique.",
  },
  "Émoulu": {
    scene: "Frais émoulu de son école de commerce, il voulait déjà tout réorganiser dès le premier jour.",
    origine: "D'« émoudre », aiguiser sur la meule. Une épée frais émoulue sortait de chez le rémouleur, toute neuve et bien tranchante. Le jeune diplômé aussi : brillant, mais pas encore éprouvé.",
  },
  "Effronté": {
    scene: "L'enfant de cinq ans qui répond à sa grand-mère : « T'as qu'à le faire toi-même. » Petit effronté !",
    origine: "De « front », qui désignait autrefois la honte, la pudeur (« avoir le front de… »). L'effronté est celui qui n'a plus de front : plus de honte.",
  },
  "Casse": {
    scene: "Chez Molière, Argan avale sa « prise de casse » comme d'autres prennent un café : le purgatif du matin.",
    origine: "Du grec « kassia ». C'est une longue gousse noire d'un arbre tropical, dont la pulpe purgeait les malades du XVIIe siècle.",
    aussi: "L'expression « passe-moi la rhubarbe, je te passerai le séné » vient de ces vieux remèdes : deux purgatifs qu'on s'échange, comme deux complices qui se rendent service.",
  },
  "Caquet": {
    scene: "Le vantard de la soirée explique qu'il a couru un marathon. Quelqu'un lui demande son temps. Ça lui a rabattu le caquet.",
    origine: "Du bruit de la poule qui caquette après avoir pondu, très fière d'elle. Rabattre le caquet, c'est faire taire la poule.",
  },
  "Carabistouille": {
    scene: "« Arrête tes carabistouilles, tu n'as jamais serré la main de Zidane ! »",
    origine: "Un mot belge, joyeux et sonore, qui veut dire bêtises, balivernes. Il s'est fait connaître en France grâce aux Belges, qui ont le chic pour les mots savoureux.",
  },
  "Vocable": {
    scene: "« Parle normalement ! » « Pardon, j'ai dit procrastiner : c'est juste un vocable un peu chic pour dire que je remets à demain. »",
    origine: "Du latin vocabulum, « nom, appellation », qui vient de vox, la voix : un vocable, c'est d'abord un mot qu'on fait sonner. La même famille a donné vocabulaire, vocation et voyelle. Et une église « sous le vocable de saint Michel » porte son nom comme un mot qu'on prononce sur elle.",
  },
  // Série 20 : note du 2026-11-27 (Grande Guerre, Notre-Dame de Paris et Viollet-le-Duc, souvenirs de Jung)
  "Bourgade": {
    scene: "Une boulangerie, une église, un bar-tabac et trois chiens qui connaissent tout le monde : bienvenue dans la bourgade.",
    origine: "De « bourg », lui-même venu du germanique « burg », la place forte. Les bourgeois étaient, au départ, les habitants du bourg.",
  },
  "Technocrate": {
    scene: "« Votre village a perdu sa gare, mais selon nos tableaux, la mobilité a progressé de 3 % » : voix typique du technocrate.",
    origine: "Du grec « tekhnê », l'art, le savoir-faire, et « kratos », le pouvoir : le pouvoir des techniciens. Le mot naît aux États-Unis dans les années 1930.",
  },
  "Allégorique": {
    scene: "Sur le tableau, une femme aux seins nus brandit un drapeau sur une barricade : ce n'est pas une Parisienne, c'est la Liberté, en version allégorique.",
    origine: "Du grec « allos », autre, et « agoreuein », parler en public : dire une chose pour en faire entendre une autre.",
  },
  "Chienlit": {
    scene: "Trois enfants, un chien et une boîte de céréales renversée : en dix minutes, le salon est devenu une chienlit.",
    origine: "À l'origine, le « chie-en-lit », un personnage de carnaval à la chemise souillée. Le mot s'est poli avec le temps, mais il garde son odeur de pagaille.",
  },
  "Sanatorium": {
    scene: "Au début du XXᵉ siècle, on envoyait les tuberculeux respirer l'air des montagnes, allongés des heures sur les balcons du sanatorium.",
    origine: "Du latin « sanare », guérir. Thomas Mann en a fait le décor de La Montagne magique, où un séjour de trois semaines dure sept ans.",
  },
  "Faire son trou": {
    scene: "Arrivé à Paris sans contacts ni argent, il a fait son trou : dix ans plus tard, c'est lui qu'on appelle pour avoir une table.",
    origine: "L'image du terrier : on creuse sa place, comme un lapin ou comme un soldat qui creuse sa tranchée.",
  },
  "Babillarde": {
    scene: "Dans la tranchée, le vaguemestre arrive avec le sac du courrier : « Les babillardes sont là ! » Tout le monde se précipite.",
    origine: "De « babiller », bavarder. La lettre, c'est le papier qui babille à la place de celui qui est loin. Les poilus l'ont rendue célèbre.",
  },
  "Avoir du poil au cœur": {
    scene: "Sauter du plongeoir de dix mètres le premier, devant toute la piscine : il faut avoir du poil au cœur.",
    origine: "Depuis longtemps, le poil est le signe de la force et de la virilité. En avoir jusque sur le cœur, c'est être brave jusqu'au fond de soi.",
  },
  "Poilu": {
    scene: "Sur le monument du village, un poilu de bronze, casque sur la tête et fusil à la main, veille sur la place depuis cent ans.",
    origine: "Avant 14-18, « un poilu », c'était déjà un homme courageux (voir « avoir du poil au cœur »). La guerre a fait du mot le surnom de tous les soldats français.",
  },
  "Gueules cassées": {
    scene: "Après 1918, des milliers d'hommes revinrent le visage détruit. Ils se nommèrent eux-mêmes les gueules cassées, et fondèrent une association pour s'entraider.",
    origine: "Le nom est venu d'eux, avec un humour noir et une fierté immense. Pour financer leur association, ils ont lancé une loterie, la « Dette », ancêtre de la Loterie nationale : ils sont encore aujourd'hui actionnaires de la Française des jeux.",
  },
  "Cénotaphe": {
    scene: "Le marin a disparu en mer ; sa famille a fait graver son nom sur un cénotaphe, au cimetière, face à l'océan.",
    origine: "Du grec « kenos », vide, et « taphos », tombeau : un tombeau vide. On honore le mort là où son corps n'est pas.",
  },
  "Nécropole": {
    scene: "À Douaumont, des milliers de croix blanches alignées jusqu'à l'horizon : la nécropole donne le vertige.",
    origine: "Du grec « nekros », mort, et « polis », ville : la ville des morts.",
  },
  "Mercantile": {
    scene: "Vendre des bouteilles d'eau à dix euros pendant la canicule : un esprit franchement mercantile.",
    origine: "De l'italien « mercante », marchand, venu du latin « merx », la marchandise, comme « mercerie » et Mercure, le dieu du commerce.",
  },
  "Charnier": {
    scene: "Les archéologues ont mis au jour un charnier médiéval : les victimes d'une épidémie, enterrées à la hâte.",
    origine: "Du latin « carnarium », le lieu où l'on garde la viande. Au Moyen Âge, le charnier était la galerie du cimetière où l'on entassait les ossements.",
  },
  "Tête-bêche": {
    scene: "Deux enfants, un seul lit : on les couche tête-bêche, et les pieds de l'un chatouillent le nez de l'autre.",
    origine: "De l'ancien « béchevet », double chevet : un lit à deux têtes. On a fini par ajouter « tête » devant, sans plus comprendre le reste.",
  },
  "Exorcisme": {
    scene: "Écrire sur ce qui nous a fait peur, c'est une forme d'exorcisme : le monstre, une fois sur le papier, rapetisse.",
    origine: "Du grec « exorkizein », faire prêter serment, conjurer. L'exorciste ordonne au démon, au nom de Dieu, de quitter le corps.",
  },
  "Régression au service du moi": {
    scene: "Le peintre griffonne comme un enfant, rêvasse, joue avec les couleurs, puis revient en adulte trier ce qui vaut quelque chose : régression au service du moi.",
    origine: "Une idée du psychanalyste Ernst Kris (1952) : l'artiste redescend volontairement dans la pensée enfantine, mais garde la main sur la barre.",
  },
  "Dépôt lapidaire": {
    scene: "Derrière la cathédrale, dans le dépôt lapidaire, dorment des gargouilles décapitées et des saints sans nez, remplacés par des copies.",
    origine: "Du latin « lapis », la pierre, comme « lapider ». Le dépôt lapidaire, c'est le grenier des monuments.",
  },
  "Orant": {
    scene: "Sur le tombeau, le roi et la reine, en marbre, sont agenouillés mains jointes : deux orants qui prient pour l'éternité.",
    origine: "Du latin « orare », prier, comme « oraison ». L'orant est figé dans l'instant de sa prière.",
  },
  "Nef": {
    scene: "En entrant dans la nef, on lève les yeux vers la voûte, et on comprend qu'on a été bâti petit.",
    origine: "Du latin « navis », le navire. Retournez la voûte d'une cathédrale : c'est une coque de bateau.",
  },
  "Revival": {
    scene: "Les vinyles, les appareils photo jetables, les pantalons pattes d'éph : chaque génération a son revival.",
    origine: "Mot anglais, « renaissance, retour à la vie ». Au XIXᵉ siècle, le Gothic revival a couvert l'Europe de fausses cathédrales.",
  },
  "Badigeon": {
    scene: "Au XVIIIᵉ siècle, on passait un badigeon blanc sur les fresques des églises : des siècles de peintures disparaissaient sous la chaux.",
    origine: "D'origine incertaine. Viollet-le-Duc et Hugo se sont battus contre ce badigeon qui effaçait l'histoire.",
  },
  "Patine": {
    scene: "Ne nettoie pas ce vieux bronze ! Toute sa beauté est dans sa patine verte.",
    origine: "De l'italien « patina », vernis, d'abord la couche sombre qui recouvrait les poêles. Le temps, lui aussi, vernit les choses.",
  },
  "Ocre": {
    scene: "À Roussillon, les maisons ont la couleur des falaises d'ocre : du jaune, de l'orange, du rouge sang.",
    origine: "Du grec « ôkhros », jaune pâle. Les peintres de Lascaux utilisaient déjà l'ocre, il y a 20 000 ans.",
  },
  "Mission héliographique": {
    scene: "En 1851, cinq photographes partent sur les routes de France photographier églises et châteaux avant qu'ils ne s'écroulent.",
    origine: "Du grec « hêlios », le soleil, et « graphein », écrire : écrire avec la lumière. C'est le premier inventaire photographique du patrimoine.",
  },
  "Corollaire": {
    scene: "Plus de touristes, et son corollaire : des loyers qui montent.",
    origine: "Du latin « corollarium », la petite couronne offerte en prime. Le corollaire est le petit bonus qui découle d'une vérité.",
  },
  "Ogive": {
    scene: "Lève les yeux dans une cathédrale : ces arcs pointus qui se croisent tout là-haut, ce sont des ogives.",
    origine: "D'origine discutée, peut-être de l'espagnol « algibe », citerne voûtée. L'ogive a permis de monter haut et d'ouvrir de grandes fenêtres.",
  },
  "Plein cintre": {
    scene: "Les églises romanes aiment le plein cintre : des arcs ronds et sages, comme des sourires de pierre.",
    origine: "Le cintre est la charpente courbe qui soutient l'arc pendant sa construction. Plein : il fait un demi-cercle complet.",
  },
  "Bigarrure": {
    scene: "La foule du marché, ses épices, ses tissus, ses accents : une joyeuse bigarrure.",
    origine: "De l'ancien « bigarrer », bariolé, peut-être de « bis », deux fois, et « garre », de deux couleurs.",
  },
  "Parapet": {
    scene: "Accoudé au parapet du pont, il regarde la Seine filer, comme si elle emportait ses soucis.",
    origine: "De l'italien « parapetto », ce qui protège la poitrine (« petto »). Le parapet arrive pile à hauteur de cœur.",
  },
  "Menue monnaie": {
    scene: "Au fond de ma poche : un ticket, deux élastiques et de la menue monnaie.",
    origine: "« Menu » vient du latin « minutus », tout petit, comme « minute » et « menuisier », celui qui travaille le petit bois.",
  },
  "Déparer": {
    scene: "Un parking géant au pied du château : de quoi déparer le plus beau paysage.",
    origine: "Le contraire de « parer », orner : on retire la parure.",
  },
  "Antre": {
    scene: "La chambre de l'adolescent : rideaux fermés, odeur de chaussettes et écran allumé. N'entre pas dans l'antre sans y être invité.",
    origine: "Du latin « antrum », la caverne. C'est le repaire du lion, de l'ogre et du sorcier.",
  },
  "Lorgnette": {
    scene: "Au théâtre, elle sort sa lorgnette, et observe moins la scène que les loges d'en face.",
    origine: "De « lorgner », regarder du coin de l'œil. Regarder « par le petit bout de la lorgnette », c'est ne voir qu'un détail.",
  },
  "Kaléidoscope": {
    scene: "Tourne le tube d'un millimètre : les éclats de verre se recomposent en une rosace nouvelle. Le kaléidoscope ne montre jamais deux fois la même chose.",
    origine: "Inventé en 1816 par l'Écossais David Brewster, du grec « kalos », beau, « eidos », forme, et « skopein », regarder : voir de belles formes.",
  },
  "Diorama": {
    scene: "Au musée, derrière la vitre, un ours empaillé pêche un saumon dans une rivière peinte : c'est un diorama.",
    origine: "Inventé par Daguerre, le père de la photographie, en 1822 : un spectacle de grandes toiles qui changeaient avec la lumière.",
  },
  "Panoptique": {
    scene: "Une prison ronde, une tour au centre : le gardien voit toutes les cellules, les prisonniers ne le voient jamais. C'est le panoptique.",
    origine: "Du grec « pan », tout, et « optikos », qui voit. Imaginé par le philosophe Jeremy Bentham vers 1790.",
  },
  "Interfolier": {
    scene: "Le romancier a fait interfolier son manuscrit : une page blanche entre chaque page, pour noter ses corrections.",
    origine: "De « inter », entre, et « folium », la feuille : glisser une feuille entre les feuilles.",
  },
  "Dédale": {
    scene: "Sans GPS, impossible de sortir du dédale des ruelles de Venise.",
    origine: "Dédale est l'architecte grec qui construisit le labyrinthe du Minotaure, puis s'en échappa avec des ailes de cire.",
  },
  "Venelle": {
    scene: "Une venelle si étroite qu'on peut toucher les deux murs en tendant les bras.",
    origine: "Diminutif de l'ancien « veine » au sens de chemin : une toute petite veine de la ville.",
  },
  "Bure": {
    scene: "Capuche sur la tête, robe de bure, sandales en plein hiver : le moine traverse le cloître sans un mot.",
    origine: "Du latin « burra », la bourre de laine. C'est le tissu le plus grossier, celui des pauvres et des humbles.",
  },
  "Onomastique": {
    scene: "Pourquoi tant de Lefebvre dans le Nord ? L'onomastique répond : c'était le forgeron, le « fèvre ».",
    origine: "Du grec « onoma », le nom. L'onomastique hugolienne, ce sont tous ces noms inventés par Hugo : Quasimodo, Esmeralda, Frollo.",
  },
  "Échevin": {
    scene: "Au Moyen Âge, les échevins de Paris se réunissaient pour décider des fêtes, des taxes et des pendaisons.",
    origine: "Du francique « skapin », juge. Le mot existe encore en Belgique pour les adjoints au maire.",
  },
  "Protonotaire": {
    scene: "Dans Notre-Dame de Paris, Hugo fait défiler les dignitaires : le cardinal, le prévôt, le protonotaire…",
    origine: "Du grec « prôtos », premier, et du latin « notarius », le secrétaire : le premier secrétaire du pape.",
  },
  "Mascaron": {
    scene: "Lève les yeux dans les vieilles rues de Bordeaux : au-dessus des fenêtres, des visages de pierre grimacent, tirent la langue ou rient. Ce sont des mascarons.",
    origine: "De l'italien « mascherone », grand masque. On en mettait pour éloigner le mauvais œil.",
  },
  "Badaud": {
    scene: "Un accrochage sans gravité, et déjà vingt badauds s'attroupent, téléphone levé.",
    origine: "Du provençal « badar », bayer, regarder bouche bée. Le badaud, c'est celui qui bâille aux corneilles.",
  },
  "Argotique": {
    scene: "« Se faire la malle », « avoir la dalle », « être chtarbé » : un vocabulaire bien argotique.",
    origine: "De « argot », d'abord la confrérie des gueux et des mendiants. Hugo jouait sur les mots : de l'art gothique à l'art « argotique ».",
  },
  "Gueux": {
    scene: "Dans le roman, les gueux de la Cour des miracles marchent sur Notre-Dame pour délivrer Esmeralda.",
    origine: "Peut-être du néerlandais « guit », coquin. Les Hollandais révoltés contre l'Espagne ont fièrement repris l'insulte : les « Gueux ».",
  },
  "Cour des miracles": {
    scene: "Le jour, l'aveugle mendie, le paralytique tend la main ; le soir, à la Cour des miracles, l'un ouvre les yeux, l'autre se met à danser.",
    origine: "Le nom vient de ces guérisons quotidiennes de faux infirmes. Hugo l'a rendue immortelle dans Notre-Dame de Paris.",
  },
  "Drolatique": {
    scene: "Un chat en costume trois pièces qui joue du violon sur un toit : une scène drolatique.",
    origine: "De « drôle ». Balzac a écrit des Contes drolatiques, à la manière de Rabelais, avec une orthographe à l'ancienne.",
  },
  "Écolerie": {
    scene: "Le jour de la fête, toute l'écolerie hurle, siffle et lance des pommes sur les dignitaires.",
    origine: "Un mot ancien, remis en scène par Hugo, pour désigner la foule turbulente des écoliers et des étudiants du Moyen Âge.",
  },
  "Cuistre": {
    scene: "« En vérité, c'est une tautologie épistémique » : le cuistre vient de tuer la conversation.",
    origine: "De l'ancien « coistre », le valet de cuisine des collèges. Le serviteur qui singeait le savant est devenu le pédant.",
  },
  "Précieuses ridicules": {
    scene: "« Voiturez-nous ici les commodités de la conversation » : pour dire « apportez des chaises », les précieuses ridicules ne reculent devant rien.",
    origine: "Molière, en 1659, se moque des salons où l'on raffinait la langue jusqu'à l'absurde.",
  },
  "Bédieu": {
    scene: "« Bédieu ! » s'écrie le bonhomme en voyant le carrosse renversé.",
    origine: "Déformation de « par Dieu », comme « pardi » ou « parbleu » : on adoucissait le juron pour ne pas jurer tout à fait.",
  },
  "Mahoîtres": {
    scene: "Au XVᵉ siècle, les élégants gonflaient leurs épaules avec des mahoîtres : les épaulettes des années 80 n'ont rien inventé.",
    origine: "Mot ancien, d'origine obscure, que Hugo a déterré pour habiller ses personnages.",
  },
  "Doreloterie": {
    scene: "Rubans, galons, franges et passementeries : toute la doreloterie d'une boutique du Moyen Âge.",
    origine: "De « dorelot », ruban, bijou mignon, qui a aussi donné « dorloter » : choyer quelqu'un comme on soigne un ruban précieux.",
  },
  "Treillissé": {
    scene: "Derrière la fenêtre treillissée du couvent, on devine un visage.",
    origine: "De « treillis », le croisillon de bois ou de fer, venu du latin « trilix », à trois fils.",
  },
  "Néogothique": {
    scene: "Le Parlement de Londres a l'air médiéval, mais il date du XIXᵉ siècle : c'est du néogothique.",
    origine: "Du grec « neos », nouveau, et de « gothique ». Le XIXᵉ siècle, nostalgique, a rebâti un Moyen Âge rêvé.",
  },
  "Ingrisme": {
    scene: "Peau de porcelaine, contours parfaits, aucune trace de pinceau : ce portrait sent l'ingrisme.",
    origine: "D'Ingres, peintre de La Grande Odalisque, qui disait que « le dessin est la probité de l'art ».",
  },
  "Bonnet phrygien": {
    scene: "Dans chaque mairie, Marianne porte un bonnet rouge à pointe tombante : le bonnet phrygien.",
    origine: "Il vient de Phrygie, en Turquie actuelle. À Rome, on le donnait aux esclaves affranchis : il est devenu le bonnet de la liberté.",
  },
  "Ferrure": {
    scene: "La porte de la vieille église est couverte de ferrures en volutes, comme des arabesques de fer.",
    origine: "De « fer ». Les ferrures tenaient les planches ensemble, et les forgerons en faisaient des dentelles.",
  },
  "Ciselé": {
    scene: "Une phrase ciselée, où chaque mot est à sa place comme une pierre sur une bague.",
    origine: "De « ciseau », l'outil de l'orfèvre et du sculpteur.",
  },
  "Trumeau": {
    scene: "Au portail de la cathédrale d'Amiens, le Christ se tient sur le trumeau, ce pilier qui sépare les deux portes.",
    origine: "Du francique « thrum », le morceau. En ancien français, le trumeau, c'était le gras de la jambe.",
  },
  "Estampe": {
    scene: "Sur le mur du salon, une estampe japonaise : la grande vague d'Hokusai, prête à engloutir trois barques.",
    origine: "De l'italien « stampa », l'impression, de « stampare », presser, frapper.",
  },
  "Proustien": {
    scene: "L'odeur de la crème solaire, et le voilà revenu à ses sept ans, sur une plage de Bretagne : un moment très proustien.",
    origine: "De Marcel Proust, qui fait renaître toute son enfance d'une madeleine trempée dans du thé.",
  },
  "Polyptyque": {
    scene: "L'Agneau mystique de Gand : un polyptyque de vingt panneaux qui s'ouvrent et se ferment comme un livre de bois.",
    origine: "Du grec « poly », plusieurs, et « ptukhê », le pli. Deux volets font un diptyque, trois un triptyque.",
  },
  "Keepsake": {
    scene: "Pour les étrennes de 1830, on offrait un keepsake : un beau livre doré sur tranche, plein de poèmes et de gravures.",
    origine: "Mot anglais, « to keep for the sake of », garder en souvenir de. Un souvenir qu'on feuillette.",
  },
  "Étrennes": {
    scene: "Chaque fin d'année, le facteur passe avec son calendrier, et on lui donne ses étrennes.",
    origine: "Du latin « strena », le présent de bon augure, du nom de Strenia, déesse romaine qui offrait des rameaux pour la nouvelle année.",
  },
  "Lettrine": {
    scene: "Le manuscrit s'ouvre sur un immense L doré, où se cache un petit dragon : la lettrine.",
    origine: "De l'italien « letterina », petite lettre, par une drôle d'ironie, car la lettrine est la plus grande de la page.",
  },
  "Lithographie": {
    scene: "Toulouse-Lautrec dessinait ses affiches sur la pierre, et la lithographie les imprimait en série pour les murs de Paris.",
    origine: "Du grec « lithos », la pierre, et « graphein », écrire : écrire sur la pierre. Invention d'Aloys Senefelder, en 1796.",
  },
  "Serpentine": {
    scene: "Le soir du carnaval, des serpentines volent de balcon en balcon et s'enroulent autour des lampadaires.",
    origine: "Du latin « serpens », le serpent. Au XVIᵉ siècle, c'était aussi un canon long et fin, qui crachait comme un serpent.",
  },
  "Bombarde": {
    scene: "Au fest-noz, la bombarde lance son cri aigu, et le biniou lui répond.",
    origine: "Du latin « bombus », le bourdonnement. La bombarde a d'abord été un canon, avant de devenir un instrument : dans les deux cas, ça fait du bruit.",
  },
  "Octogone": {
    scene: "Le panneau STOP est un octogone : huit côtés, pour qu'on le reconnaisse même de dos.",
    origine: "Du grec « oktô », huit, et « gônia », l'angle.",
  },
  "Suavité": {
    scene: "La suavité d'une voix de violoncelle, à la tombée du jour.",
    origine: "Du latin « suavis », doux, de la même famille que « suave » et que l'anglais « sweet ».",
  },
  "Démagogique": {
    scene: "« Moi élu, il fera beau tous les week-ends ! » : une promesse franchement démagogique.",
    origine: "Du grec « dêmos », le peuple, et « agein », conduire. Le démagogue mène le peuple en lui disant ce qu'il veut entendre.",
  },
  "Syncrétique": {
    scene: "Noël mêle la naissance de Jésus, le sapin des Germains et la fête du solstice : une fête très syncrétique.",
    origine: "Du grec « synkrêtismos », l'union des Crétois : les cités de Crète, toujours en guerre, s'unissaient contre l'ennemi commun.",
  },
  "Gueuserie": {
    scene: "Promettre de rembourser et changer de numéro : une vraie gueuserie.",
    origine: "De « gueux » : la misère, puis la bassesse qu'on prêtait aux misérables.",
  },
  "Transmutation": {
    scene: "Le rêve de l'alchimiste : la transmutation du plomb en or. Celui du poète : la transmutation de la boue en poème.",
    origine: "Du latin « trans », au-delà, et « mutare », changer. Baudelaire disait : « Tu m'as donné ta boue et j'en ai fait de l'or. »",
  },
  "Nitreux": {
    scene: "Les murs nitreux de la vieille cave se couvrent d'une poudre blanche qui pique la gorge.",
    origine: "Du grec « nitron », le salpêtre, qui a donné aussi « nitrate » et « nitroglycérine ».",
  },
  "Quintessence": {
    scene: "Trois notes de piano, un silence, et toute la mélancolie du monde : la quintessence du blues.",
    origine: "Du latin « quinta essentia », la cinquième essence. Après la terre, l'eau, l'air et le feu, les anciens imaginaient un cinquième élément, le plus pur, dont étaient faits les astres.",
  },
  "Dédicataire": {
    scene: "Le dédicataire du livre ? Son chat, « sans qui ce livre aurait été écrit deux fois plus vite ».",
    origine: "Du latin « dedicare », consacrer. Baudelaire avait rêvé Paris comme la ville dédicataire de son épilogue des Fleurs du mal.",
  },
  "Dru": {
    scene: "Après la pluie, l'herbe repousse drue, verte et serrée comme un tapis neuf.",
    origine: "Du gaulois « druto », fort, vigoureux. Il pleut dru : la pluie tombe serrée et forte.",
  },
  "Anguleux": {
    scene: "Un visage anguleux, des pommettes comme des falaises : la caméra l'adore.",
    origine: "Du latin « angulus », l'angle, le coin.",
  },
  "Cristallisation": {
    scene: "Elle a un rire un peu fort ? Il le trouve adorable. Elle est en retard ? Quelle liberté ! C'est la cristallisation.",
    origine: "Stendhal compare l'amour à un rameau jeté dans une mine de sel : quelques mois plus tard, il ressort couvert de cristaux qui brillent. L'amoureux fait pareil avec l'être aimé.",
  },
  "Empirique": {
    scene: "Sa méthode pour la pâte à crêpes est purement empirique : « Tu mets de la farine jusqu'à ce que ça fasse la bonne tête. »",
    origine: "Du grec « empeiria », l'expérience. Dans l'Antiquité, les médecins empiriques soignaient d'après ce qu'ils avaient vu marcher.",
  },
  "Analogue": {
    scene: "J'ai vécu une situation analogue : moi aussi, j'ai envoyé un message à la mauvaise personne.",
    origine: "Du grec « analogos », proportionné, qui suit le même rapport (« logos »).",
  },
  "Apodictique": {
    scene: "« C'est comme ça, point. » Son ton apodictique ne laisse aucune place au débat.",
    origine: "Du grec « apodeiktikos », démonstratif. Pour Kant, une vérité apodictique est nécessaire, impossible à nier.",
  },
  "Attenter": {
    scene: "Couper ce chêne de trois cents ans, c'est attenter à la mémoire du village.",
    origine: "Du latin « attentare », tenter contre, attaquer. Il a donné « attentat ».",
  },
  "Endiguer": {
    scene: "Trois chansons d'affilée de son groupe préféré : impossible d'endiguer son enthousiasme.",
    origine: "De « digue », venu du néerlandais « dijk ». Aux Pays-Bas, on sait mieux que personne ce que c'est de retenir la mer.",
  },
  "Scinder": {
    scene: "Le groupe d'amis s'est scindé en deux : les pro-ananas sur la pizza et les autres.",
    origine: "Du latin « scindere », fendre, déchirer, comme « scission ».",
  },
  "Psyché": {
    scene: "Pour Jung, les rêves sont des messages que la psyché s'adresse à elle-même, dans une langue d'images.",
    origine: "Du grec « psukhê », le souffle, l'âme. Psyché est aussi la belle mortelle aimée d'Éros, qui finit par devenir déesse.",
  },
  "Rhizome": {
    scene: "Arrache un pied de bambou : les rhizomes courent sous tout le jardin, et il repousse chez le voisin.",
    origine: "Du grec « rhiza », la racine. Jung disait que la vie est comme un rhizome : ce qu'on voit fleurit et fane, le rhizome demeure.",
  },
  "Basalte": {
    scene: "Sur la Chaussée des Géants, en Irlande, des milliers de colonnes de basalte forment un escalier pour géants.",
    origine: "Du latin « basaltes », mot que Pline a peut-être mal recopié d'un mot grec. C'est de la lave refroidie.",
  },
  "Indélébile": {
    scene: "Le premier jour d'école de son enfant : un souvenir indélébile, plus durable que l'encre du stylo.",
    origine: "Du latin « delere », effacer, comme « délébile ». In-délébile : qu'on ne peut effacer.",
  },
  "Presbytère": {
    scene: "Le presbytère, à côté de l'église, a un jardin plein de roses et un curé qui fait sa propre confiture.",
    origine: "Du grec « presbuteros », le plus âgé, l'ancien. Le prêtre, c'est l'ancien de la communauté (même mot).",
  },
  "Matrimonial": {
    scene: "L'agence matrimoniale promettait l'âme sœur en trois rendez-vous.",
    origine: "Du latin « matrimonium », le mariage, de « mater », la mère. Le patrimoine allait au père, le matrimoine à la mère.",
  },
  "Heurt": {
    scene: "Deux caractères forts dans la même cuisine : les heurts étaient inévitables.",
    origine: "Du verbe « heurter », peut-être du francique « hurt », le bélier.",
  },
  "Haletant": {
    scene: "Arrivé haletant en haut des escaliers, il découvre que le métro vient de partir.",
    origine: "Du latin « halare », souffler, comme « haleine » et « exhaler ».",
  },
  "Angelot": {
    scene: "Au plafond de l'église, des angelots joufflus soufflent dans des trompettes en faisant de gros yeux.",
    origine: "Diminutif d'« ange », du grec « angelos », le messager.",
  },
  "Redingote": {
    scene: "Dans les films sur Napoléon, les officiers portent de longues redingotes qui battent aux mollets.",
    origine: "De l'anglais « riding coat », le manteau pour monter à cheval. Les Français l'ont entendu et réécrit à leur oreille.",
  },
  "Rumination": {
    scene: "Trois heures du matin, et il repense encore à cette phrase maladroite : la rumination tourne en boucle.",
    origine: "Du latin « ruminare », ruminer, comme la vache qui remâche son herbe.",
  },
  "Dialecte": {
    scene: "Sa grand-mère parle le dialecte alsacien : elle peut dire des secrets devant tout le monde.",
    origine: "Du grec « dialektos », la conversation, la façon de parler.",
  },
  "Concussion": {
    scene: "L'agent des impôts majorait les taxes et gardait la différence : condamné pour concussion.",
    origine: "Du latin « concutere », secouer : on secoue le contribuable pour faire tomber les pièces.",
  },
  "Dévoyer": {
    scene: "Une belle idée de solidarité, dévoyée en machine à faire de l'argent.",
    origine: "De « voie » : sortir quelqu'un de son chemin. Le dévoyé a perdu la bonne route.",
  },
  "Rétropantouflage": {
    scene: "Après dix ans dans une grande banque, l'ancien haut fonctionnaire revient diriger un ministère : un rétropantouflage.",
    origine: "Le « pantouflage », c'est quitter la fonction publique pour le privé, comme on enfile ses pantoufles dans un poste confortable. Le « rétro », c'est le retour.",
  },
  "Primat": {
    scene: "Pour lui, la musique a le primat sur tout : il mange, dort et parle en rythme.",
    origine: "Du latin « primas », qui est au premier rang. L'évêque primat est le premier des évêques d'un pays.",
  },
  "Péréquation": {
    scene: "Les villes riches versent une part de leurs recettes aux villes pauvres : c'est la péréquation.",
    origine: "Du latin « peraequare », égaliser complètement, de « aequus », égal.",
  },
  "Jésuite": {
    scene: "Saint Ignace a fondé les jésuites en 1540 ; ils ont ouvert des collèges sur tous les continents.",
    origine: "De Jésus. Leurs ennemis les accusaient d'une habileté rusée, d'où le sens péjoratif : « un argument jésuite ».",
  },
  "À toute bride": {
    scene: "Le messager traverse la plaine à toute bride : la reine doit savoir avant la nuit.",
    origine: "La bride relâchée en entier, le cheval galope de toutes ses forces.",
  },
  "Naguère": {
    scene: "Ce quartier, naguère si calme, est devenu le rendez-vous des noctambules.",
    origine: "De « n'a guère », il n'y a pas beaucoup de temps. À ne pas confondre avec jadis, qui remonte bien plus loin.",
  },
  "Jadis": {
    scene: "Jadis, ici, il y avait une forêt où les loups venaient boire.",
    origine: "De « ja a dis », il y a déjà des jours. Villon chantait les « dames du temps jadis ».",
  },
  "Ityphallique": {
    scene: "Dans les ruines de Pompéi, les statuettes ityphalliques du dieu Priape faisaient rougir les visiteurs du XIXᵉ siècle.",
    origine: "Du grec « ithus », droit, et « phallos ». Ces figures étaient des porte-bonheur de fécondité. Jung raconte en avoir rêvé enfant, sur un trône souterrain.",
  },
  "En un tournemain": {
    scene: "Elle a monté l'armoire suédoise en un tournemain, pendant qu'il cherchait encore la notice.",
    origine: "Le temps de tourner la main, c'est-à-dire presque rien.",
  },
  "Anthropophagie": {
    scene: "Les récits d'explorateurs du XVIᵉ siècle sont pleins d'anthropophagie, souvent inventée pour faire frissonner.",
    origine: "Du grec « anthrôpos », l'homme, et « phagein », manger. Montaigne, dans Des cannibales, retourne l'accusation contre les Européens.",
  },
  "Ignorantin": {
    scene: "Au XVIIIᵉ siècle, on appelait par moquerie « ignorantins » les frères qui faisaient la classe aux enfants pauvres.",
    origine: "Les Frères de saint Jean de Dieu se disaient eux-mêmes ignorantins, par humilité. Les moqueurs l'ont pris au mot.",
  },
  "Limoneux": {
    scene: "Après la crue, le fleuve roule des eaux limoneuses, couleur café au lait.",
    origine: "Du latin « limus », la boue. Le limon du Nil rendait l'Égypte fertile.",
  },
  "Effroi": {
    scene: "Au milieu de la nuit, un craquement dans l'escalier : il se redresse, glacé d'effroi.",
    origine: "De l'ancien « esfreer », troubler, peut-être du francique « fridu », la paix : l'effroi chasse la paix.",
  },
  "Prélude": {
    scene: "Un ciel d'encre, une odeur de terre mouillée : prélude à l'orage.",
    origine: "Du latin « praeludere », jouer avant. Le musicien essayait son instrument avant le vrai morceau.",
  },
  "Croup": {
    scene: "La nuit, l'enfant tousse comme un petit phoque : le médecin parle de faux croup.",
    origine: "Mot écossais imitant la toux rauque. Le vrai croup, c'est la diphtérie, presque disparue grâce aux vaccins.",
  },
  "Psychogène": {
    scene: "Des maux de ventre chaque dimanche soir, avant l'école : une douleur psychogène, réelle mais née de l'angoisse.",
    origine: "Du grec « psukhê », l'âme, et « genos », la naissance : qui naît de l'esprit.",
  },
  "Aliéner": {
    scene: "À force de jouer un rôle pour plaire à tout le monde, il s'est aliéné à lui-même : il ne sait plus ce qu'il aime.",
    origine: "Du latin « alienus », qui appartient à un autre. Aliéner, c'est rendre étranger.",
  },
  "Espièglerie": {
    scene: "Cacher les clés de papi dans le frigo : une espièglerie qu'il a mis une heure à découvrir.",
    origine: "De Till Eulenspiegel, farceur des légendes allemandes. Son nom a été francisé en Ulespiègle, puis en espiègle.",
  },
  "Sujet à caution": {
    scene: "Un article qui commence par « une source anonyme affirme » : une information sujette à caution.",
    origine: "La caution est une garantie. Une chose sujette à caution est une chose dont il faudrait d'abord qu'on se porte garant.",
  },
  "Irrépressible": {
    scene: "Au milieu de la cérémonie, un fou rire irrépressible.",
    origine: "Du latin « reprimere », repousser, retenir. Ce qu'on ne peut réprimer.",
  },
  "Seoir": {
    scene: "« Ce chapeau vous sied à ravir, madame ! » dit le vendeur, qui l'aurait dit de n'importe quel chapeau.",
    origine: "Du latin « sedere », être assis, comme « séant » : ce qui est bien assis sur vous vous va bien.",
  },
  "À bon escient": {
    scene: "L'humour noir, c'est comme le piment : à utiliser à bon escient.",
    origine: "Du latin « me sciente », moi le sachant : en connaissance de cause.",
  },
  "Vermoulu": {
    scene: "La marche vermoulue craque sous son pied, et il se retrouve à la cave plus vite que prévu.",
    origine: "De « ver » et « moulu » : du bois réduit en poudre par les vers.",
  },
  "À la dérobée": {
    scene: "Pendant tout le dîner, il la regarde à la dérobée, au-dessus de son verre.",
    origine: "De « dérober », voler : un regard volé.",
  },
  "Annexion": {
    scene: "Le chat a procédé à l'annexion du canapé : nous n'avons plus que l'accoudoir.",
    origine: "Du latin « annectere », attacher à, nouer.",
  },
  "Anima": {
    scene: "Pour Jung, l'homme porte en lui une femme intérieure, l'anima, qui lui parle dans ses rêves et ses humeurs.",
    origine: "Du latin « anima », le souffle, l'âme, qui a donné « animal » et « animer ».",
  },
  "Nolens volens": {
    scene: "Nolens volens, il a fallu se lever à cinq heures pour prendre l'avion.",
    origine: "Latin : « ne voulant pas, voulant ». Qu'on le veuille ou non.",
  },
  "Chancelant": {
    scene: "Sa détermination, si ferme le matin, devient chancelante devant la vitrine du pâtissier.",
    origine: "Du latin « cancellare », faire des zigzags comme les barreaux d'une grille.",
  },
  "Vêler": {
    scene: "À trois heures du matin, le fermier reste dans l'étable : la vache va vêler.",
    origine: "De l'ancien « veel », veau. Les glaciers aussi « vêlent », quand un bloc de glace tombe à la mer.",
  },
  "Diffamatoire": {
    scene: "Le chanteur a porté plainte : l'article était, selon lui, purement diffamatoire.",
    origine: "Du latin « diffamare », répandre de mauvais bruits, de « fama », la réputation.",
  },
  "Criaillerie": {
    scene: "Les criailleries des mouettes au-dessus du port couvrent la voix du marchand de glaces.",
    origine: "De « criailler », crier sans cesse et pour peu de chose.",
  },
  "Accoutré": {
    scene: "Accoutré d'un poncho fluo et d'un chapeau de cow-boy, il est venu au mariage.",
    origine: "De l'ancien « acoustrer », coudre ensemble. On disait d'abord accoutrer pour habiller, sans moquerie.",
  },
  "Bigarré": {
    scene: "Une foule bigarrée envahit la plage : parasols rayés, serviettes à fleurs, maillots fluo.",
    origine: "De « bigarrer », voir « bigarrure ».",
  },
  "Paraphrase": {
    scene: "« Je paraphrase, mais en gros, il a dit qu'on était tous des incapables. »",
    origine: "Du grec « paraphrasis », dire à côté : on dit la même chose, mais avec ses propres mots.",
  },
  "Panorama": {
    scene: "Du haut de la colline, le panorama s'étend sur toute la vallée, jusqu'aux montagnes.",
    origine: "Du grec « pan », tout, et « horama », le spectacle. Inventé en 1787 pour une immense peinture circulaire qu'on regardait depuis le centre.",
  },
  // Série 20, suite : lecture de 1984 et autres
  "Envoyer paître": {
    scene: "Le vendeur au téléphone en était à sa troisième relance : elle l'a envoyé paître, poliment mais fermement.",
    origine: "On envoyait les bêtes paître au loin, dans les champs. Envoyer quelqu'un paître, c'est le traiter comme une vache qu'on éloigne.",
  },
  "Hégémonique": {
    scene: "Une seule appli pour discuter, une seule pour acheter, une seule pour chercher : des géants hégémoniques.",
    origine: "Du grec « hêgemôn », celui qui guide, le chef. Athènes exerçait l'hégémonie sur les cités grecques.",
  },
  "Titre honorifique": {
    scene: "Il est « président d'honneur » du club : un titre honorifique, qui lui donne droit à une écharpe et à la première part de galette.",
    origine: "Du latin « honorificus », qui fait honneur. Le titre est un honneur, pas un pouvoir.",
  },
  "Transcendance": {
    scene: "Certains la cherchent dans la prière, d'autres dans la musique ou face à l'océan : la transcendance, ce sentiment d'être soulevé au-delà de soi.",
    origine: "Du latin « transcendere », franchir en montant, de « scandere », grimper. Monter au-delà.",
  },
  "Gravillonneux": {
    scene: "Le chemin gravillonneux crisse sous les roues du vélo.",
    origine: "De « gravillon », petit gravier, venu du gaulois « grava », le caillou.",
  },
  "Variqueux": {
    scene: "Station debout toute la journée, jambes variqueuses le soir : le métier de vendeur use les veines.",
    origine: "Du latin « varix », la veine dilatée.",
  },
  "Dévider": {
    scene: "Au téléphone, la voix dévide la liste de ses griefs sans reprendre son souffle.",
    origine: "D'abord : dérouler le fil d'un écheveau pour faire une pelote. On dévide un discours comme on dévide la laine.",
  },
  "Oblong": {
    scene: "Une table oblongue, assez longue pour toute la famille et même le cousin qu'on n'avait pas invité.",
    origine: "Du latin « oblongus », allongé.",
  },
  "Triennal": {
    scene: "Le plan triennal promettait des merveilles ; trois ans plus tard, on en a lancé un autre.",
    origine: "Du latin « triennium », période de trois ans (« tres » et « annus »).",
  },
  "Étayer": {
    scene: "Le vieux mur penche : on l'étaie avec des poutres. Ton argument penche aussi : étaie-le avec des chiffres.",
    origine: "De « étai », la pièce de bois qui soutient, venu du francique « staka », le pieu.",
  },
  "De guingois": {
    scene: "La maison de la sorcière, toute de guingois, semble tenir par miracle.",
    origine: "D'origine incertaine, peut-être de l'ancien « giguer », gigoter : quelque chose qui danse de travers.",
  },
  "In-quarto": {
    scene: "Les grands dictionnaires du XVIIIᵉ siècle étaient en in-quarto : impossible de les lire au lit.",
    origine: "Latin : « en quart ». La grande feuille d'imprimerie est pliée deux fois, ce qui donne quatre feuillets.",
  },
  "Crémeux": {
    scene: "Un risotto crémeux, qui nappe la cuillère.",
    origine: "De « crème », venu du gaulois « crama », mêlé au latin « chrisma », l'huile sainte.",
  },
  "En catimini": {
    scene: "Il est parti en catimini, avant le discours du directeur.",
    origine: "Peut-être du grec « katamênia », les règles des femmes, qu'on cachait. Ce qu'on fait en catimini, on le fait en douce.",
  },
  "Se tarir": {
    scene: "Les compliments se sont taris le jour où il a demandé une augmentation.",
    origine: "Du francique « tharrjan », sécher. Une source se tarit quand elle cesse de couler.",
  },
  "S'égrener": {
    scene: "Dans la salle d'attente, les secondes s'égrènent, lentes comme des gouttes.",
    origine: "De « grain » : égrener un chapelet, c'est faire passer les grains un à un entre ses doigts.",
  },
  "Griserie": {
    scene: "La griserie de la vitesse, cheveux au vent, au premier tour de grand huit.",
    origine: "De « gris », au sens de un peu ivre : dans le brouillard du vin, tout devient gris et joyeux.",
  },
  "Gondoler": {
    scene: "Le livre est tombé dans le bain : ses pages ont gondolé comme des vagues.",
    origine: "De « gondole », la barque vénitienne à la coque courbée. Au sens familier, se gondoler, c'est se tordre de rire.",
  },
  "Hardi": {
    scene: "Un marsouin hardi suit le bateau, saute dans les vagues et nargue les touristes.",
    origine: "Du francique « hardjan », rendre dur. On criait « hardi ! » pour donner du courage.",
  },
  "Opulent": {
    scene: "Une opulente chevelure rousse, si abondante qu'elle semble avoir sa propre météo.",
    origine: "Du latin « opulentus », riche, de « opes », les ressources.",
  },
  "Hygiénisme": {
    scene: "Au XIXᵉ siècle, l'hygiénisme a percé les grands boulevards, installé les égouts et ouvert les fenêtres des écoles.",
    origine: "De « hygiène », du grec « hugieinos », bon pour la santé, et d'Hygie, déesse de la santé, fille d'Asclépios.",
  },
  "Ourdir": {
    scene: "Dans l'ombre des couloirs du palais, le duc ourdit son complot.",
    origine: "Du latin « ordiri », commencer une trame. Le tisserand ourdit les fils ; le traître ourdit sa trahison.",
  },
  "Émacié": {
    scene: "Après trois mois de randonnée, il est revenu le visage émacié, la barbe longue et l'œil brillant.",
    origine: "Du latin « emaciare », amaigrir, de « macies », la maigreur.",
  },
  "Sénile": {
    scene: "« Je ne suis pas sénile, je cherchais mes lunettes ! » dit grand-père, qui les avait sur le nez.",
    origine: "Du latin « senex », le vieillard, qui a donné aussi « sénat », le conseil des anciens.",
  },
  "Bêlant": {
    scene: "« Mais c'est pas jusse… » d'une voix bêlante, et il espère attendrir tout le monde.",
    origine: "De « bêler », le cri du mouton, une onomatopée.",
  },
  "Sempiternel": {
    scene: "Chaque repas de famille, l'oncle ressort sa sempiternelle histoire du service militaire.",
    origine: "Du latin « semper », toujours, et « aeternus », éternel : toujours éternel, le comble de la répétition.",
  },
  "Diatribe": {
    scene: "Le chroniqueur s'est lancé dans une diatribe de vingt minutes contre les trottinettes électriques.",
    origine: "Du grec « diatribê », le passe-temps, la discussion d'école. Le mot a pris de la violence avec les siècles.",
  },
  "Outrancier": {
    scene: "Un maquillage outrancier, des faux cils comme des ailes de corbeau : on la voit de l'autre bout de la salle.",
    origine: "De « outrance », l'excès, d'« outre », au-delà. Combattre à outrance, c'est jusqu'à la mort.",
  },
  "Tribun": {
    scene: "Un vrai tribun : trois phrases, et la salle entière est debout.",
    origine: "À Rome, les tribuns de la plèbe défendaient le peuple contre les puissants. Le mot vient de « tribus », la tribu.",
  },
  "Mot-valise": {
    scene: "« Adulescent », « courriel », « alicament » : des mots-valises, où deux mots voyagent dans la même valise.",
    origine: "Lewis Carroll, l'auteur d'Alice, a inventé le principe et l'a comparé à un « portmanteau », une valise à deux compartiments.",
  },
  "Élucubration": {
    scene: "Selon ses élucubrations, les pigeons seraient des drones espions.",
    origine: "Du latin « elucubrare », travailler à la lueur de la lampe (« lucubrum »). Au départ, c'était un travail patient, fait la nuit ; aujourd'hui, ce sont des idées de trois heures du matin.",
  },
  "Honni": {
    scene: "Honni soit qui mal y pense ! est la devise de l'ordre de la Jarretière, en Angleterre.",
    origine: "Du francique « haunjan », mépriser, couvrir de honte, comme « honte ».",
  },
  "Battre en brèche": {
    scene: "Une seule photo a suffi à battre en brèche sa belle théorie.",
    origine: "La brèche, c'est le trou que les canons ouvrent dans une muraille. Battre en brèche, c'est tirer jusqu'à ce que le mur cède.",
  },
  "S'empourprer": {
    scene: "Quand on lui demande qui lui a offert ces fleurs, son visage s'empourpre jusqu'aux oreilles.",
    origine: "De « pourpre », la couleur des rois, tirée d'un coquillage, le murex.",
  },
  "Abject": {
    scene: "Se moquer d'un enfant qui bégaie : un comportement abject.",
    origine: "Du latin « abjectus », jeté au loin, rejeté. L'abject, c'est ce qu'on rejette avec dégoût.",
  },
  "Vindicte": {
    scene: "Son nom affiché sur les réseaux, il est livré à la vindicte populaire.",
    origine: "Du latin « vindicta », la vengeance, la punition, de « vindex », le vengeur.",
  },
  "Se muer": {
    scene: "La chenille se mue en papillon ; sa timidité, elle, se mue en audace dès qu'il monte sur scène.",
    origine: "Du latin « mutare », changer, comme « muter » et la mue du serpent.",
  },
  "Eurasien": {
    scene: "Le continent eurasien s'étend de Lisbonne à Vladivostok.",
    origine: "Mot-valise : « Europe » et « Asie ». Dans 1984, d'Orwell, l'Eurasia est l'une des trois superpuissances en guerre perpétuelle.",
  },
  "Effigie": {
    scene: "Sur les pièces de monnaie romaines, l'effigie de l'empereur voyageait jusqu'au bout de l'Empire.",
    origine: "Du latin « effigies », la représentation, de « fingere », façonner.",
  },
  "Rémanence": {
    scene: "Fixe une ampoule, puis ferme les yeux : une tache colorée flotte encore. C'est une rémanence rétinienne.",
    origine: "Du latin « remanere », rester, demeurer.",
  },
  "Bribe": {
    scene: "Dans le train, des bribes de conversation : « … et là, elle a jeté la bague dans la fontaine. » Le reste, on ne le saura jamais.",
    origine: "D'abord : un morceau de pain donné au mendiant. Puis tout petit morceau de quelque chose.",
  },
  "Louvoyer": {
    scene: "« Vous avez cassé le vase ? » « C'est-à-dire que… le chat… le vent… » : il louvoie.",
    origine: "De « lof », le côté du bateau face au vent. Le voilier louvoie quand il zigzague pour avancer contre le vent.",
  },
  "Couru d'avance": {
    scene: "Le favori contre un débutant ? C'était couru d'avance.",
    origine: "Une image des courses de chevaux : une course dont on connaît le gagnant avant le départ.",
  },
  "Annihiler": {
    scene: "Un seul mot méprisant peut annihiler des mois d'efforts.",
    origine: "Du latin « ad », vers, et « nihil », rien : réduire à rien.",
  },
  "Oblitérer": {
    scene: "Le temps a oblitéré l'inscription sur la tombe : on ne lit plus qu'une date.",
    origine: "Du latin « oblitterare », effacer les lettres. On oblitère aussi un timbre pour qu'il ne serve qu'une fois.",
  },
  "Maculer": {
    scene: "Il n'ose pas écrire sur le beau carnet neuf, de peur de maculer le papier crème.",
    origine: "Du latin « macula », la tache, comme « immaculé », sans tache.",
  },
  "Tracasserie": {
    scene: "Trois formulaires, deux tampons, un justificatif de moins de trois mois : les tracasseries administratives.",
    origine: "De « tracasser », s'agiter, aller et venir, de « traquer ».",
  },
  "Vétuste": {
    scene: "Un ascenseur vétuste qui gémit à chaque étage : on prend l'escalier.",
    origine: "Du latin « vetustus », ancien, de « vetus », vieux, comme « vétéran ».",
  },
  "S'écailler": {
    scene: "Sur les volets de la vieille maison, la peinture bleue s'écaille au soleil.",
    origine: "De « écaille », la plaque du poisson. La peinture tombe en petites écailles.",
  },
  "Décati": {
    scene: "Un vieux canapé décati, mais où toute la famille veut s'asseoir.",
    origine: "D'abord, un tissu « décati » a perdu son apprêt brillant, son « cati ». Puis le mot s'est appliqué aux gens.",
  },
  "Effluve": {
    scene: "En passant devant la boulangerie, un effluve de croissants chauds le fait changer de trottoir.",
    origine: "Du latin « effluvium », l'écoulement, de « fluere », couler.",
  },
  "Âcre": {
    scene: "L'odeur âcre du pneu brûlé pique la gorge.",
    origine: "Du latin « acer », piquant, aigu, comme « aigre » et « acide ».",
  },
  "Éperdu": {
    scene: "Éperdue, elle cherche son enfant dans la foule, jusqu'à ce qu'elle l'entende rire près du marchand de glaces.",
    origine: "De l'ancien « esperdre », perdre complètement : on a perdu la tête.",
  },
  "Subalterne": {
    scene: "Il ne supporte pas d'être traité en subalterne par quelqu'un qui a dix ans de moins que lui.",
    origine: "Du latin « sub », sous, et « alternus », l'un après l'autre : celui qui vient en dessous.",
  },
  "Sillage": {
    scene: "Elle traverse le hall, laissant dans son sillage un parfum de jasmin.",
    origine: "De « siller », fendre les flots. Le sillage est la trace du bateau sur l'eau.",
  },
  "Batifoler": {
    scene: "Les chiots batifolent dans l'herbe, se roulent, se mordillent, et tombent endormis d'un coup.",
    origine: "De l'italien « battifolle », le moulin à vent, ou le rempart où les jeunes allaient jouer.",
  },
  "Fronde": {
    scene: "David, armé de sa seule fronde, abat le géant Goliath.",
    origine: "Du latin « funda ». Sous Louis XIV enfant, la révolte contre Mazarin s'appela la Fronde, parce que les gamins de Paris jouaient à la fronde malgré les interdictions.",
  },
  "Beugler": {
    scene: "Il beugle « Allez les bleus ! » à chaque passe, même quand c'est l'équipe adverse.",
    origine: "De « bugle », l'ancien mot pour le jeune bœuf. Beugler, c'est crier comme un bovin.",
  },
  "Grisâtre": {
    scene: "Un ciel grisâtre de novembre, qui hésite entre la pluie et l'ennui.",
    origine: "De « gris », avec le suffixe « -âtre », qui rend les couleurs ternes : verdâtre, rougeâtre…",
  },
  "Délectation": {
    scene: "Il lit les mauvaises critiques de son rival avec une délectation non dissimulée.",
    origine: "Du latin « delectare », charmer, plaire, comme « délicieux ».",
  },
  "Orthodoxie": {
    scene: "Dans 1984, d'Orwell, la moindre pensée hors de l'orthodoxie du Parti est un crime.",
    origine: "Du grec « orthos », droit, et « doxa », l'opinion : l'opinion droite.",
  },
  "Embrigader": {
    scene: "Dès l'école, on les embrigade : uniformes, slogans et chants obligatoires.",
    origine: "De « brigade » : enrôler quelqu'un dans une troupe.",
  },
  "Malabar": {
    scene: "Le videur, un malabar de deux mètres, fait reculer la file d'un regard.",
    origine: "Du Malabar, région du sud de l'Inde : les matelots de là-bas avaient la réputation d'être très costauds.",
  },
  "Malléabilité": {
    scene: "La malléabilité de l'or : on peut en faire une feuille si fine qu'elle laisse passer la lumière.",
    origine: "Du latin « malleus », le marteau : ce qu'on peut façonner au marteau.",
  },
  "Uniformité": {
    scene: "Les mêmes boutiques dans toutes les villes : l'uniformité des centres commerciaux.",
    origine: "Du latin « uniformis », d'une seule forme.",
  },
  "Se mettre en devoir de": {
    scene: "Il retroussa ses manches et se mit en devoir de réparer le robinet. Trois heures plus tard, on appelait le plombier.",
    origine: "Se placer dans la position de celui qui doit faire quelque chose.",
  },
  "Zélateur": {
    scene: "Un zélateur du rangement : chez lui, même les épices sont classées par ordre alphabétique.",
    origine: "Du latin « zelator », celui qui est plein de zèle, du grec « zêlos », l'ardeur.",
  },
  "Fouinard": {
    scene: "Le voisin fouinard sait qui reçoit quel colis avant même les destinataires.",
    origine: "De « fouine », la petite bête qui fourre son museau partout.",
  },
  "À qui de droit": {
    scene: "« Je transmettrai votre réclamation à qui de droit », dit le standardiste, qui ne transmettra rien.",
    origine: "À la personne qui a le droit, la compétence, de traiter la demande.",
  },
  "Granuleux": {
    scene: "Un vieux savon granuleux, qui gratte autant qu'il lave.",
    origine: "Du latin « granulum », le petit grain.",
  },
  "Sculptural": {
    scene: "Une silhouette sculpturale, comme taillée par Rodin.",
    origine: "De « sculpture », du latin « sculpere », tailler la pierre.",
  },
  "Glauque": {
    scene: "Un parking souterrain, néons qui grésillent, flaques d'huile : une ambiance glauque.",
    origine: "Du grec « glaukos », vert-bleu, la couleur de la mer. La déesse Athéna avait les yeux glauques, et c'était un compliment !",
  },
  "Diurne": {
    scene: "La chouette est nocturne ; l'écureuil, lui, est diurne et travaille aux heures de bureau.",
    origine: "Du latin « diurnus », de « dies », le jour, comme « journal ».",
  },
  "Taupinière": {
    scene: "Dans le jardin, une ligne de taupinières trahit le passage d'un tunnelier invisible.",
    origine: "De « taupe », du latin « talpa ».",
  },
  "Orme": {
    scene: "Sous le grand orme de la place, les anciens rendaient la justice et les amoureux se donnaient rendez-vous.",
    origine: "Du latin « ulmus ». « Attendez-moi sous l'orme » voulait dire : vous m'attendrez longtemps.",
  },
  "Chevesne": {
    scene: "Dans le ruisseau clair, un chevesne remonte lentement le courant, immobile comme une ombre.",
    origine: "Du latin « capito », qui a une grosse tête, de « caput », la tête.",
  },
  "Altier": {
    scene: "D'un geste altier, elle rejette ses cheveux en arrière et quitte la pièce sans un regard.",
    origine: "De l'italien « altiero », de « alto », haut : celui qui se tient haut.",
  },
  "Défraîchi": {
    scene: "Un maillot de corps défraîchi, qui a connu des jours meilleurs et des machines à 90 degrés.",
    origine: "De « frais » : qui a perdu sa fraîcheur.",
  },
  "Flageolant": {
    scene: "En descendant du manège, les jambes flageolantes, il jure de ne plus jamais remonter.",
    origine: "Peut-être de « flageolet », la petite flûte fine : des jambes maigres et qui tremblent.",
  },
  "Japper": {
    scene: "Le petit chien jappe derrière la porte, persuadé d'être un loup.",
    origine: "Une onomatopée, comme le « jap, jap » du chiot.",
  },
  "Autohypnose": {
    scene: "Il ferme les yeux, compte à rebours et se répète « je suis calme » : sa petite séance d'autohypnose avant chaque oral.",
    origine: "Du grec « autos », soi-même, et « hupnos », le sommeil. Hypnos était le dieu du Sommeil.",
  },
  "Mégère": {
    scene: "Dans La Mégère apprivoisée, Shakespeare met en scène une femme qui refuse de se laisser dompter.",
    origine: "Mégère est l'une des trois Furies, les déesses de la vengeance. Son nom grec veut dire « la jalouse ».",
  },
  "Collationner": {
    scene: "Avant de publier le texte de Pascal, l'éditeur a collationné toutes les copies des manuscrits.",
    origine: "Du latin « collatio », la comparaison. La « collation », le petit repas, vient des moines qui mangeaient après la lecture comparée des textes.",
  },
  "A contrario": {
    scene: "Il est interdit de marcher sur la pelouse ; a contrario, on peut s'y asseoir ?",
    origine: "Latin : « par le contraire ». Un raisonnement qui tire une conclusion de l'idée inverse.",
  },
  "Desservir": {
    scene: "Son arrogance l'a desservi pendant l'entretien d'embauche.",
    origine: "De « servir » : le contraire de rendre service. Aussi : retirer ce qui a servi, comme les plats.",
  },
  "Palimpseste": {
    scene: "Sous la prière d'un moine du XIIIᵉ siècle, on a retrouvé, grâce aux rayons X, un texte d'Archimède effacé : un palimpseste.",
    origine: "Du grec « palin », de nouveau, et « psên », gratter : un parchemin gratté pour être réécrit. Le papier coûtait cher.",
  },
  "Caduc": {
    scene: "Ce passeport est caduc depuis trois ans : vous ne prendrez pas l'avion aujourd'hui.",
    origine: "Du latin « caducus », qui tombe. Les arbres à feuilles caduques perdent leurs feuilles en hiver.",
  },
  "D'arrache-pied": {
    scene: "Ils ont travaillé d'arrache-pied tout le week-end pour finir la maquette.",
    origine: "Comme si on devait arracher ses pieds du sol pour continuer à avancer, sans s'arrêter.",
  },
  "Placide": {
    scene: "Le chat placide regarde le chien s'agiter, sans même bouger une moustache.",
    origine: "Du latin « placidus », paisible, de « placere », plaire, comme « plaisir ».",
  },
  "Expurgé": {
    scene: "La version expurgée du conte pour enfants : le loup ne mange plus personne, il part en vacances.",
    origine: "Du latin « expurgare », nettoyer, purger.",
  },
  "Abécédaire": {
    scene: "A comme âne, B comme baleine, C comme crocodile : le vieil abécédaire de la classe.",
    origine: "De A, B, C, D. Un mot qui récite l'alphabet tout seul.",
  },
  "Rengaine": {
    scene: "Toujours la même rengaine : « De mon temps, on respectait les anciens. »",
    origine: "De « rengainer », remettre l'épée dans son fourreau : une chanson qu'on ressort et range sans cesse.",
  },
  "Versificateur": {
    scene: "Un versificateur aligne les rimes, mais un poète fait trembler les mots.",
    origine: "Du latin « versificator », celui qui fait des vers. Dans 1984, d'Orwell, une machine fabrique des chansons sentimentales pour le peuple.",
  },
  "Se bidonner": {
    scene: "Les deux copains se bidonnent devant une vidéo de chat qui tombe d'une étagère.",
    origine: "De « bidon », le ventre en argot : rire à s'en tenir le ventre.",
  },
  "Consularité": {
    scene: "Sous la République romaine, la consularité était le sommet d'une carrière : deux consuls, élus pour un an seulement.",
    origine: "Du latin « consul », peut-être de « consulere », délibérer.",
  },
  "Consororité": {
    scene: "Entre infirmières de nuit, une vraie consororité : on se couvre, on se relaie, on se raconte tout.",
    origine: "Du latin « soror », la sœur, sur le modèle de « confraternité », de « frater », le frère.",
  },
  "Clamser": {
    scene: "« Mon vieux téléphone a clamsé en pleine conversation. »",
    origine: "Argot du XIXᵉ siècle, peut-être de l'allemand « klemmen », serrer, pincer.",
  },
  "Mystique": {
    scene: "Thérèse d'Avila, la grande mystique espagnole, décrivait ses extases comme une flèche de feu dans le cœur.",
    origine: "Du grec « mustikos », qui concerne les mystères, de « muein », fermer les yeux et la bouche.",
  },
  "Bionique": {
    scene: "Une main bionique, qui obéit aux muscles du bras et peut tenir un œuf sans le casser.",
    origine: "Mot-valise anglais : « biology » et « electronics ».",
  },
  "Nirvana": {
    scene: "Hamac, livre, glace à la pistache : le nirvana du dimanche après-midi.",
    origine: "Du sanskrit « nirvāṇa », l'extinction, comme une flamme qu'on souffle. Le désir s'éteint, la souffrance aussi.",
  },
  "Oscilloscope": {
    scene: "À l'hôpital, l'écran montre de petites montagnes vertes qui défilent : c'est le cœur, dessiné par une sorte d'oscilloscope.",
    origine: "Du latin « oscillare », se balancer, et du grec « skopein », observer : voir les oscillations.",
  },
  "Prunelle": {
    scene: "Il tient à ce vieux vélo comme à la prunelle de ses yeux.",
    origine: "Petite prune, la prunelle est le fruit noir du prunellier. La pupille, sombre et ronde, lui ressemble.",
  },
  "Dérogation": {
    scene: "Collégien, il avait obtenu une dérogation pour aller dans l'école de l'autre quartier, avec ses copains.",
    origine: "Du latin « derogare », retirer quelque chose à une loi.",
  },
  "Arborer": {
    scene: "Il arbore fièrement le pull de Noël tricoté par sa grand-mère, renne clignotant compris.",
    origine: "De « arbre » : dresser haut comme un mât, d'abord un drapeau.",
  },
  "Requérir": {
    scene: "Cette recette requiert de la patience : trois heures de cuisson et pas question d'ouvrir le four.",
    origine: "Du latin « requirere », rechercher, réclamer. Le procureur, lui, « requiert » une peine.",
  },
  // Série 21 : note du 2026-11-29 (Notre-Dame de Paris et la photographie, souvenirs de Jung)
  "Pantouflage": {
    scene: "Hier il contrôlait les banques pour l'État ; demain il en dirige une : c'est du pantouflage.",
    origine: "À l'École polytechnique, la « pantoufle » désignait la somme à rembourser quand on renonçait à servir l'État. On imagine aussi, bien sûr, le confort des chaussons.",
  },
  "Balbutier": {
    scene: "Il avait préparé sa déclaration toute la semaine. Elle arrive, il balbutie « euh… il fait beau », sous une pluie battante.",
    origine: "Du latin « balbus », bègue. On dit aussi d'une science toute jeune qu'elle en est à ses balbutiements.",
  },
  "Bégayer": {
    scene: "L'orateur grec Démosthène, raconte-t-on, s'entraînait avec des cailloux dans la bouche pour corriger sa parole, qui trébuchait.",
    origine: "De « bègue ». On dit que l'histoire bégaie quand elle refait deux fois la même erreur.",
  },
  "Emblème": {
    scene: "Il porte l'emblème de son club sur le maillot, sur l'écharpe et jusque sur son bol du matin.",
    origine: "Du grec « emblêma », l'ornement qu'on insère, comme une pièce de mosaïque. C'est devenu l'image qui dit qui l'on est.",
  },
  "Clamer": {
    scene: "La bouche pleine de chocolat, il clame son innocence.",
    origine: "Du latin « clamare », crier, qui a aussi donné « réclamer », « acclamer » et « clameur ».",
  },
  "Versant": {
    scene: "Sur un versant, le soleil et les vignes ; sur l'autre, l'ombre et la neige. C'est pourtant la même montagne.",
    origine: "De « verser » : c'est la pente par où l'eau se déverse.",
  },
  "Cabalistique": {
    scene: "L'ordonnance du médecin est couverte de signes cabalistiques. Par miracle, la pharmacienne sait les lire.",
    origine: "De la Kabbale, la tradition mystique juive, de l'hébreu « qabbalah », la tradition reçue. Pour qui ne savait pas la lire, tout y semblait secret.",
  },
  "Héliographie": {
    scene: "Vers 1827, Niépce pose sa plaque à la fenêtre, face aux toits. Après de longues heures de pose, il obtient la plus ancienne photo conservée.",
    origine: "Du grec « hêlios », le soleil, et « graphein », écrire. Niépce a choisi ce nom avant que le mot « photographie » ne s'impose.",
  },
  "Camera obscura": {
    scene: "Dans une pièce noire, un petit trou dans le volet : sur le mur d'en face, la rue apparaît, la tête en bas.",
    origine: "Latin : « chambre noire ». C'est de cette « camera » que vient le nom anglais de l'appareil photo.",
  },
  "Essieu": {
    scene: "La charrette est trop chargée : l'essieu casse, et les melons dévalent la rue.",
    origine: "Du latin « axis », l'axe : « axe » et « essieu » ont la même origine. Pour les anciens, le ciel aussi tournait autour d'un axe.",
  },
  "Armoiries": {
    scene: "Sous le casque, impossible de reconnaître le chevalier : on regarde les armoiries peintes sur son bouclier.",
    origine: "De l'ancien français « armoier », orner d'armes. Les armes du chevalier, ce sont aussi les dessins de son blason.",
  },
  "Théocratie": {
    scene: "Dans une théocratie, désobéir à la loi, c'est aussi désobéir à Dieu : difficile de faire appel.",
    origine: "Du grec « theos », dieu, et « kratos », le pouvoir. Le mot vient de l'historien Flavius Josèphe, au Iᵉʳ siècle.",
  },
  "Gond": {
    scene: "Quelqu'un a fini le gâteau sans prévenir : elle sort de ses gonds, et la porte claque.",
    origine: "Du latin « gomphus », la cheville, venu du grec. Une porte sortie de ses gonds ne tient plus, une personne non plus.",
  },
  "Hermétiste": {
    scene: "Dans Notre-Dame de Paris, l'archidiacre Frollo étudie la cathédrale en hermétiste : il cherche dans les sculptures le secret de l'or.",
    origine: "D'Hermès Trismégiste, « trois fois très grand », le sage légendaire à qui l'on attribuait les livres secrets de l'alchimie.",
  },
  "Hermétique": {
    scene: "La boîte est hermétique, la soupe n'a pas coulé. Le mode d'emploi l'est aussi : personne ne l'a compris.",
    origine: "Encore Hermès Trismégiste : les alchimistes fermaient leurs vases d'un « sceau d'Hermès » pour que rien ne s'échappe.",
  },
  "Hiéroglyphique": {
    scene: "Sa liste de courses est hiéroglyphique : au lieu du persil, il a rapporté des piles.",
    origine: "Du grec « hieros », sacré, et « gluphein », graver : les Grecs voyaient dans l'écriture égyptienne une gravure sacrée. Champollion l'a déchiffrée en 1822.",
  },
  "Fagot": {
    scene: "Il descend à la cave et remonte une bouteille poussiéreuse : « Celle-là, c'est une bouteille de derrière les fagots. »",
    origine: "Origine discutée. On cachait les meilleures bouteilles à la cave, derrière le bois, d'où l'expression.",
  },
  "Cagneux": {
    scene: "Le vieux cheval cagneux avance, les genoux rentrés, avec la dignité d'un roi en exil.",
    origine: "De « cagne », la chienne, en ancien provençal. Plus tard, les élèves des classes littéraires ont joué avec le mot pour baptiser leur « khâgne ».",
  },
  "Truand": {
    scene: "À la Cour des miracles, les truands élisent leur chef et se moquent bien de celui du Louvre.",
    origine: "D'un mot gaulois qui voulait dire malheureux. Le truand a d'abord été un mendiant, avant de devenir un bandit.",
  },
  "Tutélaire": {
    scene: "Sur le buffet, la photo de l'arrière-grand-mère surveille tout le monde : c'est la figure tutélaire de la famille.",
    origine: "Du latin « tutela », la protection, qui a aussi donné « tutelle » et « tuteur ».",
  },
  "Vidame": {
    scene: "L'évêque ne pouvait guère se battre lui-même : pour défendre ses terres, il avait son vidame.",
    origine: "Du latin « vice dominus », à la place du seigneur. Le « vice » est celui de « vice-président », rien à voir avec les péchés.",
  },
  "Verroterie": {
    scene: "Sur le marché, le vendeur jure que c'est de l'émeraude. À trois euros le collier, c'est plutôt de la verroterie.",
    origine: "De « verre ». Les marchands européens emportaient ces perles colorées pour faire du troc au loin.",
  },
  "Rébus": {
    scene: "Un chat, un pot : tu viens de lire « chapeau ». Voilà un rébus.",
    origine: "Du latin « rebus », par les choses : on parle avec des objets plutôt qu'avec des lettres.",
  },
  "Phébus": {
    scene: "Dans Notre-Dame de Paris, Esmeralda aime le capitaine Phœbus, beau comme le soleil et à peu près aussi fidèle qu'une girouette.",
    origine: "Du grec « phoibos », le brillant, un surnom d'Apollon. Hugo a gardé l'ancienne orthographe, Phœbus, pour son capitaine.",
  },
  "Cornue": {
    scene: "Dans le laboratoire de l'alchimiste, une cornue au long cou glougloute sur le feu. Pour l'or, il faudra repasser.",
    origine: "De « cornu » : son long col recourbé ressemble à une corne.",
  },
  "Alambic": {
    scene: "Des brassées de lavande entrent dans l'alambic ; il en sort, goutte à goutte, quelques flacons d'huile parfumée.",
    origine: "De l'arabe « al-anbîq », venu du grec « ambix », le vase. Une phrase « alambiquée » a fait trop de détours dans les tuyaux.",
  },
  "Aporie": {
    scene: "« Cette phrase est fausse. » Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie. Bienvenue dans une aporie.",
    origine: "Du grec « aporia », de « a- », sans, et « poros », le passage. Beaucoup de dialogues de Platon finissent ainsi, sans réponse.",
  },
  "D'humeur massacrante": {
    scene: "Réveil en retard, plus de café, chaussette mouillée : à huit heures, il est déjà d'humeur massacrante.",
    origine: "De « massacrer ». Par exagération, l'humeur est si mauvaise qu'elle semble prête à tout casser.",
  },
  "Logarithme": {
    scene: "Avec la base 10, le logarithme de 1 000 est 3 : il suffit de compter les zéros.",
    origine: "Mot forgé par l'Écossais John Napier en 1614, du grec « logos », le rapport, et « arithmos », le nombre. Ses tables ont fait gagner un temps fou aux astronomes.",
  },
  "Accessit": {
    scene: "Ni premier ni deuxième prix, mais un cinquième accessit : la famille a quand même encadré le diplôme.",
    origine: "Latin : « il s'est approché ». C'est le prix de celui qui est passé tout près.",
  },
  "Paléographe": {
    scene: "Trois heures sur une tache brune : la paléographe sourit, elle vient de lire un nom vieux de sept cents ans.",
    origine: "Du grec « palaios », ancien, et « graphein », écrire. À Paris, l'École des chartes forme des « archivistes paléographes ».",
  },
  "Calotype": {
    scene: "Sur un calotype, les pierres semblent dessinées au fusain : le grain du papier adoucit toute l'image.",
    origine: "Du grec « kalos », beau, et « tupos », l'empreinte. L'Anglais Talbot l'a breveté en 1841 : un seul négatif permettait plusieurs tirages.",
  },
  "En vain": {
    scene: "Il appelle le chat, secoue les croquettes, supplie : en vain. Le chat regarde ailleurs.",
    origine: "De « vain », du latin « vanus », vide, comme « vanité » et « s'évanouir ».",
  },
  "Énumérer": {
    scene: "Le serveur énumère les vingt-deux parfums de glace. Au dernier, tu as oublié les vingt et un premiers.",
    origine: "Du latin « enumerare », compter en entier, de « numerus », le nombre.",
  },
  "Réminiscence": {
    scene: "Quelques notes par une fenêtre ouverte, et voilà la réminiscence d'un été dont il ne sait plus l'année.",
    origine: "Du latin « reminisci », se souvenir. Pour Platon, apprendre, c'est se rappeler ce que l'âme savait déjà : c'est sa théorie de la réminiscence.",
  },
  "Arc-boutant": {
    scene: "Fais le tour d'une cathédrale gothique : dehors, de grands bras de pierre retiennent les murs. Ce sont les arcs-boutants.",
    origine: "De « arc » et de « bouter », pousser. Jeanne d'Arc voulait « bouter » les Anglais hors de France : c'est le même verbe.",
  },
  "Rebut": {
    scene: "Il récupère des chaises mises au rebut sur le trottoir et en fait les plus belles de la rue.",
    origine: "De « rebuter », repousser. Le rebut, c'est ce qu'on écarte, et parfois à tort.",
  },
  "Abside": {
    scene: "Le matin, le soleil entre par les vitraux de l'abside : dans beaucoup d'églises, elle regarde vers l'est.",
    origine: "Du grec « hapsis », la voûte, l'arc. C'est le même mot que les « apsides », les points extrêmes d'une orbite.",
  },
  "Médiologie": {
    scene: "La même déclaration par lettre, par SMS ou en vocal n'aura pas le même effet : voilà une question de médiologie.",
    origine: "Mot lancé par Régis Debray en 1979. « Ceci tuera cela », écrivait déjà Hugo : le livre imprimé allait remplacer la cathédrale, le grand livre de pierre.",
  },
  "Cinématographe": {
    scene: "Le 28 décembre 1895, au Grand Café, à Paris, trente-trois spectateurs paient pour voir les films des frères Lumière.",
    origine: "Du grec « kinêma », le mouvement, et « graphein », écrire. Le mot a rétréci en route : cinématographe, cinéma, ciné.",
  },
  "Cyberutopie": {
    scene: "« Grâce à Internet, tout le monde va enfin se comprendre ! » C'était la cyberutopie, avant les commentaires.",
    origine: "De « cyber », tiré de « cybernétique », du grec « kubernan », tenir le gouvernail, et d'« utopie », le lieu qui n'existe nulle part.",
  },
  "Magma": {
    scene: "Son sac est un magma de tickets, de miettes et de câbles. Les clés sont au fond, évidemment.",
    origine: "Du grec « magma », la pâte pétrie. Quand il sort du volcan et perd ses gaz, le magma prend le nom de lave.",
  },
  "Hugolien": {
    scene: "Une tempête, un bossu, une cathédrale et trois pages sur les toits de Paris : c'est hugolien.",
    origine: "De Victor Hugo. Pour faire l'adjectif, on a glissé un « l » entre le nom et « -ien », plus facile à prononcer.",
  },
  "Laudator temporis acti": {
    scene: "« Avant, les tomates avaient du goût, les étés étaient chauds et les jeunes polis » : voilà un laudator temporis acti.",
    origine: "Latin d'Horace, dans son Art poétique : celui qui fait l'éloge du temps passé. Il se moquait déjà du « c'était mieux avant », il y a deux mille ans.",
  },
  "Creuset": {
    scene: "Marseille, creuset de la Méditerranée : dans la même rue, dix accents et autant de cuisines.",
    origine: "De l'ancien français « croisuel », une sorte de lampe, déformé parce qu'on a cru y entendre « creux ». Les alchimistes y cherchaient leur pépite.",
  },
  "Calligraphie": {
    scene: "Un seul trait de pinceau, une seule respiration : en calligraphie, pas de touche « effacer ».",
    origine: "Du grec « kallos », la beauté, et « graphein », écrire : la belle écriture.",
  },
  "Badigeonner": {
    scene: "Trois ans, la varicelle, et de la lotion partout : on a badigeonné l'enfant, le pyjama et un peu le chien.",
    origine: "De « badigeon », la couche de chaux des murs. Hugo détestait ceux qui badigeonnaient les vieilles églises.",
  },
  "Mutilation": {
    scene: "Des rois de pierre sans tête, des vitraux remplacés par du verre blanc : Hugo a dressé la liste des mutilations de Notre-Dame.",
    origine: "Du latin « mutilare », couper, retrancher une partie.",
  },
  "Inaptitude": {
    scene: "Trois plantes grasses mortes de soif : son inaptitude au jardinage est désormais prouvée.",
    origine: "Du latin « aptus », qui convient, comme « apte » et « adapter », avec le « in- » qui dit non.",
  },
  "Moulage": {
    scene: "Au musée, un dieu grec en plâtre, parfait jusqu'au bout du nez : c'est un moulage, l'original est à Athènes.",
    origine: "De « moule », du latin « modulus », la mesure, qui a aussi donné « module ». La moule de la marinière, elle, vient d'un autre mot.",
  },
  "Perfide": {
    scene: "« J'adore ta robe, elle cache tout ! » Le sourire est doux, le compliment est perfide.",
    origine: "Du latin « perfidus », qui trahit sa foi, sa parole (« fides »). D'où la « perfide Albion », surnom moqueur de l'Angleterre.",
  },
  "Aubaine": {
    scene: "Une place gratuite juste devant le cinéma, un samedi soir : quelle aubaine !",
    origine: "De « aubain », l'étranger. Autrefois, à sa mort, le seigneur ou le roi prenait ses biens : c'était le « droit d'aubaine ». Triste pour l'un, aubaine pour l'autre.",
  },
  "Insatiable": {
    scene: "« Et pourquoi la lune nous suit ? Et pourquoi elle tombe pas ? » À cinq ans, la curiosité est insatiable.",
    origine: "Du latin « satis », assez, comme « satisfaire » et « rassasier ». L'insatiable ne dit jamais « assez ».",
  },
  "Bûcher": {
    scene: "L'examen est demain : café, fiches et chaussettes dépareillées, il bûche depuis l'aube.",
    origine: "De « bûche », le morceau de bois. Le verbe voulait d'abord dire tailler le bois : celui qui bûche s'attaque à son cours comme à un tronc.",
  },
  "Dupe": {
    scene: "« C'est pas moi, c'est le chat », dit-il, des miettes plein le pull. Personne n'est dupe, surtout pas le chat.",
    origine: "Sans doute de la huppe, un oiseau jugé stupide : « de huppe » serait devenu « dupe ». Le mot vient de l'argot des voleurs.",
  },
  "Bachot": {
    scene: "Au bord du lac, un vieux bachot à fond plat : dès que tu te lèves, il tangue et tout le monde crie.",
    origine: "La barque vient de « bac », le bateau qui traverse la rivière. L'autre bachot, celui des lycéens, vient de « baccalauréat » : deux mots jumeaux, mais pas parents.",
  },
  "Godiller": {
    scene: "Debout à l'arrière, un seul aviron en main, il godille : la barque avance en remuant la queue comme un poisson.",
    origine: "De « godille », l'aviron placé à l'arrière. Les skieurs ont repris le mot pour leurs petits virages serrés.",
  },
  "Badois": {
    scene: "À Strasbourg, tu traverses le Rhin, et te voilà sur la rive badoise : on te dit bonjour en allemand.",
    origine: "De Bade, « Baden » en allemand, un nom lié aux bains. La ville de Baden-Baden doit le sien à ses sources chaudes.",
  },
  "Sermon": {
    scene: "Rentré à minuit cinq au lieu de minuit, il a droit à un sermon de trois quarts d'heure. Pour cinq minutes.",
    origine: "Du latin « sermo », la conversation. À l'origine, on avait donc le droit de répondre.",
  },
  "Semonce": {
    scene: "Après l'histoire du ballon et de la vitre, la semonce a été longue, et méritée.",
    origine: "De l'ancien français « semondre », inviter, convoquer. En mer, le coup de semonce ordonne à un navire de se faire connaître ou de s'arrêter.",
  },
  "Ours mal léché": {
    scene: "Il grogne « bonjour », prend son café et disparaît. Un ours mal léché, mais il a réparé la voiture de tout l'immeuble.",
    origine: "On croyait que l'ourson naissait sans forme, et que sa mère le façonnait en le léchant. Mal léché, il restait mal fini.",
  },
  "Concave": {
    scene: "Regarde-toi dans le creux d'une cuillère, côté concave : te voilà la tête en bas.",
    origine: "Du latin « concavus », creux. Pour ne pas le confondre avec « convexe » : dans concave, il y a « cave », et une cave, c'est creux.",
  },
  "Perplexité": {
    scene: "Il reste quatre vis et l'armoire est montée. Il contemple les vis avec perplexité.",
    origine: "Du latin « perplexus », emmêlé, de la même famille que « complexe ». La pensée fait des nœuds.",
  },
  "En outre": {
    scene: "« Je ne peux pas venir : je travaille. En outre, je n'ai pas été invité. »",
    origine: "De « outre », du latin « ultra », au-delà, comme dans « outre-mer » : on va plus loin que ce qu'on vient de dire.",
  },
  "Péril": {
    scene: "« Traverser cette cuisine pieds nus, à tes risques et périls » : un verre vient de s'y casser.",
    origine: "Du latin « periculum », l'essai, le risque, de la même famille qu'« expérience ». Essayer, c'était déjà risquer.",
  },
  "Damnation": {
    scene: "« Damnation ! » s'écrie le méchant du film, pendant que le héros saute par la fenêtre.",
    origine: "Du latin « damnare », condamner, de « damnum », le dommage. Berlioz en a fait une œuvre : La Damnation de Faust.",
  },
  "Félicité": {
    scene: "Premier jour de vacances, pas de réveil, le bruit de la mer : la félicité.",
    origine: "Du latin « felix », heureux, comme le prénom Félix et le verbe « féliciter ». C'est aussi le prénom de la servante, dans Un cœur simple, de Flaubert.",
  },
  "Réprouvé": {
    scene: "Dans Les Misérables, aucune auberge ne veut de Jean Valjean, l'ancien bagnard : c'est un réprouvé.",
    origine: "Du latin « reprobare », rejeter après examen, de la même famille que « prouver ». En religion, c'est celui que Dieu écarte.",
  },
  "Publicain": {
    scene: "Dans la parabole, le pharisien remercie Dieu d'être meilleur que les autres ; le publicain demande seulement pardon. C'est lui qui rentre chez lui pardonné.",
    origine: "Du latin « publicanus », de « publicum », le trésor public. Comme on l'accusait de se servir au passage, il avait très mauvaise réputation.",
  },
  "Préformer": {
    scene: "Au XVIIᵉ siècle, certains savants croyaient l'être humain déjà préformé, minuscule et complet, dans la cellule dont il naît.",
    origine: "Du latin « prae », avant, et « formare », former. Cette vieille théorie s'appelle la préformation.",
  },
  "Par ouï-dire": {
    scene: "Je connais ce restaurant par ouï-dire : le cousin d'un collègue y aurait très bien mangé, en 2009.",
    origine: "De « ouïr », entendre, et « dire » : on a entendu dire. « Ouïr » a presque disparu, mais on a gardé l'ouïe.",
  },
  "Intemporel": {
    scene: "Une chemise blanche et un jean : sur la photo de 1960 ou celle d'hier, c'est intemporel.",
    origine: "Du latin « tempus », le temps, avec un « in- » qui dit non : le temps n'a pas de prise.",
  },
  "Enceinte": {
    scene: "« Dans l'enceinte de l'établissement ! » Quand la phrase du proviseur commence comme ça, c'est mauvais signe.",
    origine: "De l'ancien verbe « enceindre », entourer comme avec une ceinture. L'enceinte du lieu est la muraille qui l'entoure.",
  },
  "Consigner": {
    scene: "La capitaine consigne tout dans son carnet de bord : le vent, les dauphins et qui a fini les biscuits.",
    origine: "Du latin « consignare », marquer d'un sceau, de « signum », le signe. Au collège, être consigné, c'est rester quand les autres sortent.",
  },
  "Pugilat": {
    scene: "Il restait une seule part de tarte pour deux cousins : on a frôlé le pugilat.",
    origine: "Du latin « pugilatus », le combat à coups de poing, de la même famille que « pugnus », le poing. C'était une épreuve des Jeux olympiques antiques.",
  },
  "Instigateur": {
    scene: "Trois enfants trempés, un tuyau d'arrosage, et le quatrième, tout sec, qui regarde ses chaussures : voilà l'instigateur.",
    origine: "Du latin « instigare », piquer, exciter. À ne pas confondre avec l'investigateur : l'un lance l'affaire, l'autre enquête dessus.",
  },
  "Blâme": {
    scene: "Une blague de trop par mail, envoyée à toute l'entreprise : il récolte un blâme, et quelques fous rires.",
    origine: "Du même mot que « blasphème » : le latin « blasphemare », venu du grec. L'un a visé les gens, l'autre est resté contre Dieu.",
  },
  "Carence": {
    scene: "Sur les longs voyages en mer, les marins perdaient leurs dents : c'était le scorbut, une carence en vitamine C.",
    origine: "Du latin « carere », manquer de. Le « délai de carence », ce sont les jours où l'indemnité manque.",
  },
  "Suprapersonnel": {
    scene: "Dans le stade, soixante mille voix chantent ensemble : pendant une minute, il se passe quelque chose de suprapersonnel.",
    origine: "Du latin « supra », au-dessus. Jung s'intéressait à ce qui, en nous, dépasse notre petite personne.",
  },
  "Jargon": {
    scene: "« On fait un call pour prioriser les quick wins » : traduction du jargon, on s'appelle et on commence par le plus facile.",
    origine: "D'abord le gazouillis des oiseaux, puis l'argot des voleurs : le poète Villon a écrit des ballades en jargon.",
  },
  "Omniscience": {
    scene: "Elle sait que tu as mangé avant le dîner, et même quoi : l'omniscience des grands-mères.",
    origine: "Du latin « omnis », tout, et « scientia », la science. Si Dieu sait tout d'avance, sommes-nous libres ? Les philosophes se le demandent depuis des siècles.",
  },
  "Prédication": {
    scene: "La légende raconte que saint François d'Assise a fait une prédication aux oiseaux, et qu'ils l'ont écouté jusqu'au bout.",
    origine: "Du latin « praedicare », proclamer devant tous, qui a aussi donné « prêcher ». Rien à voir avec une prédiction, qui annonce l'avenir.",
  },
  "Emphatique": {
    scene: "« Ô pain sublime, ô croûte divine ! » Un peu emphatique, pour commander une baguette.",
    origine: "Du grec « emphasis », l'apparence, puis l'expression forte. À trop appuyer, on finit par sonner faux.",
  },
  "Désuet": {
    scene: "Un téléphone à cadran, des napperons, une horloge qui sonne : le charme désuet de la maison de vacances.",
    origine: "Du latin « desuetus », dont on a perdu l'habitude, comme « désuétude ».",
  },
  "Ignominieusement": {
    scene: "Il promettait de gagner les doigts dans le nez : il a perdu ignominieusement, contre un enfant de six ans.",
    origine: "Du latin « ignominia », le déshonneur. On y a vu la perte du « nomen », le nom : sans honneur, plus de nom.",
  },
  "Gazouillement": {
    scene: "Cinq heures du matin, fenêtre ouverte : un premier gazouillement, puis tout le jardin s'y met.",
    origine: "De « gazouiller », un mot qui imite le bruit, comme « jaser ».",
  },
  "Algarade": {
    scene: "Deux voitures, une seule place : l'algarade a duré dix minutes. Un scooter s'est garé entre-temps.",
    origine: "De l'espagnol « algarada », venu de l'arabe « al-ghâra », l'attaque surprise. Les cavaliers sont partis, la dispute est restée.",
  },
  "Rustre": {
    scene: "Il se sert le premier, parle la bouche pleine et ne dit pas merci : un rustre, mais avec une très belle montre.",
    origine: "Du latin « rusticus », de la campagne, comme « rustique ». Les gens de la ville ont fait du paysan une insulte.",
  },
  "Épinette": {
    scene: "Dans le salon, la jeune fille joue de l'épinette : un petit son pincé, vif et léger.",
    origine: "De l'italien « spinetta », sans doute de « spina », l'épine : de petites pointes y pincent les cordes. L'arbre du Québec, lui, a des aiguilles.",
  },
  "Happer": {
    scene: "Il tend sa crêpe pour la montrer : un goéland la happe et s'envole avec.",
    origine: "Peut-être d'un mot qui imite le claquement des mâchoires. Un bon roman aussi nous happe, et il est déjà deux heures du matin.",
  },
  "Harnaché": {
    scene: "Casque, genouillères, coudières, gilet fluo : harnaché comme un chevalier, il part en trottinette acheter du pain.",
    origine: "De « harnais », d'abord l'armure et l'équipement de l'homme d'armes, sans doute d'un mot scandinave pour les provisions d'armée.",
  },
  "Réprimande": {
    scene: "Le chiot a mangé une pantoufle. Il écoute la réprimande, l'oreille basse, en regardant déjà l'autre.",
    origine: "Du latin « reprimenda », qui veut dire « qui doit être réprimée », sous-entendu la faute. C'est la famille de « réprimer ».",
  },
  "Se tenir coi": {
    scene: "« Qui a cassé la lampe ? » Les deux frères se tiennent cois. Même le chien ne respire plus.",
    origine: "Du latin « quietus », tranquille, comme « quiet » en anglais et « quiétude » en français. Au féminin, on dit « coite ».",
  },
  "Dualité": {
    scene: "Le jour, comptable discret ; la nuit, roi du karaoké : une belle dualité.",
    origine: "Du latin « dualis », de « duo », deux. Enfant, Jung sentait en lui deux personnalités, qu'il appelait le numéro 1 et le numéro 2.",
  },
  "Enjoliver": {
    scene: "La sardine de l'an dernier est devenue un thon, puis un requin : l'oncle enjolive un peu.",
    origine: "De « joli ». L'enjoliveur de la voiture fait pareil : il cache la roue et la rend plus belle.",
  },
  "Assaillir": {
    scene: "À peine rentrée de voyage, elle est assaillie de questions, surtout celle-ci : « Tu nous as rapporté quoi ? »",
    origine: "Du latin « assilire », sauter sur, de « salire », sauter. « Assaut » est de la même famille.",
  },
  "Providentia specialis": {
    scene: "Il rate son bus, et rencontre à l'arrêt l'amour de sa vie. Le hasard ? Lui parle de providentia specialis.",
    origine: "Latin des théologiens : la providence générale veille sur le monde entier, la « specialis » s'occupe de toi en particulier.",
  },
  "Anodin": {
    scene: "« Au fait, tu fais quoi samedi ? » Une question anodine en apparence : il a un déménagement.",
    origine: "Du grec « anôdunos », sans douleur. Les médecins appelaient « anodins » les remèdes qui calmaient la douleur.",
  },
  "Sot": {
    scene: "Au XVᵉ siècle, dans les « soties », des acteurs déguisés en sots disaient au public des vérités bien senties.",
    origine: "Origine inconnue. Sot, sceau, seau, saut : on raconte qu'un sot portait dans un seau le sceau du roi, qu'il fit un saut, et que tout tomba. Comment écrire « les quatre » ?",
  },
  "Coutumier": {
    scene: "Encore en retard, encore « à cause du métro » : il est coutumier du fait, et il vient à pied.",
    origine: "De « coutume ». Le droit coutumier naît des habitudes, pas d'une loi écrite au départ.",
  },
  "Consistoire": {
    scene: "Les cardinaux sont réunis autour du pape : le consistoire est ouvert.",
    origine: "Du latin « consistorium », le lieu où l'on se tient ensemble. Les protestants et les juifs emploient aussi le mot pour leurs assemblées.",
  },
  "Charron": {
    scene: "Le charron pose le cercle de fer brûlant sur la roue, puis verse de l'eau : le fer rétrécit et serre le bois pour des années.",
    origine: "De « char ». Le métier a presque disparu, mais il reste un nom de famille : Charron.",
  },
  "Cruche": {
    scene: "« Tant va la cruche à l'eau qu'à la fin elle se casse » : il sautait la barrière tous les jours, jusqu'à aujourd'hui.",
    origine: "D'un mot germanique pour le pot. La cruche est creuse : il n'en fallait pas plus pour en faire une insulte.",
  },
  "Étain": {
    scene: "Sur la cheminée, des pichets d'étain que personne n'utilise et que tout le monde doit épousseter.",
    origine: "Du latin « stannum », d'où son symbole chimique, Sn. Mélangé au cuivre, il donne le bronze, qui a donné son nom à tout un âge.",
  },
  "Jubilé": {
    scene: "En 2022, Élisabeth II fête son jubilé de platine : soixante-dix ans de règne.",
    origine: "De l'hébreu « yobel », la corne de bélier qui annonçait, tous les cinquante ans, une année de libération. Le latin l'a rapproché de « jubilare », pousser des cris de joie.",
  },
  "Laïque": {
    scene: "À l'école laïque, on apprend la même chose quelle que soit la religion de ses parents, ou s'ils n'en ont pas.",
    origine: "Du grec « laikos », qui est du peuple, de « laos », le peuple. Le laïque, c'était d'abord celui qui n'était pas prêtre.",
  },
  "Aigrelet": {
    scene: "Un petit vin blanc, léger et aigrelet : on grimace à la première gorgée, on en redemande à la deuxième.",
    origine: "Diminutif d'« aigre », du latin « acer », piquant. Le vinaigre est, mot à mot, un vin aigre.",
  },
  "Émerger": {
    scene: "Midi. Une main sort de la couette, puis une touffe de cheveux : il émerge.",
    origine: "Du latin « emergere », sortir de l'eau, le contraire d'« immerger ». Les idées aussi remontent à la surface.",
  },
  "Supraterrestre": {
    scene: "Un rayon perce les nuages et n'éclaire que le clocher : une lumière supraterrestre, pendant dix secondes.",
    origine: "Du latin « supra », au-dessus, et de « terrestre ». C'est ce qui dépasse notre monde, pas forcément une soucoupe volante.",
  },
  "Communio": {
    scene: "Enfant, Jung attendait beaucoup de sa première communion. Il raconte dans ses souvenirs qu'il n'y a ressenti que du vide.",
    origine: "Latin : mise en commun, partage, de la famille de « communis », commun. C'est le mot derrière « communion ».",
  },
  "Graminée": {
    scene: "Au printemps, les graminées envoient leur pollen : un mouchoir dans chaque poche, et on éternue en chœur.",
    origine: "Du latin « gramen », l'herbe, qui a aussi donné « gramineus ». Le blé, le riz, le maïs et même le bambou sont des graminées.",
  },
  // Série 22 : note du 2026-11-30 (Notre-Dame de Paris, la note de 1832 et le livre premier)
  "Microcosme": {
    scene: "La machine à café du bureau : des alliances, des rumeurs, un chef, des rebelles. Tout un microcosme en trois mètres carrés.",
    origine: "Du grec « mikros », petit, et « kosmos », le monde. Les anciens voyaient dans l'être humain un univers en miniature.",
  },
  "Sourdre": {
    scene: "Entre deux pierres, l'eau sourd goutte à goutte. C'est là que commence la rivière.",
    origine: "Du latin « surgere », se lever, comme « surgir ». Le nom « source » vient de ce verbe. Rien à voir avec l'oreille.",
  },
  "Sillon": {
    scene: "Le laboureur se retourne : son sillon est bien droit. Sur un vinyle, la pointe suit un autre sillon, et c'est la musique qui pousse.",
    origine: "De l'ancien français « seillon », parent de « sillage ». « Creuser son sillon », c'est poursuivre son œuvre avec patience.",
  },
  "Moisson": {
    scene: "Elle rentre de la brocante, les bras chargés de livres : belle moisson !",
    origine: "Du latin « messio », la récolte. Dans le calendrier de la Révolution, le mois des moissons s'appelait messidor.",
  },
  "Au rebours de": {
    scene: "Au rebours de tout le monde, il part en vacances en novembre. La plage est à lui. La pluie aussi.",
    origine: "D'un mot latin qui évoquait des cheveux rejetés en arrière, mêlé à « reversus », retourné. À rebours, c'est un peu à rebrousse-poil. Huysmans en a fait un titre de roman.",
  },
  "Amphore": {
    scene: "À trente mètres de fond, le plongeur balaie le sable : une amphore romaine, couchée là depuis deux mille ans.",
    origine: "Du grec « amphoreus », le vase qu'on porte des deux côtés, par ses deux anses. Hugo s'amuse du potier d'Horace : il méditait des amphores et produisait des marmites.",
  },
  "Archevêché": {
    scene: "Au XVᵉ siècle, l'évêché d'Avignon devient un archevêché. Quatre lettres de plus, et beaucoup plus d'autorité.",
    origine: "Du grec « arkhi- », qui commande, et « episkopos », le surveillant. On retrouve « archi- » dans « architecte », le chef des bâtisseurs.",
  },
  "Évêché": {
    scene: "« Rendez-vous à l'évêché » : à Marseille, la phrase peut aussi mener au commissariat, installé dans l'ancien palais de l'évêque.",
    origine: "D'« évêque », du grec « episkopos », celui qui veille sur les autres. L'anglais en a fait « bishop ».",
  },
  "Équinoxe": {
    scene: "Deux fois par an, le jour et la nuit font match nul : c'est l'équinoxe.",
    origine: "Du latin « aequus », égal, et « nox », la nuit. Il y en a un vers le 20 mars, l'autre vers le 22 septembre.",
  },
  "Abbaye": {
    scene: "Les moines se lèvent en pleine nuit pour chanter. Dans l'abbaye, le silence reprend aussitôt après.",
    origine: "D'« abbé », venu de l'araméen « abba », père. L'abbé est donc, à la lettre, le père de ses moines.",
  },
  "Balafre": {
    scene: "« Un duel ? » demande-t-elle devant sa balafre. « Un placard de cuisine », avoue-t-il.",
    origine: "Du croisement de « balèvre » et d'un vieux mot qui voulait dire « lippu » : la plaie ouverte ressemble à des lèvres. Le duc Henri de Guise était surnommé le Balafré.",
  },
  "Mettre en branle": {
    scene: "Une sonnerie, et toute la caserne se met en branle : bottes, casques, camion, sirène.",
    origine: "Le « branle » était un balancement, surtout celui des cloches. C'est ainsi que s'ouvre Notre-Dame de Paris : toutes les cloches sonnent à la volée et réveillent la ville.",
  },
  "Châsse": {
    scene: "Sous l'or et les émaux de la châsse, il y a parfois un seul petit os, et des siècles de pèlerins.",
    origine: "Du latin « capsa », la boîte, comme « caisse ». La « chasse » au sanglier, sans accent circonflexe, n'a rien à voir.",
  },
  "Procession": {
    scene: "À la boulangerie, le dimanche à onze heures, ce n'est plus une queue, c'est une procession.",
    origine: "Du latin « procedere », avancer. « Procéder », c'est aussi avancer, mais par étapes.",
  },
  "Larron": {
    scene: "Deux enfants se disputent la dernière crêpe. Le chien, troisième larron, règle la question.",
    origine: "Du latin « latro », mercenaire, puis voleur. « L'occasion fait le larron » : sans la porte ouverte, pas de vol. Larronnesse est son féminin.",
  },
  "Chamarré": {
    scene: "Son uniforme est si chamarré de médailles qu'on l'entend arriver avant de le voir.",
    origine: "De « chamarre », une ample robe ornée de galons. Le mot parent « simarre » désigne encore une robe de magistrat.",
  },
  "Empanaché": {
    scene: "Le général est si empanaché que, sous les plumes, on cherche encore la tête.",
    origine: "De « panache », le bouquet de plumes d'un casque. Cyrano de Bergerac meurt en gardant le sien, au sens figuré : l'élégance du courage.",
  },
  "Cohue": {
    scene: "Premier jour des soldes, huit heures. Les portes s'ouvrent : c'est la cohue, et une chaussure vole.",
    origine: "Du breton « koc'hu », la halle. Le mot a désigné le marché, puis le bruit et la bousculade qu'on y trouvait.",
  },
  "Moralité": {
    scene: "Il a menti pour éviter la vaisselle, et il a fini par laver celle de tout l'immeuble. Moralité : mieux vaut une éponge qu'un mensonge.",
    origine: "Du latin « mores », les mœurs. Dans la pièce de Gringoire, les personnages s'appellent Noblesse, Clergé, Marchandise et Labour.",
  },
  "Sotie": {
    scene: "Sur la scène, des « sots » en costume de fou disent au public ce que les sages n'osent pas dire.",
    origine: "De « sot ». En ancien français, une sotie était d'abord une sottise. André Gide a repris le mot pour présenter Les Caves du Vatican.",
  },
  "Farce": {
    scene: "Le 1ᵉʳ avril, il remplace le sucre par du sel. La farce a fait rire tout le monde, sauf le gâteau.",
    origine: "Du latin « farcire », remplir. On glissait, dit-on, des scènes drôles dans les grandes pièces religieuses, comme la farce dans la dinde.",
  },
  "Mystère": {
    scene: "Chaque lavage avale une seule chaussette de la paire. Où va-t-elle ? Mystère.",
    origine: "Du grec « mustês », l'initié, rattaché à un verbe qui veut dire « fermer ». Au Moyen Âge, le mystère devient une grande pièce religieuse, qui peut durer plusieurs jours.",
  },
  "Prévôt": {
    scene: "Au Châtelet, le prévôt de Paris juge, fait arrêter et condamne. Mieux vaut ne pas le croiser les mains pleines.",
    origine: "Du latin « praepositus », placé devant. C'est le frère ancien de notre « préposé ».",
  },
  "Hoqueton": {
    scene: "Dans la foule, on repère de loin les sergents à leur hoqueton violet. Les voleurs aussi les repèrent, et ils filent.",
    origine: "Peut-être de l'arabe « al-qutun », le coton, dont on rembourrait la veste. Le hoquet n'y est pour rien.",
  },
  "Camelot": {
    scene: "« Il coupe, il râpe, il chante presque ! » Le camelot vend son épluche-légumes comme un diamant.",
    origine: "L'étoffe vient de l'arabe « khamlat », des peluches de laine ; on y a ensuite entendu « chameau ». Le vendeur, lui, vient plutôt de « camelote ».",
  },
  "Affluer": {
    scene: "Elle écrit « quelqu'un a un tournevis ? » dans le groupe de l'immeuble. Les réponses affluent : onze tournevis, et une perceuse.",
    origine: "Du latin « affluere », couler vers. Les gens qui affluent font comme l'affluent d'un fleuve.",
  },
  "Surveille": {
    scene: "La veille, il révise. La surveille, il pense à réviser. C'est déjà un début.",
    origine: "De « sur- » et « veille » : la veille de la veille. Le verbe « surveiller » lui ressemble, mais c'est une autre histoire.",
  },
  "S'épandre": {
    scene: "Le verre bascule, et le vin s'épand sur la nappe blanche. Tout le monde regarde la tache avancer, personne ne bouge.",
    origine: "Du latin « expandere », étendre, comme « expansion ». Avec un « r » devant, on obtient « répandre ».",
  },
  "Léguer": {
    scene: "Sa grand-mère ne lui a pas légué de château. Juste la recette du couscous, et c'est mieux.",
    origine: "Du latin « legare », laisser par testament. Le « legs » vient pourtant de « laisser » ; on l'a écrit avec un « g » pour le rapprocher de « léguer ».",
  },
  "Connétable": {
    scene: "Sur le champ de bataille, après le roi, c'est le connétable qui commande. Du Guesclin en fut un des plus célèbres.",
    origine: "Du latin « comes stabuli », le comte de l'étable. Le grand chef des armées s'occupait d'abord des écuries.",
  },
  "Maréchaussée": {
    scene: "« Lève le pied, voilà la maréchaussée ! » Au bord de la route, deux képis et un radar.",
    origine: "De « maréchal », à l'origine le domestique chargé des chevaux. Hugo s'amuse de la suite : prévôté, connétablie, maréchaussée, puis gendarmerie.",
  },
  "Coudoyer": {
    scene: "Dans le métro de huit heures, le patron coudoie le stagiaire, et chacun regarde ses chaussures.",
    origine: "De « coude », tout simplement. En anglais, on se frotte plutôt les épaules : « to rub shoulders ».",
  },
  "Surcot": {
    scene: "Au château, il fait un froid de pierre. Par-dessus sa cotte, la dame enfile un surcot, et sa suivante lui envie la fourrure.",
    origine: "De « sur » et « cotte » : le vêtement du dessus. On est en pleine mode des couches.",
  },
  "Cotte-hardie": {
    scene: "Vers 1350, les robes se mettent à épouser le corps. La cotte-hardie fait jaser les moralistes.",
    origine: "De « cotte », la tunique, et « hardie », audacieuse. On ne sait pas au juste ce qui était hardi dans ce vêtement.",
  },
  "Chambranle": {
    scene: "Sur le chambranle de la cuisine, des traits au crayon : la taille des enfants, année après année. On repeint tout, sauf ça.",
    origine: "De l'ancien « chambrande », venu du latin « camerare », construire en forme de voûte. « Branler » s'y est sans doute mêlé.",
  },
  "Ternir": {
    scene: "L'argenterie a terni au fond du tiroir. La réputation du majordome aussi, depuis qu'il manque trois cuillères.",
    origine: "Peut-être d'un mot germanique qui voulait dire « cacher, assombrir ».",
  },
  "Tiretaine": {
    scene: "Au roi la soie, au poète la tiretaine, qui gratte mais tient chaud.",
    origine: "Sans doute de « tiret », une étoffe précieuse, dont le nom viendrait de Tyr, la ville des soieries. Le mot a fini sur un drap grossier, et peut-être dans le « tartan » écossais.",
  },
  "Antipape": {
    scene: "À la fin du XIVᵉ siècle, il y a un pape à Rome et un autre à Avignon. Chacun excommunie l'autre. L'Église compte aujourd'hui ceux d'Avignon de cette époque parmi les antipapes.",
    origine: "Du grec « anti », contre, et de « pape ». Tout dépend du camp : chacun appelle antipape le pape de l'autre.",
  },
  "Mitre": {
    scene: "Sur l'échiquier anglais, notre fou devient un évêque, et sa petite fente rappelle la mitre.",
    origine: "Du grec « mitra », le bandeau qu'on nouait autour de la tête. Sur un toit, la mitre coiffe aussi la cheminée.",
  },
  "Chape": {
    scene: "Après la dispute, une chape de plomb tombe sur le repas. On n'entend plus que les fourchettes.",
    origine: "Du latin « cappa », la cape à capuchon. Dans l'Enfer de Dante, les hypocrites marchent sous des chapes dorées dehors, et de plomb dedans.",
  },
  "Faire amende honorable": {
    scene: "« C'est moi qui ai fini le fromage. » Il fait amende honorable, devant toute la famille et un plateau vide.",
    origine: "L'amende honorable était une peine humiliante : le condamné demandait pardon en public, souvent en chemise, un cierge à la main. Rien à voir avec l'amande.",
  },
  "Estrade": {
    scene: "Sur l'estrade, le professeur domine la classe de vingt centimètres. Cela lui a longtemps suffi.",
    origine: "De l'espagnol « estrado », la salle de réception, puis sa partie surélevée. Un « batteur d'estrade » vient d'un autre mot : l'italien « strada », la route.",
  },
  "Brocart": {
    scene: "Son rideau de brocart pèse dix kilos. Quand elle le tire, on dirait un début d'opéra.",
    origine: "De l'italien « broccato », l'étoffe brochée. Dans Notre-Dame de Paris, les ambassadeurs ont une estrade de brocart d'or.",
  },
  "Basoche": {
    scene: "Entre deux procès à recopier, les clercs de la basoche montent des farces dans la grand-salle du Palais.",
    origine: "Du latin « basilica », qui désignait un bâtiment public où l'on rendait la justice. « Basoche » et « basilique » sont donc cousines.",
  },
  "Roide": {
    scene: "Roide dans son costume de mariage, il n'ose plus s'asseoir : le pantalon est loué.",
    origine: "Du latin « rigidus », qui a aussi donné « rigide ». On a longtemps écrit « roide » ce que nous écrivons « raide ».",
  },
  "Le point du jour": {
    scene: "Il rentre de soirée au point du jour. Le boulanger, lui, travaille déjà depuis longtemps.",
    origine: "Du verbe « poindre », commencer à paraître, venu du latin « pungere », piquer : le jour pointe. À Paris, un quartier porte ce nom.",
  },
  "Cynisme": {
    scene: "« Bien sûr que je triche, sinon je perdrais », dit-il en souriant. Voilà du cynisme.",
    origine: "Du grec « kuôn », le chien. Diogène et les philosophes cyniques vivaient sans pudeur ni confort, à la manière des chiens, pour bousculer les conventions.",
  },
  "Bailli": {
    scene: "Deux paysans se disputent une vache. Le bailli écoute et tranche : la vache reste à celui qui la nourrit.",
    origine: "Du vieux verbe « baillir », administrer. Hugo décrit celui du Palais comme un « magistrat amphibie ».",
  },
  "Laquais": {
    scene: "Le laquais ouvre la portière, porte les paquets, et sait tout sur tout le monde. Surtout, il ne dit rien.",
    origine: "Origine obscure. Le mot existe aussi en espagnol, « lacayo », et en italien, « lacchè ».",
  },
  "Disséminer": {
    scene: "Un souffle sur le pissenlit, et les graines sont disséminées. Le voisin qui soigne sa pelouse n'a rien vu.",
    origine: "Du latin « semen », la semence : disséminer, c'est semer de tous côtés. Un « séminaire » était d'abord une pépinière.",
  },
  "Purgatoire": {
    scene: "Trois heures au guichet, puis : « il manque un papier ». Ce n'est pas l'enfer, c'est le purgatoire.",
    origine: "Du latin « purgare », nettoyer. Chez Dante, c'est une montagne : plus on grimpe, plus on se sent léger.",
  },
  "Entonner": {
    scene: "La mariée coupe le gâteau, et l'oncle entonne sa chanson. La même que l'an dernier, hélas.",
    origine: "De « ton » : donner le ton. Un autre « entonner », de « tonne », veut dire mettre en tonneau. L'oncle pratique parfois les deux.",
  },
  "Pelletier": {
    scene: "Dans Notre-Dame de Paris, maître Lecornu fournit les fourrures du roi. Les étudiants n'ont retenu que son nom.",
    origine: "De l'ancien français « pel », la peau. Pelletier est aussi devenu un nom de famille très courant.",
  },
  "Apoplectique": {
    scene: "L'arbitre siffle. Dans les gradins, un papa apoplectique explique les règles à tout le stade.",
    origine: "De l'apoplexie, du grec « apoplêssein », frapper : c'est l'attaque qui abat d'un coup. Dans le roman, c'est la colère qui empourpre le pelletier.",
  },
  "Chiffonner": {
    scene: "Un détail du film la chiffonne : comment le héros a-t-il traversé un fleuve sans mouiller ses cheveux ?",
    origine: "De « chiffon ». Un souci qui chiffonne fait un petit pli dans l'esprit, et l'on n'arrive pas à le repasser.",
  },
  "Grommeler": {
    scene: "« Oui, oui, j'y vais… », grommelle l'ado. Le canapé, lui, ne l'a pas senti bouger.",
    origine: "De l'ancien français « grommer », venu du néerlandais « grommen », gronder. Le mot grogne tout seul.",
  },
  "Archidiacre": {
    scene: "Dans Notre-Dame de Paris, Claude Frollo est archidiacre : le savant austère qu'Esmeralda va faire vaciller.",
    origine: "Du grec « arkhi- », qui commande, et « diakonos », le serviteur. C'est le chef de ceux qui servent.",
  },
  "Clerc": {
    scene: "« Pas besoin d'être grand clerc pour comprendre » : il y a du chocolat sur le museau du chien, et plus une part de gâteau.",
    origine: "Du grec « klêros », la part d'héritage, qui a donné « clergé ». Au Moyen Âge, l'instruction était surtout affaire d'Église : le clerc, c'était celui qui savait.",
  },
  "Recteur": {
    scene: "En 1482, le recteur de l'Université de Paris défile en procession. Du haut d'une fenêtre, les étudiants lui offrent un concert d'insultes.",
    origine: "Du latin « regere », diriger, d'où viennent aussi « régir » et « direction ».",
  },
  "Scribe": {
    scene: "Au Louvre, le Scribe accroupi attend depuis plus de quatre mille ans qu'on lui dicte la suite.",
    origine: "Du latin « scribere », écrire, qui se cache aussi dans « inscrire » et « manuscrit ». En Égypte, savoir écrire ouvrait bien des portes.",
  },
  "Bedeau": {
    scene: "Un rire fuse pendant la messe. Le bedeau se retourne, son bâton à la main, et le rire devient une toux.",
    origine: "D'un mot francique, « bidil », le messager de justice. Les universités avaient aussi leurs bedeaux : dans le roman, les étudiants les huent.",
  },
  "Massier": {
    scene: "En tête du cortège, le massier avance à pas lents avec sa masse d'argent. Personne ne songe à le doubler.",
    origine: "De « masse ». L'arme qui servait à assommer est devenue un bâton de cérémonie.",
  },
  "Huche": {
    scene: "Au fond de la huche, il reste un quignon si dur que même la souris a renoncé.",
    origine: "Le mot existe depuis l'ancien français ; plus haut, son origine est incertaine. Ce coffre servait à pétrir et à garder le pain. Dans le roman, les étudiants veulent brûler les huches des électeurs.",
  },
  "Escabeau": {
    scene: "Perché sur l'escabeau, il change l'ampoule. Toute la famille le conseille, personne ne tient l'escabeau.",
    origine: "Du latin « scabellum », le petit banc. Avant de servir à grimper, l'escabeau servait à s'asseoir.",
  },
  "Faux-bourdon": {
    scene: "Un élève lance « à bas le recteur ! », et toute la bande répète en chœur grave : dans le roman, les insultes se chantent en faux-bourdon.",
    origine: "De « faux » et « bourdon », la voix ou le son grave. Le « faux bourdon », sans trait d'union, est le mâle de l'abeille : il n'a pas de dard.",
  },
  "Décrétiste": {
    scene: "« À bas les décrétistes ! » crie l'étudiant du roman. Il vise les juristes de l'Église, ses professeurs.",
    origine: "De « décret ». Les décrétistes commentaient le Décret de Gratien, un grand recueil de droit de l'Église, composé au XIIᵉ siècle.",
  },
  "Essuyer une bordée": {
    scene: "Le ministre descend de voiture et essuie une bordée de sifflets. Son sourire tient bon, son chapeau un peu moins.",
    origine: "La bordée, c'était le tir simultané de tous les canons d'un même bord du navire. « Tirer une bordée », pour un marin, c'était aussi faire la tournée des bars.",
  },
  "Quolibet": {
    scene: "Il arrive en chaussettes jaunes. Les quolibets fusent : « Tu as marché dans une omelette ? »",
    origine: "Du latin « quod libet », ce qui plaît. C'était d'abord un débat d'université sur un sujet libre ; la discussion est devenue une moquerie.",
  },
  "Quodlibétaire": {
    scene: "Ce jour-là, n'importe qui peut poser n'importe quelle question au maître. C'est la dispute quodlibétaire, une foire aux questions du Moyen Âge.",
    origine: "De « quod libet », ce qui plaît, comme « quolibet ». Thomas d'Aquin a lui-même répondu à ce genre de questions.",
  },
  "Fief": {
    scene: "La cuisine est le fief de sa belle-mère. Il y entre comme en pays étranger, avec prudence.",
    origine: "Sans doute d'un mot germanique qui désignait le bétail. La richesse se comptait d'abord en bêtes, puis en terres.",
  },
  "Aumusse": {
    scene: "L'hiver, dans l'église glacée, les chanoines ont leur aumusse de fourrure. Dans le roman, on se moque des grises de la Sainte-Chapelle.",
    origine: "Du latin médiéval « almutia ». L'allemand « Mütze », le bonnet, est peut-être de la même famille.",
  },
  "Ribaud": {
    scene: "Les ribauds boivent, jouent et chantent à l'auberge. L'aubergiste, elle, compte les verres et les dettes.",
    origine: "De « riber », se livrer au plaisir. À la cour, le « roi des ribauds » n'avait pas de couronne : c'était un officier chargé de la police autour du roi.",
  },
  "En croupe": {
    scene: "Elle monte en croupe derrière lui et s'accroche. Après dix mètres de galop, elle regrette l'âne.",
    origine: "D'un mot francique, « kruppa ». La croupe, c'est l'arrière du cheval. Le « croupier » montait d'abord en croupe derrière un cavalier, avant de seconder un joueur.",
  },
  "Frêle": {
    scene: "Une frêle vieille dame, quarante kilos à peine, ouvre le bocal que trois costauds avaient abandonné.",
    origine: "Du latin « fragilis », comme « fragile ». Les deux mots sont des jumeaux : l'usage a raboté le premier, et les savants ont repris l'autre au latin.",
  },
  "Balustrade": {
    scene: "Ils s'accoudent à la balustrade pour admirer la mer. Son téléphone l'admire encore mieux : il est tombé dedans.",
    origine: "De l'italien « balaustro », le petit pilier, dont le nom vient de la fleur du grenadier : les deux ont la même forme renflée.",
  },
  "Ployer": {
    scene: "Les branches ploient sous les cerises, et les enfants sous les paniers.",
    origine: "Du latin « plicare », plier. « Plier » et « ployer » sont le même mot sous deux formes, et « employer » est de la famille.",
  },
  "Génuflexion": {
    scene: "Au pied de l'autel, il fait sa génuflexion. Son genou craque si fort que le curé se retourne.",
    origine: "Du latin « genu », le genou, et « flectere », fléchir. Le mot annonce exactement le mouvement.",
  },
  "Éminence": {
    scene: "Dans l'ombre de Richelieu, le père Joseph conseille et négocie. On le surnomme l'éminence grise, pour sa robe de moine.",
    origine: "Du latin « eminere », s'élever au-dessus. C'est une colline, ou un cardinal. Pour en faire encore plus, on dit « éminentissime ».",
  },
  "Illustrissime": {
    scene: "« Et voici l'illustrissime champion de pétanque du camping ! » Il salue, la main sur le cœur et la boule sous le bras.",
    origine: "De l'italien « illustrissimo » : « -issime » pousse l'adjectif au maximum, comme dans « richissime ».",
  },
  "Brigandine": {
    scene: "Vu de loin, on croirait un élégant gilet de velours à clous dorés. Chaque clou tient une plaque de métal : c'est une brigandine.",
    origine: "De « brigand », qui a d'abord désigné un soldat à pied. Dans la pièce de Gringoire, c'est Jupiter qui la porte.",
  },
  "Bicoquet": {
    scene: "Le Jupiter du roman entre en scène coiffé d'un bicoquet à boutons d'argent doré. Le roi des dieux a connu plus impressionnant.",
    origine: "Attesté au XVᵉ siècle sous la forme « bicquoquet » ; au-delà, son origine est incertaine. Le bicoquet est passé du casque au chapeau.",
  },
  "Cramignole": {
    scene: "Comment reconnaître les deux personnages masculins de la pièce de Gringoire ? À leur robe plus courte et à leur cramignole.",
    origine: "Origine incertaine. Plus loin dans le roman, des Flamands portent des cramignoles de velours à grosses houppes d'or.",
  },
  "Enrubanné": {
    scene: "Le paquet est si enrubanné qu'il faut cinq minutes et une paire de ciseaux pour trouver le cadeau.",
    origine: "De « ruban », un mot sans doute venu du néerlandais. On peut aussi enrubanner un discours, en le couvrant de jolies phrases.",
  },
  "Huées": {
    scene: "Le chanteur annonce : « Et maintenant, mon nouvel album en entier. » Aux premières huées, il revient aux anciens tubes.",
    origine: "De « huer », formé sur un simple cri, « hue ». La foule n'a pas eu à chercher bien loin.",
  },
  "Fifre": {
    scene: "Le petit fifre de Manet, en pantalon rouge, joue depuis 1866. Aucun voisin ne s'est plaint.",
    origine: "De l'allemand, où « Pfeifer » désigne le joueur de flûte. Des mercenaires l'ont peut-être apporté. Un « sous-fifre », lui, ne dirige pas grand-chose.",
  },
  "Se jucher": {
    scene: "Pour voir le défilé, le petit se juche sur les épaules de son père. Le monsieur derrière ne verra rien.",
    origine: "De « juc », l'ancien nom du perchoir des poules. Un mendiant du roman se juche ainsi pour être vu de tous.",
  },
  "Effaré": {
    scene: "« C'était aujourd'hui, l'examen ? » Il ouvre de grands yeux effarés, en pyjama, son bol à la main.",
    origine: "Sans doute d'une racine latine qui évoque une bête sauvage. Rimbaud a écrit Les Effarés : des enfants affamés regardent cuire le pain.",
  },
  "Blême": {
    scene: "« Papa, tu tenais beaucoup à ta voiture ? » Il devient blême avant la fin de la phrase.",
    origine: "De « blêmir », d'un mot francique lié à la pâleur. On peut être blême de peur, mais aussi de rage.",
  },
  "Plaudite": {
    scene: "La pièce se termine, l'acteur romain s'avance et réclame : « Plaudite, cives ! » Pas besoin de panneau lumineux.",
    origine: "C'est par cette formule que finissaient des comédies latines. « Plaudite » est de la famille d'« applaudir ». Dans le roman, les étudiants la crient avant même que la pièce commence.",
  },
  "Cornutus et hirsutus": {
    scene: "Maître Lecornu traverse la foule. « Cornutus et hirsutus ! » lui lance un étudiant : même pour se moquer, ils parlent latin.",
    origine: "« Cornutus » joue sur le nom de Lecornu, « hirsutus » sur les poils de ses fourrures. On y reconnaît notre « hirsute ».",
  },
  "Empressement": {
    scene: "Pour ranger sa chambre, il prend son temps. Pour goûter la mousse au chocolat, quel empressement !",
    origine: "De « s'empresser », de la même famille que « presser ». C'est une hâte aimable : on court pour faire plaisir, ou pour le dessert.",
  },
  "Écluse": {
    scene: "La péniche entre, les portes se ferment, l'eau monte. Dix minutes plus tard, l'écluse a soulevé deux cents tonnes sans effort.",
    origine: "Du latin « aqua exclusa », l'eau mise à part : « écluse » et « exclure » sont de la même famille.",
  },
  "Légat": {
    scene: "Une belle entrée en ville se prépare ! Mais, dans le roman, on ne fête pas une princesse comme on reçoit un légat : question d'étiquette.",
    origine: "Du latin « legatus », l'envoyé. « Déléguer », c'est aussi envoyer quelqu'un à sa place.",
  },
  "Motet": {
    scene: "Chaque voix part de son côté, parfois avec ses propres paroles. Et pourtant, le motet tient debout.",
    origine: "De « mot » : c'est un « petit mot », un court texte fait pour être chanté.",
  },
  "Bergerette": {
    scene: "« Chantera-t-on des bergerettes ? » demande Gisquette dans le roman. Fi ! Il ne faut pas confondre les genres.",
    origine: "De « bergère », avec le petit suffixe « -ette ». La chanson a pris le nom de son héroïne.",
  },
  "Se rengorger": {
    scene: "« C'est toi qui as fait ce gâteau ? » Il se rengorge. L'étiquette du pâtissier dépasse encore de la boîte.",
    origine: "De « gorge » : on la gonfle, comme un pigeon qui parade.",
  },
  "Se gausser": {
    scene: "Ils se gaussaient de son immense parapluie. Il a plu, et ils sont venus un par un demander de la place.",
    origine: "Origine incertaine, peut-être l'espagnol « gozarse », se réjouir. Se gausser, c'est rire aux dépens de quelqu'un.",
  },
  "Prologue": {
    scene: "Le pauvre Gringoire voit son prologue coupé par un mendiant, puis par un cardinal. Il aurait dû commencer par la fin.",
    origine: "Du grec « pro », avant, et « logos », le discours. À l'autre bout de la pièce, il y a l'épilogue.",
  },
  "Adjuger": {
    scene: "Aux enchères, il lève la main pour se gratter la tête. « Adjugé ! » Le voilà propriétaire d'un crocodile empaillé.",
    origine: "Du latin « judicare », juger. Au tribunal, le juge adjuge aussi ce qu'il accorde. Aux enchères, le marteau a le dernier mot.",
  },
  "Métaphore": {
    scene: "« Ton bureau est un champ de bataille » : c'est une métaphore. « Ton bureau est comme un champ de bataille » : c'est une comparaison. Dans les deux cas, il faut ranger.",
    origine: "Du grec « metaphora », le transport : on transporte un mot d'une chose à une autre. En grec moderne, le même mot désigne les transports et les déménagements.",
  },
  "Haillons": {
    scene: "Son jean troué a coûté cent vingt euros. « Des haillons neufs », résume sa grand-mère en sortant sa boîte à couture.",
    origine: "Peut-être de l'ancien français « hailles », les guenilles, ou d'un vieux mot allemand. Le « h » est aspiré : on dit « des haillons » sans faire la liaison.",
  },
  "Malingreux": {
    scene: "Le jour, il boite et gémit. Le soir, à la Cour des miracles, le malingreux retire sa fausse plaie et danse.",
    origine: "Sans doute de la famille de « malingre », chétif. Jehan Frollo se moque ainsi du mendiant : tu avais mal à la jambe, et te voilà blessé au bras ?",
  },
  "Tumulte": {
    scene: "Un « silence ! » ne calme pas le tumulte de la cantine. « Il y a des frites », si.",
    origine: "Du latin « tumultus », le trouble, le vacarme. À Rome, le mot servait aussi pour une attaque soudaine qui mettait tout le monde en alerte.",
  },
  "Dolent": {
    scene: "Il a trente-sept deux de fièvre. D'une voix dolente, il réclame une couverture, un bouillon et la télécommande.",
    origine: "Du latin « dolere », souffrir, comme « douleur » et « indolent ». L'indolent, à l'origine, est celui qui ne souffre pas.",
  },
  "Petit-blanc": {
    scene: "Adroit comme un singe, Jehan lance un petit-blanc dans le chapeau du mendiant. Sa moquerie est payante, au moins pour l'autre.",
    origine: "Le « blanc » était une monnaie qui tirait son nom de sa couleur claire. Un « petit blanc », sans trait d'union, se commande aujourd'hui au comptoir.",
  },
  "S'évertuer": {
    scene: "Elle s'évertue à lui apprendre à lancer la machine. Il s'évertue à ne pas comprendre.",
    origine: "De « vertu », au vieux sens de force et de courage. S'évertuer, c'est rassembler toute sa vertu, même pour un bocal.",
  },
  "Dédain": {
    scene: "Tu lui achètes un arbre à chat sur trois étages. Il le regarde avec dédain et s'installe dans le carton.",
    origine: "De « dédaigner », le contraire de « daigner », juger digne. Ces mots sont de la famille de « dignité ».",
  },
  "Courtoisie": {
    scene: "« Après vous. — Je n'en ferai rien. » À force de courtoisie, l'ascenseur est reparti sans eux.",
    origine: "De l'ancien français « cort », la cour. Au Moyen Âge, il fallait savoir se tenir, parler et aimer : c'est l'amour courtois.",
  },
  "Reclus": {
    scene: "Depuis que la série est sortie, il vit reclus. Le livreur est son seul lien avec le monde.",
    origine: "Du latin « recludere », enfermer, parent de « clore ». Plus loin dans le roman, une recluse passe ses jours enfermée dans une cellule.",
  },
  "Susdit": {
    scene: "« Le susdit yaourt portait mon nom. » Au bureau, le frigo commun a désormais son règlement.",
    origine: "De « sus », plus haut, et « dit ». Dans un contrat, il évite de répéter un nom ; entre amis, il prête à sourire.",
  },
  "Épithalame": {
    scene: "Au mariage, au lieu du diaporama, la cousine lit un épithalame en alexandrins. Pour une fois, personne ne regarde son téléphone.",
    origine: "Du grec « epi », près de, et « thalamos », la chambre nuptiale : on le chantait près de la porte des mariés.",
  },
  "Pindarique": {
    scene: "Pour annoncer que le barbecue est prêt, il se lance dans une tirade pindarique à la gloire des merguez.",
    origine: "De Pindare, le poète grec du Vᵉ siècle avant notre ère. Il chantait, entre autres, les vainqueurs des Jeux olympiques.",
  },
  "Arquebuse": {
    scene: "Le temps de recharger son arquebuse, l'ennemi a pu approcher, changer d'avis et repartir.",
    origine: "De l'allemand « Hakenbüchse », l'arme à crochet. En français, l'« arc » s'est glissé dans le mot, alors que l'arme n'en est pas un.",
  },
  "Parrhésie": {
    scene: "Toute la table trouve la nouvelle coupe « originale ». La petite de cinq ans dit : « On dirait un balai. » Voilà de la parrhésie.",
    origine: "Du grec « parrêsia », la liberté de parler. Hugo cite un auteur du XVIᵉ siècle, qui joue sur le mot : « parisien de nation et parrhisian de parler ».",
  },
  "Souquenille": {
    scene: "Dans L'Avare de Molière, les valets demandent s'ils doivent quitter leurs souquenilles pour servir. Dessous, leurs habits sont tachés ou troués.",
    origine: "De l'ancien français « souquenie », passé par l'allemand et venu du slave, où le mot désigne une robe. Dans le roman, celle de Gringoire est très râpée.",
  },
  "Dauphin": {
    scene: "Le patron part à la retraite. Tout le monde connaît déjà son dauphin, sauf le dauphin.",
    origine: "Du grec « delphis ». C'était un surnom, puis le titre des seigneurs du Dauphiné ; il est ensuite passé au fils aîné du roi de France.",
  },
  "Pharmacopole": {
    scene: "Sur la place, un pharmacopole vante son sirop contre la toux, la calvitie et les chagrins d'amour. Mieux vaut garder ses sous.",
    origine: "Du grec « pharmakon », le remède (ou le poison), et « pôlein », vendre. Hugo reprend à Rabelais le verbe « pharmacopoliser ».",
  },
  "Lest": {
    scene: "La montgolfière descend trop vite. On jette du lest : d'abord les sacs de sable, puis, à regret, le pique-nique.",
    origine: "Du néerlandais « last », le poids. « Lâcher du lest », c'est faire des concessions. Pour Hugo, l'intérêt leste les poètes : sans lui, ils ne toucheraient pas terre.",
  },
  "Rapsodie": {
    scene: "Il a collé bout à bout trois articles trouvés en ligne. « Belle rapsodie », note le professeur. Ce n'est pas un compliment.",
    origine: "Du grec « rhaptein », coudre, et « ôidê », le chant : l'œuvre est faite de chants cousus ensemble. Hugo raconte que La Fontaine demanda qui était le malotru, auteur d'une telle rapsodie : c'était sa propre pièce.",
  },
  "Écueil": {
    scene: "L'entretien se passe à merveille. Puis vient l'écueil : « Et votre niveau d'anglais ? — Yes. »",
    origine: "Du latin « scopulus », le rocher. Le danger d'un écueil, c'est qu'on le voit souvent trop tard.",
  },
  "Grivois": {
    scene: "Le grand-père commence une chanson grivoise. Au troisième couplet, la grand-mère monte le son de la radio.",
    origine: "Sans doute de « grive », un vieux mot qui voulait dire « guerre » : le grivois était d'abord un soldat. Ses chansons ont fait le reste.",
  },
  "Faire ripaille": {
    scene: "Ils devaient « grignoter un truc ». À deux heures du matin, ils faisaient encore ripaille, et il restait du dessert.",
    origine: "Sans doute de « riper », gratter. Une légende préfère le château de Ripaille, au bord du Léman, où un duc de Savoie aurait mené grande vie.",
  },
  "Vêpres": {
    scene: "La cloche sonne les vêpres. Sur la place, les joueurs de boules lèvent à peine les yeux du cochonnet.",
    origine: "Du latin « vespera », le soir. La chauve-souris, « vespertilio », en latin, sort elle aussi le soir.",
  },
  "Parterre": {
    scene: "Les loges murmurent derrière leurs éventails. Le parterre, debout, siffle : la pièce est perdue.",
    origine: "De « par » et « terre » : au ras du sol. Au théâtre, on y est longtemps resté debout.",
  },
  "Cacophonie": {
    scene: "Premier cours de flûte, trente élèves, une seule consigne : souffler. Quelle cacophonie !",
    origine: "Du grec « kakos », mauvais, et « phônê », le son. À l'inverse, l'euphonie est un son agréable.",
  },
  "Turpitude": {
    scene: "Dans la série, chaque famille riche cache ses turpitudes sous les tapis. Ils ont de très grands tapis.",
    origine: "Du latin « turpis », laid, honteux. On emploie souvent le mot au pluriel, comme si une seule honte ne suffisait pas.",
  },
  "Maugréer": {
    scene: "Lundi, six heures, il pleut et le bus est en retard. Tout l'arrêt maugrée dans ses écharpes.",
    origine: "De l'ancien français « maugré », la mauvaise volonté, proche parent de « malgré ».",
  },
  "En bonne intelligence": {
    scene: "Le chien et le chat vivent en bonne intelligence, à une condition : le canapé est au chat.",
    origine: "L'intelligence désigne ici l'entente. Le roman parle d'une « bonne intelligence plâtrée » : une entente de façade.",
  },
  "Cortège": {
    scene: "Les voitures du mariage klaxonnent en cortège. La dernière, perdue depuis deux ronds-points, klaxonne toute seule.",
    origine: "De l'italien « corteggio », la suite d'un prince, de la famille de « corte », la cour.",
  },
  "Saugrenu": {
    scene: "« Et si on adoptait une autruche ? » L'idée est saugrenue. Le pire, c'est qu'il a déjà comparé les prix.",
    origine: "De « sel grenu », le sel à gros grains. Une idée saugrenue était d'abord salée et piquante ; elle est ensuite devenue bizarre.",
  },
  "Bourgmestre": {
    scene: "À Bruxelles, on n'écrit pas au maire pour un trou dans la rue, mais au bourgmestre. Le trou, lui, reste le même.",
    origine: "Du néerlandais ou de l'allemand : le maître du bourg. En allemand, le mot se dit « Bürgermeister ».",
  },
  "Parchons": {
    scene: "Dans le roman, l'huissier annonce maître Gheldolf van der Hage, échevin des parchons de Gand. Allez prononcer ça devant tout Paris.",
    origine: "Sans doute de la même famille que « part » : il s'agissait de partager les héritages.",
  },
  "Gourmé": {
    scene: "Le serveur est si gourmé qu'on lui demande le sel à voix basse, en s'excusant presque.",
    origine: "De « gourmer », mettre sa gourmette à un cheval, la petite chaîne qui passe sous la mâchoire. Le cou se redresse, et l'air devient sévère.",
  },
  "Empesé": {
    scene: "Son discours est aussi empesé que son col : on n'ose ni rire ni tousser.",
    origine: "D'« empois », une colle d'amidon dont le nom vient de « poix ». On en raidissait les cols et les manchettes.",
  },
  "Vaillance": {
    scene: "Il faut une certaine vaillance pour sortir du lit un matin de janvier, quand le chauffage est en panne.",
    origine: "De « vaillant », ancienne forme de « valant », du verbe « valoir ». « N'avoir pas un sou vaillant », c'est ne rien posséder.",
  },
  "Prud'homie": {
    scene: "Tout le village se dispute une haie. On va chercher le vieux menuisier : sa prud'homie met tout le monde d'accord.",
    origine: "De « prud'homme », lui-même formé de « preux » et « homme ». Les conseils de prud'hommes jugent encore les litiges du travail. Hugo, citant un texte ancien, écrit « preudomies ».",
  },
  "Caverneux": {
    scene: "« Qui a touché à mes outils ? » demande une voix caverneuse au garage. Personne ne respire.",
    origine: "De « caverne », du latin « cavus », creux, comme « cave » et « concave ». C'est une voix qui semble sortir d'un trou.",
  },
  "Saper": {
    scene: "Chaque « tu es sûr ? » sape un peu plus son assurance. Au dixième, il n'est même plus sûr de son prénom.",
    origine: "De « sape », une sorte de pioche, puis la tranchée creusée sous un rempart. Hugo surnomme Louis XI « le premier sapeur de l'Europe » : il aime les intrigues souterraines.",
  },
  "Besogne": {
    scene: "Trois heures de vaisselle après la fête : une rude besogne. Les invités, eux, avaient tous un bus à prendre.",
    origine: "C'est une variante de « besoin » : ce qu'il faut faire. « Aller vite en besogne », c'est brûler les étapes.",
  },
  "Chétif": {
    scene: "Son chêne acheté en ligne arrive enfin : une tige chétive et deux feuilles. Pour l'ombre, il faudra attendre cent ans.",
    origine: "Du latin « captivus », prisonnier, sans doute croisé avec un mot gaulois. En italien, « cattivo » veut dire méchant. « Captif » est son jumeau.",
  },
  "Dogue": {
    scene: "Un énorme dogue garde la grille. Dès qu'on lui gratte le ventre, il ne garde plus rien.",
    origine: "De l'anglais « dog », qui désigne tous les chiens. En passant la Manche, le mot s'est spécialisé. « Être d'une humeur de dogue », c'est grogner.",
  },
  "Palefrenier": {
    scene: "À cinq heures, le palefrenier brosse déjà le cheval du champion. Le champion dort encore.",
    origine: "De la famille de « palefroi », le cheval de parade, opposé au destrier de combat. Plus loin encore, un mot latin désignait le cheval de poste.",
  },
  "Huissier": {
    scene: "« Vos qualités ? » demande l'huissier au Flamand du roman. « Chaussetier. » L'huissier recule : annoncer un marchand de chausses, c'est dur.",
    origine: "De « huis », l'ancien mot pour la porte. On le retrouve dans « à huis clos » : toutes portes fermées.",
  },
  "Incartade": {
    scene: "« Ce n'est qu'une petite incartade », jure-t-il. Dans la piscine de l'hôtel, il flotte pourtant un piano.",
    origine: "De l'italien « inquartata », un coup d'escrime où l'on esquive par un écart. L'incartade reste un pas de côté.",
  },
  "Escamoter": {
    scene: "Le magicien escamote la pièce, puis le foulard, puis la montre du monsieur du premier rang. La montre revient à la fin, en principe.",
    origine: "Peut-être de l'occitan « escamotar », de la famille du latin « squama », l'écaille. On hésite aussi avec l'espagnol : l'origine elle-même s'est escamotée.",
  },
  "Caudataire": {
    scene: "Quand le cardinal avance, le caudataire avance. Quand il s'arrête, le caudataire aussi, si possible sans marcher sur la soie.",
    origine: "Du latin « cauda », la queue : il porte celle de la robe. En musique, la « coda », qui termine le morceau, vient du même mot.",
  },
  "Raillerie": {
    scene: "Sa première pizza maison est carrée. Il subit les railleries sans répondre, et garde la meilleure part pour lui.",
    origine: "De « railler », venu de l'occitan « ralhar », bavarder, plaisanter. Derrière, il y aurait un mot latin qui voulait dire « bramer ».",
  },
  "Boire le calice jusqu'à la lie": {
    scene: "Battu dix à zéro, il doit encore féliciter le vainqueur, poser pour la photo et rentrer dans sa voiture. Il aura bu le calice jusqu'à la lie.",
    origine: "La lie est le dépôt amer au fond du vin. Dans la Bible, la coupe est souvent celle de l'épreuve ; au jardin des Oliviers, Jésus demande qu'elle s'éloigne de lui.",
  },
  "Se cramponner": {
    scene: "« Je te tiens, pédale ! » Il se cramponne au guidon. Son père l'a lâché depuis vingt mètres.",
    origine: "De « crampon », venu d'un mot francique qui désignait un crochet, comme « crampe ».",
  },
  "Encaquer": {
    scene: "À dix-huit heures, les voyageurs sont encaqués dans la rame. Quand l'un respire, le suivant doit expirer.",
    origine: "De « caque », le baril où l'on presse les harengs. Hugo s'en amuse : ses ambassadeurs flamands s'encaquent « en vrais harengs ». Comme dit le proverbe, la caque sent toujours le hareng.",
  },
  "Architrave": {
    scene: "Au-dessus des colonnes du temple, l'architrave porte tout le reste. Le mendiant du roman, lui, y pose les jambes, devant les ambassadeurs.",
    origine: "De l'italien « architrave », la maîtresse poutre : « archi- », comme dans « architecte », et « trave », la poutre, comme dans « entraver ».",
  },
  "Casaque": {
    scene: "Elle a parié sur la casaque jaune. Arrivé dernier, le jockey sourit ; elle, pas du tout.",
    origine: "Origine discutée : peut-être un mot turc proche de « cosaque », peut-être le persan. « Tourner casaque », c'est fuir, ou changer de camp.",
  },
  "Groin": {
    scene: "Le cochon enfonce son groin sous le chêne, renifle, et trouve une truffe. Il faut faire vite, car il les adore.",
    origine: "Du latin « grunium », de la famille de « grogner ». Le museau porte le nom du bruit qu'il fait.",
  },
  "Hermine": {
    scene: "L'été, l'hermine est brune. L'hiver, elle devient blanche, sauf le bout de sa queue, qui reste noir.",
    origine: "Du latin « Armenius mus », le rat d'Arménie. Les taches noires des manteaux de rois sont souvent des bouts de queue. L'hermine est aussi l'emblème de la Bretagne.",
  },
  "Tréteau": {
    scene: "Deux tréteaux, une planche, et voilà la table du banquet. Sous le poids du couscous, elle fait quand même un peu peur.",
    origine: "Sans doute du latin « transtillum », la petite traverse. « Monter sur les tréteaux », c'est devenir comédien.",
  },
  "Enjoindre": {
    scene: "Le juge enjoint au témoin de dire la vérité. Le témoin demande si on parle de toute la vérité.",
    origine: "Du latin « injungere », imposer, de la famille de « joindre ». Attention, on enjoint à quelqu'un de faire quelque chose. Le nom, c'est « injonction ».",
  },
  "Attifer": {
    scene: "« Tu ne vas pas sortir attifé comme ça ! » Il porte un short, une cravate et des bottes de pluie. Il trouve que ça va ensemble.",
    origine: "De l'ancien français « atifer », parer. Dès le XVIIᵉ siècle, le mot s'employait surtout pour se moquer.",
  },
  "Affubler": {
    scene: "Ils ont affublé leur chihuahua d'un pull rayé et d'un nom : Terminator.",
    origine: "De l'ancien français « afubler », venu du latin « fibula », l'agrafe d'un manteau. Les archéologues disent toujours « fibule ».",
  },
  "Bénitier": {
    scene: "Le petit trempe ses doigts dans le bénitier, puis son doudou. Au moins, le doudou est béni.",
    origine: "De « bénit ». Certains bénitiers sont de vrais coquillages géants, et l'animal en a gardé le nom. Une « grenouille de bénitier » passe sa vie à l'église.",
  },
  "Amphibie": {
    scene: "Le car amphibie promène les touristes en ville, puis fonce dans le fleuve. Quelques cris, puis il flotte : le chauffeur adore ce moment.",
    origine: "Du grec « amphi », des deux côtés, et « bios », la vie. Pour Hugo, le bailli du Palais est un magistrat amphibie, entre le juge et le soldat.",
  },
  "Manant": {
    scene: "« Pousse-toi, manant ! » lance-t-elle, couronne en carton sur la tête. Elle a eu la fève, et elle en abuse.",
    origine: "De l'ancien verbe « manoir », demeurer : le manant est celui qui habite là. Le « manoir » du seigneur vient du même verbe.",
  },
  "Tellement quellement": {
    scene: "L'armoire est montée, tellement quellement : elle penche, et il reste six vis.",
    origine: "De « tel » et « quel » : d'une manière ou d'une autre. Diderot emploie l'expression. Chez Hugo, c'est le silence qui revient tellement quellement.",
  },
  "À la cantonade": {
    scene: "« Quelqu'un pourrait sortir les poubelles… », dit-elle à la cantonade. D'un coup, tout le salon devient sourd.",
    origine: "De l'occitan « cantonada », le coin de rue. Au théâtre, la cantonade désigne les coulisses : on parle à quelqu'un que le public ne voit pas.",
  },
  "Hobereau": {
    scene: "Son château n'a plus de toit, mais le hobereau continue de vérifier que chacun le salue.",
    origine: "De l'ancien français « hobier », un petit faucon. On a comparé le petit noble de campagne à ce petit rapace.",
  },
  "Morisque": {
    scene: "Des grelots aux jambes, les danseurs de morisque bondissent en cadence : on les entend avant de les voir.",
    origine: "De l'espagnol « morisco », maure. Le roman l'oppose à la pièce de Gringoire : Coppenole préférerait une danse morisque.",
  },
  "Momerie": {
    scene: "Il pleure devant toute la famille, puis vérifie d'un œil qui le regarde. Assez de momeries !",
    origine: "De l'ancien français « momer », se déguiser. La mascarade joyeuse est devenue une comédie hypocrite. Le mot n'a pas de rapport avec les momies.",
  },
  "Canaille": {
    scene: "« Petite canaille ! » dit la grand-mère. Il a volé trois biscuits, et elle lui en tend un quatrième.",
    origine: "De la famille du latin « canis », le chien : une canaille, c'était une bande de chiens. Dit avec tendresse, le mot ne mord plus.",
  },
  "Inextinguible": {
    scene: "En pleine réunion, un collègue dit « bonne nuit » au lieu de « bonjour ». Le fou rire est inextinguible.",
    origine: "Du latin « exstinguere », éteindre, comme « extincteur ». Chez Homère, le rire des dieux est inextinguible : aucun extincteur n'y peut rien.",
  },
  "Trépigner": {
    scene: "Devant la pâtisserie, il trépigne, il supplie, il gémit. Sa fille de quatre ans lui demande de se calmer.",
    origine: "De l'ancien français « treper », frapper du pied, venu du francique. L'anglais « trap », le piège, est de la même famille.",
  },
  "Hure": {
    scene: "Au mur du restaurant, une hure de sanglier fixe les clients. Difficile de commander le civet sous ce regard.",
    origine: "Origine obscure. Chez le charcutier, la hure est une sorte de pâté de tête. Dans le concours de grimaces du roman, les visages vont « depuis la hure jusqu'au museau ».",
  },
  "Bacchanale": {
    scene: "La soirée « jeux de société » a tourné à la bacchanale. Au matin, il manque un pion, deux chaises et un voisin.",
    origine: "De Bacchus, le dieu romain du vin. En 186 avant notre ère, le Sénat a sévèrement limité ces fêtes, jugées dangereuses.",
  },
  "Jovialité": {
    scene: "Sa jovialité réchauffe toute la file d'attente. Même le guichetier finit par sourire.",
    origine: "De « Jovis », une forme latine du nom de Jupiter. Pour les astrologues, naître sous cette planète promettait la bonne humeur.",
  },
  "Brandon": {
    scene: "« Et l'héritage, on en parle ? » En une phrase, l'oncle vient de jeter un brandon dans le repas.",
    origine: "De la famille de « brande », une vieille façon de dire « flamme ». « Un brandon de discorde » est une cause de dispute.",
  },
  "Mousse": {
    scene: "Premier jour en mer. Le mousse lave le pont, une vague le resalit. Le deuxième jour est identique.",
    origine: "Le marin vient sans doute de l'espagnol ou de l'italien, où le mot désignait un jeune garçon. La mousse des bois est un autre mot.",
  },
  "Hunier": {
    scene: "En pleine tempête, des marins grimpent rouler le hunier, les pieds sur une corde. Personne ne regarde en bas.",
    origine: "De « hune », la plate-forme du mât, venue du vieux norrois : les Vikings nous ont laissé des mots de marins. Chez Hugo, Jehan ressemble, au sommet de son pilier, à « un mousse dans le hunier ».",
  },
  "Reprendre contenance": {
    scene: "Il trébuche à l'entrée du restaurant, manque d'arracher la nappe, puis reprend contenance : « Une table pour deux, s'il vous plaît. »",
    origine: "La contenance est ici la manière de se tenir. Quand on est gêné, on « se donne une contenance », souvent en regardant son téléphone.",
  },
  "Scel": {
    scene: "Renault Château, garde du scel, est le dernier spectateur de Gringoire, qui vient le remercier. Il dormait.",
    origine: "Du latin « sigillum », la petite figure d'un cachet. On a ajouté un « c » que rien n'expliquait ; « sceau » le garde encore. En France, le ministre de la Justice est le garde des Sceaux.",
  },
  "Tétraèdre": {
    scene: "Un berlingot de lait à l'ancienne : quatre faces, toutes triangulaires. C'est un tétraèdre qu'on boit à la paille.",
    origine: "Du grec « tetra », quatre, et « hedra », la face. Chez Hugo, Quasimodo a même un « nez tétraèdre ».",
  },
  "Obstruer": {
    scene: "L'évier est obstrué. Dans le siphon, on retrouve des cheveux, une cuillère et la bague qu'on accusait le chat d'avoir volée.",
    origine: "Du latin « obstruere », construire devant. « Construire » et « détruire » sont de la même famille.",
  },
  "Ébrécher": {
    scene: "Son bol préféré est ébréché. Il boit de l'autre côté : pas question d'en changer.",
    origine: "De « brèche », l'ouverture faite dans un mur. On peut aussi ébrécher ses économies.",
  },
  "Pourpre": {
    scene: "Elle lit tout haut le message qu'il croyait privé. Il passe du rose au rouge, puis au pourpre.",
    origine: "Du grec « porphura », le coquillage dont on tirait cette teinture. Il en fallait des milliers pour un vêtement : c'était une couleur de puissants.",
  },
  "Édit": {
    scene: "En 1598, Henri IV signe l'édit de Nantes : les protestants obtiennent des droits. En 1685, Louis XIV le révoque.",
    origine: "Du latin « edicere », proclamer, de la famille de « dire ». Le roi l'a dit, c'est devenu une loi.",
  },
  "Dérision": {
    scene: "Il tombe de vélo, se relève et salue la foule. Cette autodérision vaut mieux qu'un pansement.",
    origine: "Du latin « deridere », se moquer, de la famille de « rire ». « Dérisoire » vient de là : une somme si petite qu'elle fait rire.",
  },
  "Vitrail": {
    scene: "Le soleil traverse le vitrail. Sur les dalles grises, il dépose des taches bleues et rouges, et les visiteurs marchent dessus sans les abîmer.",
    origine: "De « vitre ». Au pluriel, on dit « des vitraux », comme « travail » donne « travaux ».",
  },
  "Bijection": {
    scene: "Au bal, chacun a un partenaire et un seul, et personne ne reste assis. Sans compter les danseurs, tu sais qu'ils sont aussi nombreux que les danseuses : c'est une bijection.",
    origine: "De « bi- », deux, et du latin « jacere », lancer, qu'on retrouve dans « injection » et « projection ». C'est l'outil de Cantor pour comparer les infinis.",
  },
  "Plébisciter": {
    scene: "Pour la sortie de fin d'année, le musée recueille deux voix, la professeure comprise. Le parc aquatique est plébiscité.",
    origine: "Du latin « plebs », le peuple, et « scitum », la décision. À Rome, le plébiscite était voté par la plèbe.",
  },
  "Allégeance": {
    scene: "Nouveau venu dans la colocation, il dépose une pâtée devant le chat. Il vient de prêter allégeance au vrai patron.",
    origine: "De l'anglais « allegiance », lui-même tiré de l'ancien français « lige », qui disait la fidélité du vassal. Le mot a fait l'aller-retour.",
  },
  "De facto": {
    scene: "Sur le papier, ils sont trois à décider. De facto, c'est la grand-mère.",
    origine: "Latin : « de fait ». Son contraire est « de jure », selon le droit : il y a ce que dit la règle, et ce qui se passe.",
  },
  "Connivence": {
    scene: "Un clin d'œil au-dessus de la table suffit : leur connivence vient de sauver la dernière part de tarte.",
    origine: "Du bas latin « coniventia », tiré d'un verbe qui voulait dire fermer les yeux, ou laisser faire. Dans un « capitalisme de connivence », la réussite tient surtout aux bonnes relations avec le pouvoir.",
  },
  "Enquiller": {
    scene: "« Juste un épisode. » Il en enquille huit, et le soleil se lève sur le générique de fin.",
    origine: "De « quille », avec le préfixe « en- ».",
  },
  "Crari": {
    scene: "Il descend au café avec un gros livre, crari il lit. Le livre est à l'envers.",
    origine: "Origine incertaine. Le Wiktionnaire propose une expression romani qui veut dire « tu fais semblant », mais il signale qu'il manque une source.",
  },
  "Disruptif": {
    scene: "« Notre gruyère est disruptif », annonce la start-up. La fermière, elle, fait des trous depuis quarante ans.",
    origine: "Du latin « disrumpere », faire éclater. Le mot existe depuis le XVIᵉ siècle, bien avant les start-up. Le vrai gruyère suisse, lui, n'a presque pas de trous.",
  },
  "Patraque": {
    scene: "Madame est patraque : elle ne veut ni lumière, ni bruit, ni visite. Un peu de chocolat, à la rigueur.",
    origine: "Peut-être de l'occitan ou de l'italien, où un mot proche désignait une vieille monnaie dépréciée. On a aussi appelé patraque une machine usée.",
  },
  "Germination": {
    scene: "Un haricot, du coton mouillé, un pot de yaourt. Au bout de quelques jours, la germination commence, et toute la classe retient son souffle.",
    origine: "Du latin « germen », le germe. La Révolution avait aussi un mois de germinal, et Zola en a fait un titre : sous la terre, la révolte pousse.",
  },
  "Doctrinal": {
    scene: "Faut-il mettre de la crème dans la carbonara ? Au dîner, la querelle devient doctrinale, et deux camps se forment.",
    origine: "Du latin « doctrina », l'enseignement, de « docere », enseigner. « Docteur » et « document » sont de la même famille.",
  },
  "Pénitentiaire": {
    scene: "La cour est vide, et la porte claque : chaque bruit de l'établissement pénitentiaire résonne deux fois.",
    origine: "De « pénitence », venu du latin « paenitere », se repentir. L'idée : faire de la peine de prison un temps de regret.",
  },
  "Abus de faiblesse": {
    scene: "Un vendeur fait signer six contrats à un vieux monsieur qui ne comprend plus ce qu'il lit. Sa fille appelle un avocat : c'est peut-être un abus de faiblesse.",
    origine: "Terme de droit, employé dans le Code pénal et dans le Code de la consommation. « Abuser » vient du latin « abuti », user à l'excès.",
  },
  "Zénith": {
    scene: "Sous les tropiques, certains jours, le soleil passe au zénith : à midi, ton ombre se cache presque sous tes pieds.",
    origine: "De l'arabe « samt », le chemin. Le mot aurait été déformé par des copistes du Moyen Âge. Son opposé, le nadir, vient aussi de l'arabe.",
  },
  "Sommer": {
    scene: "Sa fille le somme de s'expliquer : pourquoi les bonbons d'Halloween ont-ils disparu pendant la nuit ?",
    origine: "De « somme », au sens de conclusion : on demande d'en finir. Faire une addition, c'est aussi « sommer », mais avec un autre sens du mot.",
  },
  "Morbide": {
    scene: "Un cinquième documentaire sur les tueurs en série, juste avant de dormir. C'est un peu morbide, et il dort avec la lumière.",
    origine: "Du latin « morbus », la maladie. En italien, « morbido » veut dire doux ou moelleux : ne t'inquiète pas devant une étiquette de pull.",
  },
  "Subvenir": {
    scene: "Avec ses trois chats, il travaille surtout pour subvenir aux besoins en croquettes.",
    origine: "Du latin « subvenire », venir au secours, d'où vient aussi « subvention ». Attention, on dit « il a subvenu », et non « il est subvenu ».",
  },
  "Déni": {
    scene: "« Je ne suis pas perdu », dit-il en passant devant la même église pour la quatrième fois. C'est du déni.",
    origine: "De « dénier », venu du latin « denegare », nier. Un « déni de justice », c'est quand un juge refuse de juger.",
  },
  "Auréolé": {
    scene: "Il rentre du tournoi de pétanque auréolé de gloire. Le trophée est un jambon.",
    origine: "D'« auréole », du latin « aureola », dorée : c'est le cercle d'or autour de la tête des saints. Une tache qui laisse un rond porte le même nom, en moins glorieux.",
  },
  "Truffé": {
    scene: "Son CV est truffé de fautes. À la ligne « qualités », il a écrit : « rigoureu ».",
    origine: "De « truffe ». Un plat truffé en contient des morceaux ; un texte truffé de fautes aussi, mais ils sont moins chers.",
  },
  "Contrée": {
    scene: "Parti chercher du pain, il revient deux heures plus tard, comme d'une contrée lointaine. Il a oublié le pain.",
    origine: "Du latin populaire « contrata », le pays qui s'étend en face de soi. L'anglais « country » vient de « contrée ».",
  },
  "Oblique": {
    scene: "Le soir, les rayons obliques du soleil entrent par la fenêtre et montrent toute la poussière qu'on croyait avoir enlevée.",
    origine: "Du latin « obliquus », qui va de côté. « Bifurquer », c'est changer de route ; « obliquer », c'est prendre de biais.",
  },
  "Rameau": {
    scene: "La colombe revient vers l'arche avec un rameau d'olivier. Noé comprend : quelque part, la terre est sèche.",
    origine: "Du latin « ramus », la branche. La « ramure » du cerf est de la même famille : il porte des branches sur la tête.",
  },
  "S'affairer": {
    scene: "Les invités arrivent dans dix minutes. Tout le monde s'affaire, sauf le chat, déjà installé sur le plat.",
    origine: "D'« affaire », lui-même fait de « à faire ». Celui qui s'affaire a toujours quelque chose à faire, ou en a l'air.",
  },
  "Ulcère": {
    scene: "« Toi, tu vas finir par me donner un ulcère ! » crie le patron. Le stagiaire note le mot pour le chercher plus tard.",
    origine: "Du latin « ulcus », la plaie. Être « ulcéré », c'est être profondément blessé, mais sans plaie visible.",
  },
  "Suffocant": {
    scene: "Quarante degrés, et la climatisation en panne : l'air du bus est suffocant. Quelqu'un ouvre un camembert.",
    origine: "Du latin « suffocare », étouffer, formé sur « fauces », la gorge.",
  },
  "Manquement": {
    scene: "Il a mangé une pizza avec des couverts à Naples. Le serveur n'a rien dit, mais ce manquement ne sera pas oublié.",
    origine: "De « manquer », venu de l'italien. C'est manquer à un devoir, à une règle ou à sa parole.",
  },
  "Typographie": {
    scene: "L'avis de décès est imprimé dans une écriture de bande dessinée. Il y a des jours où la typographie compte.",
    origine: "Du grec « tupos », l'empreinte, et « graphein », écrire. Avant l'ordinateur, on composait le texte lettre par lettre, en caractères de plomb.",
  },
  // Série 23 : deuxième version d'une note, reçue le 2026-11-30 (Calvino et Le Malade imaginaire)
  "Imprégner": {
    scene: "Soirée raclette dans un studio. Trois semaines plus tard, les rideaux sont encore imprégnés de fromage.",
    origine: "Du latin « impraegnare », féconder. L'anglais « pregnant », enceinte, est de la même famille : ce qui imprègne remplit de l'intérieur.",
  },
  "Réévocation": {
    scene: "Chaque Noël, on a droit à la réévocation de la dinde brûlée de 1998. Chaque année, elle est un peu plus noire.",
    origine: "De « re- » et « évocation », du latin « vocare », appeler. On appelle le souvenir, et il revient.",
  },
  "Surajouter": {
    scene: "La pizza a déjà quatre fromages. Il surajoute du chèvre, « pour l'équilibre ».",
    origine: "De « sur- » et « ajouter ». Le préfixe prévient : c'était déjà bien assez.",
  },
  "Radoter": {
    scene: "« Je vous ai raconté la fois où j'ai croisé Johnny ? » Toute la table répond la fin de l'histoire avant lui.",
    origine: "De l'ancien français « redoter ». Vers 1180, « radoté » se disait de quelqu'un de fou ou retombé en enfance. Le sens de « rabâcher » est plus récent.",
  },
  "Cosmique": {
    scene: "Allongés dans l'herbe, ils regardent les étoiles et se sentent tout petits. Puis un moustique les ramène à une échelle moins cosmique.",
    origine: "Du grec « kosmos », l'ordre, la parure, puis le monde. « Cosmétique » est de la même famille : d'un côté la voûte céleste, de l'autre le rouge à lèvres.",
  },
  "Hors-sol": {
    scene: "Ces tomates ont poussé hors-sol, les racines dans l'eau. Le chef qui prévoit une réunion un dimanche à six heures, lui, pense hors-sol.",
    origine: "De « hors » et « sol ». C'est d'abord une façon de cultiver, devenue une image : on n'a plus les pieds sur terre.",
  },
  "Broyer du noir": {
    scene: "Dimanche, dix-huit heures, il pleut et le frigo est vide. Il broie du noir. Un ami sonne avec des crêpes, et le noir pâlit.",
    origine: "On rapproche souvent l'expression des peintres, qui broyaient leurs couleurs, dont le noir. C'est une belle image, mais son origine exacte reste incertaine.",
  },
  "Golem": {
    scene: "À Prague, raconte-t-on, un rabbin façonne un géant d'argile et lui donne vie pour protéger les siens. Mais la créature finit par lui échapper.",
    origine: "De l'hébreu « golem », la masse informe. Dans certaines versions, le mot « emet », vérité, l'anime ; si l'on efface la première lettre, il reste « met », mort.",
  },
  "Figer": {
    scene: "« Qui a cassé le vase ? » La sauce fige dans les assiettes, et les trois enfants sur leurs chaises.",
    origine: "Origine discutée, mais toujours du côté du foie : pour certains, figer, c'était prendre l'aspect du foie.",
  },
  "Nivellement": {
    scene: "L'étagère penche à gauche. Il scie un pied à droite, puis un à gauche. À la fin du nivellement, elle touche le sol.",
    origine: "De « niveau », qui s'écrivait autrefois « nivel ». On parle de « nivellement par le bas » quand on rend égal en abaissant les meilleurs, au lieu d'élever les autres.",
  },
  "Trait d'esprit": {
    scene: "La réplique parfaite lui vient enfin, dans l'escalier, dix minutes après la dispute. C'était un très beau trait d'esprit, mais il n'y a plus personne.",
    origine: "Un « trait », c'était aussi une flèche : une bonne repartie part vite et vise juste. Celle qui arrive trop tard s'appelle l'« esprit de l'escalier ».",
  },
  "Hôte": {
    scene: "« L'hôte a cassé un verre. » Celui qui reçoit, ou celui qui est reçu ? Le verre, lui, est bien cassé.",
    origine: "Du latin « hospes », qui avait déjà les deux sens. « Hôpital », « hôtel » et « hospitalité » sont de la même famille. Au féminin, « hôtesse » reçoit, « hôte » est reçue.",
  },
  "Sensualité": {
    scene: "Elle mord dans une pêche mûre, les yeux fermés, et le jus coule jusqu'au coude. La sensualité peut commencer par un fruit.",
    origine: "Du latin « sensus », le sens, comme « sensation » et « sensible ».",
  },
  "Thermoélectrique": {
    scene: "Très loin du Soleil, les sondes Voyager tirent leur courant d'un générateur thermoélectrique, grâce à la chaleur du plutonium.",
    origine: "Du grec « thermos », chaud, et « êlektron », l'ambre : frotté, l'ambre attire de petits objets. C'est de là que vient le mot « électricité ».",
  },
  "Monarque": {
    scene: "Le chat traverse le salon comme un monarque dans son palais. Ses sujets s'écartent et lui ouvrent la porte. Il n'a plus envie de sortir.",
    origine: "Du grec « monos », seul, et d'un mot qui voulait dire « chef ». C'est aussi un papillon orange et noir d'Amérique, célèbre pour ses longues migrations.",
  },
  "Ardeur": {
    scene: "Le 2 janvier, il s'entraîne avec ardeur. Le 15, son tapis de course sert à faire sécher le linge.",
    origine: "Du latin « ardere », brûler. On a longtemps parlé de « l'ardeur du soleil » : l'ardeur est un feu avant d'être un élan.",
  },
  "Insinuatif": {
    scene: "Dans Le Malade imaginaire, Argan relit sa note : il a payé un « petit clystère insinuatif ». Un lavement, oui, mais avec des manières.",
    origine: "Du latin « insinuare », faire entrer doucement, formé sur « sinus », le pli. Une insinuation se glisse de la même façon dans une phrase.",
  },
  "Hépatique": {
    scene: "Argan a pris un julep hépatique, qu'on lui a vendu pour dormir. Ce qui l'empêche de dormir, c'est plutôt la facture.",
    origine: "Du grec « hêpar », le foie, d'où vient aussi « hépatite ». Une petite plante porte ce nom : ses feuilles rappellent la forme du foie.",
  },
  "Être bien aise": {
    scene: "« Je suis bien aise de vous voir ! » dit-il à sa voisine. Il a perdu ses clés, et elle garde le double.",
    origine: "De la même famille que « à l'aise » et « malaise ». Dans La Cigale et la Fourmi, la Fourmi l'emploie juste avant d'envoyer la Cigale danser.",
  },
  "Tout son soûl": {
    scene: "Premier jour des vacances : pas de réveil. Elle dort tout son soûl, jusqu'à ce que le voisin sorte sa tondeuse.",
    origine: "Du latin « satullus », rassasié. Être soûl, c'était d'abord avoir assez mangé ; le sens d'« ivre » est venu ensuite.",
  },
  // Série 24 : note du 2026-12-02
  "Déconfit": {
    scene: "Il avait juré qu'il connaissait un raccourci. Une heure plus tard, devant le même rond-point, il arbore une mine déconfite.",
    origine: "De « confit », avec le préfixe « dé- ». Le confit de canard, lui, reste de bonne humeur.",
  },
  "Se braquer": {
    scene: "Au premier « tu sais, ta sauce manque un peu de sel », il se braque : bras croisés, plus un mot du repas.",
    origine: "Sans doute d'un mot du latin populaire formé sur « bracchium », le bras. Braquer, c'est d'abord tourner, viser. Celui qui se braque se met en position de défense.",
  },
  "Fibrose": {
    scene: "Sur l'échographie, le médecin montre une zone plus dure, comme une cicatrice à l'intérieur de l'organe : c'est une fibrose.",
    origine: "De « fibre », avec le suffixe médical « -ose », qui désigne une maladie ou un état, comme dans « arthrose ».",
  },
  "Expectorer": {
    scene: "Trois jours de bronchite. Le sirop promet sur la boîte d'aider à expectorer. Tout le bureau a entendu qu'il marchait.",
    origine: "Du latin « expectorare », chasser de la poitrine (« pectus », comme dans « pectoraux »). Pour les Romains, c'était aussi chasser une idée de son cœur.",
  },
  "Comparution": {
    scene: "La convocation arrive : comparution devant le tribunal lundi, à neuf heures. Il relit trois fois la date, puis cherche sa plus belle cravate.",
    origine: "De « comparaître », se présenter devant un juge. Le mot s'emploie depuis le XVᵉ siècle.",
  },
  "Association de malfaiteurs": {
    scene: "Ils n'ont encore rien volé, mais les plans du musée, les cagoules et les horaires des gardiens suffisent aux enquêteurs : association de malfaiteurs.",
    origine: "Du latin « malefactor », celui qui fait le mal. En droit, on peut être puni pour avoir préparé un crime, même s'il n'a jamais eu lieu.",
  },
  "Sous le contrôle de": {
    scene: "« Le Mont-Blanc fait 4 808 mètres, je parle sous ton contrôle », dit-il au guide. Le guide sourit et corrige : la mesure varie d'une année à l'autre.",
    origine: "Le « contrôle », c'était d'abord un registre tenu en double pour vérifier l'original. Parler sous le contrôle de quelqu'un, c'est laisser plus savant que soi vérifier ce qu'on dit.",
  },
  // Série 25 : note du 2026-12-03 (Notre-Dame de Paris, Hugo ; lectures de Jung)
  "Calembredaine": {
    scene: "Selon lui, il est en retard parce qu'un cygne a bloqué le périphérique. Personne ne croit à ses calembredaines, mais tout le monde attend la suivante.",
    origine: "Origine obscure : les dictionnaires hésitent encore. Le mot sonne comme ce qu'il désigne, un bavardage qui roule et s'emmêle.",
  },
  "Nasiller": {
    scene: "Enrhumé, le présentateur nasille la météo : « beau temps sur la Bretagde ». Toute la rédaction pleure de rire.",
    origine: "De « nasal », sur le latin « nasus », le nez. Le même nez se cache dans « naseau ».",
  },
  "Perclus": {
    scene: "Après sa première journée de déménagement, elle se lève perclue de courbatures : même tendre le bras vers le café lui coûte.",
    origine: "Du latin « perclusus », fermé de toutes parts. Les membres perclus sont comme verrouillés.",
  },
  "Tour de Babel": {
    scene: "À l'auberge de jeunesse, on parle italien, coréen, portugais et anglais approximatif autour de la même casserole de pâtes : une vraie tour de Babel.",
    origine: "Dans la Bible, les hommes bâtissent une tour pour atteindre le ciel. Dieu les arrête en mélangeant leurs langues : plus personne ne se comprend. Babel, c'est Babylone.",
  },
  "Pulluler": {
    scene: "On laisse le compost ouvert trois jours en août. Au retour, les moucherons pullulent au-dessus du bac.",
    origine: "Du latin « pullulare », faire des petits, sur « pullus », le petit d'un animal. Le poulet vient de la même famille.",
  },
  "Soupirail": {
    scene: "Par le soupirail de la cave, un rai de lumière tombe sur les bouteilles poussiéreuses. Le chat, lui, l'utilise comme porte.",
    origine: "Du latin « suspiraculum », de « suspirare », respirer. Le soupirail, c'est l'endroit par où la cave soupire.",
  },
  "Clopin-clopant": {
    scene: "Une ampoule au talon, il rentre de la randonnée clopin-clopant, les chaussures à la main.",
    origine: "De « clopiner », marcher en boitant, sur l'ancien « clop », boiteux.",
  },
  "Cahin-caha": {
    scene: "« Et ce mémoire, ça avance ? — Cahin-caha. Trois pages lundi, zéro depuis. »",
    origine: "Sans doute une onomatopée qui imite les cahots d'une charrette. On y a aussi entendu le latin « hinc », d'ici, et « hac », par là.",
  },
  "Croupir": {
    scene: "Son dossier croupit depuis six mois sous une pile, au fond d'un bureau. Personne n'ose y toucher.",
    origine: "De « croupe » : croupir, c'était d'abord rester accroupi, assis sur son derrière, sans bouger. L'eau qui croupit ne bouge plus non plus.",
  },
  "Défroqué": {
    scene: "Le nouveau prof de latin est un moine défroqué. Il connaît tous les psaumes par cœur et joue de la guitare électrique.",
    origine: "De « froc », l'habit du moine. Défroquer, c'est le retirer pour de bon.",
  },
  "Vagissement": {
    scene: "Trois heures du matin, dans la maternité silencieuse : un premier vagissement, et tout le couloir sourit.",
    origine: "Du latin « vagire », crier comme un nouveau-né. Le mot imite déjà le son.",
  },
  "Rabougri": {
    scene: "Sur la crête battue par le vent, les pins sont rabougris, tordus, pas plus hauts qu'un enfant. Ils ont pourtant deux cents ans.",
    origine: "De « rabougrir », formé sur « bougre », pris au sens ancien de chétif, de pauvre diable.",
  },
  "Rechigner": {
    scene: "Il rechigne à vider le lave-vaisselle, soupire, traîne. Puis il le vide en chantant quand on lui promet des crêpes.",
    origine: "D'un mot francique qui voulait dire grimacer. Rechigner, c'était d'abord montrer les dents.",
  },
  "Pourpoint": {
    scene: "Au spectacle de fin d'année, le jeune Roméo étouffe sous son pourpoint de velours, boutonné jusqu'au menton.",
    origine: "De l'ancien verbe « pourpoindre », piquer de part en part. Le pourpoint était un vêtement matelassé et piqué, porté parfois sous l'armure.",
  },
  "Guenilles": {
    scene: "Pour le bal costumé, elle s'est déguisée en naufragée : guenilles déchirées, coquillages dans les cheveux, et un vrai crabe en plastique.",
    origine: "Origine discutée, sans doute un mot des patois de l'ouest de la France. Le mot s'emploie surtout au pluriel.",
  },
  "Futaille": {
    scene: "Dans le chai, les futailles s'alignent dans la pénombre. Le vigneron tape dessus du doigt : au son, il sait lesquelles sont pleines.",
    origine: "De « fût », le tonneau, venu du latin « fustis », le bâton, puis le bois.",
  },
  "Capon": {
    scene: "« T'es pas cap de sauter du plongeoir ! Capon, va ! » Il saute, évidemment.",
    origine: "Un mot de l'argot ancien. Il a d'abord désigné un tricheur aux cartes, puis un poltron.",
  },
  "Matagraboliser": {
    scene: "Elle passe la nuit à matagraboliser sur une grille de sudoku, recommence trois fois, et découvre au matin qu'il manquait une page.",
    origine: "Un mot inventé par Rabelais au XVIᵉ siècle. Hugo le reprend dans Notre-Dame de Paris. On croit y entendre « grabeler », éplucher dans les moindres détails.",
  },
  "Suppôt": {
    scene: "Sa grand-mère le traite de suppôt de Satan parce qu'il met du ketchup sur les pâtes. Il assume.",
    origine: "Du latin « suppositus », placé dessous. Le suppôt était d'abord un subordonné, un agent ; avec Satan, il est devenu un complice.",
  },
  "Aviné": {
    scene: "Vers deux heures, une voix avinée entonne La Marseillaise sous les fenêtres, en oubliant un couplet sur deux.",
    origine: "De « vin ». Aviner une barrique, c'est l'imbiber de vin avant de la remplir ; l'homme aviné en est imbibé lui aussi.",
  },
  "Hébété": {
    scene: "Il ressort de l'examen hébété, les yeux dans le vide, incapable de dire ce qu'il a répondu à la question 3.",
    origine: "Du latin « hebetare », émousser, de « hebes », émoussé. L'esprit hébété est comme une lame qui ne coupe plus.",
  },
  "Clepsydre": {
    scene: "Au musée, une clepsydre grecque : un vase percé d'un petit trou. Au tribunal d'Athènes, chaque orateur parlait le temps que l'eau mettait à s'écouler.",
    origine: "Du grec « klepsudra », de « kleptein », voler, et « hudôr », l'eau : l'horloge qui vole l'eau. Le kleptomane vole lui aussi.",
  },
  "Distique": {
    scene: "Chez Hugo, un tabouret bancal boite comme un distique de Martial : un pied plus long que l'autre, comme ses deux vers de six et cinq pieds.",
    origine: "Du grec « distikhon », de « di- », deux, et « stikhos », la ligne, le vers.",
  },
  "Faux-fuyant": {
    scene: "« Tu as fini le rapport ? — Disons qu'il est en cours de maturation. » Encore un faux-fuyant.",
    origine: "D'abord un sentier détourné dans les bois, par où l'on pouvait s'échapper sans être vu.",
  },
  "Pomme d'api": {
    scene: "Après la luge, la petite rentre avec des joues rouges comme des pommes d'api et réclame un chocolat chaud.",
    origine: "Du latin « malum appianum », la pomme d'Appius, d'après un Romain qui l'aurait obtenue par greffe.",
  },
  "Luron": {
    scene: "Au mariage, l'oncle joyeux luron a lancé la chenille, puis la danse des canards, puis un discours que personne n'avait demandé.",
    origine: "Sans doute d'un refrain de chanson, « lure, lure », comme les « lon lon la » des chansons populaires.",
  },
  "Cervoise": {
    scene: "À la fête médiévale du village, on sert la cervoise dans des chopes en terre. Elle a un goût de pain un peu amer.",
    origine: "Du latin « cervesia », lui-même emprunté au gaulois. L'espagnol « cerveza » en descend directement.",
  },
  "Clef de voûte": {
    scene: "Le gardien n'a pas l'air de grand-chose, mais sans lui, l'équipe s'effondre. C'est la clef de voûte de la défense.",
    origine: "Dans une voûte, la pierre du sommet est posée en dernier : elle bloque toutes les autres. Retirez-la, tout tombe.",
  },
  "Se le tenir pour dit": {
    scene: "Le chat a sauté sur la plaque encore chaude une seule fois. Il se l'est tenu pour dit.",
    origine: "Ici, « tenir » veut dire considérer : on tient la chose pour dite, une fois pour toutes, sans qu'on ait à la répéter.",
  },
  "Tabellion": {
    scene: "« Nous voilà chez le tabellion », dit-il en poussant la porte du notaire, ravi de son vieux mot. Le notaire, moins.",
    origine: "Du latin « tabellio », de « tabella », la tablette où l'on écrivait les actes.",
  },
  "Cognée": {
    scene: "Après le troisième refus, il a voulu jeter le manche après la cognée. Le quatrième éditeur a dit oui.",
    origine: "Du latin « cuneata », en forme de coin (« cuneus »). Le même coin se cache dans le mot « cunéiforme ».",
  },
  "Scolastique": {
    scene: "Ils débattent depuis une heure pour savoir si un hot-dog est un sandwich. Une dispute digne de la scolastique.",
    origine: "Du latin « scholasticus », de « schola », l'école. Au départ, le grec « skholê » voulait dire le loisir : le temps libre pour étudier.",
  },
  "Volute": {
    scene: "Sur la terrasse, il regarde monter les volutes de vapeur de son thé, et oublie complètement de le boire.",
    origine: "De l'italien « voluta », sur le latin « volvere », rouler, enrouler. Le « volume » aussi : chez les Romains, un livre était un rouleau.",
  },
  "Replet": {
    scene: "Le chat de la boulangère, replet et satisfait, dort sur le sac de farine. On devine où passent les croissants ratés.",
    origine: "Du latin « repletus », rempli. Le même mot a donné « réplétion », l'état de qui a trop mangé.",
  },
  "Patenté": {
    scene: "C'est un râleur patenté : il se plaint de la pluie, puis du soleil, puis qu'il n'y a plus de quoi se plaindre.",
    origine: "De « patente », la lettre royale qui donnait officiellement un droit. Être patenté, c'était être autorisé ; puis, par ironie, reconnu de tous.",
  },
  "Dépareillé": {
    scene: "Dans le placard de la colocation : douze tasses, toutes dépareillées, et pas une seule soucoupe.",
    origine: "De « pareil », avec le préfixe « dé- ». Ce qui est dépareillé a perdu son semblable.",
  },
  "Avenant": {
    scene: "Le serveur est si avenant qu'on reste pour le dessert. Le lendemain, l'assurance envoie un avenant au contrat : bien moins aimable.",
    origine: "De l'ancien verbe « avenir », convenir, arriver. Ce qui est avenant nous convient ; l'avenant d'un contrat vient s'ajouter à ce qui existait.",
  },
  "Alluvion": {
    scene: "Après la crue, le jardin au bord de la rivière est couvert d'une boue grise. Le jardinier se réjouit : ces alluvions sont un engrais gratuit.",
    origine: "Du latin « alluvio », l'inondation, de « alluere », baigner. Le Nil a nourri l'Égypte de ses alluvions pendant des millénaires.",
  },
  "Filandreux": {
    scene: "Le céleri est filandreux, mais moins que le discours du directeur : quarante minutes, trois digressions, pas de conclusion.",
    origine: "De « filandre », les fibres, les fils. Un discours filandreux s'étire comme un fil qu'on ne finit pas de dérouler.",
  },
  "Hypostasier": {
    scene: "« Le Marché a décidé », dit le journaliste. Le marché n'est pas une personne qui décide : il l'hypostasie.",
    origine: "Du grec « hupostasis », ce qui se tient dessous, la substance. Hypostasier, c'est donner un corps à une idée.",
  },
  "Noumène": {
    scene: "Tu vois cette pomme rouge, tu la sens, tu la goûtes. Mais la pomme en elle-même, sans tes yeux ni ta langue ? Pour Kant, c'est le noumène : on ne peut pas la connaître.",
    origine: "Du grec « nooumenon », ce qui est pensé, de « noein », penser. Il s'oppose au « phénomène », ce qui apparaît.",
  },
  "Atterrant": {
    scene: "Il a confondu la date du mariage de son frère avec un dimanche de match. Le résultat est atterrant : il est arrivé au dessert, en maillot.",
    origine: "De « atterrer », jeter à terre. Une nouvelle atterrante vous met au sol.",
  },
  "En faire accroire": {
    scene: "« Ce vase est de l'époque Ming, garanti. » Le brocanteur essaie de lui en faire accroire, mais l'étiquette « Made in 2019 » dépasse encore.",
    origine: "De l'ancien verbe « accroire », croire, qui ne survit plus que dans cette expression : « faire accroire », c'est faire croire.",
  },
  "Mortifier": {
    scene: "Sa sœur lit à voix haute, au dîner de famille, son journal intime de ses treize ans. Il est mortifié.",
    origine: "Du latin « mortificare », faire mourir. Les religieux mortifiaient leur chair par le jeûne ; on mortifie aujourd'hui l'amour-propre.",
  },
  "Empirisme": {
    scene: "Pas de recette, pas de balance : sa grand-mère fait ses gâteaux par pur empirisme. Une poignée de ceci, un « ça se voit » de cela. Et c'est parfait.",
    origine: "Du grec « empeiria », l'expérience. Dans la Grèce antique, des médecins « empiriques » soignaient d'après ce qu'ils avaient vu marcher, pas d'après des théories.",
  },
  "Rogue": {
    scene: "Le vigile répond d'un ton rogue, sans lever les yeux : « C'est fermé. » Il est 17 h 58.",
    origine: "Sans doute de l'ancien scandinave « hrókr », arrogant, apporté par les Vikings en Normandie.",
  },
  "Il sied": {
    scene: "« Comme il sied à un jour de fête », dit-il en sortant le service en porcelaine. Puis il sert des chips dedans.",
    origine: "Du verbe « seoir », du latin « sedere », être assis. Ce qui sied va bien, comme un habit bien assis sur les épaules. « Séant » et « bienséance » sont de la même famille.",
  },
  "Genius loci": {
    scene: "Ce petit café a changé trois fois de propriétaire, mais garde le même charme. Il doit avoir son genius loci.",
    origine: "Du latin : le génie du lieu. Pour les Romains, chaque endroit avait son esprit protecteur, souvent peint sous la forme d'un serpent.",
  },
  "Nervus rerum": {
    scene: "Le projet de festival est génial, l'équipe est motivée. Reste le nervus rerum : qui paie les toilettes sèches ?",
    origine: "Du latin : le nerf des choses. Cicéron disait déjà que l'argent sans limite est le nerf de la guerre.",
  },
  "Radicelle": {
    scene: "En dépotant le basilic, on découvre une pelote de radicelles blanches, fines comme des cheveux, qui ont pris toute la place.",
    origine: "Du latin « radicella », la petite racine, diminutif de « radix ». Le radis et le radical sont de la même famille.",
  },
  // Série 26 : note du 2026-12-03 (vidéo sur le « paradoxe du larp »)
  "Larper": {
    scene: "Il ne court pas encore le marathon, mais il se lève à six heures, mange comme un athlète et parle de « sa » course. Ses amis disent qu'il larpe. Lui répond : « Je m'entraîne à être celui qui la finira. » C'est le paradoxe du larp.",
    origine: "De l'anglais « LARP », Live Action Role-Playing : le jeu de rôle grandeur nature, en costume. Sur Internet, larper, c'est jouer un personnage qu'on n'est pas. L'idée rejoint le vieux conseil « fake it till you make it » et la prophétie autoréalisatrice.",
  },
  // Série 27 : note du 2026-12-04
  "Couac": {
    scene: "Le discours du témoin était parfait, jusqu'au petit couac : il s'est trompé de prénom pour la mariée. Silence, puis fou rire général.",
    origine: "Une onomatopée qui imite le cri du canard. Au XVIIᵉ siècle, on l'a dit de la clarinette ou du hautbois qui lâche une note fausse.",
  },
  "Corrosif": {
    scene: "Son humour corrosif fait rire toute la table, sauf la personne visée, qui rit un peu jaune.",
    origine: "Du latin « corrodere », ronger de toutes parts (« rodere », ronger, comme les rongeurs). L'acide corrosif ronge le métal ; la remarque corrosive, l'amour-propre.",
  },
  "Comorbidité": {
    scene: "Sur le dossier médical : diabète, hypertension. « Ce sont des comorbidités, explique la médecin, il faudra surveiller les deux en même temps. »",
    origine: "Du latin « cum », avec, et « morbidus », malade (de « morbus », la maladie). Le mot vient de l'anglais médical des années 1970.",
  },
  "Gérontologie": {
    scene: "Elle a quitté la pédiatrie pour la gérontologie : « Avec les enfants, je racontais les histoires. Ici, c'est eux qui me les racontent. »",
    origine: "Du grec « gerôn », le vieillard, et « logos », l'étude. Le même vieillard se cache dans « gériatrie ».",
  },
  "Dévoiement": {
    scene: "La fête des voisins devait rapprocher l'immeuble. Elle est devenue un concours de barbecue avec classement : un vrai dévoiement de l'idée de départ.",
    origine: "De « dévoyer », sortir de la voie (« voie », du latin « via »). Le dévoiement, c'est prendre le mauvais chemin, au sens propre puis au figuré.",
  },
  "Puîné": {
    scene: "L'aînée a hérité de la maison, le puîné du vieux vélo et de la collection de timbres. Il a toujours trouvé que c'était le meilleur lot.",
    origine: "De « puis né », né après. Son contraire, « aîné », vient de « ains né », né avant.",
  },
  "Rudiment": {
    scene: "Après trois cours de guitare, il connaît les rudiments : trois accords, et une chanson qu'il joue à toutes les soirées.",
    origine: "Du latin « rudimentum », le premier apprentissage, de « rudis », brut, pas encore dégrossi. C'est la famille de « rude ».",
  },
  "Échancrer": {
    scene: "Elle a échancré le col de son vieux t-shirt aux ciseaux. Il est devenu son préféré.",
    origine: "De « chancre », la plaie qui ronge. Ce qui est échancré semble avoir été grignoté sur le bord.",
  },
  "Immémorial": {
    scene: "Depuis des temps immémoriaux, la famille se dispute sur la même question : la galette des rois, frangipane ou brioche ?",
    origine: "Du latin « immemorialis », dont on n'a plus la mémoire. Les juristes parlaient d'un usage immémorial : si ancien que personne ne se souvient du début.",
  },
  "Inextricable": {
    scene: "Les câbles derrière la télé forment un nœud inextricable. Personne ne sait plus lequel alimente la box.",
    origine: "Du latin « inextricabilis », dont on ne peut se dépêtrer, de « tricae », les embarras, les bagatelles. « Intrigue » est de la même famille.",
  },
  "Diamétralement": {
    scene: "Elle se lève à cinq heures pour courir, lui se couche à cinq heures après ses jeux vidéo. Des rythmes diamétralement opposés, et pourtant ils s'entendent à merveille.",
    origine: "De « diamètre », du grec « dia », à travers, et « metron », la mesure. Deux points diamétralement opposés sont aux deux bouts du diamètre d'un cercle.",
  },
  "Redorer son blason": {
    scene: "Après trois défaites, le club redore son blason en battant le premier du championnat. Le soir, toute la ville klaxonne.",
    origine: "Le blason, ce sont les armoiries d'une famille noble. Un noble ruiné épousait parfois une riche héritière pour redorer son blason.",
  },
  "Avoir le vent en poupe": {
    scene: "Son petit food-truck a le vent en poupe : la file d'attente fait le tour de la place, et il ouvre un deuxième camion en mai.",
    origine: "La poupe, c'est l'arrière du navire (du latin « puppis »). Quand le vent souffle de l'arrière, il pousse le bateau sans effort.",
  },
  "Campanile": {
    scene: "Sur la place Saint-Marc, à Venise, on monte au sommet du campanile pour voir toute la lagune. Les pigeons, eux, y vont gratuitement.",
    origine: "De l'italien « campanile », sur « campana », la cloche. La cloche latine devrait son nom à la Campanie, région réputée, dit-on, pour son bronze.",
  },
  "Futaie": {
    scene: "Dans la vieille futaie de chênes, la lumière tombe d'en haut comme dans une cathédrale. On y parle à voix basse sans savoir pourquoi.",
    origine: "De « fût », le tronc de l'arbre. Une futaie est une forêt aux grands troncs droits, qu'on laisse vieillir longtemps.",
  },
  "Étriqué": {
    scene: "Sa veste de mariage, achetée il y a dix ans, est désormais un peu étriquée : il ne lève plus les bras de toute la soirée.",
    origine: "Sans doute du néerlandais « strijken », lisser, étirer. À force d'être étiré, le tissu devient trop étroit.",
  },
  "Montueux": {
    scene: "Le parcours du vélo est annoncé « légèrement montueux ». Au quatrième col, plus personne ne croit au mot « légèrement ».",
    origine: "Du latin « montuosus », plein de montagnes, de « mons », le mont.",
  },
  "Moussu": {
    scene: "Au fond du jardin, un vieux banc moussu où personne ne s'assoit plus, sauf le chat, qui le trouve très confortable.",
    origine: "De « mousse », la petite plante verte. « Pierre qui roule n'amasse pas mousse » : celle du banc ne roule plus depuis longtemps.",
  },
  "Crénelé": {
    scene: "Sur la plage, les enfants bâtissent un château crénelé. La marée l'attaque comme une armée, créneau après créneau.",
    origine: "De « créneau », lui-même de l'ancien « cren », l'entaille. Le créneau du parking vient de là : une entaille dans la file de voitures.",
  },
  "Herse": {
    scene: "Au château fort, le guide fait descendre la herse dans un grand bruit de chaînes. Les enfants reculent tous en même temps.",
    origine: "Du latin « hirpex », le râteau à grosses dents. La grille du château ressemble à cet outil retourné.",
  },
  "Mâchicoulis": {
    scene: "En levant les yeux sous la porte du château, on voit les mâchicoulis : de là-haut, les défenseurs lâchaient pierres et projectiles sur les assaillants.",
    origine: "Origine discutée. On y entend souvent « mâcher », au sens d'écraser, et « couler » : ce qu'on y laissait tomber écrasait l'ennemi.",
  },
  "Échanson": {
    scene: "Au repas de famille, l'oncle s'est nommé échanson : il fait le tour de la table avec la carafe, et oublie de se servir.",
    origine: "D'un mot francique qui voulait dire celui qui verse à boire. L'allemand « schenken », verser, offrir, est de la même famille.",
  },
  "Appareiller": {
    scene: "À l'aube, le voilier appareille. Sur le quai, il ne reste qu'un chien qui aboie et un sac de croissants oublié.",
    origine: "De « pareil » : appareiller, c'est d'abord préparer, mettre en état. Le navire appareille quand tout est prêt pour partir.",
  },
  "Sépale": {
    scene: "Sur la rose fanée, les pétales sont tombés. Restent les sépales, petites feuilles vertes qui protégeaient le bouton.",
    origine: "Mot créé à la fin du XVIIIᵉ siècle par un botaniste, sur le modèle de « pétale ».",
  },
  "Tumulus": {
    scene: "Au milieu du champ de maïs, une butte couverte d'herbe que le tracteur contourne depuis toujours. C'est un tumulus de plus de quatre mille ans.",
    origine: "Du latin « tumulus », le tertre, de « tumere », s'enfler. La tumeur vient de la même famille.",
  },
  "Radiolaire": {
    scene: "Au microscope, une goutte d'eau de mer révèle un radiolaire : une minuscule étoile de verre, ciselée comme un bijou.",
    origine: "Du latin « radiolus », le petit rayon. Le biologiste Ernst Haeckel en a dessiné des centaines, d'une beauté presque irréelle.",
  },
  "Sporadique": {
    scene: "Le wifi du train est sporadique : trois minutes de connexion, puis un tunnel, puis plus rien.",
    origine: "Du grec « sporadikos », dispersé, de « speirein », semer. Les îles Sporades sont « semées » dans la mer Égée, et la spore est une semence.",
  },
  "Révolu": {
    scene: "Elle retrouve un vieux téléphone à clapet dans un tiroir. Le temps où l'on composait un SMS en appuyant trois fois sur la même touche est révolu.",
    origine: "Du latin « revolutus », qui a fait un tour complet. Un temps révolu a bouclé son cercle.",
  },
  "Lusus naturae": {
    scene: "Au cabinet de curiosités, un trèfle à sept feuilles et une carotte en forme de main : des lusus naturae, des jeux de la nature.",
    origine: "Du latin : le jeu de la nature. Les savants d'autrefois appelaient ainsi les bizarreries qu'ils ne savaient pas expliquer.",
  },
  "Insondable": {
    scene: "Pourquoi le chat préfère-t-il le carton à son panier à quarante euros ? Mystère insondable.",
    origine: "De « sonder », mesurer la profondeur de l'eau avec une sonde, un poids au bout d'une corde. Ce qui est insondable n'a pas de fond.",
  },
  "Débâcle": {
    scene: "Cinq à zéro à la mi-temps. Dans les tribunes, plus personne ne chante : c'est la débâcle.",
    origine: "De « débâcler », débloquer, ouvrir ce qui était barré. La débâcle, c'est d'abord la glace d'un fleuve qui se brise et part d'un coup au printemps.",
  },
  "Expressis verbis": {
    scene: "« Tu ne m'as jamais dit que tu étais allergique aux noix ! — Pas expressis verbis, mais je recrache tous les gâteaux aux noix depuis dix ans. »",
    origine: "Du latin : en mots exprès. C'est le contraire du sous-entendu.",
  },
  "Estudiantin": {
    scene: "Coloc à six, pâtes au beurre le jeudi et révisions à trois heures du matin : la vie estudiantine dans toute sa splendeur.",
    origine: "De l'espagnol « estudiantina », la troupe d'étudiants qui jouaient de la musique dans les rues.",
  },
  "Désavouer": {
    scene: "Le ministre désavoue son conseiller : « Je n'ai jamais validé ce tweet. » Le conseiller, lui, garde les captures d'écran.",
    origine: "De « avouer », au sens ancien de reconnaître : le vassal avouait son seigneur. Désavouer, c'est refuser de reconnaître comme sien.",
  },
  "Tomber de Charybde en Scylla": {
    scene: "Pour éviter les bouchons, il prend la petite route. Elle est fermée pour travaux, et la déviation repasse par l'autoroute. Il est tombé de Charybde en Scylla.",
    origine: "Dans l'Odyssée, Ulysse doit passer un détroit entre deux dangers : Charybde, un tourbillon qui avale les navires, et Scylla, un monstre à six têtes. Fuir l'un, c'est s'approcher de l'autre.",
  },
  "Patristique": {
    scene: "À la bibliothèque, tout un rayon de patristique : saint Augustin, saint Jérôme, des volumes épais comme des pavés.",
    origine: "Du latin « pater », le père. Les « Pères de l'Église » sont les premiers grands penseurs chrétiens, des premiers siècles.",
  },
  "Propédeutique": {
    scene: "Son grand-père se souvient de la « propé », l'année qu'on passait avant d'entrer vraiment en faculté. « Le tri se faisait là », dit-il.",
    origine: "Du grec « pro », avant, et « paideuein », enseigner (la même famille que « pédagogie »). C'est l'enseignement d'avant l'enseignement.",
  },
  "Amorphe": {
    scene: "Lundi, huit heures, premier cours. La classe est amorphe : vingt-cinq regards fixés dans le vide, et un bâillement contagieux.",
    origine: "Du grec « a- », sans, et « morphê », la forme. On le retrouve dans « métamorphose », le changement de forme.",
  },
  "Décontenancé": {
    scene: "Il avait préparé toutes les réponses pour l'entretien, sauf une : « Quel animal seriez-vous ? » Décontenancé, il a répondu « un lundi ».",
    origine: "De « contenance », la manière de se tenir. Celui qui est décontenancé ne sait plus comment se tenir.",
  },
  "Licou": {
    scene: "Au centre équestre, la monitrice montre comment passer le licou. Le poney, lui, préfère mâchonner sa manche.",
    origine: "De « lier » et de l'ancien « col », le cou : le lien du cou.",
  },
  "Persona non grata": {
    scene: "Depuis qu'il a raconté la fin de la série à tout le monde, il est persona non grata au club de visionnage du jeudi.",
    origine: "Du latin : personne qui n'est pas agréée. En diplomatie, un pays peut déclarer un diplomate étranger persona non grata ; il doit alors partir.",
  },
  "Supercherie": {
    scene: "La photo du monstre du loch Ness a fait le tour du monde pendant soixante ans. C'était une supercherie : un sous-marin jouet coiffé d'une tête sculptée.",
    origine: "De l'italien « soperchieria », l'excès, l'abus, de « soperchio », ce qui dépasse. La supercherie dépasse les bornes de l'honnêteté.",
  },
  "Véracité": {
    scene: "Il jure avoir croisé une star au supermarché. Personne ne doute de la véracité de l'histoire, jusqu'à ce qu'il montre la photo floue d'un sosie.",
    origine: "Du latin « verax », qui dit vrai, de « verus », vrai. C'est la même famille que « vérité » et « véridique ».",
  },
  "Prémonitoire": {
    scene: "Elle rêve qu'elle rate son train. Le lendemain, elle le rate vraiment. Rêve prémonitoire, ou réveil réglé trop tard ?",
    origine: "Du latin « praemonere », avertir d'avance, de « monere », avertir. Le moniteur aussi avertit et conseille.",
  },
  "Oripeaux": {
    scene: "Au grenier, la vieille malle de théâtre : capes de velours râpé, couronnes en carton, oripeaux d'un royaume de fin d'année.",
    origine: "De « or » et « peau » : l'oripeau était une fine lame de laiton qui imitait l'or. Tout ce qui brille n'est pas or.",
  },
  "Conciliabule": {
    scene: "Dans un coin de la cour, trois enfants tiennent un conciliabule. Le lendemain, la maîtresse trouve une grenouille dans son tiroir.",
    origine: "Du latin « conciliabulum », le lieu de réunion, de « concilium », l'assemblée. L'Église l'a d'abord dit des réunions de dissidents.",
  },
  "Inactuel": {
    scene: "Écrire des lettres à la plume, à l'époque des messages vocaux : c'est son petit plaisir inactuel.",
    origine: "Nietzsche a intitulé un de ses livres « Considérations inactuelles » : penser à contre-courant de son époque, pour mieux la voir.",
  },
  // Série 28 : note du 2026-12-04 (Notre-Dame de Paris, Hugo ; lectures de Jung)
  "État second": {
    scene: "Après sa nuit blanche de révisions, elle passe l'examen dans un état second. À la sortie, elle ne se souvient plus d'avoir écrit trois pages.",
    origine: "Au XIXᵉ siècle, le médecin bordelais Eugène Azam décrit une patiente qui vivait par moments comme une autre personne. Il appelle cela sa « condition seconde ».",
  },
  "Ses pairs": {
    scene: "Le prix du public lui fait plaisir, mais c'est le prix décerné par ses pairs, les autres cuisiniers, qu'il a encadré au-dessus du four.",
    origine: "Du latin « par », égal. On le retrouve dans « hors pair », sans égal, « au pair », et les « pairs de France », égaux entre eux auprès du roi.",
  },
  "Produit en croix": {
    scene: "La recette est pour 4, ils sont 7. Elle sort un crayon : 250 grammes de farine fois 7, divisé par 4. Le produit en croix sauve le gâteau.",
    origine: "On écrit les quatre nombres en tableau, et l'on multiplie en diagonale : les deux flèches dessinent une croix.",
  },
  "Chartreuse": {
    scene: "En montant vers le monastère, le guide précise que les moines ne parlent presque jamais. Ils fabriquent pourtant, depuis des siècles, une liqueur verte au secret bien gardé.",
    origine: "De la Grande Chartreuse, le monastère fondé par saint Bruno en 1084 dans le massif de la Chartreuse, près de Grenoble. Les moines y sont des chartreux.",
  },
  "Damasquiné": {
    scene: "Au musée, une épée damasquinée : des arabesques d'or courent sur la lame d'acier, aussi fines qu'un dessin à la plume.",
    origine: "De Damas, en Syrie, ville célèbre pour ses artisans qui incrustaient l'or et l'argent dans le métal. Le damas, le tissu, vient de la même ville.",
  },
  "Encoignure": {
    scene: "Le chat a choisi son royaume : l'encoignure entre le radiateur et la bibliothèque. Personne n'a le droit d'y poser un carton.",
    origine: "De « coin ». L'encoignure, c'est le coin vu de l'intérieur, là où les deux murs se rejoignent.",
  },
  "Tiare": {
    scene: "Pour ses vingt ans, elle porte une tiare en plastique doré toute la soirée. Elle refuse de l'enlever, même pour danser.",
    origine: "Du grec « tiara », la coiffure haute des rois perses. La tiare du pape avait trois couronnes superposées.",
  },
  "Guilloché": {
    scene: "Sur la montre de son grand-père, le cadran guilloché attrape la lumière : des centaines de fines lignes gravées qui forment des vagues.",
    origine: "Peut-être du nom d'un graveur, Guillot, qui aurait inventé l'outil. Les dictionnaires restent prudents.",
  },
  "Soubassement": {
    scene: "En creusant le soubassement de la vieille maison, les ouvriers trouvent une pièce de monnaie de Louis XV et une bouteille vide.",
    origine: "De « sous » et « bas » : ce qui est tout en bas, sous la construction.",
  },
  "Quadrangulaire": {
    scene: "Le cloître est quadrangulaire : quatre galeries autour d'un jardin carré, où les moines marchaient en lisant.",
    origine: "Du latin « quadrangulus », de « quattuor », quatre, et « angulus », l'angle.",
  },
  "Crécelle": {
    scene: "À la fête foraine, un enfant fait tourner sa crécelle sans s'arrêter. Au bout d'une heure, son père en rêve la nuit.",
    origine: "Du latin populaire « crepicella », de « crepitare », crépiter. Au Moyen Âge, les lépreux agitaient une crécelle pour annoncer leur passage.",
  },
  "Trille": {
    scene: "Dans le jardin, un merle lance un trille si long qu'on se demande quand il respire.",
    origine: "De l'italien « trillo », qui imite le son : le mot tremble comme la note.",
  },
  "Strette": {
    scene: "À la fin de la fugue, les voix se bousculent : à peine le thème commencé à droite, il repart à gauche. C'est la strette, et le public retient son souffle.",
    origine: "De l'italien « stretta », le resserrement, l'étreinte. Les entrées du thème se serrent les unes contre les autres.",
  },
  "Tutti": {
    scene: "Le violon solo se tait, le chef lève les bras : tutti ! Tout l'orchestre éclate en même temps, et le bébé du premier rang se réveille.",
    origine: "De l'italien : tous. La musique a emprunté à l'italien une grande partie de son vocabulaire : piano, forte, allegro…",
  },
  "Confrérie": {
    scene: "La confrérie du camembert défile en robe verte et toque blanche. Ils jurent fidélité au fromage, la main sur une boîte en bois.",
    origine: "De « confrère », du latin « frater », le frère. Au Moyen Âge, les confréries réunissaient les gens d'un même métier ou d'une même dévotion.",
  },
  "Tournebroche": {
    scene: "Au restaurant médiéval, le poulet tourne lentement devant les flammes, entraîné par un vieux tournebroche qui grince comme une horloge.",
    origine: "De « tourner » et « broche ». Autrefois, dans certaines cuisines, c'était un petit chien qui le faisait tourner en courant dans une roue.",
  },
  "Ébahissement": {
    scene: "Quand le magicien sort son téléphone de l'œuf qu'elle vient de casser, l'ébahissement se lit sur toute la table.",
    origine: "De « ébahir », sur l'ancien « baer », ouvrir la bouche, comme dans « bayer aux corneilles ». L'ébahi reste bouche bée.",
  },
  "Florin": {
    scene: "Dans le jeu de société, on paie l'auberge en florins. Il a déjà dépensé tous les siens en bière virtuelle.",
    origine: "De l'italien « fiorino », la monnaie de Florence, frappée d'une fleur de lys à partir de 1252.",
  },
  "Plaidoirie": {
    scene: "Pour obtenir un chien, elle prépare une plaidoirie complète : arguments, graphique et promesse écrite de le promener tous les matins.",
    origine: "De « plaider », sur « plaid », l'ancienne assemblée de justice, du latin « placitum », la décision, ce qui a plu au juge.",
  },
  "Cartulaire": {
    scene: "L'historienne déchiffre un cartulaire du XIIᵉ siècle : l'abbaye y a recopié, page après page, ses terres, ses moulins et ses droits.",
    origine: "Du latin médiéval « chartularium », de « charta », la charte, le document. La carte vient de la même famille.",
  },
  "Centurion": {
    scene: "Dans la BD, le centurion romain compte ses légionnaires et en trouve toujours un de moins après le passage des Gaulois.",
    origine: "Du latin « centurio », le chef d'une centurie, une compagnie de cent hommes en principe, souvent quatre-vingts en réalité.",
  },
  "Tonsure": {
    scene: "En perdant ses cheveux au sommet du crâne, il plaisante : « Je me suis fait moine sans le vouloir, j'ai déjà la tonsure. »",
    origine: "Du latin « tonsura », de « tondere », tondre. Les clercs se faisaient raser le haut du crâne en signe d'humilité.",
  },
  "Décrétale": {
    scene: "Dans Notre-Dame de Paris, Frollo a étudié décrétale sur décrétale : des montagnes de lettres papales, apprises comme d'autres apprennent des poèmes.",
    origine: "Du latin « decretalis », de « decretum », la décision. Le décret de nos ministres vient du même mot.",
  },
  "Contusion": {
    scene: "Après sa chute de trottinette, le médecin rassure : pas de fracture, juste une belle contusion, qui passera du violet au jaune en dix jours.",
    origine: "Du latin « contusio », de « contundere », frapper, broyer. Le contondant, l'objet qui frappe sans couper, est de la même famille.",
  },
  "Navrure": {
    scene: "Dans le vieux roman de chevalerie, le chevalier soigne ses navrures avec un onguent, puis remonte à cheval comme si de rien n'était.",
    origine: "De « navrer », qui voulait d'abord dire blesser, percer de coups. Aujourd'hui on est navré pour une broutille ; autrefois, on l'était à l'épée.",
  },
  "Colimaçon": {
    scene: "L'escalier en colimaçon de la tour monte sur deux cents marches. En haut, tout le monde a le vertige, et un peu la nausée.",
    origine: "De « limaçon », le petit escargot. L'escalier en colimaçon tourne comme sa coquille.",
  },
  "Aspérité": {
    scene: "Le grimpeur cherche du bout des doigts la moindre aspérité dans la paroi. Une prise de deux millimètres, et il repart.",
    origine: "Du latin « asperitas », de « asper », rugueux, âpre. « Âpre » et « exaspérer » sont de la même famille.",
  },
  "Rachitique": {
    scene: "Sur le balcon, un basilic rachitique : trois feuilles pâles au bout d'une tige trop longue. Il lui faudrait du soleil, pas des encouragements.",
    origine: "Du grec « rhakhis », la colonne vertébrale. Le rachitisme est une maladie, due au manque de vitamine D, qui déforme les os des enfants.",
  },
  "S'atrophier": {
    scene: "Après six semaines de plâtre, sa jambe gauche s'est atrophiée : on dirait qu'elle appartient à quelqu'un d'autre.",
    origine: "Du grec « atrophia », le manque de nourriture, de « a- », sans, et « trophê », la nourriture. Un muscle mal nourri, ou qu'on n'utilise pas, s'amaigrit.",
  },
  "Espalier": {
    scene: "Contre le mur du potager, les poiriers en espalier étendent leurs branches comme des bras. Les poires y mûrissent au chaud.",
    origine: "De l'italien « spalliera », de « spalla », l'épaule : l'arbre s'appuie contre le mur comme on s'adosse.",
  },
  "Bruissement": {
    scene: "La nuit, dans la tente, un bruissement dans les feuilles. Hérisson ou sanglier ? Personne ne dort plus.",
    origine: "De « bruire », faire un bruit léger et confus. C'est le cousin discret du mot « bruit ».",
  },
  "Cabestan": {
    scene: "Sur le vieux voilier, six marins poussent les barres du cabestan en chantant. L'ancre remonte, couverte d'algues.",
    origine: "Sans doute du provençal « cabestran », de « cabestre », la corde, du latin « capistrum », le licou.",
  },
  "Phosphorescent": {
    scene: "La nuit, en se baignant en Bretagne, chaque mouvement allume des étincelles bleues dans l'eau : du plancton phosphorescent.",
    origine: "Du grec « phôsphoros », qui porte la lumière. Le phosphore a été nommé ainsi parce qu'il luit dans l'obscurité.",
  },
  "Pilotis": {
    scene: "Au bord du lac, les cabanes sur pilotis ont les pieds dans l'eau. Le matin, on pêche depuis sa fenêtre.",
    origine: "De « pilot », le gros pieu. Venise repose sur des millions de pieux de bois enfoncés dans la lagune.",
  },
  "Éperonner": {
    scene: "Éperonnée par les encouragements de la foule, elle double trois coureuses dans la dernière ligne droite.",
    origine: "De « éperon », la pointe fixée au talon du cavalier, d'un mot francique. Le navire de guerre avait aussi son éperon, pour percer la coque ennemie.",
  },
  "Gorgone": {
    scene: "Le matin, avant son café, la cheffe a un regard de gorgone. Toute l'équipe attend la deuxième tasse pour lui parler.",
    origine: "Du grec « Gorgô », la terrible. Les trois Gorgones avaient des serpents pour cheveux ; la plus célèbre, Méduse, changeait en pierre qui la regardait.",
  },
  "Angélus": {
    scene: "Dans le village, l'angélus sonne à midi. Le boulanger lève la tête : c'est l'heure de fermer, et de passer à table.",
    origine: "Du premier mot de la prière latine « Angelus Domini », l'ange du Seigneur. Millet a peint deux paysans qui s'arrêtent de travailler pour la réciter.",
  },
  "Guivre": {
    scene: "Sur le logo d'une vieille marque de voitures italiennes, une guivre couronnée tient un personnage dans sa gueule. Les touristes la prennent pour un dragon.",
    origine: "Du latin « vipera », la vipère. Les blasons du Moyen Âge l'ont dotée d'ailes et d'un air féroce.",
  },
  "Tarasque": {
    scene: "Chaque année, à Tarascon, une grande Tarasque en carton défile dans les rues. Elle fouette la foule de sa queue, et les enfants hurlent de joie.",
    origine: "La légende dit que sainte Marthe a dompté ce monstre qui dévorait les voyageurs au bord du Rhône. La ville de Tarascon lui doit son nom, ou l'inverse.",
  },
  "Morose": {
    scene: "Novembre, pluie, nuit à 17 heures. Toute la ville a l'air morose, sauf le vendeur de marrons chauds.",
    origine: "Du latin « morosus », de mauvaise humeur, de « mos, moris », l'humeur, le caractère.",
  },
  "Matutinal": {
    scene: "Son jogging matutinal la fait sourire jusqu'au soir. Ses voisins, réveillés par la porte, sourient moins.",
    origine: "Du latin « matutinus », du matin, d'après Matuta, la déesse romaine de l'aurore. « Matin » et « matinal » viennent de là.",
  },
  "Rancir": {
    scene: "Le beurre oublié depuis un mois au fond du placard a ranci. L'odeur ouvre la porte avant vous.",
    origine: "Du latin « rancidus », rance. Hugo l'écrit dans Notre-Dame de Paris : à la longue, le meilleur lard rancit.",
  },
  "Béjaune": {
    scene: "Premier jour au journal : il demande où est la photocopieuse couleur pour la radio. Les anciens sourient. C'est un béjaune.",
    origine: "De « bec jaune » : le jeune oiseau a encore le bec jaune. Au Moyen Âge, les nouveaux étudiants s'appelaient des béjaunes, et payaient à boire aux anciens.",
  },
  "Houspiller": {
    scene: "Il rentre à deux heures du matin et se fait houspiller dans l'entrée par sa colocataire, en pyjama et bras croisés.",
    origine: "Sans doute de l'ancien « houssepignier », de « housser », battre, et « pigner », peigner : malmener en tirant les cheveux.",
  },
  "Muid": {
    scene: "Dans Notre-Dame de Paris, des étudiants chahuteurs vont jusqu'à défoncer les muids de vin : des tonneaux de plusieurs centaines de litres.",
    origine: "Du latin « modius », le boisseau, une mesure. Le muid de vin de Paris faisait environ 270 litres.",
  },
  "Contrister": {
    scene: "« Votre départ me contriste », écrit sa vieille voisine sur une carte. Il trouve ce mot d'une élégance folle.",
    origine: "Du latin « contristare », rendre triste, de « tristis », triste.",
  },
  "Licite": {
    scene: "« Est-il licite de manger la dernière part sans demander ? » La question divise la colocation depuis trois ans.",
    origine: "Du latin « licitus », permis, de « licet », il est permis. Son contraire, « illicite », est bien plus employé.",
  },
  "Satiété": {
    scene: "Il a répété la même blague jusqu'à satiété. Au dixième « c'est l'histoire d'un pingouin », plus personne ne rit.",
    origine: "Du latin « satietas », de « satis », assez. C'est la famille de « satisfaire », faire assez.",
  },
  "Présomption": {
    scene: "Le juge le rappelle : tant que la culpabilité n'est pas prouvée, l'accusé bénéficie de la présomption d'innocence.",
    origine: "Du latin « praesumptio », de « praesumere », prendre d'avance. Présumer, c'est juger avant d'avoir toutes les preuves.",
  },
  "Fatum": {
    scene: "Trois pneus crevés sur le même trajet en un mois. Il ne parle plus de malchance, mais de fatum.",
    origine: "Du latin « fatum », ce qui a été dit, de « fari », parler : la parole des dieux, qu'on ne peut pas changer. « Fatal » et « fée » en descendent.",
  },
  "Prémisse": {
    scene: "« Tous les chats aiment le poisson ; Moustache est un chat ; donc Moustache aime le poisson. » Moustache, lui, refuse le poisson : une des prémisses était fausse.",
    origine: "Du latin « praemissa », mise en avant. Les prémisses sont posées avant la conclusion, comme les fondations avant la maison.",
  },
  "Cosmopolite": {
    scene: "Dans le métro, il entend cinq langues en trois stations. Il adore ce quartier cosmopolite.",
    origine: "Du grec « kosmos », le monde, et « politês », le citoyen. À qui lui demandait d'où il venait, le philosophe Diogène aurait répondu : « Je suis citoyen du monde. »",
  },
  "Claustration": {
    scene: "Pour finir son roman, elle s'impose une semaine de claustration : téléphone éteint, rideaux tirés, pâtes et café.",
    origine: "Du latin « claustrum », la clôture, qui a aussi donné « cloître ». La claustrophobie est la peur d'être enfermé.",
  },
  "Anamnèse": {
    scene: "Avant d'examiner le patient, le médecin fait l'anamnèse : depuis quand, comment, et est-ce que ça vous était déjà arrivé ?",
    origine: "Du grec « anamnêsis », le ressouvenir. Pour Platon, apprendre, c'était se ressouvenir de ce que l'âme savait déjà.",
  },
  "Urbi et orbi": {
    scene: "Il a eu son permis du premier coup et l'a annoncé urbi et orbi : famille, voisins, collègues, et même le livreur.",
    origine: "Du latin : à la ville et au monde. C'est la bénédiction que le pape adresse à Rome et à toute la Terre.",
  },
  "Scepticisme": {
    scene: "« Perdez dix kilos en dormant ! » La publicité est accueillie avec un scepticisme poli.",
    origine: "Du grec « skeptesthai », examiner, observer. Le sceptique n'est pas d'abord celui qui refuse de croire, mais celui qui veut examiner avant.",
  },
  "Occultation": {
    scene: "Le rapport mentionnait l'accident, mais la page avait disparu du dossier. Les enquêteurs parlent d'occultation de preuves.",
    origine: "Du latin « occultare », cacher, de « occultus », caché. Les sciences occultes sont les sciences cachées ; en astronomie, la Lune occulte une étoile quand elle passe devant.",
  },
  "Proliférer": {
    scene: "On a laissé un seul pied de menthe au potager. Trois ans plus tard, elle a proliféré jusque sous la terrasse.",
    origine: "Du latin « proles », la descendance, et « ferre », porter : porter des rejetons. Les cellules, les rumeurs et la menthe prolifèrent.",
  },
  // Série 29 : note du 2026-12-06 (L'Avare, Molière ; lectures de Jung)
  "Pastiche": {
    scene: "Pour l'anniversaire de sa mère, il écrit un pastiche de fable de La Fontaine : « Maître Chat, sur un canapé perché… ». Toute la famille connaît le modèle, tout le monde rit.",
    origine: "De l'italien « pasticcio », le pâté, le mélange. Le pastiche mêle les ingrédients d'un style comme on garnit une croûte.",
  },
  "Virtuosité": {
    scene: "Le pianiste de la gare joue avec une telle virtuosité que les voyageurs ratent leur train exprès pour écouter la fin.",
    origine: "De l'italien « virtuoso », de « virtù », la vertu au sens de la force, du talent. Le virtuose est d'abord un homme de grand mérite.",
  },
  "Contrepoint": {
    scene: "Dans le film, la scène de bataille est accompagnée d'une berceuse très douce. Ce contrepoint rend l'image encore plus bouleversante.",
    origine: "Du latin médiéval « punctus contra punctum », point contre point : les notes s'écrivaient avec des points, et l'on posait une note contre une autre.",
  },
  "Rétif": {
    scene: "L'âne s'arrête net au milieu du chemin, rétif, les quatre pattes plantées. Ni carotte ni discours ne le feront repartir.",
    origine: "Du latin populaire « restivus », de « restare », s'arrêter. Le cheval rétif refuse d'avancer ; chez Molière, il y a des esprits rétifs que la vérité fait cabrer.",
  },
  "Revêche": {
    scene: "La gardienne de l'immeuble a l'air revêche, toujours sourcils froncés. Puis on découvre qu'elle nourrit tous les chats du quartier.",
    origine: "Origine incertaine. Le mot a d'abord désigné une étoffe rêche, rugueuse au toucher, avant de qualifier les caractères.",
  },
  "Parcimonie": {
    scene: "Elle distribue les compliments avec parcimonie. Alors, quand elle dit « pas mal », toute l'équipe le prend pour une médaille.",
    origine: "Du latin « parcimonia », de « parcere », épargner, ménager.",
  },
  "Pécuniaire": {
    scene: "« Je ne suis pas venu pour l'argent », dit-il. Puis il demande si l'intérêt pécuniaire du poste est négociable.",
    origine: "Du latin « pecunia », l'argent, lui-même de « pecus », le bétail. Chez les premiers Romains, la richesse se comptait en têtes de bétail.",
  },
  "Pitance": {
    scene: "À la fin du mois, sa pitance se résume à des pâtes et une boîte de thon. Le thon, il le garde pour le dimanche.",
    origine: "Du latin médiéval « pietantia », sur « pietas », la pitié : la portion donnée aux moines par charité.",
  },
  "Bailler": {
    scene: "« Mon chien a mangé mes devoirs ? Vous me la baillez belle », répond le prof sans même lever les yeux.",
    origine: "Du latin « bajulare », porter un fardeau, d'où donner, remettre. À ne pas confondre avec « bâiller », ouvrir la bouche.",
  },
  "Didascalie": {
    scene: "Dans le texte de la pièce, une didascalie en italique : « (Il se cache sous la table.) ». L'acteur, qui fait un mètre quatre-vingt-dix, soupire.",
    origine: "Du grec « didaskalia », l'enseignement : les indications que l'auteur donnait aux acteurs et au chœur pour les faire répéter.",
  },
  "Hardes": {
    scene: "Il arrive au festival avec ses hardes dans un sac poubelle et une tente prêtée. Il en repart trois jours plus tard sans la tente.",
    origine: "Origine discutée. Le mot a d'abord désigné le bagage, les affaires qu'on emporte, avant de se réduire aux vieux vêtements.",
  },
  "Rosser": {
    scene: "Dans le théâtre de Guignol, le gendarme se fait rosser à coups de bâton, et toute la salle d'enfants applaudit.",
    origine: "Origine discutée. Chez Molière, les valets se font sans cesse rosser par leurs maîtres, et en rient le plus souvent.",
  },
  "Qui se sent morveux, qu'il se mouche": {
    scene: "« Certains ne rangent jamais leur vaisselle. Je ne vise personne : qui se sent morveux, qu'il se mouche. » Trois colocataires baissent les yeux.",
    origine: "Un vieux proverbe : le morveux, c'est celui qui a le nez qui coule. Molière le met dans L'Avare.",
  },
  "Justaucorps": {
    scene: "Au gala de danse, vingt petites filles en justaucorps rose entrent sur scène. L'une d'elles salue sa grand-mère au lieu de danser.",
    origine: "De « juste au corps » : au XVIIᵉ siècle, c'était une veste d'homme ajustée, qui descendait jusqu'aux genoux.",
  },
  "Barrette": {
    scene: "Elle perd en moyenne une barrette par jour. Le fond de son sac en contient une collection qui ferait pâlir un musée.",
    origine: "De l'italien « berretta », le bonnet. La barrette des cardinaux est un bonnet carré ; la pince à cheveux a gardé le nom.",
  },
  "Lardé": {
    scene: "Chez Molière, un père moque son fils, lardé de rubans de la tête aux pieds, comme un rôti qu'on aurait piqué de lardons.",
    origine: "De « lard » : larder, c'est piquer une viande de petits morceaux de lard. Au figuré, on est lardé de coups, de remarques ou de rubans.",
  },
  "Denier": {
    scene: "Il a payé le voyage de ses propres deniers, sans un sou des parents. Il le rappelle à chaque photo.",
    origine: "Du latin « denarius », la pièce de dix as. Le mot a donné « dinar » en arabe, et le « d » de l'ancienne monnaie anglaise.",
  },
  "Bardé": {
    scene: "Bardé de diplômes, il se retrouve démuni devant le premier robinet qui fuit.",
    origine: "De « barde », l'armure qui protégeait le cheval de guerre, d'un mot arabe qui désignait le bât. En cuisine, on barde aussi un rôti de fines tranches de lard.",
  },
  "Dextérité": {
    scene: "Avec une dextérité de chirurgien, la grand-mère pèle la pomme en un seul long ruban, sans jamais le casser.",
    origine: "Du latin « dexter », qui est à droite. La main droite passait pour la plus habile ; la gauche, « sinister », pour la maladroite.",
  },
  "Damoiseau": {
    scene: "Avec ses chemises repassées et son parfum qu'on sent depuis l'ascenseur, ses collègues l'appellent le damoiseau.",
    origine: "Du latin populaire « dominicellus », le petit seigneur, de « dominus », le maître. « Demoiselle » est sa sœur.",
  },
  "Gager": {
    scene: "« Je gage qu'il arrive en retard », dit-elle. Il entre à l'instant, essoufflé, avec une heure de retard. Elle a gagné.",
    origine: "De « gage », ce qu'on remet en garantie, d'un mot francique. Parier, c'est mettre quelque chose en gage.",
  },
  "Aigrir": {
    scene: "Vingt ans de promesses non tenues ont aigri le vieux voisin. Il ne sourit plus qu'à ses tomates.",
    origine: "De « aigre », du latin « acer », piquant. Le vinaigre, c'est le vin devenu aigre.",
  },
  "Malgracieux": {
    scene: "Le serveur pose les assiettes d'un geste malgracieux, sans un mot. La soupe, elle, est délicieuse.",
    origine: "De « mal » et « gracieux ». Molière l'emploie dans L'Avare ; le mot est aujourd'hui vieilli, et d'autant plus savoureux.",
  },
  "Fesse-mathieu": {
    scene: "Il prête vingt euros à son frère avec un intérêt de deux euros par semaine. Toute la famille le surnomme le fesse-mathieu.",
    origine: "On l'explique souvent par saint Matthieu, ancien collecteur d'impôts devenu le patron des changeurs : l'usurier serait capable de le battre pour en tirer de l'argent.",
  },
  "Aboucher": {
    scene: "Le cousin a abouché le jeune cuisinier avec un restaurateur. Un café plus tard, il avait trouvé son premier poste.",
    origine: "De « bouche » : mettre bouche à bouche, faire se parler. On abouche aussi deux tuyaux, en raccordant leurs bouts.",
  },
  "Draconien": {
    scene: "Régime draconien : plus de sucre, plus de fromage, plus de pain. Il a tenu jusqu'au jeudi.",
    origine: "De Dracon, législateur d'Athènes au VIIᵉ siècle avant notre ère. Ses lois étaient si dures qu'on disait qu'il les avait écrites avec du sang.",
  },
  "Créancier": {
    scene: "Ses créanciers sont nombreux : la banque, son frère, et sa voisine, à qui il doit toujours un œuf et deux citrons.",
    origine: "De « créance », du latin « credere », croire. Le créancier, c'est celui qui vous a fait confiance.",
  },
  "Dûment": {
    scene: "Le formulaire, dûment rempli, signé et daté, est revenu trois fois : il manquait toujours une case au verso.",
    origine: "De « dû », participe de « devoir » : fait comme on le devait, dans les règles.",
  },
  "Usure": {
    scene: "Dans L'Avare, Harpagon prête à usure : des intérêts énormes, et une partie du prêt payée en vieux objets inutiles.",
    origine: "Du latin « usura », l'usage, puis l'intérêt payé pour l'usage de l'argent, de « uti », se servir. L'autre usure, celle du pantalon, vient aussi de l'usage.",
  },
  "Nippes": {
    scene: "Elle range ses nippes dans une valise trop petite, s'assoit dessus et appelle son frère à l'aide pour la fermer.",
    origine: "Origine incertaine. Le mot sent la friperie et le grenier depuis le XVIIᵉ siècle.",
  },
  "Taffetas": {
    scene: "Sa robe de taffetas froufroute à chaque pas. Impossible de passer inaperçue dans le couloir.",
    origine: "Du persan « tafta », tissé, tressé, arrivé en français par l'italien. Le tissu vient des routes de la soie.",
  },
  "Mousquet": {
    scene: "Au musée de l'Armée, un mousquet plus grand qu'un enfant. Le guide explique qu'il fallait une minute pour le recharger.",
    origine: "De l'italien « moschetto », d'abord un petit oiseau de proie, de « mosca », la mouche. Les mousquetaires lui doivent leur nom.",
  },
  "Rogaton": {
    scene: "Dimanche soir, on dîne de rogatons : un fond de gratin, trois tranches de jambon et la moitié d'une quiche.",
    origine: "Du latin « rogatum », la chose demandée, de « rogare », demander. Le mot a d'abord désigné une requête, puis des restes sans valeur.",
  },
  "Patibulaire": {
    scene: "Barbe de trois jours, lunettes noires, cicatrice : le nouveau voisin a une mine patibulaire. Il est professeur de flûte.",
    origine: "Du latin « patibulum », le gibet. Une mine patibulaire, c'est une tête à finir pendu.",
  },
  "Fredaine": {
    scene: "La grand-mère raconte ses fredaines de jeunesse : un bal en cachette, une course en scooter, rien de plus. Les petits-enfants sont déçus.",
    origine: "Origine incertaine, peut-être de l'ancien provençal « fredan », le vaurien.",
  },
  "Euphémisme": {
    scene: "« La situation est un peu compliquée », dit le pilote, alors qu'un moteur est en feu. C'est un euphémisme.",
    origine: "Du grec « euphêmismos », de « eu », bien, et « phêmi », je parle : bien parler, adoucir ce qui fait peur.",
  },
  "Chiche": {
    scene: "« T'es pas chiche de manger le piment entier ! — Chiche ! » Dix minutes plus tard, il a bu trois litres de lait.",
    origine: "Peut-être du latin « ciccum », la petite chose sans valeur : l'avare est chiche, il donne peu. « Chiche ! », c'est montrer qu'on n'est pas avare de courage.",
  },
  "Vertement": {
    scene: "Interrompue pour la cinquième fois, elle répond vertement à son collègue. Le silence qui suit dure toute la réunion.",
    origine: "De « vert », au sens ancien de vif et vigoureux, comme la jeune pousse.",
  },
  "Turquerie": {
    scene: "Dans Le Bourgeois gentilhomme, Monsieur Jourdain est fait « Mamamouchi » au cours d'une fausse cérémonie turque : une turquerie qui a fait rire Louis XIV.",
    origine: "De « turc ». Après la venue d'un ambassadeur ottoman en 1669, Paris s'est passionné pour les turbans, le café et les décors à l'orientale.",
  },
  "Honoris causa": {
    scene: "L'université remet un doctorat honoris causa à un vieux luthier. Il n'a jamais passé le bac, mais tous les violonistes du monde jouent ses instruments.",
    origine: "Du latin : pour l'honneur, pour honorer. Le titre récompense une œuvre, sans thèse ni examen.",
  },
  "Neurasthénie": {
    scene: "Dans les romans du XIXᵉ siècle, les personnages souffrent de neurasthénie : épuisés, tristes, ils partent prendre les eaux.",
    origine: "Du grec « neuron », le nerf, et « astheneia », la faiblesse. Le mot a été lancé par un médecin américain en 1869.",
  },
  "Narcose": {
    scene: "Les plongeurs le savent : en profondeur, l'air respiré peut provoquer une narcose, une ivresse qui fait perdre ses repères.",
    origine: "Du grec « narkôsis », l'engourdissement. Le narcotique, qui endort, et le narcisse, la fleur, seraient de la même famille.",
  },
  "Catatonie": {
    scene: "Devant la facture du garagiste, il reste figé une longue minute, en pleine catatonie.",
    origine: "Du grec « kata », vers le bas, et « tonos », la tension. Le psychiatre allemand Karl Kahlbaum l'a décrite en 1874.",
  },
  "Savetier": {
    scene: "Dans la fable de La Fontaine, le savetier chante du matin au soir. Le financier, son voisin, lui donne cent écus : il ne chante plus jamais.",
    origine: "De « savate », la vieille chaussure. Le savetier réparait les souliers usés ; le cordonnier en fabriquait des neufs.",
  },
  "Obtus": {
    scene: "Il refuse de goûter le plat parce qu'il est vert. « Ne sois pas si obtus », soupire sa sœur, la fourchette tendue.",
    origine: "Du latin « obtusus », émoussé. L'angle obtus est ouvert et mou ; l'esprit obtus, comme une lame émoussée, ne coupe plus.",
  },
  "Fumiste": {
    scene: "Son rapport de stage tient en une page, dont la moitié de remerciements. Son tuteur le trouve un peu fumiste.",
    origine: "Le fumiste était l'ouvrier qui entretient les cheminées. Le sens de farceur viendrait d'une comédie du XIXᵉ siècle où un fumiste multipliait les mauvaises blagues.",
  },
  "Sublunaire": {
    scene: "Il contemple les étoiles, puis baisse les yeux vers la vaisselle qui l'attend. Retour au monde sublunaire.",
    origine: "Du latin « sub », sous, et « luna », la Lune. Pour Aristote, tout ce qui est sous la Lune change et se corrompt ; au-dessus, le ciel est parfait et éternel.",
  },
  "Sélénite": {
    scene: "Dans le vieux film de Méliès, les savants alunissent dans l'œil de la Lune et tombent sur des Sélénites bondissants.",
    origine: "Du grec « Selênê », la Lune. Cyrano de Bergerac et Jules Verne ont fait rêver aux habitants de la Lune.",
  },
  "Cum grano salis": {
    scene: "Il raconte qu'il a pêché un brochet d'un mètre cinquante. Ses amis prennent l'histoire cum grano salis.",
    origine: "Du latin : avec un grain de sel. Pline l'Ancien conseillait de prendre un ancien antidote contre le poison avec un grain de sel.",
  },
  "Sine qua non": {
    scene: "Pour accepter le poste, une condition sine qua non : pouvoir venir au bureau avec son chien.",
    origine: "Du latin « condicio sine qua non », la condition sans laquelle rien ne se fait.",
  },
  "Entrer en lice": {
    scene: "Après trois ans de cuisine en amateur, elle entre en lice au concours du meilleur fromager de la région.",
    origine: "La lice, c'était le champ clos où les chevaliers s'affrontaient dans les tournois. Y entrer, c'était accepter le combat.",
  },
  "Lorelei": {
    scene: "Sur le Rhin, le bateau passe devant un grand rocher. Le guide raconte qu'une sirène, la Lorelei, y peignait ses cheveux d'or et faisait chavirer les bateliers.",
    origine: "D'un rocher du Rhin, en Allemagne, où l'écho est puissant. Le poète Heinrich Heine en a fait un poème célèbre en 1824.",
  },
  "Inouï": {
    scene: "Trois jours de soleil en Bretagne en plein novembre : un événement inouï, salué par tout le village.",
    origine: "De « in- », pas, et « ouï », entendu, du verbe « ouïr » : ce qu'on n'a jamais entendu dire.",
  },
  "Tirer sa révérence": {
    scene: "Après quarante ans au comptoir, le patron du café tire sa révérence. Le dernier jour, tous les habitués viennent en cravate.",
    origine: "La révérence, c'est le salut qu'on fait en partant, du latin « reverentia », le respect. On « tire » la révérence comme on tire son chapeau.",
  },
  // Série 30 : note du 2026-12-06, deuxième (Notre-Dame de Paris, Hugo ; lectures de Jung)
  "Stalle": {
    scene: "Dans le chœur de la cathédrale, les stalles de bois sculpté ont des petits sièges cachés : les moines s'y appuyaient en faisant semblant d'être debout.",
    origine: "Du latin médiéval « stallum », d'un mot francique qui désignait la place, l'emplacement. L'anglais « stall », l'étal, est de la même famille.",
  },
  "Abroger": {
    scene: "La vieille loi qui interdisait aux Parisiennes de porter le pantalon n'a été abrogée qu'en 2013. Personne ne la respectait depuis longtemps.",
    origine: "Du latin « abrogare », de « rogare », demander : à Rome, on demandait au peuple d'adopter une loi ; l'abroger, c'était la lui faire retirer.",
  },
  "Squalide": {
    scene: "La salle de bains de l'auberge était si squalide qu'il s'est lavé les dents avec une bouteille d'eau, dans le jardin.",
    origine: "Du latin « squalidus », couvert de crasse, de « squalor », la saleté.",
  },
  "Pousse-cailloux": {
    scene: "Son grand-père, ancien pousse-cailloux, compte encore les kilomètres de marche qu'il a faits au service militaire.",
    origine: "Le fantassin marche à pied, et pousse les cailloux du chemin du bout de ses souliers. Hugo l'emploie pour une bande de gamins des rues.",
  },
  "Mérelles": {
    scene: "Sur certaines marches d'églises anciennes, on devine encore des plateaux de mérelles, gravés dans la pierre par des joueurs du Moyen Âge.",
    origine: "De « mérel », le jeton, le pion. Notre marelle, qu'on saute à cloche-pied, vient de ce vieux jeu de plateau.",
  },
  "In-folio": {
    scene: "À la bibliothèque, il faut deux mains et une table entière pour ouvrir l'in-folio de botanique. Les fleurs y sont grandeur nature.",
    origine: "Du latin « in folio », en feuille : la grande feuille d'imprimerie n'est pliée qu'une fois. Pliée deux fois, elle donne l'in-quarto.",
  },
  "Congratuler": {
    scene: "Après le match, les deux entraîneurs se congratulent devant les caméras. Dans les vestiaires, ils ne se parlent plus.",
    origine: "Du latin « congratulari », féliciter ensemble. Aujourd'hui, le mot a souvent une pointe d'ironie.",
  },
  "Fiel": {
    scene: "Sa critique du film est pleine de fiel : on comprend vite qu'il connaît le réalisateur, et qu'il ne l'aime pas.",
    origine: "Du latin « fel », la bile, au goût très amer. Hugo écrit que les compliments entre savants sont un vase de fiel emmiellé.",
  },
  "Geôle": {
    scene: "Au château, le guide ouvre la geôle : une pièce sans fenêtre où l'on tient à peine debout. Les enfants ressortent très vite.",
    origine: "Du latin populaire « caveola », la petite cage, de « cavea ». Le geôlier en garde la clé.",
  },
  "Bailliage": {
    scene: "Sur la place du village, une maison porte encore l'inscription « Bailliage » : c'est là qu'on rendait la justice au nom du roi.",
    origine: "De « bailli », l'officier du roi, de l'ancien verbe « baillir », gouverner, administrer.",
  },
  "Vache à lait": {
    scene: "Ses neveux ne l'appellent que pour son anniversaire, et pour lui emprunter de l'argent. Il commence à se sentir vache à lait.",
    origine: "La vache qu'on trait chaque jour donne sans jamais rien recevoir. Hugo parle déjà de traire une belle mamelle.",
  },
  "Compère": {
    scene: "Le magicien choisit une spectatrice « au hasard » dans la salle. Elle tire la bonne carte du premier coup : c'est sa compère.",
    origine: "Du latin chrétien « compater », le parrain, par rapport aux parents de l'enfant. Le compère est devenu l'ami fidèle, puis le complice.",
  },
  "Esculape": {
    scene: "« Alors, grand Esculape, qu'avez-vous trouvé ? » demande le patient en riant à son médecin, qui ne rit pas.",
    origine: "Esculape, ou Asclépios en grec, était le dieu de la médecine. Son bâton, entouré d'un serpent, est resté le symbole des médecins.",
  },
  "Preste": {
    scene: "D'un geste preste, le serveur rattrape la carafe avant qu'elle ne touche le sol. Toute la terrasse applaudit.",
    origine: "De l'italien « presto », rapide. En musique, presto veut dire très vite.",
  },
  "Philtre": {
    scene: "Dans la légende, Tristan et Iseut boivent par erreur un philtre d'amour. Ils ne pourront plus jamais se quitter.",
    origine: "Du grec « philtron », de « philein », aimer. C'est la même racine que « philosophie », l'amour de la sagesse.",
  },
  "Dartre": {
    scene: "En hiver, le vent sec lui donne des dartres sur les joues. Sa grand-mère sort aussitôt la crème à l'huile d'amande.",
    origine: "Du bas latin « derbita », sans doute d'origine gauloise.",
  },
  "Mener grand train": {
    scene: "Le jeune héritier mène grand train : voiture de sport, voyages, fêtes. Deux ans plus tard, il revend la voiture.",
    origine: "Le train, c'était la suite d'un grand personnage : chevaux, voitures et domestiques. Plus le train était grand, plus la vie coûtait cher.",
  },
  "Boustrophédon": {
    scene: "Sur la vieille inscription grecque, la première ligne se lit de gauche à droite, la suivante de droite à gauche. C'est du boustrophédon.",
    origine: "Du grec « bous », le bœuf, et « strephein », tourner : l'écriture va et vient comme le bœuf qui laboure le champ, sillon après sillon.",
  },
  "Cyprin": {
    scene: "Dans le bassin du parc, les cyprins dorés montent à la surface dès qu'un enfant s'approche avec un morceau de pain.",
    origine: "Du grec « kuprinos », la carpe. Le poisson rouge est un cyprin venu de Chine.",
  },
  "Mirifique": {
    scene: "La publicité promet un résultat mirifique : des abdominaux en dix jours, sans effort. Il a acheté la ceinture vibrante.",
    origine: "Du latin « mirificus », qui fait merveille, de « mirus », étonnant. Le miracle et le mirage sont de la même famille.",
  },
  "Pontifical": {
    scene: "Il explique la recette des pâtes d'un ton pontifical, comme s'il dictait une loi. Il a mis trop de sel.",
    origine: "De « pontife », du latin « pontifex », celui qui fait les ponts. À Rome, les pontifes étaient des prêtres, peut-être chargés à l'origine des ponts sacrés.",
  },
  "Chenet": {
    scene: "Les bûches roulent hors de la cheminée : un des chenets est tombé. Le chat, lui, ne bouge pas du tapis.",
    origine: "Sans doute de « chien » : les premiers chenets étaient souvent ornés de chiens couchés devant le feu.",
  },
  "Rudoyer": {
    scene: "L'entraîneur rudoie ses joueurs pendant tout le match, puis leur offre des glaces à la fin.",
    origine: "De « rude ». Rudoyer, c'est se montrer rude avec quelqu'un.",
  },
  "Sacerdoce": {
    scene: "Infirmière de nuit depuis vingt ans, elle dit que ce n'est pas un métier, c'est un sacerdoce.",
    origine: "Du latin « sacerdos », le prêtre, celui qui accomplit les choses sacrées (« sacer »).",
  },
  "Passereau": {
    scene: "Sur la terrasse, un passereau vole une miette dans l'assiette puis repart, l'air de rien.",
    origine: "Du latin « passer », le moineau. Le poète Catulle a écrit des vers célèbres sur le moineau de sa bien-aimée.",
  },
  "Dolmen": {
    scene: "Au milieu de la lande bretonne, une immense dalle posée sur trois pierres. Les enfants se cachent dessous : c'est un dolmen de cinq mille ans.",
    origine: "Du breton « taol », la table, et « men », la pierre : la table de pierre. Le mot s'est répandu à la fin du XVIIIᵉ siècle.",
  },
  "Cromlech": {
    scene: "Au lever du soleil, les pierres du cromlech projettent de longues ombres dans l'herbe. Personne ne sait vraiment à quoi servait ce cercle.",
    origine: "Du gallois « crwm », courbe, et « llech », la pierre plate : les pierres en cercle. Stonehenge en est le plus célèbre.",
  },
  "Excroissance": {
    scene: "La véranda ajoutée en 1980 est une excroissance de plastique sur la belle maison de pierre. Les nouveaux propriétaires l'ont démolie le premier jour.",
    origine: "Du latin « excrescere », croître en dehors. Ce qui pousse là où ce n'était pas prévu.",
  },
  "Jacquerie": {
    scene: "Quand la mairie a voulu supprimer le marché du dimanche, la petite ville a connu une vraie jacquerie : pétitions, banderoles et poireaux brandis.",
    origine: "De « Jacques Bonhomme », le surnom moqueur donné au paysan. La Grande Jacquerie de 1358 fut une révolte des paysans contre les nobles.",
  },
  "Roideur": {
    scene: "Hugo parle de la roideur du dogme : une pensée raide, figée, qui refuse de bouger.",
    origine: "Ancienne façon d'écrire et de prononcer « raideur », comme « roi » et « froid » se disaient avec le même son. On disait aussi « roide » pour raide.",
  },
  "Perpétrer": {
    scene: "Le vol a été perpétré en plein jour, pendant que le gardien du musée regardait le match sur son téléphone.",
    origine: "Du latin « perpetrare », accomplir jusqu'au bout. Le mot ne s'emploie que pour un crime ou un méfait : on ne perpètre pas un gâteau.",
  },
  "Ubiquité": {
    scene: "Réunion à Lyon à dix heures, déjeuner à Paris à midi : il lui faudrait le don d'ubiquité.",
    origine: "Du latin « ubique », partout. Les théologiens disaient que Dieu a l'ubiquité.",
  },
  "Hérésiarque": {
    scene: "Dans le club de lecture, elle a osé dire qu'elle préférait le film au livre. On la regarde depuis comme une hérésiarque.",
    origine: "Du grec « hairesis », le choix, et « arkhos », le chef. L'hérésie, c'est d'abord choisir une autre voie que l'Église.",
  },
  "Étisie": {
    scene: "Hugo décrit une architecture malade d'étisie : maigre, épuisée, qui n'a plus la force de rien bâtir de nouveau.",
    origine: "Altération de « hectisie », de la fièvre « hectique », une fièvre lente qui épuisait les malades, du grec « hektikos », habituel.",
  },
  "Romancero": {
    scene: "Sa grand-mère andalouse connaît par cœur des vers du romancero, qu'elle chante en épluchant les légumes.",
    origine: "De l'espagnol « romance », un poème épique chanté. Le romancero rassemble ces vieux poèmes de chevaliers, de batailles et d'amours.",
  },
  "Rhapsodie": {
    scene: "Au concert, le pianiste attaque une rhapsodie de Liszt. Ses doigts vont si vite qu'on croit entendre deux pianos.",
    origine: "Du grec « rhaptein », coudre, et « ôidê », le chant. Les rhapsodes grecs cousaient ensemble des morceaux des poèmes d'Homère.",
  },
  "Hottée": {
    scene: "Hugo écrit que chaque siècle apporte sa hottée de plâtras à la cathédrale, comme un ouvrier qui déverse son panier.",
    origine: "De « hotte », le grand panier qu'on porte sur le dos, celui des vendangeurs et du père Noël.",
  },
  "Plâtras": {
    scene: "Après les travaux, il reste des plâtras partout : dans le salon, dans l'escalier, et même dans le sucrier.",
    origine: "De « plâtre », avec le suffixe « -as », qui marque souvent un tas désordonné, comme dans « fatras ».",
  },
  "Supplanter": {
    scene: "Le streaming a supplanté le DVD en quelques années. Ses vieux films sont désormais dans un carton, au garage.",
    origine: "Du latin « supplantare », faire un croc-en-jambe, de « planta », la plante du pied. On supplante quelqu'un en lui faisant perdre l'équilibre.",
  },
  "Lettres patentes": {
    scene: "Au musée, une lettre patente du roi, avec son grand sceau de cire : elle accordait à une ville le droit de tenir un marché.",
    origine: "Du latin « patens », ouvert : ces lettres étaient ouvertes et lisibles par tous, au contraire des lettres de cachet, scellées et secrètes.",
  },
  "Pennon": {
    scene: "Dans le film de chevalerie, chaque cavalier porte un pennon aux couleurs de son seigneur, qui claque au vent en pleine charge.",
    origine: "De « penne », la plume, du latin « penna ». Le petit drapeau flotte au bout de la lance comme une plume.",
  },
  "Morion": {
    scene: "Les gardes suisses du Vatican portent encore un morion, ce casque à crête dont les bords remontent en pointe devant et derrière.",
    origine: "De l'espagnol « morrión ». Le casque était porté par les soldats espagnols et les conquistadors du XVIᵉ siècle.",
  },
  "Fieffé": {
    scene: "Il jure qu'il n'a pas touché au gâteau, avec de la crème jusqu'aux oreilles. Un fieffé menteur.",
    origine: "De « fief », la terre donnée par un seigneur : être fieffé, c'était être pourvu d'un fief en bonne et due forme. On est ainsi menteur en titre, officiellement.",
  },
  "Apanage": {
    scene: "La curiosité n'est pas l'apanage des enfants : sa grand-mère de quatre-vingt-dix ans s'est mise au japonais.",
    origine: "Du latin médiéval « apanare », donner du pain (« panis »). L'apanage, c'était la terre donnée aux frères du roi pour vivre.",
  },
  "Icelle": {
    scene: "Le vieux contrat de location parle de « la maison et les dépendances d'icelle ». Le locataire relit trois fois avant de comprendre : de cette maison.",
    origine: "De l'ancien français « icel », celui-ci, avec le petit « i- » des vieux démonstratifs, comme dans « ici ». Les notaires l'ont gardé longtemps.",
  },
  "In extremis": {
    scene: "Il saute dans le train in extremis, les portes se referment sur son sac. Le sac voyage à moitié dehors jusqu'à la gare suivante.",
    origine: "Du latin : dans les derniers moments. On le disait d'abord des sacrements donnés à un mourant.",
  },
  "Synchronicité": {
    scene: "Elle pense à une amie perdue de vue depuis dix ans, et son téléphone sonne : c'est elle. Jung y aurait vu une synchronicité.",
    origine: "Mot créé par Jung, du grec « sun », avec, et « khronos », le temps : deux faits qui arrivent ensemble et semblent se répondre, sans cause commune.",
  },
  "C'est là que le bât blesse": {
    scene: "Le projet est génial, l'équipe est prête. Mais personne ne sait qui va payer : c'est là que le bât blesse.",
    origine: "Le bât est la selle de bois de l'âne. Quand il le blesse, l'animal souffre en silence, et seul celui qui le soulève voit la plaie.",
  },
  "Numineux": {
    scene: "En entrant dans la grotte, devant les chevaux peints il y a trente mille ans, tout le groupe se tait. Quelque chose de numineux flotte dans l'air.",
    origine: "Du latin « numen », la puissance divine, qui vient du geste des dieux qui font signe de la tête. Le théologien Rudolf Otto a lancé le mot en 1917.",
  },
  "Envergure": {
    scene: "L'albatros a la plus grande envergure des oiseaux : plus de trois mètres, ailes déployées. Le projet du maire en a beaucoup moins.",
    origine: "De « vergue », la pièce de bois qui porte la voile. L'envergure, c'était d'abord la largeur de la voile, puis celle des ailes, puis celle des ambitions.",
  },
  "À bâtons rompus": {
    scene: "Ils ont parlé à bâtons rompus toute la soirée : les voyages, leur premier chat, la fin du monde, la meilleure pizza.",
    origine: "Battre le tambour à bâtons rompus, c'était frapper par petits coups interrompus. La conversation à bâtons rompus s'arrête et repart sans cesse.",
  },
  "Plénière": {
    scene: "Après les ateliers en petits groupes, tout le monde se retrouve en séance plénière. Le micro ne marche pas.",
    origine: "Du latin « plenarius », complet, de « plenus », plein : tout le monde est là.",
  },
  "Testudo": {
    scene: "Dans le péplum, les légionnaires lèvent leurs boucliers au-dessus de leurs têtes : la testudo avance sous une pluie de flèches.",
    origine: "Du latin « testudo », la tortue. Serrés sous leurs boucliers, les soldats ressemblent à une carapace qui avance lentement.",
  },
  // Série 31 : note du 2026-12-07 (Notre-Dame de Paris, Hugo ; lectures de Jung)
  "Brimer": {
    scene: "En stage, il se sentait brimé : on lui confiait les photocopies et jamais la parole. Dans sa nouvelle équipe, on lui demande son avis dès le premier jour.",
    origine: "Le mot vient de l'argot des écoles militaires du XIXᵉ siècle, où la « brimade » était la vexation imposée aux nouveaux. Il viendrait d'un mot régional qui voulait dire geler.",
  },
  "Déambuler": {
    scene: "Le dimanche, elle déambule dans les allées du marché aux puces, sans liste ni but, et revient avec une lampe en forme de flamant rose.",
    origine: "Du latin « deambulare », se promener. Le « déambulatoire » est l'allée qui fait le tour du chœur d'une église.",
  },
  "Andromède": {
    scene: "Par une nuit sans lune, loin des villes, on voit à l'œil nu une petite tache floue : la galaxie d'Andromède, à 2,5 millions d'années-lumière.",
    origine: "Dans la mythologie grecque, Andromède est enchaînée à un rocher pour être livrée à un monstre marin. Persée la délivre. Le ciel garde leur histoire en constellations.",
  },
  "Andromaque": {
    scene: "Au lycée, elle a joué Andromaque de Racine. Elle connaît encore par cœur les vers où la veuve d'Hector refuse d'épouser Pyrrhus.",
    origine: "Dans l'Iliade, Andromaque est l'épouse d'Hector, le héros troyen. Après la chute de Troie, elle devient la captive de ses ennemis.",
  },
  "Grelotter": {
    scene: "Sur le quai, à six heures du matin, il grelotte dans sa veste trop légère. Le train a vingt minutes de retard.",
    origine: "De « grelot », la petite clochette : celui qui grelotte tremble comme un grelot qui tinte.",
  },
  "Prendre en grippe": {
    scene: "Le chat a pris en grippe le nouvel aspirateur robot. Il le suit dans toute la maison en sifflant.",
    origine: "La « grippe », avant d'être une maladie, voulait dire une fantaisie soudaine, un caprice. On prend quelqu'un en grippe comme on attrape une lubie.",
  },
  "Surpiqûre": {
    scene: "Sur son jean, la surpiqûre orange dessine les poches et les coutures. C'est elle qui donne au jean son allure.",
    origine: "De « sur » et « piqûre » : la piqûre de l'aiguille, faite par-dessus le tissu, bien visible.",
  },
  "Vider son sac": {
    scene: "Après trois mois à tout garder pour elle, elle vide son sac à son frère, au café. Deux heures plus tard, elle se sent légère.",
    origine: "Le sac est plein de tout ce qu'on n'a jamais dit. Le vider, c'est tout sortir d'un coup, sans rien trier.",
  },
  "Embonpoint": {
    scene: "Le chat de la boulangerie a pris un certain embonpoint. Il ne saute plus sur le comptoir : il y monte par l'escabeau.",
    origine: "De « en bon point », en bon état. Au départ, l'embonpoint, c'était la bonne santé ; être rond était bon signe.",
  },
  "Congrûment": {
    scene: "Chez Hugo, le juge sourd tranche sans appel et très congrûment : il condamne n'importe qui, mais dans les formes.",
    origine: "Du latin « congruus », qui convient. On parle de « portion congrue » pour la part minimale qu'on donne à quelqu'un.",
  },
  "Massepain": {
    scene: "Sur le marché de Noël, des massepains en forme de petits cochons roses. Elle en achète un pour le regarder, pas pour le manger.",
    origine: "Probablement de l'italien « marzapane ». L'origine plus lointaine est discutée ; l'allemand « Marzipan » en est le cousin.",
  },
  "Garrotter": {
    scene: "Dans le film, les cambrioleurs garrottent le gardien sur sa chaise. Il réussit à se libérer en ronflant très fort.",
    origine: "De « garrot », le bâton qu'on tourne pour serrer une corde. Le garrot des secouristes serre aussi pour arrêter le sang.",
  },
  "Hallebarde": {
    scene: "« Il pleut des hallebardes ! » Il traverse le parking en courant, le parapluie retourné par le vent.",
    origine: "Du moyen haut allemand « helmbarte », la hache à manche. La pluie qui tombe en hallebardes ressemble à des lames qui piquent le sol.",
  },
  "Sinuosité": {
    scene: "La route du col enchaîne les sinuosités. À l'arrière, le petit frère demande pour la dixième fois si on est bientôt arrivés.",
    origine: "Du latin « sinuosus », plein de courbes, de « sinus », le pli, la courbe.",
  },
  "Apostropher": {
    scene: "Au marché, un vendeur l'apostrophe : « Hé, la dame au chapeau ! Goûtez-moi cette tomate ! »",
    origine: "Du grec « apostrophê », le fait de se détourner pour s'adresser à quelqu'un. Le petit signe « ' » porte le même nom : la lettre qui s'en va.",
  },
  "Impartialité": {
    scene: "L'arbitre est le cousin d'un des joueurs. Son impartialité est mise en doute dès le premier penalty.",
    origine: "De « partial », qui prend parti, de « part ». Être impartial, c'est ne choisir aucune part.",
  },
  "Hart": {
    scene: "Dans Notre-Dame de Paris, le juge menace : cela mériterait la hart ! Autrement dit, la corde du pendu.",
    origine: "D'un mot francique qui désignait le lien de bois souple, la branche tordue servant de corde.",
  },
  "Regrattier": {
    scene: "Au Moyen Âge, le regrattier rachetait du sel ou de la volaille en gros, puis les revendait au détail, un peu plus cher, au coin des rues.",
    origine: "De « regratter », revendre au détail, sans doute de « gratter » : gratter encore un petit bénéfice sur chaque vente.",
  },
  "Sauvagine": {
    scene: "À l'aube, dans les marais, le guide montre la sauvagine qui s'envole : canards, oies, sarcelles, dans un grand bruit d'ailes.",
    origine: "De « sauvage », du latin « silvaticus », qui vit dans la forêt (« silva »).",
  },
  "Houssine": {
    scene: "Le vieux maître d'école de Hugo menace son élève d'un carillon de houssines : une volée de coups de baguette.",
    origine: "De « houx », l'arbuste aux feuilles piquantes : la houssine était d'abord une baguette de houx.",
  },
  "Châtellenie": {
    scene: "Sur la vieille carte du musée, le pays est découpé en châtellenies, chacune autour de son château.",
    origine: "De « châtelain », le seigneur du château, du latin « castellum », le petit château fort.",
  },
  "Jurisconsulte": {
    scene: "Avant de signer, il consulte son oncle, ancien jurisconsulte, qui lit le contrat avec une loupe et un crayon rouge.",
    origine: "Du latin « juris consultus », savant en droit, consulté sur le droit (« jus, juris »).",
  },
  "Enluminure": {
    scene: "Dans le manuscrit, la première lettre de la page est une enluminure : un dragon doré s'y enroule autour d'un A rouge.",
    origine: "De « enluminer », du latin « illuminare », éclairer. L'or et les couleurs vives faisaient briller la page.",
  },
  "Populeux": {
    scene: "Le marché de Belleville, le dimanche matin, est le quartier le plus populeux de la ville : on y avance au rythme de la foule.",
    origine: "Du latin « populosus », de « populus », le peuple.",
  },
  "À perpétuité": {
    scene: "Le client fidèle a reçu une carte « café gratuit à perpétuité ». Le café a fermé six mois plus tard.",
    origine: "Du latin « perpetuitas », de « perpetuus », continu, qui dure sans fin.",
  },
  "S'apitoyer": {
    scene: "Après son échec au permis, il s'est apitoyé sur son sort tout le week-end. Lundi, il a réservé une nouvelle date.",
    origine: "De « pitié », du latin « pietas ». S'apitoyer, c'est se laisser gagner par la pitié.",
  },
  "Gorgerette": {
    scene: "Sur le tableau de la Renaissance, la jeune femme porte une gorgerette de dentelle blanche, fine comme une toile d'araignée.",
    origine: "De « gorge » : la petite pièce de tissu qui couvrait la gorge et le haut de la poitrine.",
  },
  "Supplice de Tantale": {
    scene: "Au régime, il passe devant la boulangerie tous les matins. Les croissants chauds en vitrine : un vrai supplice de Tantale.",
    origine: "Dans la mythologie grecque, Tantale est puni aux Enfers : de l'eau jusqu'au menton et des fruits au-dessus de la tête, qui s'éloignent dès qu'il veut boire ou manger.",
  },
  "Caparaçon": {
    scene: "Au défilé de la fête médiévale, les chevaux portent des caparaçons rouge et or qui descendent presque jusqu'aux sabots.",
    origine: "De l'espagnol « caparazón », sans doute de « capa », la cape : le cheval est drapé comme dans un grand manteau.",
  },
  "Zibeline": {
    scene: "Au musée, le manteau d'une impératrice russe, doublé de zibeline. Le guide précise qu'il valait le prix d'un village entier.",
    origine: "De l'italien « zibellino », venu d'un mot slave. La martre zibeline vit dans les forêts de Sibérie.",
  },
  "Clairet": {
    scene: "Au déjeuner d'été, on sert un clairet de Bordeaux bien frais, entre le rouge et le rosé.",
    origine: "De « clair » : un vin plus clair que les autres rouges. Les Anglais en ont tiré « claret », leur nom pour le vin de Bordeaux.",
  },
  "Ménestrel": {
    scene: "À la fête du château, un ménestrel chante des ballades en s'accompagnant au luth. Les enfants réclament l'histoire du dragon.",
    origine: "Du latin « ministerialis », le serviteur, de « ministerium », le service. Le ménestrel servait le seigneur par sa musique.",
  },
  "Dinandier": {
    scene: "Dans l'atelier, le dinandier frappe une plaque de cuivre au marteau pendant des heures. Elle devient lentement un plat brillant.",
    origine: "De Dinant, ville de Belgique célèbre au Moyen Âge pour ses objets de cuivre jaune : la « dinanderie ».",
  },
  "Bimbeloterie": {
    scene: "Le stand de souvenirs déborde de bimbeloterie : tours Eiffel en plastique, boules à neige et porte-clés clignotants.",
    origine: "De « bimbelot », le petit jouet, le colifichet. « Bibelot » est de la même famille.",
  },
  "Béguin": {
    scene: "En CM2, il avait le béguin pour sa voisine de table. Il lui offrait ses gommes parfumées, sans jamais oser lui parler.",
    origine: "Des béguines, des femmes pieuses de Flandre qui portaient une coiffe nouée sous le menton. Le bonnet de bébé porte encore ce nom.",
  },
  "Emmailloter": {
    scene: "Après le bain, elle emmaillote le bébé dans une serviette moelleuse. Il ressemble à un petit burrito endormi.",
    origine: "De « maillot », qui désignait d'abord les langes du bébé avant de désigner le maillot de bain ou de football.",
  },
  "Roquet": {
    scene: "Le roquet des voisins aboie à chaque passant. Il fait la taille d'un chausson, mais se prend pour un loup.",
    origine: "Origine discutée. Le roquet aboie, et mordille volontiers les chevilles.",
  },
  "Crayère": {
    scene: "En Champagne, la visite descend à trente mètres sous terre, dans les crayères : des galeries de craie où dorment des millions de bouteilles.",
    origine: "De « craie », du latin « creta », la terre de Crète, une argile blanche.",
  },
  "Galetas": {
    scene: "Étudiant, il vivait dans un galetas sous les toits : un lit, une plaque électrique, et une fenêtre ouverte sur les pigeons.",
    origine: "De Galata, la tour d'Istanbul : le mot a d'abord désigné les étages hauts d'un bâtiment, puis les pièces mansardées sous les toits.",
  },
  "Échevelé": {
    scene: "Elle sort de la tempête sur la plage, échevelée, le sable dans les yeux, et éclate de rire.",
    origine: "De « chevel », l'ancienne forme de « cheveu », avec le préfixe « é- » : les cheveux qui partent dans tous les sens.",
  },
  "Bréviaire": {
    scene: "Ce livre de cuisine de sa grand-mère est devenu son bréviaire : taché, annoté, ouvert tous les soirs.",
    origine: "Du latin « breviarium », l'abrégé, de « brevis », court. Le bréviaire rassemble les prières que le prêtre récite chaque jour.",
  },
  "Léthargique": {
    scene: "Le lendemain du réveillon, toute la famille est léthargique sur le canapé. Seul le chien réclame sa promenade.",
    origine: "Du grec « lêthargos », de « Lêthê », l'oubli. Le Léthé était le fleuve des Enfers dont l'eau faisait tout oublier.",
  },
  "Bastion": {
    scene: "Ce petit village est le dernier bastion du bal musette : tous les samedis, accordéon et valse jusqu'à minuit.",
    origine: "De l'italien « bastione », de « bastire », bâtir. Le bastion était la partie avancée d'un rempart, la plus défendue.",
  },
  "Irrécusable": {
    scene: "Il nie avoir mangé les chocolats. Mais la preuve est irrécusable : il y a du chocolat sur son pull.",
    origine: "De « récuser », refuser un témoin ou un juge, du latin « recusare ». Ce qui est irrécusable ne peut pas être écarté.",
  },
  "Aviver": {
    scene: "Il souffle doucement sur les braises pour aviver le feu. Puis il souffle trop fort, et la cendre vole partout.",
    origine: "De « vif », du latin « vivus », vivant. Aviver, c'est rendre plus vivant.",
  },
  "Chape de plomb": {
    scene: "En août, une chape de plomb tombe sur la ville. Même les pigeons restent à l'ombre.",
    origine: "La chape est un grand manteau sans manches. Dante imagine, en enfer, des hypocrites condamnés à porter des chapes de plomb dorées.",
  },
  "Exubérance": {
    scene: "Son exubérance remplit la pièce : elle parle fort, rit fort, danse en cuisinant. Les dîners sans elle sont bien calmes.",
    origine: "Du latin « exuberare », regorger, de « uber », la mamelle, l'abondance. On parle aussi d'une végétation exubérante.",
  },
  "Éphémère": {
    scene: "Le restaurant éphémère n'ouvre que trois semaines, sur le toit d'un parking. Il faut réserver un mois à l'avance.",
    origine: "Du grec « ephêmeros », qui ne dure qu'un jour (« hêmera »). L'éphémère, un insecte, ne vit adulte que quelques heures.",
  },
  "Volition": {
    scene: "Se lever à six heures pour courir sous la pluie : pure volition, aucun plaisir.",
    origine: "Du latin « volo », je veux. C'est la volonté prise sur le fait, au moment où l'on décide.",
  },
  "Précognition": {
    scene: "Elle a refusé de monter dans l'ascenseur, sans savoir pourquoi. Il est tombé en panne entre deux étages. Elle parle de précognition ; son frère, de hasard.",
    origine: "Du latin « prae », avant, et « cognitio », la connaissance. Aucune expérience sérieuse n'a jamais montré que cela existe.",
  },
  "Caustique": {
    scene: "Son humour caustique fait mouche au dîner : chaque remarque pique, mais personne n'ose répondre.",
    origine: "Du grec « kaustikos », qui brûle, de « kaiein », brûler. La soude caustique brûle la peau ; l'esprit caustique, l'amour-propre.",
  },
  "Catalyseur": {
    scene: "L'arrivée de la nouvelle stagiaire a servi de catalyseur : en un mois, toute l'équipe s'est mise à travailler autrement.",
    origine: "Du grec « katalusis », la dissolution. En chimie, le catalyseur accélère une réaction sans être consommé.",
  },
  "Catharsis": {
    scene: "Après le film, toute la salle pleure. En sortant, on se sent bizarrement léger : c'est la catharsis.",
    origine: "Du grec « katharsis », la purification. Pour Aristote, la tragédie purge les spectateurs de leur pitié et de leur peur.",
  },
  "Syncope": {
    scene: "En voyant la facture d'électricité, il a failli faire une syncope. Puis il a vu qu'elle couvrait un an.",
    origine: "Du grec « sunkopê », la coupure, de « koptein », couper. Le cœur, ou la mesure musicale, est comme coupé un instant.",
  },
  "Inhumer": {
    scene: "Dans le petit cimetière du village, on inhume la doyenne, cent trois ans. Tout le village est là.",
    origine: "Du latin « inhumare », mettre en terre, de « humus », la terre. L'humilité et l'homme seraient de la même famille.",
  },
  "Stèle": {
    scene: "Au musée du Louvre, la stèle du code d'Hammurabi : un bloc de basalte noir couvert de lois gravées il y a près de quatre mille ans.",
    origine: "Du grec « stêlê », la pierre dressée, la colonne.",
  },
  "Préfigurer": {
    scene: "Les vieux dessins de Léonard de Vinci préfigurent l'hélicoptère, quatre siècles avant le premier vol.",
    origine: "Du latin « praefigurare », représenter d'avance, de « figura », la forme.",
  },
  "Rococo": {
    scene: "La chambre d'hôtel est très rococo : miroirs dorés, angelots au plafond et rideaux à pompons. Il n'ose pas s'asseoir.",
    origine: "De « rocaille », les décors de coquillages et de pierres des grottes artificielles. Le mot s'est moqué de ce style chargé.",
  },
  "Leurrer": {
    scene: "Il s'est laissé leurrer par la photo de l'annonce : la « vue mer » était une affiche collée au mur.",
    origine: "De « leurre », un faux oiseau que le fauconnier agitait pour rappeler son faucon, d'un mot francique qui voulait dire l'appât.",
  },
  "Confiner": {
    scene: "Sa passion pour les plantes confine à l'obsession : quatre-vingts pots dans un deux-pièces, et une fougère dans la salle de bains.",
    origine: "De « confins », les limites, du latin « confinis », voisin. Confiner, c'est enfermer dans des limites, ou en être tout proche.",
  },
  "A priori": {
    scene: "Il avait des a priori contre la cuisine végétarienne. Puis il a goûté le curry de lentilles de sa colocataire.",
    origine: "Du latin : à partir de ce qui vient avant, c'est-à-dire avant toute expérience. Son contraire est « a posteriori ».",
  },
  "Arbitraire": {
    scene: "Le chef a décidé que le vendredi, on ne parlerait plus qu'en anglais au bureau. Personne ne sait pourquoi : décision arbitraire.",
    origine: "Du latin « arbitrarius », de « arbiter », l'arbitre, le juge. L'arbitraire, c'est quand tout dépend du seul choix de celui qui décide.",
  },
  // Série 32 : note du 2026-12-08 (expressions du quotidien, institutions, système nerveux)
  "Transhumance": {
    scene: "Début juin, la route du col est bloquée pendant une heure : mille brebis montent vers les estives, les chiens devant, le berger derrière, les cloches qui résonnent dans la vallée.",
    origine: "Du latin « trans », au-delà, et « humus », la terre : passer d'une terre à une autre. Au figuré, on parle de la transhumance des vacanciers vers la mer.",
  },
  "Pour ce faire": {
    scene: "Elle voulait courir son premier semi-marathon en avril. Pour ce faire, elle a calé trois sorties par semaine dans son agenda, comme des rendez-vous.",
    origine: "Le « ce » est ici un vieux pronom neutre, qui veut dire « cela ». On le retrouve dans « ce faisant » ou « sur ce ». Le tour est un peu soutenu, très courant à l'écrit.",
  },
  "Rendre la monnaie de sa pièce": {
    scene: "Il l'avait laissé poireauter quarante minutes au café. La fois suivante, elle est arrivée avec quarante minutes de retard, souriante : il a compris qu'on lui rendait la monnaie de sa pièce.",
    origine: "L'image vient du commerce : on rend la monnaie avec la même valeur que la pièce reçue. Attention à la forme : on dit « rendre la monnaie de sa pièce », pas « faire payer la monnaie ».",
  },
  "Faire table rase": {
    scene: "Après la rupture, il a vidé l'appartement, changé de numéro et repeint les murs. Faire table rase, disait-il. Le chat, lui, est resté.",
    origine: "Traduction du latin « tabula rasa », la tablette de cire raclée pour effacer ce qui y était écrit. Le philosophe Locke s'en est servi pour dire qu'à la naissance l'esprit est une page blanche.",
  },
  "En tout point": {
    scene: "Le gâteau de sa voisine était en tout point identique à celui de sa grand-mère : même croûte, même parfum de fleur d'oranger. Elle a demandé la recette en tremblant presque.",
    origine: "Littéralement : sur chaque point examiné. On trouve aussi « en tous points », au pluriel ; les deux formes sont admises.",
  },
  "En avoir plein le casque": {
    scene: "Après trois heures de réunion sur la couleur du logo, elle a refermé son ordinateur : elle en avait plein le casque, la suite attendrait demain.",
    origine: "Expression familière, où le « casque » désigne la tête, comme dans « en avoir plein la tête ». Proche de « en avoir ras le bol ».",
  },
  "Pillard": {
    scene: "Au retour des vacances, son colocataire avait vidé le frigo, fini le fromage et ouvert le bon vin. Un vrai pillard, mais il avait laissé un mot d'excuse et des fleurs.",
    origine: "De « piller », mot apparu au Moyen Âge pour le saccage des villes prises par les soldats. Le suffixe « -ard » ajoute une nuance péjorative, comme dans « vantard ».",
  },
  "Méchant comme la gale": {
    scene: "Le chien du voisin, petit et frisé, était méchant comme la gale : il aboyait au facteur, mordait les lacets et grognait même contre son reflet.",
    origine: "La gale est une maladie de peau due à un minuscule acarien. Elle démange, s'attrape facilement et s'accroche : de là l'image d'une méchanceté tenace et contagieuse.",
  },
  "Féru": {
    scene: "Férue de littérature, elle reconnaissait un Hugo à trois phrases et glissait des citations de Molière dans ses textos, au grand désespoir de ses amis.",
    origine: "Ancien participe du verbe « férir », frapper, qu'on retrouve dans « sans coup férir ». Être féru, c'était d'abord être frappé, blessé ; puis frappé d'amour, et enfin passionné.",
  },
  "Inopérant": {
    scene: "Le répulsif anti-moustiques s'est révélé inopérant : au matin, ils avaient tous des piqûres et la bouteille était vide.",
    origine: "De « in- », qui marque le contraire, et « opérant », qui agit, du latin « operari », travailler. En droit, un argument inopérant est un argument qui ne peut pas changer la décision.",
  },
  "Réversibilité": {
    scene: "Avant de casser le mur entre la cuisine et le salon, l'architecte a parlé de réversibilité : une cloison légère, qu'on pourrait remonter si la famille s'agrandissait.",
    origine: "Du latin « revertere », revenir. En physique, une transformation réversible peut se faire dans les deux sens ; en droit, la pension de réversibilité revient au conjoint d'une personne décédée.",
  },
  "Motion de censure": {
    scene: "Au journal de 20 heures, on annonçait le vote d'une motion de censure. Son grand-père a monté le son : « Si elle passe, le gouvernement tombe ce soir. »",
    origine: "Prévue par la Constitution française de 1958 (article 49). Elle doit être signée par au moins un dixième des députés et votée par la majorité absolue de l'Assemblée. Elle a rarement abouti : en 1962, puis en 2024.",
  },
  "Incantatoire": {
    scene: "Le coach répétait « il faut y croire » à chaque mi-temps. Un discours incantatoire : beau à entendre, mais l'équipe perdait toujours trois à zéro.",
    origine: "De « incantation », du latin « incantare », prononcer une formule magique, de « cantare », chanter. Un discours incantatoire compte sur la répétition des mots plus que sur les actes.",
  },
  "Tirer sur la corde": {
    scene: "Il empruntait la voiture de sa sœur tous les week-ends et la rendait le réservoir vide. Un dimanche, elle a gardé les clés : il avait trop tiré sur la corde.",
    origine: "L'image est simple : à force de tirer sur une corde, elle finit par casser. On dit aussi « la corde va casser » pour annoncer qu'une patience arrive à sa limite.",
  },
  "Tournée générale": {
    scene: "Pour fêter son nouveau poste, il a lancé une tournée générale. Le patron du bar a applaudi, et douze inconnus ont trinqué à sa santé.",
    origine: "La « tournée », c'est le tour de table des verres qu'une personne offre. « Générale » : pour tout le monde dans la salle, même ceux qu'on ne connaît pas.",
  },
  "À bout de nerfs": {
    scene: "Après trois nuits sans sommeil avec le bébé, elle était à bout de nerfs : elle a fondu en larmes parce que la cuillère était tombée par terre.",
    origine: "Au bout d'une chose, il n'en reste plus. On imaginait autrefois les nerfs comme des fils tendus qui transmettent l'énergie : à bout de nerfs, la réserve est épuisée.",
  },
  "Avoir un grain": {
    scene: "Sa tante parle à ses plantes, les appelle par leur prénom et leur lit le journal le matin. Elle a un grain, mais ses tomates sont les plus belles du village.",
    origine: "Sans doute un raccourci de « avoir un grain de folie » : une petite dose, juste un grain. Le mot rappelle aussi le « grain » des marins, le coup de vent soudain.",
  },
  "Se raccrocher à": {
    scene: "Pendant le confinement, il se raccrochait à une habitude : un café à la fenêtre à sept heures, en regardant la boulangerie d'en face ouvrir.",
    origine: "De « raccrocher », accrocher de nouveau. L'image est celle d'une personne qui tombe et saisit une branche ou une corde pour ne pas sombrer.",
  },
  "Système nerveux autonome": {
    scene: "En pleine nuit, il dort à poings fermés, et pourtant son cœur bat, il respire, son estomac digère. C'est le système nerveux autonome qui travaille pendant qu'il rêve.",
    origine: "Le mot « autonome » vient du grec « autos », soi-même, et « nomos », la loi : il se gouverne tout seul, sans notre volonté. Le terme a été proposé par le physiologiste anglais John Langley à la fin du XIXᵉ siècle.",
  },
  "Système nerveux sympathique": {
    scene: "Un chien surgit en aboyant derrière la grille : son cœur s'emballe, ses mains deviennent moites, ses jambes sont prêtes à courir. Le système sympathique vient de s'allumer.",
    origine: "On pensait autrefois que ces nerfs mettaient les organes en « sympathie », c'est-à-dire en relation, du grec « sun », avec, et « pathos », ce qu'on ressent. Il prépare au combat ou à la fuite.",
  },
  "Système nerveux parasympathique": {
    scene: "Après le repas de dimanche, allongée dans le hamac, elle sent son cœur ralentir et ses paupières devenir lourdes. Le parasympathique a repris la main.",
    origine: "Du grec « para », à côté : le système qui fonctionne à côté du sympathique, et souvent en sens inverse. On dit qu'il gère le repos et la digestion. Une respiration lente et profonde aide à l'activer.",
  },
  "Être dans le même bateau": {
    scene: "La veille de l'examen, toute la promo révisait à la bibliothèque jusqu'à minuit. « On est tous dans le même bateau », disait l'un en partageant ses fiches. Lui, au moins, le pensait.",
    origine: "L'image est celle d'un navire en mer : passagers et équipage partagent le même sort, s'il coule, tout le monde coule. On dit aussi « être embarqué dans la même galère ».",
  },
  "Galère": {
    scene: "Trouver un appart à Paris en septembre, c'est la galère : quarante personnes à chaque visite, et un dossier qu'on recopie le soir jusqu'à minuit.",
    origine: "La galère était un navire de guerre à rames, où ramaient les condamnés, les « galériens ». Chez Molière, dans Les Fourberies de Scapin, Géronte répète : « Que diable allait-il faire dans cette galère ? »",
  },
  // Série 33 : note du 2026-12-10 (lectures de Jung ; Notre-Dame de Paris, Hugo ; expressions)
  "Je puis": {
    scene: "Au téléphone avec la banque, il s'est surpris à dire « je puis vous assurer que ce virement est bien parti ». Son colocataire a levé un sourcil.",
    origine: "Ancienne forme du verbe pouvoir, qui a survécu dans la langue soutenue. Dans la question, elle reste obligatoire : on dit « puis-je ? », jamais « peux-je ? ».",
  },
  "Teigne": {
    scene: "Son pull préféré était criblé de petits trous : une teigne s'était installée dans l'armoire. Et sa voisine, une vraie teigne, lui a reproché de secouer le pull par la fenêtre.",
    origine: "Du latin « tinea », ver, mite. Le mot désigne la larve qui ronge la laine, une maladie du cuir chevelu, puis, au figuré, quelqu'un de hargneux qui ne lâche rien.",
  },
  "Autant que faire se peut": {
    scene: "Le médecin lui a conseillé d'éviter le sucre autant que faire se peut. Elle a hoché la tête en pensant au gâteau d'anniversaire du lendemain.",
    origine: "Tournure ancienne où « se pouvoir » veut dire « être possible » : autant que faire (la chose) est possible. On la garde telle quelle, comme un bloc.",
  },
  "Privat-docent": {
    scene: "Avant de devenir célèbre, le jeune médecin donnait ses cours comme privat-docent : un amphithéâtre presque vide, quelques étudiants curieux, et l'envie d'en faire plus.",
    origine: "De l'allemand « Privatdozent », enseignant privé. Dans les universités allemandes et suisses, il avait le droit d'enseigner sans être professeur titulaire. Jung l'a été à Zurich avant de renoncer à ce poste.",
  },
  "Tabler sur": {
    scene: "Pour le pique-nique, ils tablaient sur vingt personnes. Il en est venu quarante, et les sandwiches ont été coupés en deux, puis en quatre.",
    origine: "Au départ, un terme du jeu de tables, l'ancêtre du trictrac : « tabler », c'était poser ses pions sur la table et compter ses coups. D'où l'idée de compter sur quelque chose.",
  },
  "Sub specie aeternitatis": {
    scene: "Il ruminait encore sa dispute de la veille. Son amie lui a dit : « Regarde ça sub specie aeternitatis : dans cent ans, qui s'en souviendra ? » Il a ri, et c'était déjà moins lourd.",
    origine: "Formule latine du philosophe Spinoza, dans son Éthique : comprendre les choses du point de vue de l'éternité, et non de notre petit moment présent.",
  },
  "Chaire": {
    scene: "Dans la vieille église du village, la chaire en bois sculpté domine encore la nef. Plus personne n'y monte, mais les enfants rêvent d'y grimper pour faire un discours.",
    origine: "Du latin « cathedra », siège. On parle de la chaire du prédicateur et de la chaire du professeur. La cathédrale est l'église où se trouve le siège de l'évêque, et « chaise » est le même mot qui a changé de forme.",
  },
  "Mandala": {
    scene: "Chaque matin, avant d'ouvrir ses mails, elle colorie un mandala pendant dix minutes. Les cercles se remplissent, et sa tête se vide.",
    origine: "Du sanskrit « mandala », cercle. Dans l'hindouisme et le bouddhisme, c'est une image du cosmos. Jung en a dessiné presque chaque jour pendant une période de sa vie : il y voyait une image du Soi, du centre de la personne.",
  },
  "Propension": {
    scene: "Il a une propension à tout remettre au lendemain. Sa déclaration d'impôts l'attend depuis trois semaines, rangée bien en vue, sous une pile de magazines.",
    origine: "Du latin « propensio », penchant, de « propendere », pencher en avant. Une propension, c'est une pente naturelle sur laquelle on glisse facilement.",
  },
  "Utilitarisme": {
    scene: "En cours de philo, le prof a posé le dilemme : sacrifier une personne pour en sauver cinq ? Les utilitaristes de la classe ont levé la main tout de suite.",
    origine: "Doctrine des philosophes anglais Jeremy Bentham et John Stuart Mill : une action est bonne si elle produit le plus grand bonheur pour le plus grand nombre. Au sens courant, le mot vise aussi un esprit qui ne voit que l'utile.",
  },
  "Journellement": {
    scene: "La boulangère voit journellement les mêmes visages : la dame au chien à sept heures, l'étudiant pressé à huit heures, le monsieur aux croissants à neuf heures.",
    origine: "De « journel », ancien adjectif qui voulait dire quotidien, tiré de « jour ». Le mot est un peu soutenu ; à l'oral, on dit plutôt « tous les jours ».",
  },
  "Sente": {
    scene: "Derrière la maison de ses grands-parents, une sente descend à travers les ronces jusqu'à la rivière. Ils l'appelaient le chemin secret.",
    origine: "Du latin « semita », petit chemin. Le mot « sentier » en vient aussi. La sente est encore plus étroite : on y passe un par un.",
  },
  "Individuation": {
    scene: "À quarante ans, elle a quitté son poste à la banque pour devenir céramiste. Sa psy parle d'individuation ; sa mère, de crise. Elle, elle dit simplement qu'elle se sent enfin elle-même.",
    origine: "Du latin « individuus », qui ne peut pas être divisé. Chez Jung, l'individuation est le chemin d'une vie : intégrer ses parts inconscientes pour devenir un être entier, unique.",
  },
  "Circumambulation": {
    scene: "Au temple, les pèlerins faisaient lentement le tour du stupa, toujours dans le même sens, en murmurant une prière. Elle les a suivis, sans connaître les mots, juste le rythme.",
    origine: "Du latin « circum », autour, et « ambulare », marcher. Beaucoup de religions tournent autour d'un lieu sacré. Jung reprenait l'image : on ne va pas droit au centre de soi, on en fait le tour, en se rapprochant.",
  },
  "Magnolia": {
    scene: "Chaque printemps, le magnolia de la cour fleurit avant même d'avoir des feuilles. Pendant dix jours, tout l'immeuble descend prendre des photos.",
    origine: "Nommé au XVIIIᵉ siècle par le botaniste Charles Plumier en l'honneur de Pierre Magnol, directeur du jardin botanique de Montpellier.",
  },
  "Salutaire": {
    scene: "Sa chute à vélo a été salutaire : depuis, il porte un casque, il ralentit dans les descentes et il ne regarde plus son téléphone en roulant.",
    origine: "Du latin « salutaris », de « salus », la santé, le salut. Ce qui est salutaire fait du bien, même quand ça ne fait pas plaisir sur le moment.",
  },
  "À proprement parler": {
    scene: "« Ce n'est pas, à proprement parler, un restaurant », a-t-il prévenu. C'était une cuisine au fond d'une cour, quatre tables et une grand-mère aux fourneaux. Le meilleur repas de leur séjour.",
    origine: "Littéralement : en parlant de façon propre, c'est-à-dire exacte. La formule sert à corriger un mot trop large ou trop vague.",
  },
  "Actus gratiae": {
    scene: "Après des semaines de blocage, l'idée de son roman lui est venue sous la douche, entière, évidente. Elle n'a rien fait pour la mériter : un actus gratiae, disait-elle en riant.",
    origine: "Latin : acte de grâce. En théologie, la grâce est un don que l'on reçoit sans l'avoir gagné. Jung parlait ainsi des intuitions qui surgissent d'elles-mêmes.",
  },
  "Prendre son essor": {
    scene: "Sa petite boutique en ligne de bougies a pris son essor le jour où une influenceuse en a montré une dans une vidéo. Trois cents commandes en une nuit.",
    origine: "« Essor » vient du vieux verbe « essorer », qui voulait dire exposer à l'air, s'élancer dans l'air. L'essor, c'est d'abord l'envol d'un oiseau, puis le développement de toute chose.",
  },
  "Ultérieur": {
    scene: "La réunion a été reportée à une date ultérieure. Tout le monde a compris : jamais.",
    origine: "Du latin « ulterior », qui est au-delà, plus loin. Son contraire est « antérieur », qui vient avant.",
  },
  "Genèse": {
    scene: "Dans les bonus du film, le réalisateur raconte la genèse de son histoire : un fait divers lu dans un train, griffonné sur un ticket, puis dix ans de réécriture.",
    origine: "Du grec « genesis », naissance, origine. La Genèse est le premier livre de la Bible, celui qui raconte la création du monde.",
  },
  "Tributaire": {
    scene: "Son humeur est tributaire de la météo : grand soleil, elle chante ; ciel gris, elle se recouche après le réveil.",
    origine: "Du latin « tributum », l'impôt. Un peuple tributaire payait un tribut à un autre, donc il en dépendait. Une rivière tributaire se jette dans une autre.",
  },
  "Néoplatonisme": {
    scene: "En lisant Jung, il tombe sans cesse sur le néoplatonisme. Il a fini par acheter un petit livre sur Plotin, qu'il lit dans le métro, en soulignant au crayon.",
    origine: "Courant né au IIIᵉ siècle autour de Plotin. Pour lui, tout émane de l'Un, comme la lumière d'une source, et l'âme cherche à y remonter. Il a beaucoup inspiré la mystique chrétienne et l'alchimie.",
  },
  "Indigence": {
    scene: "Le dossier était d'une indigence rare : trois pages, dont une de titre. Le professeur l'a rendu avec un seul mot dans la marge : « Et ? »",
    origine: "Du latin « indigentia », besoin, de « indigere », manquer. L'indigence est la grande pauvreté ; au figuré, la pauvreté d'une idée ou d'un travail.",
  },
  "Thalamus": {
    scene: "En cours de biologie, la prof a comparé le thalamus à un standard téléphonique : tout ce qu'on voit, entend ou touche y passe avant d'arriver au cortex.",
    origine: "Du grec « thalamos », chambre, chambre nuptiale. Les anatomistes ont donné ce nom à cette zone cachée au cœur du cerveau, comme une pièce intérieure.",
  },
  "Essorillement": {
    scene: "Au musée de la Justice, une vitrine présentait les châtiments d'autrefois. Devant le panneau sur l'essorillement, un enfant s'est bouché les oreilles, par réflexe.",
    origine: "De « oreille » : essoriller, c'est couper les oreilles. On l'infligeait jadis aux voleurs et aux criminels, et on le faisait aussi à certains chiens.",
  },
  "Moellon": {
    scene: "En rénovant la vieille grange, ils ont gratté l'enduit et découvert les moellons : des pierres irrégulières, posées à la main il y a deux siècles.",
    origine: "Mot d'origine incertaine. Le moellon est une pierre à peine taillée, qu'on noie dans le mortier pour monter un mur, contrairement à la pierre de taille, bien équarrie.",
  },
  "À contrecœur": {
    scene: "Il a prêté sa console à son petit cousin à contrecœur, en répétant trois fois de ne pas toucher à sa sauvegarde.",
    origine: "Le contrecœur est d'abord le fond d'une cheminée. Au figuré, agir à contrecœur, c'est agir contre son cœur, contre son envie.",
  },
  "Chiourme": {
    scene: "Dans le film, on entend la chiourme avant de la voir : le claquement des rames, les chaînes, le cri du garde-chiourme qui donne la cadence.",
    origine: "De l'italien « ciurma », équipage de rameurs, qui viendrait du grec « keleusma », le chant qui rythmait les coups de rame. Le garde-chiourme surveillait les forçats.",
  },
  "Ardillon": {
    scene: "L'ardillon de sa ceinture s'est cassé au mariage de sa cousine. Il a passé la soirée à remonter discrètement son pantalon.",
    origine: "Mot ancien d'origine incertaine. L'ardillon est la petite pointe qui entre dans le trou de la ceinture ; c'est aussi la pointe recourbée d'un hameçon.",
  },
  "Ballotter": {
    scene: "Ballotté entre deux offres d'emploi, il a fait un tableau des avantages, puis un deuxième, puis il a tiré à pile ou face.",
    origine: "De « ballotte », une petite balle. Ballotter, c'est être lancé d'un côté à l'autre comme une balle, au gré des vagues ou des décisions des autres.",
  },
  "Calleux": {
    scene: "Après six mois de guitare, il montrait fièrement ses doigts calleux : la corne au bout des doigts, la preuve qu'il s'entraînait vraiment.",
    origine: "Du latin « callosus », de « callum », la peau durcie. Dans le cerveau, le corps calleux est le pont de fibres qui relie les deux moitiés.",
  },
  "Livrée": {
    scene: "À l'entrée du grand hôtel, un portier en livrée bordeaux et boutons dorés lui a ouvert la porte. Il s'est senti, pour une minute, dans un film d'époque.",
    origine: "Du verbe « livrer » : la livrée, c'était à l'origine les vêtements livrés par le seigneur à ses gens. On parle aussi de la livrée d'un animal, son pelage ou son plumage.",
  },
  "Tourmenteur juré": {
    scene: "Au chapitre du pilori, Hugo fait monter un personnage sinistre : le tourmenteur juré, celui dont le métier officiel est de faire souffrir.",
    origine: "« Tourmenteur » vient de « tourment », la torture. « Juré » signifie qu'il avait prêté serment pour exercer cette charge, au service de la justice du roi.",
  },
  "Colonne torse": {
    scene: "À Saint-Pierre de Rome, elle a levé les yeux vers le baldaquin du Bernin : quatre immenses colonnes torses en bronze, qui semblent tourner vers le ciel.",
    origine: "« Torse » vient du latin « torquere », tordre. On l'appelle aussi colonne salomonique, car on croyait que le temple de Salomon en avait de semblables.",
  },
  "Taon": {
    scene: "Au bord de la rivière, un taon lui a piqué le mollet. Il a sauté si haut que toute la famille en rit encore.",
    origine: "Du latin « tabanus ». Seule la femelle pique, pour se nourrir de sang. Le mot se prononce « ton », comme le « ton » d'une voix.",
  },
  "Lanière": {
    scene: "Les lanières de ses sandales lui ont laissé des marques blanches sur les pieds bronzés : un souvenir de vacances en forme de quadrillage.",
    origine: "De l'ancien français « lasne », courroie. Une lanière est une bande longue et étroite de cuir ou de tissu, qui sert à attacher, à porter ou à fouetter.",
  },
  "Roidir": {
    scene: "Chez Hugo, les muscles de Quasimodo « se roidissent » sous les coups. Elle a relu la phrase deux fois : ce vieux mot rendait la scène encore plus raide.",
    origine: "Forme ancienne de « raidir », de « roide », ancienne forme de « raide ». Au XVIIᵉ siècle, le son « oi » se prononçait souvent « è », d'où la forme moderne.",
  },
  "Prévôté": {
    scene: "En visitant le vieux quartier, le guide a montré une façade : « Ici siégeait la prévôté. On y jugeait les voleurs du marché. »",
    origine: "De « prévôt », du latin « praepositus », celui qui est placé devant, le chef. Le prévôt rendait la justice au nom du roi ou d'un seigneur ; la prévôté, c'est sa charge et son tribunal.",
  },
  "Flagellation": {
    scene: "Au musée, devant le tableau de la Flagellation du Christ, le guide a fait remarquer la lumière : tout le drame se joue dans le contraste entre l'ombre et le clair.",
    origine: "Du latin « flagellum », petit fouet. La flagellation était un châtiment public. Au figuré, on parle d'autoflagellation quand on se reproche tout sans cesse.",
  },
  "Pagne": {
    scene: "Pour la fête costumée sur le thème de la préhistoire, il est venu en pagne de fausse fourrure. En plein mois de janvier.",
    origine: "De l'espagnol « paño », pièce d'étoffe, du latin « pannus », morceau de tissu. On retrouve la même racine dans « panneau » et « pan ».",
  },
  "Bonnet carré": {
    scene: "Chez Hugo, la foule se moque des « bonnets carrés » et de leur jargon. Elle a compris en lisant la note : il parle des magistrats et des gens de loi.",
    origine: "Le bonnet carré était la coiffe des docteurs, des clercs et des magistrats. Hugo s'en sert pour désigner ces gens de justice qui parlent latin pour dire des choses simples.",
  },
  "Picador": {
    scene: "Dans le roman qu'il lisait, le picador s'avance sur son cheval caparaçonné, la longue pique en avant. Hugo compare ainsi le peuple qui tourmente Quasimodo à une arène.",
    origine: "De l'espagnol « picar », piquer. Dans la corrida, le picador est le cavalier qui affaiblit le taureau avec sa pique, avant l'entrée des banderilleros.",
  },
  "Banderille": {
    scene: "Hugo compare les injures lancées à Quasimodo à des banderilles : chaque moquerie se plante et s'ajoute à la précédente.",
    origine: "De l'espagnol « banderilla », petite bannière, à cause des rubans de couleur qui l'ornent. On la plante dans le cou du taureau pendant la corrida.",
  },
  "Pantelant": {
    scene: "Il est arrivé au sommet de la tour Eiffel à pied, pantelant, rouge, le cœur battant à tout rompre. Elle l'attendait en haut, sortie de l'ascenseur.",
    origine: "Du verbe ancien « panteler », haleter, qui serait lié à « pantois ». Un être pantelant respire par saccades, épuisé, ou bouleversé par une émotion.",
  },
  "Faire la moue": {
    scene: "Quand le serveur a annoncé qu'il n'y avait plus de tiramisu, elle a fait la moue. Il est revenu cinq minutes plus tard avec la dernière part, trouvée en cuisine.",
    origine: "Mot ancien d'origine germanique, qui désignait la grimace qu'on fait avec les lèvres. La moue dit la bouderie, le dédain ou le doute.",
  },
  "Périphrase": {
    scene: "Au lieu de dire Paris, l'animateur répétait « la Ville lumière ». Au bout de la troisième périphrase, tout le monde avait compris qu'il avait un texte à placer.",
    origine: "Du grec « periphrasis », de « peri », autour, et « phrasis », la manière de dire : on tourne autour du mot. Hugo appelle ainsi le soleil « le grand-duc des chandelles ».",
  },
  "Briguer": {
    scene: "Elle brigue le poste de déléguée de classe depuis la sixième. Cette année, elle a fait des affiches, des badges et même un petit discours filmé.",
    origine: "De « brigue », manœuvre pour obtenir quelque chose, venu de l'italien « briga », querelle, tracas. Briguer, c'est chercher à obtenir avec ardeur, parfois par intrigue.",
  },
  "Arbalétrier": {
    scene: "Dans le jeu vidéo, il a posté ses arbalétriers sur les remparts. Le château a tenu trois vagues d'assaut avant de tomber.",
    origine: "De « arbalète », du latin « arcuballista », arc et machine de jet. Plus lente que l'arc, l'arbalète était plus puissante et demandait moins d'entraînement.",
  },
  "Rinceau": {
    scene: "En levant les yeux dans l'église, elle a remarqué les rinceaux peints au plafond : des feuilles d'acanthe qui s'enroulent sans fin, comme une vigne en or.",
    origine: "Du latin populaire « ramusculus », petit rameau. Le rinceau est un ornement de feuillages enroulés, très présent dans l'art romain et à la Renaissance.",
  },
  "Solive": {
    scene: "En arrachant le faux plafond, ils ont découvert les solives anciennes, en chêne, noircies par le temps. Ils ont décidé de les laisser apparentes.",
    origine: "De « sole », pièce de bois posée à plat, du latin « solum », le sol. Les solives soutiennent le plancher, posées en parallèle entre les grosses poutres.",
  },
  "Bahut": {
    scene: "Dans le grenier de sa grand-mère, un vieux bahut en bois sculpté contenait tout : des lettres, des dentelles, un uniforme d'écolier. Le même qu'elle portait au bahut, disait-elle.",
    origine: "Le bahut était d'abord un coffre de voyage, puis un buffet. Au XIXᵉ siècle, les élèves l'ont pris pour désigner leur lycée, par dérision.",
  },
  "Chatoyer": {
    scene: "Sous les lumières du bar, sa robe de paillettes chatoyait à chaque mouvement : bleu, puis vert, puis violet.",
    origine: "De « chat » : chatoyer, c'est briller comme l'œil d'un chat, avec des reflets qui changent selon l'angle. On parle aussi d'un style chatoyant, riche et coloré.",
  },
  "Banneret": {
    scene: "Dans le roman historique, le chevalier banneret plante sa bannière carrée dans le sol, et ses hommes viennent se ranger derrière lui.",
    origine: "De « bannière ». Le chevalier banneret était assez puissant pour lever ses propres troupes et les mener sous sa bannière, contrairement au simple chevalier.",
  },
  "Bravache": {
    scene: "Sur le parking, il jouait les bravaches : « Même pas peur. » Puis une guêpe s'est posée sur son bras, et il a couru jusqu'à la voiture.",
    origine: "De l'italien « bravaccio », mauvais brave, de « bravo », courageux. Le bravache fait du bruit pour paraître courageux, sans l'être vraiment.",
  },
  "Physionomiste": {
    scene: "Le physionomiste de la boîte de nuit l'a reconnu d'un regard : « Toi, tu étais là samedi, et tu as cassé un verre. » Il est rentré chez lui.",
    origine: "De « physionomie », du grec « physis », la nature, et « gnômôn », celui qui connaît : celui qui sait lire les visages. À l'entrée des boîtes, c'est le videur qui choisit qui entre.",
  },
  "Fourbir": {
    scene: "La veille du débat, elle fourbissait ses arguments sur des fiches, avec des chiffres et des exemples, pour ne rien laisser au hasard.",
    origine: "D'un mot germanique qui voulait dire nettoyer. Fourbir une arme, c'était l'astiquer jusqu'à la faire briller. « Fourbir ses armes » veut dire se préparer à la lutte.",
  },
  "Accordée": {
    scene: "Dans la pièce de théâtre, le vieux marchand présente son accordée à toute la ville. Le public sait déjà qu'elle en aime un autre.",
    origine: "Participe du verbe « accorder » : la jeune fille dont on a accordé la main. Le mot est vieilli ; on dit aujourd'hui fiancée.",
  },
  "Incunable": {
    scene: "À la bibliothèque, on lui a montré un incunable sous verre : une page imprimée en 1480, aux lettres noires et rouges, encore aussi nettes qu'au premier jour.",
    origine: "Du latin « incunabula », les langes, le berceau. Les incunables sont les livres nés au berceau de l'imprimerie, avant 1501.",
  },
  "Seigneurial": {
    scene: "Le gîte était une ancienne demeure seigneuriale : une cheminée où l'on tenait debout, des fenêtres à meneaux et une table pour vingt personnes.",
    origine: "De « seigneur », du latin « senior », plus âgé. Le seigneurial est ce qui appartient au seigneur, ou ce qui en a la grandeur.",
  },
  "Solve et coagula": {
    scene: "Après sa rupture, elle avait tout démonté : sa routine, ses amis, sa ville. Puis tout s'était recomposé autrement. Solve et coagula, disait-elle, en citant les alchimistes.",
    origine: "Devise latine des alchimistes : dissous, puis coagule. Il faut défaire la matière pour la recomposer sous une forme plus noble. Jung y voyait une image de la transformation intérieure.",
  },
  "Tenir en haleine": {
    scene: "La série l'a tenu en haleine jusqu'à trois heures du matin. Chaque épisode finissait sur une question, et il appuyait sur « suivant ».",
    origine: "L'haleine est le souffle. Tenir quelqu'un en haleine, c'est le garder dans l'attente, le souffle suspendu, sans lui laisser le temps de respirer.",
  },
  "Opus magnum": {
    scene: "L'écrivain travaillait depuis vingt ans à son opus magnum : une trilogie de deux mille pages, dont personne n'avait lu une ligne.",
    origine: "Latin : la grande œuvre. Pour les alchimistes, c'était le Grand Œuvre, la transformation de la matière en or ou en pierre philosophale. On parle aussi du « magnum opus » d'un artiste, son chef-d'œuvre.",
  },
  "Épiméthée": {
    scene: "Prométhée avait prévenu son frère : n'accepte aucun cadeau des dieux. Épiméthée a pourtant épousé Pandore, et la jarre s'est ouverte.",
    origine: "En grec, Prométhée est « celui qui réfléchit avant », Épiméthée « celui qui réfléchit après ». Le poète suisse Carl Spitteler en a tiré un poème, que Jung commente dans Types psychologiques.",
  },
  "Tao": {
    scene: "Sur la tasse de son oncle, un petit texte du Tao Te King : « Le voyage de mille lieues commence par un pas. » Il le lit chaque matin, avant le café.",
    origine: "Du chinois « dao », la voie, le chemin. Dans le taoïsme, attribué au sage Lao-tseu, le Tao est le principe qui fait couler toute chose, qu'on ne peut pas définir.",
  },
  "Libido": {
    scene: "Dans son livre sur Jung, il souligne un passage : la libido n'est pas seulement sexuelle, c'est l'énergie de la vie, celle qui pousse à créer, à aimer, à chercher.",
    origine: "Latin : désir, envie. Chez Freud, c'est l'énergie de la pulsion sexuelle. Jung l'a élargie à toute l'énergie psychique, et c'est une des raisons de leur rupture.",
  },
  "Surmoi": {
    scene: "Devant la troisième part de pizza, son surmoi lui parlait avec la voix de sa mère : « Tu vas avoir mal au ventre. » Elle a pris la part quand même.",
    origine: "Traduction de l'allemand « Über-Ich », le moi d'au-dessus, chez Freud. C'est la voix intérieure qui juge et interdit, formée par les règles reçues dans l'enfance.",
  },
  "Assidûment": {
    scene: "Il a suivi assidûment ses cours d'espagnol pendant un an, sans en manquer un seul. À Séville, il a commandé ses tapas sans hésiter.",
    origine: "De « assidu », du latin « assiduus », qui est assis auprès, qui reste là. Faire une chose assidûment, c'est y revenir avec régularité et application.",
  },
  "Paracelse": {
    scene: "Sur un mur de la pharmacie, une vieille gravure de Paracelse, la main sur le pommeau de son épée. Le pharmacien raconte qu'il est le père de la toxicologie.",
    origine: "Médecin et alchimiste suisse (1493-1541), de son vrai nom Theophrastus von Hohenheim. On lui doit cette idée : c'est la dose qui fait le poison. Jung lui a consacré plusieurs études.",
  },
  "Trinité": {
    scene: "En visitant la chapelle, elle a remarqué le triangle peint au plafond, avec un œil au milieu. Le guide a expliqué : c'est un symbole de la Trinité.",
    origine: "Du latin « trinitas », de « trini », trois à la fois. Le dogme de la Trinité affirme un seul Dieu en trois personnes. Jung s'est demandé ce que deviendrait ce symbole s'il avait quatre termes.",
  },
  "Hypnagogique": {
    scene: "Juste avant de s'endormir, il voit parfois des visages, des paysages, des couleurs qui défilent. Son ami lui a appris le mot : des images hypnagogiques.",
    origine: "Du grec « hupnos », le sommeil, et « agôgos », qui conduit : ce qui mène au sommeil. Le moment inverse, celui du réveil, s'appelle hypnopompique.",
  },
  "Anthropos": {
    scene: "Dans le texte gnostique qu'il lisait, l'Anthropos est l'Homme de lumière tombé dans la matière. Il a pensé que c'était une belle image de chacun de nous.",
    origine: "Mot grec qui veut dire homme, être humain. On le retrouve dans « anthropologie ». Chez les gnostiques et chez Jung, l'Anthropos est l'Homme primordial, image de l'être humain complet.",
  },
  "Adjoindre": {
    scene: "Pour le déménagement, le chef d'équipe lui a adjoint deux costauds et un diable. Le piano est monté au cinquième en vingt minutes.",
    origine: "Du latin « adjungere », joindre à. On le retrouve dans « adjoint », celui qu'on associe à un autre pour l'aider, comme l'adjoint au maire.",
  },
  "Ichtyologie": {
    scene: "Passionné d'ichtyologie, son voisin a transformé son salon en aquarium géant. Il connaît le nom latin de chacun de ses quarante poissons.",
    origine: "Du grec « ikhthus », poisson, et « logos », étude. Les premiers chrétiens dessinaient un poisson, « ikhthus », dont les lettres formaient en grec les initiales de Jésus-Christ, Fils de Dieu, Sauveur.",
  },
  "Ostentatoire": {
    scene: "Il est venu au barbecue en voiture de sport, montre en or et lunettes de marque. Un luxe si ostentatoire que tout le monde a parlé de la voiture, et personne de lui.",
    origine: "Du latin « ostentare », montrer avec insistance, faire étalage. Ce qui est ostentatoire est fait pour être vu.",
  },
  "Thériomorphe": {
    scene: "Au musée égyptien, l'enfant comptait les dieux thériomorphes : Anubis à tête de chacal, Horus à tête de faucon, Sobek à tête de crocodile.",
    origine: "Du grec « thêrion », bête sauvage, et « morphê », forme. Les dieux, les esprits ou les symboles de rêve prennent souvent une forme animale ; Jung y voyait la part instinctive de la psyché.",
  },
  "Eunuque": {
    scene: "Dans la série historique, l'eunuque du palais en sait plus que tous les ministres : il écoute, se tait, et tire les fils dans l'ombre.",
    origine: "Du grec « eunoukhos », de « eunê », le lit, et « ekhein », garder : le gardien de la chambre. Dans les cours anciennes, les eunuques servaient souvent de conseillers.",
  },
  "Aiôn": {
    scene: "Sur la couverture du livre de Jung, un seul mot : Aiôn. Elle a cherché ce qu'il voulait dire, et s'est retrouvée à lire sur l'ère du Poisson et le symbole du Christ.",
    origine: "Mot grec qui veut dire l'éternité, mais aussi la durée d'une vie, une ère. Il a donné « éon ». Jung en a fait le titre d'un livre en 1951.",
  },
  "Escompter": {
    scene: "Il escomptait une augmentation après son excellent bilan. Il a reçu une plante verte et une carte de remerciements.",
    origine: "De l'italien « scontare », décompter. En banque, escompter un effet, c'est avancer l'argent avant son échéance contre une retenue. Au sens courant, c'est compter sur quelque chose d'avance.",
  },
  "Flanqué de": {
    scene: "Il est arrivé à la soirée flanqué de ses deux petits frères, que ses parents l'avaient obligé à emmener.",
    origine: "De « flanc », le côté. Flanquer, c'était d'abord défendre les côtés d'une armée ou d'un château. Être flanqué de quelqu'un, c'est l'avoir à ses côtés, souvent malgré soi.",
  },
  "Bigrement": {
    scene: "« C'est bigrement bon », a dit le grand-père en goûtant le gâteau de son petit-fils. C'était le plus beau compliment qu'il savait faire.",
    origine: "De « bigre », juron adouci qui remplace « bougre ». C'est un mot familier mais pas grossier, un peu vieillot et plein de charme.",
  },
  "Borné": {
    scene: "Il refusait de goûter quoi que ce soit de vert. Sa sœur le traitait de borné ; il répondait qu'il avait des principes.",
    origine: "De « borne », la pierre qui marque une limite. Un esprit borné est enfermé dans des limites étroites, sans voir au-delà.",
  },
  "Se rebiffer": {
    scene: "Après des années à tout accepter, elle s'est rebiffée le jour où son chef lui a demandé de travailler le jour de Noël.",
    origine: "Mot d'origine incertaine, peut-être une onomatopée qui imite le mouvement brusque de quelqu'un qui se redresse. Se rebiffer, c'est refuser de se laisser faire.",
  },
  "Byzantinisme": {
    scene: "La réunion du syndic a duré deux heures sur la couleur des boîtes aux lettres. Du pur byzantinisme, a soupiré sa voisine en partant.",
    origine: "De Byzance, l'ancienne Constantinople. Selon une légende, ses théologiens discutaient du sexe des anges pendant que les Turcs assiégeaient la ville, en 1453. D'où les « querelles byzantines ».",
  },
  "Tathagata": {
    scene: "En lisant le texte bouddhiste, elle s'est arrêtée sur ce titre étrange du Bouddha : le Tathagata. Le mot lui est resté dans la tête toute la journée.",
    origine: "Mot du sanskrit et du pali, qui peut se lire « ainsi venu » ou « ainsi allé ». C'est le nom que le Bouddha se donne lui-même : celui qui est passé de l'autre côté.",
  },
  "Mysterium conjunctionis": {
    scene: "Dans son carnet, il a recopié le titre du dernier grand livre de Jung, Mysterium conjunctionis, et dessous : le chaud et le froid, le jour et la nuit, le masculin et le féminin.",
    origine: "Latin : le mystère de la conjonction. Pour les alchimistes, l'union des contraires, souvent représentée par le mariage du roi et de la reine. Jung y voyait le cœur de l'individuation.",
  },
  "Aere perennius": {
    scene: "Sur la tombe du poète, une simple inscription : Aere perennius. Elle a compris plus tard : il disait que ses vers dureraient plus longtemps que le bronze.",
    origine: "Latin : plus durable que l'airain. Le poète Horace l'écrit dans ses Odes : « J'ai achevé un monument plus durable que l'airain. » Il parlait de son œuvre.",
  },
  "Hurluberlu": {
    scene: "Au marché, un hurluberlu en cape et chapeau haut de forme vendait des savons en récitant des poèmes. Il a tout vendu avant midi.",
    origine: "Mot d'origine incertaine, attesté depuis le XVIᵉ siècle. Sa sonorité bondissante va bien avec ce qu'il désigne.",
  },
  "Libre arbitre": {
    scene: "Devant le rayon des céréales, trente-sept boîtes. Il s'est demandé si c'était cela, le libre arbitre, et il a pris les mêmes que d'habitude.",
    origine: "Du latin « liberum arbitrium », le libre jugement. Les philosophes et les théologiens se disputent depuis des siècles : choisissons-nous vraiment, ou sommes-nous déterminés ?",
  },
  "Hiatus": {
    scene: "Entre les deux saisons de sa série préférée, il y a eu un hiatus de trois ans. Elle avait oublié le nom de la moitié des personnages.",
    origine: "Du latin « hiatus », ouverture, bâillement. En grammaire, c'est la rencontre de deux voyelles, comme dans « il a été ». Au figuré, une coupure, un décalage.",
  },
  "Chtonien": {
    scene: "En visitant la grotte, le guide a éteint les lampes. Dans le noir total, avec le bruit de l'eau, tout le monde a senti quelque chose de chtonien.",
    origine: "Du grec « khthôn », la terre. Les dieux chtoniens sont ceux du monde souterrain, comme Hadès ou Perséphone. Jung parle de l'esprit chtonien : la part sombre, terrestre et instinctive.",
  },
  "Loggia": {
    scene: "Leur appartement à Florence avait une petite loggia couverte. Ils y prenaient le petit déjeuner en regardant les toits de tuiles.",
    origine: "Mot italien, de la même famille que « loge ». À Florence, la Loggia dei Lanzi, sur la place de la Seigneurie, abrite des statues sous ses arcades.",
  },
  "S'empêtrer": {
    scene: "En voulant expliquer pourquoi il était en retard, il s'est empêtré dans trois excuses différentes. Elle a fini par rire et lui a dit : « Dis juste que tu as oublié. »",
    origine: "Du latin populaire « impastoriare », entraver un animal au pâturage. S'empêtrer, c'est se prendre les pieds dans les liens, puis dans ses propres mots.",
  },
  "Hellénique": {
    scene: "Sur le ferry vers les Cyclades, il a vu le drapeau bleu et blanc flotter avec l'inscription « République hellénique ». Il a enfin compris d'où venait le mot.",
    origine: "Les Grecs s'appellent eux-mêmes les Hellènes, et leur pays l'Hellade. Le mot « Grecs » vient des Romains. L'époque hellénistique est celle qui suit Alexandre le Grand.",
  },
  "Psychagogue": {
    scene: "Pour lui, son prof de philo de terminale avait été un vrai psychagogue : pas seulement un professeur, quelqu'un qui l'avait conduit vers lui-même.",
    origine: "Du grec « psukhê », l'âme, et « agôgos », qui conduit. Dans l'Antiquité, Hermès guidait les âmes des morts. Le mot désigne celui qui guide les âmes, ou l'esprit de quelqu'un.",
  },
  "Méphistophélique": {
    scene: "Il a annoncé la fin de la partie avec un sourire méphistophélique : il gardait depuis le début la carte qui faisait perdre tout le monde.",
    origine: "De Méphistophélès, le diable à qui Faust vend son âme, dans la légende puis chez Goethe. Un sourire méphistophélique est malicieux, rusé, un peu inquiétant.",
  },
  "Anthroparion": {
    scene: "En lisant Jung, elle découvre l'anthroparion : un petit homme de plomb qui apparaît en rêve à l'alchimiste Zosime. Elle en a fait un dessin dans son carnet.",
    origine: "Du grec « anthrôpos », homme, avec un suffixe qui veut dire petit. Zosime de Panopolis, alchimiste grec, en parle dans ses visions. Jung y voyait des figures de transformation.",
  },
  "Homoncule": {
    scene: "Dans le deuxième Faust de Goethe, l'assistant Wagner fabrique un homoncule dans une fiole de verre. Le petit être parle, brille, et veut vivre pour de bon.",
    origine: "Du latin « homunculus », petit homme. Des alchimistes, dont on dit Paracelse, prétendaient pouvoir créer un petit être humain en laboratoire. En neurologie, l'homoncule est aussi une carte du corps dans le cerveau.",
  },
  "Dactyle": {
    scene: "En cours de latin, le prof tapait le rythme du vers sur la table : une longue, deux brèves. « Ça, c'est un dactyle, comme les trois os de votre doigt. »",
    origine: "Du grec « daktulos », doigt : une phalange longue, puis deux courtes. Dans la mythologie, les Dactyles étaient des génies forgerons du mont Ida, souvent comparés à des nains.",
  },
  "Gnome": {
    scene: "Son voisin collectionne les gnomes de jardin. Il y en a quarante, dont un en tenue de plongée, au bord de la mare.",
    origine: "Le mot a été popularisé par Paracelse au XVIᵉ siècle pour désigner les esprits de la terre, comme les ondines pour l'eau et les sylphes pour l'air.",
  },
  "Mercurius": {
    scene: "Dans le livre de Jung, Mercurius est partout : métal, esprit, serpent, enfant, vieillard. Il a fini par noter : c'est tout ce qui change.",
    origine: "Latin : Mercure, le dieu messager. Pour les alchimistes, c'était à la fois le métal liquide et l'esprit de la transformation. Jung lui a consacré un essai.",
  },
  "Instamment": {
    scene: "Le message de sa mère disait : « Je te prie instamment de rappeler ta grand-mère pour son anniversaire. » Il a appelé dans la minute.",
    origine: "De « instant », au sens ancien de pressant, du latin « instare », presser, insister. Demander instamment, c'est demander avec insistance.",
  },
  "À couper au couteau": {
    scene: "Quand son ex est entrée dans la salle, l'ambiance est devenue à couper au couteau. Même le DJ a baissé le son.",
    origine: "L'image est celle d'une matière si épaisse qu'il faudrait un couteau pour la trancher. On le dit d'un brouillard, d'un accent, ou d'une tension.",
  },
  "Cohorte": {
    scene: "La star est sortie de l'hôtel suivie d'une cohorte d'assistants, de gardes du corps et de photographes. Elle a juste voulu un café.",
    origine: "Du latin « cohors », unité de l'armée romaine ; une légion en comptait dix. Au figuré, c'est un groupe nombreux qui suit quelqu'un.",
  },
  "Avant-coureur": {
    scene: "Les premières hirondelles, signes avant-coureurs du printemps, sont arrivées sur les fils électriques. Sa grand-mère a rangé les gros pulls le jour même.",
    origine: "Littéralement, celui qui court devant. L'avant-coureur était l'éclaireur d'une armée ; au figuré, c'est ce qui annonce ce qui vient.",
  },
  "N'en déplaise à": {
    scene: "N'en déplaise à son frère, elle met de l'ananas sur sa pizza. Et elle le revendique.",
    origine: "Formule ancienne de politesse : même si cela ne plaît pas à. Elle sert aujourd'hui à affirmer quelque chose avec un sourire, malgré les critiques.",
  },
  "Détracteur": {
    scene: "Ses détracteurs disaient qu'il n'y arriverait jamais. À l'ouverture de sa boulangerie, il en a invité deux, et leur a offert le pain.",
    origine: "Du latin « detrahere », tirer vers le bas, rabaisser. Le détracteur cherche à diminuer la valeur de quelqu'un ou de quelque chose.",
  },
  "Prescription": {
    scene: "Elle a montré sa prescription au pharmacien. Le soir, devant un film de procès, elle a appris l'autre sens du mot : passé un certain délai, on ne peut plus poursuivre.",
    origine: "Du latin « praescribere », écrire en tête, ordonner. Le médecin prescrit un traitement ; en droit, la prescription est le délai au-delà duquel une action en justice n'est plus possible.",
  },
  "S'écharper": {
    scene: "Au repas de famille, les oncles se sont écharpés sur la meilleure façon de faire une raclette. La tante a sorti le fromage, et la paix est revenue.",
    origine: "De l'ancien verbe « charpir », déchirer, carder la laine. Écharper, c'est mettre en pièces ; s'écharper, c'est se disputer comme si on allait se déchiqueter.",
  },
  "Au gré de": {
    scene: "Ils ont voyagé au gré de leurs envies : pas de réservation, un train quand l'endroit leur plaisait moins, une semaine de plus quand ils l'aimaient.",
    origine: "Du latin « gratum », ce qui plaît. « Au gré de » veut dire selon la volonté ou le caprice de. Une feuille flotte au gré du vent.",
  },
  "S'insurger": {
    scene: "Quand le gérant a voulu supprimer la pause café, toute l'équipe s'est insurgée. La machine est restée.",
    origine: "Du latin « insurgere », se lever contre. On le retrouve dans « insurrection ». S'insurger, c'est protester vivement, se dresser contre.",
  },
  "Briller de mille feux": {
    scene: "Sous les projecteurs, la bague brillait de mille feux. Il a pris sa main, et elle a dit oui avant même qu'il pose la question.",
    origine: "Les « feux » d'un diamant sont les éclats de couleur que produit la lumière en le traversant. Mille, pour dire un nombre infini.",
  },
  // Série 34 : note du 2026-12-10 (Notre-Dame de Paris, Hugo ; biologie ; argot ; expressions)
  "Homéostasie": {
    scene: "Il fait 35 degrés dehors et tu transpires sans y penser : ton corps refroidit ta peau pour rester à 37. C'est l'homéostasie qui travaille en silence.",
    origine: "Du grec homoios, « semblable », et stasis, « état stable ». Le mot a été créé en 1926 par le physiologiste américain Walter Cannon, qui prolongeait l'idée de « milieu intérieur » de Claude Bernard.",
  },
  "Déontologie": {
    scene: "Le médecin a refusé de dire à la mère ce que son fils de vingt ans lui avait confié. « C'est une question de déontologie, madame. » Elle est repartie fâchée, mais rassurée pour la suite.",
    origine: "Du grec deon, « ce qu'il faut faire », et logos, « discours ». Le mot vient du philosophe anglais Jeremy Bentham, au début du 19ᵉ siècle.",
  },
  "Armorié": {
    scene: "Dans la vitrine de la brocante, une vieille chevalière armoriée : un lion debout sur un fond rayé. Le vendeur jurait qu'elle venait d'un château.",
    origine: "De armoiries, le blason d'une famille, lui-même tiré de armes : à l'origine, on peignait ces signes sur les boucliers pour se reconnaître au combat.",
  },
  "Colleté": {
    scene: "Chez Hugo, les dames de la noblesse jugent un homme « bien colleté » : il porte un col soigné, signe qu'il sait s'habiller.",
    origine: "De col, le collet du vêtement. Le mot a vieilli ; on garde surtout « collet monté », pour une personne raide et guindée.",
  },
  "Lingère": {
    scene: "Dans l'hôtel de luxe, la lingère connaît chaque drap par son numéro. Rien ne quitte la lingerie sans passer par ses mains.",
    origine: "De linge, lui-même venu du latin linum, « le lin ». La lingerie était d'abord la pièce où l'on rangeait le linge, avant de désigner les sous-vêtements.",
  },
  "Svelte": {
    scene: "Sur la vieille photo, la grand-mère à vingt ans, svelte dans sa robe d'été, pose devant un vélo. Personne ne la reconnaît du premier coup.",
    origine: "De l'italien svelto, « dégagé, vif ». Le mot est arrivé en français par le vocabulaire des peintres, pour parler des figures élancées.",
  },
  "Nonchalamment": {
    scene: "Il est arrivé à l'entretien avec dix minutes de retard et s'est assis nonchalamment, une main dans la poche. Le recruteur a noté quelque chose.",
    origine: "De nonchalant, ancien participe de chaloir, « importer, se soucier ». Le non-chalant est celui à qui rien ne chaut, à qui rien n'importe. On retrouve chaloir dans « peu me chaut ».",
  },
  "Harnois": {
    scene: "Le vieux chef de chantier, blanchi sous le harnois, sait au bruit d'une perceuse si le mur va tenir.",
    origine: "Ancienne forme de harnais. Au Moyen Âge, le mot désignait l'armure complète du chevalier. « Blanchi sous le harnois », c'est avoir vieilli dans son métier.",
  },
  "Soudard": {
    scene: "Chez Hugo, le beau capitaine a pris à l'armée des manières de soudard : il jure, il boit, et il a peur qu'un juron lui échappe devant les dames.",
    origine: "De l'ancien français soudoier, « soldat payé », tiré de solde. Le suffixe -ard a donné au mot son sens méprisant.",
  },
  "Baudrier": {
    scene: "Avant de grimper, le moniteur vérifie chaque baudrier en tirant d'un coup sec sur les boucles. Personne ne monte tant qu'il n'a pas hoché la tête.",
    origine: "Mot ancien, d'origine discutée. Il désignait la bande portée en écharpe qui tenait l'épée ; l'escalade a repris le mot pour son harnais.",
  },
  "Prendre le mors aux dents": {
    scene: "Il avait juste prévu de ranger son bureau. Il a pris le mors aux dents : à minuit, il avait vidé la cave, repeint l'entrée et trié dix ans de papiers.",
    origine: "Le mors est la barre de métal dans la bouche du cheval. Quand le cheval le serre entre ses dents, le cavalier ne peut plus le diriger : il s'emballe.",
  },
  "Suranné": {
    scene: "Elle a gardé le papier peint à fleurs de sa grand-mère. Ses amis le trouvent suranné ; elle, elle y voit tout un monde.",
    origine: "De sur et an : « qui a passé l'année ». C'était d'abord un mot de juriste pour un acte expiré depuis plus d'un an.",
  },
  "Point de mire": {
    scene: "Elle est arrivée au mariage en costume rouge vif. Pendant une heure, elle a été le point de mire de toute la salle, mariée comprise.",
    origine: "La mire est le petit repère au bout du canon qu'on aligne avec la cible. Le point de mire, c'est l'endroit visé, puis ce que tous les regards visent.",
  },
  "Damoiselle": {
    scene: "Chez Hugo, les nobles damoiselles regardent entrer la bohémienne et la trouvent, malgré elles, éblouissante. Leur jalousie s'organise sans un mot.",
    origine: "Ancienne forme de demoiselle, du latin populaire domnicella, « petite dame ». Le mot garde un parfum de château et de roman de chevalerie.",
  },
  "Prestement": {
    scene: "Le serveur a rattrapé prestement le verre qui tombait du plateau, sans renverser une goutte. La table a applaudi.",
    origine: "De preste, emprunté à l'italien presto, « rapide ». C'est le même presto que les musiciens lisent sur leurs partitions.",
  },
  "Au demeurant": {
    scene: "« Il est un peu brusque. Au demeurant, c'est le meilleur mécanicien du quartier. » Elle a fini par lui confier sa voiture.",
    origine: "De demeurer, « rester » : ce qui demeure, ce qui reste à dire. L'expression ajoute une remarque qui nuance ce qui précède.",
  },
  "Guimpe": {
    scene: "Sur les tableaux anciens, les religieuses ont le visage encadré d'une guimpe blanche qui cache le cou et les cheveux.",
    origine: "Du francique wimpil, « voile ». L'anglais a gardé le même mot : wimple.",
  },
  "Farouche": {
    scene: "Le chat du refuge est resté farouche pendant trois semaines, caché sous le lit. Un soir, il est venu dormir sur ses pieds.",
    origine: "Du latin forasticus, « qui est du dehors », comme un animal qui vit loin des maisons. Par extension, le mot a pris le sens de violent, acharné : « une résistance farouche ».",
  },
  "Charmeresse": {
    scene: "« C'est une charmeresse », lâche une dame noble chez Hugo, en parlant de la bohémienne. Dans sa bouche, ce n'est pas un compliment : c'est une accusation de sorcellerie.",
    origine: "Ancien féminin de charmeur, de charme, au sens premier de formule magique (du latin carmen, « chant, incantation »).",
  },
  "Malencontreux": {
    scene: "Un malencontreux coup de coude, et le café s'est répandu sur le clavier du patron, cinq minutes avant la réunion.",
    origine: "De mal et de l'ancien encontre, « rencontre ». Ce qui est malencontreux, c'est ce qu'on rencontre au mauvais moment.",
  },
  "Concurremment": {
    scene: "Elle prépare son concours concurremment avec un travail de nuit. Elle dort peu, mais elle tient.",
    origine: "De concurrent, du latin concurrere, « courir ensemble ». Avant de parler de rivalité, le mot voulait dire « en même temps ».",
  },
  "Escarcelle": {
    scene: "Après le vide-grenier, il a compté sa recette sur la table de la cuisine : quatre-vingts euros tombés dans son escarcelle.",
    origine: "De l'italien scarsella, « petite bourse ». Au Moyen Âge, c'était une grande bourse pendue à la ceinture ; chez Hugo, l'archidiacre la jette avec colère à son frère.",
  },
  "Fandango": {
    scene: "Au festival, une vieille dame a lancé ses castagnettes et dansé un fandango endiablé. Les jeunes du premier rang ont eu du mal à suivre.",
    origine: "Mot espagnol, d'origine incertaine. Cette danse vive à trois temps se dansait à deux, sur le son des guitares et des castagnettes.",
  },
  "Teston": {
    scene: "Chez Hugo, le poète danse dans les carrefours pour gagner quelques testons. De quoi manger, pas de quoi rêver.",
    origine: "De l'italien testone, de testa, « tête » : la pièce portait le portrait du roi. On l'a frappée en France à partir de la Renaissance.",
  },
  "Baladin": {
    scene: "Sur la place, un baladin jongle avec des torches pendant que son chien fait le tour des spectateurs, un chapeau dans la gueule.",
    origine: "De baller, « danser », comme dans bal et ballet. Le baladin est un danseur ou un comédien qui va de ville en ville.",
  },
  "Penaud": {
    scene: "Le chien est revenu penaud, la queue basse, avec un coussin en lambeaux dans la gueule. Difficile de le gronder.",
    origine: "De peine. Le penaud est celui qui est dans la peine, honteux de ce qu'il vient de faire.",
  },
  "Calebasse": {
    scene: "Au Sénégal, sa tante servait le lait caillé dans une grande calebasse. Elle en a gardé une, accrochée au mur de son studio.",
    origine: "De l'espagnol calabaza, « courge ». On vide et on fait sécher le fruit pour en faire un bol, une gourde ou la caisse d'un instrument, comme la kora.",
  },
  "Guet": {
    scene: "Pendant qu'il prépare la surprise dans le salon, sa sœur fait le guet à la fenêtre pour voir arriver la voiture.",
    origine: "De guetter, d'origine germanique. Au Moyen Âge, le guet était la troupe qui faisait la ronde la nuit pour la sécurité de la ville.",
  },
  "Tomber en loques": {
    scene: "Son vieux jean préféré tombe en loques, mais il refuse de le jeter : chaque trou a une histoire.",
    origine: "Loque vient sans doute du néerlandais locke, « mèche, flocon ». Un vêtement en loques ne tient plus que par quelques fils.",
  },
  "Herculéen": {
    scene: "Déménager un piano au cinquième sans ascenseur : un travail herculéen. Ils étaient quatre, et l'un d'eux a dû s'asseoir dans l'escalier.",
    origine: "D'Hercule, le héros de la mythologie connu pour sa force et ses douze travaux. Ce qui est herculéen demande une force de héros.",
  },
  "Sagace": {
    scene: "Elle a compris en deux questions que le vendeur cachait un défaut sur la voiture. Une acheteuse sagace, il n'avait pas prévu.",
    origine: "Du latin sagax, qui se disait d'un chien à l'odorat fin, capable de flairer une piste. L'esprit sagace flaire ce que les autres ne voient pas.",
  },
  "Déboire": {
    scene: "Après bien des déboires avec trois propriétaires successifs, il a enfin trouvé un appartement où tout fonctionne.",
    origine: "De boire : au départ, le déboire est le mauvais goût qu'une boisson laisse dans la bouche. Puis l'amertume qui reste après une déception.",
  },
  "Pruderie": {
    scene: "La grand-tante a couvert la statue du salon d'un foulard avant l'arrivée du curé. La famille rit encore de cette pruderie.",
    origine: "De prude, tiré de prud'homme, prude femme : à l'origine, une femme sage et honnête. Le mot a glissé vers la pudeur exagérée.",
  },
  "Le gîte et le couvert": {
    scene: "En échange de quelques heures au potager, la ferme lui offrait le gîte et le couvert. Il est resté tout l'été.",
    origine: "Le gîte est l'endroit où l'on couche, de gésir, « être couché ». Le couvert, c'est la table mise. L'expression réunit les deux besoins du voyageur.",
  },
  "Guèbre": {
    scene: "Chez Hugo, le poète affirme que les bohèmes « sont un peu guèbres » et adorent le soleil. Ce n'est pas vrai, mais il aime les mots rares.",
    origine: "Du persan gabr, nom donné par les musulmans aux zoroastriens, fidèles de l'ancienne religion de Perse, où le feu est sacré.",
  },
  "Aubade": {
    scene: "Pour leurs dix ans de mariage, il a convaincu trois amis musiciens de jouer une aubade sous la fenêtre, à sept heures du matin. Les voisins ont moins apprécié.",
    origine: "De aube, le lever du jour, sur le modèle de sérénade, qui se jouait le soir.",
  },
  "Complies": {
    scene: "Chez Hugo, autrefois, les cloches de Notre-Dame sonnaient du matin jusqu'aux complies. Le sonneur n'arrêtait pas de la journée.",
    origine: "Du latin completa, « achevée » : c'est la prière qui achève la journée, la dernière des heures que chantent les moines, avant le coucher.",
  },
  "Beffroi": {
    scene: "Dans le Nord, chaque ville a son beffroi. Du haut de celui de Lille, on voit par temps clair jusqu'à la Belgique.",
    origine: "Du germanique bergfrid, « tour de protection ». Le beffroi était la tour de guet de la ville, où l'on sonnait l'alarme.",
  },
  "Arpège": {
    scene: "Il ne sait jouer qu'une chanson à la guitare, mais il fait ses arpèges avec tant de soin que tout le monde se tait.",
    origine: "De l'italien arpeggio, de arpa, « harpe » : on joue les notes de l'accord une à une, comme on pince les cordes d'une harpe.",
  },
  "Grègues": {
    scene: "Chez Hugo, l'étudiant découvre un matin que ses grègues sont trouées de partout. Il décide d'aller réclamer de l'argent à son frère.",
    origine: "De l'occitan grega, « grecque » : une culotte à la grecque. L'expression ancienne « tirer ses grègues » voulait dire s'enfuir.",
  },
  "Calamité": {
    scene: "La grêle a tout détruit en dix minutes : vignes, toitures, voitures. Le maire a demandé qu'on déclare le village en état de calamité.",
    origine: "Du latin calamitas, « désastre, fléau », qui s'est d'abord dit des récoltes détruites. On dit aussi en riant d'un ami maladroit : « Quelle calamité ! »",
  },
  "Houppelande": {
    scene: "Le vieux professeur traversait la cour en hiver dans une houppelande qui balayait la neige. Les élèves l'appelaient le magicien.",
    origine: "Mot d'origine discutée, peut-être venu de l'espagnol hopalanda. Au Moyen Âge, c'était une robe longue et ample, portée par les hommes comme par les femmes.",
  },
  "Entrebâillé": {
    scene: "Par la porte entrebâillée, elle a entendu ses parents parler de son anniversaire. Elle a fait semblant de rien pendant une semaine.",
    origine: "De entre et bâiller, au sens ancien d'« être ouvert ». Une porte qui bâille, c'est une porte mal fermée ; entrebâillée, juste un peu ouverte.",
  },
  "Vélin": {
    scene: "Au musée, les vieux manuscrits sur vélin n'ont presque pas jauni en six cents ans. Le papier d'un journal de l'an dernier, si.",
    origine: "De veel, ancienne forme de veau : le vélin était fait de peau de jeune veau, plus fine que le parchemin ordinaire.",
  },
  "Moyeu": {
    scene: "Chez Hugo, au centre de sa toile tendue dans la lucarne, l'araignée se tient immobile comme le moyeu d'une roue de dentelle.",
    origine: "Du latin modiolus, « petit vase » : le moyeu est le centre creux de la roue, où passe l'axe et d'où partent les rayons.",
  },
  "Matras": {
    scene: "Dans la cellule de l'archidiacre, chez Hugo : des cornues, des fioles, des matras couverts de poussière. Un laboratoire d'alchimiste à l'abandon.",
    origine: "Mot ancien d'origine discutée, peut-être apparenté à l'arabe. C'est un vase de verre au long col, utilisé pour chauffer les liquides.",
  },
  "Poêlon": {
    scene: "Sa grand-mère faisait fondre le chocolat dans un vieux poêlon en cuivre. Le goût, dit-il, n'était jamais le même dans une casserole.",
    origine: "Diminutif de poêle, du latin patella, « petit plat ». Le poêlon est une petite poêle épaisse, faite pour cuire doucement.",
  },
  "Passim": {
    scene: "Dans la bibliographie de son mémoire, elle a écrit « passim » à côté d'un livre : elle s'en était servie à plusieurs endroits, pas à une page précise.",
    origine: "Mot latin qui veut dire « çà et là, de tous côtés ». On l'emploie dans les références pour dire qu'une idée revient dans plusieurs passages.",
  },
  "Grimoire": {
    scene: "Son ordonnance ressemblait à un grimoire. Le pharmacien a mis cinq minutes à déchiffrer le nom du médicament.",
    origine: "Altération de grammaire. Pour les gens du Moyen Âge, les livres en latin des savants étaient incompréhensibles, presque magiques. Le mot a fini par désigner les livres de sorcellerie.",
  },
  "Songe-creux": {
    scene: "Son oncle passe ses soirées à dessiner des machines qui ne marcheront jamais. Toute la famille le traite de songe-creux, mais tout le monde l'écoute.",
    origine: "De songer et creux : celui qui rêve à des choses vides, sans fondement. Chez Hugo, l'archidiacre parle tout seul « avec les intermittences d'un songe-creux ».",
  },
  "Taillandier": {
    scene: "Dans le village, il reste un taillandier : il forge encore des serpes et des haches pour les forestiers du coin.",
    origine: "De tailler. Le taillandier fabrique tout ce qui taille : haches, serpes, faux, cognées. Chez Hugo, un outil est « plus formidable dans mes mains qu'un hutin aux mains d'un taillandier ».",
  },
  "Exorde": {
    scene: "Son exorde était si long que la moitié de la salle regardait déjà son téléphone avant qu'il arrive au sujet.",
    origine: "Du latin exordium, « commencement », de exordiri, « commencer à tisser ». Les orateurs antiques soignaient l'exorde pour gagner leur public dès les premiers mots.",
  },
  "Bastonnade": {
    scene: "Chez Hugo, l'archidiacre reproche à son frère une bastonnade donnée à un petit vicomte. Le frère jure qu'il n'a fait que se défendre.",
    origine: "De l'italien bastonata, de bastone, « bâton ». Le mot a gardé un air de comédie : dans les farces de Molière, la bastonnade est un classique.",
  },
  "Talmellier": {
    scene: "Chez Hugo, l'étudiant supplie son frère de lui donner un sou pour acheter une croûte chez un talmellier. Il veut surtout l'argent pour la taverne.",
    origine: "Ancien nom du boulanger au Moyen Âge (on écrivait aussi talemelier), peut-être lié au tamis qui servait à bluter la farine.",
  },
  "Anapeste": {
    scene: "Pour attendrir son frère, l'étudiant de Hugo cite un anapeste d'Eschyle sur la douleur. Il espère que la poésie grecque fera ouvrir la bourse.",
    origine: "Du grec anapaistos, « frappé à rebours » : deux syllabes brèves puis une longue, l'inverse du dactyle (une longue puis deux brèves).",
  },
  "Tartare": {
    scene: "Chez Hugo, l'étudiant décrit sa bourse vide comme un gouffre plus noir et plus profond que le Tartare. Il exagère, bien sûr.",
    origine: "Du grec Tartaros, le gouffre au plus profond des Enfers, où les dieux enfermaient leurs pires ennemis. Rien à voir avec la sauce, qui vient des Tatars.",
  },
  "S'entaverner": {
    scene: "Chez Hugo, l'archidiacre devine ce que fera son frère de l'argent : il s'entavernera, il se battra, il ira voir les filles. Il ne se trompe pas.",
    origine: "De taverne, du latin taberna, « boutique, échoppe ». S'entaverner, c'est s'enfermer à la taverne, y passer ses journées.",
  },
  "Se rencoigner": {
    scene: "À la fête, ne connaissant personne, il s'est rencoigné près de la bibliothèque. Il a fini par discuter deux heures avec le chat de la maison.",
    origine: "De coin, avec re- et en- : se remettre dans un coin, s'y serrer. Chez Hugo, l'étudiant se rencoigne sous le fourneau pour ne pas être vu.",
  },
  "Stryge": {
    scene: "Sur la tour de Notre-Dame, une chimère accoudée regarde Paris, la tête dans les mains. On l'appelle la Stryge, comme le démon de la nuit.",
    origine: "Du latin strix, « chouette, oiseau de nuit ». Les Romains imaginaient des femmes-oiseaux qui venaient la nuit boire le sang des enfants.",
  },
  "Official": {
    scene: "Chez Hugo, la bohémienne danse chaque jour sur le parvis malgré la défense de l'official. Le juge de l'évêque n'a pas fini d'en entendre parler.",
    origine: "Du latin officialis, « qui remplit une fonction ». L'official était le juge qui rendait la justice de l'Église au nom de l'évêque.",
  },
  "Escarboucle": {
    scene: "Dans le conte, le dragon gardait une escarboucle si brillante qu'elle éclairait la grotte comme en plein jour.",
    origine: "Du latin carbunculus, « petit charbon » : la pierre rouge ressemble à une braise. Les légendes lui prêtaient le pouvoir de briller dans l'obscurité.",
  },
  "Treuil": {
    scene: "La voiture était coincée dans le fossé. Le dépanneur a accroché le câble, lancé le treuil, et elle est remontée en trente secondes.",
    origine: "Du latin torculum, « pressoir ». Chez Hugo, « la question au treuil » est un supplice : on étirait l'accusé avec des cordes pour le faire avouer.",
  },
  "Chat-huant": {
    scene: "La nuit, au camping, un chat-huant hululait dans le pin au-dessus des tentes. Les enfants ont cru à un fantôme jusqu'au matin.",
    origine: "De chat, pour sa tête ronde aux grands yeux, et de huer, « crier » : c'est l'oiseau qui crie la nuit. Chez Hugo, l'étudiant appelle ainsi les deux hommes en noir.",
  },
  "Bégueule": {
    scene: "Elle n'est pas bégueule : elle a ri plus fort que tout le monde à la blague un peu limite de l'oncle.",
    origine: "De bée gueule, « gueule bée », la bouche ouverte d'étonnement. Le mot s'est appliqué à ceux qui s'offusquent de tout.",
  },
  "Gousset": {
    scene: "Son grand-père sortait sa montre du gousset d'un geste lent, regardait l'heure, et annonçait qu'on était en retard.",
    origine: "De gousse, peut-être pour la forme. Le gousset était d'abord la pièce d'armure sous l'aisselle, puis une petite poche. On dit encore « avoir le gousset bien garni ».",
  },
  "Guérite": {
    scene: "Devant le palais, le garde est resté immobile dans sa guérite pendant que les touristes prenaient des photos à vingt centimètres de son nez.",
    origine: "Mot ancien, sans doute lié à l'idée de se garer, de se mettre à l'abri. La guérite protège la sentinelle de la pluie et du vent.",
  },
  "Fripier": {
    scene: "Chez le fripier de la rue, elle a trouvé un perfecto en cuir des années 80 pour quinze euros. Il lui va comme s'il avait été fait pour elle.",
    origine: "De friper, « froisser, user ». La friperie vend des vêtements déjà portés ; le mot est revenu à la mode avec la seconde main.",
  },
  "Layette": {
    scene: "Sa sœur attend son premier bébé. Toute la famille a passé l'après-midi à plier la layette : des bodies minuscules, des chaussons, des bonnets.",
    origine: "De laie, ancien mot pour « boîte, coffre ». La layette était d'abord le petit coffre où l'on rangeait le linge du nouveau-né.",
  },
  "Morlingue": {
    scene: "Au moment de payer, il a fouillé toutes ses poches : plus de morlingue. Il l'avait oublié sur le comptoir du bar d'avant.",
    origine: "Mot d'argot du 19ᵉ siècle, d'origine discutée. Il désigne le porte-monnaie, puis le portefeuille.",
  },
  "Mornifle": {
    scene: "Dans le vieux film de gangsters, le caïd parle de la mornifle à récupérer, puis colle une mornifle à celui qui l'a perdue.",
    origine: "Mot d'argot ancien, d'origine discutée. Il a deux sens : la gifle, et la monnaie. Les deux se donnent du plat de la main.",
  },
  "Moine bourru": {
    scene: "Chez Hugo, la taverne où vont boire l'étudiant et le capitaine porte un nom à faire peur : le Moine bourru. Ça n'empêche personne d'y entrer.",
    origine: "Fantôme de la tradition parisienne, vêtu de bure (d'où bourru), qui courait les rues la nuit pour effrayer les passants. Les parents l'invoquaient pour faire rentrer les enfants.",
  },
  "Parisis": {
    scene: "Chez Hugo, l'étudiant compte et recompte ses deniers parisis. Il en manque toujours pour la taverne.",
    origine: "Du latin Parisii, le peuple gaulois qui a donné son nom à Paris. La monnaie parisis était frappée à Paris et valait un quart de plus que celle de Tours, dite tournois.",
  },
  "Haudriette": {
    scene: "Chez Hugo, l'étudiant prétend qu'il veut deux florins pour la layette d'une pauvre haudriette. Son frère lui fait remarquer que les religieuses n'ont pas de bébés.",
    origine: "Du nom d'Étienne Haudry, bourgeois de Paris et proche du roi Saint Louis selon la tradition, qui fonda un hospice tenu par des femmes pieuses : les Haudriettes.",
  },
  "Marmot": {
    scene: "Le dimanche, la maison de sa grand-mère se remplit de marmots qui courent partout. Elle dit que c'est le seul bruit qu'elle supporte.",
    origine: "Peut-être de marmotter, « marmonner », ou de marmouset. Le mot s'emploie avec tendresse ou agacement selon le jour.",
  },
  "Brodequin": {
    scene: "Chez Hugo, l'étudiant montre ses brodequins percés : la semelle tire la langue. Il demande si l'on a jamais vu cothurne plus tragique.",
    origine: "Mot ancien, apparenté à l'espagnol borceguí. Au théâtre antique, le brodequin était la chaussure basse des comédiens, le cothurne celle des tragédiens.",
  },
  "Marmouset": {
    scene: "Sur la façade de la vieille église, un petit marmouset grimace sous une gouttière. Les enfants s'amusent à lui faire des grimaces en retour.",
    origine: "Mot ancien d'origine discutée. On appelait aussi marmousets les jeunes conseillers du roi Charles VI, que les grands seigneurs méprisaient.",
  },
  "Stoïque": {
    scene: "Elle s'est cassé le poignet au ski et est restée stoïque jusqu'à l'hôpital. C'est en sortant du plâtre qu'elle a pleuré.",
    origine: "Des stoïciens, philosophes grecs qui se réunissaient sous un portique d'Athènes, la stoa. Ils enseignaient à supporter ce qu'on ne peut pas changer.",
  },
  "Écu": {
    scene: "Chez Hugo, l'étudiant hésite : s'il va voir son frère, il attrapera un sermon. Mais peut-être aussi un écu. Le sermon est sûr, l'écu est douteux.",
    origine: "Du latin scutum, « bouclier ». L'écu était le bouclier du chevalier ; on a ensuite appelé ainsi les pièces de monnaie qui portaient un bouclier armorié.",
  },
  "Cens": {
    scene: "Au 19ᵉ siècle, son ancêtre paysan n'avait pas le droit de voter : il ne payait pas assez d'impôt pour atteindre le cens.",
    origine: "Du latin census, le recensement des citoyens et de leurs biens à Rome. Le cens fut une redevance due au seigneur, puis le seuil d'impôt pour voter, d'où « suffrage censitaire ».",
  },
  "Savoir d'où l'on vient": {
    scene: "À trente ans, il est allé voir le village de ses grands-parents pour la première fois. « Pour savoir où l'on va, il faut savoir d'où l'on vient », lui a dit sa mère.",
    origine: "Proverbe très répandu, attribué à plusieurs auteurs sans source sûre. Il rappelle que connaître son histoire aide à choisir son chemin.",
  },
  // Série 35 : note du 2026-12-13 (lectures de Jung ; Notre-Dame de Paris, Hugo ; argot ; expressions)
  "Pallier": {
    scene: "Il manquait deux serveurs ce soir-là. Le patron a pallié l'absence en passant lui-même les plats, tablier noué à la va-vite.",
    origine: "Du latin pallium, « manteau » : pallier, c'était d'abord couvrir, cacher sous un manteau. Le verbe se construit sans « à » : on pallie un manque. Et le palier, avec un seul l, c'est celui de l'escalier.",
  },
  "Pesanteur": {
    scene: "Après le repas de famille, une pesanteur s'est installée dans le salon : tout le monde somnolait, personne n'osait parler d'héritage.",
    origine: "De peser. Nietzsche parlait de « l'esprit de pesanteur » : tout ce qui alourdit l'élan, le conformisme, la masse qui suit sans réfléchir.",
  },
  "Argutie": {
    scene: "Pour ne pas rembourser, l'assurance s'est réfugiée dans des arguties sur la définition exacte du mot « inondation ».",
    origine: "Du latin argutia, « finesse, subtilité ». Le mot a glissé vers la subtilité de trop, celle qui sert à noyer le poisson.",
  },
  "Clapotis": {
    scene: "La nuit sur le bateau, il ne dormait pas : le clapotis contre la coque l'apaisait trop pour qu'il ait envie de fermer les yeux.",
    origine: "De clapoter, mot qui imite le bruit de l'eau, comme clapper. Le clapotis est un bruit doux, celui des petites vagues qui se cognent.",
  },
  "Batelier": {
    scene: "Sur le lac, le vieux batelier racontait les mêmes légendes à chaque traversée. Les touristes croyaient qu'il les inventait le matin même.",
    origine: "De bateau. Le batelier conduit les bateaux sur les rivières ; dans la mythologie, Charon est le batelier qui fait passer les morts.",
  },
  "Strophe": {
    scene: "Elle a récité la première strophe du poème sans hésiter, puis s'est arrêtée net à la deuxième. Toute la classe a retenu son souffle.",
    origine: "Du grec strophê, « action de tourner » : dans le théâtre grec, le chœur dansait une strophe dans un sens, puis l'antistrophe dans l'autre.",
  },
  "Ciseler": {
    scene: "Le bijoutier a passé deux jours à ciseler la bague de ses grands-parents pour y faire apparaître leurs initiales. Elle n'a jamais été aussi belle.",
    origine: "De ciseau. Ciseler, c'est travailler au ciseau, très finement. Au figuré, on parle d'une phrase ciselée, travaillée jusqu'au moindre mot.",
  },
  "Cabire": {
    scene: "Dans ses souvenirs, Jung raconte qu'il sculpta sur une pierre un petit personnage encapuchonné, sorte de cabire ou de Télesphore. Un dieu minuscule, mais tenace.",
    origine: "Du grec Kabeiroi, nom de divinités mystérieuses honorées dans des cultes secrets, notamment dans l'île de Samothrace. On les représentait souvent sous forme de nains.",
  },
  "Télesphore": {
    scene: "Sur la pierre qu'il fit graver près de sa maison au bord du lac, Jung représenta Télesphore, le petit dieu encapuchonné qui accompagne le dieu de la médecine.",
    origine: "Du grec telesphoros, « qui mène à l'achèvement ». Compagnon d'Asclépios, on le représentait comme un enfant en capuchon ; il présidait à la convalescence.",
  },
  "Héraclite": {
    scene: "Elle est revenue dans la ville de son enfance et n'a rien reconnu. Elle a pensé à Héraclite : on ne se baigne jamais deux fois dans le même fleuve.",
    origine: "Philosophe grec du 6ᵉ siècle avant notre ère, né à Éphèse. Pour lui, tout est mouvement et changement. On ne connaît sa pensée que par des fragments cités par d'autres.",
  },
  "Présocratique": {
    scene: "En cours de philo, il a découvert les présocratiques : des penseurs qui cherchaient de quoi est fait le monde, l'eau, le feu, l'air, bien avant Socrate.",
    origine: "De pré-, « avant », et Socrate. Le mot regroupe les premiers philosophes grecs. Leurs livres sont perdus ; il ne reste que des fragments.",
  },
  "Disharmonie": {
    scene: "Dans la salle d'attente, la disharmonie était parfaite : un bébé qui hurle, une radio qui grésille, et un monsieur qui sifflote faux.",
    origine: "De dis-, qui marque le contraire, et harmonie, du grec harmonia, « assemblage, accord ».",
  },
  "Pâturage": {
    scene: "Tout l'été, les vaches montent aux pâturages d'altitude. Le jour de la descente, le village entier sort pour les voir passer, fleuries.",
    origine: "De pâture, du latin pastura, de pascere, « faire paître ». C'est la même famille que pasteur, le berger.",
  },
  "Ermite": {
    scene: "Depuis qu'il télétravaille dans sa maison de campagne, ses amis l'appellent l'ermite. Il ne les dément pas.",
    origine: "Du grec erêmitês, « qui vit dans le désert », de erêmos, « désert ». Les premiers ermites chrétiens se retiraient dans les déserts d'Égypte.",
  },
  "Mercenaire": {
    scene: "Chez Jung, des files de mercenaires suisses partent se battre à la solde de l'étranger. Pendant des siècles, ce fut l'un des métiers du pays.",
    origine: "Du latin mercenarius, de merces, « salaire ». Le mercenaire se bat pour qui le paie, pas pour son pays.",
  },
  "À la solde de": {
    scene: "Sur les réseaux, on l'accusait d'être à la solde d'une marque. Il a fini par publier ses relevés de compte pour prouver le contraire.",
    origine: "La solde est la paie du soldat, de l'italien soldo, une pièce de monnaie. Le mot soldat vient de la même racine : celui qui touche une solde.",
  },
  "Joyeuseté": {
    scene: "Embouteillage, pluie battante et clim en panne : « encore une des joyeusetés du lundi matin », a soupiré la conductrice.",
    origine: "De joyeux. Le mot désignait une plaisanterie ; aujourd'hui, on l'emploie souvent par ironie pour une chose pénible.",
  },
  "En bonne et due forme": {
    scene: "Il voulait juste partir. Son patron a exigé une lettre de démission en bonne et due forme, datée, signée, envoyée en recommandé.",
    origine: "Expression de juriste : un acte est en bonne forme quand il respecte les règles, et en due forme quand il est fait comme il se doit.",
  },
  "Salve": {
    scene: "À la fin du concert, une salve d'applaudissements a éclaté. Le pianiste, timide, a salué trois fois en rougissant.",
    origine: "Du latin salve, « salut ! » : la salve était d'abord une série de coups de canon tirés pour saluer quelqu'un.",
  },
  "Dextre": {
    scene: "Chez Jung, le phénix est peint au plafond comme animal héraldique, placé à la dextre de l'écu. Le blason a son propre vocabulaire.",
    origine: "Du latin dexter, « droit ». En héraldique, la dextre est la droite de celui qui porte le bouclier, donc la gauche pour celui qui le regarde. Son contraire est senestre.",
  },
  "Rosicrucien": {
    scene: "Au marché aux livres, il a trouvé un vieux traité rosicrucien plein de symboles : une rose posée sur une croix, des cercles, des étoiles.",
    origine: "Du latin rosa, « rose », et crux, « croix ». La Rose-Croix est un mouvement mystique né au 17ᵉ siècle de textes anonymes qui parlaient d'une fraternité secrète.",
  },
  "Dionysiaque": {
    scene: "La fête a pris un tour dionysiaque vers deux heures du matin : tout le monde dansait sur les tables, même le cousin d'habitude si sage.",
    origine: "De Dionysos, dieu grec du vin et de l'ivresse. Nietzsche opposait le dionysiaque, élan vital et démesure, à l'apollinien, l'ordre et la mesure.",
  },
  "Palatin": {
    scene: "Chez Jung, un de ses ancêtres était médecin à la cour, au service d'un prince. Les titres palatins sentaient le château et la cour.",
    origine: "Du latin palatium, le palais, du nom du mont Palatin à Rome, où vivaient les empereurs. Le palais de la bouche a reçu le même nom, par image.",
  },
  "Bisaïeul": {
    scene: "Dans le grenier, elle a trouvé la montre de son bisaïeul, arrêtée à onze heures dix. Personne ne sait depuis quand.",
    origine: "De bis, « deux fois », et aïeul, « grand-parent » : le grand-parent au second degré, l'arrière-grand-père.",
  },
  "Pharmacologie": {
    scene: "En deuxième année de pharma, elle a découvert la pharmacologie : pourquoi un cachet agit, combien de temps, et ce qui se passe si on en prend trop.",
    origine: "Du grec pharmakon, qui voulait dire à la fois remède et poison, et logos, « étude ». Tout est une question de dose.",
  },
  "Le cas échéant": {
    scene: "« Prévenez-moi si vous êtes en retard et, le cas échéant, commencez sans moi. » Elle est arrivée la première.",
    origine: "De échoir, « arriver par hasard, tomber » : si le cas échoit, s'il se présente.",
  },
  "Spectre politique": {
    scene: "À table, toute la famille couvrait le spectre politique, de l'oncle très à gauche à la tante très à droite. Le dessert a mis tout le monde d'accord.",
    origine: "Le spectre est d'abord la décomposition de la lumière en couleurs, de l'arc-en-ciel au prisme. Par image, on range les opinions comme des couleurs, d'un bout à l'autre.",
  },
  "Introspection": {
    scene: "Après sa rupture, il a passé un mois d'introspection, avec un carnet : il voulait comprendre ce qu'il répétait sans s'en rendre compte.",
    origine: "Du latin introspicere, « regarder à l'intérieur ». L'introspection, c'est observer ses propres pensées comme on regarderait par une fenêtre.",
  },
  "Prophétiser": {
    scene: "Son grand-père prophétisait la fin du monde à chaque nouvelle technologie. Il a fini par adorer son téléphone.",
    origine: "De prophète, du grec prophêtês, « celui qui parle à la place de », c'est-à-dire au nom d'un dieu.",
  },
  "Inflation": {
    scene: "Au supermarché, elle a comparé son ticket à celui de l'an dernier : même panier, vingt euros de plus. L'inflation, en vrai.",
    origine: "Du latin inflare, « gonfler ». Chez Jung, l'inflation du moi, c'est quand on se gonfle au point de se prendre pour plus grand que soi.",
  },
  "Négateur": {
    scene: "Chez Goethe, Méphistophélès se présente comme l'esprit qui toujours nie. Jung voyait en lui l'ombre de Faust, sa part négatrice.",
    origine: "Du latin negator, « celui qui nie », de negare, « dire non ».",
  },
  "Ancestral": {
    scene: "Dans le village de sa mère, on fait encore le pain selon une recette ancestrale, au feu de bois, une fois par semaine.",
    origine: "De ancêtre, du latin antecessor, « celui qui marche devant ». L'ancestral vient de ceux qui nous ont précédés.",
  },
  "Pénitence": {
    scene: "Il avait oublié l'anniversaire de sa sœur. Pour pénitence, il a cuisiné tout le repas de Noël, vaisselle comprise.",
    origine: "Du latin paenitentia, « regret, repentir ». Dans la religion, c'est la peine qu'on accomplit pour réparer une faute.",
  },
  "Tant bien que mal": {
    scene: "Sans notice, ils ont monté l'armoire tant bien que mal. Il reste trois vis dans le sachet, mais elle tient debout.",
    origine: "Expression ancienne qui associe les deux contraires : autant bien que mal, c'est-à-dire ni bien ni mal, avec difficulté.",
  },
  "Placidité": {
    scene: "Le chien a regardé le chat lui voler sa gamelle avec une placidité totale. Ses maîtres hésitent entre la sagesse et la paresse.",
    origine: "Du latin placidus, « paisible », de placere, « plaire ». Le placide ne se laisse pas troubler.",
  },
  "Apathie": {
    scene: "Après des semaines de surmenage, elle est tombée dans une apathie étrange : même ses séries préférées ne lui faisaient plus rien.",
    origine: "Du grec apatheia, « absence de passion ». Pour les stoïciens, c'était un idéal de calme ; aujourd'hui, c'est un manque d'énergie.",
  },
  "Mauresque": {
    scene: "À Séville, il est resté une heure dans un patio mauresque, à regarder les mosaïques et à écouter la fontaine.",
    origine: "De Maure, nom donné aux habitants musulmans d'Afrique du Nord et d'Espagne au Moyen Âge, du latin Maurus.",
  },
  "Martin-pêcheur": {
    scene: "Au bord de la rivière, un éclair bleu a filé au ras de l'eau. « Un martin-pêcheur ! », a chuchoté sa fille. Ils sont restés immobiles dix minutes.",
    origine: "Martin est un prénom, donné par jeu à plusieurs oiseaux. Celui-ci plonge comme une flèche pour attraper les petits poissons.",
  },
  "Punique": {
    scene: "Au lycée, il a appris les guerres puniques : Rome contre Carthage, et Hannibal qui traverse les Alpes avec ses éléphants.",
    origine: "Du latin punicus, « phénicien » : Carthage avait été fondée par des Phéniciens. Les Romains parlaient de « foi punique » pour dire trahison.",
  },
  "Drogman": {
    scene: "Chez Jung, en Afrique du Nord, il voyage avec un drogman qui lui traduit ce que disent les gens. Il comprend vite que tout ne se traduit pas.",
    origine: "De l'arabe tarjumān, « interprète ». Le mot truchement, celui qui traduit, vient de la même racine.",
  },
  "À rebours": {
    scene: "Il a lu le livre à rebours, en commençant par la fin. Il dit que ça gâche tout, sauf le suspense de savoir comment on en arrive là.",
    origine: "De l'ancien rebours, « contraire, revers ». C'est aussi le titre d'un roman de Huysmans, à propos d'un homme qui vit à contre-courant de son époque.",
  },
  "Discordant": {
    scene: "Les témoignages étaient discordants : l'un voyait une voiture rouge, l'autre un scooter bleu. Le policier a soupiré.",
    origine: "Du latin discordare, « être en désaccord », de cor, cordis, « cœur » : des cœurs qui ne battent pas ensemble.",
  },
  "Houe": {
    scene: "Sa grand-mère retournait le potager à la houe chaque printemps. À quatre-vingts ans, elle refusait toujours le motoculteur.",
    origine: "Mot d'origine germanique. La houe est l'un des plus vieux outils agricoles, avant même la charrue.",
  },
  "Muezzin": {
    scene: "À l'aube, à Istanbul, l'appel du muezzin l'a réveillé. Il est resté à la fenêtre, à écouter les voix qui se répondaient d'un minaret à l'autre.",
    origine: "De l'arabe mu'adhdhin, « celui qui appelle » à la prière. L'appel lui-même se dit adhan.",
  },
  "Fanatique": {
    scene: "Supporter fanatique, il a refusé d'aller au mariage de son meilleur ami parce qu'il tombait un soir de match.",
    origine: "Du latin fanaticus, « inspiré, en transe », de fanum, « temple » : celui que le dieu du temple a saisi au point de perdre la raison.",
  },
  "Calomel": {
    scene: "Chez Jung, en Tunisie, il attrape une infection intestinale et se soigne en quelques jours avec de l'eau de riz et du calomel, comme on faisait à l'époque.",
    origine: "Ancien médicament à base de chlorure de mercure, utilisé comme purgatif pendant des siècles. On l'a abandonné à cause de sa toxicité.",
  },
  "Casbah": {
    scene: "Dans la casbah d'Alger, les ruelles montent, tournent et se perdent. Sans un gamin du quartier pour la guider, elle n'aurait jamais retrouvé son hôtel.",
    origine: "De l'arabe qaṣaba, « citadelle ». Le mot désigne la forteresse d'une ville, puis le vieux quartier serré qui l'entoure.",
  },
  "Éphèbe": {
    scene: "« Ton éphèbe est arrivé », a soufflé sa coloc en voyant entrer le nouveau voisin, grand, bronzé, un bouquet à la main.",
    origine: "Du grec ephêbos, « qui arrive à la jeunesse ». À Athènes, les éphèbes étaient les jeunes gens qui faisaient leur service.",
  },
  "Burnous": {
    scene: "Chez Jung, dans une oasis, un jeune homme en burnous blanc passe à cheval, presque royal. Le voyageur ne l'oublie pas.",
    origine: "De l'arabe burnus. Ce grand manteau de laine à capuche, sans manches, protège aussi bien du froid des nuits que du soleil du désert.",
  },
  "Ouïghour": {
    scene: "Chez Jung, il reconnaît une écriture qu'il a vue sur des fragments anciens retrouvés en Asie centrale. Il passe des heures à la contempler.",
    origine: "Les Ouïghours sont un peuple turcophone d'Asie centrale. Leur ancienne écriture a donné naissance à l'écriture mongole traditionnelle.",
  },
  "Regimber": {
    scene: "Quand on lui a demandé de travailler un dimanche de plus, elle a regimbé. Pour la première fois, son patron a cédé.",
    origine: "Mot ancien, d'origine discutée. Il se disait d'abord d'un cheval qui rue au lieu d'avancer, puis de quelqu'un qui refuse d'obéir.",
  },
  "Diffus": {
    scene: "Depuis le matin, il ressentait une angoisse diffuse, sans pouvoir dire de quoi. Le soir, il a compris : il avait oublié l'anniversaire de sa mère.",
    origine: "Du latin diffusus, « répandu », de diffundere, « verser de tous côtés ». Ce qui est diffus n'a pas de contour net.",
  },
  "Horde": {
    scene: "À la sortie de l'école, une horde d'enfants a envahi la boulangerie. La boulangère a sorti son plateau de bonbons en soupirant.",
    origine: "Du turc et mongol ordu, « camp ». La Horde d'or était l'empire mongol qui domina la Russie pendant deux siècles.",
  },
  "Écusson": {
    scene: "Sur la manche de son blouson, un écusson cousu par sa mère : celui de son premier club de foot. Il ne l'a jamais décousu.",
    origine: "Diminutif de écu, le bouclier du chevalier. L'écusson est un petit écu portant des armoiries, puis tout badge cousu sur un vêtement.",
  },
  "Adobe": {
    scene: "Au Nouveau-Mexique, elle a dormi dans une maison en adobe : murs épais, fraîche le jour, tiède la nuit.",
    origine: "De l'espagnol adobe, venu de l'arabe at-tub, « la brique ». La brique de terre crue séchée au soleil est l'un des plus vieux matériaux de construction.",
  },
  "Équanimité": {
    scene: "Son vol a été annulé, ses bagages perdus. Elle a tout accueilli avec une équanimité qui a sidéré l'agent de comptoir.",
    origine: "Du latin aequanimitas, de aequus, « égal », et animus, « esprit » : garder l'esprit égal, quoi qu'il arrive.",
  },
  "À tâtons": {
    scene: "Panne de courant en pleine nuit : il a cherché la lampe de poche à tâtons et s'est cogné trois fois dans la même table basse.",
    origine: "De tâter, « toucher pour reconnaître ». Au figuré, on avance à tâtons quand on essaie sans être sûr.",
  },
  "Évasif": {
    scene: "Quand elle lui a demandé où il était passé hier soir, sa réponse est restée évasive. Elle a compris qu'il préparait sa surprise.",
    origine: "De évasion, du latin evadere, « sortir, s'échapper ». La réponse évasive s'échappe au lieu de répondre.",
  },
  "Aguerri": {
    scene: "Après dix ans de service aux urgences, elle est aguerrie : plus rien ne la fait paniquer, sauf les araignées.",
    origine: "De guerre : aguerrir, c'était d'abord habituer un soldat aux combats. Puis endurcir à toutes les difficultés.",
  },
  "Billevesée": {
    scene: "« Trêve de billevesées ! » a lancé la prof quand la classe a commencé à débattre de l'existence des licornes. Le contrôle ne pouvait pas attendre.",
    origine: "Mot ancien d'origine incertaine. Chez Hugo, on lance « trêve aux billevesées » pour couper court aux bavardages.",
  },
  "Estoc": {
    scene: "Au cours d'escrime, le maître répète : « On frappe d'estoc et de taille », de la pointe et du tranchant. Les élèves miment, sans conviction.",
    origine: "Mot d'origine germanique désignant la pointe de l'épée. Chez Hugo, un larron rôde « l'estoc au poing ».",
  },
  "Patenôtre": {
    scene: "Sa grand-mère marmonnait des patenôtres en égrenant son chapelet pendant les orages. Les enfants trouvaient ça rassurant.",
    origine: "Des premiers mots latins du Notre Père : Pater noster. À force d'être récitée, la prière a donné un mot pour tout marmonnement.",
  },
  "Soupe au lait": {
    scene: "Son père est très soupe au lait : il s'emporte pour une place de parking, puis rit cinq minutes après comme si de rien n'était.",
    origine: "Le lait qui chauffe monte d'un coup et déborde, puis retombe dès qu'on retire la casserole. Chez Hugo, une goutte d'eau froide suffit à faire retomber l'ébullition.",
  },
  "Taillade": {
    scene: "Le pantalon s'est accroché à un barbelé. Résultat : une taillade de vingt centimètres et un retour à la maison très discret.",
    origine: "De tailler. Chez Hugo, le capitaine propose de se découper « en taillades et boutonnières le pourpoint » : de se percer de coups d'épée.",
  },
  "Boutonnière": {
    scene: "Le jour du mariage, le marié a refusé la cravate mais porté un brin de lavande à la boutonnière.",
    origine: "De bouton. Chez Hugo, faire des boutonnières au pourpoint de quelqu'un, c'est le trouer à coups d'épée : de l'humour de soudard.",
  },
  "Savoir gré": {
    scene: "« Je vous saurais gré de bien vouloir baisser la musique après vingt-deux heures. » Le mot du voisin était si poli qu'il en était menaçant.",
    origine: "Du latin gratum, « ce qui est agréable ». Savoir gré, c'est garder une reconnaissance envers quelqu'un.",
  },
  "Escabelle": {
    scene: "Chez Hugo, dans le bouge, un troupeau chancelant de tables et d'escabelles boiteuses. Personne ne s'assoit sans vérifier les pieds.",
    origine: "Du latin scabellum, « petit banc ». Escabelle est la forme ancienne d'escabeau.",
  },
  "Bouge": {
    scene: "L'appartement des annonces avait l'air charmant. En vrai, un bouge : moisissure au plafond, fenêtre qui ne ferme pas.",
    origine: "Le mot désignait d'abord une petite pièce, un réduit. Il a pris le sens de logement misérable, puis de lieu mal famé.",
  },
  "Édredon": {
    scene: "En hiver, chez sa grand-mère, on dormait sous un édredon si épais qu'on disparaissait dessous. Le matin, il fallait le chercher pour l'embrasser.",
    origine: "De l'islandais æðardúnn, « duvet d'eider » : l'eider est un canard du Nord dont le duvet est très chaud.",
  },
  "Rapière": {
    scene: "Au musée de l'Armée, il s'est arrêté devant une rapière du 16ᵉ siècle : une lame fine comme une aiguille, une garde dorée en spirales.",
    origine: "Mot d'origine discutée. La rapière, longue et fine, servait aux coups de pointe dans les duels. Chez Hugo, le capitaine la dégaine en souriant.",
  },
  "Écarlate": {
    scene: "Quand le prof a lu son poème d'amour à voix haute devant la classe, il est devenu écarlate jusqu'aux oreilles.",
    origine: "Le mot désignait d'abord une étoffe de luxe, teinte d'un rouge éclatant. Chez Hugo, la jeune fille se redresse « écarlate comme une cerise ».",
  },
  "Conjoncture": {
    scene: "« Ce n'est pas le moment, vu la conjoncture », a répondu le patron à sa demande d'augmentation. Elle a fini par démissionner.",
    origine: "Du latin conjungere, « joindre ensemble » : la conjoncture, c'est l'ensemble des circonstances qui se rencontrent à un moment donné.",
  },
  "Polisson": {
    scene: "Son neveu, un vrai polisson, avait caché le téléphone de tout le monde dans le congélateur. Il riait encore en le rendant.",
    origine: "Mot d'origine discutée. Il désignait d'abord un vagabond, puis un enfant espiègle. Chez Hugo, « Jupiter n'est qu'un polisson ».",
  },
  "Sarrasin": {
    scene: "En Bretagne, elle a commandé une galette de sarrasin. Le serveur lui a expliqué que ce « blé noir » n'est même pas un blé.",
    origine: "Au Moyen Âge, les Sarrasins étaient les musulmans. On a donné leur nom à la céréale, peut-être pour la couleur sombre de son grain.",
  },
  "Se dépêtrer": {
    scene: "Elle a promis à deux amis de passer la soirée avec chacun. Elle a mis une heure à se dépêtrer de ce double rendez-vous.",
    origine: "Le contraire d'empêtrer, de l'ancien pastoire, l'entrave qu'on met aux pattes d'un cheval au pré. Se dépêtrer, c'est se libérer de l'entrave.",
  },
  "Voulgier": {
    scene: "Chez Hugo, le capitaine énumère ses troupes à la bohémienne : voulgiers, cranequiniers, coulevriniers. Elle n'y comprend rien, mais elle écoute.",
    origine: "De vouge, arme du Moyen Âge : une large lame tranchante fixée au bout d'une longue hampe. Le voulgier est le soldat qui la manie.",
  },
  "Cranequinier": {
    scene: "Dans le jeu vidéo médiéval, il a recruté une troupe de cranequiniers. Ils mettaient un temps fou à recharger, mais ils ne rataient rien.",
    origine: "De cranequin, une manivelle à engrenages qui servait à tendre la corde des arbalètes trop puissantes pour les bras.",
  },
  "Coulevrinier": {
    scene: "Chez Hugo, parmi les soldats du roi, il y a des coulevriniers à main : les premiers soldats à porter une arme à feu.",
    origine: "De coulevrine, ancienne arme à feu longue et fine, dont le nom vient de couleuvre, à cause de sa forme allongée.",
  },
  "Jaque": {
    scene: "Au musée, une jaque du 15ᵉ siècle : des couches de toile cousues ensemble, épaisses comme un matelas. On imagine la chaleur en été.",
    origine: "Mot ancien, d'origine discutée. Ce vêtement rembourré protégeait les soldats ; il a donné le mot jaquette.",
  },
  "Douve": {
    scene: "Les enfants ont fait le tour du château en cherchant les crocodiles dans les douves. Ils n'ont trouvé que des canards.",
    origine: "Du latin tardif doga, « récipient ». La douve est la planche courbe d'un tonneau ; le même mot désigne le fossé plein d'eau autour d'un château.",
  },
  "Poinçon": {
    scene: "Avant d'acheter la bague d'occasion, elle a cherché le poinçon à la loupe : une petite tête d'aigle, la preuve que c'est de l'or.",
    origine: "Du latin punctio, « piqûre ». L'outil pointu a donné son nom à la marque qu'on frappe sur l'or et l'argent. Chez Hugo, c'est aussi un ancien tonneau.",
  },
  "Effaroucher": {
    scene: "Il voulait photographier le chevreuil, mais le déclic de l'appareil l'a effarouché. Il ne reste qu'une photo floue d'arrière-train.",
    origine: "De farouche : rendre farouche, faire fuir. Au figuré, on effarouche quelqu'un de timide par des propos trop crus.",
  },
  "Sabouleux": {
    scene: "Chez Hugo, à la Cour des miracles, on croise des sabouleux : de faux malades qui mâchent du savon pour écumer et attendrir les passants.",
    origine: "Mot de l'argot ancien des mendiants, lié au savon qu'ils mâchaient pour faire mousser leur bouche et feindre une crise d'épilepsie.",
  },
  "Inexpugnable": {
    scene: "Sa grand-mère avait une logique inexpugnable : « Si tu as froid, mets un pull. Si tu as chaud, enlève-le. » Impossible de discuter.",
    origine: "Du latin inexpugnabilis, de expugnare, « prendre d'assaut ». Une forteresse inexpugnable résiste à tous les assauts ; chez Hugo, une pudeur aussi.",
  },
  "Becter": {
    scene: "« On va becter où ce soir ? » Personne n'avait d'idée. Ils ont fini au kebab du coin, comme d'habitude.",
    origine: "De bec, la bouche en argot. Becter, c'est manger, comme on dit aussi bouffer ou grailler.",
  },
  "Cachou": {
    scene: "Son grand-père avait toujours une petite boîte de cachous dans la poche. Il en croquait un après le café, et en donnait un aux enfants en cachette.",
    origine: "Du portugais cachu, venu d'une langue de l'Inde. C'est un extrait d'arbre au goût âpre, qu'on transforme en pastilles noires pour rafraîchir l'haleine.",
  },
  "Réflexe pavlovien": {
    scene: "Dès que son téléphone vibre, il le sort de sa poche sans réfléchir. Réflexe pavlovien, dit sa copine en levant les yeux au ciel.",
    origine: "Du savant russe Ivan Pavlov, qui montra qu'un chien habitué à recevoir à manger après un signal finissait par saliver au seul signal.",
  },
  "À la bonne heure": {
    scene: "« J'ai rangé ma chambre sans qu'on me le demande. » Son père a levé les yeux de son journal : « À la bonne heure ! »",
    origine: "D'abord « à la bonne heure », au bon moment, sous une bonne étoile. L'expression est devenue une façon d'approuver : voilà qui est bien.",
  },
  // Série 36 : note du 2026-12-13, suite (Notre-Dame de Paris, Hugo ; expressions)
  "Trublion": {
    scene: "À chaque réunion de copropriété, c'est lui le trublion : il pose les questions qui fâchent, et tout le monde finit par lui donner raison.",
    origine: "Mot inventé par Anatole France à la fin du 19ᵉ siècle, d'après troubler. Il visait des agitateurs politiques de son temps.",
  },
  "Tomber sous le sens": {
    scene: "« Si tu pars trois semaines, tu coupes l'eau. — Ça tombe sous le sens ! » Il l'a oublié quand même.",
    origine: "Ce qui tombe sous les sens se voit ou se touche directement. L'expression s'est mise au singulier : c'est si évident qu'il suffit d'un seul sens pour le saisir.",
  },
  "Psychomoteur": {
    scene: "À trois ans, son fils avait du mal à tenir un crayon. La psychomotricienne lui a appris à jouer avec des pâtes à modeler ; six mois après, il dessinait des dinosaures.",
    origine: "De psycho-, « l'esprit », et moteur, « le mouvement ». Le mot rappelle que bouger, c'est aussi penser : le cerveau et le corps apprennent ensemble.",
  },
  "Butin": {
    scene: "Après trois heures de vide-grenier, maigre butin : une théière ébréchée et un vinyle sans pochette. Elle est rentrée ravie.",
    origine: "Du moyen bas allemand bûte, « partage » : le butin, c'était d'abord ce que les soldats se partageaient après la victoire.",
  },
  "Déchaîner les passions": {
    scene: "Il a juste demandé si l'ananas avait sa place sur une pizza. Le repas a été coupé en deux camps pendant une heure : la question déchaîne les passions.",
    origine: "Les passions sont comparées à des bêtes enchaînées : il suffit d'un sujet sensible pour les libérer d'un coup.",
  },
  "À la régulière": {
    scene: "« Je t'ai battu à la régulière, sans tricher ! » Son petit frère a quand même réclamé une revanche au baby-foot.",
    origine: "De régulier, « conforme à la règle ». L'expression vient du langage familier des joueurs et des bagarreurs : un combat loyal, sans coup bas.",
  },
  "Ondoyant": {
    scene: "Depuis le train, il regardait les champs de blé ondoyants sous le vent, comme une mer dorée.",
    origine: "De onde, « vague ». Montaigne a écrit que l'homme est « un sujet merveilleusement vain, divers et ondoyant » : toujours changeant.",
  },
  "Pertuisane": {
    scene: "Chez Hugo, au tribunal, des gardes armés de pertuisanes encadrent l'accusée. Au-dessus de la foule, on ne voit que les fers qui brillent.",
    origine: "De l'italien partigiana, « arme de partisan ». Cette longue lance à fer large était portée par les gardes et les soldats à pied.",
  },
  "Lods": {
    scene: "Chez Hugo, un témoin se dit honnête homme parce qu'il paie exactement « rentes, lods et censives ». Pour l'époque, c'était un brevet de bonne conduite.",
    origine: "Du latin laus, « approbation » : le seigneur devait approuver toute vente d'une terre de son fief, et il faisait payer cette approbation.",
  },
  "Censive": {
    scene: "Dans les archives du village, elle a retrouvé la censive de ses ancêtres : un champ, une maison, et ce qu'ils devaient chaque année au seigneur.",
    origine: "De cens, la redevance due au seigneur. La censive est la terre qui la doit, et par extension le droit lui-même.",
  },
  "Rouet": {
    scene: "Au musée des arts populaires, une dame en costume faisait tourner un rouet. En dix minutes, un nuage de laine était devenu un fil régulier.",
    origine: "Diminutif de roue. Dans les contes, c'est en se piquant au fuseau d'un rouet que la Belle au bois dormant s'endort pour cent ans.",
  },
  "Quenouille": {
    scene: "Chez Hugo, une vieille femme raconte qu'elle filait sa quenouille quand le diable est passé. Le diable, dit-on, aime peigner les quenouilles des vieilles.",
    origine: "Du latin populaire conucula. Une famille qui « tombe en quenouille » n'a plus que des filles pour hériter : autrefois, on le voyait comme une fin.",
  },
  "Outrageusement": {
    scene: "Pour la soirée déguisée, il s'était outrageusement maquillé : paillettes jusqu'aux sourcils, rouge à lèvres doré. Il a gagné le concours.",
    origine: "De outrage, « offense grave », de outre, « au-delà » : ce qui est outrageux va au-delà de la mesure.",
  },
  "Lugubre": {
    scene: "Le vent hurlait dans la cheminée de la maison de vacances. Ses enfants ont décrété que c'était le bruit le plus lugubre du monde et ont dormi dans sa chambre.",
    origine: "Du latin lugubris, de lugere, « être en deuil ». Ce qui est lugubre a la couleur et le son du deuil.",
  },
  "S'accointer": {
    scene: "Chez Hugo, on soupçonne la bohémienne de s'être accointée avec le diable. Dans la bouche des juges, le mot sonne comme une accusation.",
    origine: "Du latin populaire accognitare, « faire connaître ». Une accointance est une relation ; le mot a pris un parfum louche.",
  },
  "Natté": {
    scene: "Sa fille est revenue de chez sa tante les cheveux nattés en dizaines de petites tresses. Elle a refusé de les défaire pendant un mois.",
    origine: "De natte, d'abord un tapis de paille tressée, du latin tardif matta. Les cheveux nattés sont tressés comme les brins d'une natte.",
  },
  "Sequin": {
    scene: "Chez Hugo, les cheveux de la bohémienne étaient pailletés de sequins. Au tribunal, ils tombent en désordre, sans éclat.",
    origine: "De l'italien zecchino, pièce d'or de Venise, de zecca, « l'atelier de monnaie ». Les petites pièces cousues sur les vêtements ont donné le sens de paillette.",
  },
  "Sellette": {
    scene: "Après deux défaites, l'entraîneur est sur la sellette. Les journalistes ont déjà commencé à citer des remplaçants.",
    origine: "Petite selle, petit siège bas : au tribunal, l'accusé s'asseyait sur la sellette pour son dernier interrogatoire. Chez Hugo, la bohémienne y retombe sans voix.",
  },
  "Démérite": {
    scene: "Perdre en finale contre plus fort que soi, ce n'est pas un démérite, a dit le coach. Les joueurs pleuraient quand même.",
    origine: "De dé- et mérite. Le démérite, c'est ce qui fait perdre l'estime, le contraire du mérite.",
  },
  "Cotret": {
    scene: "Chez Hugo, parmi les preuves du procès, on cite des bourrées de cotrets pris sur le port. La justice compte tout, même les fagots.",
    origine: "Mot ancien d'origine discutée. Comme le cotret servait aussi de bâton, on disait « huile de cotret » pour une volée de coups.",
  },
  "Capitulaire": {
    scene: "En cours d'histoire, elle a découvert les capitulaires de Charlemagne : des lois sur tout, jusqu'à la façon de tenir les potagers de ses domaines.",
    origine: "Du latin capitulum, « petit chapitre » : ces ordonnances étaient divisées en chapitres. Le chapitre des chanoines a donné l'autre sens.",
  },
  "Maléfice": {
    scene: "Le jour où il a cassé un miroir, il a raté son bus, perdu ses clés et renversé son café. Sa grand-mère a parlé de maléfice ; lui, de lundi.",
    origine: "Du latin maleficium, « méfait », de male, « mal », et facere, « faire ». Le maléfice est un mal fait par magie.",
  },
  "De concert": {
    scene: "Les deux sœurs ont décidé de concert d'offrir un voyage à leurs parents. Pour une fois, elles n'ont pas eu besoin d'en débattre pendant des semaines.",
    origine: "De concert, « accord », de l'italien concerto. Agir de concert, c'est être accordés comme les musiciens d'un même orchestre.",
  },
  "Drôlesse": {
    scene: "Chez Hugo, un magistrat pressé traite l'accusée de « fâcheuse et déplaisante drôlesse » : par sa faute, il n'a pas encore soupé.",
    origine: "Féminin de drôle, qui voulait dire autrefois coquin, vaurien. Le féminin est resté méprisant, alors que drôle est devenu gentil.",
  },
  "Camard": {
    scene: "Au musée, une tête de mort sculptée sourit de son nez camard. « La Camarde », comme on surnommait la mort.",
    origine: "De camus, « au nez court et plat ». Comme un crâne n'a plus de nez, la mort a été surnommée la Camarde.",
  },
  "Braies": {
    scene: "Dans la bande dessinée, les Gaulois portent tous des braies rayées. C'est l'un des rares détails historiquement justes.",
    origine: "Du latin bracae, lui-même emprunté au gaulois. Les Romains, qui portaient des tuniques, trouvaient ce pantalon très barbare.",
  },
  "Bénignité": {
    scene: "Chez Hugo, le bourreau serre le brodequin « avec son imperturbable bénignité ». La douceur du geste rend la scène encore plus terrible.",
    origine: "Du latin benignus, « bienveillant ». Une tumeur bénigne est sans gravité ; la bénignité est la douceur, ici employée par cruelle ironie.",
  },
  "Agapes": {
    scene: "Pour les quarante ans de son frère, la famille a organisé des agapes dignes d'un mariage : trois entrées, deux plats, et un gâteau à étages.",
    origine: "Du grec agapê, « amour ». Les premiers chrétiens partageaient un repas fraternel appelé agape. Le mot désigne aujourd'hui un festin joyeux.",
  },
  "Acolyte": {
    scene: "Le chef du gang est arrivé avec ses deux acolytes, toujours un pas derrière lui, comme dans les films.",
    origine: "Du grec akolouthos, « qui suit ». À l'église, l'acolyte aide le prêtre à l'autel ; dans la vie, c'est le complice qui suit son chef.",
  },
  "Entracte": {
    scene: "À l'entracte, elle a couru acheter une glace. Elle est revenue au moment où le rideau se levait, la glace à moitié fondue.",
    origine: "De entre et acte. Chez Hugo, la foule attend la condamnation comme on attend la fin du dernier entracte au théâtre.",
  },
  "Réquisitions": {
    scene: "Au procès, le procureur a pris ses réquisitions : cinq ans de prison. La salle a retenu son souffle en attendant la réponse de la défense.",
    origine: "Du latin requisitio, « recherche, demande », de requirere, « réclamer ». Le procureur requiert, c'est-à-dire réclame une peine au nom de la société.",
  },
  "Pantomime": {
    scene: "Au restaurant en Corée, sans un mot de coréen, il a commandé par pantomime : il a mimé une poule, puis un piment. Le plat était parfait.",
    origine: "Du grec pantomimos, « qui imite tout ». À Rome, le pantomime était un acteur qui racontait toute une histoire par la danse et le geste.",
  },
  "Défenderesse": {
    scene: "Dans le procès contre son ancien propriétaire, c'est elle qui était défenderesse. Elle a appris le mot le jour de l'audience.",
    origine: "Féminin de défendeur, celui qui se défend dans un procès. Chez Hugo, l'avocat de la bohémienne l'appelle ainsi pour plaider.",
  },
  "Loi salique": {
    scene: "Dans la série historique, deux princesses se disputent le trône. Un vieux conseiller brandit la loi salique : aucune femme ne régnera.",
    origine: "Ancienne loi des Francs saliens. Bien plus tard, au 14ᵉ siècle, on l'a invoquée pour justifier qu'aucune femme ne monte sur le trône de France.",
  },
  "Opiner du bonnet": {
    scene: "Pendant tout le discours du directeur, les cadres ont opiné du bonnet. À la sortie, ils critiquaient chaque mot.",
    origine: "Opiner, c'est donner son avis. Les docteurs et les juges, coiffés de bonnets, se contentaient parfois d'un signe de tête : ils opinaient du bonnet.",
  },
  "Chaperon": {
    scene: "À dix-sept ans, elle a pu aller au concert, à condition que son oncle serve de chaperon. Il a dansé plus que tout le monde.",
    origine: "De chape, le grand manteau. Le chaperon était un capuchon, comme celui du Petit Chaperon rouge ; puis la personne qui veille sur une jeune fille, comme une protection.",
  },
  "Luxure": {
    scene: "Sur les chapiteaux des églises romanes, la luxure est sculptée sous forme de femmes entourées de serpents. Les guides passent vite devant.",
    origine: "Du latin luxuria, « excès, surabondance ». C'est l'un des sept péchés capitaux, avec l'orgueil, l'avarice, l'envie, la gourmandise, la colère et la paresse.",
  },
  "Échelonner": {
    scene: "Pour payer la réparation de la voiture, le garagiste lui a proposé d'échelonner en quatre fois. Elle a accepté avec soulagement.",
    origine: "De échelon, le barreau d'une échelle. Échelonner, c'est répartir comme les barreaux : un à un, à intervalles.",
  },
  "Cul-de-basse-fosse": {
    scene: "Chez Hugo, la bohémienne est jetée au cul-de-basse-fosse, si profond qu'elle n'entend plus que le bruit d'une goutte d'eau.",
    origine: "La basse-fosse est le cachot souterrain ; le cul, le fond. C'est le cachot le plus profond, celui dont on ne revient pas.",
  },
  "Bastille": {
    scene: "Place de la Bastille, il a cherché la prison. Il ne reste qu'une ligne de pavés au sol qui dessine ses anciennes tours.",
    origine: "De l'ancien provençal bastida, « construction », de bâtir. Une bastille était une forteresse ; celle de Paris est tombée le 14 juillet 1789.",
  },
  "Suintement": {
    scene: "Au fond de la cave, un suintement noircissait le mur depuis des années. Le plombier a trouvé la fuite en dix minutes.",
    origine: "De suinter, de suint, la graisse qui imprègne la laine des moutons. Ce qui suinte s'écoule lentement, goutte à goutte.",
  },
  "Cloaque": {
    scene: "Après le festival, le champ était devenu un cloaque : boue, gobelets, tentes abandonnées. Les bénévoles ont mis trois jours à tout nettoyer.",
    origine: "Du latin cloaca, « égout ». À Rome, la Cloaca Maxima, le grand égout, existe encore. Chez Hugo, le cachot est un cloaque de fange et de ténèbres.",
  },
  "Guichetier": {
    scene: "Chez Hugo, la seule visite de la prisonnière est celle du guichetier, qui lui apporte son pain et sa cruche. Elle ne voit jamais son visage.",
    origine: "De guichet, la petite ouverture pratiquée dans une porte. Le guichetier ouvre et ferme les guichets de la prison.",
  },
  "Suaire": {
    scene: "Chez Hugo, l'homme qui descend dans le cachot est vêtu de noir de la tête aux pieds : on dirait un long suaire noir qui se tient debout.",
    origine: "Du latin sudarium, « linge pour essuyer la sueur ». Le Saint-Suaire de Turin est le tissu qui aurait enveloppé le corps du Christ.",
  },
  "Moire": {
    scene: "Chez Hugo, la lumière de la lanterne tremble sur l'eau du cachot en moires concentriques, au rythme de la goutte qui tombe.",
    origine: "Mot venu de l'anglais mohair, un tissu en poil de chèvre. Le tissu moiré a des reflets ondulés, comme l'eau qui bouge.",
  },
  "Encre sympathique": {
    scene: "Enfants, ils écrivaient des messages secrets au jus de citron. Il suffisait d'approcher la feuille d'une ampoule pour que les mots apparaissent.",
    origine: "Sympathique au sens ancien de « qui réagit à autre chose » : l'encre réagit à la chaleur ou à un produit. Hugo compare les souvenirs ravivés à ces lettres invisibles.",
  },
  "Milan": {
    scene: "En randonnée dans le Massif central, un milan tournait au-dessus du pré, sa queue en fourche découpée sur le ciel.",
    origine: "Du latin miluus. Chez Hugo, le prêtre regarde la prisonnière comme un milan qui a longtemps tourné autour d'une alouette avant de fondre sur elle.",
  },
  "Tapi": {
    scene: "Le chat est resté tapi sous la voiture toute la matinée, à guetter un pigeon qui ne s'est jamais posé.",
    origine: "De se tapir, peut-être d'origine germanique. Tapi, c'est collé au sol, immobile, prêt à bondir ou à disparaître.",
  },
  "Furtivement": {
    scene: "Pendant la réunion, elle a jeté furtivement un coup d'œil à son téléphone. Le chef l'a vue quand même.",
    origine: "Du latin furtivus, de furtum, « vol ». Ce qui est furtif se fait comme un voleur : vite et sans être vu.",
  },
  "Macération": {
    scene: "Pour son sirop de gingembre, il laisse le tout en macération une semaine dans un bocal. La cuisine sent bon jusque dans l'escalier.",
    origine: "Du latin macerare, « faire tremper, amollir ». Au sens religieux, chez Hugo, les macérations du cloître sont les privations qu'on inflige à son corps.",
  },
  "Descellé": {
    scene: "Une pierre descellée du vieux mur est tombée dans le jardin pendant la nuit. Le chien a aboyé jusqu'au matin.",
    origine: "De dé- et sceller, « fixer solidement ». Chez Hugo, le prêtre s'effondre, plus raide et plus faible qu'une statue descellée.",
  },
  "Capuce": {
    scene: "Chez Hugo, sous l'un des capuces des prêtres assis au tribunal, se cachent les contorsions d'un damné.",
    origine: "De l'italien cappuccio, « capuchon ». Les capucins, moines à long capuchon, doivent leur nom au même mot, comme le cappuccino, couleur de leur robe.",
  },
  "Étancher": {
    scene: "Après le match sous le soleil, il a étanché sa soif d'un litre d'eau d'un coup. Puis il s'est allongé sur la pelouse.",
    origine: "Mot ancien d'origine discutée. Étancher, c'est arrêter un écoulement : on étanche le sang d'une plaie, et sa soif, en arrêtant le manque.",
  },
  "Intarissable": {
    scene: "Sur les dinosaures, son neveu de six ans est intarissable. Il connaît des noms que même les adultes n'arrivent pas à prononcer.",
    origine: "De tarir, « mettre à sec ». Une source intarissable ne s'épuise jamais, comme certains bavards.",
  },
  "S'ébattre": {
    scene: "Les chiots s'ébattaient dans le jardin, se roulant dans l'herbe et se mordillant les oreilles. Personne n'avait envie de rentrer.",
    origine: "De battre, au sens ancien de « se donner du mouvement ». Les ébats sont des jeux joyeux, parfois amoureux.",
  },
  "À l'envi": {
    scene: "Les invités vantaient à l'envi le gâteau de la grand-mère, chacun voulant faire le compliment le plus beau.",
    origine: "De l'ancien envi, « défi lancé au jeu ». À l'envi veut dire en rivalisant ; rien à voir avec l'envie, et donc pas de e final.",
  },
  "Follet": {
    scene: "Au marais, la nuit, elle a vu de petites flammes bleues danser. Son grand-père a parlé de feux follets, ces lumières qu'on croyait autrefois magiques.",
    origine: "Diminutif de fou. Le follet est un petit lutin farceur ; chez Hugo, le soleil joue dans les « boucles follettes » d'un enfant.",
  },
  "Nonobstant": {
    scene: "Nonobstant la pluie annoncée, ils ont maintenu le pique-nique. Ils ont mangé sous un abribus, très contents d'eux.",
    origine: "Du latin non obstante, « ne faisant pas obstacle ». Mot de juriste, il reste chic et un peu solennel.",
  },
  "À la barbe de": {
    scene: "Le chat a volé le poulet du comptoir à la barbe de toute la famille, réunie dans la cuisine.",
    origine: "Autrefois, la barbe était un symbole d'honneur. Faire quelque chose à la barbe de quelqu'un, c'est le faire devant lui, en le narguant.",
  },
  "Risée": {
    scene: "Il a glissé sur le parquet ciré en entrant au mariage. Pendant tout le repas, il a été la risée de la table.",
    origine: "De rire. La risée, c'est le rire de tout un groupe tourné contre une seule personne.",
  },
  "Ébruiter": {
    scene: "Elle voulait garder sa grossesse secrète jusqu'à Noël. Sa mère l'a ébruitée dès le lendemain, au marché.",
    origine: "De bruit, au sens ancien de « rumeur ». Ébruiter, c'est faire courir le bruit, la nouvelle.",
  },
  "Thémis": {
    scene: "Devant le palais de justice, une statue de femme tient une balance et un glaive. C'est Thémis, la justice en personne.",
    origine: "Déesse grecque de la loi et de l'ordre. On parle encore des « serviteurs de Thémis » pour les juges et les avocats.",
  },
  "Braisière": {
    scene: "Sa grand-mère faisait le bœuf bourguignon dans une vieille braisière en fonte, posée toute la journée au coin du feu.",
    origine: "De braise. La braisière est un récipient fermé où l'on cuit lentement les viandes à l'étouffée, sur les braises.",
  },
  "Maréchal-ferrant": {
    scene: "Au centre équestre, le maréchal-ferrant posait les fers un à un. L'odeur de corne brûlée a surpris tous les enfants.",
    origine: "Du francique marhskalk, « serviteur chargé des chevaux ». Le même mot a donné le maréchal des armées, devenu un haut grade.",
  },
  "Gercé": {
    scene: "Après une semaine au ski, elle avait les lèvres si gercées qu'elle n'osait plus sourire en photo.",
    origine: "De gercer, mot ancien d'origine discutée. La peau gercée se fend en petites crevasses.",
  },
  "Chaumière": {
    scene: "En Normandie, ils ont loué une chaumière au toit épais comme un manteau. Le soir, on entendait les oiseaux nicher dans le chaume.",
    origine: "De chaume, la paille des céréales. On dit encore « faire pleurer dans les chaumières » pour une histoire qui émeut tout le monde.",
  },
  "Ourler": {
    scene: "Son jean neuf était trop long. Sa voisine, couturière à la retraite, l'a ourlé en dix minutes, sans même prendre de mesures.",
    origine: "Du latin populaire orulare, de ora, « bord ». Chez Hugo, une file de masures ourle la grande route, comme un ourlet borde un tissu.",
  },
  "Lieue": {
    scene: "« Tu es à cent lieues de la vérité ! » lui a lancé sa sœur. Il ne savait pas combien de kilomètres ça faisait, mais il a compris.",
    origine: "Du latin leuca, lui-même emprunté au gaulois. La lieue valait environ quatre kilomètres ; Jules Verne a fait voyager son sous-marin vingt mille lieues sous les mers.",
  },
  "Piaffer": {
    scene: "Dans la file d'attente du concert, les ados piaffaient d'impatience, debout depuis six heures du matin.",
    origine: "Mot qui imite peut-être le bruit des sabots. Le cheval qui piaffe lève les pattes sur place, impatient de partir.",
  },
  "Roucouler": {
    scene: "Sur le banc du parc, les deux amoureux roucoulaient depuis une heure. Les pigeons autour d'eux ne faisaient pas mieux.",
    origine: "Mot qui imite le cri du pigeon. Chez Hugo, les reproches de la fiancée expirent en tendres roucoulements.",
  },
  "Chercher noise": {
    scene: "Depuis qu'il a gagné la dernière partie de cartes, son oncle lui cherche noise pour un rien.",
    origine: "Du latin nausea, « mal de mer », qui a donné en ancien français le sens de bruit, puis de querelle. L'anglais noise a gardé le sens de bruit.",
  },
  "Oriflamme": {
    scene: "Pour la fête médiévale, les rues étaient pavoisées d'oriflammes rouges et or. Les enfants couraient dessous avec des épées en bois.",
    origine: "Du latin aurea flamma, « flamme d'or ». L'oriflamme était la bannière rouge des rois de France, gardée à l'abbaye de Saint-Denis.",
  },
  "Manger son blé en herbe": {
    scene: "Il a dépensé sa prime avant de la recevoir, en vacances et en chaussures. Sa mère lui a dit qu'il mangeait son blé en herbe.",
    origine: "Le blé encore vert ne donne pas de grain : le manger trop tôt, c'est se priver de la récolte. Chez Hugo, le capitaine l'emploie avec moins d'innocence.",
  },
  "Adjacent": {
    scene: "La fête a lieu dans la salle adjacente au gymnase. Il a quand même réussi à se perdre dans les couloirs.",
    origine: "Du latin adjacere, « être couché à côté ». Deux angles adjacents, en géométrie, ont un côté en commun.",
  },
  "Pignon": {
    scene: "Sur le pignon de l'immeuble, un artiste a peint une baleine géante. Le quartier entier vient la photographier.",
    origine: "Du latin pinna, « créneau ». Avoir pignon sur rue, c'était avoir sa maison donnant sur la rue, donc un commerce établi et une bonne réputation.",
  },
  "Immonde": {
    scene: "Le frigo de la colocation, après les vacances, était immonde : un yaourt vert, une salade liquide. Personne ne voulait l'ouvrir.",
    origine: "Du latin immundus, « impur », de mundus, « propre ». L'immonde est ce qui souille, au propre comme au figuré.",
  },
  "Laïc": {
    scene: "À l'école publique, pas de prière à la cantine : c'est une école laïque. Les enfants de toutes les religions mangent à la même table.",
    origine: "Du grec laikos, « du peuple », de laos. Le laïc était d'abord le fidèle qui n'appartient pas au clergé.",
  },
  "Moutonner": {
    scene: "Le vent s'est levé et la mer s'est mise à moutonner. Le capitaine du bateau a décidé de rentrer au port.",
    origine: "De mouton : les petites vagues écumantes ressemblent à un troupeau de moutons blancs. Chez Hugo, ce sont les têtes de la foule qui moutonnent.",
  },
  "Tombereau": {
    scene: "Il a reçu des tombereaux de messages pour son anniversaire. Il a mis trois jours à répondre à tout le monde.",
    origine: "De tomber : le tombereau est une charrette qui se décharge en basculant. Chez Hugo, c'est dans un tombereau qu'on conduit la condamnée devant Notre-Dame.",
  },
  "Limonier": {
    scene: "Chez Hugo, un fort limonier normand tire le tombereau de la condamnée à travers la foule.",
    origine: "De limon, chacune des deux longues pièces de bois entre lesquelles on attelle le cheval. Le limonier est le cheval placé là, le plus solide.",
  },
  "Se frayer un chemin": {
    scene: "Au concert, elle s'est frayé un chemin jusqu'au premier rang, en s'excusant toutes les deux secondes.",
    origine: "Du latin fricare, « frotter » : on fraie un chemin en frottant contre les obstacles pour passer. Les poissons fraient aussi, en frottant le fond pour pondre.",
  },
  "Cavalcade": {
    scene: "Une cavalcade dans l'escalier, des portes qui claquent : les enfants venaient d'apprendre que la neige était tombée.",
    origine: "De l'italien cavalcata, « chevauchée ». Le mot désigne d'abord un défilé de cavaliers, puis toute course bruyante.",
  },
  "Offertoire": {
    scene: "Chez Hugo, au moment où la grande porte s'ouvre, un chœur entonne l'offertoire. Les voix tombent sur la condamnée comme des fragments de psaumes.",
    origine: "Du latin offertorium, de offerre, « offrir ». C'est le moment de la messe où l'on présente le pain et le vin, et le chant qui l'accompagne.",
  },
  "Chasuble": {
    scene: "Pour la rentrée, sa fille a voulu une robe chasuble en velours, comme celle de sa maîtresse. Elle a dû en acheter deux.",
    origine: "Du latin tardif casula, « petite maison », puis « manteau ». La chasuble du prêtre est un grand vêtement sans manches, qui a donné son nom à la robe.",
  },
  "Dalmatique": {
    scene: "Chez Hugo, une longue procession de prêtres en chasuble et de diacres en dalmatique sort de Notre-Dame en psalmodiant.",
    origine: "Du latin dalmatica, « tunique de Dalmatie », région de l'actuelle Croatie. Les rois de France la portaient aussi le jour de leur sacre.",
  },
  "Greffier": {
    scene: "Pendant tout le procès, la greffière tapait sans lever les yeux. À la fin, c'est elle qui savait le mieux ce qui s'était dit.",
    origine: "Du grec grapheion, « stylet », de graphein, « écrire ». Le greffier écrit et garde les actes de la justice.",
  },
  "Teneur": {
    scene: "Elle a relu trois fois la teneur du contrat avant de signer. Il y avait bien une clause cachée en bas de page.",
    origine: "Du latin tenor, « contenu, continuité », de tenere, « tenir ». La teneur, c'est ce que contient un texte, ou un aliment (« teneur en sucre »).",
  },
  "Garnison": {
    scene: "Son grand-père a fait son service en garnison à Verdun. Il racontait toujours les mêmes histoires de caserne, et toujours en riant.",
    origine: "De garnir, « équiper, fortifier ». La garnison, ce sont les soldats qui garnissent une place pour la défendre.",
  },
  // Série 37 : rattrapage du 2026-12-14 (relecture de toutes les notes depuis novembre)
  "Niveler par le bas": {
    scene: "Plutôt que d'aider les élèves en difficulté à monter, on a supprimé les options difficiles pour tout le monde : on a nivelé par le bas.",
    origine: "Le niveau est l'outil du maçon pour vérifier qu'une surface est plate. On peut aplanir en remblayant les creux… ou en rabotant les sommets.",
  },
  "Monter sur ses ergots": {
    scene: "À la moindre remarque sur sa façon de conduire, il monte sur ses ergots : « Moi ? Mal garé ? Jamais ! »",
    origine: "Les ergots sont les petits éperons du coq. Quand il se dresse dessus, gonflé et menaçant, c'est qu'il va se battre.",
  },
  "À l'aune de": {
    scene: "À l'aune de son premier salaire, cette paire de chaussures coûtait une fortune ; aujourd'hui, elle lui paraît presque raisonnable.",
    origine: "L'aune était une ancienne mesure de longueur pour les tissus, un peu plus d'un mètre. Mesurer une chose à l'aune d'une autre, c'est la juger avec sa règle.",
  },
  "Matois": {
    scene: "Le vieux marchand matois fait semblant d'hésiter, soupire, parle de ses enfants… et vous vend le tapis deux fois son prix.",
    origine: "De l'argot ancien « mate », la place où se réunissaient les filous. Un matois, c'est un enfant de la mate : un rusé de la rue.",
  },
  "Recto tono": {
    scene: "Le moine lit les psaumes recto tono, sur une seule note, comme une pluie régulière qui berce toute la chapelle.",
    origine: "Latin : « sur un ton droit ». C'est une façon de chanter les textes sacrés sans mélodie, d'une voix égale.",
  },
  "Fusil de Tchekhov": {
    scene: "Au premier épisode, la caméra s'attarde sur une vieille clé dans un tiroir. Au dernier, elle ouvre la porte qui sauve tout le monde : un fusil de Tchekhov.",
    origine: "L'écrivain russe Anton Tchekhov disait : si l'on montre un fusil accroché au mur au premier acte, il doit avoir tiré avant la fin de la pièce.",
  },
  "Âne de Buridan": {
    scene: "Deux desserts, une seule part possible : il hésite si longtemps entre la tarte et le fondant que le serveur repart avec les deux. L'âne de Buridan a encore frappé.",
    origine: "On prête au philosophe Jean Buridan l'histoire d'un âne affamé placé entre deux bottes de foin identiques : incapable de choisir, il meurt de faim.",
  },
  "Système de Ponzi": {
    scene: "« Placez 100 euros, je vous en rends 150 le mois prochain ! » Tant que de nouveaux clients arrivent, tout va bien. Le jour où ils s'arrêtent, tout s'écroule : c'était un système de Ponzi.",
    origine: "Du nom de Charles Ponzi, escroc italien installé aux États-Unis, qui ruina des milliers d'épargnants dans les années 1920.",
  },
  "Paradoxe du menteur": {
    scene: "Un Crétois affirme : « Tous les Crétois sont des menteurs. » S'il dit vrai, il ment ; s'il ment, il dit vrai. Le cerveau fait des nœuds.",
    origine: "Un casse-tête vieux de plus de deux mille ans, attribué au Crétois Épiménide, qui tourmente encore les logiciens.",
  },
  "Chroniciser": {
    scene: "Un petit mal de dos négligé, des mois à porter des cartons, et la douleur a fini par se chroniciser.",
    origine: "Du grec « khronos », le temps. Ce qui se chronicise s'installe dans le temps et ne repart plus.",
  },
  "Dysenterie": {
    scene: "Dans les armées d'autrefois, la dysenterie tuait souvent plus de soldats que les batailles.",
    origine: "Du grec « dus », mauvais, et « entera », les intestins : le mauvais ventre.",
  },
  "Syllabus": {
    scene: "Le premier jour, le professeur distribue le syllabus : douze séances, trois lectures obligatoires, un examen en mai.",
    origine: "Du latin tardif « syllabus », liste, peut-être né d'une faute de copiste sur un mot grec qui désignait une étiquette de livre.",
  },
  "Chasse-marée": {
    scene: "Toute la nuit, le chasse-marée roulait vers Paris pour que le poisson pêché la veille soit sur les étals au matin.",
    origine: "Celui qui « chasse » la marée, c'est-à-dire le poisson frais, appelé autrefois la marée. Le mot désigne aussi un petit voilier breton.",
  },
  "Queue-de-pie": {
    scene: "Au bal de l'Opéra, les messieurs en queue-de-pie font tourner les danseuses, les pans de leur veste volant derrière eux.",
    origine: "Les deux longues pointes de la veste rappellent la queue noire et fourchue de la pie.",
  },
  "Brisis": {
    scene: "Sous les toits de Paris, les chambres de bonne sont nichées dans le brisis, ce pan de toit presque droit percé de lucarnes.",
    origine: "De « briser » : le toit se brise en deux pentes, une raide en bas (le brisis), une douce en haut (le terrasson). C'est le toit à la Mansart.",
  },
  "Plan d'immanence": {
    scene: "Pour Deleuze, penser, ce n'est pas regarder les idées d'en haut : c'est tracer un plan d'immanence, un terrain où les concepts naissent et se rencontrent.",
    origine: "Du latin « immanere », demeurer dans. Rien n'est au-dessus ou au-delà : tout se passe à l'intérieur.",
  },
  "Deus sive natura": {
    scene: "Pour Spinoza, Dieu n'est pas un vieillard dans les nuages : Deus sive natura, Dieu, c'est la nature tout entière.",
    origine: "Formule latine de Spinoza, au XVIIᵉ siècle. Elle lui valut d'être chassé de sa communauté et soupçonné d'athéisme.",
  },
  "Cistercien": {
    scene: "Pas de dorures, pas de statues, juste la pierre nue et la lumière : une abbaye cistercienne parle par son silence.",
    origine: "De Cîteaux, en Bourgogne, où l'ordre est né en 1098. Saint Bernard en fit un modèle de pauvreté et de rigueur.",
  },
  "Déserteur": {
    scene: "Le soldat a jeté son fusil dans le fossé et s'est enfui dans la forêt : un déserteur, que la guerre poursuivra toute sa vie.",
    origine: "Du latin « deserere », abandonner, comme le désert : un lieu abandonné de tous.",
  },
  "À l'encan": {
    scene: "Après la faillite, tout le mobilier du château fut vendu à l'encan, jusqu'aux chandeliers.",
    origine: "Du latin « in quantum », pour combien ? La question que lance le crieur aux enchères.",
  },
  "Sciatique": {
    scene: "Il s'est penché pour ramasser une chaussette, et une décharge électrique lui a traversé la jambe : la sciatique.",
    origine: "Du grec « iskhion », la hanche. Le nerf sciatique, le plus long du corps, part du bas du dos jusqu'au pied.",
  },
  "Modiste": {
    scene: "Dans sa boutique, la modiste épingle une plume sur un feutre, recule, plisse les yeux, et ajoute un ruban.",
    origine: "De « mode ». Au XIXᵉ siècle, les modistes faisaient les chapeaux de toutes les élégantes de Paris.",
  },
  "Parjure": {
    scene: "Il avait juré sur l'honneur de ne jamais trahir son ami. Le lendemain, il vendait son secret : un parjure.",
    origine: "Du latin « perjurium », de « per », de travers, et « jus », le droit, le serment : jurer de travers.",
  },
  "Sans coup férir": {
    scene: "L'équipe adverse ne s'est pas présentée : nous avons gagné le tournoi sans coup férir.",
    origine: "« Férir », vieux verbe pour frapper, ne survit plus que dans cette expression : gagner sans avoir porté un seul coup.",
  },
  "À la hussarde": {
    scene: "Il a annoncé la nouvelle à la hussarde, entre deux bouchées, sans se soucier de la tête des invités.",
    origine: "Les hussards étaient des cavaliers légers, réputés pour leurs charges brutales et leurs manières expéditives.",
  },
  "Fakir": {
    scene: "Allongé sur sa planche à clous, le fakir sourit pendant qu'on pose une pastèque sur son ventre.",
    origine: "De l'arabe « faqīr », le pauvre : un ascète qui renonce à tout, devenu en Europe l'homme qui dort sur des clous.",
  },
  "Soporifique": {
    scene: "Une réunion de deux heures sur les nouvelles procédures : soporifique. Même le chef bâillait.",
    origine: "Du latin « sopor », le sommeil profond. Un soporifique endort, au sens propre comme au figuré.",
  },
  "Criard": {
    scene: "Une chemise orange fluo et un pantalon vert pomme : une tenue criarde qu'on entend arriver.",
    origine: "De « crier ». Une couleur criarde crie si fort qu'elle agresse les yeux.",
  },
  "Enhardir": {
    scene: "Son premier sourire l'enhardit ; au troisième, il osa lui demander son prénom.",
    origine: "De « hardi » : rendre hardi, donner du courage à petites doses.",
  },
  "Abbatial": {
    scene: "Au centre du monastère, l'église abbatiale dresse sa nef immense au-dessus des toits du cloître.",
    origine: "Du latin « abbas », l'abbé, venu de l'araméen « abba », le père.",
  },
  "Canonial": {
    scene: "Les chanoines se lèvent avant l'aube pour chanter les heures canoniales.",
    origine: "Du grec « kanôn », la règle. Le chanoine vit selon la règle, et l'heure canoniale est l'heure fixée pour la prière.",
  },
  "Pagode": {
    scene: "Au sommet de la colline, la pagode aux sept toits recourbés domine les rizières.",
    origine: "Mot venu par les Portugais, d'origine discutée : peut-être du persan ou du tamoul, pour désigner un temple ou une idole.",
  },
  "Plautinien": {
    scene: "Un valet qui ment à son maître, un vieil avare berné, des jumeaux qu'on confond : une intrigue toute plautinienne.",
    origine: "De Plaute, auteur comique de la Rome antique. Molière lui a emprunté L'Avare, inspiré de son Aululaire.",
  },
  "Consensus omnium": {
    scene: "« Tout le monde le pense, donc c'est vrai » : le consensus omnium n'a jamais été une preuve, mais il a souvent fait taire les gens.",
    origine: "Latin : l'accord de tous. Les anciens s'en servaient comme argument, par exemple pour dire que les dieux existent puisque tous les peuples y croient.",
  },
  "Targe": {
    scene: "Le chevalier pare le coup d'épée avec sa targe, ronde et cloutée, accrochée à son bras gauche.",
    origine: "Du francique « targa », le bouclier. Le mot a donné « target » en anglais : à force de viser le bouclier, il est devenu la cible.",
  },
  "Étuve": {
    scene: "Pas un souffle d'air, trente-huit degrés dans le bureau : une véritable étuve.",
    origine: "Au Moyen Âge, les étuves étaient des bains publics chauffés, où l'on se lavait et bavardait dans la vapeur.",
  },
  "Membrure": {
    scene: "Sous le chantier naval, on voit la membrure du bateau, comme le squelette d'une baleine couchée.",
    origine: "De « membre ». Les membres d'un navire sont ses côtes de bois ; ensemble, ils forment sa membrure.",
  },
  "Gaufré": {
    scene: "Le faire-part est imprimé sur un papier gaufré : sous le doigt, on sent les fleurs en relief.",
    origine: "De « gaufre », la pâtisserie : on presse le papier ou le cuir dans un moule, comme la pâte dans le gaufrier.",
  },
  "Hymnique": {
    scene: "Le stade entier reprend le refrain d'une seule voix : un moment hymnique, qui donne des frissons.",
    origine: "De « hymne », du grec « humnos », le chant en l'honneur des dieux ou des héros.",
  },
  "Commissaire-priseur": {
    scene: "« Adjugé ! » Le marteau du commissaire-priseur s'abat : le tableau part pour trois millions.",
    origine: "Le « priseur » est celui qui met un prix. Il estime les objets, puis conduit leur vente aux enchères.",
  },
  "Gent": {
    scene: "La gent féline règne sur le canapé, et la gent canine n'a qu'à bien se tenir.",
    origine: "Du latin « gens », la famille, le peuple. La Fontaine l'aimait : « la gent trotte-menu », pour les souris.",
  },
  "Typhoïde": {
    scene: "Au XIXᵉ siècle, une simple gorgée d'eau d'un puits souillé suffisait à attraper la typhoïde.",
    origine: "Du grec « tuphos », la fumée, la stupeur : la fièvre plonge le malade dans un état d'hébétude.",
  },
  "Épitaphe": {
    scene: "Sur sa tombe, il avait fait graver : « Je vous l'avais bien dit que j'étais malade. » Son épitaphe fait encore rire les promeneurs.",
    origine: "Du grec « epi », sur, et « taphos », le tombeau : ce qu'on écrit sur la tombe.",
  },
  "Libre penseur": {
    scene: "Au XIXᵉ siècle, les libres penseurs organisaient des banquets le Vendredi saint, en mangeant gras pour défier l'Église.",
    origine: "Traduction de l'anglais « freethinker », né au XVIIᵉ siècle : celui qui ne pense que par sa propre raison.",
  },
  "Amnésie": {
    scene: "Dans les films, un coup sur la tête, et le héros oublie qui il est. Dans la vraie vie, l'amnésie est plus rare… et beaucoup moins romanesque.",
    origine: "Du grec « a », privatif, et « mnêsis », la mémoire, comme Mnémosyne, déesse de la Mémoire et mère des Muses.",
  },
  "Traumatique": {
    scene: "Après l'accident, il ne pouvait plus monter en voiture : un souvenir traumatique, qui revenait au moindre coup de frein.",
    origine: "Du grec « trauma », la blessure. D'abord une blessure du corps, puis, avec Freud, une blessure de l'âme.",
  },
  "Larronnesse": {
    scene: "« Larronnesse ! » hurle la recluse en voyant la bohémienne, persuadée qu'elle lui a volé son enfant.",
    origine: "Féminin de « larron », le voleur, du latin « latro », le brigand. Hugo l'a ressorti du vieux français dans Notre-Dame de Paris.",
  },
  "Primitivité": {
    scene: "Jung admirait la primitivité de certaines peintures d'enfants : une force brute, sans calcul, qui touche droit au cœur.",
    origine: "Du latin « primitivus », le premier-né. Le primitif, c'est ce qui vient en premier, avant les couches de la civilisation.",
  },
  "Hiérophante": {
    scene: "À Éleusis, dans l'obscurité, le hiérophante dévoilait aux initiés les objets sacrés, qu'ils devaient taire jusqu'à leur mort.",
    origine: "Du grec « hieros », sacré, et « phainein », montrer : celui qui montre les choses sacrées.",
  },
  "Concrétisme": {
    scene: "Rêver de mourir et croire qu'on va mourir, c'est, disait Jung, tomber dans le concrétisme : prendre le symbole pour la réalité.",
    origine: "De « concret », du latin « concretus », épais, solidifié. Une pensée qui solidifie les images au lieu de les lire.",
  },
  "Clavicule": {
    scene: "Une chute de vélo, l'épaule qui heurte le trottoir : la clavicule a cassé net, comme une brindille.",
    origine: "Du latin « clavicula », la petite clé : l'os aurait la forme d'une ancienne clé, ou d'un petit verrou de l'épaule.",
  },
  "Chaldéen": {
    scene: "Les mages chaldéens lisaient l'avenir dans les étoiles, du haut des tours de Babylone.",
    origine: "De la Chaldée, ancienne région de Mésopotamie. Ses astronomes étaient si réputés que « chaldéen » a fini par vouloir dire astrologue.",
  },
  "Mire": {
    scene: "Au Moyen Âge, le maître mire examinait l'urine du malade à la lumière, et rendait son verdict d'un air grave.",
    origine: "Du latin « medicus », le médecin, devenu « mire » en ancien français. L'autre « mire », le point de visée, vient de « mirer », regarder.",
  },
  "Pasquedieu": {
    scene: "« Pasquedieu ! » jure le roi Louis XI dans Notre-Dame de Paris, en comptant ses sous d'un œil méfiant.",
    origine: "Contraction de « par la Pâque de Dieu ». C'était le juron favori de Louis XI, roi pieux et rusé.",
  },
  "Rapinier": {
    scene: "Hugo décrit des sergents rapiniers, qui saisissent les biens des pauvres et s'en remplissent les poches.",
    origine: "De « rapine », le pillage, du latin « rapere », ravir, arracher, comme « rapace ».",
  },
  "Présidial": {
    scene: "L'affaire, trop importante pour le petit bailliage, fut renvoyée devant le présidial de la ville.",
    origine: "Créés par Henri II en 1552, les présidiaux étaient des tribunaux intermédiaires, présidés par des magistrats royaux.",
  },
  "Sachette": {
    scene: "Dans sa cellule murée, la sachette ne voit le monde que par une lucarne, et n'en reçoit que du pain et de l'eau.",
    origine: "Les sachettes étaient des religieuses vêtues d'un sac en signe de pénitence. Hugo en a fait un personnage déchirant de Notre-Dame de Paris.",
  },
  "Houssure": {
    scene: "Lors de l'entrée du roi, les chevaux défilent sous de lourdes houssures de velours brodées d'or.",
    origine: "De « housse », la couverture qu'on jetait sur la croupe des chevaux.",
  },
  "Campane": {
    scene: "Aux franges du baldaquin pendent de petites campanes dorées qui tintent au moindre courant d'air.",
    origine: "Du latin « campana », la cloche, qui a aussi donné « campanile », le clocher isolé des églises italiennes.",
  },
  "Maître-autel": {
    scene: "Au fond de la cathédrale, éclairé par les vitraux, le maître-autel brille de toutes ses dorures.",
    origine: "« Maître » au sens de principal : c'est l'autel le plus important, celui du chœur, face aux fidèles.",
  },
  "Alexandrin": {
    scene: "« Je suis maître de moi comme de l'univers » : compte sur tes doigts, il y a douze syllabes. Un alexandrin parfait.",
    origine: "Du Roman d'Alexandre, un poème du XIIᵉ siècle sur Alexandre le Grand, écrit dans ce vers de douze syllabes.",
  },
  "Part du lion": {
    scene: "Trois associés, une seule grosse commande : devine qui a pris la part du lion ? Celui qui signait les chèques.",
    origine: "D'une fable d'Ésope, reprise par La Fontaine : le lion chasse avec la génisse, la chèvre et la brebis, puis garde tout pour lui.",
  },
  "Caulicole": {
    scene: "Approche-toi d'une colonne corinthienne : entre les feuilles d'acanthe, de petites tiges s'enroulent en volutes. Ce sont les caulicoles.",
    origine: "Du latin « cauliculus », la petite tige, de « caulis », le chou ou la tige, comme dans « chou-fleur ».",
  },
  // Série 38 : note du 2026-12-14 (L'Avare, Molière ; Notre-Dame de Paris, Hugo ; langue ; expressions)
  "Vocalisation copulatoire": {
    scene: "Dans le documentaire animalier, le narrateur explique sans rire que ces cris étranges sont des vocalisations copulatoires. Le salon entier a éclaté de rire.",
    origine: "De vocalisation, « production de sons par la voix », et copulatoire, de copulation, du latin copulare, « unir ». Les biologistes étudient ces cris pour comprendre comment les animaux se choisissent.",
  },
  "Apocope": {
    scene: "« On se fait un ciné, puis un resto ? » Sans le savoir, il venait d'enchaîner deux apocopes.",
    origine: "Du grec apokopê, « action de couper ». L'apocope coupe la fin du mot ; quand on coupe le début, comme « bus » pour autobus, c'est une aphérèse.",
  },
  "Strigidés": {
    scene: "Au centre de soins pour oiseaux, la soigneuse a présenté ses pensionnaires : une chouette hulotte, un hibou moyen-duc, tous de la famille des strigidés.",
    origine: "Du latin strix, « oiseau de nuit », comme la stryge des légendes. Les effraies, au visage en cœur, forment une famille à part.",
  },
  "S'en tamponner le coquillard": {
    scene: "« Ce que pensent les voisins de mes nains de jardin ? Je m'en tamponne le coquillard ! » Sa grand-mère en a ajouté trois.",
    origine: "Coquillard est un vieux mot d'argot pour l'œil. Se tamponner l'œil, c'est faire un geste qui ne sert à rien : ça ne compte pas plus que ça.",
  },
  "Orge mondé": {
    scene: "Dans le livre de recettes de son arrière-grand-mère, une soupe à l'orge mondé, aux poireaux et au lard. Elle l'a refaite pour tout l'immeuble.",
    origine: "De monder, « nettoyer, débarrasser de l'enveloppe », du latin mundare. On monde aussi les amandes ou les tomates en enlevant leur peau.",
  },
  "Dot": {
    scene: "Dans le roman, le jeune noble refuse d'épouser la fille qu'il aime : elle n'a pas de dot. Les lecteurs ont envie de le secouer.",
    origine: "Du latin dos, dotis, « don ». La dot était ce que la famille de la mariée donnait au mari. Chez Molière, l'avare se réjouit d'une épouse « sans dot ».",
  },
  "Inadvertance": {
    scene: "Par inadvertance, il a envoyé au groupe de travail la photo de son chat déguisé en père Noël. Trois collègues ont demandé à adopter le chat.",
    origine: "Du latin advertere, « tourner son attention vers », avec in-, qui marque le contraire. L'inadvertance, c'est l'attention qui s'est détournée un instant.",
  },
  "Édition princeps": {
    scene: "À la vente aux enchères, une édition princeps d'un texte grec s'est vendue plus cher qu'un appartement. Le commissaire-priseur en tremblait.",
    origine: "Du latin princeps, « premier ». Pour les textes anciens copiés à la main pendant des siècles, l'édition princeps est la première version imprimée.",
  },
  "Cocuage": {
    scene: "Dans les farces du Moyen Âge, le cocuage est un sujet comique inépuisable : le mari trompé est toujours le dernier à savoir.",
    origine: "De cocu, venu de coucou : la femelle du coucou pond ses œufs dans le nid d'autres oiseaux, qui élèvent les petits sans se douter de rien.",
  },
  "Godelureau": {
    scene: "La tante a toisé le nouveau copain de sa nièce, avec sa chemise ouverte et sa grosse montre : « Encore un godelureau. » Il n'a pas compris le mot, mais le ton.",
    origine: "Mot ancien d'origine discutée, peut-être formé sur galer, « s'amuser ». Il désigne le jeune homme qui fait le joli cœur auprès des femmes.",
  },
  "Filasse": {
    scene: "Après un été de soleil et de chlore, ses cheveux étaient devenus filasse. Le coiffeur a soupiré en les touchant.",
    origine: "Du latin populaire filacea, de filum, « fil ». La filasse est la fibre brute du chanvre, d'un blond terne, qu'on n'a pas encore filée.",
  },
  "Ladre": {
    scene: "Il a partagé l'addition au centime près, en comptant qui avait pris une carafe d'eau. Depuis, ses amis le surnomment le ladre.",
    origine: "De Lazare, le pauvre couvert de plaies de l'Évangile : ladre a d'abord voulu dire lépreux. Puis, on ne sait trop pourquoi, avare. Chez Molière, Harpagon en est le modèle.",
  },
  "Factotum": {
    scene: "Dans la petite association, c'est elle le factotum : elle tient la caisse, répare la photocopieuse et fait les crêpes à la fête.",
    origine: "Du latin fac totum, « fais tout ». Chez Molière, dans L'Avare, maître Jacques est à la fois cuisinier et cocher : le factotum de la maison.",
  },
  "Mitonner": {
    scene: "Tout le dimanche, il a mitonné une blanquette à feu doux. Quand ses amis sont arrivés, l'immeuble entier sentait bon.",
    origine: "De mitonner, « faire tremper le pain dans la soupe », de miton, mie de pain. On mitonne un plat, et au figuré, une surprise ou un projet.",
  },
  "Manger pour vivre": {
    scene: "Dans L'Avare, Valère lance : « Il faut manger pour vivre et non pas vivre pour manger. » Harpagon, ravi, veut faire graver la phrase en lettres d'or.",
    origine: "Maxime très ancienne, attribuée à Socrate. Chez Molière, elle devient comique : l'avare ne l'aime pas par sagesse, mais parce qu'elle lui fait économiser le repas.",
  },
  "Efflanqué": {
    scene: "Le chien errant était si efflanqué qu'on voyait ses côtes. Trois mois plus tard, il dormait sur le canapé, bien rond.",
    origine: "De flanc, avec é- : dont les flancs sont creusés. Chez Molière, les chevaux de l'avare sont si efflanqués qu'ils tiennent à peine debout.",
  },
  "Traînasser": {
    scene: "Le dimanche, il traînasse en pyjama jusqu'à midi, un café à la main, sans aucune culpabilité.",
    origine: "De traîner, avec le suffixe -asser, qui ajoute une nuance de laisser-aller, comme dans rêvasser.",
  },
  "Apprêter": {
    scene: "Chez Molière, l'avare demande à son cuisinier d'apprêter un souper pour dix personnes, avec le moins d'argent possible. Le cuisinier croit à une blague.",
    origine: "De prêt, au sens de « prêt, préparé ». Apprêter, c'est rendre prêt ; s'apprêter à, se préparer à faire quelque chose.",
  },
  "Ellipse": {
    scene: "Dans le film, une ellipse fait passer dix ans en un seul plan : un enfant ferme les yeux, un adulte les rouvre.",
    origine: "Du grec elleipsis, « manque ». L'ellipse laisse de côté ce que le lecteur ou le spectateur peut deviner. En géométrie, c'est un cercle aplati.",
  },
  "Lésine": {
    scene: "Chez Molière, on reproche à Harpagon sa lésine : il fait doubler les jours de jeûne pour économiser la nourriture de ses domestiques.",
    origine: "De l'italien lesina, « alêne », l'outil du cordonnier. Une satire italienne racontait une confrérie d'avares qui réparaient eux-mêmes leurs souliers pour ne pas payer.",
  },
  "Almanach": {
    scene: "Son grand-père consultait l'almanach chaque matin : la lune, la météo, le saint du jour, et une blague qu'il lisait à voix haute.",
    origine: "Mot d'origine discutée, passé par le latin du Moyen Âge. Les almanachs étaient les livres les plus lus dans les campagnes, avec la Bible.",
  },
  "Quatre-temps": {
    scene: "Chez Molière, on accuse l'avare de faire doubler les quatre-temps : plus de jours de jeûne, moins de repas à payer.",
    origine: "Du latin quattuor tempora, « quatre saisons ». L'Église demandait trois jours de jeûne au début de chaque saison.",
  },
  "Vigile": {
    scene: "Le vigile du supermarché connaît tous les habitués par leur prénom. Il garde des croquettes pour le chien d'une vieille dame.",
    origine: "Du latin vigilia, « veille ». La vigile était la veille d'une fête, passée à prier ; le vigile est celui qui veille sur un lieu.",
  },
  "D'importance": {
    scene: "Chez Molière, un valet menace : « Si je prends un bâton, je vous rosserai d'importance. » La menace est claire, même trois siècles plus tard.",
    origine: "Employé comme adverbe, d'importance voulait dire « fortement, comme il faut ». L'expression est restée dans les vieilles menaces de théâtre.",
  },
  "Pour tout potage": {
    scene: "Après la fête, il restait pour tout potage trois chips et une bouteille de jus d'orange tiède.",
    origine: "Le potage était autrefois le repas entier, ce qu'on mettait au pot. N'avoir que ça pour tout potage, c'est n'avoir rien d'autre.",
  },
  "Peste soit de": {
    scene: "« Peste soit de l'imprimante ! » a crié le prof, coincé avec ses copies. Les élèves ont adoré l'expression et l'ont adoptée.",
    origine: "Que la peste tombe sur… : une malédiction très fréquente chez Molière. La peste, fléau terrible, servait de juron.",
  },
  "Blondin": {
    scene: "Chez Molière, une jeune femme remarque que tous ces blondins sont agréables et parlent bien. On ajoute aussitôt qu'ils n'ont pas le sou.",
    origine: "De blond. Au 17ᵉ siècle, le blondin était un jeune élégant, perruque blonde et belles manières, qui courtisait les dames.",
  },
  "Dédommager": {
    scene: "Le vol annulé, la compagnie a dû dédommager chaque passager. Avec l'argent, elle s'est offert un week-end à la mer.",
    origine: "De dommage, avec dé- : effacer le dommage. Dédommager, c'est réparer le tort qu'on a causé.",
  },
  "Hampe": {
    scene: "Au défilé, le porte-drapeau tenait la hampe à deux mains contre le vent. Le drapeau claquait au-dessus des têtes.",
    origine: "Mot ancien d'origine discutée. La hampe est le long manche d'un drapeau, d'une lance ou d'une hallebarde ; c'est aussi la barre verticale du p ou du b.",
  },
  "Entrecolonnement": {
    scene: "Chez Hugo, le bruit des hallebardes résonne entre les entrecolonnements de la nef, comme le tic-tac d'une horloge.",
    origine: "De entre et colonne. Les architectes calculent l'entrecolonnement avec précision : trop large, le bâtiment paraît vide ; trop serré, il étouffe.",
  },
  "S'acheminer": {
    scene: "Après le concert, la foule s'est acheminée lentement vers le métro, encore en train de chanter le refrain.",
    origine: "De chemin. S'acheminer, c'est se mettre en chemin. On peut aussi s'acheminer vers un accord, une solution.",
  },
  "Infime": {
    scene: "La différence entre les deux photos était infime : un seul pixel. Il a quand même passé une heure à la chercher.",
    origine: "Du latin infimus, « le plus bas ». Ce qui est infime est au plus bas de l'échelle, presque rien.",
  },
  "Sbire": {
    scene: "Dans le film, le méchant n'apparaît jamais lui-même : il envoie ses sbires en costume noir faire le sale travail.",
    origine: "De l'italien sbirro, « policier », peut-être lié à la couleur rouge de leur uniforme. Le mot a pris un sens méprisant : l'homme de main.",
  },
  "Frénésie": {
    scene: "Le premier jour des soldes, une frénésie s'est emparée du magasin : des gens se disputaient le dernier pull en 38.",
    origine: "Du grec phrenitis, « inflammation de l'esprit », de phrên, « l'esprit ». La frénésie était d'abord une maladie, un délire.",
  },
  "Sacristie": {
    scene: "Enfant de chœur, il se cachait dans la sacristie avant la messe pour finir son paquet de bonbons.",
    origine: "Du latin sacristia, de sacer, « sacré ». La sacristie garde les objets sacrés ; chez Hugo, l'archidiacre y arrache ses habits de cérémonie.",
  },
  "Profaner": {
    scene: "Des vandales ont profané le vieux cimetière du village. Le lendemain, tout le monde est venu, sans un mot, remettre les croix debout.",
    origine: "Du latin profanus, « devant le temple » : ce qui reste dehors, hors du sacré. Profaner, c'est faire sortir le sacré de son respect.",
  },
  "Gamelle": {
    scene: "Sur le verglas, il s'est pris une gamelle magistrale devant l'arrêt de bus. Il s'est relevé, a salué, et tout le monde a applaudi.",
    origine: "De l'italien gamella, le récipient des soldats. Chez Hugo, la condamnée devient une « gamelle publique » où la foule vient boire un plaisir impur.",
  },
  "Coteau": {
    scene: "Du coteau planté de vignes, on voyait toute la vallée et la rivière qui brillait. Ils ont pique-niqué là jusqu'au coucher du soleil.",
    origine: "De côte, au sens de pente. Le coteau est une petite colline ou son flanc, souvent exposé au soleil, idéal pour la vigne.",
  },
  "Qui-vive": {
    scene: "Depuis le cambriolage de l'appartement voisin, elle est sur le qui-vive au moindre bruit dans l'escalier.",
    origine: "Cri de la sentinelle : « Qui vive ? », c'est-à-dire « pour qui es-tu, de quel camp ? ». Être sur le qui-vive, c'est rester prêt à répondre au danger.",
  },
  "Circonvallation": {
    scene: "Chez Hugo, l'archidiacre en fuite entend le qui-vive des hommes d'armes postés autour de la circonvallation crénelée de l'abbaye.",
    origine: "Du latin circumvallare, « entourer d'un retranchement », de vallum, « palissade ». César en fit construire une immense autour d'Alésia.",
  },
  "Maladrerie": {
    scene: "En randonnée, ils sont passés devant une petite chapelle isolée. Le panneau expliquait que c'était l'ancienne maladrerie du village, loin des maisons.",
    origine: "De malade, avec l'influence de ladre, « lépreux ». Au Moyen Âge, on isolait les lépreux hors des villes, dans ces hospices.",
  },
  "Lisière": {
    scene: "Ils ont planté la tente à la lisière de la forêt, pour avoir l'ombre des arbres le matin et le soleil le soir.",
    origine: "Mot d'origine discutée. La lisière est le bord d'un tissu, puis le bord d'un bois. Autrefois, on tenait les jeunes enfants par des lisières, des bandes d'étoffe, pour leur apprendre à marcher.",
  },
  "Passeur": {
    scene: "Au bord du fleuve, le passeur attendait qu'il y ait six personnes pour lancer sa barque. Personne n'était pressé.",
    origine: "De passer. Le passeur fait traverser une rivière ; le mot désigne aussi, aujourd'hui, celui qui fait passer des frontières, souvent contre de l'argent.",
  },
  "Chassieux": {
    scene: "Le chaton trouvé dans la rue avait les yeux chassieux. Le vétérinaire a donné un collyre, et une semaine après il était méconnaissable.",
    origine: "De chassie, la sécrétion qui colle les paupières, d'origine discutée. Chez Hugo, une chanson sinistre parle d'un gibet chassieux.",
  },
  "Corbœuf": {
    scene: "Chez Hugo, un étudiant ivre casse une bouteille vide en criant : « Déjà vide, corbœuf ! » La taverne entière éclate de rire.",
    origine: "Forme adoucie de « corps de Dieu » : on remplaçait sans doute Dieu par bœuf pour ne pas blasphémer, comme dans morbleu (mort de Dieu) ou parbleu.",
  },
  "Spatule": {
    scene: "Pour retourner les crêpes, son père refuse la spatule : il les fait sauter, et la moitié finit sur le carrelage.",
    origine: "Du latin spatula, diminutif de spatha, « épée large ». Chez Hugo, les colonnes de l'église semblent battre le sol de leur large spatule de pierre.",
  },
  "Sacrilège": {
    scene: "Mettre de la crème dans une carbonara ? Pour son ami italien, c'est un sacrilège. Il a quitté la table.",
    origine: "Du latin sacrilegus, « voleur d'objets sacrés », de sacer, « sacré », et legere, « ramasser ». Chez Hugo, l'archidiacre prend la lampe du bréviaire : un sacrilège.",
  },
  "Meurtrière": {
    scene: "Les enfants se sont postés derrière les meurtrières du château fort avec des arcs en plastique. Les parents ont servi de cible.",
    origine: "De meurtrier : la fente sert à tuer sans être vu. Étroite à l'extérieur, elle s'élargit vers l'intérieur pour que le tireur puisse viser.",
  },
  "Impunité": {
    scene: "Ce qui la révoltait le plus, ce n'était pas le vol, c'était l'impunité : le voleur se promenait tranquillement dans le quartier.",
    origine: "Du latin impunitas, de poena, « peine », avec in-, qui marque le contraire. Chez Hugo, les lieux d'asile créent l'impunité à côté des supplices.",
  },
  "Estrapade": {
    scene: "À Paris, près du Panthéon, une petite place s'appelle place de l'Estrapade. Peu de promeneurs savent qu'on y torturait autrefois.",
    origine: "De l'italien strappata, « secousse ». On hissait le condamné par une corde attachée aux poignets liés dans le dos, puis on le laissait retomber d'un coup.",
  },
  "Simarre": {
    scene: "Chez Hugo, quand le parlement et l'évêque s'opposent, la simarre des juges a rarement le dessus sur la soutane des prêtres.",
    origine: "De l'italien zimarra, longue robe. La simarre était la robe d'apparat des magistrats ; chez Hugo, elle désigne la justice elle-même.",
  },
  "Énormité": {
    scene: "En direct à la télé, le candidat a affirmé que Paris était la capitale de l'Italie. L'énormité a fait le tour des réseaux en une heure.",
    origine: "Du latin enormis, « hors de la norme ». L'énormité est ce qui dépasse la mesure : une taille, un crime, ou une bêtise.",
  },
  "Sémiramis": {
    scene: "Chez Hugo, la concierge des tours a fait un petit jardin sur les toits de Notre-Dame. Il est au jardin de Sémiramis ce qu'une laitue est à un palmier.",
    origine: "Reine légendaire d'Assyrie, à qui les Grecs attribuaient la fondation de Babylone et ses jardins suspendus, l'une des sept merveilles du monde.",
  },
  "Effréné": {
    scene: "Après une course effrénée dans la gare, elle a attrapé son train à la dernière seconde. Elle a mis dix minutes à reprendre son souffle.",
    origine: "Du latin effrenatus, « débridé », de frenum, « frein, mors du cheval ». Ce qui est effréné a perdu son frein.",
  },
  "Marqueté": {
    scene: "Chez Hugo, la bohémienne voit Paris marqueté de mille toits d'ardoise et de tuile, comme une mosaïque rouge et bleue.",
    origine: "De marqueter, « couvrir de marques », de marque. La marqueterie assemble des bois de couleurs différentes pour former des dessins.",
  },
  "Brèche-dent": {
    scene: "Sur la photo de classe de CP, la moitié des enfants étaient brèche-dents. Ils souriaient tous de toutes leurs forces.",
    origine: "De brèche, « ouverture », et dent. Chez Hugo, la bohémienne revoit en fermant les yeux le masque de gnome et brèche-dent de Quasimodo.",
  },
  "Verdoyer": {
    scene: "Trois semaines après les premières pluies, toute la colline s'est mise à verdoyer. Elle n'en revenait pas, elle qui l'avait vue jaune tout l'été.",
    origine: "De vert. Chez Hugo, l'amour pousse de lui-même et continue souvent de verdoyer sur un cœur en ruine.",
  },
  "Chanfrein": {
    scene: "Chez Hugo, Quasimodo saisit la bride du cheval de Phœbus. « Que veut ce drôle qui se pend au chanfrein de mon destrier ? » s'exclame le capitaine.",
    origine: "Mot ancien, peut-être de chant, « bord, angle », et fraindre, « briser ». Le chanfrein est le devant de la tête du cheval ; en menuiserie, c'est un angle abattu.",
  },
  "Destrier": {
    scene: "Dans le film de chevaliers, le héros arrive sur un immense destrier noir. Dans la vraie vie, le cheval avait la peur des pigeons.",
    origine: "De l'ancien dextre, « main droite » : l'écuyer menait le cheval de bataille de la main droite, pour que le chevalier le trouve frais au combat.",
  },
  "Déhanché": {
    scene: "Le chanteur est entré sur scène d'un pas déhanché. La salle a hurlé avant même la première note.",
    origine: "De hanche, avec dé- : qui fait bouger ses hanches, ou dont les hanches semblent déboîtées. Chez Hugo, Quasimodo accourt, figure déhanchée dans l'ombre.",
  },
  "Cahoter": {
    scene: "Le vieux bus cahotait sur la piste de terre. À chaque trou, les poules du panier d'à côté protestaient.",
    origine: "Mot d'origine discutée, peut-être germanique. Le cahot est le choc d'une voiture sur une route inégale ; chez Hugo, Quasimodo court en cahotant.",
  },
  "Abat-vent": {
    scene: "Chez Hugo, le soir, une voix cachée sous les abat-vents du clocher chante pour endormir la bohémienne. C'est Quasimodo.",
    origine: "De abattre et vent. Ces lames inclinées aux baies des clochers protègent les cloches de la pluie et du vent, et renvoient le son vers le sol. On dit aussi abat-son.",
  },
  "Vermeil": {
    scene: "Après sa course dans le froid, elle est arrivée les joues vermeilles. Sa mère a cru qu'elle avait de la fièvre.",
    origine: "Du latin vermiculus, « petit ver » : on tirait une teinture rouge d'un petit insecte, la cochenille. Le vermeil est aussi l'argent doré.",
  },
  "Émietter": {
    scene: "Chaque matin, la vieille dame du troisième émiette son pain pour les moineaux. Ils l'attendent en rang sur la gouttière.",
    origine: "De miette, petit morceau de mie. Chez Hugo, la bohémienne passe ses journées à émietter son pain aux hirondelles.",
  },
  "Crêpe": {
    scene: "Dans le village, le jour de l'enterrement, les hommes portaient un crêpe noir au bras. Les enfants ne posaient pas de questions.",
    origine: "Du latin crispus, « frisé, ondulé » : le tissu est légèrement gaufré. La crêpe qu'on mange, ondulée aussi, vient du même mot.",
  },
  // Série 39 : note du 2026-12-16 (Notre-Dame de Paris, Hugo ; L'Avare, Molière ; expressions)
  "Adouber": {
    scene: "Le petit rappeur du quartier attendait une seule chose : que la star du coin le cite en interview. Le jour où c'est arrivé, il s'est senti adoubé.",
    origine: "D'un mot francique qui voulait dire « frapper ». Pour faire un chevalier, on lui donnait un coup du plat de l'épée sur l'épaule : c'était l'adoubement.",
  },
  "Neurotoxine": {
    scene: "Au restaurant à Tokyo, le cuisinier du fugu a montré son diplôme. Le poisson-globe contient une neurotoxine mortelle ; un seul faux geste suffit.",
    origine: "De neuro-, « nerf », et toxine, du grec toxikon, le poison dont on enduisait les flèches. Une neurotoxine bloque les messages des nerfs.",
  },
  "Modique": {
    scene: "« Pour la modique somme de deux mille euros, vous aurez la vue sur mer », a dit l'agent immobilier. Elle a ri, puis elle a compris qu'il était sérieux.",
    origine: "Du latin modicus, « mesuré », de modus, « mesure ». Ce qui est modique reste dans la mesure ; souvent employé avec ironie.",
  },
  "Exécrable": {
    scene: "Il était d'une humeur exécrable ce matin-là : le café renversé, le bus raté, la pluie. Ses collègues ont attendu midi pour lui parler.",
    origine: "Du latin exsecrabilis, de exsecrari, « maudire ». L'exécrable est ce qu'on maudit, ce qu'on a en horreur.",
  },
  "Gangrène": {
    scene: "Dans le roman de guerre, le médecin doit amputer la jambe du soldat pour arrêter la gangrène. Le soldat écrit à sa mère le soir même.",
    origine: "Du grec gangraina, « ce qui ronge ». On écrit gangrène, avec un a et un è. Au figuré, la corruption est une gangrène qui ronge un pays.",
  },
  "Imbibé": {
    scene: "Après l'orage, ses chaussures étaient si imbibées qu'elle a marché pieds nus jusqu'à chez elle.",
    origine: "Du latin imbibere, « boire, absorber ». Chez Hugo : quand l'éponge est imbibée, la mer peut passer dessus sans y faire entrer une larme de plus.",
  },
  "Las": {
    scene: "« Je suis las de répéter la même chose tous les matins », a soupiré le père en ramassant les chaussettes. Les enfants n'ont rien entendu.",
    origine: "Du latin lassus, « fatigué », qui a aussi donné lassitude. L'exclamation hélas en vient : « ah, las ! ».",
  },
  "Se défier de": {
    scene: "Après deux arnaques sur internet, elle se défie de toutes les offres trop belles. Même des vraies.",
    origine: "De dé- et fier, « confier » : se défier, c'est retirer sa confiance. À ne pas confondre avec défier quelqu'un, le provoquer.",
  },
  "Singularité": {
    scene: "Sa singularité, c'était de porter un nœud papillon tous les jours, même pour faire ses courses. Tout le quartier le connaissait pour ça.",
    origine: "Du latin singularis, « seul, unique ». En physique, une singularité est un point où les lois connues ne s'appliquent plus, comme au cœur d'un trou noir.",
  },
  "Sur son séant": {
    scene: "Un bruit de verre brisé, et elle s'est retrouvée sur son séant, le cœur battant. Ce n'était que le chat et un vase.",
    origine: "Séant est l'ancien participe de seoir, « être assis ». Se dresser sur son séant, c'est passer d'un coup de couché à assis.",
  },
  "À la discrétion de": {
    scene: "Les plats sont servis à volonté, les desserts à la discrétion du chef. Ce soir-là, le chef était généreux.",
    origine: "De discrétion, au sens ancien de « jugement, liberté de décider ». Être à la discrétion de quelqu'un, c'est dépendre entièrement de sa décision.",
  },
  "Coutelas": {
    scene: "Chez Hugo, dans l'ombre de la cellule, brille soudain la large lame d'un coutelas. Quasimodo veille.",
    origine: "De l'italien coltellaccio, « grand couteau ». L'anglais cutlass, le sabre des pirates, vient du même mot.",
  },
  "Pégase": {
    scene: "Chez Hugo, le poète Gringoire chevauche dans les régions imaginaires, entre les deux ailes de Pégase. Pendant ce temps, la vraie vie continue sans lui.",
    origine: "Dans la mythologie grecque, Pégase naît du sang de Méduse. D'un coup de sabot, il fait jaillir une source dont l'eau inspire les poètes.",
  },
  "Mignardise": {
    scene: "Avec le café, le restaurant a servi une assiette de mignardises : macarons, truffes, minuscules tartelettes. Personne n'avait plus faim, tout le monde a mangé.",
    origine: "De mignard, « gracieux, délicat », de mignon. Le mot désignait d'abord une grâce un peu affectée ; puis les petites douceurs sucrées.",
  },
  "Chapiteau": {
    scene: "Le cirque a monté son chapiteau rouge et jaune sur la place du village. Les enfants ont regardé toute la journée, le nez collé aux barrières.",
    origine: "Du latin capitellum, « petite tête » : le chapiteau est la tête de la colonne. La tente du cirque a pris ce nom pour son sommet en pointe.",
  },
  "Ronde-bosse": {
    scene: "Au musée, elle a fait le tour de la statue en ronde-bosse trois fois. De chaque côté, le visage semblait changer d'expression.",
    origine: "De rond et bosse, « relief » : une sculpture en ronde-bosse est en relief de tous côtés. Le bas-relief, lui, reste collé à son fond.",
  },
  "Touffu": {
    scene: "La forêt était si touffue qu'en plein midi il faisait presque nuit sous les arbres. Ils ont suivi les marques rouges sans les quitter des yeux.",
    origine: "De touffe. Chez Hugo, une sculpture trop chargée est « touffue comme un cœur de chou ».",
  },
  "Giron": {
    scene: "Après dix ans à l'étranger, le joueur est revenu dans le giron de son club formateur. Les supporters l'ont accueilli comme un fils.",
    origine: "Du francique gêro, « pan de vêtement ». Le giron est l'espace entre la taille et les genoux, où l'on tient un enfant. En architecture, c'est aussi la partie plate d'une marche.",
  },
  "Ascendant": {
    scene: "Sa grand-mère avait un tel ascendant sur la famille qu'un seul de ses regards suffisait à arrêter une dispute.",
    origine: "Du latin ascendere, « monter ». En astrologie, l'ascendant est le signe qui monte à l'horizon à la naissance, censé dominer le caractère. D'où l'idée d'influence.",
  },
  "Plutôt tête de souris que queue de lion": {
    scene: "On lui proposait un poste obscur dans une grande entreprise ou la direction d'une petite boutique. Il a choisi la boutique : plutôt tête de souris que queue de lion.",
    origine: "Vieux proverbe, connu aussi en espagnol. Chez Hugo, le poète Gringoire le transforme à sa façon : il aime mieux être tête de mouche que queue de lion.",
  },
  "Mal emmanché": {
    scene: "La soirée était mal emmanchée : le four en panne, les invités en avance, et le chien qui avait mangé le fromage.",
    origine: "De manche : un outil mal emmanché ne tient pas bien dans la main. Une affaire mal emmanchée part de travers dès le début.",
  },
  "Sursis": {
    scene: "Le propriétaire voulait le chantier fini vendredi. L'architecte a obtenu un sursis d'une semaine en apportant des croissants.",
    origine: "Participe de surseoir, « remettre à plus tard ». Chez Hugo, Gringoire cherche comment obtenir un sursis pour la condamnée.",
  },
  "Faire des gorges chaudes": {
    scene: "Quand il est tombé dans la piscine en costume, ses collègues en ont fait des gorges chaudes pendant toute l'année.",
    origine: "Mot de fauconnerie : la gorge chaude était la proie encore tiède qu'on donnait au faucon pour le récompenser. Faire des gorges chaudes, c'est se régaler, ici d'une moquerie.",
  },
  "Ni chair ni poisson": {
    scene: "Son avis sur la question ? Ni chair ni poisson : il était un peu pour, un peu contre, et surtout pressé de changer de sujet.",
    origine: "Pendant le carême, on mangeait du poisson et non de la viande. Ce qui n'est ni l'un ni l'autre n'a pas de place claire. Chez Hugo, Gringoire rêve d'une mort ni chair ni poisson.",
  },
  "Prédestiné": {
    scene: "Fils et petit-fils de boulanger, il semblait prédestiné au pétrin. Il est devenu danseur, et sa mère lui fait toujours son pain.",
    origine: "Du latin praedestinare, « destiner d'avance ». Le mot vient de la théologie : certains seraient destinés au salut dès leur naissance.",
  },
  "Exaltation": {
    scene: "En apprenant qu'elle était admise, elle a couru dans tout l'appartement dans un état d'exaltation totale. Les voisins ont frappé au plafond.",
    origine: "Du latin exaltare, « élever ». L'exaltation élève l'esprit au-dessus de lui-même, jusqu'à l'enthousiasme ou la fièvre.",
  },
  "Nœud coulant": {
    scene: "Au camp scout, ils ont appris le nœud coulant pour accrocher les tentes. L'animateur a bien précisé : jamais autour du cou.",
    origine: "De couler, « glisser » : la corde glisse dans la boucle et la resserre quand on tire. Chez Hugo, Gringoire préférerait éviter le moindre nœud coulant.",
  },
  "Contre-mine": {
    scene: "Sa sœur avait prévu une farce pour son anniversaire. Il l'a devinée et préparé une contre-mine : c'est elle qui a fini couverte de farine.",
    origine: "Dans les sièges, l'assaillant creusait une mine sous les murs ; les assiégés creusaient une contre-mine pour la faire s'effondrer. Chez Hugo, Gringoire trouve la sienne gaillarde.",
  },
  "Hochequeue": {
    scene: "Sur le parking du supermarché, un hochequeue trottinait entre les voitures en balançant la queue, comme s'il connaissait le chemin.",
    origine: "De hocher, « secouer », et queue : l'oiseau agite sans cesse sa longue queue. On l'appelle aussi bergeronnette, parce qu'il suit les troupeaux.",
  },
  "Fauvette": {
    scene: "Au printemps, une fauvette chantait chaque matin dans la haie. Il a fini par enregistrer son chant pour se réveiller avec.",
    origine: "De fauve, au sens ancien de « roux, brun clair », la couleur de son plumage. Chez Hugo, Gringoire s'encourage : même les fauvettes traversent l'océan.",
  },
  "Traquet": {
    scene: "En randonnée, un petit traquet les a suivis de piquet en piquet, en agitant les ailes à chaque fois qu'il se posait.",
    origine: "Mot d'origine discutée, qui imite peut-être un bruit sec. Le traquet était la pièce qui claque sur la meule du moulin ; l'oiseau, toujours en mouvement, a pris le même nom.",
  },
  "Rasséréner": {
    scene: "Après l'opération, un seul sourire du chirurgien a suffi à rasséréner toute la famille dans la salle d'attente.",
    origine: "De serein, « clair, calme » : rasséréner, c'est rendre le ciel serein après l'orage. Chez Hugo, la gaieté du jeune frère rassérénait autrefois l'archidiacre.",
  },
  "Stagnant": {
    scene: "Les moustiques adorent l'eau stagnante de la soucoupe sous le pot de fleurs. Depuis qu'il la vide, il dort mieux.",
    origine: "Du latin stagnare, de stagnum, « étang ». L'eau stagnante ne coule pas ; au figuré, une économie ou une âme stagnante n'avance plus.",
  },
  "Pernocter": {
    scene: "Chez Hugo, l'archidiacre rappelle les règles à son frère étudiant : ne pas pernocter hors du collège sans raison. Le frère n'en a jamais tenu compte.",
    origine: "Du latin pernoctare, de nox, noctis, « nuit » : passer la nuit dehors. L'espagnol a gardé le mot dans l'usage courant.",
  },
  "Antienne": {
    scene: "« Range ta chambre, range ta chambre » : toujours la même antienne. Il a fini par la ranger, juste pour entendre autre chose.",
    origine: "Du latin ecclésiastique antiphona, du grec, « chant qui répond ». L'antienne se répète avant et après chaque psaume ; d'où le sens de refrain lassant.",
  },
  "Contrition": {
    scene: "Il est arrivé avec des fleurs et un air de contrition si sincère qu'elle n'a pas pu rester fâchée plus de cinq minutes.",
    origine: "Du latin contritio, « broiement », de conterere, « broyer » : le cœur est comme broyé par le regret de sa faute.",
  },
  "Bourrelé de remords": {
    scene: "Bourrelé de remords, il a rapporté au magasin le chocolat qu'il avait oublié de payer. Le caissier n'en revenait pas.",
    origine: "De bourreler, « torturer », de bourreau. Le remords agit comme un bourreau intérieur. Chez Hugo, l'étudiant ruiné se dit bourrelé de remords et de créanciers.",
  },
  "Lapider": {
    scene: "Sur les réseaux, la chanteuse a été lapidée pour une simple phrase maladroite. Elle a coupé son téléphone une semaine.",
    origine: "Du latin lapidare, de lapis, « pierre ». La lapidation est un supplice très ancien ; au figuré, on lapide quelqu'un de critiques.",
  },
  "Lézardé": {
    scene: "Le vieux mur du jardin était lézardé de partout. Des fleurs sauvages avaient poussé dans chaque fissure.",
    origine: "De lézard : les fissures qui courent en zigzag sur un mur ressemblent à des lézards. Chez Hugo, la lumière s'échappe des murs lézardés de la taverne.",
  },
  "Barbouillage": {
    scene: "Son fils de trois ans a fait un grand barbouillage sur le mur du salon. Elle l'a pris en photo avant de nettoyer.",
    origine: "De barbouiller, mot d'origine discutée. Chez Hugo, l'enseigne de la taverne des truands est un merveilleux barbouillage.",
  },
  "Couvre-feu": {
    scene: "Pendant le couvre-feu, les rues vides de la ville avaient quelque chose d'irréel. Seuls les chats se promenaient.",
    origine: "Au Moyen Âge, une cloche sonnait le soir pour qu'on couvre les feux, afin d'éviter les incendies. Le mot a pris le sens d'interdiction de sortir.",
  },
  "Serpe": {
    scene: "Son grand-père taillait la haie à la serpe, d'un geste sec et précis. Il disait que le taille-haie électrique ne comprenait rien aux arbres.",
    origine: "Du latin populaire sarpa, de sarpere, « tailler la vigne ». Un visage taillé à la serpe a des traits durs et anguleux.",
  },
  "Estramaçon": {
    scene: "Chez Hugo, avant l'assaut, les truands sortent leurs armes de sous les tables : une serpe, une cognée, un gros estramaçon.",
    origine: "De l'italien stramazzone, coup donné du tranchant. L'estramaçon était une épée longue et lourde, faite pour frapper de taille.",
  },
  "Luminaire": {
    scene: "Dans la boutique de design, un luminaire en forme de nuage coûtait plus cher que son loyer. Il l'a photographié et il est reparti.",
    origine: "Du latin luminare, « astre, lumière ». Chez Hugo, le vrai luminaire de la taverne n'est pas la chandelle, c'est le grand feu de la cheminée.",
  },
  "Tourbe": {
    scene: "En Irlande, dans le pub du village, un feu de tourbe brûlait doucement. L'odeur fumée imprégnait les pulls de tout le monde.",
    origine: "Mot d'origine germanique. La tourbe se forme lentement dans les marais, à partir de plantes mortes ; séchée, elle brûle comme du bois.",
  },
  "Bassinet": {
    scene: "Après des semaines à négocier, son colocataire a fini par cracher au bassinet pour la nouvelle machine à laver.",
    origine: "Petit bassin : c'était un casque arrondi et le plateau de la quête à l'église. Cracher au bassinet, c'est y déposer son argent, de mauvaise grâce.",
  },
  "Cotte de mailles": {
    scene: "À la fête médiévale, il a essayé une cotte de mailles. Quinze kilos : il a compris pourquoi les chevaliers avaient besoin d'aide pour monter à cheval.",
    origine: "Cotte vient du francique et désignait une tunique ; la maille est chacun des petits anneaux de fer. Chez Hugo, les truands s'en arment pour l'assaut.",
  },
  "Vireton": {
    scene: "Au musée de l'Armée, une vitrine montre des viretons : de courtes flèches d'arbalète aux ailettes posées en biais.",
    origine: "De virer, « tourner » : les ailettes inclinées faisaient tourner le trait sur lui-même en vol, ce qui le rendait plus précis.",
  },
  "Sagette": {
    scene: "Dans la vieille ballade, l'amoureux se dit blessé par la sagette de Cupidon. Les élèves ont dû chercher le mot.",
    origine: "Du latin sagitta, « flèche », qui a aussi donné Sagittaire, l'archer du zodiaque.",
  },
  "Miséricorde": {
    scene: "Au musée, sous la vitrine des épées, un poignard très fin portait une étiquette : miséricorde. Le guide a expliqué son usage, et la classe s'est tue.",
    origine: "Du latin misericordia, « cœur sensible au malheur ». Le poignard portait ce nom parce qu'il servait à achever l'adversaire, ou à le forcer à demander grâce.",
  },
  "Cul-de-jatte": {
    scene: "Chez Hugo, à la Cour des miracles, même les culs-de-jatte s'arment pour l'assaut et passent entre les jambes des buveurs.",
    origine: "La jatte est un bol large. On appelait ainsi les personnes privées de jambes qui se déplaçaient assises dans une sorte de jatte en bois.",
  },
  "Panoplie": {
    scene: "Pour son premier jour de randonnée, il avait toute la panoplie : bâtons, gourde, casquette, guêtres. Il a eu une ampoule au bout d'un kilomètre.",
    origine: "Du grec panoplia, « armure complète », de pan, « tout », et hoplon, « arme ». Aujourd'hui, une panoplie de pompier est un déguisement d'enfant.",
  },
  "Lèchefrite": {
    scene: "Pour le poulet du dimanche, sa grand-mère glissait une lèchefrite dessous et arrosait la viande avec le jus toutes les dix minutes.",
    origine: "Mot ancien d'origine discutée. Chez Hugo, dans la taverne, la lèchefrite où pétille la graisse fait un glapissement continu.",
  },
  "Tison": {
    scene: "À la fin de la veillée, il ne restait que quelques tisons rouges. Ils sont restés là à les regarder, sans parler, jusqu'à minuit.",
    origine: "Du latin titio, « tison ». Chez Hugo, un étudiant philosophe regarde les étincelles du feu et y voit des mondes.",
  },
  "Mistigri": {
    scene: "Personne ne voulait annoncer la mauvaise nouvelle au patron. Chacun a essayé de refiler le mistigri, et c'est le stagiaire qui y est allé.",
    origine: "Dans un jeu de cartes ancien, le mistigri est le valet de trèfle : celui qui le garde à la fin a perdu. On cherche donc à le refiler au voisin.",
  },
  "Nasillard": {
    scene: "Au téléphone, la voix nasillarde de l'annonce automatique répétait la même phrase. Il a fini par raccrocher.",
    origine: "De nasiller, « parler du nez », du latin nasus, « nez ». Chez Hugo, un truand à l'accent nasillard lance ses plaisanteries.",
  },
  "De pied en cap": {
    scene: "Pour son premier mariage en tant que témoin, il s'était habillé de pied en cap chez le tailleur. Même ses chaussettes étaient assorties.",
    origine: "Cap vient du latin caput, « tête ». Chez Hugo, le jeune étudiant est armé de pied en cap, si bien qu'on ne voit plus que son nez.",
  },
  "Brouhaha": {
    scene: "Dans le brouhaha de la cantine, elle n'a pas entendu son prénom. Il a fallu que son amie lui tape sur l'épaule.",
    origine: "Mot d'origine discutée, peut-être venu d'une formule hébraïque déformée dans les farces du Moyen Âge. Il imite en tout cas le bruit confus des voix.",
  },
  "Se gargariser de": {
    scene: "Depuis son unique but de la saison, il s'en gargarise à chaque repas de famille. Tout le monde connaît l'action par cœur.",
    origine: "Du grec gargarizein, mot qui imite le bruit de l'eau dans la gorge. Se gargariser de ses mots, c'est les faire rouler longuement, avec plaisir.",
  },
  "Glabre": {
    scene: "Après deux ans de barbe, il s'est rasé. Avec son visage glabre, ses propres enfants ne l'ont pas reconnu.",
    origine: "Du latin glaber, « sans poils, lisse ». Chez Hugo, un truand ivre se moque de la mine glabre de son voisin.",
  },
  "Mégissier": {
    scene: "À Millau, la ville du gant, un vieux mégissier lui a montré comment il assouplissait les peaux d'agneau. On aurait dit de la soie.",
    origine: "De mégis, un bain à base d'alun qui sert à préparer les peaux fines. Chez Hugo, les mégissiers font partie des cinq métiers de la vieille Paris.",
  },
  "Baudroyeur": {
    scene: "Chez Hugo, un étudiant ivre récite les cinq métiers de Paris : tanneurs, mégissiers, baudroyeurs, boursiers et sueurs. Personne ne l'écoute.",
    origine: "De baudroi, ancien nom du cuir apprêté pour les baudriers. Le baudroyeur préparait les cuirs des ceintures et des courroies.",
  },
  "Fougueux": {
    scene: "Le cheval était si fougueux que personne n'osait le monter. Une petite fille de douze ans a fini par l'apprivoiser.",
    origine: "De fougue, de l'italien foga, « ardeur, élan ». Ce qui est fougueux est emporté par sa propre énergie.",
  },
  "Aux aguets": {
    scene: "Le chat est resté aux aguets devant le trou de la plinthe toute la soirée. La souris, elle, avait déménagé depuis longtemps.",
    origine: "De l'ancien agait, « guet », de guetter. Chez Hugo, Quasimodo veille aux aguets du haut de la tour, l'œil tour à tour sur la cellule et sur Paris.",
  },
  "Acculé": {
    scene: "Acculé par les questions des journalistes, le ministre a fini par reconnaître qu'il n'avait pas lu le rapport.",
    origine: "De cul, au sens de « fond » : être acculé, c'est être poussé jusqu'au fond, dos au mur. Chez Hugo, Notre-Dame est acculée à la Seine, sans issue.",
  },
  "Mauvaise herbe croît toujours": {
    scene: "« Il a encore grandi, celui-là ! — Mauvaise herbe croît toujours », a répondu sa mère en lui ébouriffant les cheveux.",
    origine: "Proverbe ancien : la mauvaise herbe pousse partout et sans soin. Chez Molière, dans L'Avare, il sert à se moquer gentiment d'un grand enfant.",
  },
  "Répugnance": {
    scene: "Elle avait une telle répugnance pour les araignées qu'elle a dormi sur le canapé plutôt que d'en déloger une de sa chambre.",
    origine: "Du latin repugnare, « combattre contre », de pugna, « combat ». La répugnance, c'est tout le corps qui résiste.",
  },
  "Traverses": {
    scene: "Après bien des traverses, un dossier perdu, une grève, un déménagement, ils ont enfin pu se marier.",
    origine: "De traverser : la traverse est ce qui se met en travers du chemin. Chez Molière, on parle des déplaisirs que causent de pareilles traverses en amour.",
  },
  "Bienséance": {
    scene: "Par bienséance, il a goûté au plat de la belle-mère, qu'il détestait. Il en a même repris, par excès de politesse.",
    origine: "De bien et séant, « qui convient », de seoir. La bienséance est ce qui sied, ce qui convient en société.",
  },
  "Scrupuleux": {
    scene: "Comptable scrupuleux, il a recompté trois fois une erreur de deux centimes. Il l'a trouvée à minuit.",
    origine: "Du latin scrupulus, « petit caillou pointu » : le caillou dans la sandale qui gêne à chaque pas. Le scrupule est une petite gêne de conscience.",
  },
  "Éconduire": {
    scene: "Il a tenté sa chance avec une rose et un poème. Elle l'a éconduit poliment, mais elle a gardé le poème.",
    origine: "De conduire, avec é- : reconduire hors de chez soi. Éconduire, c'est renvoyer quelqu'un, surtout un prétendant.",
  },
  "Désabuser": {
    scene: "Après vingt ans de politique locale, il était désabusé : plus aucune promesse ne lui faisait d'effet.",
    origine: "De abuser, au sens ancien de « tromper ». Désabuser, c'est détromper ; le désabusé a perdu ses illusions.",
  },
  "Coquette": {
    scene: "À quatre-vingt-dix ans, sa grand-mère était toujours coquette : rouge à lèvres et collier de perles, même pour aller à la pharmacie.",
    origine: "De coq : la coquette se pavane comme un coq dans la basse-cour. Chez Molière, le mot désigne la femme qui cherche à plaire.",
  },
  "Aller sur les brisées de": {
    scene: "Chez Molière, Harpagon s'emporte contre son fils : « Tu as l'audace d'aller sur mes brisées ? » Ils aiment la même jeune femme.",
    origine: "Mot de chasse : les brisées sont les branches cassées qui marquent le passage d'une bête. Aller sur les brisées de quelqu'un, c'est chasser sur sa piste.",
  },
  "Déférer": {
    scene: "Par respect pour son grand-père, il a déféré à son avis et vendu la vieille voiture. Il le regrette encore chaque été.",
    origine: "Du latin deferre, « porter vers ». Déférer, c'est céder par respect ; en droit, c'est porter une affaire devant un juge.",
  },
  "En tout bien tout honneur": {
    scene: "« Je t'invite à dîner, en tout bien tout honneur ! » a-t-il précisé en rougissant. Elle a souri et accepté.",
    origine: "Formule ancienne qui garantit des intentions honnêtes. Chez Molière, on l'emploie pour des gens qui s'aiment honnêtement, en vue du mariage.",
  },
  "Jeter son dévolu sur": {
    scene: "Au refuge, elle hésitait entre dix chats. Elle a jeté son dévolu sur le plus vieux, celui que personne ne regardait.",
    origine: "Mot de droit de l'Église : un bénéfice dévolu était une charge vacante qu'on pouvait réclamer. Jeter son dévolu, c'était la revendiquer.",
  },
  "Advenir": {
    scene: "Ils ont réservé le voyage sans savoir si la grève serait finie. Advienne que pourra, a dit sa mère en fermant la valise.",
    origine: "Du latin advenire, « arriver ». Le mot reste dans des formules solennelles : advienne que pourra, quoi qu'il advienne.",
  },
  // Série 40 : oubliés de Notre-Dame de Paris (Hugo)
  "Ais": {
    scene: "Chez Hugo, dans la taverne des truands, l'archidiacre entend craquer les ais de l'escalier de bois. Quelqu'un monte, et il retient son souffle.",
    origine: "Du latin axis, « planche ». Le mot ne s'emploie presque plus, sauf chez les relieurs : les ais sont les planchettes qui servent à presser les livres. Il se prononce « è ».",
  },
  "Hacquebute": {
    scene: "Au musée de l'Armée, une hacquebute de plus d'un mètre repose sur son support. Le guide explique qu'il fallait l'appuyer sur un mur pour tirer, tant elle reculait.",
    origine: "Du néerlandais hakebus, « canon à crochet » : un croc sous le canon permettait de l'accrocher à un rempart. Le mot, transformé, a donné arquebuse.",
  },
  "Hacquebutier": {
    scene: "Chez Hugo, le jour de l'amende honorable, une haie de sergents et de hacquebutiers tient la foule à distance du parvis de Notre-Dame.",
    origine: "De hacquebute, avec le suffixe -ier des métiers. Le hacquebutier est l'ancêtre de l'arquebusier, puis du mousquetaire.",
  },
  // Série 41 : oubliés retrouvés en relisant les notes (Hugo, Molière, Jung)
  "Aberrance": {
    scene: "Payer trois euros pour une bouteille d'eau au cinéma, pour lui c'était une aberrance. Il a quand même acheté du pop-corn.",
    origine: "Du latin aberrare, « s'écarter du chemin ». L'aberrance, comme l'aberration, s'éloigne de la route normale.",
  },
  "Amulette": {
    scene: "Chez Hugo, l'Égyptienne porte toujours sur elle une petite amulette. Elle croit qu'elle l'aidera un jour à retrouver sa mère.",
    origine: "Du latin amuletum, objet qu'on porte pour écarter le mal. On en trouve dans toutes les civilisations, des scarabées égyptiens aux mains de Fatma.",
  },
  "Arceau": {
    scene: "Dans le jardin de sa grand-mère, des roses grimpaient sur des arceaux de fer. En juin, on passait dessous comme dans un tunnel parfumé.",
    origine: "Du latin arcus, « arc ». Chez Hugo, la messe résonne sous les arceaux brumeux de la cathédrale.",
  },
  "Archegaye": {
    scene: "Chez Hugo, la nuit de l'assaut, les truands brandissent des fourches, des faux et des archegayes sous les tours de Notre-Dame.",
    origine: "Variante ancienne de zagaie, la lance légère, mot venu de l'arabe par l'espagnol. Hugo aime ressortir ces vieux noms d'armes.",
  },
  "Attouchement": {
    scene: "Chez Hugo, dans la nuit, l'Égyptienne croit sentir sur ses lèvres un attouchement de feu. Elle se réveille en sursaut.",
    origine: "De toucher. Le mot désigne un contact léger ; il prend souvent un sens intime, ou médical pour les gestes de guérison des anciens rois.",
  },
  "Bigaille": {
    scene: "Chez Hugo, les lanières du fouet sont garnies de pointes acérées, comme des pattes de bigailles. La foule regarde sans pitié.",
    origine: "Mot ancien, employé surtout aux Antilles, pour les moucherons et petits insectes qui piquent. Hugo s'en sert pour une image cruelle.",
  },
  "Ciselure": {
    scene: "Sur la vieille montre de son grand-père, la ciselure du couvercle représentait un cerf. Elle passait des heures à la regarder.",
    origine: "De ciseler, de ciseau. Le ciseleur creuse le métal avec un petit outil tranchant pour y faire naître des motifs.",
  },
  "Cordeau": {
    scene: "Son voisin tond sa pelouse si droit qu'on la dirait tirée au cordeau. Il recommence quand une ligne dévie d'un centimètre.",
    origine: "Petite corde : les jardiniers et les maçons tendent un cordeau entre deux piquets pour tracer droit. D'où « tiré au cordeau », parfaitement aligné.",
  },
  "Cordelier": {
    scene: "Chez Hugo, un étudiant parle d'un cordelier, un moine franciscain reconnaissable à la corde nouée autour de sa taille.",
    origine: "De corde : les franciscains portent une corde à trois nœuds. Pendant la Révolution, le club des Cordeliers se réunissait dans leur ancien couvent.",
  },
  "Défrayer": {
    scene: "Le festival les a défrayés : train, hôtel et repas payés. Ils ont joué gratuitement, mais avec le sourire.",
    origine: "De l'ancien frait, « frais ». Défrayer, c'est prendre les frais en charge ; défrayer la chronique, c'est fournir aux journaux de quoi parler.",
  },
  "Dorloterie": {
    scene: "Chez Hugo, le capitaine est mis fort galamment, avec des touffes de dorloterie, la grande élégance d'alors.",
    origine: "Vieux mot de mercerie : la dorloterie regroupait les petits ornements, rubans et franges. Il est de la famille de dorloter, choyer.",
  },
  "Exutoire": {
    scene: "Après ses journées au bureau, la boxe était son exutoire. Elle tapait dans le sac et rentrait apaisée.",
    origine: "Du latin exuere, « dépouiller, ôter ». En médecine ancienne, un exutoire était une plaie entretenue pour évacuer les humeurs ; au figuré, une soupape.",
  },
  "Feurre": {
    scene: "Dans le vieux Paris, des marchands vendaient le feurre, la paille, pour garnir les lits et nourrir les bêtes.",
    origine: "Mot ancien, d'origine germanique, pour la paille des céréales. Le mot fourrage est de la même famille.",
  },
  "Fredon": {
    scene: "Toute la matinée, un fredon lui trottait dans la tête. Elle ne retrouvait ni le titre ni le chanteur.",
    origine: "Vieux mot qui a donné fredonner, chanter à mi-voix, bouche presque fermée.",
  },
  "Galamment": {
    scene: "Il a galamment cédé sa place dans le bus à une dame âgée, qui l'a remercié en lui donnant un bonbon.",
    origine: "De galant, de l'ancien galer, « s'amuser ». Chez Hugo, le capitaine se croit galant ; il est surtout libertin.",
  },
  "Géhenne": {
    scene: "Pour lui, les embouteillages du lundi matin étaient une véritable géhenne. Il a fini par acheter un vélo.",
    origine: "De l'hébreu Gê-Hinnom, « vallée de Hinnom », près de Jérusalem, où l'on brûlait les ordures. Le nom est devenu celui de l'enfer.",
  },
  "Glaire": {
    scene: "Pour dorer la pâte, la recette disait d'utiliser la glaire de l'œuf. Elle a dû chercher le mot : c'était simplement le blanc.",
    origine: "Du latin populaire claria, de clarus, « clair ». La glaire est le blanc de l'œuf, puis tout liquide visqueux du corps.",
  },
  "Gonnelle": {
    scene: "Chez Hugo, Gringoire préfère sa gonnelle jaune et rouge aux armures des cavaliers. Elle fait moins de bruit en marchant.",
    origine: "De l'ancien gonne, « robe », qui a aussi donné l'anglais gown. La gonnelle était une longue tunique.",
  },
  "Gorrin": {
    scene: "Chez Hugo, Gringoire se console de son costume ridicule : le dieu Apollon lui-même a bien gardé les gorrines chez le roi Admète.",
    origine: "De l'ancien gorre, « truie ». Le gorrin, ou la gorrine, est le jeune cochon. Dans le mythe, Apollon fut berger chez Admète, et Hugo s'amuse à lui donner des cochons.",
  },
  "Gosier": {
    scene: "Après trois heures de concert, il avait le gosier sec. Il a vidé une bouteille d'eau d'un trait.",
    origine: "Mot ancien d'origine gauloise. Chanter à plein gosier, c'est chanter de toute sa voix.",
  },
  "Hardiment": {
    scene: "Le petit garçon s'est hardiment avancé vers le chien du voisin. Le chien s'est couché sur le dos pour avoir des caresses.",
    origine: "De hardi, du francique hardjan, « rendre dur ». Hardiment, c'est avec un cœur endurci contre la peur.",
  },
  "Lapis-lazuli": {
    scene: "Au Louvre, elle a vu un petit scarabée égyptien en lapis-lazuli. Le bleu était si profond qu'on aurait dit une nuit étoilée.",
    origine: "Du latin lapis, « pierre », et lazuli, d'un mot persan pour le bleu, qui a aussi donné azur. Les peintres en tiraient le bleu outremer.",
  },
  "Lestement": {
    scene: "Le chat a sauté lestement sur le rebord de la fenêtre, puis il a regardé tout le monde de haut.",
    origine: "De leste, de l'italien lesto, « agile ». Le mot peut aussi vouloir dire « avec trop de légèreté » : une affaire menée lestement.",
  },
  "Logette": {
    scene: "Chez Hugo, l'Égyptienne vit cachée dans une logette en haut de Notre-Dame. Elle s'habille dans un coin, de peur d'être vue.",
    origine: "Petite loge. Le mot désigne une pièce minuscule, une cellule ou un petit balcon couvert.",
  },
  "Mahomerie": {
    scene: "Dans un vieux récit des croisades, le chroniqueur parle d'une mahomerie pour désigner une mosquée. Le mot surprend aujourd'hui.",
    origine: "Mot du Moyen Âge, formé sur le nom de Mahomet. Il est sorti de l'usage ; on dit mosquée.",
  },
  "Matrulle": {
    scene: "Chez Hugo, le capitaine n'a pas un sou pour payer la chambre, et la matrulle exige d'être payée d'avance.",
    origine: "Mot d'argot ancien, que Hugo reprend. La matrulle tient un bouge où l'on loue des chambres pour des rendez-vous.",
  },
  "Messire": {
    scene: "Dans le film de chevaliers, l'écuyer s'incline : « Messire, votre cheval est prêt. » Les enfants l'ont répété toute la soirée.",
    origine: "De mes, « mon », et sire. On le donnait aux seigneurs et aux personnes de rang ; il est resté dans les romans de chevalerie.",
  },
  "Monceau": {
    scene: "Sur son bureau, un monceau de copies attendait d'être corrigé. Il a décidé de commencer par un café.",
    origine: "Du latin populaire monticellus, « petite montagne ». Le parc Monceau, à Paris, garde ce vieux mot.",
  },
  "Nénie": {
    scene: "Dans l'Antiquité romaine, des pleureuses chantaient des nénies derrière le cortège funèbre.",
    origine: "Du latin nenia, chant de deuil. En latin, le mot voulait aussi dire chanson enfantine, bagatelle.",
  },
  "Oratoire": {
    scene: "Au concours d'éloquence, son talent oratoire a fait lever toute la salle. Pourtant, une heure avant, il tremblait dans les toilettes.",
    origine: "Du latin orare, « parler, prier ». D'où les deux sens : l'art de l'orateur, et la petite chapelle où l'on prie.",
  },
  "Pandare": {
    scene: "Dans une vieille comédie, le valet joue les pandares : il porte les billets doux et arrange les rendez-vous secrets.",
    origine: "De Pandaros, personnage de la légende de Troie qui favorise les amours de sa nièce. À ne pas confondre avec pendard, l'injure de Molière, qu'on entend presque pareil.",
  },
  "Papiste": {
    scene: "Dans le roman sur les guerres de Religion, les protestants traitent leurs voisins de papistes, et les catholiques répondent par huguenots.",
    origine: "De pape. Le mot a été lancé par les protestants au XVIe siècle pour se moquer des catholiques, fidèles au pape.",
  },
  "Peinard": {
    scene: "Dimanche, il est resté peinard sur son canapé, téléphone éteint, avec une série et un plaid.",
    origine: "Mot d'argot du XIXe siècle, sans doute formé sur peine : celui qui évite la peine. On écrit peinard ou pénard.",
  },
  "Pentamètre": {
    scene: "En cours de latin, le professeur a scandé un pentamètre en tapant sur la table. Toute la classe a tapé avec lui.",
    origine: "Du grec pente, « cinq », et metron, « mesure ». Chez les Grecs et les Latins, il allait souvent par deux avec l'hexamètre.",
  },
  "Hexamètre": {
    scene: "Elle a appris que l'Odyssée était écrite en hexamètres, et s'est amusée à compter les pieds sur la première phrase. Elle s'est perdue au troisième.",
    origine: "Du grec hex, « six », et metron, « mesure ». C'est le grand vers de l'épopée antique, chez Homère comme chez Virgile.",
  },
  "Piteusement": {
    scene: "Après avoir promis une victoire facile, l'équipe a piteusement perdu cinq à zéro. Personne n'a osé parler dans le vestiaire.",
    origine: "De piteux, de pitié : qui fait pitié. Chez Hugo, Gringoire avoue piteusement que son costume est un prodigieux accoutrement.",
  },
  "Prévôtal": {
    scene: "Dans le roman historique, le voleur est jugé par la cour prévôtale, une justice rapide et sans appel.",
    origine: "De prévôt, du latin praepositus, « placé devant ». Le prévôt était un officier de justice ; une cour prévôtale jugeait sans délai.",
  },
  "Promulguer": {
    scene: "Le président a promulgué la loi un vendredi soir. Dès lundi, tout le monde en parlait au café.",
    origine: "Du latin promulgare, « afficher, faire connaître ». Une loi votée n'entre en vigueur qu'une fois promulguée. Jung parle du pape qui promulgua un dogme.",
  },
  "Pugnalade": {
    scene: "Chez Hugo, l'étudiant Jehan minimise ses bagarres : quelques méchantes gifles et pugnalades distribuées en bonne guerre.",
    origine: "De l'italien pugnalata, « coup de poignard », de pugnale, « poignard ». Le mot a vécu en français au XVIe siècle, puis il a disparu.",
  },
  "Quenaille": {
    scene: "Chez Hugo, le capitaine se soucie bien peu de cet amas de quenailles massé sur la place. Il ne regarde que sa fiancée.",
    origine: "Forme ancienne et populaire de canaille, de l'italien canaglia, « troupe de chiens ».",
  },
  "Radotage": {
    scene: "« Encore tes radotages sur la guerre d'Algérie, papy ! » Puis tout le monde s'est tu pour écouter la suite.",
    origine: "De radoter, mot d'origine discutée : parler sans suite, comme quelqu'un qui retombe en enfance.",
  },
  "Rouage": {
    scene: "Après dix ans au ministère, elle connaissait tous les rouages de l'administration. Elle savait à quelle porte frapper.",
    origine: "De roue : un rouage est une roue dentée d'un mécanisme. Au figuré, chaque personne ou service qui fait tourner une organisation.",
  },
  "Sépulcral": {
    scene: "Dans la vieille maison, une voix sépulcrale a répondu « entrez ». C'était le grand-père, enrhumé.",
    origine: "De sépulcre, du latin sepulcrum, « tombeau ». Chez Hugo, les évêques de marbre sont agenouillés sur les pierres sépulcrales du chœur.",
  },
  "Suif": {
    scene: "Dans la maison de ses arrière-grands-parents, on s'éclairait avec des chandelles de suif. L'odeur, disait-on, était terrible.",
    origine: "Du latin sebum, « graisse », qui a aussi donné sébum. Maupassant a appelé l'héroïne d'une célèbre nouvelle Boule de suif.",
  },
  "Taillis": {
    scene: "Le lièvre a disparu dans le taillis. Le chien a aboyé, mais n'a pas osé y entrer.",
    origine: "De tailler : on coupe les arbres, et les rejets repoussent en buissons serrés. Chez Hugo, une haie de soldats forme un taillis de piques.",
  },
  "Torchis": {
    scene: "Ils ont acheté une vieille maison normande à colombages. Pour réparer les murs en torchis, le maçon a mélangé de la terre, de la paille et de l'eau.",
    origine: "De torche, au sens ancien de « poignée de paille tordue ». On garnissait les murs de ces torches enduites de terre.",
  },
  "Truage": {
    scene: "Chez Hugo, le capitaine fouille ses poches : il n'a pas un sou pour acquitter le truage du galetas.",
    origine: "De l'ancien treu, « tribut », du latin tributum : un droit, une redevance à payer. Hugo l'emploie pour le prix de la chambre.",
  },
  "Unicorne": {
    scene: "Chez Hugo, l'étudiant ivre jure qu'il est plus cornu qu'un unicorne. Il ne sait plus très bien ce qu'il dit.",
    origine: "Du latin unicornis, « à une seule corne ». L'anglais a gardé unicorn ; le français a préféré licorne.",
  },
  "Onzain": {
    scene: "Chez Hugo, l'étudiant Jehan supplie son frère : il voudrait de quoi aller boire, quelques onzains, et un laquais pour se promener.",
    origine: "D'onze : une pièce valant onze deniers. En poésie, un onzain est une strophe de onze vers.",
  },
  "Ventru": {
    scene: "Le notaire ventru de la vieille photo était son arrière-grand-père. Personne dans la famille n'avait hérité de son appétit.",
    origine: "De ventre. Chez Hugo, quelqu'un veut être ventru comme un pape.",
  },
  "Vrille": {
    scene: "Quand son équipe a perdu en finale, son oncle est parti en vrille : il a juré qu'il ne regarderait plus jamais de football. Il était devant le match suivant.",
    origine: "Du latin viticula, « petite vigne » : la vrille est la tige en spirale par laquelle la vigne s'accroche. L'outil et l'avion en vrille tournent pareil.",
  },
  "Égrugeoir": {
    scene: "Dans la cuisine de sa grand-mère, un petit égrugeoir en bois servait à écraser le gros sel. Elle le lui a donné en souvenir.",
    origine: "D'égruger, « réduire en grains », de gruger, « broyer ». Gruger quelqu'un, c'est à l'origine le croquer, le dépouiller.",
  },
  "Vilotière": {
    scene: "Chez Hugo, l'étudiant ivre lève son verre à la vilotière du pont. Le mot est vieux, le sens assez clair.",
    origine: "Vieux mot, sans doute de la famille de ville : la femme qui court la ville. Hugo puise dans le vocabulaire du Moyen Âge.",
  },
  "Végéter": {
    scene: "Il végétait depuis deux ans dans un poste sans avenir. Un matin, il a posé sa démission et s'est inscrit en cuisine.",
    origine: "Du latin vegetare, « animer, faire croître ». Végéter, c'est vivre comme une plante : on pousse, mais on ne bouge pas.",
  },
  "Voracité": {
    scene: "Le chiot a englouti sa gamelle avec une telle voracité qu'il a fini avec la tête dedans.",
    origine: "Du latin vorax, de vorare, « dévorer ». La voracité, c'est l'appétit sans limite, pour la nourriture ou pour le pouvoir.",
  },
  "Boullaye": {
    scene: "Chez Hugo, les sergents du guet frayent un passage dans la foule à grands coups de boullayes.",
    origine: "Mot ancien que Hugo emploie pour une verge ou un bâton, peut-être de la même famille que bouleau, dont on faisait les verges.",
  },
  // Série 42 : note du 2026-12-17 (Notre-Dame de Paris, Hugo ; 1984, Orwell ; expressions)
  "Palindrome": {
    scene: "Sa fille a découvert que « kayak » se lit dans les deux sens. Toute la soirée, la famille a cherché des palindromes. Le grand-père a gagné avec « Ésope reste ici et se repose ».",
    origine: "Du grec palin, « en arrière », et dromos, « course » : le mot fait la course à reculons et arrive au même endroit.",
  },
  "À dessein": {
    scene: "Elle avait laissé à dessein le livre ouvert sur la table, à la page de la bague de fiançailles. Il n'a rien remarqué pendant trois semaines.",
    origine: "De dessein, « projet, intention », de la même famille que dessin : on trace d'abord ce qu'on veut faire.",
  },
  "Chefaillon": {
    scene: "Promu responsable d'équipe depuis une semaine, il chronométrait déjà les pauses café. Tout le service l'avait surnommé le chefaillon.",
    origine: "De chef, avec le suffixe -aillon qui rapetisse et rabaisse, comme dans moinillon ou écrivaillon.",
  },
  "Prospect": {
    scene: "Le commercial avait trois prospects à rappeler avant midi. Le premier lui a raccroché au nez, le deuxième a signé.",
    origine: "De l'anglais prospect, « perspective, espoir », lui-même du latin prospectus, « vue en avant ». Le prospect est un client qu'on a en vue.",
  },
  "Alambiqué": {
    scene: "Pour expliquer son retard, il a raconté une histoire si alambiquée, avec un chien, un voisin et une panne de clés, que tout le monde a compris qu'il avait dormi.",
    origine: "De l'alambic, l'appareil à distiller aux tuyaux tordus. Une pensée alambiquée passe par trop de détours.",
  },
  "Suzerain": {
    scene: "En cours d'histoire, le professeur a dessiné la pyramide féodale : le roi tout en haut, le suzerain de ses vassaux, qui étaient eux-mêmes suzerains d'autres seigneurs.",
    origine: "De l'ancien sus, « au-dessus », formé comme souverain. Chez Hugo, les seigneurs de Paris ne reconnaissent que de nom l'autorité suzeraine du roi.",
  },
  "Coësre": {
    scene: "Chez Hugo, le roi des truands monte sur le parapet et se proclame grand coësre, prince de l'argot, avant de sommer l'évêque de rendre la fille.",
    origine: "Mot de l'argot ancien, que Hugo reprend des vieux livres sur les gueux. Le grand Coësre était le roi de la Cour des miracles.",
  },
  "Hutin": {
    scene: "Chez Hugo, le roi des truands lance ses hommes contre la porte de Notre-Dame : « À la besogne, les hutins ! »",
    origine: "Vieux mot pour querelleur, batailleur. Le roi Louis X a gardé ce surnom dans l'histoire : Louis le Hutin.",
  },
  "Voussure": {
    scene: "Au portail de la cathédrale, chaque voussure était peuplée de petits anges et de saints. Le guide a passé un quart d'heure sur une seule.",
    origine: "De vousser, « courber en voûte », du latin volvere, « rouler ». Chez Hugo, les truands s'abritent sous les profondes voussures du portail.",
  },
  "Circonvoisin": {
    scene: "La fête du village a attiré toutes les communes circonvoisines. Il y avait plus de monde que d'habitants.",
    origine: "Du latin circum, « autour », et vicinus, « voisin ». Chez Hugo, l'assaut réveille les paisibles habitants des maisons circonvoisines.",
  },
  "Argotier": {
    scene: "Chez Hugo, les argotiers se lancent à l'assaut de Notre-Dame, puis regardent la poutre tombée du ciel sans comprendre.",
    origine: "D'argot, qui désignait d'abord la corporation des gueux et des voleurs, avant de désigner leur langue. L'argotier est le membre de ce royaume.",
  },
  "Ébranler": {
    scene: "Le témoignage de la vieille dame a ébranlé les certitudes du jury. Pour la première fois, ils ont douté.",
    origine: "De branler, « remuer, osciller ». Chez Hugo, les truands frappent la porte de Notre-Dame pour l'ébranler, et elle résonne comme un tambour.",
  },
  "Tocsin": {
    scene: "Dans le roman, le tocsin sonne au clocher du village : la guerre est déclarée. Les paysans laissent leurs faux au milieu des champs.",
    origine: "De l'ancien provençal tocasenh, « frappe la cloche ». Chez Hugo, Quasimodo veut sonner le tocsin, mais n'en a pas le temps.",
  },
  "Chevrotine": {
    scene: "Dans le western, le shérif charge son fusil de chevrotines. Le bandit comprend qu'il vaut mieux se rendre.",
    origine: "De chevrotin, « petit chevreuil » : ce gros plomb servait à chasser le chevreuil.",
  },
  "Éborgner": {
    scene: "En taillant la haie sans lunettes, il a failli s'éborgner avec une branche. Depuis, il porte des lunettes de protection.",
    origine: "De borgne. Chez Hugo, les truands éborgnent les saints de pierre du portail à coups de flèches.",
  },
  "Bauge": {
    scene: "En forêt, le guide leur a montré une bauge : une cuvette de boue où un sanglier venait de se rouler. L'odeur était encore forte.",
    origine: "Mot ancien, qui désigne aussi un mélange de terre et de paille pour bâtir. Chez Hugo, les bandits s'acharnent comme une meute qui force un sanglier dans sa bauge.",
  },
  "Ciboire": {
    scene: "Au musée d'art sacré, un ciboire en or ciselé brillait sous sa vitrine. Le gardien a dit qu'il datait du XIIIe siècle.",
    origine: "Du grec kibôrion, le fruit d'un nénuphar d'Égypte, dont on faisait des coupes. Comme tabernacle, c'est aussi un juron au Québec.",
  },
  "Tabernacle": {
    scene: "Son cousin de Montréal s'est cogné le pied contre la table et a crié « Tabarnak ! ». Il a fallu lui expliquer que c'était un juron très fort.",
    origine: "Du latin tabernaculum, « tente ». Dans la Bible, c'est la tente qui abritait l'Arche d'alliance ; dans l'église, la petite armoire de l'autel.",
  },
  "Bosseler": {
    scene: "La grêle a bosselé toute la carrosserie de sa voiture neuve. On aurait dit une balle de golf.",
    origine: "De bosse. Chez Hugo, les châsses, ciboires et reliquaires bosselaient les autels d'une croûte d'or.",
  },
  "Cagou": {
    scene: "Chez Hugo, au moment du pillage, cagoux, malingreux et archisuppôts pensent bien plus aux trésors de Notre-Dame qu'à délivrer l'Égyptienne.",
    origine: "Mot de l'argot ancien des gueux, repris par Hugo dans sa liste des grades de la Cour des miracles. Le cagou était un des grades de cette hiérarchie.",
  },
  "Archisuppôt": {
    scene: "Chez Hugo, les archisuppôts du royaume d'argot marchent avec les autres truands vers Notre-Dame, la torche à la main.",
    origine: "D'archi-, « au-dessus », et suppôt, « partisan, serviteur ». Dans l'argot ancien, les archisuppôts étaient des dignitaires savants parmi les gueux.",
  },
  "Gargouille": {
    scene: "Sous l'orage, les gargouilles de la cathédrale crachaient l'eau à plusieurs mètres du mur. Les touristes couraient pour ne pas être douchés.",
    origine: "De gargouiller, mot qui imite le bruit de l'eau dans la gorge. Chez Hugo, les gargouilles déversent sur les truands du plomb fondu.",
  },
  "Poterne": {
    scene: "Pendant la visite du château, le guide a montré la poterne : une petite porte cachée par où l'on faisait sortir les messagers pendant les sièges.",
    origine: "Du bas latin posterula, « porte de derrière ». Chez Hugo, l'étudiant Jehan court vers une poterne qu'il croit sans défense.",
  },
  "Cimier": {
    scene: "Chez Hugo, l'étudiant Jehan, enferraillé de la tête aux pieds, porte un cimier hérissé de dix becs de fer. On ne voit plus que son nez.",
    origine: "De cime : le cimier est l'ornement à la cime du casque. Les chevaliers s'y faisaient reconnaître de loin.",
  },
  "Empenné": {
    scene: "Au stand de tir à l'arc, l'enfant a choisi une flèche empennée de plumes rouges. Elle a planté sa flèche à côté de la cible.",
    origine: "De penne, « plume ». L'empennage d'une flèche, comme celui d'un avion, la stabilise en vol.",
  },
  "Novlangue": {
    scene: "Quand l'entreprise a annoncé un « plan de sauvegarde de l'emploi » pour licencier deux cents personnes, un syndicaliste a dénoncé une novlangue digne d'Orwell.",
    origine: "Inventé par George Orwell dans 1984 (1949) : une langue où l'on supprime des mots pour supprimer les idées. Dans la traduction de 2018, on dit néoparler.",
  },
  "Big Brother": {
    scene: "Avec une caméra à chaque coin de rue, son grand-père disait que Big Brother était arrivé. Puis il a sorti son téléphone pour filmer les pigeons.",
    origine: "Dans 1984 d'Orwell, des affiches partout proclament que Big Brother vous regarde. L'expression désigne toute surveillance de masse, et a donné son nom à une émission de téléréalité.",
  },
  "Télécran": {
    scene: "Dans 1984 d'Orwell, Winston se place dans le seul coin de sa chambre que le télécran ne voit pas, pour écrire son journal en cachette.",
    origine: "De télé- et écran. L'appareil imaginé par Orwell montre la propagande et regarde en même temps celui qui le regarde.",
  },
  "Doublepensée": {
    scene: "Dans 1984 d'Orwell, le Parti affirme que la guerre, c'est la paix. Grâce à la doublepensée, les citoyens le croient sans voir la contradiction.",
    origine: "Traduction de doublethink, inventé par Orwell : tenir pour vraies deux idées contraires, et oublier qu'on les a choisies.",
  },
  "Crimepensée": {
    scene: "Dans 1984 d'Orwell, il suffit d'un regard de travers pour être accusé de crimepensée. Winston le sait, et il écrit quand même.",
    origine: "Traduction de thoughtcrime, inventé par Orwell. La nouvelle traduction de 1984 dit mentocrime, et la police qui le traque devient la Mentopolice.",
  },
  "Sous-fifre": {
    scene: "Il a passé dix ans comme sous-fifre dans un grand cabinet. Aujourd'hui, il dirige le sien, et il apporte lui-même les cafés.",
    origine: "De sous- et fifre, petite flûte des fanfares militaires, ou celui qui en joue. Le sous-fifre est tout en bas de l'échelle.",
  },
  "Délictueux": {
    scene: "L'avocat a rappelé qu'écrire un message méchant n'est pas forcément délictueux. Le menacer de mort, si.",
    origine: "Du latin delictum, « faute », de delinquere, « manquer à son devoir », qui a aussi donné délinquant.",
  },
  "Déflagration": {
    scene: "La déflagration a soufflé toutes les vitres de la rue. Par chance, l'usine était vide ce dimanche-là.",
    origine: "Du latin deflagrare, « être détruit par le feu », de flagrare, « brûler », comme flagrant, « brûlant, évident ».",
  },
  "Rectitude": {
    scene: "Juge pendant quarante ans, il était connu pour sa rectitude : même son meilleur ami n'a jamais obtenu de faveur.",
    origine: "Du latin rectus, « droit ». La rectitude, c'est la ligne droite, en géométrie comme en morale.",
  },
  "Philologue": {
    scene: "Le philologue a passé dix ans sur un seul manuscrit médiéval, pour retrouver le texte d'origine sous les erreurs des copistes.",
    origine: "Du grec philos, « qui aime », et logos, « parole ». Le philologue aime les mots au point d'étudier leur histoire dans les textes.",
  },
  "Kyrielle": {
    scene: "À peine rentré de vacances, il a trouvé une kyrielle de mails urgents. Il a fermé l'ordinateur et ouvert sa valise.",
    origine: "Du grec Kyrie eleison, « Seigneur, prends pitié », la prière qu'on répète dans les litanies. Une kyrielle est donc une longue suite répétée.",
  },
  "Perdurer": {
    scene: "La tradition de la galette des rois perdure dans sa famille depuis cinq générations. Le grand-père triche toujours pour la fève.",
    origine: "Du latin perdurare, « durer jusqu'au bout ». Le mot était vieilli, puis il est revenu à la mode.",
  },
  "Logorrhée": {
    scene: "Après trois cafés, son collègue entrait dans une logorrhée sans fin. Elle mettait ses écouteurs, même sans musique.",
    origine: "Du grec logos, « parole », et rhein, « couler ». Le mot vient de la médecine, pour un flot de paroles qu'on ne peut pas arrêter.",
  },
  "Dégoiser": {
    scene: "Son oncle a dégoisé toute la soirée sur la politique, sans laisser personne placer un mot.",
    origine: "De gosier : dégoiser, c'était d'abord pour les oiseaux chanter à plein gosier. Pour les humains, c'est parler trop, et souvent mal.",
  },
  "Sans vergogne": {
    scene: "Il a doublé toute la file d'attente sans vergogne, puis il a demandé un ticket. La guichetière l'a renvoyé au bout.",
    origine: "Du latin verecundia, « pudeur, retenue ». Le mot vergogne ne s'emploie presque plus que dans cette expression.",
  },
  "Bécasse": {
    scene: "En forêt, une bécasse s'est envolée sous leurs pieds. Le chien est resté figé de surprise.",
    origine: "De bec : l'oiseau a un bec très long. Son vol maladroit lui a valu un sens moqueur, injuste pour l'oiseau.",
  },
  "Déviance": {
    scene: "Dans 1984 d'Orwell, on ne peut reprocher à Syme la moindre déviance : il hait les hérétiques avec un zèle de tous les instants. Cela ne le sauvera pas.",
    origine: "De dévier, du latin deviare, « sortir du chemin », de via, « route ». Le mot vient de la sociologie américaine (deviance).",
  },
  "Imbécillité": {
    scene: "Dans 1984 d'Orwell, Winston pense que la seule protection, c'est une forme d'imbécillité salvatrice : ne pas comprendre, pour ne pas douter.",
    origine: "Du latin imbecillus, « faible, sans appui », peut-être de baculum, « bâton ». Attention : imbécile prend un l, imbécillité deux.",
  },
  "S'empâter": {
    scene: "Depuis qu'il travaillait à la pâtisserie, il commençait à s'empâter. Il a pris un abonnement à la piscine.",
    origine: "De pâte : le visage ou la silhouette perdent leurs lignes nettes, comme une pâte qui s'étale.",
  },
  "Bouffarde": {
    scene: "Dans 1984 d'Orwell, un vieux tire de sa poche une bouffarde infecte. Le tabac est aussi mauvais que tout le reste.",
    origine: "De bouffer, au sens ancien de « souffler, gonfler les joues ». La bouffarde crache de grosses bouffées.",
  },
  "Catéchiser": {
    scene: "À chaque repas de famille, son beau-frère essayait de le catéchiser sur les vertus du jeûne. Il reprenait du dessert pour toute réponse.",
    origine: "Du grec katêkhein, « faire résonner aux oreilles », puis « instruire de vive voix ». Chez Orwell, on écoute avec l'ennui solennel du catéchisé.",
  },
  "Mirobolant": {
    scene: "L'annonce promettait un salaire mirobolant pour deux heures de travail par semaine. Elle a tout de suite senti l'arnaque.",
    origine: "Formé par plaisanterie sur myrobolan, un fruit exotique qu'on vendait autrefois comme remède miracle.",
  },
  "Rancœur": {
    scene: "Vingt ans après, il gardait encore de la rancœur contre le professeur qui l'avait humilié devant la classe.",
    origine: "Du latin rancor, « goût rance », qui a donné rancune. La rancœur, c'est un souvenir qui a tourné, comme un beurre rance.",
  },
  "Flouer": {
    scene: "Après avoir acheté une montre de luxe sur un marché, il a compris qu'il avait été floué : elle s'est arrêtée le lendemain.",
    origine: "Mot d'argot du XIXe siècle, d'origine discutée. Chez Orwell, on a le sentiment d'avoir été floué d'un droit.",
  },
  "Contrefait": {
    scene: "Les douaniers ont saisi un camion entier de sacs contrefaits. Les logos étaient presque parfaits, sauf une lettre.",
    origine: "Du latin contrafacere, « imiter ». Le mot a aussi pris le sens de difforme : un corps contrefait semble une mauvaise copie.",
  },
  "Cloporte": {
    scene: "En soulevant le pot de fleurs, elle a découvert une colonie de cloportes qui se sont enfuis dans tous les sens.",
    origine: "D'origine discutée : peut-être clos et porte, parce qu'on le trouve sous les portes. Chez Orwell, le genre cloporte prolifère dans les ministères.",
  },
  "Sous l'égide de": {
    scene: "Le festival se déroule sous l'égide de l'Unesco. Le maire l'a répété trois fois dans son discours.",
    origine: "Du grec aigis, le bouclier de Zeus et d'Athéna, couvert d'une peau de chèvre. Être sous l'égide de quelqu'un, c'est être sous son bouclier.",
  },
  "Chenapan": {
    scene: "« Quel chenapan ! » a dit la voisine en voyant son fils grimpé dans le cerisier, la bouche pleine de cerises volées.",
    origine: "De l'allemand Schnapphahn, « voleur de grand chemin ». Dans 1984 d'Orwell, la voisine dit de ses enfants : des chenapans, mais du vif-argent.",
  },
  "Vif-argent": {
    scene: "Sa petite sœur était du vif-argent : elle grimpait, sautait, courait, et ne s'arrêtait que pour dormir.",
    origine: "Du latin argentum vivum, « argent vivant » : le mercure, liquide et brillant, qui roule dans tous les sens.",
  },
  "Cornet acoustique": {
    scene: "Dans un vieux film, la grand-tante portait un cornet acoustique à son oreille et répondait toujours à côté de la question.",
    origine: "Du grec akouein, « entendre ». Avant les appareils auditifs, ce cornet concentrait les sons. Chez Orwell, des enfants s'en servent pour espionner par les serrures.",
  },
  "Obturateur": {
    scene: "Sur son vieil appareil photo, il adorait le petit bruit sec de l'obturateur. Clic : le moment était gardé.",
    origine: "Du latin obturare, « boucher ». L'obturateur bouche l'objectif et ne s'ouvre qu'une fraction de seconde.",
  },
  "Censément": {
    scene: "Le restaurant était censément le meilleur de la ville. Ils ont attendu une heure pour une salade tiède.",
    origine: "De censé, du latin censere, « estimer, juger ». Ce qui est censément vrai est seulement jugé vrai.",
  },
  "Ad hoc": {
    scene: "Pour organiser la fête de fin d'année, l'école a créé un comité ad hoc. Il s'est dissous le lendemain du spectacle.",
    origine: "Locution latine qui veut dire « pour cela ». Une solution ad hoc est faite pour ce cas précis, et pas pour les autres.",
  },
  "Subrepticement": {
    scene: "Pendant le discours du directeur, elle a subrepticement sorti son téléphone sous la table pour voir le score du match.",
    origine: "Du latin subripere, « dérober en dessous ». Ce qui se fait subrepticement se glisse par en dessous, sans être vu.",
  },
  "Aquilin": {
    scene: "Sur la vieille pièce romaine, l'empereur avait un nez aquilin et un air sévère. Son grand-père prétendait lui ressembler.",
    origine: "Du latin aquila, « aigle ». Le nez aquilin est busqué comme un bec d'aigle.",
  },
  "Gauchir": {
    scene: "Avec l'humidité, la porte du cellier avait gauchi : elle ne fermait plus. Dans 1984, le Parti cherche à gauchir l'instinct sexuel.",
    origine: "De l'ancien guenchir, « faire un détour », croisé avec gauche au sens de « tordu, maladroit ».",
  },
  "Seriner": {
    scene: "Sa mère lui a seriné pendant des années de dire merci. Aujourd'hui, c'est lui qui le serine à ses enfants.",
    origine: "De serin, le petit oiseau : on lui apprenait des airs avec une serinette, une boîte à musique qu'on lui jouait encore et encore.",
  },
  "S'ébrouer": {
    scene: "En sortant du lac, le chien s'est ébroué juste à côté des serviettes. Tout le pique-nique a été arrosé.",
    origine: "D'un ancien mot pour l'écume ou le bouillon. Chez Orwell, les prolétaires n'auraient qu'à s'ébrouer comme un cheval qui chasse les mouches pour renverser le Parti.",
  },
  "Joug": {
    scene: "Dans le documentaire, le pays avait vécu quarante ans sous le joug d'un dictateur. Les anciens n'osaient toujours pas parler devant les caméras.",
    origine: "Du latin jugum, la pièce de bois qui attelle deux bœufs. Les Romains faisaient passer les vaincus sous un joug pour les humilier.",
  },
  "Haut-de-forme": {
    scene: "Le magicien a sorti un lapin de son haut-de-forme. Puis un deuxième. Le troisième a refusé de sortir.",
    origine: "Chapeau à haute forme, à la mode au XIXe siècle. Chez Orwell, le Parti le montre comme le chapeau des capitalistes d'autrefois.",
  },
  "Chat à neuf queues": {
    scene: "Dans le roman de pirates, le capitaine menace le mousse du chat à neuf queues. L'équipage entier retient son souffle.",
    origine: "Traduction de l'anglais cat-o'-nine-tails : un fouet à neuf lanières nouées, dont les marques ressemblaient à des griffures de chat.",
  },
  "Droit de cuissage": {
    scene: "Le procès a fait scandale : le directeur se croyait tout permis avec ses employées, comme s'il avait un droit de cuissage.",
    origine: "Au Moyen Âge, ce prétendu droit permettait au seigneur de passer la nuit de noces avec la mariée. Les historiens pensent qu'il s'agit surtout d'une légende. Dans 1984, le Parti l'utilise pour noircir le passé.",
  },
  "Morosité": {
    scene: "Après trois semaines de pluie, une morosité générale s'était installée au bureau. Une boîte de chocolats a suffi à la chasser.",
    origine: "Du latin morosus, « maussade, difficile », de mos, moris, « humeur, caractère ».",
  },
  "Traîner la savate": {
    scene: "Après sa faillite, il a traîné la savate pendant deux ans, de petits boulots en canapés d'amis. Aujourd'hui, il a relancé son entreprise.",
    origine: "La savate est une vieille chaussure usée. Traîner la savate, c'est marcher sans force, dans la misère.",
  },
  "Rafistoler": {
    scene: "Son grand-père a rafistolé la vieille radio avec du scotch et un trombone. Elle marche encore.",
    origine: "De l'ancien afistoler, « tromper, arranger », sans doute de l'italien fistola, « flûte ». Rafistoler, c'est réparer à la va-vite.",
  },
  "Tentaculaire": {
    scene: "Vue d'avion, Mexico semblait tentaculaire : la ville s'étendait jusqu'à l'horizon, dans toutes les directions.",
    origine: "De tentacule, du latin tentare, « tâter ». Une ville tentaculaire étend ses bras comme une pieuvre.",
  },
  "Réfutable": {
    scene: "Selon le philosophe Karl Popper, une théorie scientifique doit être réfutable : on doit pouvoir imaginer une expérience qui la contredirait.",
    origine: "Du latin refutare, « repousser ». Chez Orwell, Winston a tenu un jour dans ses mains la preuve concrète d'une falsification.",
  },
  "Sinécure": {
    scene: "Son poste au conseil d'administration était une sinécure : quatre réunions par an et un gros chèque. Ce n'est pas une sinécure, dit-on aussi d'un travail épuisant.",
    origine: "Du latin sine cura, « sans souci ». À l'origine, un bénéfice d'Église sans charge d'âmes, donc sans travail.",
  },
  "Défection": {
    scene: "La défection de trois joueurs la veille du match a obligé l'entraîneur à faire jouer les remplaçants. Ils ont gagné.",
    origine: "Du latin deficere, « faire défaut, abandonner ». Chez Orwell, les anciens héros du Parti publient des articles sur les causes de leur défection.",
  },
  "Resucée": {
    scene: "Le nouveau film de super-héros n'était qu'une resucée des trois précédents. Elle s'est endormie au milieu.",
    origine: "De resucer, « sucer de nouveau » : ce qu'on ressert a déjà été goûté.",
  },
  "Couturé": {
    scene: "Le vieux marin avait les mains couturées de cicatrices. Chacune avait son histoire, et il les racontait toutes.",
    origine: "De couture : les cicatrices ressemblent à des coutures sur la peau. Chez Orwell, un ancien héros du Parti a le visage bouffi et couturé.",
  },
  "Déprécier": {
    scene: "Sa voiture neuve s'est dépréciée de vingt pour cent dès qu'elle est sortie du garage.",
    origine: "Du latin depretiare, de pretium, « prix ». Déprécier, c'est faire baisser le prix, puis l'estime.",
  },
  "Inculquer": {
    scene: "Son grand-père lui a inculqué le goût de la lecture en lui laissant des livres sur sa table de nuit, sans rien dire.",
    origine: "Du latin inculcare, « fouler avec le talon », de calx, « talon ». Inculquer, c'est enfoncer une idée à force d'insister.",
  },
  "Infléchir": {
    scene: "Les manifestations ont fini par infléchir la position du gouvernement : la réforme a été repoussée d'un an.",
    origine: "Du latin inflectere, « courber ». Chez Orwell, il ne suffit pas d'infléchir les propos de Big Brother : il faut les réécrire entièrement.",
  },
  // Série 43 : note du 2026-12-17 (débat, expressions, langue courante)
  "La rançon de la gloire": {
    scene: "Depuis que sa vidéo a fait un million de vues, il ne peut plus acheter son pain sans qu'on le filme. C'est la rançon de la gloire, lui dit sa mère.",
    origine: "La rançon était la somme payée pour libérer un prisonnier. La gloire aussi se paie, par la perte de tranquillité.",
  },
  "Persuader ou convaincre": {
    scene: "Au débat, elle a dit à son adversaire : « N'essaie pas de me persuader avec ta voix tremblante, essaie de me convaincre avec des chiffres. »",
    origine: "Convaincre vient du latin vincere, « vaincre » : on gagne par la preuve. Persuader vient de suadere, « conseiller » : on gagne par le sentiment. Les philosophes distinguent ces deux chemins depuis l'Antiquité.",
  },
  "Zététique": {
    scene: "Le youtubeur zététicien a testé le pendule d'un voyant en double aveugle. Le pendule n'a rien trouvé, le voyant a parlé de mauvaises ondes.",
    origine: "Du grec zêtein, « chercher ». Le mot a été remis à l'honneur en France dans les années 1980 pour l'art du doute méthodique. Les zététiciens rappellent eux-mêmes que personne n'est sans biais.",
  },
  "Biais cognitif": {
    scene: "Il ne lisait que les articles qui lui donnaient raison. Son amie lui a expliqué le biais de confirmation ; il a trouvé un article qui disait que ça n'existait pas.",
    origine: "Biais vient d'un mot qui veut dire « oblique » : le raisonnement part de travers. Les psychologues Kahneman et Tversky ont étudié ces erreurs à partir des années 1970.",
  },
  "En rogne": {
    scene: "Quand il a vu la rayure sur sa voiture, il était en rogne pour la journée. Le soir, il a découvert que c'était un vieux bout de scotch.",
    origine: "De rogne, ancien mot pour la gale : ce qui démange donne de l'humeur. Être en rogne, c'est être irrité.",
  },
  "Avoir pour vocation de": {
    scene: "« Cette réunion n'a pas pour vocation de juger qui que ce soit », a dit la directrice. Tout le monde a regardé le comptable.",
    origine: "Du latin vocatio, « appel », de vocare, « appeler ». La vocation est d'abord un appel de Dieu, puis ce à quoi une chose est destinée.",
  },
  "Se reposer sur ses lauriers": {
    scene: "Champion régional l'an dernier, il s'est reposé sur ses lauriers. Cette année, il a été éliminé au premier tour.",
    origine: "Dans l'Antiquité, on couronnait de laurier les vainqueurs des jeux et les généraux triomphants. Les lauriers sont la gloire acquise.",
  },
  "Palpable": {
    scene: "Dans le vestiaire avant la finale, la tension était palpable. Personne ne parlait, même pas le joueur qui ne se tait jamais.",
    origine: "Du latin palpare, « toucher doucement », qui a aussi donné palper. Ce qui est palpable se sent presque sous les doigts.",
  },
  "Complexe d'infériorité": {
    scene: "Il parlait fort et se vantait sans arrêt. Sa sœur disait que c'était pour cacher un complexe d'infériorité qui datait de l'école.",
    origine: "Notion du psychologue autrichien Alfred Adler, au début du XXe siècle : on compense un sentiment de faiblesse par des efforts, parfois excessifs.",
  },
  "Dégoter": {
    scene: "Elle a dégoté un fauteuil des années cinquante dans une brocante, pour dix euros. Il trône maintenant dans son salon.",
    origine: "Sans doute d'un ancien jeu où l'on visait un but appelé le go : dégoter, c'était l'atteindre. Le mot a pris le sens de trouver ce qu'on cherchait.",
  },
  "Mirettes": {
    scene: "Devant le feu d'artifice du 14 juillet, les enfants en avaient plein les mirettes.",
    origine: "De mirer, « regarder », du latin mirari, « s'étonner », comme miroir et admirer. Familier, souvent dans « c'est bon pour les mirettes ».",
  },
  "Disparité": {
    scene: "L'étude montrait de fortes disparités entre les régions : dans certaines, il fallait attendre six mois pour un ophtalmologue.",
    origine: "Du latin disparitas, de dispar, « inégal », de par, « pareil ». La disparité, c'est ce qui n'est pas pareil.",
  },
  "Pergola": {
    scene: "Sous la pergola couverte de glycine, ils ont déjeuné tout l'été. Les abeilles ne les ont jamais dérangés.",
    origine: "De l'italien pergola, « treille », du latin pergula. On écrit pergola ; « pergolade » n'existe pas.",
  },
  "Régalien": {
    scene: "Le débat portait sur les missions régaliennes : police, justice, armée. Le candidat a promis de tout renforcer sans augmenter les impôts.",
    origine: "Du latin regalis, « royal ». Les droits régaliens étaient ceux du roi ; aujourd'hui, ceux que l'État ne délègue pas.",
  },
  "Perpétuer": {
    scene: "En apprenant le patois à ses petits-enfants, la grand-mère voulait perpétuer la langue de son village.",
    origine: "Du latin perpetuus, « continu, sans interruption ». Perpétuer, c'est faire durer sans fin.",
  },
  "Itératif": {
    scene: "Le programme fonctionnait par boucles itératives : il recommençait le calcul jusqu'à ce que le résultat soit assez précis.",
    origine: "Du latin iterare, « recommencer », de iterum, « de nouveau ». En grammaire, un verbe itératif exprime une action répétée, comme picorer.",
  },
  "Retomber dans ses travers": {
    scene: "Après un mois sans écran le soir, il est vite retombé dans ses travers : séries jusqu'à deux heures du matin.",
    origine: "Travers, c'est ce qui est de biais, pas droit. Les travers d'une personne sont ses petits défauts, ce qui la fait aller de travers.",
  },
  "Pédoncule": {
    scene: "En cueillant les cerises, le jardinier lui a appris à garder le pédoncule : elles se conservent mieux avec leur queue.",
    origine: "Du latin pedunculus, « petit pied ». Le pédoncule est le petit pied qui rattache la fleur ou le fruit à la plante.",
  },
  "Réticule": {
    scene: "Dans le roman du XIXe siècle, la marquise sort un mouchoir brodé de son réticule. Le lecteur d'aujourd'hui pense à un sac à main.",
    origine: "Du latin reticulum, « petit filet » : les premiers étaient en filet. Le réticule d'une lunette de tir est un petit quadrillage, un filet de fils fins.",
  },
  "Pustule": {
    scene: "Avec la varicelle, son petit frère était couvert de pustules. Leur mère lui avait mis des moufles pour qu'il ne se gratte pas.",
    origine: "Du latin pustula, de la même famille que pus. Au figuré, ancien et littéraire : une plaie, une chose répugnante.",
  },
  "Implorer": {
    scene: "Le chien a imploré un morceau de poulet avec ses plus grands yeux. La règle de la maison a duré trois secondes.",
    origine: "Du latin implorare, « supplier en pleurant », de plorare, « pleurer ». Implorer, c'est demander avec des larmes.",
  },
  "Chapeauter": {
    scene: "Le projet est chapeauté par une directrice venue de Lyon. Elle a réorganisé l'équipe dès la première semaine.",
    origine: "De chapeau : celui qui chapeaute coiffe les autres, il est au-dessus. Le mot est familier mais très courant dans le monde du travail.",
  },
  "Permafrost": {
    scene: "En Sibérie, le permafrost dégèle avec le réchauffement : des routes s'effondrent et de vieux mammouths sortent de terre.",
    origine: "De l'anglais permanent frost, « gel permanent ». En français, on dit aussi pergélisol.",
  },
  "Vilipender": {
    scene: "Vilipendé sur les réseaux pendant une semaine, l'arbitre a fini par recevoir des excuses : la vidéo lui donnait raison.",
    origine: "Du latin vilipendere, de vilis, « sans valeur », et pendere, « peser » : peser quelqu'un comme une chose de peu de prix.",
  },
  "Le bras en écharpe": {
    scene: "Après sa chute de vélo, il est revenu au bureau le bras en écharpe. Tout le monde a voulu signer le plâtre.",
    origine: "L'écharpe était d'abord une bande de tissu portée en bandoulière. On y glisse le bras blessé pour le soutenir.",
  },
  "Pipelette": {
    scene: "Sa voisine était une vraie pipelette : un simple bonjour durait vingt minutes. Il passait par l'escalier de service.",
    origine: "Du nom de Pipelet, concierge bavard dans Les Mystères de Paris d'Eugène Sue (1842). La concierge pipelette est devenue un type.",
  },
  "Les langues se délient": {
    scene: "Après le deuxième verre au repas de mariage, les langues se sont déliées : on a appris qui avait cassé le vase de mamie en 1998.",
    origine: "Délier, c'est défaire un lien. Une langue déliée n'est plus retenue par la prudence ou la timidité.",
  },
  "Prendre au mot": {
    scene: "« Si tu gagnes, je fais la vaisselle pendant un mois », avait-il dit en riant. Elle l'a pris au mot, et elle a gagné.",
    origine: "On s'appuie sur le mot prononcé, même lancé à la légère, et on en exige l'exécution.",
  },
  "Se délecter": {
    scene: "Il s'est délecté de ce plat de son enfance, les yeux fermés, en silence. Sa grand-mère souriait sans rien dire.",
    origine: "Du latin delectare, « charmer », qui a aussi donné délice et délectable.",
  },
  "Épiphénoménisme": {
    scene: "En cours de philosophie, le professeur a présenté l'épiphénoménisme : la conscience serait comme la fumée d'une locomotive, produite par la machine, sans la faire avancer.",
    origine: "D'épiphénomène, du grec epi, « par-dessus », et phainomenon, « ce qui apparaît ». Le biologiste Thomas Huxley a défendu cette idée au XIXe siècle.",
  },
  "Se gripper": {
    scene: "Sans huile depuis des années, le vieux vélo s'était grippé : la chaîne refusait de tourner. Au figuré, l'économie aussi peut se gripper.",
    origine: "De gripper, « saisir », d'origine germanique, comme griffe. Les pièces se saisissent l'une l'autre et ne glissent plus.",
  },
  "Acidulé": {
    scene: "Dans la boulangerie de son enfance, il achetait des bonbons acidulés au citron qui piquaient la langue. Il en a retrouvé trente ans plus tard.",
    origine: "Du latin acidulus, « aigrelet », diminutif de acidus, « acide ».",
  },
  // Série 44 : note du 2026-12-17 (Notre-Dame de Paris, Hugo ; 1984, Orwell ; expressions)
  "Estrangement": {
    scene: "Après sa rupture, elle ressentait un drôle d'estrangement : soulagée que ce soit fini, et triste de perdre la relation qu'ils auraient pu avoir.",
    origine: "De l'anglais estrangement, de l'ancien français estrangier, « rendre étranger ». En français, on dit plutôt éloignement ou distanciation ; le mot circule surtout en psychologie.",
  },
  "Réduit": {
    scene: "Chez Hugo, le roi Louis XI se tient dans un petit réduit rond, tapissé de nattes, au sommet de la Bastille. Il y compte ses dépenses à la chandelle.",
    origine: "Du latin reductus, « retiré à l'écart ». Le réduit est un lieu où l'on se retire ; à la guerre, c'était le dernier refuge d'une forteresse.",
  },
  "Fil d'archal": {
    scene: "Chez Hugo, la fenêtre du réduit royal est treillissée de fils d'archal et de barreaux de fer. Rien ne passe, pas même un moineau.",
    origine: "Archal vient du grec oreikhalkos, « cuivre de montagne », le laiton. Le mot ne survit plus que dans cette expression.",
  },
  "Ouvré": {
    scene: "Le délai de livraison était de cinq jours ouvrés. Commandé le jeudi, le colis est arrivé le jeudi suivant, à cause du week-end.",
    origine: "De l'ancien ouvrer, « travailler », du latin operare, qui a aussi donné ouvrier et œuvre. Un jour ouvré est travaillé ; un jour ouvrable pourrait l'être.",
  },
  "Cordouan": {
    scene: "Chez Hugo, le siège royal est en cuir de Cordouan vermeil, garni de franges de soie et de mille clous d'or.",
    origine: "De Cordoue, en Espagne, célèbre pour ses cuirs fins. Les artisans qui le travaillaient s'appelaient cordouaniers, devenu cordonniers.",
  },
  "Gallemard": {
    scene: "Chez Hugo, sur la table du roi, il y a un gallemard taché d'encre, quelques parchemins et un hanap d'argent ciselé.",
    origine: "Vieux mot pour l'étui où l'on rangeait plumes et encre. Hugo le reprend au vocabulaire du XVe siècle.",
  },
  "Hanap": {
    scene: "Chez Hugo, Louis XI trempe ses lèvres dans un hanap d'argent tout en se plaignant du prix de chaque chose.",
    origine: "Du francique hnapp, « écuelle ». Le hanap, grand vase à boire, passait de main en main dans les festins.",
  },
  "Cramoisi": {
    scene: "Pris en flagrant délit de mensonge, il est devenu cramoisi jusqu'aux oreilles.",
    origine: "De l'arabe qirmizi, tiré du kermès, un petit insecte dont on tirait une teinture rouge. Carmin vient de la même source.",
  },
  "Futaine": {
    scene: "Chez Hugo, le personnage le plus puissant de la pièce porte un méchant surtout de futaine, comme un bourgeois avare. C'est le roi.",
    origine: "Du latin médiéval fustaneum, peut-être d'après Fostat, quartier du Caire où l'on tissait cette étoffe.",
  },
  "Calotte": {
    scene: "Le vieux professeur portait toujours une calotte de velours noir. Les élèves pariaient sur ce qu'il cachait dessous.",
    origine: "Peut-être de cale, ancien bonnet. Une calotte, c'est aussi la partie supérieure d'une sphère : la calotte glaciaire. Et en familier, une gifle sur le haut de la tête.",
  },
  "Maître queux": {
    scene: "Pour le réveillon, son oncle s'est autoproclamé maître queux. Il a brûlé la dinde et sauvé la soirée avec des pâtes.",
    origine: "Du latin coquus, « cuisinier ». Le queux tenait la cuisine des grands seigneurs ; le mot survit avec humour.",
  },
  "Hâteur": {
    scene: "Chez Hugo, Louis XI se fait lire ses dépenses de cuisine : un hâteur, un potager, un saucier, un queux. Il les trouve tous trop chers.",
    origine: "Du vieux mot haste, « broche à rôtir », du latin hasta, « lance ». Le hâteur veillait à la broche.",
  },
  "Galopin": {
    scene: "Les deux galopins avaient sonné chez tous les voisins avant de s'enfuir en riant. Ils se sont fait attraper à la dernière porte.",
    origine: "De galoper. Le galopin était le petit garçon qui courait faire les commissions ; chez Hugo, les galopins de cuisine coûtent huit livres.",
  },
  "Mugot": {
    scene: "Chez Hugo, Louis XI s'inquiète : tous les mugots du Louvre fondront à un tel feu de dépense.",
    origine: "Forme ancienne de magot, le trésor caché. Hugo emploie la vieille forme pour mettre le roi dans son temps.",
  },
  "Chambellan": {
    scene: "Dans le film historique, le chambellan annonce chaque visiteur en frappant le sol avec son bâton.",
    origine: "Du francique kamerling, « homme de la chambre ». Le grand chambellan était un des premiers officiers de la couronne.",
  },
  "Sénéchal": {
    scene: "Chez Hugo, le roi grogne que le grand chambellan et le grand sénéchal ne valent pas le moindre valet.",
    origine: "Du francique siniskalk, « le plus vieux serviteur ». Le sénéchal a d'abord géré la maison du roi, puis rendu la justice dans le Sud de la France.",
  },
  "Setier": {
    scene: "Dans les comptes du Moyen Âge, on paie en setiers d'orge et de blé, comme on paierait aujourd'hui en euros.",
    origine: "Du latin sextarius, « sixième » d'une autre mesure. Sa valeur changeait d'une région à l'autre.",
  },
  "Écorcherie": {
    scene: "Chez Hugo, un pauvre maraud piéton est enverrouillé dans la logette de l'écorcherie, en attendant la potence.",
    origine: "D'écorcher, ôter la peau, du latin excorticare, « enlever l'écorce ». L'écorcherie était à l'écart de la ville, à cause de l'odeur.",
  },
  "Apparoir": {
    scene: "Dans le jugement, le juge a écrit : « Il appert des témoignages que le prévenu était absent. » L'avocat a dû traduire à son client.",
    origine: "Du latin apparere, « apparaître ». Le verbe ne vit plus qu'à l'infinitif et dans « il appert », chez les juristes.",
  },
  "Drument": {
    scene: "Chez Hugo, la cage royale est si drument treillissée de barreaux que le roi lui-même s'étonne de tant de fer.",
    origine: "De dru, « épais, serré », mot d'origine gauloise. On dit encore que la pluie tombe dru.",
  },
  "Sablière": {
    scene: "En rénovant la maison, le charpentier a découvert que la sablière était rongée par les termites. Tout le toit reposait dessus.",
    origine: "Sans doute de sable : la poutre reposait sur un lit de sable ou de mortier. La sablière, carrière de sable, a le même mot pour une autre raison.",
  },
  "Équarrir": {
    scene: "Le charpentier a équarri le tronc à la hache, jusqu'à en faire une poutre bien carrée. Il en a fallu une journée.",
    origine: "Du latin populaire exquadrare, « rendre carré », de quadrus. L'équarrisseur, lui, dépèce les animaux morts, en les découpant en quartiers.",
  },
  "Intelligible": {
    scene: "Le notaire a relu le contrat à voix haute, puis l'a réexpliqué de façon intelligible. Là, tout le monde a compris.",
    origine: "Du latin intelligibilis, de intellegere, « comprendre ». Chez Hugo, on n'entend du roi que quelques lambeaux peu intelligibles.",
  },
  "Quérimonie": {
    scene: "Chez Hugo, le roi lit des plaintes et quérimonies contre ses garnisons de Picardie, qui pillent les paysans.",
    origine: "Du latin querimonia, « plainte », de queri, « se plaindre », qui a aussi donné querelle. Le mot appartenait à la langue des chancelleries.",
  },
  "Voulge": {
    scene: "Chez Hugo, le roi s'indigne : les soldats forcent les manants à coups de bâton ou de voulge à aller chercher du vin.",
    origine: "Mot d'origine gauloise. La voulge était une lame large fixée au bout d'un long manche ; les voulgiers la portaient.",
  },
  "Émotion (sens ancien)": {
    scene: "Chez Hugo, le compère annonce au roi qu'il y a une émotion de manants dans Paris. Il ne parle pas de sentiments : c'est une émeute.",
    origine: "D'émouvoir, « mettre en mouvement ». Autrefois, une émotion populaire était une foule en mouvement ; émeute vient de la même famille.",
  },
  "Voyer": {
    scene: "Chez Hugo, les truands refusent de reconnaître le bailli ni comme justicier ni comme voyer. Louis XI, lui, n'aime pas ces petits seigneurs.",
    origine: "Du latin vicarius, « remplaçant », croisé avec voie. Le voyer veillait sur les chemins ; on dit encore agent voyer.",
  },
  "Haut justicier": {
    scene: "Chez Hugo, le bailli est haut, moyen et bas justicier. Le roi trouve qu'il y a trop de monde pour rendre la justice dans Paris.",
    origine: "La haute justice jugeait les crimes de sang et pouvait condamner à mort ; la basse justice, les petits litiges. Les seigneurs se disputaient ces droits.",
  },
  "Tout beau !": {
    scene: "« Tout beau, tout beau ! » disait le vieux chasseur à son chien trop excité. Chez Hugo, Louis XI le dit au bailli absent, avec une ironie glaçante.",
    origine: "Formule de chasse pour calmer les chiens. Elle a servi ensuite à calmer les personnes.",
  },
  "Traînard": {
    scene: "Le guide attendait toujours le même traînard au bout de chaque sentier. Il prenait des photos de chaque fleur.",
    origine: "De traîner. Chez Hugo, le guet a saisi deux traînards de la bande de truands.",
  },
  "Pléthore": {
    scene: "Il y avait une pléthore de candidats pour le poste : cinq cents dossiers pour une seule place.",
    origine: "Du grec plêthôrê, « plénitude ». En médecine ancienne, la pléthore était un excès de sang ou d'humeurs.",
  },
  "Depuis des lustres": {
    scene: "« On ne s'est pas vus depuis des lustres ! » s'est exclamée sa cousine. Cela faisait deux semaines.",
    origine: "Du latin lustrum, période de cinq ans à Rome, terminée par une cérémonie de purification. Rien à voir avec le lustre du plafond.",
  },
  "Brimborion": {
    scene: "Sur les étagères du brocanteur s'entassaient des brimborions : broches, boutons, petites boîtes. Elle est repartie avec un dé à coudre.",
    origine: "Sans doute une déformation du latin breviarium, « bréviaire » : les prières marmonnées étaient vues comme des choses sans valeur.",
  },
  "Ragaillardi": {
    scene: "Après une sieste et un café, il est revenu ragaillardi. Il a fini le rapport en une heure.",
    origine: "De gaillard, « vigoureux, joyeux ». Chez Orwell, le brocanteur paraît nettement ragaillardi par les dollars.",
  },
  "Âtre": {
    scene: "L'hiver, toute la famille se retrouvait autour de l'âtre. Le grand-père racontait les mêmes histoires, et personne ne s'en lassait.",
    origine: "Du latin populaire astracum, « pavage », du grec. L'âtre était la dalle de pierre où brûlait le feu.",
  },
  "Fronton": {
    scene: "Sur le fronton de la mairie, on lit « Liberté, Égalité, Fraternité ». Au Pays basque, le fronton est aussi le mur contre lequel on joue à la pelote.",
    origine: "De l'italien frontone, « grand front ». Le fronton est le front de l'édifice.",
  },
  "Laps de temps": {
    scene: "Dans un laps de temps très court, il a perdu son téléphone, ses clés et son ticket de métro. Puis il a tout retrouvé dans la même poche.",
    origine: "Du latin lapsus, « glissement, écoulement ». Le temps glisse. Le mot lapsus, l'erreur de langage, a la même origine.",
  },
  "Se liquéfier": {
    scene: "Devant le jury, elle s'est sentie se liquéfier : plus de mots, plus de voix. Puis elle a respiré et tout est revenu.",
    origine: "Du latin liquefacere, « rendre liquide ». Chez Orwell, au moment du danger, les entrailles de Winston se liquéfient.",
  },
  "Tétanisé": {
    scene: "Face au chien qui grognait, le petit garçon est resté tétanisé. Le chien a fini par remuer la queue.",
    origine: "De tétanos, du grec tetanos, « tension ». La maladie contracte les muscles ; la peur aussi.",
  },
  "Cousu de fil blanc": {
    scene: "Son excuse était cousue de fil blanc : une panne d'ascenseur… dans un immeuble sans ascenseur.",
    origine: "En couture, le fil blanc sert à faufiler, à assembler provisoirement. Sur un tissu sombre, il se voit tout de suite.",
  },
  "Intempestif": {
    scene: "Ses appels intempestifs à trois heures du matin ont fini par lasser tous ses amis.",
    origine: "Du latin intempestivus, « hors de saison », de tempus, « temps ». Ce qui est intempestif arrive au mauvais moment.",
  },
  "Ingurgiter": {
    scene: "Le jour de l'examen, il a ingurgité trois cafés en dix minutes. Il a répondu à toutes les questions en tremblant.",
    origine: "Du latin ingurgitare, « engouffrer », de gurges, « gouffre ». On avale comme dans un gouffre.",
  },
  "Claironnant": {
    scene: "Chez Orwell, une femme à la voix claironnante beugle un chant patriotique sous la fenêtre de Winston, qui n'arrive plus à penser.",
    origine: "De clairon, de clair : l'instrument au son éclatant qui sonne le réveil des soldats. Claironner, c'est annoncer à grand bruit.",
  },
  "Inertie": {
    scene: "Dans le bus qui freine, les passagers sont projetés en avant : c'est l'inertie. Au bureau, l'inertie, c'est le dossier qui ne bouge pas depuis un an.",
    origine: "Du latin inertia, « inaction », de iners, « sans art, sans activité ». Newton en a fait une loi de la physique.",
  },
  "Imminence": {
    scene: "Face à l'imminence de l'orage, les vacanciers ont plié leurs serviettes en courant. La première goutte est tombée sur le parasol.",
    origine: "Du latin imminere, « menacer, être suspendu au-dessus ». Ce qui est imminent est juste au-dessus de nous.",
  },
  "Prémonition": {
    scene: "La veille de l'accident, elle avait eu une prémonition et refusé de prendre la voiture. Depuis, sa famille l'écoute.",
    origine: "Du latin praemonere, « avertir d'avance ». La prémonition avertit avant que la chose n'arrive.",
  },
  "Finasserie": {
    scene: "Pas de finasseries avec moi, a dit la juge : répondez simplement oui ou non.",
    origine: "De finasser, de fin, « rusé ». La finasserie est une finesse un peu trop maligne, et souvent inutile.",
  },
  "Verbiage": {
    scene: "Le discours durait une heure, mais derrière le verbiage, il n'y avait qu'une seule idée : augmenter les tarifs.",
    origine: "De l'ancien verbier, « gazouiller », peut-être d'origine germanique. Chez Orwell, un collègue abreuve Winston de son verbiage sur la semaine de la Haine.",
  },
  "Réitérer": {
    scene: "L'arbitre a réitéré son avertissement. Au troisième, il a sorti le carton rouge.",
    origine: "Du latin reiterare, de iterum, « de nouveau ». Chez Orwell, les accusés réitèrent leurs aveux pour servir de leçon.",
  },
  "Strate": {
    scene: "Sur la falaise, on voyait les strates de roche comme les couches d'un gâteau. Chaque couche correspondait à des milliers d'années.",
    origine: "Du latin stratum, « couverture, ce qui est étendu ». Chez Orwell, un document retrouvé est comme un fossile dans une strate où on ne l'attendait pas.",
  },
  "Mainmise": {
    scene: "Les petits libraires dénoncent la mainmise des grandes plateformes sur la vente de livres.",
    origine: "De main et mettre : mettre la main sur quelque chose. En droit féodal, c'était la saisie d'un bien par le seigneur.",
  },
  "Énième": {
    scene: "Pour la énième fois, il a oublié ses clés. Ses voisins en ont désormais un double.",
    origine: "De la lettre n, qui désigne en mathématiques un nombre quelconque. Le énième, c'est le n-ième : on a arrêté de compter.",
  },
  "Tacitement": {
    scene: "Personne ne l'avait décidé, mais tacitement, c'était toujours le dernier arrivé qui faisait le café.",
    origine: "Du latin tacitus, « silencieux », de tacere, « se taire ». Un accord tacite est conclu sans paroles.",
  },
  "Torréfier": {
    scene: "Chez Orwell, une odeur de café torréfié s'échappe d'une rue : du vrai café, introuvable depuis des années.",
    origine: "Du latin torrefacere, « dessécher, griller », de torrere, « brûler », qui a aussi donné torride.",
  },
  "Excentricité": {
    scene: "Son excentricité ? Venir au bureau avec un chapeau différent chaque jour de l'année. Personne n'a jamais vu deux fois le même.",
    origine: "Du latin médiéval excentricus, « hors du centre ». Chez Orwell, l'individualisme et l'excentricité sont des crimes.",
  },
  "Déglingué": {
    scene: "Sa vieille voiture était complètement déglinguée : la portière tenait avec une ficelle. Elle a pourtant fait le tour de l'Espagne.",
    origine: "Peut-être de l'ancien déclinquer, « disjoindre le bordage d'un navire ». Le bateau se défait, comme la voiture.",
  },
  "Dépenaillé": {
    scene: "Chez Orwell, des créatures courbées, pieds nus et dépenaillées, traînent dans les rues des quartiers prolétaires.",
    origine: "De l'ancien penaille, « tas de haillons ». Être dépenaillé, c'est être en guenilles.",
  },
  "Reluquer": {
    scene: "Au restaurant, son petit frère reluquait son dessert depuis le début du repas. Elle lui en a donné la moitié.",
    origine: "De luquer, « regarder », mot picard et wallon, sans doute du néerlandais, proche de l'anglais to look. Le mot est familier, souvent avec une nuance de convoitise.",
  },
  "Jacasser": {
    scene: "Dans la cour, deux pies jacassaient sur le toit. En bas, deux voisines faisaient pareil.",
    origine: "De jacasse, nom populaire de la pie. On a prêté à l'oiseau la manie de parler sans arrêt.",
  },
  "Altercation": {
    scene: "Une altercation a éclaté à la caisse pour une place dans la file. Le vigile a calmé tout le monde avec une blague.",
    origine: "Du latin altercatio, « débat, dispute », de alter, « l'autre » : on se renvoie la parole l'un à l'autre.",
  },
  "Lorgner": {
    scene: "Depuis des mois, il lorgnait la nouvelle console dans la vitrine. Il a économisé jusqu'à l'été.",
    origine: "De l'ancien lorgne, « louche ». La lorgnette et le lorgnon servaient à regarder discrètement au théâtre.",
  },
  "Belliqueux": {
    scene: "Le petit chien avait un air belliqueux : il aboyait contre tous les chiens trois fois plus gros que lui.",
    origine: "Du latin bellicosus, de bellum, « guerre ». Chez Orwell, un ivrogne réclame sa pinte d'un air belliqueux.",
  },
  "B.a.-ba": {
    scene: "Avant de cuisiner pour vingt personnes, il a dû apprendre le b.a.-ba : couper un oignon sans pleurer.",
    origine: "On épelait autrefois les syllabes à l'école : b, a, ba. On écrit b.a.-ba, et on le prononce « béaba ».",
  },
  "Saillant": {
    scene: "Le fait saillant de la réunion : le patron a annoncé un jour de congé supplémentaire. Le reste, personne ne s'en souvient.",
    origine: "De saillir, « jaillir, dépasser », du latin salire, « sauter ». Chez Orwell, la pomme d'Adam saillante du vieil homme tressaute quand il boit.",
  },
  "Sans passer par quatre chemins": {
    scene: "Sans passer par quatre chemins, elle lui a dit qu'elle démissionnait. Il a mis une minute à comprendre.",
    origine: "Les quatre chemins sont les détours d'un carrefour. Ne pas passer par quatre chemins, c'est aller tout droit au but.",
  },
  "Régate": {
    scene: "Chez Orwell, le vieil homme se souvient d'un soir de régates sur la Tamise, il y a cinquante ans, où il a bousculé un jeune bourgeois.",
    origine: "Du vénitien regata, course de gondoles sur le Grand Canal. Le mot est devenu international.",
  },
  "Raffut": {
    scene: "Les voisins ont fait un tel raffut toute la nuit qu'au matin, il est allé frapper. Ils fêtaient un bébé : il a accepté le gâteau.",
    origine: "De l'ancien raffuter, « gronder, faire du tapage », mot d'origine régionale.",
  },
  "Souffrir le martyre": {
    scene: "Avec sa rage de dents, il a souffert le martyre tout le week-end. Le dentiste l'a soulagé en dix minutes.",
    origine: "Le martyre (avec un e) est la souffrance ; le martyr (sans e), celui qui la subit. Du grec martus, « témoin » : le martyr témoigne de sa foi jusqu'à la mort.",
  },
  "Par-dessus le marché": {
    scene: "Il a raté son train, et par-dessus le marché, il a oublié son parapluie. Il est arrivé trempé à l'entretien.",
    origine: "À l'origine, ce qu'on donne en plus du marché conclu, en supplément de la vente. Le sens s'est élargi à tout ce qui vient s'ajouter.",
  },
  "Avachi": {
    scene: "Avachi sur le canapé, il regardait la télé sans la voir. Son chat, lui, avait l'air beaucoup plus énergique.",
    origine: "D'un mot francique qui voulait dire « amollir ». Rien à voir avec la vache, contrairement à ce qu'on croit souvent. Chez Orwell, un fauteuil profond et avachi attend devant l'âtre.",
  },
  // Série 45 : note du 2026-12-18 (Notre-Dame de Paris, Hugo ; 1984, Orwell ; expressions)
  "À la rigueur": {
    scene: "« Tu veux du thé ? — Non merci… enfin, à la rigueur, s'il reste du gâteau avec. »",
    origine: "Rigueur vient du latin rigor, « raideur ». À la rigueur, c'est en s'en tenant strictement à la limite : au pire, si on n'a vraiment pas mieux.",
  },
  "Coursive": {
    scene: "Sur le ferry, il a arpenté les coursives toute la nuit, incapable de dormir avec la houle.",
    origine: "De l'italien corsia, « passage », de correre, « courir ». À bord, c'est le couloir où l'on court d'un bout à l'autre du navire.",
  },
  "Roulement à billes": {
    scene: "Les roues de son vieux skate grinçaient : il a suffi de changer les roulements à billes pour qu'il file à nouveau.",
    origine: "Les petites billes d'acier roulent au lieu de frotter. L'idée est ancienne, mais elle s'est répandue avec la bicyclette au XIXe siècle.",
  },
  "Gravats": {
    scene: "Après les travaux, il restait une montagne de gravats dans la cour. Il a fallu trois allers-retours à la déchetterie.",
    origine: "Sans doute de grève, le terrain de sable et de cailloux. Les gravats sont les petits débris de pierre et de plâtre.",
  },
  "Diatomique": {
    scene: "En cours de chimie, la prof a expliqué que l'air qu'on respire est fait de molécules diatomiques : O2 et N2, deux atomes collés ensemble.",
    origine: "Du grec di-, « deux », et de atome, du grec atomos, « qu'on ne peut couper ».",
  },
  "Dithyrambique": {
    scene: "La critique était si dithyrambique qu'il s'est méfié. Au cinéma, il a trouvé le film simplement correct.",
    origine: "Le dithyrambe était, en Grèce antique, un chant enthousiaste en l'honneur de Dionysos. Le mot a gardé l'idée d'éloge exalté.",
  },
  "Inconscient collectif": {
    scene: "Pourquoi le serpent, le héros ou la mère reviennent-ils dans les mythes du monde entier ? Pour Jung, ils viennent de l'inconscient collectif, un fonds commun à tous les humains.",
    origine: "Notion forgée par Carl Gustav Jung au début du XXe siècle. Elle prolonge l'inconscient personnel de Freud avec des images partagées : les archétypes.",
  },
  "Naphtaline": {
    scene: "La boutique de son grand-oncle sentait la naphtaline et était un vrai capharnaüm : des manteaux de 1960 côtoyaient des lampes cassées.",
    origine: "De naphte, un pétrole léger, mot venu du persan par le grec. Les boules de naphtaline chassaient les mites des armoires ; on dit d'une idée vieillotte qu'elle sent la naphtaline.",
  },
  "Capharnaüm": {
    scene: "Sa chambre était un capharnaüm : il fallait enjamber trois piles de livres pour atteindre le lit.",
    origine: "Du nom de Capharnaüm, ville de Galilée où, selon les Évangiles, Jésus attirait des foules nombreuses et mêlées. Le lieu est devenu le symbole d'un grand bazar.",
  },
  "Occis": {
    scene: "« Le dragon est occis ! » a crié le petit frère en terrassant le chat en peluche avec une cuillère en bois.",
    origine: "Participe d'occire, du latin occidere, « tuer ». Le verbe est vieilli et ne s'emploie plus que par plaisanterie.",
  },
  "Pléonasme": {
    scene: "« Un mort-vivant, c'est un oxymore ; un mort occis, c'est un pléonasme. » Le prof de français était ravi de son exemple.",
    origine: "Du grec pleonasmos, « surabondance ». Parfois voulu pour insister (« je l'ai vu de mes yeux »), souvent une maladresse (« monter en haut »).",
  },
  "Ostensiblement": {
    scene: "Au dîner, elle a ostensiblement regardé sa montre pendant qu'il racontait ses vacances pour la troisième fois.",
    origine: "Du latin ostendere, « montrer ». Ce qui est ostensible est fait pour être vu ; l'ostensoir, à l'église, sert à montrer l'hostie.",
  },
  "Alvéolé": {
    scene: "Le pain de campagne était bien alvéolé, plein de trous réguliers : la marque d'une bonne pâte.",
    origine: "Du latin alveolus, « petite auge », diminutif d'alveus. Les alvéoles sont les cellules de cire des abeilles, mais aussi les petits sacs d'air des poumons.",
  },
  "Rance": {
    scene: "Le beurre oublié au fond du placard était rance. Une seule odeur a suffi à le jeter.",
    origine: "Du latin rancidus, « qui sent le moisi ». Au figuré, une idée rance est vieillie et aigrie.",
  },
  "Qui vole un œuf vole un bœuf": {
    scene: "« Ce n'est qu'un bonbon ! » protestait le petit. Sa grand-mère a répondu : « Qui vole un œuf vole un bœuf. »",
    origine: "Proverbe ancien qui joue sur la rime œuf-bœuf : celui qui commence par un petit larcin finira par en commettre de grands. On le déforme souvent : il s'agit bien d'un œuf, pas d'un âne.",
  },
  "Une once de": {
    scene: "Il n'y avait pas une once de bon sens dans son plan : partir en randonnée en tongs, sans eau, en plein mois d'août.",
    origine: "L'once, du latin uncia, « douzième partie », était une petite unité de poids, autour de 30 grammes. Elle sert encore pour l'or et en pays anglophones.",
  },
  "Sodome et Gomorrhe": {
    scene: "En découvrant l'appartement après la fête, sa mère a soupiré : « C'est Sodome et Gomorrhe, ici ! »",
    origine: "Dans la Genèse, ces deux villes sont détruites par une pluie de feu pour leurs vices. Leurs noms évoquent la débauche et le châtiment.",
  },
  "Éteignoir": {
    scene: "Chez Hugo, la tête mal faite du pauvre truand est comparée à un éteignoir : l'intelligence y est aussi à l'aise que la lumière sous le petit cône de métal.",
    origine: "D'éteindre. Le petit cône éteignait les bougies sans souffler. Au figuré, un éteignoir est une personne qui tue la joie ou les idées.",
  },
  "Méprise": {
    scene: "Chez Hugo, le pauvre poète arrêté avec les truands supplie : « Non, sire, il y a méprise ! » Le roi ne l'écoute pas.",
    origine: "De l'ancien se méprendre, « se tromper », de prendre : prendre une chose pour une autre.",
  },
  "Bise": {
    scene: "Chez Hugo, le poète rappelle au roi la fable : les bouffées violentes de la bise ne font pas quitter son manteau au passant, le soleil y parvient.",
    origine: "Mot d'origine germanique pour le vent du nord. La bise qu'on se fait sur la joue vient d'un autre mot, baiser.",
  },
  "Avocasserie": {
    scene: "Chez Hugo, le poète se plaint : l'avocasserie prend tout le grain et ne laisse que la paille aux autres métiers savants.",
    origine: "D'avocat, avec un suffixe péjoratif comme dans paperasserie. Le mot moque les avocats et leurs chicanes.",
  },
  "Barboter": {
    scene: "Les canetons barbotaient dans la mare. Pendant ce temps, un petit malin leur barbotait leur pain.",
    origine: "Peut-être de bourbe, la boue. Barboter, c'est patauger ; en argot, c'est aussi voler. Chez Hugo, le poète se dit barbotant dans les ténèbres de la misère.",
  },
  "Rancunier": {
    scene: "Elle n'est pas rancunière : trois jours après la dispute, elle lui a apporté des croissants.",
    origine: "De rancune, du latin populaire rancura, « amertume ». Hugo écrit rancuneux, forme ancienne.",
  },
  "Œil cave": {
    scene: "Après trois nuits blanches, il avait l'œil cave et le teint gris. Ses collègues lui ont conseillé de rentrer dormir.",
    origine: "Cave vient du latin cavus, « creux », comme caverne. L'œil cave est enfoncé dans son orbite.",
  },
  "Baguenaude": {
    scene: "Enfant, il s'amusait à faire éclater les baguenaudes du jardin entre ses doigts : pop, pop, pop.",
    origine: "Peut-être de l'occitan baganaudo. La gousse gonflée d'air ne contient presque rien ; d'où baguenauder, se promener sans but, perdre son temps.",
  },
  "Coasser": {
    scene: "Toute la nuit, les grenouilles de l'étang ont coassé. Les campeurs n'ont pas fermé l'œil.",
    origine: "Du latin coaxare, imitation du cri, venu du grec koax. Attention : la grenouille coasse, le corbeau croasse.",
  },
  "Imbu": {
    scene: "Imbu de lui-même, il passait les réunions à expliquer aux autres leur propre métier.",
    origine: "Du latin imbutus, « imprégné ». Imbu de soi-même, c'est imprégné de sa propre importance.",
  },
  "Se tapir": {
    scene: "Le chat s'est tapi sous la haie, immobile, les yeux fixés sur le moineau.",
    origine: "Du francique tappjan, « fermer, boucher ». On se tapit en se faisant tout petit pour ne pas être vu.",
  },
  "Fantasque": {
    scene: "Sa tante était fantasque : elle repeignait sa cuisine en violet un mois, en jaune le suivant.",
    origine: "De l'italien fantastico, de fantasia, « imagination ». Le fantasque suit ses caprices.",
  },
  "Taciturne": {
    scene: "Le voisin taciturne n'avait jamais dit plus de trois mots. Le jour de son départ, il a laissé un mot de deux pages.",
    origine: "Du latin taciturnus, de tacere, « se taire ».",
  },
  "Carapoue": {
    scene: "Chez Hugo, quand le roi le laisse partir, le pauvre poète lève sa carapoue en signe de salut. Elle a connu des jours meilleurs.",
    origine: "Vieux mot pour une sorte de chapeau ou de capuchon. Hugo le reprend pour donner une couleur médiévale à ses personnages.",
  },
  "Ascalaphe": {
    scene: "Chez Hugo, un compère s'exclame : « Nous sommes allègres et joyeux comme des ascalaphes ! »",
    origine: "Du grec askalaphos, nom d'un oiseau de nuit. Les naturalistes l'ont donné à un insecte aux ailes colorées qui chasse au soleil.",
  },
  "Trochilus": {
    scene: "Chez Hugo, le poète rappelle que le petit trochilus fait son nid dans la gueule du crocodile. Lui-même se sent ainsi, près d'un roi redoutable.",
    origine: "Le trochilus est décrit par l'historien grec Hérodote : ce petit oiseau nettoierait les dents du crocodile, qui le laisse faire. La scène relève sans doute de la légende.",
  },
  "Embrunché": {
    scene: "Chez Hugo, le roi est tout embrunché dans ses fourrures : on ne voit qu'un nez et deux yeux qui calculent.",
    origine: "Vieux mot, rare, apparenté à embronché, « couvert, penché ». Hugo l'emploie pour un personnage engoncé dans ses vêtements.",
  },
  "Avaricieux": {
    scene: "Chez Hugo, on murmure que le roi est avaricieux pour les hommes de mérite. Il paie pourtant bien ses gibets.",
    origine: "D'avarice, du latin avaritia, de avere, « désirer vivement ». Le mot est vieilli ; on dit aujourd'hui avare.",
  },
  "Ratelle": {
    scene: "Chez Hugo, un bourgeois compare l'épargne du roi à la ratelle : elle enfle pendant que tous les autres membres maigrissent.",
    origine: "Diminutif ancien de rate. La comparaison reprend une vieille idée : quand la rate grossit, le reste du corps dépérit.",
  },
  "Billot": {
    scene: "Le boucher découpait les côtes sur un billot usé par des années de coups de hachoir.",
    origine: "De bille, morceau de bois. Le billot servait aussi aux exécutions : le condamné y posait la tête.",
  },
  "Débarcadère": {
    scene: "Sur le débarcadère, la foule attendait le bateau de l'île, les bras chargés de valises.",
    origine: "De débarquer, sur le modèle d'embarcadère, venu de l'espagnol embarcadero.",
  },
  "Spondée": {
    scene: "Chez Hugo, un compère lettré compare : un philosophe est à un connétable ce que le spondée est au dactyle, ou un carré de choux au jardin du Louvre.",
    origine: "Du grec spondeios, de spondê, « libation » : ce rythme lent et grave accompagnait les offrandes. Le dactyle, lui, est une longue suivie de deux brèves.",
  },
  "Saccade": {
    scene: "La vieille voiture avançait par saccades, comme si elle hésitait à chaque mètre.",
    origine: "De l'ancien saquer, « tirer brusquement ». La saccade était d'abord le coup sec donné aux rênes d'un cheval.",
  },
  "Déceler": {
    scene: "Le médecin a décelé une petite fracture que la première radio n'avait pas montrée.",
    origine: "De celer, « cacher », du latin celare : déceler, c'est enlever ce qui cache. Chez Hugo, les paroles de la jeune femme décèlent son agitation.",
  },
  "Défaillir": {
    scene: "En voyant le prix de la réparation, il a cru défaillir. Puis il a demandé un devis ailleurs.",
    origine: "De faillir, du latin fallere, « tromper, manquer ». Défaillir, c'est faire défaut, perdre ses forces. Chez Hugo, l'archidiacre défaille au moment décisif.",
  },
  "Écumant": {
    scene: "Écumant de rage, l'arbitre a sorti le carton rouge avant même que le joueur ait fini de protester.",
    origine: "D'écume, d'origine germanique. On prête au furieux la bave écumante des animaux enragés.",
  },
  "A fortiori": {
    scene: "Il ne prête jamais sa voiture à son frère, alors a fortiori à quelqu'un qu'il connaît à peine.",
    origine: "Locution latine, a fortiori ratione, « par une raison plus forte ». On l'écrit sans accent, en latin.",
  },
  "Hypersensibilité": {
    scene: "À cause de son hypersensibilité, le bruit du centre commercial l'épuisait en une heure. Elle a appris à y aller le matin, quand il est calme.",
    origine: "Du grec huper, « au-dessus, au-delà », et de sensibilité. Le mot appartient au vocabulaire de la psychologie et de la médecine.",
  },
  "Saccharine": {
    scene: "Chez Orwell, Winston glisse une pastille de saccharine dans un café infect. C'est tout le sucre qu'on trouve.",
    origine: "Du latin saccharum, « sucre », venu du grec, lui-même du sanskrit. Découverte en 1879, c'est un des plus anciens édulcorants de synthèse.",
  },
  "Torve": {
    scene: "Chez Orwell, un homme à face aplatie jette à Winston un regard torve avant de disparaître dans la foule.",
    origine: "Du latin torvus, « farouche, menaçant ». Un regard torve est oblique et mauvais.",
  },
  "Un tiers": {
    scene: "Chez Orwell, Winston doit parler à la jeune femme avant l'arrivée d'un tiers, sinon sa résolution risque de flancher.",
    origine: "Du latin tertius, « troisième ». En droit, un tiers est une personne extérieure à un contrat entre deux parties.",
  },
  "Flancher": {
    scene: "Au dernier kilomètre du marathon, ses jambes ont flanché. Il a fini en marchant, sous les applaudissements.",
    origine: "Peut-être de flanc : on se dérobe sur le côté. Le mot est familier.",
  },
  "Étau": {
    scene: "Le menuisier a serré la planche dans l'étau avant de la scier. Au figuré, la ville était prise dans l'étau des embouteillages.",
    origine: "Sans doute de l'ancien estoc, « souche, appui ». L'étau tient la pièce comme une main de fer.",
  },
  "Musculeux": {
    scene: "Chez Orwell, la foule peut broyer un homme comme l'étau de cuisses musculeuses. Winston imagine la scène avec effroi.",
    origine: "Du latin musculosus, de musculus, « petite souris » : les Romains voyaient bouger une souris sous la peau quand le muscle se contracte.",
  },
  "Verdâtre": {
    scene: "Chez Orwell, les uniformes verdâtres et défraîchis donnent aux membres du Parti un air uniforme et fatigué.",
    origine: "De vert, avec le suffixe -âtre, qui exprime une couleur approximative et peu flatteuse, comme dans blanchâtre ou rougeâtre.",
  },
  "Fugace": {
    scene: "Pendant un instant fugace, il a cru la reconnaître dans la foule. Puis elle a disparu derrière un bus.",
    origine: "Du latin fugax, de fugere, « fuir ». Ce qui est fugace s'enfuit aussitôt.",
  },
  "Velouté": {
    scene: "Chez Orwell, Winston pense à la chair veloutée à l'intérieur du poignet de la jeune femme. Ce soir-là, il dîne d'un velouté de légumes.",
    origine: "De velours, du latin villosus, « velu ». Une peau veloutée a la douceur du tissu.",
  },
  "Jacinthe": {
    scene: "Chez Orwell, les jacinthes sauvages forment un tapis bleu si épais dans la clairière qu'on ne peut pas faire un pas sans les écraser.",
    origine: "Du grec Huakinthos, jeune homme aimé d'Apollon. Selon le mythe, une fleur naquit de son sang quand il mourut.",
  },
  "Sans fard": {
    scene: "Elle lui a dit sans fard ce qu'elle pensait de son projet : génial, mais trop cher.",
    origine: "Le fard est le maquillage, d'un ancien verbe farder, d'origine germanique. Parler sans fard, c'est parler sans rien maquiller.",
  },
  "Cheftaine": {
    scene: "Chez Orwell, la jeune femme raconte qu'elle était cheftaine chez les Espions, les jeunesses du Parti. Elle le dit avec un drôle de sourire.",
    origine: "De l'anglais chieftain, « chef de clan », venu lui-même de l'ancien français chevetaine, capitaine. Le scoutisme l'a fait revenir en français.",
  },
  "Hurler avec les loups": {
    scene: "Chez Orwell, la jeune femme l'explique : quand on veut avoir la paix, il faut savoir hurler avec les loups.",
    origine: "Proverbe ancien : parmi les loups, il faut hurler comme eux pour ne pas se faire dévorer. On se range à l'avis du groupe par prudence.",
  },
  "Au vitriol": {
    scene: "Le chroniqueur a publié une critique au vitriol : chaque phrase brûlait un peu plus le film.",
    origine: "Le vitriol est l'ancien nom de l'acide sulfurique, du latin vitreolus, « semblable au verre ». Il ronge tout ce qu'il touche.",
  },
  "Sidérer": {
    scene: "La nouvelle l'a sidéré : son petit frère, qui ne cuisinait jamais, ouvrait un restaurant.",
    origine: "Du latin siderari, « subir l'influence funeste des astres », de sidus, « astre ». On croyait que certains astres pouvaient foudroyer.",
  },
  "Langage de charretier": {
    scene: "Chez Orwell, Winston est surpris par le langage de charretier de la jeune femme. Il y voit un signe sain de révolte contre le Parti.",
    origine: "Les charretiers conduisaient les charrettes et passaient pour jurer à chaque montée. Leur langage est devenu le symbole de la grossièreté.",
  },
  "Pissotière": {
    scene: "Chez Orwell, des mots grossiers sont griffonnés à la craie sur les murs des ruelles et des pissotières.",
    origine: "De pisser, mot familier imitant le bruit. Les pissotières publiques ont fleuri dans le Paris du XIXe siècle.",
  },
  "Renâcler": {
    scene: "Le cheval a renâclé devant le foin gâté. Le lundi matin, il a renâclé lui aussi devant ses dossiers.",
    origine: "Peut-être d'un ancien renaquer, croisé avec renifler. Le cheval souffle bruyamment par le nez quand quelque chose lui déplaît.",
  },
  "Ensauvagé": {
    scene: "Chez Orwell, la haie ensauvagée cache les deux amants. Au bord du bois, rien n'a été taillé depuis des années.",
    origine: "De sauvage, du latin silvaticus, « de la forêt ». Un lieu ensauvagé est rendu à la forêt.",
  },
  "Ondoyer": {
    scene: "Chez Orwell, les branches des ormes ondoient imperceptiblement à la brise, et leurs feuilles frémissent comme une chevelure.",
    origine: "D'onde, du latin unda, « vague ». Ce qui ondoie bouge comme l'eau.",
  },
  "Saule": {
    scene: "Les enfants avaient construit une cabane sous le saule pleureur, dont les branches tombaient jusqu'à l'eau.",
    origine: "D'un mot francique, salha, croisé avec le latin salix. Son écorce contient de l'acide salicylique, à l'origine de l'aspirine.",
  },
  "Grive": {
    scene: "Chez Orwell, une grive se pose à l'orée du bois et chante à gorge déployée. Le chant noie toutes les pensées de Winston.",
    origine: "Peut-être de l'ancien grive, « grecque », car l'oiseau migre. Le proverbe dit : faute de grives, on mange des merles.",
  },
  "À gorge déployée": {
    scene: "Au spectacle, toute la salle a ri à gorge déployée. Même le voisin grincheux.",
    origine: "Déployer, c'est ouvrir en grand, comme une voile. On ouvre la gorge en grand pour rire ou chanter de toutes ses forces.",
  },
  "Abnégation": {
    scene: "L'infirmière a travaillé avec abnégation pendant toute l'épidémie, sans jamais se plaindre.",
    origine: "Du latin abnegatio, « refus », de negare, « nier ». On se nie soi-même au profit d'une cause. Chez Orwell, le culte de l'abnégation cache l'iniquité du Parti.",
  },
  "Taches de rousseur": {
    scene: "Chaque été, ses taches de rousseur revenaient avec le soleil. Elle avait fini par les aimer.",
    origine: "Rousseur vient de roux, du latin russus, « rouge ». Les médecins parlent d'éphélides.",
  },
  "Encyclopédique": {
    scene: "Son grand-père avait une connaissance encyclopédique des oiseaux : il les reconnaissait tous rien qu'à leur chant.",
    origine: "Du grec enkuklios paideia, « l'instruction qui fait le cercle » des savoirs. Diderot et d'Alembert ont rendu le mot célèbre avec leur Encyclopédie.",
  },
  "Faire mine de": {
    scene: "Quand le prof est passé, il a fait mine de lire son manuel. Le manuel était à l'envers.",
    origine: "La mine, c'est l'air du visage, peut-être du breton min, « museau ». Faire mine de, c'est prendre l'air de quelqu'un qui fait quelque chose.",
  },
  "Quelle barbe !": {
    scene: "« Encore une réunion pour préparer la réunion ? Quelle barbe ! »",
    origine: "Origine discutée : peut-être l'idée d'une chose si longue qu'on a le temps de voir sa barbe pousser.",
  },
  "Intermittent": {
    scene: "La connexion était intermittente : elle coupait toutes les deux minutes, au milieu de chaque phrase.",
    origine: "Du latin intermittere, « interrompre ». Les intermittents du spectacle travaillent par périodes.",
  },
  "Quand bien même": {
    scene: "Quand bien même il pleuvrait, ils iraient au concert. Ils avaient attendu ce jour depuis un an.",
    origine: "Locution ancienne qui renforce quand, au sens de même si. Elle est suivie du conditionnel.",
  },
  "Qu'à cela ne tienne": {
    scene: "« Il n'y a plus de place dans le train ? Qu'à cela ne tienne, on prendra le bus ! »",
    origine: "Mot à mot : que l'affaire ne tienne pas, ne soit pas arrêtée, à cause de cela. Ce n'est pas un obstacle.",
  },
  "Appréhender": {
    scene: "Chez Hugo, le roi demande au truand : « N'as-tu pas été appréhendé par le guet ? » De son côté, le poète appréhende la potence.",
    origine: "Du latin apprehendere, « saisir ». On saisit un suspect, on saisit une idée, on craint ce qui va nous saisir.",
  },
  "Attiser": {
    scene: "Le poète jure au roi qu'il serait plus empêché d'attiser une révolte qu'un glaçon de donner une étincelle.",
    origine: "Du latin populaire attitiare, de titio, « tison ». On rapproche les tisons pour ranimer le feu.",
  },
  "Maxime": {
    scene: "Sa maxime préférée : « Rien ne sert de courir, il faut partir à point. » Il arrivait pourtant toujours en retard.",
    origine: "Du latin maxima sententia, « la plus grande pensée ». La Rochefoucauld en a écrit des centaines.",
  },
  "Éloquence": {
    scene: "Son éloquence a retourné le jury : en dix minutes, l'accusé est passé de coupable à victime.",
    origine: "Du latin eloquentia, de eloqui, « parler, s'exprimer ». Chez Hugo, le poète vante sa propre éloquence pour sauver sa tête.",
  },
  "Débonnaireté": {
    scene: "Chez Hugo, le poète flatte le roi : la débonnaireté est vertu de lion et de roi.",
    origine: "De débonnaire, de l'ancien de bon aire, « de bonne race ». Le mot est vieilli ; on dit aujourd'hui bonté ou indulgence.",
  },
  "Farineux": {
    scene: "Chez Orwell, le chocolat du Parti est fait d'une matière farineuse et brunâtre. Le vrai chocolat de la jeune femme réveille un souvenir.",
    origine: "De farine, du latin farina, de far, une sorte de blé. Une pomme farineuse a une chair sèche qui s'effrite.",
  },
  "Paillard": {
    scene: "Chez Hugo, le roi interroge le truand arrêté : « Or ça, paillard, n'as-tu pas été appréhendé par le guet ? »",
    origine: "De paille : le paillard couchait sur la paille, comme les gueux. Le mot a pris ensuite le sens de débauché, comme dans chanson paillarde.",
  },
  "Factoriser": {
    scene: "« Pour simplifier 3x + 6, il faut factoriser par 3. » Le lycéen a écrit 3(x + 2), et tout s'est éclairé.",
    origine: "De facteur, du latin factor, « celui qui fait ». En maths, les facteurs sont les nombres qu'on multiplie entre eux.",
  },
  // Série 46 : note du 2026-12-19 (mots signalés comme absents)
  "Iceux": {
    scene: "Dans le vieil acte de vente, on lit : « les champs, les bois et les fruits d'iceux ». Le notaire sourit et traduit : les fruits de ces champs et de ces bois.",
    origine: "Pluriel d'icelui, forme renforcée de celui en ancien français. La famille complète : icelui, icelle, iceux, icelles. Les actes de justice l'ont gardée longtemps après la langue courante.",
  },
  "Icelui": {
    scene: "« Le voleur a pris le cheval et s'est enfui sur icelui. » Dans un roman, la phrase fait sourire ; dans un vieux procès-verbal, elle est très sérieuse.",
    origine: "Forme renforcée de celui en ancien français, du latin ecce, « voici », et ille, « celui-là ». Aujourd'hui, on ne l'emploie plus que pour plaisanter ou imiter l'ancien temps.",
  },
  "Audit": {
    scene: "Sur le vieux parchemin : « il sera payé dix sols audit maître ». Au bureau, le même jour : « l'audit commence lundi, préparez les factures ». Deux mots, une seule orthographe.",
    origine: "Le premier est la soudure de à et ledit, comme dudit vient de de et ledit ; au pluriel, auxdits. Le second vient de l'anglais audit, du latin auditus, « action d'entendre » : on écoutait la lecture des comptes.",
  },
  // Série 47 : note du 2026-12-20 (Notre-Dame de Paris, Hugo ; Jung en Afrique ; expressions)
  "Dans son jus": {
    scene: "Le bar était dans son jus : comptoir en zinc, carrelage de 1950, patron de la même époque. Les touristes adoraient, les habitués ne voyaient même plus.",
    origine: "Image de cuisine : ce qui est resté dans son jus n'a reçu aucun ajout. L'expression est courante chez les brocanteurs et les agents immobiliers.",
  },
  "Tralala": {
    scene: "Ils se sont mariés un mardi, à la mairie, sans tralala. Douze invités, une quiche, et tout le monde s'en souvient encore.",
    origine: "D'un refrain de chanson, « tra la la », qui ne veut rien dire mais qui fait la fête. On l'écrit avec un seul l.",
  },
  "Plafond de verre": {
    scene: "Elle formait tous les nouveaux chefs depuis dix ans, sans jamais le devenir. Aucun règlement ne l'interdisait : c'est ça, un plafond de verre.",
    origine: "Traduction de l'anglais glass ceiling, répandu dans les années 1980. On voit l'étage du dessus à travers, mais on s'y cogne.",
  },
  "Isométrique": {
    scene: "Dans ce jeu vidéo, la ville est vue de biais et l'immeuble du fond est aussi grand que celui de devant : c'est une vue isométrique.",
    origine: "Du grec isos, « égal », et metron, « mesure ».",
  },
  "Branché": {
    scene: "Sur lui, la veste de pêche de son grand-père devenait branchée. Sur le grand-père, c'était juste une veste de pêche.",
    origine: "Image de l'électricité : être branché, c'est être relié au courant. Le sens s'est répandu dans les années 1970 et 1980.",
  },
  "Railleur": {
    scene: "Chez Hugo, la recluse est tour à tour irritée et railleuse. Elle se moque des soldats pour qu'ils ne regardent pas dans sa cellule.",
    origine: "De railler, venu de l'ancien occitan ralhar, « plaisanter, bavarder ».",
  },
  "Dévotion": {
    scene: "Il s'occupait de ses rosiers avec dévotion. Sa famille savait qu'en mai, il ne fallait rien lui demander.",
    origine: "Du latin devotio, de devovere, « vouer, consacrer ».",
  },
  "Lucarne": {
    scene: "Chez Hugo, la recluse ne voit le monde que par la lucarne de sa cellule. Au stade, le ballon en pleine lucarne fait lever tout le monde.",
    origine: "Origine germanique probable, rapprochée de l'ancien luiserne, « lumière ». Une petite ouverture pour laisser entrer le jour.",
  },
  "Aux abois": {
    scene: "À trois jours de la fermeture, le patron était aux abois. Il a appelé jusqu'à son ancien professeur de maths pour un prêt.",
    origine: "Terme de chasse : le cerf est aux abois quand les chiens l'encerclent en aboyant.",
  },
  "Éloge": {
    scene: "Son discours était un tel éloge du marié qu'un invité a demandé s'il se présentait aux élections.",
    origine: "Du latin elogium, « inscription sur une tombe », rapproché du grec eulogia, « belle parole ».",
  },
  "Physionomie": {
    scene: "Chez Hugo, la physionomie du prévôt devient plus sinistre à chaque instant. Il n'a encore rien dit, et chacun a compris.",
    origine: "Du grec phusiognômonia, « art de connaître la nature de quelqu'un d'après son apparence ».",
  },
  "Sinistre": {
    scene: "Le couloir était sinistre : un néon sur deux, et une porte qui battait toute seule. Puis le dégât des eaux en a fait un sinistre, cette fois pour l'assureur.",
    origine: "Du latin sinister, « gauche ». Un présage venu de ce côté a fini par passer pour mauvais.",
  },
  "Avidité": {
    scene: "Chez Hugo, la recluse saisit chaque parole des soldats avec avidité : un mot de travers et sa fille est perdue.",
    origine: "Du latin aviditas, de avere, « désirer vivement ». Avare est de la même famille.",
  },
  "Inexprimable": {
    scene: "En retrouvant sa clé de voiture dans le frigo, il a ressenti un mélange inexprimable de joie et de honte.",
    origine: "D'exprimer, du latin exprimere, « faire sortir en pressant ». L'inexprimable ne veut pas sortir.",
  },
  "Intrépide": {
    scene: "Du haut de ses quatre ans, l'intrépide a grimpé jusqu'au dernier barreau. C'est pour redescendre qu'il a appelé.",
    origine: "Du latin intrepidus, « qui ne tremble pas », de trepidus, « agité, tremblant ».",
  },
  "Malaisé": {
    scene: "Il est malaisé d'annoncer à quelqu'un qu'il a du persil entre les dents. Plus on attend, pire c'est.",
    origine: "De mal et aisé. Aise a d'abord désigné l'espace libre qu'on a autour de soi.",
  },
  "Loup-cervier": {
    scene: "Chez Hugo, la mère acculée lance au prévôt : « Loup-cervier, n'as-tu jamais gîté avec ta louve ? » Elle cherche un cœur de père sous la cuirasse.",
    origine: "Du latin lupus cervarius, « loup qui chasse les cerfs ». Malgré son nom, c'est un gros chat.",
  },
  "Gîter": {
    scene: "Le lièvre gîtait au pied du talus. Sur le lac, au même moment, le voilier gîtait tellement que le pique-nique est parti à l'eau.",
    origine: "De gîte, « lieu où l'on couche », de la famille de gésir, « être couché ». Le bateau qui gîte commence à se coucher.",
  },
  "Enroué": {
    scene: "Le lendemain du match, il était si enroué qu'il a commandé son café par gestes.",
    origine: "De l'ancien français ro, « rauque », du latin raucus.",
  },
  "Impassible": {
    scene: "Le serveur est resté impassible quand le client a demandé un steak végétarien saignant. Il a noté, c'est tout.",
    origine: "Du latin impassibilis, « qui ne peut pas souffrir », de pati, « souffrir », comme passion et patient.",
  },
  "Argousin": {
    scene: "Chez Hugo, les argousins fouillent la place au petit matin. Aucun n'a très envie de bousculer la mère qui leur barre la lucarne.",
    origine: "De la même famille que l'espagnol alguacil, « agent de justice », venu de l'arabe al-wazir, qui a aussi donné vizir.",
  },
  "Entrailles": {
    scene: "Chez Hugo, la Chantefleurie aimerait mieux un trou à ses entrailles qu'une égratignure au doigt de sa fille.",
    origine: "Du latin intralia, « ce qui est à l'intérieur ».",
  },
  "Égratignure": {
    scene: "La voiture finit dans le fossé, le conducteur s'en sort avec une égratignure. Il se l'est faite en ouvrant sa trousse de secours.",
    origine: "D'égratigner, de la famille de gratter.",
  },
  "Navrant": {
    scene: "Chez Hugo, la mère mêle des sourires navrants à ses paroles décousues. Elle sourit pour qu'on ne devine rien.",
    origine: "De navrer, qui voulait dire « blesser, transpercer » en ancien français. Le mot s'est adouci avec le temps.",
  },
  "Étreindre": {
    scene: "À l'aéroport, son père, qui ne montre jamais rien, l'a étreinte si longtemps qu'elle a failli rater l'avion.",
    origine: "Du latin stringere, « serrer », comme strict et restreindre.",
  },
  "Lassitude": {
    scene: "Ce n'est pas la dispute qui les a séparés, c'est la lassitude : toujours le même sujet, le dimanche, entre le fromage et le dessert.",
    origine: "Du latin lassitudo, de lassus, « fatigué », qui a donné las et hélas.",
  },
  "Accroissement": {
    scene: "L'accroissement du nombre de chats dans l'immeuble a suivi de près l'arrivée de la voisine aux croquettes gratuites.",
    origine: "D'accroître, du latin accrescere, « grandir en s'ajoutant », de la famille de croître et croissant.",
  },
  "Solfatare": {
    scene: "Chez Hugo, la brume de l'aube monte des toits de Paris comme d'une immense solfatare.",
    origine: "De l'italien solfatara, de zolfo, « soufre » : c'est le nom d'un cratère près de Naples.",
  },
  "Floconneux": {
    scene: "Vus du hublot, les nuages étaient si floconneux que l'enfant a demandé si on pouvait s'arrêter dessus.",
    origine: "De flocon, du latin floccus, « brin de laine ». Le flocon était de laine avant d'être de neige.",
  },
  "Renflement": {
    scene: "Un léger renflement sous le tapis a trahi la cachette : il y gardait tous ses bulletins de notes.",
    origine: "De renfler, formé sur enfler, du latin inflare, « souffler dans ».",
  },
  "Ouate": {
    scene: "Chez Hugo, la brume du matin laisse quelques blanches ouates sur les collines. On dit aussi qu'on a été élevé dans la ouate.",
    origine: "Origine discutée, peut-être arabe. On peut dire la ouate ou l'ouate, les deux sont corrects.",
  },
  "Toison": {
    scene: "Chez le coiffeur, sa toison est tombée d'un coup. Il avait six ans de moins et froid aux oreilles.",
    origine: "Du latin tonsio, « action de tondre ». La Toison d'or, c'est la peau d'un bélier fabuleux que Jason part conquérir.",
  },
  "Délabrement": {
    scene: "L'annonce disait « maison de caractère ». Le délabrement commençait à la boîte aux lettres.",
    origine: "De délabrer, « mettre en lambeaux », dont l'origine reste incertaine.",
  },
  "Grès": {
    scene: "La cathédrale de Strasbourg est en grès rose. Au soleil couchant, on la croirait éclairée de l'intérieur.",
    origine: "D'un mot francique qui voulait dire « gravier ».",
  },
  "Hérisser": {
    scene: "« Calme-toi » : deux mots parfaits pour hérisser quelqu'un qui était presque calmé.",
    origine: "Du latin ericius, « hérisson ». Chez Hugo, les sculptures hérissent les édifices gothiques.",
  },
  "Pour comble": {
    scene: "Trempé, en retard, et pour comble, au mauvais étage : il a fait son entretien avec le dentiste du dessous.",
    origine: "Comble vient du latin cumulus, « tas, surplus ». C'est ce qui dépasse quand la mesure est déjà pleine.",
  },
  "Fléchir": {
    scene: "Chez Hugo, la gouttière de plomb fléchit sous le poids de l'archidiacre. Devant le marchand de glaces, c'est un père qui a fléchi : deux boules, pas une.",
    origine: "De la famille du latin flectere, « courber », comme flexible et réflexion.",
  },
  "Béant": {
    scene: "Il a trouvé la valise béante au milieu du tapis roulant, et ses chaussettes qui faisaient le tour du monde.",
    origine: "De l'ancien verbe béer, « avoir la bouche ouverte ». On le retrouve dans bouche bée et dans badaud.",
  },
  "Grêle": {
    scene: "Chez Hugo, les voix d'en bas montent jusqu'en haut de la tour, claires et grêles. Vue de là-haut, la foule n'est plus que cela.",
    origine: "Du latin gracilis, « mince », qui a aussi donné gracile. L'intestin grêle est simplement l'intestin mince.",
  },
  "Commotion": {
    scene: "Après le choc de têtes, l'arbitre lui a demandé le score. Il a donné celui de 1998 : commotion, sortie immédiate.",
    origine: "Du latin commotio, de commovere, « mettre en mouvement, ébranler ».",
  },
  "Éventrer": {
    scene: "Le chien avait éventré le coussin avec méthode. Il attendait au milieu des plumes, l'air surpris lui aussi.",
    origine: "De ventre, du latin venter. Chez Hugo, la soutane de l'archidiacre s'éventre au moment où il se raccroche.",
  },
  "Infortuné": {
    scene: "Chez Hugo, l'infortuné suspendu à la gouttière compte les secondes. Même pour lui, le lecteur a un instant de pitié.",
    origine: "Du latin infortunatus, de fortuna, « le sort ». L'argent n'y est pour rien : c'est le hasard qui l'a oublié.",
  },
  "À portée de": {
    scene: "Il gardait toujours un livre à portée de main. Et le téléphone un peu plus près, ce qui expliquait le marque-page jamais déplacé.",
    origine: "De porter. On mesurait jadis les distances en portées d'arc ou de mousquet. Chez Hugo, le gibet est à quelques portées d'arbalète de la Courtille.",
  },
  "Courtille": {
    scene: "Le dimanche, les Parisiens montaient à la Courtille boire un vin moins cher, hors des taxes de la ville. La descente était plus gaie que la montée.",
    origine: "De l'ancien français courtil, « petit jardin », de la famille de cour.",
  },
  "Colonnade": {
    scene: "Sous la colonnade, les touristes cherchaient l'ombre plus que l'architecture.",
    origine: "De colonne, sur le modèle de l'italien colonnato. La plus célèbre à Paris est celle du Louvre.",
  },
  "Bouture": {
    scene: "Tout son salon vient d'une seule bouture donnée par une voisine en 2009. La voisine a déménagé, la jungle est restée.",
    origine: "De bouter, « pousser ». Le même verbe se cache dans bouton et dans « bouter hors de ».",
  },
  "Assise": {
    scene: "Chez Hugo, les assises de pierre du gibet sont toutes fendues aux jointures. L'herbe a commencé à s'y installer.",
    origine: "D'asseoir. Les assises, au pluriel, sont aussi le tribunal où les juges siègent : la cour d'assises.",
  },
  "Jointure": {
    scene: "Il faisait craquer ses jointures avant chaque partie d'échecs. Ça n'améliorait pas son jeu, mais ça inquiétait l'adversaire.",
    origine: "Du latin junctura, de jungere, « joindre ».",
  },
  "Étrenner": {
    scene: "Il a étrenné ses baskets blanches le jour de l'orage. Elles ont été blanches pendant quatre minutes.",
    origine: "Du latin strena, « cadeau de bon augure », comme les étrennes du Nouvel An. Hugo l'emploie avec une ironie noire, pour le premier pendu d'un gibet.",
  },
  "Adrézarach": {
    scene: "Chez Hugo, un petit sachet pend à un collier de grains d'adrézarach, orné de verroteries vertes. À la dernière page, il suffit à reconnaître celle qui le portait.",
    origine: "Du persan azad-dirakht, « arbre noble ». On le surnomme aussi arbre à chapelet.",
  },
  "Candélabre": {
    scene: "Le soir de la panne, le candélabre hérité de la tante, jugé affreux depuis vingt ans, est devenu l'objet le plus aimé de la maison.",
    origine: "Du latin candelabrum, de candela, « chandelle ». En Afrique, Jung voit des plantes en forme de candélabre : branches dressées, comme des bougies.",
  },
  "Tonalité": {
    scene: "Mêmes mots, « il faut qu'on parle », mais une autre tonalité : cette fois, c'était pour annoncer un bébé.",
    origine: "De ton, du grec tonos, « tension d'une corde ». Jung parle de tonalité affective : la couleur que l'émotion donne à une idée.",
  },
  "Profusion": {
    scene: "Au buffet, une profusion de petits-fours, et pas une seule chaise. Tout le monde mangeait debout, une assiette dans chaque main.",
    origine: "Du latin profusio, de profundere, « répandre largement ».",
  },
  "Priser": {
    scene: "Il prisait peu les surprises. Le soir de son anniversaire, quarante personnes cachées derrière son canapé l'ont appris en même temps.",
    origine: "Du latin pretium, « prix » : priser, c'est donner du prix. Pour le tabac, c'est un autre mot, tiré de prise.",
  },
  "Impénétrable": {
    scene: "Au poker, il avait un visage impénétrable. Dommage que ses oreilles rougissent à chaque bonne main.",
    origine: "Du latin impenetrabilis. D'où la formule « les voies du Seigneur sont impénétrables ».",
  },
  "Flageolet": {
    scene: "En Afrique, Jung entend un oiseau dont le chant fait deux notes de flageolet. Aucun gigot dans l'affaire.",
    origine: "Deux mots différents : la flûte vient de l'ancien français flageol ; le haricot, du latin phaseolus. La ressemblance s'est arrangée en chemin.",
  },
  "Parsemé": {
    scene: "Sa copie était parsemée de petits points d'interrogation au crayon. Le prof aussi avait eu des doutes.",
    origine: "De semer. Comme des graines jetées à la main, sans ligne droite.",
  },
  "Acacia": {
    scene: "Dans la savane, l'acacia-parasol fait une ombre bien ronde. Les girafes mangent le parasol, les lions gardent l'ombre.",
    origine: "Du grec akakia. Le miel d'acacia qu'on achète en France vient en fait du robinier, un faux acacia.",
  },
  "Hutte": {
    scene: "Ils ont passé trois heures à bâtir la hutte et six minutes dedans, à cause des fourmis.",
    origine: "De l'allemand Hütte.",
  },
  "Vider les lieux": {
    scene: "À deux heures du matin, les lumières se sont rallumées d'un coup. Même sans un mot, tout le monde a compris qu'il fallait vider les lieux.",
    origine: "Formule de justice : l'huissier ordonnait de vider les lieux, c'est-à-dire de les laisser vides.",
  },
  "Autrui": {
    scene: "« Ne fais pas à autrui ce que tu ne voudrais pas qu'on te fasse » : la règle tenait sur le frigo, juste au-dessus du yaourt volé.",
    origine: "Ancienne forme d'autre, quand il était complément. C'est pourquoi autrui s'emploie rarement comme sujet.",
  },
  "Enrôler": {
    scene: "Venu pour déposer un gâteau, il s'est retrouvé enrôlé à la buvette, puis au rangement, puis au comité.",
    origine: "De rôle, du latin rotulus, « rouleau » : on inscrivait les soldats sur un parchemin roulé.",
  },
  "Triade": {
    scene: "Jung remarque que trois éléments réunis, une triade, peuvent réveiller toute une figure ancienne dans l'inconscient.",
    origine: "Du grec trias, « groupe de trois ». Pour Jung, il manque souvent un quatrième élément pour faire un tout.",
  },
  "Tertiaire": {
    scene: "Son grand-père cultivait la terre, son père fabriquait des boulons, lui répond à des courriels. Primaire, secondaire, tertiaire : l'économie en trois repas de famille.",
    origine: "Du latin tertiarius, de tertius, « troisième », comme tiers.",
  },
  "Clairière": {
    scene: "Après deux heures de sous-bois, la clairière est apparue comme une pièce allumée au bout d'un couloir.",
    origine: "De clair : là où les arbres s'écartent, la lumière entre.",
  },
  "Savane": {
    scene: "Jung décrit une savane où paissent gazelles, gnous et zèbres, dans un silence de premier matin du monde.",
    origine: "De l'espagnol sabana, emprunté à une langue des Caraïbes, le taïno. Le mot a voyagé des Antilles jusqu'en Afrique.",
  },
  "Vasque": {
    scene: "La rivière formait une vasque si claire qu'il a cru l'eau peu profonde. Il a revu son jugement une fois dedans.",
    origine: "De l'italien vasca, « cuve ».",
  },
  "Ombragé": {
    scene: "Il a choisi la place la plus ombragée du parking. À dix-huit heures, l'ombre avait déménagé et le volant brûlait.",
    origine: "D'ombrage, de la famille d'ombre. Prendre ombrage vient des chevaux, qu'une ombre suffisait à effrayer.",
  },
  "Nubile": {
    scene: "Dans le cours de droit, le professeur insiste : l'âge nubile est une limite qui protège. En France, il est de dix-huit ans pour tout le monde.",
    origine: "Du latin nubilis, de nubere, « se marier » en parlant d'une femme, qui a aussi donné nuptial.",
  },
  "Cauri": {
    scene: "Au musée, une vitrine de cauris : la monnaie d'un royaume entier. L'enfant devant la vitrine en avait un plein seau à la maison.",
    origine: "D'un mot des langues de l'Inde. On s'en sert encore pour les bijoux, et pour la divination en Afrique de l'Ouest.",
  },
  "Laiton": {
    scene: "La trompette brillait comme de l'or. C'était du laiton, et ça sonnait beaucoup mieux que l'or.",
    origine: "De l'arabe latun, « cuivre ». C'est aussi le métal que Hugo appelle archal.",
  },
  "Indigène": {
    scene: "Dans le jardin, elle n'a gardé que des plantes indigènes. Moins d'arrosage, et les abeilles sont revenues.",
    origine: "Du latin indigena, « né dans le pays ». Le mot garde la marque de la colonisation, où il désignait un statut inférieur : pour des personnes, on dit plutôt autochtone.",
  },
  "Millet": {
    scene: "Le millet pousse là où le blé renonce : peu d'eau, beaucoup de soleil. En France, on le connaît surtout par les perruches.",
    origine: "Diminutif de mil, du latin milium.",
  },
  "Parure": {
    scene: "La parure de sa grand-mère ne sortait qu'aux mariages. Les divorces, eux, avaient droit à une broche.",
    origine: "De parer, « orner, préparer », du latin parare. La Parure, c'est aussi une nouvelle de Maupassant, célèbre pour sa chute.",
  },
  "Exquis": {
    scene: "Le plat était exquis et tenait sur une cuillère. Ils ont fini la soirée au kebab, exquis lui aussi.",
    origine: "Du latin exquisitus, « recherché avec soin ». En médecine, une douleur exquise est une douleur vive en un point précis : pas délicieuse du tout.",
  },
  "Différenciation": {
    scene: "Au départ, toutes les cellules de l'embryon se ressemblent. Puis vient la différenciation : celle-ci fera un œil, celle-là un orteil.",
    origine: "Du latin differentia. Chez Jung, se différencier, c'est séparer en soi ce qui était confondu, pour devenir pleinement soi-même.",
  },
  "Originel": {
    scene: "Devant la plaine africaine, Jung a l'impression de voir le monde originel, tel qu'il était avant que quiconque le regarde.",
    origine: "Du latin originalis. À ne pas confondre avec original : le péché est originel, la cravate est originale.",
  },
  "Étiquette": {
    scene: "L'étiquette de la palabre est stricte : on salue, on attend, on ne parle pas avant son tour. Les réunions de bureau gagneraient à l'apprendre.",
    origine: "De l'ancien verbe estiquer, « planter, ficher » : un écriteau qu'on accrochait. À la cour, les règles de cérémonie étaient ainsi consignées par écrit.",
  },
  "Allocution": {
    scene: "« Je serai bref », a commencé le maire. L'allocution a duré quarante minutes et la glace du buffet a fondu.",
    origine: "Du latin allocutio, de alloqui, « s'adresser à ».",
  },
  "Swahili": {
    scene: "Tu connais déjà deux mots de swahili : safari, « voyage », et hakuna matata, « pas de problème ».",
    origine: "De l'arabe sahil, « côte » : la langue des gens de la côte. Sahel a la même origine.",
  },
  "Inlassable": {
    scene: "« Pourquoi ? » demandait l'enfant, inlassable. À la onzième fois, son père s'est aperçu qu'il ne savait pas non plus.",
    origine: "De lasser, du latin lassare, « fatiguer ».",
  },
  "Mahométan": {
    scene: "Dans les récits de voyage du XIXe siècle, on lit mahométan à chaque page. Aujourd'hui, le mot a vieilli : on dit musulman.",
    origine: "De Mahomet, forme française ancienne du nom du prophète Mohammed. Les musulmans ne l'emploient pas : ils suivent Dieu, pas un homme.",
  },
  "Laibon": {
    scene: "Jung raconte sa rencontre avec un vieux laibon en manteau de fourrure. Celui-ci lui confie que les rêves ne viennent plus comme avant.",
    origine: "Mot de la langue massaï. Jung le rapproche du medicine-man, l'homme-médecine.",
  },
  "Homme-médecine": {
    scene: "L'homme-médecine commence par écouter : les rêves, la famille, les disputes du village. L'ordonnance vient après.",
    origine: "De l'anglais medicine man, mot employé d'abord à propos des peuples d'Amérique du Nord. Jung le garde en anglais dans ses souvenirs.",
  },
  "Apparat": {
    scene: "Le service d'apparat dormait dans le buffet depuis trente ans. Elle l'a sorti un mardi, pour des pâtes, parce que la vie est courte.",
    origine: "Du latin apparatus, « préparatifs », qui a aussi donné appareil.",
  },
  "Parallélépipède": {
    scene: "Chez Hugo, le gibet de Montfaucon repose sur un gros parallélépipède de maçonnerie. Le mot est presque aussi long que le bâtiment.",
    origine: "Du grec parallêlos, « parallèle », et epipedon, « surface plane ». Pour l'écrire : parallél, puis épi, puis pède.",
  },
  "Toise": {
    scene: "Chez Hugo, l'archidiacre pend à deux cents pieds du sol, et chaque toise compte. Chez le médecin, l'enfant se hisse sur la pointe des pieds sous la toise.",
    origine: "Du latin tensa, « étendue » : la longueur des deux bras ouverts. Toiser quelqu'un, c'est le mesurer du regard.",
  },
  // Série 48 : note du 2026-12-20 (L'Avare, Molière ; 1984, Orwell ; expressions)
  "Friand": {
    scene: "Il est très friand de séries policières : il devine le coupable au bout de dix minutes et regarde quand même jusqu'au bout.",
    origine: "De l'ancien friant, participe de frire : ce qui grésille dans la poêle met l'eau à la bouche.",
  },
  "Ni plus ni moins": {
    scene: "Ce n'est pas un emprunt, c'est du vol, ni plus ni moins.",
    origine: "Formule qui ferme les deux portes à la fois : on ne grossit pas, on n'adoucit pas. On l'écrit avec « moins », pas « moi ».",
  },
  "Canon de beauté": {
    scene: "Les canons de beauté changent : au XVIIe siècle, la peau très pâle et les rondeurs étaient le comble de l'élégance.",
    origine: "Du grec kanôn, « règle, baguette droite ». Le sculpteur grec Polyclète avait écrit un traité des proportions idéales du corps, le Canon.",
  },
  "Géniteur": {
    scene: "« Vous êtes son géniteur, pas son père », lui a lancé le juge : être là, ça se mérite.",
    origine: "Du latin genitor, de gignere, « engendrer ». Le mot insiste sur la biologie, pas sur l'éducation ni l'amour.",
  },
  "Tordant": {
    scene: "Le film n'avait rien de tordant, mais le rire de sa voisine l'était : toute la salle a fini par rire avec elle.",
    origine: "De se tordre de rire : on rit tellement qu'on se plie en deux.",
  },
  "Bric-à-brac": {
    scene: "Le grenier était un bric-à-brac de skis, de cadres et d'un mannequin de couture qui a fait hurler tout le monde.",
    origine: "Formation sonore, comme de bric et de broc : des morceaux pris çà et là. On écrit bric-à-brac, avec des traits d'union.",
  },
  "Méli-mélo": {
    scene: "Son exposé était un méli-mélo de dates, de dinosaures et de recettes de crêpes. Le prof a quand même appris quelque chose.",
    origine: "Redoublement de mêler, comme dans pêle-mêle.",
  },
  "Transitif": {
    scene: "Dans les notes de L'Avare, l'éditeur explique : « verbe actif, nous dirions transitif direct ». Molière ne parlait pas comme nos grammaires.",
    origine: "Du latin transitivus, « qui passe » : l'action passe du sujet à l'objet. Dormir est intransitif : on ne dort pas quelque chose.",
  },
  "C'en est fait": {
    scene: "Chez Molière, Harpagon découvre le vol de sa cassette et s'écrie que c'en est fait, qu'il n'en peut plus, qu'il se meurt.",
    origine: "Tournure classique : « c'en est fait de moi », c'est-à-dire « mon sort est réglé ».",
  },
  "N'en pouvoir plus": {
    scene: "Au dernier étage, sans ascenseur, avec le canapé, ils n'en pouvaient plus. Puis ils ont vu que la porte était trop étroite.",
    origine: "Pouvoir s'employait seul au sens d'« avoir des forces ». Le en renvoie à la situation : on ne peut plus rien contre elle.",
  },
  "Équivaloir": {
    scene: "Pour son grand-père, refuser un deuxième service équivalait à une insulte. Toute la famille avait donc pris du ventre.",
    origine: "Du latin aequivalere, « valoir autant ». Il se conjugue comme valoir : cela équivaut, cela équivalait.",
  },
  "Amorce": {
    scene: "Ce sourire n'était que l'amorce d'une conversation. Trois heures plus tard, ils parlaient encore.",
    origine: "De l'ancien amordre, « mordre » : l'amorce est d'abord l'appât qui fait mordre le poisson.",
  },
  "Extorquer": {
    scene: "Avec ses yeux de chat battu, la petite a extorqué une deuxième histoire, puis un verre d'eau, puis une troisième histoire.",
    origine: "Du latin extorquere, « arracher en tordant », de torquere, « tordre ».",
  },
  "Louis d'or": {
    scene: "Chez Molière, Harpagon rêve en louis d'or et en pistoles bien trébuchantes. Le bonheur, pour lui, se compte et se pèse.",
    origine: "La pièce portait l'effigie du roi, d'où son nom. On en trouve encore chez les numismates.",
  },
  "Sonnant et trébuchant": {
    scene: "Il voulait être payé en espèces sonnantes et trébuchantes, pas en promesses.",
    origine: "Les pièces sonnaient quand on les faisait tomber sur la table, et on les pesait au trébuchet pour s'assurer qu'elles n'avaient pas été rognées.",
  },
  "Trébuchet": {
    scene: "Le changeur posait chaque pièce sur les plateaux du trébuchet : un écu trop léger, et le marché tombait.",
    origine: "De trébucher : le plateau penche, comme quand on perd l'équilibre. La machine de guerre bascule aussi pour lancer ses pierres.",
  },
  "Recouvrement": {
    scene: "Le service de recouvrement a appelé trois fois. La quatrième, c'était pour s'excuser : la facture avait été payée.",
    origine: "De recouvrer, « récupérer », du latin recuperare. Ne pas confondre avec recouvrir, « couvrir de nouveau ».",
  },
  "Accommoder": {
    scene: "Elle sait accommoder les restes comme personne. Lui s'accommode de tout, même de son gratin du lundi.",
    origine: "Du latin accommodare, « adapter », de commodus, « convenable ». Chez Molière, on menace d'accommoder quelqu'un à sa fantaisie : de l'arranger à sa façon.",
  },
  "De prime abord": {
    scene: "De prime abord, le voisin avait l'air bourru. Il est venu réparer leur chaudière un dimanche, sans rien demander.",
    origine: "Prime vient du latin primus, « premier » ; abord, du verbe aborder.",
  },
  "Lexicographe": {
    scene: "Le lexicographe a passé trois semaines sur le mot « faire » : il avait des dizaines de sens à démêler.",
    origine: "Du grec lexikon, « relatif aux mots », et graphein, « écrire ». Littré et Pierre Larousse sont les plus célèbres en France.",
  },
  "Règle des trois unités": {
    scene: "Dans L'Avare, tout se passe chez Harpagon, en une journée, autour d'une seule intrigue : la règle des trois unités est respectée.",
    origine: "Boileau l'a résumée en deux vers : « Qu'en un lieu, qu'en un jour, un seul fait accompli / Tienne jusqu'à la fin le théâtre rempli. »",
  },
  "Rogner les ailes": {
    scene: "Le nouveau directeur a rogné les ailes du service : moins de budget, plus de comptes à rendre.",
    origine: "Rogner, c'est couper les bords. On coupait les plumes d'un oiseau pour l'empêcher de s'envoler.",
  },
  "Tremper dans": {
    scene: "Chez Molière, Harpagon trouve étrange que sa fille ait trempé dans ce crime. Le crime, c'était d'aimer.",
    origine: "Image de la teinture : le tissu trempé dans le bain en garde la couleur.",
  },
  "Extravaguer": {
    scene: "Chez Molière, Harpagon croit que la peur de la justice fait extravaguer Valère. En réalité, chacun parle d'un trésor différent.",
    origine: "Du latin extra, « hors de », et vagari, « errer » : sortir du chemin. L'adjectif extravagant est resté bien plus courant.",
  },
  "Flagorneur": {
    scene: "Valère se conduit en flagorneur avec Harpagon : il approuve même ses idées les plus avares, pour rester près d'Élise.",
    origine: "De flagorner, d'origine incertaine. Le flatteur charme, le flagorneur rampe.",
  },
  "Dénouement": {
    scene: "Le dénouement de L'Avare tient du miracle : naufrage, corsaires, bracelet d'agate, et voilà toute une famille retrouvée.",
    origine: "De dénouer : l'intrigue est un nœud qu'on défait à la fin.",
  },
  "Vraisemblable": {
    scene: "Son excuse était vraisemblable. Le problème, c'est qu'il l'avait déjà utilisée la semaine dernière.",
    origine: "De vrai et semblable. Le théâtre classique exigeait la vraisemblance, même dans les dénouements les plus improbables.",
  },
  "Disgrâce": {
    scene: "Hier au premier rang, aujourd'hui exilé : le ministre était en disgrâce. Chez Molière, Harpagon s'écrie : « Autre disgrâce ! »",
    origine: "De grâce, la faveur. Être dans les bonnes grâces du roi, puis en disgrâce, c'était tout perdre en un jour.",
  },
  "Rengrègement": {
    scene: "Chez Molière, Harpagon gémit : « Rengrègement de mal ! surcroît de désespoir ! » Il vient d'apprendre que sa fille aime Valère.",
    origine: "De l'ancien rengréger, « aggraver », de la famille de grief. Le mot était déjà vieilli au temps de Molière, d'où son effet comique.",
  },
  "Suborneur": {
    scene: "Chez Molière, Harpagon veut faire juger Valère comme larron et comme suborneur : le voleur de sa cassette et de sa fille.",
    origine: "Du latin subornare, « équiper en secret, corrompre ». L'espagnol soborno, « pot-de-vin », vient de la même source.",
  },
  "Apposer": {
    scene: "Le notaire lui a montré où apposer sa signature : quatorze fois, plus les initiales sur chaque page.",
    origine: "De poser. On appose les scellés sur une porte pour que personne ne l'ouvre.",
  },
  "Rouer": {
    scene: "Chez Molière, Harpagon se reprend : la potence est trop douce, Valère sera roué tout vif. Il ne recule devant aucun supplice pour son argent.",
    origine: "De roue. Les « roués » de la Régence, viveurs sans scrupules, étaient dits dignes de ce supplice.",
  },
  "S'amouracher": {
    scene: "Chez Molière, Harpagon reproche à sa fille de s'amouracher d'un voleur. Le voleur se révèle de noble naissance.",
    origine: "D'amour, avec un suffixe péjoratif, sans doute d'après l'italien amoraccio.",
  },
  "Claquemurer": {
    scene: "Chez Molière, Harpagon menace de claquemurer sa fille dans un couvent. Au fond, c'est sa cassette qu'il voudrait mettre à l'abri.",
    origine: "De l'ancien « à claquemur », d'un lieu si étroit que les murs semblent claquer l'un contre l'autre.",
  },
  "Roturier": {
    scene: "Chez Molière, la potence est le supplice des roturiers. Le rang décidait même de la façon de mourir.",
    origine: "De roture, du latin ruptura : la terre rompue, défrichée. Le roturier cultivait la terre.",
  },
  "Noirceur": {
    scene: "La pièce frôle la noirceur, puis un dénouement heureux arrive à point pour tout sauver.",
    origine: "De noir. La noirceur d'âme est une méchanceté qui ne voit jamais la lumière.",
  },
  "S'aviser de": {
    scene: "« Ne t'avise pas de toucher à mes frites », a prévenu sa sœur. Il s'est avisé trop tard qu'elle ne plaisantait pas.",
    origine: "D'avis. Chez Molière, des imposteurs s'avisent de prendre le premier nom illustre venu.",
  },
  "Intenter": {
    scene: "Il a intenté un procès à son voisin pour un arbre qui dépassait de vingt centimètres. Le procès a duré plus longtemps que l'arbre.",
    origine: "Du latin intentare, « diriger contre ». Seul emploi courant : intenter un procès, une action.",
  },
  "Confondre": {
    scene: "Chez Molière, Anselme veut confondre Valère. C'est Valère qui le laisse sans voix en lui prouvant qu'il est son fils.",
    origine: "Du latin confundere, « mêler ». Confondre un menteur, c'est le noyer dans ses propres contradictions.",
  },
  "Languissant": {
    scene: "Chez Molière, la mère de Valère n'a vécu qu'une vie languissante, loin de son pays et de ses enfants.",
    origine: "De languir, du latin languere, « être faible, abattu ».",
  },
  "Prendre à partie": {
    scene: "À la fin du match, un spectateur a pris l'arbitre à partie. L'arbitre a répondu par un sourire, ce qui l'a énervé encore plus.",
    origine: "À l'origine, terme de justice : faire de quelqu'un la partie adverse dans un procès.",
  },
  "Indemniser": {
    scene: "L'assurance l'a indemnisé pour le dégât des eaux. Le parquet neuf est plus beau que l'ancien.",
    origine: "Du latin indemnis, « qui n'a pas subi de dommage ». Indemniser, c'est rendre les choses comme avant.",
  },
  "Souscrire": {
    scene: "Chez Molière, Anselme demande à Harpagon de souscrire au mariage. Harpagon souscrit, pourvu qu'on lui fasse faire un habit pour les noces.",
    origine: "Du latin subscribere, « écrire en dessous » : signer au bas d'un acte.",
  },
  "Hyménée": {
    scene: "Chez Molière, tout finit par un double hyménée. Harpagon, lui, retrouve sa chère cassette.",
    origine: "D'Hymen ou Hyménée, dieu grec du mariage, invoqué dans les chants de noces.",
  },
  "Immanquablement": {
    scene: "Il pleut immanquablement le jour où il oublie son parapluie. Il a fini par en laisser un au bureau.",
    origine: "De manquer : ce qui ne peut pas manquer d'arriver.",
  },
  "Rompu à": {
    scene: "Rompue à l'exercice, elle a improvisé un discours de mariage en deux minutes, sans une note.",
    origine: "De rompre au sens ancien d'assouplir : on rompait un cheval à l'exercice pour le dresser.",
  },
  "Labial": {
    scene: "Le b et le p sont des consonnes labiales : essaie de les prononcer la bouche ouverte, c'est impossible.",
    origine: "Du latin labium, « lèvre ».",
  },
  "Enfreindre": {
    scene: "Chez Orwell, la jeune femme a une théorie : respecter les petites règles permet d'enfreindre les grandes.",
    origine: "Du latin infringere, « briser ». Infraction vient de la même famille.",
  },
  "Relent": {
    scene: "La cuisine gardait des relents de poisson frit. Le discours, lui, avait des relents de vieille rancune.",
    origine: "De l'ancien lent, « humide », du latin lentus : l'odeur de moisi des choses humides.",
  },
  "Denrée": {
    scene: "Chez Orwell, le vrai café est une denrée introuvable. Le sentir dans une chambre, c'est déjà enfreindre la loi.",
    origine: "De l'ancien denerée, « ce qu'on achète pour un denier ».",
  },
  "En l'occurrence": {
    scene: "Il faut quelqu'un de patient pour ce travail, en l'occurrence toi.",
    origine: "D'occurrence, du latin occurrere, « se présenter » : ce qui se présente à ce moment-là.",
  },
  "Incidence": {
    scene: "La hausse du prix du café a eu une incidence directe sur l'humeur de tout le bureau.",
    origine: "Du latin incidere, « tomber sur ». En physique, l'angle d'incidence est celui sous lequel un rayon tombe sur une surface.",
  },
  "Inamovible": {
    scene: "Chez Orwell, la jeune génération tient le Parti pour inamovible, comme le ciel : on ne se révolte pas contre le ciel.",
    origine: "De amovible, du latin movere, « mouvoir ». En France, certains juges sont inamovibles : on ne peut pas les déplacer.",
  },
  "Orthodoxe": {
    scene: "Chez Orwell, l'orthodoxie consiste à ne pas penser, à ne pas avoir besoin de penser.",
    origine: "Du grec orthos, « droit », et doxa, « opinion » : avoir l'opinion droite, celle qu'on attend de vous.",
  },
  "Hétérodoxe": {
    scene: "Chez Orwell, l'ancienne épouse de Winston aurait dénoncé ses idées hétérodoxes, si elle avait été capable de les remarquer.",
    origine: "Du grec heteros, « autre », et doxa, « opinion ».",
  },
  "Inhibition": {
    scene: "Au karaoké, ses inhibitions ont disparu à la deuxième chanson. Ses amis, eux, n'ont pas oublié.",
    origine: "Du latin inhibere, « retenir ». En biologie, l'inhibition freine une réaction.",
  },
  "Réfrigérant": {
    scene: "Son accueil fut réfrigérant : un « bonjour » sans lever les yeux. Chez Orwell, Winston raconte le cérémonial réfrigérant de son mariage.",
    origine: "Du latin refrigerare, « refroidir », de frigus, « froid ».",
  },
  "Acabit": {
    scene: "Des excuses de cet acabit, il en avait entendu des centaines : chien malade, bus en retard, réveil en grève.",
    origine: "D'origine incertaine. Se dit surtout de personnes ou de choses peu estimées.",
  },
  "Aller de pair": {
    scene: "Chez Orwell, chasteté et orthodoxie vont de pair : la frustration est mise au service du Parti.",
    origine: "Pair vient du latin par, « égal ». Ce qui va de pair marche au même pas.",
  },
  "Crédulité": {
    scene: "Sa crédulité était légendaire : le 1er avril, il cherchait encore le poisson qu'on lui avait collé dans le dos.",
    origine: "Du latin credulus, de credere, « croire ».",
  },
  "Prendre acte": {
    scene: "« Je prends acte de votre démission », a dit la directrice. Il espérait qu'elle la refuse.",
    origine: "Un acte est un document écrit : prendre acte, c'est faire noter la chose pour qu'elle compte.",
  },
  "Instrumentaliser": {
    scene: "Chez Orwell, le Parti instrumentalise l'amour des parents : les enfants aimés deviennent des espions dans la maison.",
    origine: "D'instrument, du latin instrumentum, « outil ».",
  },
  "Sans conteste": {
    scene: "C'est sans conteste le meilleur gâteau de la fête. Le seul, aussi, mais ça n'enlève rien.",
    origine: "De l'ancien conteste, « contestation ».",
  },
  "Touffeur": {
    scene: "Dans la touffeur de l'après-midi, même les chiens refusaient de bouger. Le marchand de glaces, lui, faisait fortune.",
    origine: "De l'ancien touffer, « étouffer ».",
  },
  "Salicaire": {
    scene: "Chez Orwell, Winston se rappelle des touffes de salicaires dans les fentes d'une falaise, deux couleurs sur une même racine.",
    origine: "Du latin salix, « saule » : ses feuilles ressemblent à celles du saule.",
  },
  "Grenat": {
    scene: "Elle portait une robe grenat, de la couleur exacte du vin qu'on lui a renversé dessus.",
    origine: "De grenade : les cristaux ressemblent aux grains rouges du fruit. Chez Orwell, une salicaire porte des fleurs grenat et fauves.",
  },
  "À sa guise": {
    scene: "Le dimanche, il fait à sa guise : grasse matinée, pyjama, crêpes à midi.",
    origine: "Guise vient d'un mot germanique qui voulait dire « manière ». Déguiser, c'est changer de manière d'être.",
  },
  "D'ores et déjà": {
    scene: "Les billets ne sont pas en vente, mais il a d'ores et déjà posé ses congés.",
    origine: "Ores est un vieux mot pour « maintenant », du latin hac hora, « à cette heure ». Attention à l'orthographe : d'ores, avec une apostrophe.",
  },
  "Pénombre": {
    scene: "Dans la pénombre du salon, il a marché sur une brique de construction. Le cri a réveillé toute la maison.",
    origine: "Du latin paene, « presque », et umbra, « ombre ».",
  },
  "Contralto": {
    scene: "Chez Orwell, une voix puissante de contralto chante dans la cour : une prolétaire qui étend son linge.",
    origine: "De l'italien contra, « contre », et alto, « haut » : la voix qui fait contrepoint à la voix aiguë.",
  },
  "Méticuleux": {
    scene: "Méticuleux, il rangeait ses chaussettes par couleur. Puis il a eu deux enfants.",
    origine: "Du latin meticulosus, « craintif ». On a d'abord été méticuleux par peur de mal faire.",
  },
  "Déconvenue": {
    scene: "Quelle déconvenue : il avait révisé tout le chapitre 5, l'examen portait sur le chapitre 6.",
    origine: "De venir : ce qui n'arrive pas comme on l'espérait.",
  },
  "Échéance": {
    scene: "L'échéance approchait et la page était toujours blanche. Il a rangé son bureau, deux fois.",
    origine: "D'échoir, « arriver à son terme », de la famille de choir, « tomber ».",
  },
  "Niaiserie": {
    scene: "Chez Orwell, la prolétaire chante une rengaine fabriquée par une machine : des niaiseries que tout le monde fredonne.",
    origine: "De niais, qui se disait d'un oiseau encore au nid, du latin nidus.",
  },
  "Soliloquer": {
    scene: "Il soliloque en cuisinant : « Alors, un peu de sel… non, pas trop… » Le chat écoute, fasciné.",
    origine: "Du latin solus, « seul », et loqui, « parler ». Au théâtre, le soliloque est proche du monologue.",
  },
  "Garçonnier": {
    scene: "Chez Orwell, la coupe courte et la combinaison garçonnière ne font que souligner la féminité de la jeune femme.",
    origine: "De garçon. La garçonnière, nom féminin, était le petit appartement d'un célibataire.",
  },
  "Fragrance": {
    scene: "La boutique annonçait une fragrance « de bois flotté et de liberté ». Ça sentait surtout la lessive.",
    origine: "Du latin fragrare, « exhaler une odeur ».",
  },
  "Traversin": {
    scene: "La bataille de traversins a duré jusqu'à minuit. Les plumes ont mis trois jours à retomber.",
    origine: "De travers : il est posé en travers du lit.",
  },
  "Mordoré": {
    scene: "Chez Orwell, un dernier rayon de soleil mordoré se pose au pied du lit.",
    origine: "De more, « brun foncé », et doré.",
  },
  "Frousse": {
    scene: "Le bruit dans le placard lui a fichu une belle frousse. C'était le chat, coincé avec les balais.",
    origine: "Peut-être d'une onomatopée imitant le froissement d'ailes d'un oiseau qui s'envole.",
  },
  "Se leurrer": {
    scene: "Il se leurrait : le chat ne l'aimait pas, il aimait l'heure de la pâtée.",
    origine: "Le leurre est l'appât du fauconnier pour faire revenir l'oiseau. Se leurrer, c'est se laisser prendre à son propre appât.",
  },
  "Débusquer": {
    scene: "Le correcteur a débusqué toutes les fautes. Sauf une, dans le titre.",
    origine: "De bûche : chasser le gibier hors du bois.",
  },
  "Hantise": {
    scene: "Sa hantise : arriver en retard. Il était toujours là trente minutes avant tout le monde.",
    origine: "De hanter, « fréquenter » : la peur fréquente l'esprit comme un fantôme une maison.",
  },
  "Délectable": {
    scene: "Chez Orwell, le vrai sucre est délectable après des années de saccharine.",
    origine: "Du latin delectare, « charmer ». Se délecter, c'est savourer.",
  },
  "Passer du coq à l'âne": {
    scene: "On parlait des impôts, et il est passé du coq à l'âne pour raconter ses vacances en Bretagne.",
    origine: "Origine discutée : peut-être une déformation de l'ancien asne, « cane » : du coq à la cane, d'un oiseau à l'autre.",
  },
  "Effervescence": {
    scene: "Chez Orwell, la Semaine de la Haine met tout le monde en effervescence : banderoles, chants, défilés.",
    origine: "Du latin effervescere, « se mettre à bouillir ».",
  },
  "Sous la houlette de": {
    scene: "Sous la houlette de leur prof, les élèves ont monté une pièce. Le prof a joué le rôle du rocher.",
    origine: "La houlette est le bâton du berger qui guide son troupeau.",
  },
  "Gai comme un pinson": {
    scene: "Chez Orwell, le voisin est gai comme un pinson en accrochant les décorations de la Semaine de la Haine.",
    origine: "Le pinson chante dès l'aube et toute la journée, avec entrain.",
  },
  "Imparable": {
    scene: "« J'ai fait mes devoirs dans le train » : l'argument semblait imparable, sauf qu'il n'y avait pas eu de train.",
    origine: "De parer, « éviter un coup », du vocabulaire de l'escrime.",
  },
  "Exsuder": {
    scene: "Chez Orwell, le voisin exsude des effluves acides par tous les plis de la peau. Winston retient son souffle.",
    origine: "Du latin exsudare, de sudare, « suer ».",
  },
  "Diapason": {
    scene: "Elle a sorti son diapason avant de chanter. Pour être au diapason de la fête, il a sorti sa cravate fluo.",
    origine: "Du grec dia pasôn, « à travers toutes les cordes ».",
  },
  "À tue-tête": {
    scene: "Les enfants chantaient à tue-tête dans la voiture. Le père a monté la radio pour les couvrir.",
    origine: "Une voix à tuer la tête de qui l'entend.",
  },
  "Inviolé": {
    scene: "Chez Orwell, savoir la chambre là-bas, inviolée, est presque aussi important que d'y être.",
    origine: "De violer, du latin violare, « faire violence ».",
  },
  "Enclave": {
    scene: "Le Vatican est une enclave dans Rome. Chez Orwell, la chambre est une enclave dans le temps.",
    origine: "D'enclaver, du latin clavis, « clé » : enfermer à clé.",
  },
  "Exigu": {
    scene: "L'appartement était si exigu qu'on pouvait cuisiner depuis son lit.",
    origine: "Du latin exiguus. Au féminin : exiguë, avec un tréma.",
  },
  "Camelote": {
    scene: "Il a acheté une montre sur la plage. Le soir, la camelote s'était arrêtée, le bracelet aussi.",
    origine: "Origine discutée. Le camelot est le marchand ambulant qui vante sa marchandise.",
  },
  "Bésicles": {
    scene: "Chez Orwell, le brocanteur déambule parmi sa camelote, les bésicles au bout du nez.",
    origine: "De l'ancien béricle, du latin beryllus, le béryl : une pierre transparente qui servait de loupe.",
  },
  "Babiole": {
    scene: "Elle collectionnait les babioles de vacances : une tour Eiffel, une gondole, un chameau en plastique.",
    origine: "De l'italien babbola, « niaiserie ».",
  },
  "Tangible": {
    scene: "Chez Orwell, le presse-papier en verre est une preuve tangible que le passé a existé.",
    origine: "Du latin tangere, « toucher ».",
  },
  "Chevillé au corps": {
    scene: "Il avait l'espoir chevillé au corps : après dix ans, il jouait toujours au loto avec les mêmes numéros.",
    origine: "Avoir l'âme chevillée au corps : vivre malgré tout, comme si une cheville retenait l'âme dans le corps.",
  },
  "Témérité": {
    scene: "Sa témérité l'a mené au sommet. Sa prudence l'a ramené en bas.",
    origine: "Du latin temere, « au hasard, à l'aveugle ».",
  },
  "Racontar": {
    scene: "Tout le monde avait un racontar sur le nouveau voisin. Il s'est révélé être dentiste, rien de plus.",
    origine: "De raconter.",
  },
  "Clairvoyant": {
    scene: "Chez Orwell, la jeune femme est plus clairvoyante que Winston sur certains points, et moins perméable à la propagande.",
    origine: "De clair et voyant.",
  },
  "Perméable": {
    scene: "Le sol sableux est perméable : l'eau disparaît d'un coup. Lui est perméable à toutes les pubs.",
    origine: "Du latin permeare, « passer à travers ».",
  },
  "Se targuer": {
    scene: "Chez Orwell, le Parti se targue d'avoir inventé l'hélicoptère, puis l'avion. Bientôt la machine à vapeur.",
    origine: "De targe, petit bouclier : on se couvrait de sa targe, on se mettait en avant.",
  },
  "Effarement": {
    scene: "Chez Orwell, Winston découvre avec effarement que la jeune femme n'a même pas remarqué que l'ennemi avait changé.",
    origine: "D'effarer, du latin ferus, « sauvage ».",
  },
  "Bobard": {
    scene: "« Mon chien a mangé mon devoir ? » Le prof a reconnu le bobard. Le chien n'existait pas.",
    origine: "D'origine incertaine.",
  },
  "Pied à pied": {
    scene: "Ils ont discuté pied à pied le prix de la voiture. Ils ont fini d'accord sur la couleur des tapis.",
    origine: "Image du combat où l'on ne cède pas un pied de terrain.",
  },
  "Outre mesure": {
    scene: "La nouvelle ne l'a pas surpris outre mesure : il s'y attendait depuis la veille.",
    origine: "Outre, du latin ultra, « au-delà ».",
  },
  "Plasticité": {
    scene: "Le cerveau a une grande plasticité : il apprend toute la vie. Chez Orwell, c'est le passé qu'on rend malléable.",
    origine: "Du grec plastikos, « qui peut être modelé ».",
  },
  "C'est du pipeau": {
    scene: "Chez Orwell, la jeune femme le dit sans détour : ces guerres, c'est du pipeau.",
    origine: "Le pipeau est une petite flûte de chasseur qui imite le chant des oiseaux pour les attirer.",
  },
  "Séquelle": {
    scene: "Il s'est remis de sa chute, sans séquelles, sauf une : il ne monte plus sur un escabeau.",
    origine: "Du latin sequela, « suite », de sequi, « suivre ».",
  },
  "Le hic": {
    scene: "Le plan était parfait. Le hic, c'est que personne n'avait la clé.",
    origine: "Du latin hic est quaestio, « là est la question ».",
  },
  "Prémédité": {
    scene: "Chez Orwell, la rencontre avec O'Brien n'a rien du hasard : tout est prémédité.",
    origine: "Du latin praemeditari, « méditer d'avance ».",
  },
  "Périphérie": {
    scene: "Chez Orwell, Winston croit être arrivé à la périphérie de la conspiration.",
    origine: "Du grec peri, « autour », et pherein, « porter ».",
  },
  "En germe": {
    scene: "Chez Orwell, Winston le pressent : la fin est en germe dans le début.",
    origine: "Germe vient du latin germen, « bourgeon ».",
  },
};
