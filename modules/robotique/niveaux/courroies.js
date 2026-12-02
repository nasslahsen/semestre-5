/* Niveau : transmission poulie-courroie. Courroie synchrone i = Z2/Z1, d_p = Zp/π, longueur primitive (4.10), profils AT, HTD, GT. */
NIVEAU({
  id: "courroies",
  init: function (fig) {
    var C = D.C, g = E.s("g", null, fig.svg);
    var n = { cotes: false, diam: false, libre: true };
    n.dessin = function () {
      E.vider(g);
      var c1 = [190, 300], r1 = 62, c2 = [480, 300], r2 = 150;
      // brins : tangentes extérieures aux deux poulies
      var dx = c2[0] - c1[0], e = Math.hypot(dx, 0), a = Math.asin((r2 - r1) / e);
      [-1, 1].forEach(function (s) {
        var t1 = [c1[0] - r1 * Math.sin(a), c1[1] + s * r1 * Math.cos(a)];
        var t2 = [c2[0] - r2 * Math.sin(a), c2[1] + s * r2 * Math.cos(a)];
        D.ligne(g, t1, t2, C.encre, 9);
      });
      D.rond(g, c2, r2 + 4, { fill: "none", stroke: C.encre, ep: 9 });
      D.rond(g, c1, r1 + 4, { fill: "none", stroke: C.encre, ep: 9 });
      D.rond(g, c2, r2, { fill: PLATEFORME.teinte(0.22), stroke: C.encre, ep: 2.5 });
      D.rond(g, c1, r1, { fill: "#cfe0ff", stroke: C.encre, ep: 2.5 });
      // crans sur la courroie autour des poulies
      [[c1, r1, 18], [c2, r2, 54]].forEach(function (q) {
        for (var k = 0; k < q[2]; k++) {
          var t = 2 * Math.PI * k / q[2];
          D.ligne(g, [q[0][0] + (q[1] - 2) * Math.cos(t), q[0][1] + (q[1] - 2) * Math.sin(t)], [q[0][0] + (q[1] + 8) * Math.cos(t), q[0][1] + (q[1] + 8) * Math.sin(t)], C.encre, 2.5);
        }
      });
      D.rond(g, c1, 8, { fill: C.encre }); D.rond(g, c2, 10, { fill: C.encre });
      D.texte(g, "1 : motrice, Z₁ = 18", [c1[0], 130], { taille: 18 });
      D.texte(g, "2 : menée, Z₂ = 54", [c2[0], 110], { taille: 18, coul: C.jeu });
      if (n.diam) {
        D.ligne(g, [c1[0] - r1, c1[1]], [c1[0] + r1, c1[1]], "#3b5bdb", 3);
        D.texte(g, "d_p1", [c1[0], c1[1] - 22], { taille: 17, mono: true, coul: "#3b5bdb" });
        D.ligne(g, [c2[0] - r2, c2[1]], [c2[0] + r2, c2[1]], "#3b5bdb", 3);
        D.texte(g, "d_p2", [c2[0] + 70, c2[1] - 22], { taille: 17, mono: true, coul: "#3b5bdb" });
      }
      if (n.cotes) {
        D.ligne(g, [c1[0], 500], [c2[0], 500], C.doux, 2.5);
        D.ligne(g, [c1[0], 488], [c1[0], 512], C.doux, 2.5); D.ligne(g, [c2[0], 488], [c2[0], 512], C.doux, 2.5);
        D.texte(g, "E = 150 mm", [(c1[0] + c2[0]) / 2, 530], { taille: 18, mono: true });
      }
      D.texte(g, "pas p = 5 mm", [340, 575], { taille: 17, mono: true, coul: C.doux });
    };
    n.dessin();
    return n;
  },
  etapes: [
    { nom: "Le rapport", jouer: function (j, n) {
      j.fig.astuce("Exemple ajouté : courroie crantée de pas 5 mm.");
      j.titre("La poulie motrice (18 dents) tourne à 1500 tr/min. À quelle vitesse tourne la poulie menée (54 dents) ?");
      j.nombre({ avant: "n_2 =", apres: "\\text{tr/min}", cases: [{ attendu: 500, tol: 0.5 }], ligne: true,
        aide: function () { return "La poulie menée a trois fois plus de dents : chaque tour de la poulie 2 demande trois tours de la poulie 1."; },
        ok: function () {
          j.bravo("500 tr/min : 1500 × 18/54.");
          j.expliquer("<p>Une courroie synchrone transmet sans glissement : il passe autant de crans sur chaque poulie. Le rapport du cours :</p>\\[ i = \\frac{Z_2}{Z_1} = \\frac{54}{18} = 3 \\qquad n_2 = \\frac{n_1}{i} \\]");
          j.suite();
        } });
    } },
    { nom: "Sans glissement", jouer: function (j, n) {
      j.titre("Pourquoi une courroie crantée garde-t-elle exactement ce rapport, même sous charge ?");
      j.choix([
        { html: "Ses dents s'engrènent dans celles des poulies : pas de glissement cinématique nominal", juste: true },
        { html: "Elle est plus tendue qu'une courroie plate", aide: "La tension aide une courroie plate à adhérer, mais elle peut quand même glisser. Regarde les crans." },
        { html: "Elle est en acier", aide: "La matière ne change pas le principe : c'est la forme du contact qui compte." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Synchrone : les dents s'engrènent.");
        j.expliquer("<p>Plate, trapézoïdale, Poly V : la courroie entraîne par adhérence et peut glisser. La courroie <b>crantée</b>, dite <b>synchrone</b>, transmet le mouvement sans glissement, comme un engrenage.</p>");
        j.suite();
      } });
    } },
    { nom: "Diamètres primitifs", jouer: function (j, n) {
      n.diam = true; n.dessin();
      j.fig.astuce("Sur le cercle primitif, il y a exactement Z pas de 5 mm.");
      j.titre("Diamètres primitifs des deux poulies ?");
      j.nombre({ avant: "d_{p1},\\ d_{p2} :", apres: "\\text{mm}", cases: [{ attendu: 28.65, tol: 0.05 }, { attendu: 85.94, tol: 0.05 }], ligne: true,
        aide: function (k) { return "Le périmètre primitif \\(\\pi d_p\\) vaut \\(Z \\times p\\). Donc \\(d_p = Z p / \\pi\\), avec Z = " + (k === 0 ? 18 : 54) + "."; },
        ok: function () {
          j.bravo("28,65 mm et 85,94 mm.");
          j.expliquer("\\[ d_p = \\frac{Z\\,p}{\\pi} \\qquad d_{p1} = \\frac{18 \\times 5}{\\pi} \\approx 28{,}65 \\text{ mm} \\qquad d_{p2} = \\frac{54 \\times 5}{\\pi} \\approx 85{,}94 \\text{ mm} \\]");
          j.suite();
        } });
    } },
    { nom: "Longueur primitive", jouer: function (j, n) {
      n.cotes = true; n.dessin();
      j.fig.astuce("Entraxe E = 150 mm.");
      j.titre("Longueur primitive de la courroie ?");
      j.texte("\\[ L \\simeq 2E + \\frac{\\pi}{2}(d_{p1} + d_{p2}) + \\frac{(d_{p2} - d_{p1})^2}{4E} \\]");
      j.nombre({ avant: "L \\simeq", apres: "\\text{mm}", cases: [{ attendu: 485.5, tol: 0.6 }], ligne: true,
        aide: function () { return "Trois termes : \\(2 \\times 150\\), puis \\(\\frac{\\pi}{2} \\times (28{,}65 + 85{,}94)\\), puis \\((85{,}94 - 28{,}65)^2 / 600\\)."; },
        ok: function () {
          j.bravo("\\(L \\simeq 300 + 180{,}0 + 5{,}5 \\approx 485{,}5\\) mm.");
          j.expliquer("<p>\\(2E\\) : les deux brins. \\(\\frac{\\pi}{2}(d_{p1} + d_{p2})\\) : un demi-tour sur chaque poulie. Le dernier terme corrige l'écart de diamètres. La courroie a donc environ \\(485{,}5 / 5 \\approx 97\\) dents, puis on prend une longueur standard du fabricant.</p>");
          j.suite();
        } });
    } },
    { nom: "Trouve l'erreur", jouer: function (j, n) {
      j.titre("Un camarade trouve \\(L \\approx 665\\) mm. Quelle erreur a-t-il faite ?");
      j.choix([
        { html: "Il a mis \\(\\pi\\) au lieu de \\(\\frac{\\pi}{2}\\) devant \\((d_{p1} + d_{p2})\\)", juste: true },
        { html: "Il a oublié le dernier terme", aide: "Sans le dernier terme, on trouve 480 mm : moins que la bonne réponse, pas plus." },
        { html: "Il a pris E au lieu de 2E", aide: "Avec E au lieu de 2E, on trouverait environ 335 mm : moins, pas plus." }
      ], { colonnes: 1, ok: function () {
        j.bravo("\\(300 + \\pi \\times 114{,}59 + 5{,}5 \\approx 665\\) mm.");
        j.expliquer("<p>La courroie fait un <b>demi-tour</b> sur chaque poulie : \\(\\frac{\\pi d_{p1}}{2} + \\frac{\\pi d_{p2}}{2} = \\frac{\\pi}{2}(d_{p1} + d_{p2})\\).</p>");
        j.suite();
      } });
    } },
    { nom: "Le bon profil", jouer: function (j, n) {
      j.titre("La courroie entraîne l'effecteur terminal d'un petit bras : il faut un jeu nul, du silence et de la vitesse. Quel profil ?");
      j.choix([
        { html: "Trapézoïdal (AT)", aide: "L'AT apporte surtout la rigidité de la dent et la précision : axes de transfert linéaire, indexeurs." },
        { html: "Curviligne (HTD)", aide: "Le HTD, c'est la capacité de couple maximale : articulations de base des bras lourds." },
        { html: "Curviligne modifié (GT / STD)", juste: true }
      ], { colonnes: 1, ok: function () {
        j.bravo("GT / STD : jeu nul, silence, vitesse.");
        j.expliquer("<p><b>AT</b> : rigidité, précision. <b>HTD</b> : couple maximal (axes 1 et 2 de bras lourds). <b>GT / STD</b> : jeu nul, silence, vitesse (effecteurs, robotique mobile, CNC, imprimantes 3D).</p>");
        j.suite();
      } });
    } }
  ]
});
