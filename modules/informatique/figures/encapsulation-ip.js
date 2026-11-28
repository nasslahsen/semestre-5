/* Figure : encapsulation d'une requête HTTP, couche par couche (TCP/IP), comme sur la diapositive. */
(function () {
  "use strict";
  var R = RM, A = SIS, C = A.C;
  var f = R.figure("fig-encap", {
    largeur: 960, hauteur: 490, titre: "Encapsulation, couche par couche",
    essai: "<strong>Essaie</strong> : avance étape par étape. <strong>Observe</strong> : en descendant, chaque couche ajoute son en-tête ; à la réception, on refait le chemin à l'envers."
  });
  // à gauche, les quatre couches en colonne ; à droite, le paquet de chaque couche : chaque couche ajoute son en-tête devant
  var L = [["Application", "HTTP"], ["Transport", "TCP"], ["Internet", "IPv4"], ["Accès réseau", "Trame"]];
  var nd = L.map(function (l, i) { return { x: 30, y: 54 + i * 104, w: 230, h: 76, t: l[0], taille: 20 }; });
  var X0 = 300, X1 = 930, WD = 230, WH = 125;
  A.etapesFig(f, nd, [
    "<strong>Application</strong> : le navigateur prépare la requête HTTP.",
    "<strong>Transport</strong> : TCP ajoute son en-tête (ports source et destination) : HTTP + TCP.",
    "<strong>Internet</strong> : IPv4 ajoute les adresses IP : HTTP + TCP + IPv4.",
    "<strong>Accès réseau</strong> : la trame est construite et envoyée en bits sur le support. À la réception, on remonte : chaque couche retire son en-tête (désencapsulation)."
  ], { depart: "Avance pour descendre les couches.", devant: function (gg, k) {
    A.texte(gg, "Envoi : encapsulation, chaque couche ajoute son en-tête", [(X0 + X1) / 2, 26], { taille: 18, gras: 700, coul: C.doux, halo: false });
    for (var i = 0; i < k; i++) {
      var y = 54 + i * 104;
      A.boite(gg, X0, y, X1 - X0, 76, { fond: C.fond, bord: C.trait, ep: 2, rx: 10 });
      // données HTTP à droite, puis un en-tête de plus vers la gauche à chaque couche
      for (var j = 0; j <= i; j++) {
        var w = j === 0 ? WD : WH, x = j === 0 ? X1 - 10 - WD : X1 - 10 - WD - j * WH;
        var neuf = j === i && i === k - 1;
        A.boite(gg, x, y + 8, w, 60, { titre: L[j][1], fond: neuf ? C.jeuPale : "#fff", bord: C.jeu, ep: neuf ? 4 : 2.5, rx: 8, taille: 20, mono: true });
      }
    }
    if (k >= 4) { A.s("path", { d: "M" + (X1 - 10 - WD - 3 * WH) + " 474 q 20 -18 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0", fill: "none", stroke: C.doux, "stroke-width": 3 }, gg); }
  } });
})();
