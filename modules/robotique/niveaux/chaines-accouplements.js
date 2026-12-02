/* Niveau : chaînes et accouplements. Chaîne en milieu médical, courroie ou chaîne, désalignements radial, axial, angulaire, accouplement trop rigide. */
NIVEAU({
  id: "chaines-accouplements",
  init: function (fig) {
    var C = D.C, g = E.s("g", null, fig.svg);
    var n = { mode: "chaine" };
    function arbre(x0, x1, y0, y1, coul) {
      var a = Math.atan2(y1 - y0, x1 - x0), h = 22, s = Math.sin(a), c = Math.cos(a);
      E.s("polygon", { points: [[x0 - s * h, y0 + c * h], [x1 - s * h, y1 + c * h], [x1 + s * h, y1 - c * h], [x0 + s * h, y0 - c * h]].map(function (p) { return p.join(","); }).join(" "), fill: coul, stroke: C.encre, "stroke-width": 2.5 }, g);
    }
    n.dessin = function () {
      E.vider(g);
      if (n.mode === "chaine") {
        var c1 = [200, 300], c2 = [480, 300], r1 = 70, r2 = 110;
        [-1, 1].forEach(function (s) { D.ligne(g, [c1[0], c1[1] + s * r1], [c2[0], c2[1] + s * r2], C.encre, 10, "4 8"); });
        E.s("path", { d: "M" + c1[0] + "," + (c1[1] - r1) + " A" + r1 + " " + r1 + " 0 0 0 " + c1[0] + "," + (c1[1] + r1), fill: "none", stroke: C.encre, "stroke-width": 10, "stroke-dasharray": "4 8" }, g);
        E.s("path", { d: "M" + c2[0] + "," + (c2[1] - r2) + " A" + r2 + " " + r2 + " 0 0 1 " + c2[0] + "," + (c2[1] + r2), fill: "none", stroke: C.encre, "stroke-width": 10, "stroke-dasharray": "4 8" }, g);
        D.rond(g, c1, r1 - 8, { fill: "#cfe0ff", stroke: C.encre, ep: 2.5 });
        D.rond(g, c2, r2 - 8, { fill: PLATEFORME.teinte(0.22), stroke: C.encre, ep: 2.5 });
        D.rond(g, c1, 8, { fill: C.encre }); D.rond(g, c2, 10, { fill: C.encre });
        D.texte(g, "Transmission par chaîne", [340, 120], { taille: 21 });
        D.texte(g, "sans glissement, efforts très élevés", [340, 480], { taille: 18, coul: C.doux, gras: false });
        return;
      }
      var y = 300, dy = n.mode === "radial" ? 50 : 0, ang = n.mode === "angulaire" ? 12 : 0, ecart = n.mode === "axial" ? 50 : 0;
      arbre(70, 300, y, y, "#cfe0ff");
      var x0 = 380 + ecart, a = ang * Math.PI / 180;
      arbre(x0, x0 + 230 * Math.cos(a), y - dy, y - dy - 230 * Math.sin(a), PLATEFORME.teinte(0.25));
      E.s("rect", { x: 290, y: y - 60, width: 30, height: 120, rx: 6, fill: "#dfe3ea", stroke: C.encre, "stroke-width": 2.5 }, g);
      E.s("rect", { x: x0 - 20, y: y - dy - 60, width: 30, height: 120, rx: 6, fill: "#dfe3ea", stroke: C.encre, "stroke-width": 2.5, transform: "rotate(" + (-ang) + " " + (x0 - 5) + " " + (y - dy) + ")" }, g);
      D.ligne(g, [40, y], [660, y], C.doux, 2, "10 8");
      D.texte(g, "arbre moteur", [170, y + 70], { taille: 18 });
      D.texte(g, "arbre mené", [520, y + 90], { taille: 18, coul: C.jeu });
      D.texte(g, "Deux arbres à accoupler", [340, 120], { taille: 21 });
    };
    n.dessin();
    return n;
  },
  etapes: [
    { nom: "Près du patient", jouer: function (j, n) {
      n.mode = "chaine"; n.dessin();
      j.titre("Pourquoi les transmissions par chaîne ne sont-elles pas utilisées à proximité directe du patient ?");
      j.choix([
        { html: "Hygiène (lubrification par graisse ou huile) et bruit", juste: true },
        { html: "Elles glissent et perdent leur rapport", aide: "Au contraire : une chaîne transmet sans glissement." },
        { html: "Elles ne supportent pas les efforts", aide: "Une chaîne supporte des efforts très élevés. Le problème est ailleurs : ce qu'il faut pour la faire fonctionner." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Hygiène et bruit.");
        j.expliquer("<p>Une chaîne demande une tension correcte, une protection et, le plus souvent, une <b>lubrification</b> : graisse ou huile, incompatibles avec la proximité du patient, et elle est bruyante.</p>");
        j.suite();
      } });
    } },
    { nom: "Sa place à l'hôpital", jouer: function (j, n) {
      j.titre("Où une chaîne peut-elle avantageusement servir dans un hôpital ?");
      j.choix([
        { html: "Dans le poignet d'un robot chirurgical", aide: "Le poignet est au contact du champ opératoire : hygiène et bruit l'excluent." },
        { html: "Dans un mécanisme de levage lourd ou le convoyage des lits", juste: true },
        { html: "Dans l'effecteur d'un robot d'échographie", aide: "L'effecteur touche le patient : c'est justement là qu'on l'évite." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Levage lourd, convoyage, châssis internes.");
        j.expliquer("<p>Loin du patient, sa robustesse devient un atout : mécanismes de <b>levage lourds</b>, <b>convoyage</b> de charges médicales (manutention des lits, flux de stérilisation), châssis internes de certains équipements.</p>");
        j.suite();
      } });
    } },
    { nom: "Courroie ou chaîne", jouer: function (j, n) {
      j.titre("Pour un axe robotique léger, que conseille le cours ?");
      j.choix([
        { html: "La courroie synchrone, qui réduit le bruit et la masse", juste: true },
        { html: "La chaîne, pour sa robustesse", aide: "La chaîne convient quand la robustesse ou la température de service est prioritaire. Ici, l'axe est léger." },
        { html: "Une courroie plate, pour son prix", aide: "Une courroie plate peut glisser : le robot perdrait sa position." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Courroie synchrone : moins de bruit, moins de masse.");
        j.expliquer("<p>Les deux transmettent sans glissement. Axe léger : <b>courroie synchrone</b>. Robustesse ou température prioritaires : <b>chaîne</b>.</p>");
        j.suite();
      } });
    } },
    { nom: "Décalés", jouer: function (j, n) {
      n.mode = "radial"; n.dessin();
      j.fig.astuce("Le trait pointillé est l'axe de l'arbre moteur.");
      j.titre("Quel désalignement l'accouplement doit-il compenser ici ?");
      j.choix([
        { html: "Radial", juste: true },
        { html: "Axial", aide: "Axial : les arbres s'écartent le long de l'axe. Ici, les deux axes sont parallèles mais l'un est plus haut." },
        { html: "Angulaire", aide: "Angulaire : les axes font un angle. Ici, ils restent parallèles." }
      ], { ok: function () {
        j.bravo("Radial : axes parallèles mais décalés.");
        j.expliquer("<p>Un accouplement transmet le couple entre deux arbres. Selon son type, il compense un désalignement <b>radial</b>, <b>axial</b> ou <b>angulaire</b>.</p>");
        j.suite();
      } });
    } },
    { nom: "Inclinés", jouer: function (j, n) {
      n.mode = "angulaire"; n.dessin();
      j.titre("Et ici ?");
      j.choix([
        { html: "Radial", aide: "Les axes ne sont plus parallèles : regarde l'arbre mené par rapport au pointillé." },
        { html: "Axial", aide: "L'écart n'est pas le long de l'axe : l'arbre mené est incliné." },
        { html: "Angulaire", juste: true }
      ], { ok: function () {
        j.bravo("Angulaire : les axes forment un angle.");
        j.expliquer("<p>Le cours cite plusieurs types d'accouplements : rigide, Oldham, joint de cardan, élastique, à soufflet, magnétique. On le choisit selon le désalignement en présence.</p>");
        j.suite();
      } });
    } },
    { nom: "Trop rigide", jouer: function (j, n) {
      n.mode = "radial"; n.dessin();
      j.titre("On relie ces deux arbres décalés par un accouplement rigide. Que se passe-t-il ?");
      j.choix([
        { html: "Il charge inutilement les paliers de rotation", juste: true },
        { html: "Rien : un accouplement rigide transmet mieux le couple", aide: "Il transmet le couple, mais il force aussi les deux arbres à s'aligner. Qui encaisse cet effort ?" },
        { html: "La vitesse de sortie diminue", aide: "Un accouplement ne change pas la vitesse : il relie deux arbres." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Les paliers encaissent l'effort de réalignement.");
        j.expliquer("<p>Un accouplement <b>trop rigide</b> avec des axes mal alignés <b>charge inutilement les paliers</b> : il faut un accouplement qui compense le désalignement.</p>");
        j.suite();
      } });
    } }
  ]
});
