(function () {
  "use strict";
  var R = RM, C = R.C, PI = Math.PI;

  /* ---------- Figure : ce que fait un réducteur (vitesse, couple, puissance) ---------- */
  (function () {
    var f = R.figure("fig-reducteur-barres", { largeur: 960, hauteur: 460, titre: "Un moteur et son réducteur : vitesse, couple et puissance" });
    var g = R.el("g", null, f.svg);
    var TYPES = [
      ["cyl1", "Engrenages cylindriques, 1 étage", 1.2, 6, 0.975],
      ["cyl3", "Engrenages cylindriques, 3 étages", 30, 250, 0.93],
      ["vis1", "Roue et vis sans fin, 1 étage", 5, 100, 0.70],
      ["pla1", "Planétaire, 1 étage", 3, 10, 0.96],
      ["pla2", "Planétaire, 2 étages", 15, 100, 0.915],
      ["har", "Réducteur harmonique", 30, 320, 0.78]
    ];
    var sel = R.choix(f.reglages, TYPES.map(function (t) { return [t[0], t[1]]; }), function () { var t = type(); ci.set(Math.round((t[2] + t[3]) / 2)); dessiner(); });
    var ci = R.curseur(f.reglages, { nom: "rapport i", min: 1, max: 320, pas: 1, val: 4, surChange: dessiner });
    var zone = R.h("div", null, "", f.direct);
    function type() { return TYPES.filter(function (t) { return t[0] === sel.value; })[0]; }
    function barre(y, titre, ve, vs, unite, max, coul, dec) {
      R.texte(g, titre, [40, y - 34], { italique: false, gras: true, taille: 19, ancre: "start" });
      var L = 560;
      [[ve, "entrée", "#9db8f0"], [vs, "sortie", coul]].forEach(function (q, k) {
        var w = Math.max(3, L * Math.min(1, q[0] / max)), yy = y + k * 34 - 14;
        R.texte(g, q[1], [40, yy + 13], { italique: false, taille: 16, ancre: "start", couleur: C.doux });
        R.el("rect", { x: 120, y: yy, width: w, height: 26, rx: 5, fill: q[2] }, g);
        R.texte(g, R.fmt(q[0], dec) + " " + unite, [130 + w, yy + 13], { italique: false, gras: true, taille: 17, ancre: "start" });
      });
    }
    function dessiner() {
      R.vider(g);
      var t = type(), i = ci.v, eta = t[4], ne = 3000, Ce = 0.4, ns = ne / i, Cs = Ce * i * eta;
      var Pe = Ce * 2 * PI * ne / 60, Ps = eta * Pe;
      barre(70, "Vitesse : divisée par i", ne, ns, "tr/min", ne, C.z, ns < 100 ? 1 : 0);
      barre(200, "Couple : multiplié par i, moins les pertes", Ce, Cs, "N·m", Math.max(Ce, Cs), C.acc, 2);
      barre(330, "Puissance : un peu perdue (rendement)", Pe, Ps, "W", Pe, C.y, 1);
      var hors = i < t[2] || i > t[3];
      R.texte(g, "plage typique : " + R.fmt(t[2], t[2] % 1 ? 1 : 0) + " à " + t[3] + "   rendement ≈ " + Math.round(eta * 100) + " %", [480, 440], { italique: false, gras: true, taille: 17, couleur: hors ? C.x : C.doux });
      R.rendre(zone, "n_s = \\frac{3000}{" + i + "} = " + R.tc(ns, 1) + "\\ \\text{tr/min} \\qquad C_s \\simeq 0{,}4 \\times " + i + " \\times " + R.tc(eta, 3) + " = " + R.tc(Cs, 2) + "\\ \\text{N}\\cdot\\text{m}" + (hors ? " \\qquad \\textcolor{#e5484d}{\\text{hors plage typique}}" : ""));
    }
    sel.value = "pla1"; ci.set(4);
    dessiner();
  })();

  /* ---------- Figure : train planétaire, un élément bloqué ---------- */
  (function () {
    var f = R.figure("fig-planetaire", { largeur: 960, hauteur: 540, titre: "Train planétaire : planétaire, satellites, porte-satellites, couronne" });
    var g = R.el("g", null, f.svg), t = 0, cas = "couronne";
    var Zs = 12, Zp = 12, Zr = 36, m = 9.4, c = [290, 260];
    var CAS = {
      couronne: { bloque: "la couronne", entree: "planétaire", sortie: "porte-satellites", w: function (t) { return { s: t, c: t * Zs / (Zs + Zr), r: 0 }; }, i: (Zs + Zr) / Zs, sens: "même sens" },
      porte: { bloque: "le porte-satellites", entree: "planétaire", sortie: "couronne", w: function (t) { return { s: t, c: 0, r: -t * Zs / Zr }; }, i: Zr / Zs, sens: "sens inverse" },
      planetaire: { bloque: "le planétaire", entree: "couronne", sortie: "porte-satellites", w: function (t) { return { s: 0, c: t * Zr / (Zs + Zr), r: t }; }, i: (Zs + Zr) / Zr, sens: "même sens" }
    };
    var b = R.boutons(f.reglages), bts = {};
    [["couronne", "Couronne bloquée"], ["porte", "Porte-satellites bloqué"], ["planetaire", "Planétaire bloqué"]].forEach(function (o) {
      bts[o[0]] = R.bouton(b, o[1], function () { cas = o[0]; t = 0; dessiner(); });
    });
    var b2 = R.boutons(f.reglages);
    var bt = R.bouton(b2, "Faire tourner l'entrée d'un tour", function () {
      bt.disabled = true; var t0 = t;
      R.animer(4000, function (u) { t = t0 + u * 2 * PI; dessiner(); }, function () { bt.disabled = false; });
    });
    var zone = R.h("div", null, "", f.direct);
    function dessiner() {
      R.vider(g);
      Object.keys(bts).forEach(function (k) { bts[k].setAttribute("aria-pressed", k === cas ? "true" : "false"); });
      var K = CAS[cas], w = K.w(t), rc = m * (Zs + Zp) / 2;
      var bloc = function (nom) { return (cas === "couronne" && nom === "r") || (cas === "porte" && nom === "c") || (cas === "planetaire" && nom === "s"); };
      // les angles du dessin tournent en sens horaire pour un angle positif (repère écran) : on prend l'opposé
      var ts = -w.s, tc = -w.c, tr = -w.r;
      // phase de la couronne tirée du satellite 0 : une dent du satellite tournée vers la couronne tombe dans un creux
      var tp0 = tc + PI + PI / Zp + (tc - ts) * Zs / Zp;
      tr = tc + (tp0 - tc) * Zp / Zr;
      MECA.couronne(g, c, { m: m, Z: Zr, rot: tr, fill: bloc("r") ? "#c9cdd6" : "#dfe3ea" });
      var centres = [];
      for (var k = 0; k < 3; k++) {
        var psi = tc + k * 2 * PI / 3, pc = [c[0] + rc * Math.cos(psi), c[1] - rc * Math.sin(psi)];
        centres.push(pc);
      }
      R.el("polygon", { points: centres.map(function (p) { return p.join(","); }).join(" "), fill: bloc("c") ? "rgba(150,155,170,.45)" : PLATEFORME.teinte(0.35), stroke: bloc("c") ? "#8a8f9c" : C.acc, "stroke-width": 10, "stroke-linejoin": "round" }, g);
      centres.forEach(function (pc, k) {
        var psi = tc + k * 2 * PI / 3, tp = psi + PI + PI / Zp + (psi - ts) * Zs / Zp;
        MECA.roue(g, pc, { m: m, Z: Zp, rot: tp, fill: "#cfe0ff", trou: 7 });
        R.el("circle", { cx: pc[0], cy: pc[1], r: 7, fill: bloc("c") ? "#8a8f9c" : C.acc }, g);
      });
      MECA.roue(g, c, { m: m, Z: Zs, rot: ts, fill: bloc("s") ? "#c9cdd6" : "#ffe08a", trou: 9 });
      // légende à droite
      var x = 560, lg = [["#ffe08a", "Planétaire (Z = " + Zs + ")"], ["#cfe0ff", "Satellites (Z = " + Zp + ")"], [PLATEFORME.teinte(0.6), "Porte-satellites"], ["#dfe3ea", "Couronne (Z = " + Zr + ")"]];
      lg.forEach(function (l, k) {
        R.el("rect", { x: x, y: 60 + k * 40, width: 26, height: 26, rx: 5, fill: l[0], stroke: C.fonce, "stroke-width": 1.5 }, g);
        R.texte(g, l[1], [x + 38, 73 + k * 40], { italique: false, taille: 17, ancre: "start" });
      });
      R.texte(g, "Bloqué : " + K.bloque, [x, 260], { italique: false, gras: true, taille: 18, ancre: "start", couleur: C.doux });
      R.texte(g, "Entrée : " + K.entree, [x, 295], { italique: false, gras: true, taille: 18, ancre: "start", couleur: C.z });
      R.texte(g, "Sortie : " + K.sortie, [x, 330], { italique: false, gras: true, taille: 18, ancre: "start", couleur: C.acc });
      var te = cas === "planetaire" ? w.r : w.s, tso = cas === "porte" ? w.r : w.c;
      R.texte(g, "entrée : " + R.fmt(Math.abs(te) / (2 * PI), 2) + " tour", [x, 390], { italique: false, taille: 17, ancre: "start" });
      R.texte(g, "sortie : " + R.fmt(Math.abs(tso) / (2 * PI), 2) + " tour, " + K.sens, [x, 420], { italique: false, taille: 17, ancre: "start" });
      R.rendre(zone, "\\text{rapport } i = \\frac{\\omega_e}{\\omega_s} = " + R.tc(K.i, 3) + " \\qquad \\text{(entrée : " + K.entree + ", sortie : " + K.sortie + ", " + K.sens + ")}");
    }
    dessiner();
  })();
})();
