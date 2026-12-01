// L'échantillon : 3 mots, et tout ce qui découle de chacun.
// Règle : rien n'est pris au hasard. L'origine, l'anecdote, la citation, le jeu et la question partent du mot.
// Sources vérifiées le 2026-12-01 :
// - Inextinguible : Odyssée, chant VIII (trad. Séguier, 1896) et Iliade, chant I (trad. Leconte de Lisle, 1866) ; Hugo, Notre-Dame de Paris, livre premier (Wikisource)
// - Quolibet : Wikipédia, « Quodlibet » et « Disputatio » ; Hugo, Notre-Dame de Paris, livre premier (Wikisource)
// - Rocambolesque : Wikipédia, « Pierre Alexis Ponson du Terrail » ; Rocambole, drame, 1864, acte IV (Wikisource)
const JOURS = [
  {
    mot: "Inextinguible",
    definition: "Qu’on ne peut ni éteindre ni arrêter : un feu, une soif, un fou rire.",
    scene: "En pleine réunion, un collègue dit « bonne nuit » au lieu de « bonjour ». Le fou rire est inextinguible.",
    tableau: "pandemonium",
    origine: {
      apercu: "Le cousin de l’extincteur",
      texte: "Du latin « exstinguere », éteindre, comme « extincteur » et « extinction ». Avec « in- » devant, impossible d’éteindre quoi que ce soit.",
      plus: "À l’oral, la fin se dit comme dans « guide », pas comme dans « aiguille »."
    },
    anecdote: {
      apercu: "Le fou rire des dieux",
      texte: "Dans l’Odyssée, Héphaïstos, le dieu forgeron, apprend que sa femme Aphrodite le trompe avec Arès. Il cache un piège au-dessus du lit : un filet si fin qu’on ne le voit pas.",
      chute: "Les amants se retrouvent coincés, et Héphaïstos appelle tous les dieux pour leur faire honte. Mais, devant le spectacle, les dieux éclatent d’un rire inextinguible."
    },
    citation: {
      apercu: "Hugo répond à Homère",
      texte: "Un rire tellement inextinguible qu’Homère eût pris tous ces manants pour des dieux.",
      source: "Victor Hugo, Notre-Dame de Paris",
      lien: "La foule rit d’un concours de grimaces. Hugo fait un clin d’œil au rire des dieux d’Homère, celui de l’anecdote."
    },
    jeu: {
      apercu: "Inextinguible, ou pas ?",
      type: "tri", titre: "Inextinguible, ou pas ?", oui: "Inextinguible", non: "Pas du tout",
      cartes: [
        ["Un fou rire au pire moment", true, "Plus on essaie de s’arrêter, plus il repart."],
        ["Une bougie d’anniversaire ordinaire", false, "Un souffle, et c’est fini."],
        ["La soif d’apprendre", true, "Le mot se dit aussi d’une envie que rien ne calme."],
        ["Un feu que rien ne parvient à éteindre", true, "C’est le sens propre du mot."],
        ["Une averse de cinq minutes", false, "Elle s’arrête toute seule, juste après ton arrivée."]
      ]
    },
    atoi: {
      apercu: "Fais raconter un fou rire",
      phrase: "On a eu un fou rire inextinguible.",
      quand: "Quand tu racontes un moment où personne n’arrivait à s’arrêter de rire.",
      question: "C’est quoi, ton dernier fou rire inextinguible ?"
    }
  },
  {
    mot: "Quolibet",
    definition: "Plaisanterie moqueuse lancée à quelqu’un.",
    scene: "Il arrive en chaussettes jaunes. Les quolibets fusent : « Tu as marché dans une omelette ? »",
    tableau: "liberte",
    origine: {
      apercu: "« Ce qui te plaît »",
      texte: "Du latin « quod libet », ce qui plaît. Au départ, rien de moqueur : c’était une question posée sur le sujet de son choix.",
      plus: "On lance, on essuie ou on subit des quolibets. Ils viennent rarement seuls."
    },
    anecdote: {
      apercu: "La foire aux questions du Moyen Âge",
      texte: "À l’université, les maîtres organisaient de temps en temps un débat solennel très spécial, la dispute « de quolibet ». Le public pouvait poser la question de son choix. Thomas d’Aquin, entre autres, s’est illustré dans cet exercice.",
      chute: "Le débat savant a laissé son nom à une simple moquerie. De « demande ce qu’il te plaît », on est passé à « tu as marché dans une omelette ? »."
    },
    citation: {
      apercu: "Le public de Hugo adore ça",
      texte: "Un quolibet est tout de suite compris à Paris, et par conséquent toujours applaudi.",
      source: "Victor Hugo, Notre-Dame de Paris",
      lien: "Dans le roman, le public applaudit un bon mot de Coppenole, un marchand fier de son métier. Les étudiants, eux, couvrent leurs professeurs de quolibets."
    },
    jeu: {
      apercu: "Quolibet, ou compliment ?",
      type: "tri", titre: "Quolibet, ou compliment ?", oui: "Quolibet", non: "Compliment",
      cartes: [
        ["« Joli manteau. Le rideau ne te manque pas ? »", true, "Le compliment du début n’était qu’un piège."],
        ["« Avec toi, une heure passe en cinq minutes. »", false, "Garde cette phrase, elle est belle."],
        ["« Tu chantes ? Tiens, voilà la pluie. »", true, "Moqueur, et météorologique."],
        ["« Ton explication était limpide. »", false, "Un vrai compliment, clair comme de l’eau."],
        ["« Belle coupe. C’est la tondeuse qui a gagné ? »", true, "Ça pique… comme la tondeuse."]
      ]
    },
    atoi: {
      apercu: "Désamorce la moquerie",
      phrase: "J’entends déjà les quolibets…",
      quand: "Quand tu arrives avec une chemise très voyante. En le disant en premier, tu mets les rieurs de ton côté.",
      question: "Quel est le quolibet le plus drôle qu’on t’ait lancé ?"
    }
  },
  {
    mot: "Rocambolesque",
    definition: "Plein de rebondissements invraisemblables.",
    scene: "Une évasion en hélicoptère, un faux passeport, une perruque, une poursuite en scooter. L’histoire est tellement rocambolesque qu’on la croirait inventée.",
    tableau: "temeraire",
    origine: {
      apercu: "Un héros devenu adjectif",
      texte: "De Rocambole, le héros d’un feuilleton à succès de Ponson du Terrail. L’auteur commence la série en 1857 et lui consacre neuf romans. Ses aventures sont si invraisemblables que son nom est entré dans la langue.",
      plus: "La rocambole est aussi une sorte d’ail. Elle, au moins, reste tranquille."
    },
    anecdote: {
      apercu: "La phrase qu’il n’a pas écrite",
      texte: "Ponson du Terrail écrit très vite, et sans se relire. On se moque de son style en citant cette phrase : « Elle avait les mains aussi froides que celles d’un serpent. »",
      chute: "Sauf qu’elle n’est pas de lui : c’est un journaliste du Figaro qui l’a inventée pour le parodier. Certains ont fini par croire qu’elle était vraie. Même sa réputation est devenue un feuilleton."
    },
    citation: {
      apercu: "Rocambole, au fond d’une tombe",
      texte: "Nous sommes dans une tombe, vous dis-je, et on ne sort pas d’une tombe…",
      source: "Rocambole, drame d’Anicet-Bourgeois, Ponson du Terrail et Blum, 1864",
      lien: "C’est Rocambole qui parle. Dans une histoire rocambolesque, « impossible » est rarement le dernier mot."
    },
    jeu: {
      apercu: "Invente ton feuilleton",
      type: "histoire", titre: "Invente ton feuilleton",
      choix: [
        ["Qui ?", ["Un notaire en pyjama", "Une championne de pétanque", "Le chat du voisin"]],
        ["Où ?", ["dans un train de nuit", "au milieu d’un mariage", "sur les toits de l’Opéra"]],
        ["Puis quoi ?", ["s’enfuit en montgolfière", "se fait passer pour un prince", "plonge dans un gâteau de trois étages"]]
      ],
      recit: "{0} surgit {1}, {2}, puis revient une heure plus tard… chercher son parapluie.",
      fin: "Rocambolesque ! Lis-le à voix haute, avec le plus grand sérieux."
    },
    atoi: {
      apercu: "Commence par un bon suspense",
      phrase: "Il m’est arrivé un truc rocambolesque.",
      quand: "Juste avant de raconter une galère pleine de rebondissements. Puis fais une petite pause : tout le monde attend la suite.",
      question: "C’est quoi, le trajet le plus rocambolesque de ta vie ?"
    }
  }
];
