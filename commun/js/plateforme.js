/*
 * Socle commun à toutes les pages : chemins, couleur du module, progression, carte des étapes.
 * À charger dans le <head>, juste après registre.js, sur chaque page. La page d'un module porte
 * <html data-module="<id>"> : sa couleur d'accent est appliquée avant l'affichage.
 * Chaque module actif s'enregistre ensuite avec PLATEFORME.parcours(id, {...}) (fichier module.js).
 *
 * Progression (localStorage, clé "s5-progres", la même que le site publié : les étoiles sont partagées) :
 * { <module>: { niveaux: { <id>: { etoiles } }, lus: { <page de cours>: 1 }, dernier: { chemin, titre, quand },
 *   essais: { <niveau>: { quand, revoir: [{ k, nom, cause, erreurs }] } },
 *   labs: { <section de lab>: { total, faites: { <étape>: 1 } } } } }
 * essais : le dernier passage de chaque niveau, avec les étapes à revoir (erreurs, réponse vue, passée) ; page « Mon suivi ».
 *
 * Carte d'un sous-module : chapitres dans l'ordre ; dans chaque chapitre, pour chaque notion,
 * l'étape « cours » (page cours/<id>.html) puis l'étape « exos » (niveau du même id) ;
 * en fin de chapitre, la révision puis le boss. Rien n'est verrouillé : l'ordre est conseillé.
 * Une étape cours est faite quand la page a été lue jusqu'en bas ; une étape exos quand le niveau est fini.
 *
 * Structure par chapitres (module.js avec sections) : voir plus bas, « Chapitres ». C'est la structure de tous les modules ;
 * l'ancienne carte des étapes (etapes, apres, continuer) reste pour un module sans sections.
 * Même stockage : sections lues dans e.sections, dernière section lue par sous-module dans e.plan.
 */
(function () {
  "use strict";
  var CLE = "s5-progres";
  var script = document.currentScript;
  // racine du site : l'adresse de ce fichier sans « commun/js/plateforme.js »
  var racine = script ? script.src.replace(/commun\/js\/plateforme\.js(\?.*)?$/, "") : "";
  // Icône du site (onglet et écran d'accueil de l'iPad), la même sur toutes les pages
  [["icon", "commun/favicon.png"], ["apple-touch-icon", "commun/icone.png"]].forEach(function (x) {
    if (document.head && !document.head.querySelector('link[rel="' + x[0] + '"]')) {
      var l = document.createElement("link"); l.rel = x[0]; l.href = racine + x[1]; document.head.appendChild(l);
    }
  });
  var parcours = {};

  function lireTout() { try { return JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch (e) { return {}; } }
  function ecrireTout(p) { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) { /* stockage indisponible */ } }
  function etat(mid) { var p = lireTout(), e = p[mid] || {}; e.niveaux = e.niveaux || {}; e.lus = e.lus || {}; e.sections = e.sections || {}; e.plan = e.plan || {}; e.essais = e.essais || {}; e.labs = e.labs || {}; return e; }
  function poser(mid, e) { var p = lireTout(); p[mid] = e; ecrireTout(p); }

  // Reprise des étoiles de l'ancien site (avant la plateforme), une seule fois.
  (function migrer() {
    try {
      if (localStorage.getItem("s5-migre")) return;
      var ancien = JSON.parse(localStorage.getItem("rm-progres") || "null");
      var e = etat("robotique");
      if (ancien) Object.keys(ancien).forEach(function (id) {
        var a = ancien[id] && ancien[id].etoiles || 0, b = e.niveaux[id] ? e.niveaux[id].etoiles : 0;
        e.niveaux[id] = { etoiles: Math.max(a, b) };
      });
      poser("robotique", e);
      localStorage.setItem("s5-migre", "1");
    } catch (err) { /* rien */ }
  })();

  function hexRgb(h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }

  // Identifiant d'ancre d'un titre de section : même calcul pour les pages de cours et pour les liens du jeu.
  function ancre(t) {
    return String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section";
  }

  var P = window.PLATEFORME = {
    racine: racine,
    registre: window.REGISTRE,
    courant: document.documentElement.getAttribute("data-module"),
    ancre: ancre,
    // Fiche d'un module : entrée du registre, plus son parcours s'il est chargé.
    module: function (id) {
      var m = null;
      (window.REGISTRE.modules || []).forEach(function (x) { if (x.id === id) m = x; });
      // module pas encore inscrit au registre (modèle copié) : couleur neutre, pour pouvoir le prévisualiser
      if (!m && parcours[id]) m = { id: id, titre: parcours[id].titre || id, statut: "actif", couleur: "#5b6172", clair: "#eef0f5", texte: "#5b6172", sousModules: parcours[id].sousModules || [] };
      if (m && parcours[id]) for (var k in parcours[id]) m[k] = parcours[id][k];
      return m;
    },
    parcours: function (id, p) { parcours[id] = p; },
    couleur: function (id) { var m = P.module(id || P.courant); return m ? m.couleur : "#D44C47"; },
    clair: function (id) { var m = P.module(id || P.courant); return m ? m.clair : "#FFE2DD"; },
    // Couleur d'accent du module courant, avec transparence (pour les dessins SVG).
    teinte: function (a, id) {
      var m = P.module(id || P.courant), c = hexRgb(m ? m.couleur : "#D44C47");
      return "rgba(" + c.join(",") + "," + (a === undefined ? 1 : a) + ")";
    },
    // Niveaux jouables.
    pages: function (id) { var m = P.module(id); return m && m.niveaux ? m.niveaux.filter(function (n) { return n.pret; }) : []; },
    etoiles: function (mid, id) { var e = etat(mid); return e.niveaux[id] ? e.niveaux[id].etoiles || 0 : null; },
    marquer: function (mid, id, nb) {
      var e = etat(mid), av = e.niveaux[id] ? e.niveaux[id].etoiles || 0 : 0;
      e.niveaux[id] = { etoiles: Math.max(nb, av) }; poser(mid, e);
    },
    progression: function (mid) { return etat(mid).niveaux; },
    // Pages de cours lues jusqu'en bas.
    lu: function (mid, id) { return !!etat(mid).lus[id]; },
    marquerLu: function (mid, id) { var e = etat(mid); if (e.lus[id]) return; e.lus[id] = 1; poser(mid, e); },
    effacer: function (mid) { var e = etat(mid); e.niveaux = {}; e.lus = {}; e.sections = {}; e.plan = {}; e.essais = {}; e.labs = {}; delete e.dernier; poser(mid, e); },
    // Dernier passage d'un niveau : les étapes à revoir ({ k, nom, cause : "erreur" | "revelee" | "passee", erreurs }).
    noterEssai: function (mid, id, revoir) { var e = etat(mid); e.essais[id] = { quand: Date.now(), revoir: revoir || [] }; poser(mid, e); },
    essais: function (mid) { return etat(mid).essais; },
    // Dernière page ouverte dans un module (niveau ou page de cours), chemin relatif à la racine.
    noterDernier: function (mid, titre, chemin) {
      var e = etat(mid); e.dernier = { chemin: chemin || location.href.replace(racine, ""), titre: titre, quand: Date.now() }; poser(mid, e);
    },
    dernier: function (mid) { return etat(mid).dernier || null; }
  };

  /* ---------------- Carte : sous-modules, chapitres, étapes ---------------- */

  // Sous-modules d'un module qui ont des chapitres (un module sans sous-module en a un seul, sans titre).
  P.sousModules = function (mid) {
    var M = P.module(mid); if (!M || !M.chapitres) return [];
    var sms = (M.sousModules || []).length ? M.sousModules : [{ id: "", titre: "" }];
    return sms.map(function (sm) {
      return { id: sm.id, titre: sm.titre, statut: sm.statut, chapitres: M.chapitres.filter(function (ch) { return P.smDe(mid, ch.id) === sm.id; }) };
    });
  };
  // Sous-module d'un chapitre.
  P.smDe = function (mid, chapitre) {
    var M = P.module(mid), ch = (M.chapitres || []).filter(function (c) { return c.id === chapitre; })[0];
    if (!M.sousModules || !M.sousModules.length) return "";
    return ch && ch.sousModule || M.sousModules[0].id;
  };
  // Étapes d'un sous-module dans l'ordre de la carte (sm omis : tout le module, sous-module après sous-module).
  // Étape : { type: "cours" | "exos", id, titre, chapitre, sm, revision, boss, num, url (depuis la racine), fait, etoiles }
  P.etapes = function (mid, sm) {
    var M = P.module(mid), e = etat(mid), out = [];
    if (!M || !M.niveaux) return out;
    var titreCours = {};
    (M.cours || []).forEach(function (c) { titreCours[c.id] = c.titre; });
    P.sousModules(mid).forEach(function (s) {
      if (sm !== undefined && s.id !== sm) return;
      s.chapitres.forEach(function (ch) {
        var num = 0;
        M.niveaux.forEach(function (n) {
          if (n.chapitre !== ch.id || !n.pret) return;
          var fin = n.revision || n.boss;
          if (!fin) num++;
          if (n.cours) out.push({ type: "cours", id: n.id, titre: n.titre, titreLong: titreCours[n.id] || n.titre, chapitre: ch.id, sm: s.id, num: num,
            url: "modules/" + mid + "/cours/" + n.id + ".html", fait: !!e.lus[n.id] });
          out.push({ type: "exos", id: n.id, titre: n.titre, chapitre: ch.id, sm: s.id, num: fin ? 0 : num, revision: !!n.revision, boss: !!n.boss,
            avecCours: !!n.cours, url: "modules/" + mid + "/jouer.html#" + n.id, fait: !!e.niveaux[n.id], etoiles: e.niveaux[n.id] ? e.niveaux[n.id].etoiles || 0 : 0 });
        });
      });
    });
    return out;
  };
  // Position d'une étape dans la carte de son sous-module.
  P.trouver = function (mid, type, id) {
    var tout = P.etapes(mid);
    for (var i = 0; i < tout.length; i++) if (tout[i].type === type && tout[i].id === id) {
      var liste = tout.filter(function (x) { return x.sm === tout[i].sm; });
      return { etape: tout[i], liste: liste, rang: liste.indexOf(tout[i]) };
    }
    return null;
  };
  // Étape qui suit sur la carte (faite ou non), dans le même sous-module.
  P.apres = function (mid, type, id) {
    var t = P.trouver(mid, type, id);
    return t ? t.liste[t.rang + 1] || null : null;
  };
  // Sous-module où l'on en est : celui de la dernière page ouverte, sinon le premier qui a du contenu.
  P.smCourant = function (mid) {
    var d = P.dernier(mid), sms = P.sousModules(mid).filter(function (s) { return s.chapitres.length; });
    // structure par chapitres : le sous-module de la dernière page de chapitre lue
    var e = etat(mid), recent = null;
    Object.keys(e.plan).forEach(function (k) { if (!recent || (e.plan[k].quand || 0) > (e.plan[recent].quand || 0)) recent = k; });
    if (recent !== null && sms.some(function (s) { return s.id === recent; })) return recent;
    if (d && d.chemin) {
      var x = d.chemin.match(/cours\/([^/.#?]+)\.html/) || d.chemin.match(/jouer\.html#([^?&]+)/);
      if (x) {
        var t = P.trouver(mid, /cours\//.test(d.chemin) ? "cours" : "exos", decodeURIComponent(x[1]));
        if (t) return t.etape.sm;
      }
    }
    return sms.length ? sms[0].id : "";
  };
  // « Continuer » : la prochaine étape pas encore faite de la carte (sous-module donné, ou celui où l'on en est).
  P.continuer = function (mid, sm) {
    if (sm === undefined) sm = P.smCourant(mid);
    if (P.avecChapitres(mid, sm)) {
      var r = P.reprendre(mid, sm);
      if (r) return { url: r.url, titre: r.titre, phrase: r.titre, etape: null };
      // tout est fait ici : le sous-module suivant qui a encore des sections pas faites
      var autreCh = P.sousModules(mid).filter(function (s) {
        return s.id !== sm && P.avecChapitres(mid, s.id) && P.chapitresDe(mid, s.id).some(function (c) { return !c.sectionsFaites; });
      })[0];
      if (autreCh) return P.continuer(mid, autreCh.id);
      return { url: P.urlPlan(mid, sm), titre: P.t("Toutes les sections sont faites. Revois la carte."), phrase: "la carte", etape: null };
    }
    var liste = P.etapes(mid, sm), suivante = liste.filter(function (x) { return !x.fait; })[0];
    if (suivante) return { url: racine + suivante.url, titre: P.genre(suivante) + " : " + suivante.titre, phrase: P.phrase(suivante), etape: suivante };
    // sous-module terminé : le suivant qui a encore des étapes, sinon la carte
    var autre = P.sousModules(mid).filter(function (s) { return s.id !== sm && P.etapes(mid, s.id).some(function (x) { return !x.fait; }); })[0];
    if (autre) return P.continuer(mid, autre.id);
    return { url: P.urlCarte(mid, sm), titre: P.t("Tout est fait. Revois la carte."), phrase: "la carte", etape: null };
  };
  // Nature d'une étape, pour les boutons : « Cours », « Exercices », « Révision », « Boss ».
  P.genre = function (x) { return P.t(x.type === "cours" ? "Cours" : x.boss ? "Boss" : x.revision ? "Révision" : "Exercices"); };
  P.phrase = function (x) {
    return (x.type === "cours" ? "le cours" : x.boss ? "le boss" : x.revision ? "la révision" : "les exercices") + " « " + x.titre + " »";
  };
  // Étapes faites / total du module (cours lus et niveaux finis).
  // Structure par chapitres : sections faites (exercices réussis) / sections.
  P.compte = function (mid, sm) {
    var M = P.module(mid);
    if (M && M.sections) {
      var ss = M.sections.filter(function (x) { return sm === undefined || P.smDe(mid, x.chapitre) === sm; });
      return { faits: ss.filter(function (x) { return P.sectionFaite(mid, x); }).length, total: ss.length };
    }
    var l = P.etapes(mid, sm);
    return { faits: l.filter(function (x) { return x.fait; }).length, total: l.length };
  };
  P.urlCarte = function (mid, sm, chapitre) {
    return racine + "modules/" + mid + "/index.html" + (sm ? "?sm=" + encodeURIComponent(sm) : "") + (chapitre !== undefined ? "#ch" + chapitre : "");
  };
  P.urlEtape = function (x) { return x ? racine + x.url : null; };

  // Barre du site dans un module : un retour d'un seul cran, nom du module (vers la carte), action à droite.
  // Sur la carte du module (o.accueil), le retour mène au tableau de bord ; partout ailleurs dans le module, à la carte.
  // o : { accueil, carte, sm, chapitre, droite (HTML) }
  P.barre = function (el, o) {
    o = o || {};
    var m = P.module(P.courant), carte = o.carte || P.urlCarte(P.courant, o.sm, o.chapitre);
    el.className = "site-barre";
    // Arrivé d'une autre page du site (un lien d'un schéma, d'un arbre, d'une carte) : « Retour » revient exactement
    // à cette page, à l'endroit où l'on était (historique du navigateur). Sinon, le retour d'un cran habituel.
    var venu = P.venuDuSite();
    el.innerHTML = '<div class="site-barre-int">' +
      (o.accueil ? '<a class="site-retour" href="' + racine + 'index.html" aria-label="' + P.t("Tableau de bord") + '">' + P.t(window.REGISTRE.semestre) + "</a>"
                 : '<a class="site-retour" href="' + carte + '" aria-label="' + P.t("Carte du module") + '">' + P.t("Carte") + "</a>") +
      // Accueil : toujours là, à côté du retour, sauf quand le retour mène déjà au tableau de bord
      (o.accueil && !venu ? "" : '<a class="site-accueil" href="' + racine + 'index.html" aria-label="' + P.t("Tableau de bord") + '">' + P.t("Accueil") + "</a>") +
      '<a class="site-module" href="' + carte + '"><i></i><span>' + (P.lang === "en" && m.titreEn ? m.titreEn : m.titre) + "</span></a>" +
      '<div class="droite">' + (o.droite || "") + "</div></div>";
    if (venu) {
      var r = el.querySelector(".site-retour");
      r.textContent = P.t("Retour"); r.setAttribute("aria-label", P.t("Revenir à la page précédente"));
      r.addEventListener("click", function (ev) { ev.preventDefault(); history.back(); });
    }
    return el;
  };
  // La page précédente est-elle une page du site (même origine, même racine) ?
  P.venuDuSite = function () {
    try {
      if (history.length < 2 || !document.referrer) return false;
      var ref = new URL(document.referrer), ici = new URL(location.href), rac = new URL(racine || "./", location.href);
      return ref.origin === ici.origin && ref.pathname.indexOf(rac.pathname) === 0 && (ref.pathname + ref.search) !== (ici.pathname + ici.search);
    } catch (e) { return false; }
  };
  // Retour arrière : la position de lecture est remise en place une fois la page dessinée (schémas, figures).
  (function () {
    var cle = "s5-defil:" + location.pathname + location.search;
    window.addEventListener("pagehide", function () { try { sessionStorage.setItem(cle, String(Math.round(window.scrollY))); } catch (e) {} });
    window.addEventListener("load", function () {
      var nav = null;
      try { nav = performance.getEntriesByType("navigation")[0]; } catch (e) {}
      if (!nav || nav.type !== "back_forward") return;
      var y = null;
      try { y = sessionStorage.getItem(cle); } catch (e) {}
      if (y === null) return;
      setTimeout(function () { window.scrollTo(0, +y); }, 250);
    });
  })();
  // Mémoire de session pour l'état d'un dessin (arbre ouvert, chapitre choisi), pour le retrouver au retour.
  P.memoire = function (cle, val) {
    var k = "s5-etat:" + location.pathname + location.search + ":" + cle;
    try {
      if (val === undefined) { var v = sessionStorage.getItem(k); return v === null ? null : JSON.parse(v); }
      sessionStorage.setItem(k, JSON.stringify(val));
    } catch (e) { return null; }
  };

  /* ---------------- Chapitres : la carte et la grande page de chaque chapitre ---------------- */
  // Un sous-module suit cette structure quand ses chapitres ont des sections (module.js, « sections ») : c'est le cas de tous.
  // Carte (modules/<id>/index.html?sm=…) : un nœud par chapitre. Chapitre (modules/<id>/chapitres/chapitre-<n>.html) :
  // le cours d'un trait, section après section, les exercices de chaque notion en option, puis « Chapitre suivant ».
  // Lire ne suffit pas : une section est faite quand les exercices de ses notions sont réussis (niveau terminé,
  // donc au moins une question trouvée seule). Une section sans exercices est faite quand elle est lue.
  // Chapitre fait : toutes ses sections faites ; la révision et le boss restent en plus. Rien n'est verrouillé.

  P.avecChapitres = function (mid, sm) {
    var M = P.module(mid);
    return !!(M && M.sections && M.sections.some(function (s) { return P.smDe(mid, s.chapitre) === sm; }));
  };
  // Dossier des pages de chapitre, depuis la racine du site.
  P.dossierChapitres = function (mid) { return "modules/" + mid + "/chapitres/"; };
  P.sectionLue = function (mid, s) {
    var e = etat(mid);
    return !!e.sections[s.id] || s.notions.every(function (n) { return e.lus[n]; });
  };
  // Niveaux qui vérifient une section : ceux des notions qu'elle réunit (même id, prêts).
  P.niveauxSection = function (mid, s) {
    var M = P.module(mid);
    return M.niveaux.filter(function (n) { return n.pret && !n.revision && !n.boss && s.notions.indexOf(n.id) >= 0; });
  };
  P.sectionFaite = function (mid, s) {
    var e = etat(mid), nv = P.niveauxSection(mid, s), lab = e.labs[s.id];
    if (P.espace(mid, s.chapitre) === "lab") return !!lab && lab.total > 0 && P.etapesLab(mid, s.id).faites >= lab.total;
    return nv.length ? nv.every(function (n) { return !!e.niveaux[n.id]; }) : P.sectionLue(mid, s);
  };
  // Labs : chaque étape d'une partie de lab se coche (page de chapitre). La partie est faite quand toutes ses étapes le sont.
  // total : le nombre d'étapes de la partie, noté à l'ouverture de la page.
  P.etapesLab = function (mid, sid) {
    var l = etat(mid).labs[sid] || { total: 0, faites: {} };
    return { total: l.total || 0, faites: Object.keys(l.faites || {}).length, coches: l.faites || {} };
  };
  P.cocherLab = function (mid, sid, etape, oui, total) {
    var e = etat(mid), l = e.labs[sid] = e.labs[sid] || { total: 0, faites: {} };
    l.faites = l.faites || {};
    if (total) l.total = total;
    if (etape !== null) { if (oui) l.faites[etape] = 1; else delete l.faites[etape]; }
    poser(mid, e);
  };
  // Blocs de code (<pre class="code">) : un bouton « Copier » sur chacun, pour coller le code tel quel (labs).
  P.boutonsCopier = function (racineDom) {
    [].forEach.call((racineDom || document).querySelectorAll("pre.code"), function (pre) {
      if (pre.parentNode.classList.contains("code-bloc")) return;
      var bloc = document.createElement("div"), b = document.createElement("button");
      bloc.className = "code-bloc";
      if (pre.getAttribute("data-titre")) { var t = document.createElement("p"); t.className = "code-titre"; t.textContent = pre.getAttribute("data-titre"); bloc.appendChild(t); }
      pre.parentNode.insertBefore(bloc, pre); bloc.appendChild(pre);
      b.type = "button"; b.className = "copier"; b.textContent = "Copier";
      b.addEventListener("click", function () {
        var texte = pre.textContent.replace(/\n$/, "");
        function fait() { b.textContent = "Copié"; b.classList.add("ok"); setTimeout(function () { b.textContent = "Copier"; b.classList.remove("ok"); }, 1600); }
        function secours() {
          var z = document.createElement("textarea");
          z.value = texte; z.setAttribute("readonly", ""); z.style.position = "fixed"; z.style.opacity = "0";
          document.body.appendChild(z); z.select(); z.setSelectionRange(0, texte.length);
          try { document.execCommand("copy"); fait(); } catch (e) { b.textContent = "Sélectionne le texte"; }
          document.body.removeChild(z);
        }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texte).then(fait, secours); else secours();
      });
      bloc.appendChild(b);
    });
  };
  // Espace d'un chapitre sur la carte : "cours", "td" (td: true) ou "lab" (lab: true).
  P.espace = function (mid, chid) {
    var ch = P.module(mid).chapitres.filter(function (c) { return c.id === chid; })[0];
    return ch && ch.td ? "td" : ch && ch.lab ? "lab" : "cours";
  };
  // Section lue : les pages de cours qu'elle réunit le sont aussi.
  P.marquerSection = function (mid, sid) {
    var M = P.module(mid), s = (M.sections || []).filter(function (x) { return x.id === sid; })[0], e = etat(mid);
    if (!s) return;
    e.sections[sid] = 1; s.notions.forEach(function (n) { e.lus[n] = 1; }); poser(mid, e);
  };
  // Section qui contient une page de cours (notion).
  P.sectionDe = function (mid, notion) {
    return (P.module(mid).sections || []).filter(function (s) { return s.notions.indexOf(notion) >= 0; })[0] || null;
  };
  // Page d'un chapitre, depuis la racine ; une section y est une ancre (#s-<section>).
  P.pageCours = function (mid, sid) {
    var s = (P.module(mid).sections || []).filter(function (x) { return x.id === sid; })[0];
    return P.dossierChapitres(mid) + "chapitre-" + (s ? s.chapitre : 0) + ".html";
  };
  P.urlSection = function (mid, sid, ancre) { return racine + P.pageCours(mid, sid) + "#" + (ancre || "s-" + sid); };
  P.urlChapitre = function (mid, ch) { return racine + P.dossierChapitres(mid) + "chapitre-" + ch + ".html"; };
  P.urlPlan = function (mid, sm, vue) {
    var q = [];
    if (sm) q.push("sm=" + encodeURIComponent(sm));
    if (vue === "td" || vue === "lab") q.push("vue=" + vue);
    return racine + "modules/" + mid + "/index.html" + (q.length ? "?" + q.join("&") : "");
  };
  // Un niveau ouvert depuis la page d'un chapitre, par-dessus elle : jouer.html?cadre=1#<niveau>.
  // suite : les exercices à enchaîner ensuite (bloc « Jouer » d'une section), jouer.html?cadre=1&suite=a,b#<niveau>.
  P.urlExercice = function (mid, nid, suite) {
    return racine + "modules/" + mid + "/jouer.html?cadre=1" + (suite && suite.length ? "&suite=" + suite.map(encodeURIComponent).join(",") : "") + "#" + nid;
  };
  // État d'un chapitre : sections (avec lue, faite), niveaux (avec fait, etoiles), coursLu, sectionsFaites, exosFaits,
  // etat : "fait" (toutes les sections faites, exercices réussis), "encours" (quelque chose de commencé) ou "" (rien).
  P.chapitre = function (mid, chid) {
    var M = P.module(mid), e = etat(mid);
    var ch = M.chapitres.filter(function (c) { return c.id === chid; })[0];
    if (!ch) return null;
    var sections = (M.sections || []).filter(function (s) { return s.chapitre === chid; }).map(function (s, k, l) {
      return { id: s.id, titre: s.titre, notions: s.notions, rang: k + 1, total: l.length, lue: P.sectionLue(mid, s), faite: P.sectionFaite(mid, s) };
    });
    var niveaux = M.niveaux.filter(function (n) { return n.chapitre === chid && n.pret; }).map(function (n) {
      return { id: n.id, titre: n.titre, revision: !!n.revision, boss: !!n.boss, fait: !!e.niveaux[n.id], etoiles: e.niveaux[n.id] ? e.niveaux[n.id].etoiles || 0 : 0 };
    });
    var coursLu = sections.length > 0 && sections.every(function (s) { return s.lue; });
    var sectionsFaites = sections.length > 0 && sections.every(function (s) { return s.faite; });
    var exosFaits = niveaux.length > 0 && niveaux.every(function (n) { return n.fait; });
    var commence = sections.some(function (s) { return s.lue || s.notions.some(function (n) { return e.lus[n]; }); }) ||
      niveaux.some(function (n) { return n.fait; });
    return { id: ch.id, titre: ch.titre, ligne: ch.ligne || ch.sous || "", sm: P.smDe(mid, ch.id), td: !!ch.td, lab: !!ch.lab, espace: P.espace(mid, ch.id),
      sections: sections, niveaux: niveaux, coursLu: coursLu, sectionsFaites: sectionsFaites, exosFaits: exosFaits,
      etat: sectionsFaites ? "fait" : commence ? "encours" : "" };
  };
  // Chapitres d'un sous-module qui ont un cours. quoi : "cours" (sans les TD ni les labs), "td", "lab", sinon tous.
  // Les TD (td: true dans module.js) et les labs (lab: true) ont leur propre espace sur la carte : index.html?sm=…&vue=td (ou lab).
  P.chapitresDe = function (mid, sm, quoi) {
    return P.module(mid).chapitres.filter(function (c) { return P.smDe(mid, c.id) === sm && (!quoi || P.espace(mid, c.id) === quoi); })
      .map(function (c) { return P.chapitre(mid, c.id); }).filter(function (c) { return c.sections.length; });
  };
  // Numéro affiché d'un chapitre : sa place dans son sous-module (un sous-module est un cours à part entière,
  // avec son professeur : ses chapitres repartent de 1, ou de 0 s'il commence par « Les bases »).
  P.numero = function (mid, chid) {
    var ch = P.module(mid).chapitres.filter(function (c) { return c.id === chid; })[0];
    if (ch && ch.numero !== undefined) return ch.numero;
    var chs = P.module(mid).chapitres.filter(function (c) { return P.smDe(mid, c.id) === P.smDe(mid, chid); });
    // décalage seulement : un trou dans la numérotation du cours (laboratoire, sans chapitre 6) reste visible
    return chs.length ? chid - chs[0].id + (chs[0].id === 0 ? 0 : 1) : chid;
  };
  // Nom court d'un chapitre : « Chapitre 3 », ou son numéro propre s'il en a un (« TD 1 »).
  P.nomChapitre = function (mid, chid) {
    var x = P.numero(mid, chid);
    return typeof x === "string" ? x : P.t("Chapitre") + " " + x;
  };
  // Dernière section lue d'un chapitre, par sous-module (pour Reprendre).
  P.noterPlan = function (mid, sm, titre, chemin) {
    var e = etat(mid); e.plan[sm] = { chemin: chemin, titre: titre, quand: Date.now() }; poser(mid, e);
    P.noterDernier(mid, titre, chemin);
  };
  // « Reprendre » : là où l'on s'est arrêté dans un chapitre ; sinon la première section pas faite. chapitre : le chapitre visé.
  P.reprendre = function (mid, sm) {
    var e = etat(mid), d = e.plan[sm], x;
    if (d && d.chemin && (x = d.chemin.match(/chapitre-(\d+)\.html/))) return { url: racine + d.chemin, titre: d.titre, deja: true, chapitre: +x[1] };
    var chs = P.chapitresDe(mid, sm, "cours").concat(P.chapitresDe(mid, sm, "td"), P.chapitresDe(mid, sm, "lab"));
    for (var i = 0; i < chs.length; i++) {
      var s = chs[i].sections.filter(function (y) { return !y.faite; })[0];
      if (s) return { url: P.urlSection(mid, s.id), titre: s.titre === chs[i].titre ? s.titre : chs[i].titre + " · " + s.titre, deja: false, chapitre: chs[i].id };
    }
    return null;
  };


  /* ---------------- Langue de l'interface ----------------
     Français partout, sauf pour un sous-module marqué lang: "en" dans le registre (le cours d'anglais) : tout y est en anglais.
     La langue vient de <html lang> (pages de cours et de chapitre), ou du sous-module (carte, écran de niveau : P.reglerLangue).
     P.t(texte français) rend le texte anglais correspondant quand la page est en anglais. */
  var EN = {
    "Tableau de bord": "Dashboard", "Carte du module": "Module map", "Carte": "Map", "Accueil": "Home", "Retour": "Back", "Revenir à la page précédente": "Back to the previous page", "Semestre 5": "Semester 5",
    "Toutes les sections sont faites. Revois la carte.": "All sections are done. Look back at the map.", "Tout est fait. Revois la carte.": "All done. Look back at the map.",
    "Cours": "Lessons", "Boss": "Boss", "Révision": "Review", "Version courte": "Short version", "Défi final": "Final challenge", "Préparer l'examen": "Exam prep", "Chapitre par chapitre": "Chapter by chapter", "Vidéos à chercher": "Videos to look up", "Sujet": "Topic", "Chaîne": "Channel", "Recherche": "Search", "Au choix": "Any",
    "Chaque recherche ouvre YouTube. Ces vidéos n'ont pas été vérifiées une par une : la notation du cours reste la référence.": "Each search opens YouTube. These videos have not been checked one by one: the course remains the reference.",
    "Pour chaque chapitre : l'essentiel et ses questions d'examen, puis la révision et le défi final, sans aide avant le premier essai.": "For each chapter: the key points and exam questions, then the review and the final challenge, with no hint before the first try.", "Exercices": "Exercises", "Chapitre": "Chapter",
    // carte
    "TD": "Practice", "Labs": "Labs", "Cours, TD ou labs": "Lessons or practice", "Sous-modules": "Courses", "Reprendre": "Resume", "Commencer": "Start",
    "Tout le cours est lu.": "You have read the whole course.", "Effacer ma progression": "Reset my progress",
    "Aucun TD reçu pour ce cours. Envoie la série de TD : elle apparaîtra ici, avec ses exercices.": "No practice sheet yet for this course.",
    "Effacer toutes tes étoiles et ta progression dans ce module ?": "Delete all your stars and progress in this module?",
    "Vue d'ensemble du module": "Module overview", " (fait)": " (done)",
    // page de chapitre
    "Fin du chapitre": "End of the chapter", "Révision et défi final": "Review and final challenge",
    "Pour tout mélanger, si tu en as envie : la révision, puis le défi final.": "To mix everything up, if you feel like it: the review, then the final challenge.",
    "Chapitre suivant": "Next chapter", "Dernier chapitre": "Last chapter", "Retour à la carte": "Back to the map",
    "TD suivant": "Next practice", "Dernier TD": "Last practice", "Retour aux TD": "Back to practice",
    "Suite": "Next", "Jouer": "Play", "Rejouer": "Play again", "Étape faite": "Step done", "J'ai fait cette étape": "I did this step",
    // écran de niveau
    "BOSS · ": "BOSS · ", "RÉVISION · ": "REVIEW · ", "EXERCICES · ": "EXERCISES · ", "Revenir au cours": "Back to the lesson",
    "ÉTAPE": "STEP", "Étape": "Step", "Voir la réponse": "Show the answer", "Teste-toi": "Test yourself", "questions sur tout le chapitre": "questions on the whole chapter", "Passer": "Skip",
    "Cette question n'a pas de réponse toute prête : passe-la.": "This question has no ready-made answer: skip it.",
    "Réponse : ": "Answer: ", "Revenir au bilan": "Back to the results", "Continuer": "Continue", "Terminer le niveau": "Finish the level",
    "Pas tout à fait. Regarde la figure.": "Not quite. Look at the picture.", "Effacer": "Clear", "Vérifier": "Check",
    "Une valeur ne va pas : elle est en rouge.": "One value is wrong: it is in red.", "Les cases en rouge ne sont pas à leur place.": "The boxes in red are not in the right place.",
    "{n} questions passées ou vues : elles ne comptent pas pour les étoiles. Réessaie-les.": "{n} questions skipped or shown: they don't count for the stars. Try them again.",
    "Une question passée ou vue : elle ne compte pas pour les étoiles. Réessaie-la.": "One question skipped or shown: it doesn't count for the stars. Try it again.",
    "Aucune erreur. Parfait.": "No mistakes. Perfect.", "{n} erreur. Rejoue sans erreur pour avoir les trois étoiles.": "{n} mistake. Play again without mistakes to get three stars.",
    "{n} erreurs. Rejoue sans erreur pour avoir les trois étoiles.": "{n} mistakes. Play again without mistakes to get three stars.",
    "BOSS VAINCU": "BOSS DEFEATED", "NIVEAU TERMINÉ": "LEVEL COMPLETE", "réponse vue": "answer shown", "passée": "skipped", "Réessayer": "Try again",
    "Cours suivant": "Next lesson", "Le boss du chapitre": "The chapter boss", "Révision du chapitre": "Chapter review", "Exercices suivants": "Next exercises",
    "Exercice suivant": "Next exercise", "Revenir à l'exercice": "Back to the exercise", "Revoir dans le cours": "Review in the lesson",
    "Étape suivante": "Next step", "Passer aux exercices": "Go to the exercises", "lu": "read", "Bravo.": "Well done.",
    "Touche d'abord un élément à gauche.": "First tap an item on the left.", "Ces deux-là ne vont pas ensemble.": "These two don't go together.",
    "Touche d'abord une carte, puis le bac qui lui correspond.": "First tap a card, then the box it belongs to.", "Pas dans ce bac.": "Not in this box.",
    "Touche une case du dessin.": "Tap a box in the picture.", "Les phrases en rouge ne vont pas : change ton choix.": "The sentences in red are wrong: change your choice."
  };
  P.lang = (document.documentElement.getAttribute("lang") || "fr").slice(0, 2);
  P.t = function (fr, n) {
    var cle = String(fr).replace(/\u00a0/g, " "), x = P.lang === "en" && EN[cle] !== undefined ? EN[cle] : fr;
    return n === undefined ? x : x.replace("{n}", n);
  };
  // Langue d'un sous-module (registre, lang) ; P.reglerLangue l'applique à la page.
  P.langueSm = function (mid, sm) {
    var m = P.module(mid), x = m && (m.sousModules || []).filter(function (y) { return y.id === sm; })[0];
    return (x && x.lang) || "fr";
  };
  P.reglerLangue = function (mid, sm) { P.lang = P.langueSm(mid, sm); document.documentElement.setAttribute("lang", P.lang); };
  // Nom d'un sous-module dans la langue de la page (titreEn dans le registre).
  P.nomSm = function (mid, sm) {
    var m = P.module(mid), x = m && (m.sousModules || []).filter(function (y) { return y.id === sm; })[0];
    return x ? (P.lang === "en" && x.titreEn ? x.titreEn : x.titre) : "";
  };

  // Typographie française : une espace insécable avant ; : ? ! » et après «, pour qu'un signe ne parte jamais seul à la ligne
  // (après une formule surtout). Sur les pages en français, hors code et formules ; relancée après le rendu des formules.
  P.typographie = function (racine) {
    if ((document.documentElement.getAttribute("lang") || "fr").slice(0, 2) !== "fr") return;
    var w = document.createTreeWalker(racine || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.parentNode && n.parentNode.closest && n.parentNode.closest("code,pre,script,style,textarea,.katex,svg") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    }), n, liste = [];
    while ((n = w.nextNode())) if (/ [;:?!»]|« |^\u00a0[;:?!»]/.test(n.nodeValue)) liste.push(n);
    liste.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(/ ([;:?!»])/g, " $1").replace(/« /g, "« ");
      // juste après une formule (une boîte : la ligne peut casser après elle), la formule et le signe vont ensemble
      var av = t.previousSibling, m = t.nodeValue.match(/^ [;:?!»]+/);
      if (m && av && av.nodeType === 1 && (av.classList.contains("katex") || av.firstElementChild && av.firstElementChild.classList.contains("katex") && av.children.length === 1) && !av.parentNode.classList.contains("colle")) {
        var s = document.createElement("span"); s.className = "colle"; s.style.whiteSpace = "nowrap";
        av.parentNode.insertBefore(s, av); s.appendChild(av); s.appendChild(document.createTextNode(m[0]));
        t.nodeValue = t.nodeValue.slice(m[0].length);
      }
    });
  };
  window.addEventListener("load", function () { P.typographie(); setTimeout(function () { P.typographie(); }, 600); });

  // Couleur du module courant, appliquée avant l'affichage.
  var m = P.module(P.courant);
  if (m) {
    var s = document.documentElement.style;
    s.setProperty("--jeu", m.couleur); s.setProperty("--jeu-pale", m.clair); s.setProperty("--jeu-texte", m.texte || m.couleur);
  }
})();
