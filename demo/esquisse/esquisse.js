// L'esquisse « le mot du jour, et tout ce qui en découle ».
// Un mot, cinq gouttes : son origine, son anecdote, sa citation, son jeu, et une façon de s'en servir.
(function () {
  "use strict";

  const CLE = "pandemonium-esquisse";
  const GOUTTES = [["origine", "Son origine"], ["anecdote", "Son anecdote"], ["citation", "Sa citation"], ["jeu", "Son jeu"], ["atoi", "À toi"]];
  const LEURRES = ["Saugrenu", "Goguenard", "Laconique", "Placide"];

  function neuf() { return { jour: 0, faites: {}, rappels: {} }; }
  let etat = neuf();
  try {
    const lu = JSON.parse(localStorage.getItem(CLE) || "{}");
    if (lu && typeof lu === "object") etat = { jour: JOURS[lu.jour] ? lu.jour : 0, faites: lu.faites || {}, rappels: lu.rappels || {} };
  } catch (e) { /* mémoire illisible : on repart à zéro */ }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* l'esquisse marche quand même */ } }

  const $ = function (id) { return document.getElementById(id); };
  function joli(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; })
      .replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« ");
  }
  function melanger(l) {
    const c = l.slice();
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = c[i]; c[i] = c[j]; c[j] = t; }
    return c;
  }
  function mot() { return JOURS[etat.jour]; }
  function faites() { return etat.faites[mot().mot] || []; }
  function faire(id) { const f = faites(); if (f.indexOf(id) === -1) etat.faites[mot().mot] = f.concat(id); sauver(); }
  function prochaine() { return GOUTTES.findIndex(function (g) { return faites().indexOf(g[0]) === -1; }); }
  // Le mot du jour ressort en doré dans les textes : on le revoit partout
  function dorer(t) { return joli(t).replace(new RegExp("(" + mot().mot + "s?)", "gi"), "<mark>$1</mark>"); }

  // ---------- L'accueil : le mot, puis le filet ----------
  function rendreAccueil() {
    const m = mot(), f = faites(), n = prochaine(), veille = etat.jour > 0 ? JOURS[etat.jour - 1].mot : "";
    $("fond").style.backgroundImage = 'url("../tableaux/' + m.tableau + '.jpg")';
    $("accueil").innerHTML =
      (veille && !etat.rappels[veille] ? '<button class="hier" type="button" data-action="hier"><b>Et le mot d’hier ?</b> Une question, dix secondes.</button>' : "") +
      '<p class="sur">Le mot du jour</p><h1 class="mot">' + m.mot + '</h1><p class="definition">' + joli(m.definition) + '</p><p class="scene-mot">' + joli(m.scene) + "</p>" +
      (n === -1 ? '<p class="note">Ce mot n’a plus de secret pour toi. Demain, une petite question pour vérifier.</p>'
        : '<button class="bouton or large" type="button" data-goutte="' + n + '">' + (f.length ? "Continuer" : "Laisser couler") + "</button>" +
          '<p class="note">5 gouttes, environ 3 minutes</p>') +
      '<h2 class="decoule">Et voici ce qui en découle</h2><ol class="filet" style="--part:' + (f.length / GOUTTES.length) + '">' +
      GOUTTES.map(function (g, i) {
        const fait = f.indexOf(g[0]) !== -1;
        return '<li class="' + (fait ? "faite" : i === n ? "suivante" : "") + '"><button type="button" data-goutte="' + i + '">' +
          '<svg class="goutte" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 3C16 3 4 16.500 4 25a12 12 0 0 0 24 0C28 16.500 16 3 16 3z"/></svg>' +
          "<span><b>" + g[1] + (fait ? '<span class="invisible"> (vu)</span>' : "") + "</b><small>" + joli(m[g[0]].apercu) + "</small></span></button></li>";
      }).join("") + "</ol>";
    $("jours").innerHTML = "<span>Échantillon</span>" + JOURS.map(function (j, i) {
      return '<button type="button" data-jour="' + i + '"' + (i === etat.jour ? ' aria-current="true"' : "") + ' aria-label="Jour ' + (i + 1) + " : " + j.mot + '">' + (i + 1) + "</button>";
    }).join("");
  }

  // ---------- Une goutte à la fois ----------
  let ouverte = -1, partie = null;

  function afficher(html, bouton, action) {
    $("scene").innerHTML = '<div class="carte-scene">' + html + "</div>";
    barre(bouton, action);
    $("scene").scrollTop = 0;
    $("scene").focus({ preventScroll: true });
  }
  function barre(bouton, action) {
    $("seance-bas").innerHTML = bouton ? '<button class="bouton or large" type="button" data-action="' + (action || "suivant") + '">' + bouton + "</button>" : "";
  }
  function ouvrir(i) {
    ouverte = i;
    $("rappel-mot").textContent = mot().mot;
    $("position").textContent = i + 1 + " / " + GOUTTES.length;
    if (!$("seance").open) $("seance").showModal();
    VUES[GOUTTES[i][0]](mot()[GOUTTES[i][0]]);
  }
  function titre(t) { return '<p class="sur">' + t + "</p>"; }

  const VUES = {
    origine: function (o) {
      afficher(titre("Son origine") + '<h2 class="titre-scene">' + joli(o.apercu) + '</h2><p class="recit">' + joli(o.texte) + '</p><p class="origine">' + joli(o.plus) + "</p>", "Continuer");
    },
    anecdote: function (a) {
      afficher(titre("Son anecdote") + '<h2 class="titre-scene">' + joli(a.apercu) + '</h2><p class="recit">' + joli(a.texte) + '</p><p class="recit passage" id="chute" tabindex="-1" hidden>' + dorer(a.chute) + "</p>", "Et la chute ?", "chute");
    },
    citation: function (c) {
      afficher(titre("Sa citation") + '<blockquote class="grande-citation">' + dorer("« " + c.texte + " »") + '</blockquote><p class="auteur">' + joli(c.source) + '</p><p class="origine">' + joli(c.lien) + "</p>", "Continuer");
    },
    jeu: function (j) { if (j.type === "tri") lancerTri(j); else lancerHistoire(j); },
    atoi: function (a) {
      afficher(titre("À toi") + '<h2 class="titre-scene">' + joli(a.apercu) + '</h2><p class="sous">La phrase à placer</p><p class="grande-question a-dire">' + dorer("« " + a.phrase + " »") +
        '</p><p class="origine">' + joli(a.quand) + '</p><p class="sous">La question à poser</p><p class="recit a-dire">' + dorer("« " + a.question + " »") + "</p>", "Je vais le placer");
    }
  };

  // ---------- Jeu 1 : trier ----------
  function lancerTri(j) { partie = { i: 0, bons: 0, jeu: j }; carteTri(); }
  function carteTri() {
    const j = partie.jeu, c = j.cartes[partie.i];
    if (!c) {
      const tout = partie.bons === j.cartes.length;
      afficher(titre("Son jeu") + '<h2 class="titre-scene">' + partie.bons + " sur " + j.cartes.length + (tout ? ", sans faute !" : "") + '</h2><p class="recit">' +
        (tout ? "Tu as le mot bien en main." : "Les pièges font partie du jeu : c’est comme ça qu’on retient les nuances.") + '</p><p><button class="lien" type="button" data-action="rejouer">Rejouer</button></p>', "Continuer");
      return;
    }
    afficher(titre("Son jeu") + '<h2 class="titre-scene">' + joli(j.titre) + '</h2><p class="score">Carte ' + (partie.i + 1) + " sur " + j.cartes.length + '</p><p class="carte-tri">' + joli(c[0]) + "</p>" +
      '<div class="choix tri"><button type="button" data-tri="1">' + j.oui + '</button><button type="button" data-tri="0">' + j.non + '</button></div><div class="retour" id="retour" role="status"></div>', "");
  }
  function trier(b) {
    const c = partie.jeu.cartes[partie.i], juste = (b.dataset.tri === "1") === c[1];
    if (juste) partie.bons++;
    partie.i++;
    marquer("[data-tri]", function (x) { return (x.dataset.tri === "1") === c[1]; }, b);
    $("retour").innerHTML = "<b>" + (juste ? "Exact." : "Raté.") + "</b> " + joli(c[2]);
    suite(partie.i < partie.jeu.cartes.length ? "Carte suivante" : "Voir mon score", "carte");
  }
  // Montre la bonne réponse et, si besoin, l'erreur
  function marquer(selecteur, estBonne, choisi) {
    $("scene").querySelectorAll(selecteur).forEach(function (x) {
      x.disabled = true;
      if (estBonne(x)) x.classList.add("juste"); else if (x === choisi) x.classList.add("faux");
    });
  }
  function suite(bouton, action) {
    barre(bouton, action);
    $("retour").scrollIntoView({ block: "nearest" });
    $("seance-bas").firstElementChild.focus({ preventScroll: true });
  }

  // ---------- Jeu 2 : composer une histoire ----------
  function lancerHistoire(j) {
    partie = { jeu: j, choix: j.choix.map(function () { return -1; }) };
    afficher(titre("Son jeu") + '<h2 class="titre-scene">' + joli(j.titre) + "</h2>" + j.choix.map(function (g, k) {
      return '<fieldset class="groupe-choix"><legend>' + joli(g[0]) + "</legend><div>" + g[1].map(function (o, i) {
        return '<button type="button" aria-pressed="false" data-groupe="' + k + '" data-option="' + i + '">' + joli(o) + "</button>";
      }).join("") + "</div></fieldset>";
    }).join("") + '<div class="feuilleton" id="retour" role="status"></div>', "");
  }
  function choisir(b) {
    const k = Number(b.dataset.groupe), j = partie.jeu, avant = partie.choix.indexOf(-1) !== -1;
    partie.choix[k] = Number(b.dataset.option);
    $("scene").querySelectorAll('[data-groupe="' + k + '"]').forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    if (partie.choix.indexOf(-1) !== -1) return;
    const recit = j.recit.replace(/\{(\d)\}/g, function (tout, n) { return j.choix[n][1][partie.choix[n]]; });
    $("retour").innerHTML = '<p class="recit passage">' + joli(recit) + '</p><p class="origine">' + dorer(j.fin) + "</p>";
    if (avant) barre("Continuer");
    $("retour").scrollIntoView({ block: "nearest" });
  }

  // ---------- Le mot d'hier : c'est en le revoyant qu'on le retient ----------
  function ouvrirHier() {
    const m = JOURS[etat.jour - 1];
    ouverte = -1;
    $("rappel-mot").textContent = "Le mot d’hier";
    $("position").textContent = "";
    if (!$("seance").open) $("seance").showModal();
    afficher(titre("Tu t’en souviens ?") + '<p class="enonce">' + joli(m.definition) + '</p><div class="choix">' +
      melanger(melanger(LEURRES).slice(0, 3).concat(m.mot)).map(function (x) { return '<button type="button" data-hier="' + x + '">' + x + "</button>"; }).join("") +
      '</div><div class="retour" id="retour" role="status"></div>', "");
  }
  function repondreHier(b) {
    const m = JOURS[etat.jour - 1], juste = b.dataset.hier === m.mot;
    marquer("[data-hier]", function (x) { return x.dataset.hier === m.mot; }, b);
    if (juste) etat.rappels[m.mot] = true;
    sauver();
    $("retour").innerHTML = juste ? "<b>" + m.mot + ".</b> Il est toujours là." : "<b>C’était " + m.mot + ".</b> La question reste sur l’accueil : retente ta chance quand tu veux.";
    suite("Revenir au mot du jour", "quitter");
  }

  // ---------- Les gestes ----------
  function fermer() { if ($("seance").open) $("seance").close(); ranger(); }
  function ranger() {
    if ($("seance").open) return; // rouverte entre-temps : on n'y touche pas
    ouverte = -1;
    partie = null;
    rendreAccueil();
  }
  const ACTIONS = {
    quitter: fermer,
    hier: ouvrirHier,
    carte: carteTri,
    rejouer: function () { lancerTri(partie.jeu); },
    chute: function () {
      $("chute").hidden = false;
      barre("Continuer");
      $("chute").focus({ preventScroll: true });
      $("chute").scrollIntoView({ block: "nearest" });
    },
    suivant: function () {
      if (ouverte < 0) return;
      faire(GOUTTES[ouverte][0]);
      const n = prochaine();
      if (n === -1) fermer(); else ouvrir(n);
    }
  };
  document.addEventListener("click", function (e) {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.action) ACTIONS[d.action]();
    else if (d.goutte) ouvrir(Number(d.goutte));
    else if (d.jour) { etat.jour = Number(d.jour); sauver(); rendreAccueil(); window.scrollTo(0, 0); $("jours").querySelector("[aria-current]").focus({ preventScroll: true }); }
    else if (d.tri) trier(b);
    else if (d.option) choisir(b);
    else if (d.hier) repondreHier(b);
  });
  $("seance").addEventListener("close", ranger); // touche Échap ou geste retour

  rendreAccueil();
})();
