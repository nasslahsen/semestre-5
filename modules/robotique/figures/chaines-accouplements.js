(function () {
  "use strict";
  var R = RM, C = R.C;

  /* ---------- Figure : désalignements et accouplement rigide ou souple ---------- */
  (function () {
    var f = R.figure("fig-desalignement", { largeur: 960, hauteur: 440, titre: "Deux arbres à accoupler : désalignement et accouplement" });
    var g = R.el("g", null, f.svg), type = "radial";
    var b = R.boutons(f.reglages), bts = {};
    [["aligne", "Alignés"], ["radial", "Radial"], ["axial", "Axial"], ["angulaire", "Angulaire"]].forEach(function (o) {
      bts[o[0]] = R.bouton(b, o[1], function () { type = o[0]; dessiner(); });
    });
    var rig = R.bascule(f.reglages, "Accouplement rigide", false, dessiner);
    var zone = R.h("div", null, "", f.direct);
    function rect(x, y, w, h, fill) { return R.el("rect", { x: x, y: y, width: w, height: h, rx: 6, fill: fill, stroke: C.fonce, "stroke-width": 2 }, g); }
    function dessiner() {
      R.vider(g);
      Object.keys(bts).forEach(function (k) { bts[k].setAttribute("aria-pressed", k === type ? "true" : "false"); });
      var y = 220, dy = type === "radial" ? 40 : 0, ang = type === "angulaire" ? 9 : 0, dx = type === "axial" ? 40 : 0, mal = type !== "aligne";
      var forcer = rig.checked && mal;
      // moteur et arbre moteur
      rect(30, y - 70, 130, 140, "#cfe0ff"); R.texte(g, "moteur", [95, y], { italique: false, gras: true, taille: 18 });
      rect(160, y - 14, 270, 28, "#dfe3ea");
      rect(250, y + 14, 60, 50, "#eef0f4"); R.texte(g, "palier", [280, y + 84], { italique: false, taille: 16 });
      // arbre mené : position réelle, ou forcée sur l'axe du moteur par un accouplement rigide
      var x0 = 480 + dx, a = (forcer ? 0 : ang) * Math.PI / 180, yy = y - (forcer ? 0 : dy);
      var gr = R.el("g", { transform: "rotate(" + (forcer ? 0 : -ang) + " " + x0 + " " + (y - dy) + ")" }, g);
      if (!forcer) {
        R.el("rect", { x: x0, y: yy - 14, width: 400, height: 28, rx: 6, fill: PLATEFORME.teinte(0.25), stroke: C.fonce, "stroke-width": 2 }, gr);
      } else {
        // l'arbre est tordu pour rejoindre l'axe du moteur : il force sur ses paliers
        var ydep = y, yfin = y - dy;
        R.el("path", { d: "M" + x0 + " " + (ydep - 14) + " C 620 " + (ydep - 14) + " 660 " + (yfin - 14) + " 880 " + (yfin - 14) + " L 880 " + (yfin + 14) + " C 660 " + (yfin + 14) + " 620 " + (ydep + 14) + " " + x0 + " " + (ydep + 14) + " Z", fill: PLATEFORME.teinte(0.25), stroke: C.fonce, "stroke-width": 2 }, gr);
      }
      R.el("rect", { x: 730, y: y - dy + 14, width: 60, height: 50, rx: 6, fill: "#eef0f4", stroke: C.fonce, "stroke-width": 2 }, gr);
      R.ligne(g, [20, y], [940, y], { couleur: C.doux, tirets: "10 7" });
      // accouplement
      var xa = 430, ya = y;
      if (rig.checked) {
        rect(xa, ya - 32, 50 + dx, 64, "#b9bfcc"); R.texte(g, "rigide", [xa + 25 + dx / 2, ya - 50], { italique: false, gras: true, taille: 16 });
      } else {
        // soufflet : un tube plissé qui relie les deux bouts d'arbre, quel que soit le décalage
        var n = 8, w = (50 + dx) / n, haut = [], bas = [];
        for (var k = 0; k <= n; k++) {
          var u = k / n, x = xa + k * w, ym = y + (yy - y) * u, r = 30 + (k % 2 ? 7 : 0);
          haut.push([x, ym - r]); bas.push([x, ym + r]);
        }
        R.el("polygon", { points: haut.concat(bas.reverse()).map(function (p) { return p.join(","); }).join(" "), fill: "#d6f0e2", stroke: C.y, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        bas.reverse();
        for (k = 1; k < n; k++) R.ligne(g, haut[k], bas[k], { couleur: C.y, epaisseur: 1.5 });
        R.texte(g, "souple (soufflet)", [xa + 25 + dx / 2, ya - 70], { italique: false, gras: true, taille: 16, couleur: C.y });
      }
      if (forcer) {
        R.fleche(g, [280, y + 150], [280, y + 66], { couleur: C.x, epaisseur: 5 });
        R.fleche(g, [760, y - 150], [760, y - dy - 16], { couleur: C.x, epaisseur: 5 });
        R.texte(g, "efforts parasites sur les paliers", [520, 410], { italique: false, gras: true, taille: 19, couleur: C.x });
      } else if (mal) R.texte(g, "le désalignement est absorbé par l'accouplement", [520, 410], { italique: false, gras: true, taille: 19, couleur: C.y });
      var noms = { aligne: "Arbres alignés : pas de désalignement.", radial: "Désalignement radial : axes parallèles mais décalés.", axial: "Désalignement axial : les arbres s'écartent le long de l'axe.", angulaire: "Désalignement angulaire : les axes forment un angle." };
      zone.innerHTML = "<p>" + noms[type] + " " + (forcer ? "Un accouplement trop rigide force l'alignement : il <strong>charge inutilement les paliers</strong>." : mal ? "Un accouplement adapté transmet le couple sans forcer." : "") + "</p>";
    }
    dessiner();
  })();
})();
