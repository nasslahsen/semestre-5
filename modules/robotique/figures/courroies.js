(function () {
  "use strict";
  var R = RM, C = R.C, PI = Math.PI;

  /* ---------- Figure : deux poulies et leur courroie synchrone ---------- */
  (function () {
    var f = R.figure("fig-courroie", { largeur: 960, hauteur: 500, titre: "Courroie synchrone : poulie motrice 1, poulie menée 2" });
    var g = R.el("g", null, f.svg), th = 0;
    var cz1 = R.curseur(f.reglages, { nom: "Z₁", min: 12, max: 40, pas: 1, val: 20, surChange: dessiner });
    var cz2 = R.curseur(f.reglages, { nom: "Z₂", min: 12, max: 80, pas: 1, val: 60, surChange: dessiner });
    var ce = R.curseur(f.reglages, { nom: "E [mm]", min: 60, max: 250, pas: 5, val: 120, surChange: dessiner });
    var cp = R.curseur(f.reglages, { nom: "p [mm]", min: 2, max: 5, pas: 1, val: 3, surChange: dessiner });
    var b = R.boutons(f.reglages);
    var bt = R.bouton(b, "Un tour de la poulie 1", function () {
      bt.disabled = true; var t0 = th;
      R.animer(3000, function (u) { th = t0 + u * 2 * PI; dessiner(); }, function () { bt.disabled = false; });
    });
    R.bouton(b, "Exemple du cours", function () { cz1.set(20); cz2.set(60); ce.set(120); cp.set(3); th = 0; dessiner(); });
    var zone = R.h("div", null, "", f.direct);
    function P(c, r, a) { return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]; }
    function dessiner() {
      R.vider(g);
      var Z1 = cz1.v, Z2 = cz2.v, E = ce.v, p = cp.v;
      var d1 = Z1 * p / PI, d2 = Z2 * p / PI, grand = d2 >= d1;
      var k = Math.min(820 / (E + (d1 + d2) / 2), 330 / Math.max(d1, d2));
      var r1 = k * d1 / 2, r2 = k * d2 / 2, e = k * E, y = 240;
      var x1 = 480 - (e + r2 - r1) / 2, c1 = [x1, y], c2 = [x1 + e, y];
      var trop = E <= (d1 + d2) / 2 + 2;
      // brins (tangentes extérieures) et arcs d'enroulement
      var a = Math.asin(Math.max(-1, Math.min(1, (r2 - r1) / e)));
      if (!trop) {
        [1, -1].forEach(function (s) {
          var t1 = P(c1, r1, s * (PI / 2 + a)), t2 = P(c2, r2, s * (PI / 2 + a));
          R.ligne(g, t1, t2, { couleur: C.z, epaisseur: 8 });
        });
        R.el("path", { d: "M" + P(c1, r1, PI / 2 + a) + " A" + r1 + " " + r1 + " 0 " + (a > 0 ? 0 : 1) + " 0 " + P(c1, r1, -PI / 2 - a), fill: "none", stroke: C.acc, "stroke-width": 8 }, g);
        R.el("path", { d: "M" + P(c2, r2, -PI / 2 - a) + " A" + r2 + " " + r2 + " 0 " + (a > 0 ? 1 : 0) + " 0 " + P(c2, r2, PI / 2 + a), fill: "none", stroke: C.acc, "stroke-width": 8 }, g);
      }
      R.el("circle", { cx: c1[0], cy: c1[1], r: r1 - 5, fill: "#dfe3ea", stroke: C.fonce, "stroke-width": 2 }, g);
      R.el("circle", { cx: c2[0], cy: c2[1], r: r2 - 5, fill: PLATEFORME.teinte(0.18), stroke: C.fonce, "stroke-width": 2 }, g);
      // dents des poulies (traits) qui tournent
      var th2 = th * Z1 / Z2;
      [[c1, r1, Z1, th], [c2, r2, Z2, th2]].forEach(function (q) {
        for (var j = 0; j < q[2]; j++) { var t = -q[3] + 2 * PI * j / q[2]; R.ligne(g, P(q[0], q[1] - 12, t), P(q[0], q[1] - 4, t), { couleur: C.fonce, epaisseur: 2 }); }
        R.ligne(g, q[0], P(q[0], (q[1] - 14) * 0.8, -q[3]), { couleur: C.fonce, epaisseur: 4 });
        R.el("circle", { cx: q[0][0], cy: q[0][1], r: 6, fill: C.fonce }, g);
      });
      R.texte(g, "1 : motrice", [c1[0], y + r1 + 30], { italique: false, gras: true, taille: 18 });
      R.texte(g, "2 : menée", [c2[0], y + r2 + 30], { italique: false, gras: true, taille: 18, couleur: C.acc });
      R.texte(g, "brins : 2E", [480, 26], { italique: false, gras: true, taille: 17, couleur: C.z });
      R.texte(g, "enroulements ≈ π/2 (d₁ + d₂)", [480, 50], { italique: false, gras: true, taille: 17, couleur: C.acc });
      if (trop) R.texte(g, "Entraxe trop petit : les poulies se touchent", [480, 470], { italique: false, gras: true, taille: 18, couleur: C.x });
      else R.texte(g, "poulie 1 : " + R.fmt(th / (2 * PI), 2) + " tour    poulie 2 : " + R.fmt(th2 / (2 * PI), 2) + " tour", [480, 470], { italique: false, taille: 17 });
      var L = 2 * E + PI / 2 * (d1 + d2) + Math.pow(d2 - d1, 2) / (4 * E);
      R.rendre(zone, "i = \\frac{Z_2}{Z_1} = " + R.tc(Z2 / Z1, 3) + " \\qquad d_{p1} = \\frac{Z_1 p}{\\pi} = " + R.tn(d1, 2) + "\\ \\text{mm} \\qquad d_{p2} = " + R.tn(d2, 2) + "\\ \\text{mm} \\qquad L \\simeq " + R.tn(L, 1) + "\\ \\text{mm} \\ (" + R.tn(L / p, 1) + "\\ \\text{dents})");
    }
    dessiner();
  })();
})();
