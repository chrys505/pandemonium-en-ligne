// Pandémonium des mots, démo recentrée.
// Une seule boucle : découvrir quelques mots, les retrouver, les revoir au bon moment, s'en servir en sortant.
// Tout reste sur l'appareil, dans une mémoire séparée de l'appli complète.
(function () {
  "use strict";

  const CLE = "pandemonium-demo";
  const DELAIS = [1, 1, 3, 7, 16, 35]; // plus un mot est su, plus il revient tard (en jours)
  const RETENU = 4;                   // à partir de la 4e goutte, le mot est retenu
  const MAX_REVOIR = 10;              // pas plus de 10 révisions par séance : ça reste court
  const TABLEAUX = [
    ["pandemonium", "Pandemonium, John Martin"],
    ["temeraire", "Le Dernier Voyage du Téméraire, William Turner"],
    ["voyageur", "Le Voyageur contemplant une mer de nuages, Caspar David Friedrich"],
    ["liberte", "La Liberté guidant le peuple, Eugène Delacroix"],
    ["meduse", "Le Radeau de la Méduse, Théodore Géricault"]
  ];

  // ---------- La mémoire ----------
  function etatNeuf() { return { mots: {}, jour: null, seance: null, faite: "", serie: 0, histoires: [], histoire: "", trio: null, decalage: 0 }; }
  function charger() {
    try { return Object.assign(etatNeuf(), JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) { return etatNeuf(); }
  }
  let etat = charger();
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* mémoire indisponible : la démo marche quand même */ } }

  // ---------- Petits outils ----------
  const $ = function (id) { return document.getElementById(id); };
  function echapper(t) { return String(t || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // Texte prêt à afficher : « ? », « ! » et les guillemets ne se retrouvent jamais seuls à la ligne
  function joli(t) { return echapper(t).replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); }
  function citer(t) { return joli(t.indexOf("«") === -1 ? "« " + t + " »" : t); }
  function melanger(l) {
    const c = l.slice();
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = c[i]; c[i] = c[j]; c[j] = t; }
    return c;
  }
  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
  function simple(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/’/g, "'"); }

  function dateDans(n) { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + etat.decalage + (n || 0)); }
  function cle(n) { const d = dateDans(n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function joursAvant(c) {
    const p = c.split("-"), d = dateDans(0);
    return Math.round((Date.UTC(p[0], p[1] - 1, p[2]) - Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  }

  // ---------- Les mots ----------
  const parNom = new Map(mots.map(function (m) { return [m.mot, m]; }));
  const faciles = motsFaciles.filter(function (n) { return parNom.has(n); });
  const panache = motsPanache.filter(function (n) { return parNom.has(n); });
  const utiles = mots.map(function (m) { return m.mot; }).filter(function (n) { return niveauDuMot(n) === "utile" && fiches[n] && faciles.indexOf(n) === -1 && panache.indexOf(n) === -1; });

  function sceneDe(nom) {
    if (fiches[nom] && fiches[nom].scene) return fiches[nom].scene;
    const e = exemples[nom] || exemplesPlus[nom];
    return e && e[0] ? e[0][1] : "";
  }
  function aRevoir(n) {
    const limite = cle(n || 0);
    return Object.keys(etat.mots).filter(function (m) { return parNom.has(m) && etat.mots[m].prochain <= limite; })
      .sort(function (a, b) { return etat.mots[a].prochain < etat.mots[b].prochain ? -1 : etat.mots[a].prochain > etat.mots[b].prochain ? 1 : etat.mots[a].boite - etat.mots[b].boite; });
  }
  function apprendre(nom) { if (!etat.mots[nom]) etat.mots[nom] = { boite: 0, prochain: cle(1) }; }

  function noter(etape, juste) {
    if (etape.rattrapage) return; // la deuxième chance aide à retenir, mais ne change pas le rythme
    const b = etat.mots[etape.mot] || { boite: 0 };
    if (etape.type === "trouver") {
      b.boite = Math.max(b.boite, juste ? 1 : 0);
      b.prochain = cle(1);
    } else {
      b.boite = juste ? Math.min(b.boite + 1, 5) : Math.min(b.boite, 1);
      b.prochain = cle(DELAIS[b.boite]);
    }
    etat.mots[etape.mot] = b;
  }

  // Des réponses du même genre, sans synonyme piégeux
  function reponses(nom) {
    const interdits = new Set([nom]);
    motsProches.forEach(function (g) { if (g.indexOf(nom) !== -1) g.forEach(function (m) { interdits.add(m); }); });
    const base = panache.indexOf(nom) !== -1 ? panache : faciles, debut = simple(nom).slice(0, 4);
    const autres = melanger(base.filter(function (m) { return !interdits.has(m) && simple(m).slice(0, 4) !== debut; })).slice(0, 3);
    return melanger(autres.concat(nom));
  }

  // Cache le mot (et ses formes proches) dans un texte. Renvoie "" si le mot n'y est pas.
  function cacher(nom, texte) {
    const base = nom.replace(/^(se |s['’])/i, "");
    const seul = /^[\p{L}-]+$/u.test(base);
    const racine = (seul ? base.slice(0, Math.max(4, base.length - 2)) : base).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]");
    const motif = new RegExp("(^|[^\\p{L}])" + racine + (seul ? "\\p{L}*" : ""), "giu");
    let trouve = false;
    const t = texte.replace(motif, function (tout, avant) { trouve = true; return avant + "\u0001"; });
    return trouve ? t : "";
  }
  function avecTrou(t) { return joli(t).replace(/\u0001/g, '<span class="trou" role="img" aria-label="mot à trouver">&nbsp;</span>'); }

  // Le rythme s'adapte : plus il y a de mots à revoir, moins il y en a de nouveaux.
  // Sans ça, les révisions en retard s'accumulent et on oublie (vu en simulant 30 jours).
  function nombreDeNouveaux() { const n = aRevoir().length; return n <= 5 ? 3 : n <= 8 ? 2 : 1; }

  // ---------- Le jour : 1 à 3 mots et 1 histoire, choisis une fois pour toutes ----------
  function preparerJour() {
    if (etat.jour && etat.jour.date === cle(0)) return;
    const neufs = function (l) { return melanger(l.filter(function (m) { return !etat.mots[m]; })); };
    const reserve = neufs(faciles).concat(neufs(utiles));
    const choisis = reserve.slice(0, 2);
    const troisieme = neufs(panache)[0] || reserve[2];
    if (troisieme) choisis.push(troisieme);
    const combien = nombreDeNouveaux();
    if (combien === 2) choisis.splice(1, 1);                                          // un facile et un de panache
    if (combien === 1) choisis.splice(0, choisis.length, choisis[Object.keys(etat.mots).length % 3 === 2 ? choisis.length - 1 : 0]); // un de panache de temps en temps
    let restantes = quintAnecdotes.filter(function (a) { return etat.histoires.indexOf(a[0]) === -1; });
    if (!restantes.length) { etat.histoires = []; restantes = quintAnecdotes; }
    etat.jour = { date: cle(0), mots: choisis, histoire: melanger(restantes)[0][0] };
    etat.seance = null;
    sauver();
  }
  function histoireDe(titre) { return quintAnecdotes.find(function (a) { return a[0] === titre; }) || quintAnecdotes[0]; }

  function creerElixir() {
    const revoir = aRevoir().slice(0, MAX_REVOIR).map(function (m) { return { type: "revoir", mot: m }; });
    const voir = etat.jour.mots.map(function (m) { return { type: "voir", mot: m }; });
    const trouver = melanger(etat.jour.mots).map(function (m) { return { type: "trouver", mot: m }; });
    etat.seance = { genre: "elixir", date: etat.jour.date, i: 0, etapes: revoir.concat(voir, trouver, [{ type: "histoire", titre: etat.jour.histoire }, { type: "fin" }]) };
  }
  // Une séance commencée avant minuit compte pour le jour où elle a commencé
  function elixirFini(date) {
    if (etat.faite === date) return;
    const p = date.split("-"), v = new Date(p[0], p[1] - 1, p[2] - 1);
    const veille = v.getFullYear() + "-" + String(v.getMonth() + 1).padStart(2, "0") + "-" + String(v.getDate()).padStart(2, "0");
    etat.serie = etat.faite === veille ? etat.serie + 1 : 1;
    etat.faite = date;
  }

  // ---------- L'écran « Aujourd'hui » ----------
  function salut() {
    const h = new Date().getHours();
    return h < 5 ? "Douce nuit." : h < 12 ? "Belle matinée." : h < 18 ? "Belle après-midi." : "Belle soirée.";
  }
  function fiole(niveau, classe) {
    return '<div class="fiole ' + (classe || "") + (niveau >= 100 ? " pleine" : "") + '" aria-hidden="true"><i class="col"></i><i class="panse"><b style="height:' + niveau + '%"></b></i></div>';
  }
  function grandMot(nom, balise) { return "<" + balise + ' class="mot' + (nom.length > 13 ? " long" : "") + '">' + echapper(nom) + "</" + balise + ">"; }
  function gouttes(b) {
    let t = "";
    for (let i = 1; i <= 5; i++) t += '<i class="' + (i <= b ? "oui" : "") + '"></i>';
    return '<span class="gouttes" role="img" aria-label="' + pluriel(b, "goutte") + ' sur 5">' + t + "</span>";
  }
  function ligne(nom) {
    const b = etat.mots[nom];
    return '<button class="ligne" type="button" data-mot="' + echapper(nom) + '"><span><b>' + echapper(nom) + "</b><small>" + echapper(parNom.get(nom).definition) + "</small></span>" + (b ? gouttes(b.boite) : "") + "</button>";
  }

  function rendreJour() {
    const fait = etat.faite === cle(0), encore = aRevoir().length, s = etat.seance;
    const commence = s && s.genre === "elixir" && s.i > 0;
    let h = "<h1>" + salut() + "</h1>";
    if (!fait) {
      const nom = etat.jour.mots[0], n = Math.min(encore, MAX_REVOIR);
      h += '<p class="intro">Quelques mots par jour, et ils restent.</p>' +
        '<article class="jour">' + fiole(commence ? Math.round(s.i / (s.etapes.length - 1) * 100) : 8) +
        '<p class="sur">Le mot du jour</p>' + grandMot(nom, "h2") + '<p class="definition">' + joli(parNom.get(nom).definition) + "</p>" +
        '<button class="bouton or large" type="button" data-action="elixir">' + (commence ? "Reprendre l’élixir" : "Boire l’élixir du jour") + "</button>" +
        '<p class="note">' + (commence ? "Ta séance t’attend, là où tu l’as laissée."
          : (n ? pluriel(n, "mot") + " à revoir, " : "") + etat.jour.mots.length + (etat.jour.mots.length > 1 ? " nouveaux" : " nouveau") + ", 1 histoire · environ " + (n > 5 ? 4 : n ? 3 : 2) + " min") + "</p></article>";
    } else {
      const demain = aRevoir(1).length;
      h += '<p class="intro">L’élixir du jour est bu. À toi de jouer.</p>' +
        '<article class="jour">' + fiole(100) + '<p class="sur">' + (etat.jour.mots.length > 1 ? "Tes mots du jour" : "Ton mot du jour") + '</p><div class="du-jour">' + etat.jour.mots.map(ligne).join("") + "</div>" +
        (encore ? '<button class="bouton or large" type="button" data-action="revoir">Revoir ' + pluriel(Math.min(encore, MAX_REVOIR), "mot") + " de plus</button>"
          : '<button class="bouton or large" type="button" data-action="vers-sortir">M’en servir ce soir</button>') +
        '<p class="note">' + (demain ? "Demain, " + pluriel(demain, "mot") + (demain > 1 ? " t’attendent." : " t’attend.") : "À demain pour la suite.") + "</p></article>";
    }
    h += '<p class="note centre">' + echapper(tableauDuJour()[1]) + "</p>";
    $("ecran-jour").innerHTML = h;
  }

  // ---------- L'écran « Je sors » ----------
  function rendreSortir() {
    $("ecran-sortir").innerHTML = "<h1>Où vas-tu ?</h1>" +
      '<p class="intro">Trois mots, une histoire, une question. Cinq minutes, et tu pars l’esprit plus rempli.</p><div class="occasions">' +
      Object.keys(sorties).map(function (k) {
        return '<button class="occasion" type="button" data-sortie="' + k + '"><i aria-hidden="true">' + sorties[k].icone + "</i>" + echapper(sorties[k].nom) + "</button>";
      }).join("") + "</div>";
  }
  // Les mêmes trois mots toute la journée : d'abord ceux qu'on apprend déjà
  function trioDuJour() {
    if (etat.trio && etat.trio.date === cle(0)) return etat.trio;
    const choisir = function (liste, n) {
      const connus = melanger(liste.filter(function (m) { return etat.mots[m]; }));
      const nouveaux = liste.filter(function (m) { return !etat.mots[m]; }), duJour = etat.jour.mots;
      return connus.concat(nouveaux.filter(function (m) { return duJour.indexOf(m) !== -1; }),
        melanger(nouveaux.filter(function (m) { return duJour.indexOf(m) === -1; }))).slice(0, n);
    };
    const trio = choisir(faciles, 2).concat(choisir(panache, 1));
    etat.trio = { date: cle(0), mots: trio, connus: trio.filter(function (m) { return etat.mots[m]; }) };
    sauver();
    return etat.trio;
  }

  // ---------- L'écran « Mes mots » ----------
  function rendreMots() {
    const tous = Object.keys(etat.mots).filter(function (m) { return parNom.has(m); });
    const retenus = tous.filter(function (m) { return etat.mots[m].boite >= RETENU; });
    $("mots-bilan").innerHTML = tous.length ? '<div class="bilan"><p><b>' + (tous.length - retenus.length) + "</b>en route</p><p><b>" + retenus.length + "</b>" + (retenus.length > 1 ? "retenus" : "retenu") + "</p></div>" : '<p class="intro">Ce que tu apprends, et ce que tu retiens.</p>';
    rendreListe();
  }
  function rendreListe() {
    const q = simple($("recherche").value.trim());
    const zone = $("mots-liste");
    const groupe = function (titre, liste) { return liste.length ? '<h2 class="groupe">' + titre + "</h2>" + liste.map(ligne).join("") : ""; };
    if (q) {
      const note = function (m) { const n = simple(m.mot); return n.indexOf(q) === 0 ? 0 : n.indexOf(q) > 0 ? 1 : q.length > 3 && simple(m.definition).indexOf(q) !== -1 ? 2 : 9; };
      const r = mots.map(function (m) { return [note(m), m.mot]; }).filter(function (x) { return x[0] < 9; })
        .sort(function (a, b) { return a[0] - b[0] || a[1].localeCompare(b[1], "fr"); }).slice(0, 30).map(function (x) { return x[1]; });
      zone.innerHTML = r.length ? groupe("Dans le dictionnaire", r) : '<p class="vide">Ce mot n’est pas encore dans le dictionnaire.</p>';
      return;
    }
    const tous = Object.keys(etat.mots).filter(function (m) { return parNom.has(m); }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    if (!tous.length) { zone.innerHTML = '<p class="vide">Tes mots apparaîtront ici. Les premiers t’attendent dans l’élixir du jour.</p>'; return; }
    const dus = new Set(aRevoir());
    zone.innerHTML = groupe("À revoir", tous.filter(function (m) { return dus.has(m); })) +
      groupe("En route", tous.filter(function (m) { return !dus.has(m) && etat.mots[m].boite < RETENU; })) +
      groupe("Retenus", tous.filter(function (m) { return !dus.has(m) && etat.mots[m].boite >= RETENU; }));
  }

  // ---------- La fiche d'un mot ----------
  function ouvrirFiche(nom) {
    const m = parNom.get(nom);
    if (!m) return;
    const f = fiches[nom] || {}, b = etat.mots[nom], scene = sceneDe(nom);
    const plus = function (titre, t) { return t ? '<p class="origine"><b>' + titre + "</b> " + joli(t) + "</p>" : ""; };
    let suivi = "";
    if (b) {
      const j = joursAvant(b.prochain);
      suivi = '<div class="suivi">' + gouttes(b.boite) + (b.boite >= RETENU ? "Retenu. " : "") + (j <= 0 ? "À revoir aujourd’hui" : j === 1 ? "Revient demain" : "Revient dans " + j + " jours") + "</div>";
    }
    $("fiche-contenu").innerHTML = '<button class="rond" type="button" data-action="fermer-fiche" aria-label="Fermer">✕</button>' + grandMot(nom, "h2") +
      '<p class="definition">' + joli(m.definition) + "</p>" + (scene ? '<p class="scene-mot">' + joli(scene) + "</p>" : "") +
      plus("Quand le dire.", f.degainer) + plus("Attention.", f.piege) + plus("Aussi.", f.aussi) + plus("D’où il vient.", f.origine) +
      '<p class="langues"><b>EN</b> ' + echapper(m.anglais) + " &nbsp; <b>ES</b> " + echapper(m.espagnol) + "</p>" + (suivi || '<div class="suivi"></div>') +
      '<div class="rangee"><button class="bouton" type="button" data-action="ecouter" data-nom="' + echapper(nom) + '">Écouter</button>' +
      (b ? "" : '<button class="bouton or" type="button" data-action="apprendre" data-nom="' + echapper(nom) + '">Apprendre ce mot</button>') + "</div>" +
      (b ? '<p class="centre"><button class="lien" type="button" data-action="retirer" data-nom="' + echapper(nom) + '">Retirer de mes mots</button></p>' : "");
    if (!$("fiche").open) $("fiche").showModal();
    $("fiche").scrollTop = 0;
  }
  function ecouter(nom) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const p = new SpeechSynthesisUtterance(nom);
    p.lang = "fr-FR"; p.rate = 0.9;
    speechSynthesis.speak(p);
  }

  // ---------- La séance : une seule chose à la fois ----------
  let flux = null; // la séance ouverte : l'élixir et les révisions sont gardés dans etat.seance, une sortie non

  function ouvrirSeance(s) {
    flux = s;
    if (flux.etapes[flux.i].repondu) flux.i++; // on avait répondu avant de fermer
    if (!$("seance").open) $("seance").showModal();
    rendreEtape();
  }
  function suivant() {
    if (!flux) return;
    const e = flux.etapes[flux.i];
    if (e.type === "trio") { e.mots.forEach(apprendre); }
    if (e.type === "histoire" && flux.genre === "elixir") {
      etat.histoire = e.titre;
      if (etat.histoires.indexOf(e.titre) === -1) etat.histoires.push(e.titre);
    }
    if (flux.i >= flux.etapes.length - 1) { fermerSeance(); return; }
    flux.i++;
    rendreEtape();
  }
  // L'accueil se met à jour tout de suite. L'événement « close » peut arriver en retard : il ne sert
  // qu'à la touche Échap (ou au geste retour), et ne touche jamais une séance rouverte entre-temps.
  function fermerSeance() { if ($("seance").open) $("seance").close(); rangerSeance(); }
  function rangerSeance() {
    if (!flux || $("seance").open) return;
    if (flux.genre !== "sortie" && flux.i >= flux.etapes.length - 1) etat.seance = null;
    flux = null;
    sauver();
    rafraichir();
  }
  $("seance").addEventListener("close", rangerSeance);

  function rendreEtape() {
    const e = flux.etapes[flux.i], total = flux.etapes.length - 1;
    const part = total ? flux.i / total : 1;
    $("avancee").setAttribute("aria-valuemax", total);
    $("avancee").setAttribute("aria-valuenow", flux.i);
    $("avancee").firstElementChild.style.transform = "scaleX(" + part + ")";
    $("mini-liquide").style.height = Math.max(8, Math.round(part * 100)) + "%";
    const r = ETAPES[e.type](e);
    $("scene").innerHTML = '<div class="carte-scene ' + (r.classe || "") + '">' + r.html + "</div>";
    $("seance-bas").innerHTML = r.bouton ? '<button class="bouton or large" type="button" data-action="' + (r.action || "suivant") + '">' + r.bouton + "</button>" : "";
    $("scene").scrollTop = 0;
    $("scene").focus({ preventScroll: true });
    sauver();
  }

  function poserQuestion(e) {
    const nom = e.mot, b = etat.mots[nom];
    // Une fois sur deux en révision, le mot est à retrouver dans sa scène
    const trou = e.type === "revoir" && !e.rattrapage && b && b.boite % 2 === 1 ? cacher(nom, sceneDe(nom)) : "";
    const def = parNom.get(nom).definition;
    return {
      html: '<p class="sur">' + (e.rattrapage ? "On le retente" : e.type === "revoir" ? "Tu t’en souviens ?" : "Retrouve le mot") + "</p>" +
        '<p class="enonce">' + avecTrou(trou || cacher(nom, def) || def) + "</p>" +
        '<div class="choix">' + reponses(nom).map(function (m) { return '<button type="button" data-reponse="' + echapper(m) + '">' + echapper(m) + "</button>"; }).join("") + '</div><div id="retour" role="status"></div>'
    };
  }
  function repondre(choisi) {
    const e = flux.etapes[flux.i];
    if (e.repondu) return;
    const juste = choisi === e.mot;
    e.repondu = true;
    noter(e, juste);
    // Un mot raté revient une fois, plus loin dans la séance
    if (!juste && !e.rattrapage) {
      let place = flux.etapes.findIndex(function (x) { return x.type === "histoire" || x.type === "fin" || x.type === "fin-revision"; });
      if (place === -1) place = flux.etapes.length;
      flux.etapes.splice(place, 0, { type: e.type, mot: e.mot, rattrapage: true });
    }
    $("scene").querySelectorAll("[data-reponse]").forEach(function (b) {
      b.disabled = true;
      if (b.dataset.reponse === e.mot) b.classList.add("juste");
      else if (b.dataset.reponse === choisi) b.classList.add("faux");
    });
    const suite = juste ? (e.type === "revoir" && !e.rattrapage ? (etat.mots[e.mot].boite >= RETENU ? "Retenu ! " : "") + (DELAIS[etat.mots[e.mot].boite] === 1 ? "Il revient demain." : "Il revient dans " + DELAIS[etat.mots[e.mot].boite] + " jours.") : "C’est bien lui.")
      : e.rattrapage ? "Pas grave : tu le reverras demain." : "Tu vas le revoir dans un instant.";
    $("retour").innerHTML = '<p class="retour"><b>' + echapper(e.mot) + "</b> : " + joli(parNom.get(e.mot).definition) + "<br>" + suite + "</p>";
    $("seance-bas").innerHTML = '<button class="bouton or large" type="button" data-action="suivant">Continuer</button>';
    $("retour").scrollIntoView({ block: "nearest" });
    $("seance-bas").firstElementChild.focus({ preventScroll: true });
    sauver();
  }

  const ETAPES = {
    revoir: poserQuestion,
    trouver: poserQuestion,
    voir: function (e) {
      const f = fiches[e.mot] || {}, scene = sceneDe(e.mot), rare = panache.indexOf(e.mot) !== -1;
      const plus = f.origine ? "<b>D’où il vient.</b> " + joli(f.origine) : f.degainer ? "<b>Quand le dire.</b> " + joli(f.degainer) : "";
      return {
        html: '<p class="sur">' + (rare ? "Pour le panache" : "Nouveau mot") + "</p>" + grandMot(e.mot, "h2") +
          '<p class="definition">' + joli(parNom.get(e.mot).definition) + "</p>" +
          (scene ? '<p class="scene-mot">' + joli(scene) + "</p>" : "") + (plus ? '<p class="origine">' + plus + "</p>" : ""),
        bouton: "Continuer"
      };
    },
    histoire: function (e) {
      const a = histoireDe(e.titre);
      return {
        html: '<p class="sur">Une histoire à raconter</p><h2 class="titre-scene">' + joli(a[0]) + '</h2><p class="recit">' + joli(a[1]) + "</p>" +
          '<p class="passage" id="chute" tabindex="-1"' + (e.vue ? "" : " hidden") + ">" + joli(a[2]) + "</p>",
        bouton: e.vue ? "Continuer" : "Et la chute ?", action: e.vue ? "suivant" : "chute"
      };
    },
    fin: function () {
      elixirFini(flux.date);
      return {
        classe: "fin centre",
        html: fiole(100) + '<h2 class="titre-scene">L’élixir est bu.</h2><p class="recit">' +
          (etat.serie > 1 ? etat.serie + " jours de suite. " : "") + "Ce que tu viens d’apprendre reviendra demain. D’ici là, essaie de le placer.</p>",
        bouton: "Terminer"
      };
    },
    "fin-revision": function () {
      return { classe: "fin centre", html: fiole(100) + '<h2 class="titre-scene">C’est revu.</h2><p class="recit">Chaque mot reviendra juste avant que tu l’oublies.</p>', bouton: "Terminer" };
    },
    trio: function (e) {
      return {
        html: '<p class="sur">Trois mots à placer</p><div class="trio">' + e.mots.map(function (m) {
          const connu = e.connus.indexOf(m) !== -1;
          return "<div><h2>" + echapper(m) + "</h2><p>" + joli(parNom.get(m).definition) + "</p>" +
            (connu ? "<small>Tu l’apprends déjà</small>" : panache.indexOf(m) !== -1 ? "<small>Pour le panache, une seule fois</small>" : "") + "</div>";
        }).join("") + "</div>" + (e.connus.length < e.mots.length ? '<p class="note">Les nouveaux rejoignent tes mots : tu les reverras demain.</p>' : ""),
        bouton: "Continuer"
      };
    },
    question: function (e) {
      return { html: '<p class="sur">Une question à poser</p><p class="grande-question">' + citer(e.texte) + '</p><p class="recit">Puis écoute vraiment la réponse.</p>', bouton: "Continuer" };
    },
    poche: function () {
      const p = flux.poche;
      return {
        html: '<p class="sur">Dans ta poche</p><h2 class="titre-scene">' + joli(p.fin) + '</h2><dl class="poche"><div><dt>Tes mots</dt><dd>' + p.mots.map(echapper).join(", ") +
          "</dd></div><div><dt>Ton histoire</dt><dd>" + joli(p.histoire) + "</dd></div><div><dt>Ta question</dt><dd>" + citer(p.question) + "</dd></div></dl>" +
          '<p><button class="lien" type="button" data-action="partager">Garder sous la main</button></p><p class="note" id="partage-note" role="status"></p>',
        bouton: "Je file"
      };
    }
  };

  function ouvrirSortie(k) {
    const s = sorties[k], trio = trioDuJour();
    const histoire = etat.histoire || etat.jour.histoire; // l'histoire apprise dans l'élixir, pour s'en servir
    const question = melanger(s.questions)[0];
    ouvrirSeance({
      genre: "sortie", i: 0, poche: { mots: trio.mots, histoire: histoire, question: question, fin: s.fin },
      etapes: [{ type: "trio", mots: trio.mots, connus: trio.connus }, { type: "histoire", titre: histoire }, { type: "question", texte: question }, { type: "poche" }]
    });
  }
  function partager() {
    const p = flux.poche, a = histoireDe(p.histoire);
    const texte = "Mes mots : " + p.mots.map(function (m) { return m + " (" + parNom.get(m).definition + ")"; }).join(" ") + "\n\nMon histoire : " + a[0] + ". " + a[1] + " " + a[2] + "\n\nMa question : " + p.question;
    const dire = function (t) { if ($("partage-note")) $("partage-note").textContent = t; };
    if (navigator.share) navigator.share({ title: "Dans ma poche", text: texte }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(texte).then(function () { dire("Copié : colle-le dans tes notes."); }, function () { dire("La copie n’a pas marché sur cet appareil."); });
    else dire("La copie n’est pas possible sur cet appareil.");
  }

  // ---------- La navigation et les gestes ----------
  let ecran = "jour";
  function tableauDuJour() { const d = dateDans(0); return TABLEAUX[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % TABLEAUX.length]; }
  function rafraichir() {
    preparerJour();
    const serie = etat.faite === cle(0) || etat.faite === cle(-1) ? etat.serie : 0;
    $("serie").hidden = !serie;
    $("serie").textContent = serie ? pluriel(serie, "jour") + (serie > 1 ? " de suite" : "") : "";
    $("fond").style.backgroundImage = 'url("tableaux/' + tableauDuJour()[0] + '.jpg")';
    ({ jour: rendreJour, sortir: rendreSortir, mots: rendreMots })[ecran]();
  }
  function aller(nom) {
    ecran = nom;
    ["jour", "sortir", "mots"].forEach(function (n) { $("ecran-" + n).hidden = n !== nom; });
    document.querySelectorAll(".barre button").forEach(function (b) {
      if (b.dataset.ecran === nom) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    rafraichir();
    window.scrollTo(0, 0);
  }

  const ACTIONS = {
    elixir: function () {
      preparerJour();
      if (etat.faite === cle(0)) { rafraichir(); return; }
      if (!etat.seance || etat.seance.genre !== "elixir") creerElixir();
      ouvrirSeance(etat.seance);
    },
    revoir: function () {
      if (!etat.seance || etat.seance.genre !== "revision") {
        const dus = aRevoir().slice(0, MAX_REVOIR);
        if (!dus.length) { rafraichir(); return; }
        etat.seance = { genre: "revision", i: 0, etapes: dus.map(function (m) { return { type: "revoir", mot: m }; }).concat({ type: "fin-revision" }) };
      }
      ouvrirSeance(etat.seance);
    },
    "vers-sortir": function () { aller("sortir"); },
    suivant: suivant,
    quitter: fermerSeance,
    chute: function () {
      flux.etapes[flux.i].vue = true;
      $("chute").hidden = false;
      $("seance-bas").innerHTML = '<button class="bouton or large" type="button" data-action="suivant">Continuer</button>';
      $("chute").focus({ preventScroll: true });
      $("chute").scrollIntoView({ block: "nearest" });
      sauver();
    },
    partager: partager,
    "fermer-fiche": function () { $("fiche").close(); },
    ecouter: function (b) { ecouter(b.dataset.nom); },
    apprendre: function (b) { apprendre(b.dataset.nom); sauver(); ouvrirFiche(b.dataset.nom); },
    retirer: function (b) {
      if (!confirm("Retirer « " + b.dataset.nom + " » de tes mots ? Sa progression sera effacée.")) return;
      delete etat.mots[b.dataset.nom];
      // Il quitte aussi les questions qui restent dans une séance en pause
      if (etat.seance) etat.seance.etapes = etat.seance.etapes.filter(function (e, i) { return i < etat.seance.i || e.type !== "revoir" || e.mot !== b.dataset.nom; });
      sauver();
      $("fiche").close();
    },
    avancer: function () {
      etat.decalage++;
      sauver();
      rafraichir();
      const n = aRevoir().length;
      $("outils-note").textContent = "On est le " + dateDans(0).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + ". " + (n ? pluriel(n, "mot") + " à revoir." : "Aucun mot à revoir.");
    },
    recommencer: function () {
      if (!confirm("Effacer toute la progression de cette démo ? L’appli complète n’est pas touchée.")) return;
      etat = etatNeuf();
      sauver();
      $("recherche").value = "";
      $("outils-note").textContent = "";
      aller("jour");
    }
  };

  document.addEventListener("click", function (e) {
    const b = e.target.closest("button");
    if (!b) { if (e.target === $("fiche")) $("fiche").close(); return; }
    if (b.dataset.action) ACTIONS[b.dataset.action](b);
    else if (b.dataset.ecran) aller(b.dataset.ecran);
    else if (b.dataset.mot) ouvrirFiche(b.dataset.mot);
    else if (b.dataset.sortie) ouvrirSortie(b.dataset.sortie);
    else if (b.dataset.reponse) repondre(b.dataset.reponse);
  });
  $("fiche").addEventListener("close", rafraichir);
  $("recherche").addEventListener("input", rendreListe);
  // Si l'appli est restée ouverte toute la nuit, elle passe au nouveau jour
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !$("seance").open && !$("fiche").open) rafraichir(); });

  aller("jour");
})();
