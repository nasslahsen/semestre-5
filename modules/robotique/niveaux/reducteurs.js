/* Niveau : réducteurs. Rôle, calcul n_s et C_s, comparaison roue et vis / planétaire, choix harmonique, trois rôles du planétaire, onde de déformation. */
NIVEAU({
  id: "reducteurs",
  init: function (fig) {
    var C = D.C, g = E.s("g", null, fig.svg);
    var n = { e: ["3000 tr/min", "0,4 N·m"], r: ["?", "?"], s: ["?", "?"] };
    function bloc(x, titre, l, coul) {
      E.s("rect", { x: x, y: 215, width: 196, height: 170, rx: 16, fill: coul, stroke: C.encre, "stroke-width": 3 }, g);
      D.texte(g, titre, [x + 98, 250], { taille: 20, fond: false });
      D.texte(g, l[0], [x + 98, 302], { taille: 17, mono: true, fond: false });
      D.texte(g, l[1], [x + 98, 342], { taille: 17, mono: true, fond: false });
    }
    n.dessin = function () {
      E.vider(g);
      bloc(12, "Moteur", n.e, "#cfe0ff");
      bloc(242, "Réducteur", n.r, "#eef0f4");
      bloc(472, "Sortie", n.s, PLATEFORME.teinte(0.2));
      D.fleche(g, [210, 300], [240, 300], C.encre, 4);
      D.fleche(g, [440, 300], [470, 300], C.encre, 4);
      D.texte(g, "Motoréducteur", [340, 140], { taille: 22 });
      D.texte(g, "vitesse divisée, couple multiplié", [340, 450], { taille: 18, coul: C.doux, gras: false });
    };
    n.dessin();
    return n;
  },
  etapes: [
    { nom: "À quoi il sert", jouer: function (j, n) {
      j.titre("Le moteur électrique tourne très vite mais délivre un couple faible. À quoi sert le réducteur ?");
      j.choix([
        { html: "Diminuer la vitesse de sortie et augmenter le couple", juste: true },
        { html: "Augmenter la vitesse et le couple", aide: "Sans compter les pertes, la puissance \\(P = C\\omega\\) est la même des deux côtés : si l'un monte, l'autre baisse." },
        { html: "Augmenter la puissance du moteur", aide: "Un réducteur ne crée pas de puissance : il en perd un peu (rendement)." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Vitesse divisée, couple multiplié.");
        j.expliquer("<p>Moteur et réducteur forment un <b>motoréducteur</b>. Le couple augmenté permet d'entraîner des charges lourdes : convoyeurs, barrières, bras robotisés.</p>");
        j.suite();
      } });
    } },
    { nom: "Planétaire", jouer: function (j, n) {
      n.r = ["planétaire", "i = 25, η = 0,92"]; n.dessin();
      j.fig.astuce("Exemple ajouté. Rapport i = ωe/ωs.");
      j.titre("Vitesse et couple à la sortie du réducteur planétaire ?");
      j.nombre({ avant: "n_s,\\ C_s :", cases: [{ attendu: 120, tol: 0.5 }, { attendu: 9.2, tol: 0.01 }], ligne: true,
        aide: function (k) { return k === 0 ? "\\(n_s = n_e / i\\), en tr/min." : "\\(C_s \\simeq C_m\\, i\\, \\eta\\), en N·m."; },
        ok: function () {
          n.s = ["120 tr/min", "9,2 N·m"]; n.dessin();
          j.bravo("120 tr/min et 9,2 N·m.");
          j.expliquer("\\[ n_s = \\frac{3000}{25} = 120 \\text{ tr/min} \\qquad C_s \\simeq 0{,}4 \\times 25 \\times 0{,}92 = 9{,}2 \\text{ N}\\cdot\\text{m} \\]<p>Le rendement 0,92 est dans la plage du tableau pour un planétaire à deux étages (90 à 93 %).</p>");
          j.suite();
        } });
    } },
    { nom: "Roue et vis sans fin", jouer: function (j, n) {
      n.r = ["vis sans fin", "i = 25, η = 0,60"]; n.s = ["120 tr/min", "?"]; n.dessin();
      j.titre("Même moteur, même rapport, mais un réducteur à roue et vis sans fin de rendement 0,60. Couple de sortie ?");
      j.nombre({ avant: "C_s \\simeq", apres: "\\text{N}\\cdot\\text{m}", cases: [{ attendu: 6, tol: 0.01 }], ligne: true,
        aide: function () { return "Seul le rendement change : \\(0{,}4 \\times 25 \\times 0{,}60\\)."; },
        ok: function () {
          n.s = ["120 tr/min", "6 N·m"]; n.dessin();
          j.bravo("6 N·m au lieu de 9,2.");
          j.expliquer("<p>Roue et vis sans fin : <b>très fort rapport sous petit volume</b>, silencieux, irréversibilité possible, mais rendement de <b>50 à 90 %</b> pour un étage, contre 95 à 97 % pour un planétaire à un étage.</p>");
          j.suite();
        } });
    } },
    { nom: "Robot de précision", jouer: function (j, n) {
      n.r = ["?", "jeu quasi nul"]; n.s = ["?", "?"]; n.dessin();
      j.titre("L'articulation d'un robot de précision demande un jeu angulaire quasi nul, un réducteur ultra-compact et coaxial, avec un rapport de 100 en un étage. Quel réducteur ?");
      j.choix([
        { html: "Engrenages cylindriques à un étage", aide: "Un étage d'engrenages cylindriques donne 1,2 à 6 : loin de 100." },
        { html: "Réducteur harmonique", juste: true },
        { html: "Couple conique", aide: "Le couple conique sert de renvoi d'angle à 90°, avec 1 à 5 en un étage." }
      ], { colonnes: 1, ok: function () {
        n.r = ["harmonique", "i de 30 à 320"]; n.dessin();
        j.bravo("Harmonique : 30 à 320 en un étage, zéro backlash.");
        j.expliquer("<p>Le réducteur <b>harmonique</b> (onde de déformation) : jeu angulaire quasi nul, ultra-compact, coaxial, idéal pour la robotique de précision. Rendement de 70 à 85 %.</p>");
        j.suite();
      } });
    } },
    { nom: "Les trois rôles", jouer: function (j, n) {
      j.titre("Planétaire, satellites et porte-satellites, couronne : comment un train planétaire transmet-il de la puissance ?");
      j.choix([
        { html: "On bloque un élément, on entraîne un deuxième (entrée), le troisième est la sortie", juste: true },
        { html: "Les trois éléments tournent librement ensemble", aide: "Si rien n'est bloqué, le train tourne d'un bloc ou en roue libre : il faut trois rôles distincts." },
        { html: "Seule la couronne tourne, les satellites restent fixes", aide: "Ce n'est qu'une configuration possible. La règle générale : un bloqué, une entrée, une sortie." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Trois rôles distincts : bloqué, entrée, sortie.");
        j.expliquer("<p>En bloquant un élément et en appliquant la rotation sur un deuxième (<b>l'entrée</b>), on modifie la vitesse, le couple ou le sens de rotation du troisième (<b>la sortie</b>).</p>");
        j.suite();
      } });
    } },
    { nom: "L'onde de déformation", jouer: function (j, n) {
      j.titre("Générateur d'ondes, couronne flexible, couronne rigide : grâce à quoi le réducteur harmonique réduit-il la vitesse ?");
      j.choix([
        { html: "Une différence du nombre de dents entre les deux couronnes", juste: true },
        { html: "Des satellites qui roulent dans une couronne", aide: "Ça, c'est le planétaire. Ici, une pièce se déforme." },
        { html: "Une vis qui fait tourner une roue", aide: "Ça, c'est la roue et vis sans fin." }
      ], { colonnes: 1, ok: function () {
        j.bravo("Une différence du nombre de dents.");
        j.expliquer("<p>Le générateur d'ondes déforme élastiquement la <b>couronne flexible</b>, qui engrène avec la <b>couronne rigide</b>. Leur différence du nombre de dents donne une réduction très grande et très précise.</p>");
        j.suite();
      } });
    } }
  ]
});
