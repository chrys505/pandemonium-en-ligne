// La sélection de la démo : peu de mots, mais de bons mots.
// Chaque jour, selon les révisions en attente : 1 à 3 mots, pris parmi les mots faciles (motsFaciles, dans contenus/sortie.js) et les mots de panache (ci-dessous).
const motsPanache = [
  "Épithalame", "Méphitique", "Syzygie", "Anamorphose", "Thaumaturge", "Cacochyme", "Chafouin", "Histrion",
  "Gastrolâtre", "Sylphe", "Fantasmagorie", "Balivernes", "Pérégrination", "Célérité", "Algarade",
  "Donquichottesque", "Bovarysme", "Hippogriffe", "Mandragore", "Nécromancien", "Parrhésie", "Cramignole",
  "Amphigouri", "Substantifique moelle", "Derechef", "Anachorète", "Byzantin", "Hobereau",
  "Tellement quellement", "Pindarique", "Rembruni", "Turlupiner", "Tournebouler", "Folâtrer", "Ergoter",
  "Coterie", "Valétudinaire", "Simagrées", "Velléité", "Palabres", "Patelin", "Golem", "Momerie",
  "Apoplectique", "Vociférer", "Indéfectible", "Incommensurable", "Lancinant", "Orée", "Rictus", "Glaner"
];

// Des mots trop proches : jamais ensemble dans les réponses d'une même question, ce serait injuste
const motsProches = [
  ["Pantois", "Éberlué", "Ahuri", "Abasourdi", "Perplexe", "Déconcertant", "Hagard"],
  ["Farfelu", "Saugrenu", "Rocambolesque", "Incongru", "Risible", "Burlesque", "Désopilant", "Atypique", "Énergumène", "Lubie"],
  ["Volubile", "Loquace", "Verve", "Papoter", "Caquet", "Palabres"],
  ["Laconique", "Concis", "Succinct"],
  ["Flegme", "Flegmatique", "Placide", "Indolent", "Oisiveté", "Dilettante"],
  ["Désuétude", "Archaïque", "Obsolète", "Naguère"],
  ["Ronchon", "Bougonner", "Renfrogné", "Furibond", "Rembruni", "Vociférer", "Algarade", "Apoplectique"],
  ["Goguenard", "Narquois", "Narguer", "Irrévérencieux", "Toiser"],
  ["Épris", "S'enticher", "Idylle", "Idyllique", "Enjôleur", "Minauder"],
  ["Tatillon", "Pointilleux", "Chipoter", "Ergoter"],
  ["Tergiverser", "Éluder", "Esquiver", "Rétropédaler", "Circonspect", "Réticence", "Tiraillé", "Ambivalent", "Velléité"],
  ["Versatile", "Volage", "Girouette", "Frivole", "Futile", "Trivial", "Peccadille"],
  ["Prosaïque", "Trivial", "Insipide", "Morne", "Austère", "Fastidieux"],
  ["Inéluctable", "Implacable", "Imminent", "Péremptoire", "Irrépressible"],
  ["Ingénu", "Candeur", "Nigaud", "Empoté"],
  ["Allégresse", "Jubiler", "Guilleret", "Plénitude", "Délectation", "Griserie", "Ferveur", "Savourer", "Se bidonner"],
  ["Boutade", "Calembour", "Facétie", "Espièglerie", "Badinage", "Incartade"],
  ["Fastueux", "Exorbitant", "Bombance", "Prodiguer"],
  ["Rengaine", "Ressasser", "Sempiternel", "Leitmotiv", "Derechef", "Obnubilé"],
  ["Immuable", "Impérissable", "Indélébile", "Indéfectible"],
  ["Bévue", "Peccadille", "Incartade"],
  ["Dépit", "Désarroi", "Désillusion", "Émoi", "Tournebouler", "Turlupiner", "Lancinant"],
  ["En catimini", "À la dérobée", "Escamoter", "Fureter"],
  ["Hétéroclite", "Éclectique", "Foisonnement", "Dichotomie"],
  ["Humer", "Effluves", "Méphitique"],
  ["Pédant", "Pompeux", "Péremptoire", "Pindarique"],
  ["Fortuit", "Inopinément"],
  ["Sciemment", "À bon escient"],
  ["Batifoler", "Folâtrer", "Badinage"],
  ["Balivernes", "Amphigouri", "Équivoque", "Nébuleux", "Décousu", "Digression", "Byzantin"],
  ["Cacochyme", "Valétudinaire", "Patraque", "Fourbu"],
  ["Simagrées", "Momerie", "Minauder", "Histrion", "Patelin", "Chafouin"],
  ["Thaumaturge", "Nécromancien"], ["Célérité", "En un tournemain"], ["Hippogriffe", "Sylphe", "Golem"],
  ["Élucider", "Probant"], ["Arborer", "Affubler", "Endimanché", "Cramignole"], ["Illusoire", "Onirique", "Insaisissable", "Fantasmagorie"],
  ["Téméraire", "Aplomb", "Prouesse"], ["Appétence", "Enclin", "Gastrolâtre"], ["D'arrache-pied", "Tellement quellement"],
  ["Malléable", "Versatile"], ["Tintamarre", "Vociférer"], ["Incommensurable", "Exorbitant", "Indicible"]
];
