// « 5 minutes avant de sortir » : réviser, se cultiver un peu, et partir l'esprit plus rempli (direction du 2026-11-28)
// Pour chaque sortie : des questions à poser, des conseils, et le mot de la fin.
const sorties = {
  date: {
    icone: "💘",
    nom: "Un rendez-vous amoureux",
    court: "Un date",
    questions: [
      "Quel est le dernier truc qui t'a fait rire aux larmes ?",
      "Si tu pouvais vivre une journée dans une autre époque, laquelle tu choisirais ?",
      "C'est quoi, le meilleur conseil qu'on t'ait jamais donné ?",
      "Tu as un livre, un film ou une chanson qui t'a changé un peu ?",
      "Qu'est-ce que tu ferais si tu avais une année entière de libre ?",
      "Quel est ton plaisir coupable, celui que tu n'avoues pas facilement ?",
      "Il y a un endroit où tu te sens vraiment chez toi ?",
      "Qu'est-ce que tu aimais faire enfant et que tu as arrêté ?",
      "Tu préfères les gens qui parlent beaucoup ou ceux qui écoutent ?",
      "Quel est le mot que tu trouves le plus beau ?"
    ],
    conseils: [
      "Pose une question, puis écoute vraiment la réponse : la deuxième question, celle qui rebondit, vaut plus que la première.",
      "Un mot rare se glisse comme un parfum : une fois, légèrement. Trois fois, ça devient un exposé.",
      "Raconte une anecdote, pas un CV. On se souvient d'une histoire, pas d'une liste.",
      "Si un silence s'installe, souris : un silence tranquille, c'est déjà de la complicité.",
      "Avoue une petite maladresse ou une petite ignorance : ça rend plus aimable qu'un sans-faute."
    ],
    fin: "Va, et sois toi-même, en un peu plus cultivé."
  },
  famille: {
    icone: "🍽️",
    nom: "Un repas de famille",
    court: "Un repas de famille",
    questions: [
      "Demande aux plus anciens : « C'était comment, ici, quand vous aviez mon âge ? »",
      "« Quel est le pire repas de fête dont vous vous souvenez ? »",
      "« Qui, dans la famille, a fait la plus grosse bêtise ? »",
      "« C'était quoi votre premier travail, et combien vous gagniez ? »",
      "« Il y a une recette de famille qu'il faudrait absolument sauver ? »",
      "« Quel est le voyage qui vous a le plus marqués ? »",
      "« Comment vous vous êtes rencontrés, déjà ? » (à poser à un couple, ça marche à chaque fois)",
      "« Quelle chanson vous rappelle votre jeunesse ? »"
    ],
    conseils: [
      "Le meilleur sujet à table, ce sont les souvenirs des autres : fais parler les anciens, ils adorent ça et tu apprendras des choses.",
      "Garde ton mot rare pour le dessert : c'est là qu'on a le temps de demander « ça veut dire quoi ? ».",
      "Si la conversation glisse vers un sujet qui fâche, une anecdote surprenante est la meilleure des bouées.",
      "Une citation bien placée fait sourire un grand-parent ; trois citations, et tu deviens « le savant de la famille ».",
      "Pose une question aux plus jeunes aussi : c'est souvent eux qui savent ce qui se passe dans le monde."
    ],
    fin: "Va, et que le repas soit plus savoureux que le plat."
  },
  amis: {
    icone: "🥂",
    nom: "Une soirée entre amis",
    court: "Une soirée",
    questions: [
      "« Vous saviez que… ? » : lance l'anecdote, et laisse-les deviner la chute.",
      "« Si on devait tous partir sur une île déserte, qui survivrait le plus longtemps ? »",
      "« Quel est le pire conseil qu'on vous ait donné ? »",
      "« C'est quoi, l'objet le plus inutile que vous ayez acheté ? »",
      "« Si vous pouviez avoir le talent de quelqu'un d'autre, ce serait lequel ? »",
      "« Quelle est l'idée reçue que vous avez crue le plus longtemps ? »",
      "« Quel mot vous énerve sans raison ? »",
      "« Quel film tout le monde adore et que vous trouvez nul ? »"
    ],
    conseils: [
      "Lance le défi : place ton mot rare dans la conversation sans que personne ne le remarque. Si quelqu'un relève, tu as gagné quand même.",
      "Une anecdote se raconte comme une blague : garde la chute pour la fin, et regarde les visages.",
      "Le mot rare fait plus d'effet s'il arrive dans une phrase banale : « Passe-moi les chips, ce silence devient méphitique. »",
      "Si tu cites quelqu'un, dis qui : « Comme disait Voltaire… » ouvre toujours une petite discussion.",
      "Pose ta question à toute la tablée : les meilleures soirées, ce sont celles où tout le monde a parlé."
    ],
    fin: "Va, et que ce soit toi qu'on cite demain."
  },
  culture: {
    icone: "🎭",
    nom: "Une sortie culturelle",
    court: "Une sortie",
    questions: [
      "Devant une œuvre : « Qu'est-ce que tu vois en premier ? » Personne ne voit la même chose.",
      "« Si tu pouvais emporter une seule œuvre chez toi, laquelle ? »",
      "« Tu crois que l'artiste voulait dire quoi, là ? » Puis lis le cartel, pour comparer.",
      "« Qu'est-ce qui t'a le plus surpris ? »",
      "« Tu aurais aimé vivre à cette époque ? »",
      "« Si c'était un plat, ce serait quoi ? »"
    ],
    conseils: [
      "Regarde une œuvre une minute entière sans lire le cartel : c'est long, et c'est là que tout commence.",
      "Un mot technique bien employé (nef, ogive, polyptyque, patine…) vaut mieux qu'un long discours.",
      "Après le spectacle, ne donne pas ton avis tout de suite : demande d'abord celui des autres.",
      "Une anecdote sur l'artiste ou sur l'époque rend une visite inoubliable.",
      "Tu as le droit de ne pas aimer : dis pourquoi, c'est encore plus intéressant."
    ],
    fin: "Va, et reviens avec une chose de plus dans les yeux."
  }
};

// Les mots faciles à placer : soutenus, mais naturels dans une conversation (choisis à la main le 2026-11-29)
const motsFaciles = [
  "Tergiverser", "Pantois", "Narquois", "Désuétude", "Galvauder", "Immuable", "Ingénu", "Prosaïque", "Trivial",
  "Minauder", "Ambivalent", "Éberlué", "Enclin", "Hétéroclite", "Irrévérencieux", "Onirique", "Rétropédaler",
  "Tiraillé", "Versatile", "Allégresse", "Aplomb", "Appétence", "Archaïque", "Embruns", "Effluves", "Envenimer",
  "Illusoire", "Inopinément", "Malléable", "Risible", "Ronchon", "Tatillon", "Ahuri", "Austère", "Boutade",
  "Burlesque", "Désarroi", "Digression", "Éclectique", "Farfelu", "Rocambolesque", "Fortuit", "Frivole",
  "Galvaniser", "Goguenard", "Hagard", "Humer", "Impérissable", "Implacable", "Inéluctable", "Insipide",
  "Nébuleux", "Oisiveté", "Pédant", "Perplexe", "Pittoresque", "Pompeux", "Prodiguer", "Renfrogné", "Sciemment",
  "Guilleret", "Hirsute", "Toiser", "S'enticher", "Affable", "Peccadille", "Émoi", "Indicible", "Éluder",
  "Péricliter", "Volubile", "Leitmotiv", "Tacite", "Élucider", "Furibond", "Flegme", "Indolent", "Laconique",
  "Enjôleur", "Fureter", "Épris", "Prouesse", "Morne", "Bévue", "Circonspect", "Empoté", "Probant",
  "Endimanché", "Dichotomie", "Lubie", "Tintamarre", "Bombance", "Fourbu", "Flegmatique", "Péremptoire",
  "Dilettante", "Choyer", "Abasourdi", "Imminent", "Fastueux", "Bougonner", "Équivoque", "Incongru", "Ferveur",
  "Candeur", "Autodérision", "Badinage", "Chipoter", "Concis", "Déconcertant", "Décousu", "Dépit", "Désillusion",
  "Emblématique", "Esquiver", "Exorbitant", "Fastidieux", "Foisonnement", "Futile", "Girouette", "Idyllique",
  "Insaisissable", "Jubiler", "Loquace", "Narguer", "Obnubilé", "Obsolète", "Papoter", "Péripétie", "Plénitude",
  "Pointilleux", "Ressasser", "Rétorquer", "Savourer", "Succinct", "Trinquer", "Volage", "Atypique", "Verve",
  "Idylle", "Calembour", "Téméraire", "Désopilant", "Réticence", "Énergumène", "Nigaud", "Facétie", "Caquet",
  "Indélébile", "Naguère", "En un tournemain", "Espièglerie", "Irrépressible", "À bon escient", "À la dérobée",
  "Quintessence", "De guingois", "En catimini", "Griserie", "Sempiternel", "Batifoler", "Délectation",
  "D'arrache-pied", "Placide", "Rengaine", "Se bidonner", "Arborer", "Saugrenu", "Patraque", "Escamoter", "Affubler", "Incartade"
];
