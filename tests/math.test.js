// Vérifie les calculs des figures et tous les exemples chiffrés des pages.
// Lancer : node tests/math.test.js
"use strict";
const assert = require("assert");
const { m } = require("../commun/js/lib.js");
const D = m.DEG;
const proche = (a, b, tol = 1e-9, msg = "") => assert.ok(Math.abs(a - b) <= tol, `${msg} ${a} != ${b}`);
const procheMat = (A, B, tol = 1e-9) => A.forEach((l, i) => l.forEach((v, j) => proche(v, B[i][j], tol, `[${i}][${j}]`)));
const procheVec = (u, v, tol = 1e-9) => u.forEach((x, i) => proche(x, v[i], tol, `[${i}]`));
let n = 0;
const test = (nom, f) => { f(); n++; console.log("ok -", nom); };

test("Rx, Ry, Rz et compositions appartiennent à SO(3)", () => {
  for (const R of [m.Rz(0.7), m.Ry(-1.1), m.Rx(2.3), m.eulerZYX(0.3, -0.8, 1.9), m.eulerXYZ(1, 0.4, -2)]) {
    proche(m.det3(R), 1);
    procheMat(m.matMul(m.transpose(R), R), m.identite(3));
  }
});

test("matrices élémentaires écrites comme dans le cours", () => {
  const a = 0.4;
  procheMat(m.Rz(a), [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]]);
  procheMat(m.Ry(a), [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]]);
  procheMat(m.Rx(a), [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]]);
});

test("repère : distance P1(10;20;5) P2(13;24;5) = 5 mm ; norme (2;-1;2) = 3", () => {
  proche(m.norme(m.sub([13, 24, 5], [10, 20, 5])), 5);
  proche(m.norme([2, -1, 2]), 3);
});

test("produit scalaire : instrument (1;0;1) et os (0;0;1) font 45°", () => {
  const a = [1, 0, 1], b = [0, 0, 1];
  proche(m.dot(a, b), 1);
  proche(Math.acos(m.dot(a, b) / (m.norme(a) * m.norme(b))) / D, 45);
});

test("exercice des deux repères : produits scalaires du corrigé", () => {
  const a = 30 * D, x1 = [1, 0, 0], y1 = [0, 1, 0], z1 = [0, 0, 1];
  const x2 = [Math.cos(a), Math.sin(a), 0], y2 = [-Math.sin(a), Math.cos(a), 0];
  proche(m.dot(x1, x2), Math.cos(a)); proche(m.dot(y1, y2), Math.cos(a));
  proche(m.dot(y1, x2), Math.sin(a)); proche(m.dot(x1, y2), -Math.sin(a));
  proche(m.dot(x1, y1), 0); proche(m.dot(z1, x1), 0);
  proche(m.dot(x1, x2), 0.8660254, 1e-6); proche(m.dot(y1, x2), 0.5); proche(m.dot(x1, y2), -0.5);
});

test("exercice des deux repères : les 11 produits vectoriels du corrigé", () => {
  const a = 0.6, s = Math.sin(a), c = Math.cos(a);
  const x1 = [1, 0, 0], y1 = [0, 1, 0], z1 = [0, 0, 1], z2 = z1;
  const x2 = [c, s, 0], y2 = [-s, c, 0];
  procheVec(m.cross(x1, y1), z1);
  procheVec(m.cross(x1, x2), [0, 0, s]);
  procheVec(m.cross(y1, y2), [0, 0, s]);
  procheVec(m.cross(z2, y1), [-1, 0, 0]);
  procheVec(m.cross(z2, x1), y1);
  procheVec(m.cross(x1, y2), [0, 0, c]);
  procheVec(m.cross(y1, x2), [0, 0, -c]);
  procheVec(m.cross(y2, x1), [0, 0, -c]);
  procheVec(m.cross(y2, y1), [0, 0, -s]);
  procheVec(m.cross(x2, z1), m.scale(y2, -1));
  procheVec(m.cross(x2, x1), [0, 0, -s]);
});

test("produit vectoriel : (1;2;0) ∧ (0;1;3) = (6;-3;1)", () => {
  procheVec(m.cross([1, 2, 0], [0, 1, 3]), [6, -3, 1]);
});

test("cylindriques : (-1;1;2) -> r = √2, θ = 135° ; cible 5 cm à 45°", () => {
  const c = m.versCylindrique(-1, 1, 2);
  proche(c.r, Math.SQRT2); proche(c.theta / D, 135);
  const b = m.versCartesien(c.r, c.theta, c.z); proche(b.x, -1); proche(b.y, 1);
  const p = m.versCartesien(5, 45 * D, 0); proche(p.x, 3.5355, 1e-4); proche(p.y, 3.5355, 1e-4);
  proche(m.versCylindrique(0, -2, 1).theta / D, -90);
});

test("Chasles : Os(2;1), OsM = 1,5 xs, rotation 0° puis 90°", () => {
  procheVec(m.add([2, 1, 0], m.matVec(m.Rz(0), [1.5, 0, 0])), [3.5, 1, 0]);
  procheVec(m.add([2, 1, 0], m.matVec(m.Rz(90 * D), [1.5, 0, 0])), [2, 2.5, 0]);
});

test("matrice de rotation : α = 30°, V¹ = (2;1;0) -> V⁰ = (1,232;1,866;0)", () => {
  procheVec(m.matVec(m.Rz(30 * D), [2, 1, 0]), [1.2320508, 1.8660254, 0], 1e-6);
});

test("SO(3) : miroir de det -1 ; R_z(90°)⁻¹ = R_z(-90°)", () => {
  proche(m.det3([[1, 0, 0], [0, 1, 0], [0, 0, -1]]), -1);
  procheMat(m.transpose(m.Rz(90 * D)), m.Rz(-90 * D));
});

test("rotations élémentaires : Rz(90)Rx(90) et ordre inverse", () => {
  procheMat(m.matMul(m.Rz(90 * D), m.Rx(90 * D)), [[0, 0, 1], [1, 0, 0], [0, 1, 0]]);
  procheMat(m.matMul(m.Rx(90 * D), m.Rz(90 * D)), [[0, -1, 0], [0, 0, -1], [1, 0, 0]]);
  procheMat(m.Ry(90 * D), [[0, 0, 1], [0, 1, 0], [-1, 0, 0]]);
});

test("Euler ZYX (téléphone du cours) : Rz(-90)Ry(90), x2 = -z0", () => {
  procheMat(m.Rz(-90 * D), [[0, 1, 0], [-1, 0, 0], [0, 0, 1]]);
  const R02 = m.matMul(m.Rz(-90 * D), m.Ry(90 * D));
  procheMat(R02, [[0, 1, 0], [0, 0, -1], [-1, 0, 0]]);
  procheVec(m.colonne(R02, 0), [0, 0, -1]);
  procheMat(m.eulerZYX(90 * D, 0, 90 * D), [[0, 0, 1], [1, 0, 0], [0, 1, 0]]);
});

test("Euler XYZ (téléphone du cours) : φ = 90°, θ = 90°, ψ = -90°, repères intermédiaires", () => {
  const R1 = m.Rx(90 * D);
  procheVec(m.colonne(R1, 0), [1, 0, 0]); procheVec(m.colonne(R1, 1), [0, 0, 1]); procheVec(m.colonne(R1, 2), [0, -1, 0]);
  const R2 = m.matMul(R1, m.Ry(90 * D));
  procheVec(m.colonne(R2, 0), [0, 1, 0]); procheVec(m.colonne(R2, 1), [0, 0, 1]); procheVec(m.colonne(R2, 2), [1, 0, 0]);
  const R3 = m.eulerXYZ(90 * D, 90 * D, -90 * D);
  procheVec(m.colonne(R3, 0), [0, 0, -1]); procheVec(m.colonne(R3, 1), [0, 1, 0]); procheVec(m.colonne(R3, 2), [1, 0, 0]);
});

test("changement de repère et matrice homogène : (1;2;0), 90°, (0,5;0;0) -> (1;2,5;0)", () => {
  const T = m.homog(m.Rz(90 * D), [1, 2, 0]);
  procheVec(m.appliquer(T, [0.5, 0, 0]), [1, 2.5, 0]);
  procheVec(m.add([1, 2, 0], m.matVec(m.Rz(90 * D), [0.5, 0, 0])), [1, 2.5, 0]);
  const Ti = m.homogInv(T);
  procheVec(m.blocP(Ti), [-2, 1, 0]);
  procheVec(m.appliquer(Ti, [1, 2.5, 0]), [0.5, 0, 0]);
  procheMat(m.matMul(T, Ti), m.identite(4));
  procheVec(m.add([1, 2, 0], m.matVec(m.Rz(0), [0.5, 0, 0])), [1.5, 2, 0]);
});

test("composition : Rot·Trans et Trans·Rot (α = 90°, d = 1 et d = 2)", () => {
  for (const d of [1, 2]) {
    const Rot = m.homog(m.Rz(90 * D), [0, 0, 0]), Tr = m.homog(m.identite(3), [d, 0, 0]);
    procheVec(m.blocP(m.matMul(Rot, Tr)), [0, d, 0]);
    procheVec(m.blocP(m.matMul(Tr, Rot)), [d, 0, 0]);
    procheMat(m.blocR(m.matMul(Rot, Tr)), m.blocR(m.matMul(Tr, Rot)));
  }
});

test("chaîne plane : T^{0,3} = T^{0,1}T^{1,2}T^{2,3} et position de M", () => {
  const th = [0.5, 0.7, -0.9], L = [1.4, 1.1, 0.8];
  const ch = m.chainePlane(th, L);
  procheMat(ch.T[2].cumul, m.matMul(m.matMul(ch.T[0].local, ch.T[1].local), ch.T[2].local));
  const a1 = th[0], a2 = a1 + th[1], a3 = a2 + th[2];
  procheVec(ch.bout, [L[0] * Math.cos(a1) + L[1] * Math.cos(a2) + L[2] * Math.cos(a3), L[0] * Math.sin(a1) + L[1] * Math.sin(a2) + L[2] * Math.sin(a3), 0]);
});

test("bras 2R : formule directe, T^{0,2} et exemple 0,4 / 0,3 / 30° / 45°", () => {
  for (const [a, b, l1, l2] of [[30, 45, 0.4, 0.3], [-120, 70, 0.5, 0.2], [90, -90, 0.5, 0.5]]) {
    const r = m.bras2R(a * D, b * D, l1, l2);
    proche(r.M[0], l1 * Math.cos(a * D) + l2 * Math.cos((a + b) * D));
    proche(r.M[1], l1 * Math.sin(a * D) + l2 * Math.sin((a + b) * D));
    procheMat(m.blocR(r.T02), m.Rz((a + b) * D));
    procheVec(m.blocP(r.T02), [l1 * Math.cos(a * D), l1 * Math.sin(a * D), 0]);
  }
  const r = m.bras2R(30 * D, 45 * D, 0.4, 0.3);
  proche(r.M[0], 0.4241, 1e-4); proche(r.M[1], 0.4898, 1e-4);
  proche(Math.hypot(r.M[0], r.M[1]), 0.648, 1e-3);
  proche(r.T02[0][0], 0.2588, 1e-4); proche(r.T02[1][0], 0.9659, 1e-4);
  proche(r.T02[0][3], 0.3464, 1e-4); proche(r.T02[1][3], 0.2, 1e-9);
  const q = m.bras2R(90 * D, -90 * D, 0.5, 0.5); procheVec(q.M, [0.5, 0.5, 0]);
  proche(Math.cos(75 * D), Math.cos(30 * D) * Math.cos(45 * D) - Math.sin(30 * D) * Math.sin(45 * D));
});

test("produit matriciel : dimensions", () => {
  assert.throws(() => m.matMul([[1, 2, 3, 4], [5, 6, 7, 8]], [[1, 2], [3, 4], [5, 6]]));
  assert.deepStrictEqual(m.matMul([[1, 2], [3, 4]], [[0, 1], [1, 0]]), [[2, 1], [4, 3]]);
  assert.deepStrictEqual(m.matMul([[0, 1], [1, 0]], [[1, 2], [3, 4]]), [[3, 4], [1, 2]]);
});

test("partie A : temps de cycle du cours, vitesse doublée, question, charge, SCARA, mise à l'échelle", () => {
  const d = [0.30, 0.20, 0.55, 0.15, 0.45, 0.35], mouvement = [true, false, true, false, true, false];
  const T = d.reduce((a, b) => a + b, 0);
  proche(T, 2.00, 1e-12); proche(3600 / T, 1800, 1e-9); proche(60 / T, 30, 1e-9);
  const T2 = d.reduce((a, x, i) => a + (mouvement[i] ? x / 2 : x), 0);
  proche(T2, 1.35, 1e-12); proche(3600 / T2, 2666.67, 0.01);
  const Tq = 0.40 + 0.25 + 0.60 + 0.25 + 0.50 + 0.40;
  proche(Tq, 2.40, 1e-12); proche(3600 / Tq, 1500, 1e-9); proche(60 / Tq, 25, 1e-9);
  proche(1.2 + 2.5 + 0.3, 4.0, 1e-12);
  proche(Math.abs(0.8 - 0.6), 0.2, 1e-12); proche(0.8 + 0.6, 1.4, 1e-12);
  proche(2 * 3, 6); proche(1.5 * 0.3, 0.45, 1e-12);
});

test("chapitre 0 du jeu : réponses attendues dans les niveaux", () => {
  // degrés et radians
  proche(180 / Math.PI, 57.3, 0.01); proche(3 * Math.PI / 4 / D, 135, 1e-9); proche(Math.PI / 6 / D, 30, 1e-9);
  // cercle : cos 60° = 0,5 ; bras de 2 à 30°
  proche(Math.cos(60 * D), 0.5, 1e-12); proche(2 * Math.cos(30 * D), 1.732, 1e-3); proche(2 * Math.sin(30 * D), 1, 1e-12);
  // triangle : 0,5 m à 30°, cible (0,4 ; 0,3), bout (0,6 ; 0,8)
  proche(0.5 * Math.cos(30 * D), 0.433, 1e-3); proche(0.5 * Math.sin(30 * D), 0.25, 1e-12);
  proche(Math.hypot(0.4, 0.3), 0.5, 1e-12); proche(Math.atan2(0.3, 0.4) / D, 36.9, 0.05);
  proche(Math.hypot(0.6, 0.8), 1, 1e-12); proche(Math.atan2(0.8, 0.6) / D, 53.1, 0.05);
  // signes : quart de tour
  proche(Math.cos((30 + 90) * D), -Math.sin(30 * D), 1e-12); proche(Math.sin((30 + 90) * D), Math.cos(30 * D), 1e-12);
  // vecteurs : somme et combinaison
  assert.deepStrictEqual([2 + 1, 1 + 3], [3, 4]); assert.deepStrictEqual([2 * 1 + 2 * -1, 2 * 1 + 2 * 1], [0, 4]);
  // norme
  proche(Math.hypot(3, 4), 5); proche(Math.hypot(1, 2, 2), 3); proche(Math.hypot(0.8, -0.6), 1, 1e-12);
  // matrice fois vecteur
  procheVec(m.matVec([[2, 1], [1, 3]], [3, 4]), [10, 15]);
  procheVec(m.matVec([[0, -1], [1, 0]], [2, 1]), [-1, 2]);
  procheVec(m.matVec(m.Rz(90 * D), [1, 2, 3]), [-2, 1, 3]);
  // boss : bras de 0,4 m
  proche(0.4 * Math.cos(60 * D), 0.2, 1e-12); proche(0.4 * Math.sin(60 * D), 0.3464, 1e-4);
  proche(0.4 * Math.cos(135 * D), -0.283, 1e-3); proche(0.4 * Math.sin(135 * D), 0.283, 1e-3);
  proche(0.3 * Math.cos(30 * D) + 0.2 * Math.cos(90 * D), 0.260, 1e-3); proche(0.3 * Math.sin(30 * D) + 0.2, 0.350, 1e-12);
});

test("chapitre 2 du jeu : réponses attendues dans les niveaux", () => {
  // repère : distance du cours (exemple ajouté) et glissières
  proche(Math.hypot(13 - 10, 24 - 20, 5 - 5), 5, 1e-12);
  // produit scalaire : instrument et os, deux repères à 30°
  proche(m.dot([1, 0, 1], [0, 0, 1]), 1); proche(Math.acos(1 / Math.SQRT2) / D, 45, 1e-9);
  const R = m.Rz(30 * D), x2 = m.colonne(R, 0), y2 = m.colonne(R, 1);
  proche(m.dot([1, 0, 0], x2), 0.866, 1e-3); proche(m.dot([0, 1, 0], x2), 0.5, 1e-12); proche(m.dot([1, 0, 0], y2), -0.5, 1e-12);
  // produit vectoriel : exemple et deux repères
  procheVec(m.cross([1, 2, 0], [0, 1, 3]), [6, -3, 1]); procheVec(m.cross([1, 0, 0], [0, 1, 0]), [0, 0, 1]);
  procheVec(m.cross([1, 0, 0], x2), [0, 0, Math.sin(30 * D)]);
  // cylindriques
  proche(5 * Math.cos(45 * D), 3.54, 0.005); proche(Math.hypot(-1, 1), 1.414, 1e-3);
  proche(Math.atan2(1, -1) / D, 135, 1e-9); proche(Math.atan2(-1, -1) / D, -135, 1e-9); proche(Math.atan(1) / D, 45, 1e-9);
  // Chasles
  procheVec(m.add([2, 1, 0], m.matVec(m.Rz(0), [1.5, 0, 0])), [3.5, 1, 0]);
  procheVec(m.add([2, 1, 0], m.matVec(m.Rz(90 * D), [1.5, 0, 0])), [2, 2.5, 0]);
  procheVec(m.add([1, 1.5, 0], m.matVec(m.Rz(90 * D), [1.5, 0, 0])), [1, 3, 0]);
  // boss
  proche(Math.hypot(3, 4, 0), 5); procheVec(m.cross([2, 0, 0], [0, 3, 0]), [0, 0, 6]);
  procheVec([2 * Math.cos(-90 * D), 2 * Math.sin(-90 * D), 1], [0, -2, 1]);
  procheVec(m.add([1, 1, 0], m.matVec(m.Rz(90 * D), [2, 0, 0])), [1, 3, 0]);
});

test("chapitre 3 du jeu : réponses attendues dans les niveaux", () => {
  const R30 = m.Rz(30 * D), c1 = m.colonne(R30, 0), c2 = m.colonne(R30, 1);
  proche(m.dot(c1, c1), 1, 1e-12); proche(m.dot(c1, c2), 0, 1e-12);
  proche(m.det3([[1, 0, 0], [0, 1, 0], [0, 0, -1]]), -1); proche(m.det3(m.Rx(90 * D)), 1, 1e-12);
  procheVec(m.transpose(R30)[0], [0.866, 0.5, 0], 1e-3);
  // ordre des rotations : Rz(90°)Rx(90°) et l'inverse
  procheVec(m.colonne(m.matMul(m.Rz(90 * D), m.Rx(90 * D)), 0), [0, 1, 0]);
  procheVec(m.colonne(m.matMul(m.Rx(90 * D), m.Rz(90 * D)), 0), [0, 0, 1]);
  // Ry(30°) : x descend
  procheVec(m.colonne(m.Ry(30 * D), 0), [Math.cos(30 * D), 0, -0.5]);
  // téléphone ZYX et XYZ
  const R02 = m.matMul(m.Rz(-90 * D), m.Ry(90 * D));
  procheVec(m.colonne(R02, 0), [0, 0, -1]);
  const R3 = m.matMul(m.matMul(m.Rx(90 * D), m.Ry(90 * D)), m.Rz(-90 * D));
  procheVec(m.colonne(R3, 2), [1, 0, 0]); procheVec(m.colonne(R3, 0), [0, 0, -1]); procheVec(m.colonne(R3, 1), [0, 1, 0]);
  // boss
  const C = m.Rz(-70 * D); proche(C[0][0], 0.342, 1e-3); proche(C[1][0], -0.940, 1e-3);
  proche(m.det3([[0, 1, 0], [1, 0, 0], [0, 0, 1]]), -1);
  procheVec(m.colonne(m.matMul(m.Rz(90 * D), m.Ry(90 * D)), 0), [0, 0, -1]);
});

test("chapitre 4 du jeu : réponses attendues dans les niveaux", () => {
  const R = m.Rz(90 * D);
  procheVec(m.matVec(R, [0.5, 0, 0]), [0, 0.5, 0]);
  procheVec(m.add([1, 2, 0], m.matVec(R, [0.5, 0, 0])), [1, 2.5, 0]);
  procheVec(m.matVec(m.transpose(R), [0, 1, 0]), [1, 0, 0]);
  // matrice homogène, point (1) et vecteur (0), inverse
  const T = [[0, -1, 0, 1], [1, 0, 0, 2], [0, 0, 1, 0], [0, 0, 0, 1]];
  procheVec(m.matVec(T, [0.5, 0, 0, 1]), [1, 2.5, 0, 1]); procheVec(m.matVec(T, [0.5, 0, 0, 0]), [0, 0.5, 0, 0]);
  procheVec(m.scale(m.matVec(m.transpose(R), [1, 2, 0]), -1), [-2, 1, 0]);
  // composition : Rot·Trans et Trans·Rot
  const Rot = [[0, -1, 0, 0], [1, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], Tr = [[1, 0, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  procheVec(m.colonne(m.matMul(Rot, Tr), 3), [0, 1, 0, 1]); procheVec(m.colonne(m.matMul(Tr, Rot), 3), [1, 0, 0, 1]);
  // chaîne à trois segments : une solution à 5° près atteint la cible
  const L = [1, 0.8, 0.5], th = [80, 30, -115]; let p = [0, 0], c = 0;
  th.forEach((t, i) => { c += t; p = [p[0] + L[i] * Math.cos(c * D), p[1] + L[i] * Math.sin(c * D)]; });
  assert.ok(Math.hypot(p[0] - 0.4, p[1] - 1.7) < 0.07);
  // bras 2R : exemple, cible, boss
  const r = m.bras2R(30 * D, 45 * D, 0.4, 0.3); proche(r.M[0], 0.424, 1e-3); proche(r.M[1], 0.490, 1e-3);
  proche(r.T02[0][3], 0.346, 1e-3); proche(r.T02[1][3], 0.2, 1e-9);
  const c2 = m.bras2R(60 * D, 60 * D, 0.4, 0.3); assert.ok(Math.hypot(c2.M[0] - 0.05, c2.M[1] - 0.606) < 0.012);
  const c3 = m.bras2R(45 * D, 30 * D, 0.4, 0.3); assert.ok(Math.hypot(c3.M[0] - 0.36, c3.M[1] - 0.573) < 0.012);
  procheVec(m.bras2R(90 * D, -90 * D, 0.5, 0.5).M, [0.5, 0.5, 0]);
  proche(Math.abs(0.4 - 0.3), 0.1, 1e-12); assert.ok(0.8 > 0.4 + 0.3);
});

test("chapitre 1 du jeu : réponses attendues dans les niveaux", () => {
  const somme = (l) => l.reduce((a, x) => a + x, 0);
  // SCARA 0,8 / 0,6 : anneau entre 0,2 et 1,4
  proche(Math.abs(0.8 - 0.6), 0.2, 1e-12); proche(0.8 + 0.6, 1.4, 1e-12);
  // charge utile : 4,0 kg > 3 kg ; boss : 2,5 kg <= 3 kg
  proche(somme([1.2, 2.5, 0.3]), 4, 1e-12); assert.ok(somme([1.2, 2.5, 0.3]) > 3);
  proche(somme([0.8, 1.5, 0.2]), 2.5, 1e-12); assert.ok(somme([0.8, 1.5, 0.2]) <= 3);
  // temps de cycle et cadence
  const T1 = somme([0.30, 0.20, 0.55, 0.15, 0.45, 0.35]); proche(T1, 2, 1e-12); proche(3600 / T1, 1800, 1e-9);
  const T2 = somme([0.30 / 2, 0.20, 0.55 / 2, 0.15, 0.45 / 2, 0.35]); proche(T2, 1.35, 1e-12); proche(3600 / T2, 2666.67, 0.01);
  const T3 = somme([0.40, 0.25, 0.60, 0.25, 0.50, 0.40]); proche(T3, 2.4, 1e-12); proche(3600 / T3, 1500, 1e-9);
  const T4 = somme([0.4, 0.3, 0.5, 0.3]); proche(T4, 1.5, 1e-12); proche(3600 / T4, 2400, 1e-9);
  // mise à l'échelle 0,3 : 2 cm -> 6 mm, 1,5 cm -> 4,5 mm ; liaison pivot glissant : 2 DDL
  proche(2 * 0.3 * 10, 6, 1e-12); proche(1.5 * 0.3 * 10, 4.5, 1e-12); proche(6 - 4, 2, 0);
});

test("produit de matrices et révisions : réponses attendues", () => {
  const A = [[0, -1, 0], [1, 0, 0], [0, 0, 1]], B = [[2, 0, 0], [0, 1, 0], [0, 0, 1]];
  const AB = m.matMul(A, B), BA = m.matMul(B, A);
  procheVec(AB[0].slice(0, 2), [0, -1]); procheVec(AB[1].slice(0, 2), [2, 0]);
  procheVec(BA[0].slice(0, 2), [0, -2]); procheVec(BA[1].slice(0, 2), [1, 0]);
  procheVec(m.transpose(A)[0].slice(0, 2), [0, 1]); procheVec(m.transpose(A)[1].slice(0, 2), [-1, 0]);
  procheVec(m.matMul(m.transpose(A), A)[0], [1, 0, 0]);
  proche(1 * 5 + 2 * 7, 19, 0); proche(1 * 6 + 2 * 8, 22, 0);
  // révision des bases
  assert.ok(Math.cos(210 * D) < 0 && Math.sin(210 * D) < 0);
  proche(0.5 * Math.cos(120 * D), -0.25, 1e-12); proche(0.5 * Math.sin(120 * D), 0.433, 1e-3);
  proche(3 / 5, 0.6, 1e-12); proche(4 / 5, 0.8, 1e-12);
  procheVec(m.matVec([[1, 0, 0], [0, -1, 0], [0, 0, 1]], [2, 1, 0]), [2, -1, 0]); proche(m.det3([[1, 0, 0], [0, -1, 0], [0, 0, 1]]), -1);
  // révision de l'espace
  assert.ok(m.dot([2, 0, 0], [Math.cos(120 * D), Math.sin(120 * D), 0]) < 0);
  procheVec(m.cross([0, 1, 0], [1, 0, 0]), [0, 0, -1]);
  proche(2 * 3 * Math.sin(30 * D), 3, 1e-12);
  proche(Math.atan2(-1, -1) / D, -135, 1e-9);
  procheVec(m.add([1, 2, 0], m.matVec(m.Rz(90 * D), [2, 0, 0])), [1, 4, 0]);
  // révision des orientations
  procheVec(m.colonne(m.Rz(90 * D), 0), [0, 1, 0]);
  proche(m.Ry(30 * D)[2][0], -0.5, 1e-12);
  procheVec(m.colonne(m.matMul(m.Rz(0), m.Ry(90 * D)), 0), [0, 0, -1]);
  // révision des transformations
  const T = [[0, -1, 0, 1], [1, 0, 0, 0.6], [0, 0, 1, 0], [0, 0, 0, 1]];
  procheVec(m.matVec(T, [1, 0, 0, 0]), [0, 1, 0, 0]); procheVec(m.matVec(T, [0, 0, 0, 1]), [1, 0.6, 0, 1]);
  procheVec(m.bras2R(90 * D, -90 * D, 0.5, 0.3).M, [0.3, 0.5, 0]);
  const dans = (p) => { const r = Math.hypot(p[0], p[1]); return r >= 0.2 - 1e-9 && r <= 0.8 + 1e-9; };
  assert.ok(!dans([0.85, 0]) && !dans([0.1, 0.1]) && dans([0.4, 0.4]));
  // révision du robot : rotule
  proche(6 - 3, 3, 0);
});

test("architecture hospitalière : réponses attendues dans les niveaux", () => {
  const A = require("../modules/architecture/archi.js").calc;
  // renouvellement-air : salle de 7 m × 6 m × 3 m, 1 890 m³/h
  const V = A.volume(7, 6, 3);
  proche(V, 126); proche(A.ach(1890, V), 15);
  proche(A.debitPour(22, V), 2772);
  // revision-air : 8 m × 7 m × 3 m, 3 360 m³/h
  proche(A.volume(8, 7, 3), 168); proche(A.ach(3360, 168), 20);
  // td-calcul : 180 m³, 20 ACH retenus, 3 060 m³/h mesurés
  proche(A.debitPour(20, 180), 3600); proche(A.ach(3060, 180), 17); proche(A.debitPour(20, 180) - 3060, 540);
  // revision-td : 150 m³, 24 ACH, 3 900 m³/h
  proche(A.debitPour(24, 150), 3600); proche(A.ach(3900, 150), 26);
  // salle hybride : FGI 2022 (600 ft², 20 ft)
  proche(A.pi2VersM2(600), 55.74, 0.005); proche(A.piVersM(20), 6.10, 0.005);
  proche(9.2 * 6.1, 56.12, 1e-9); assert.ok(A.hybrideOk(9.2, 6.1));
  proche(7.2 * 6, 43.2, 1e-9); assert.ok(!A.hybrideOk(7.2, 6));
  // boss-salle : longueur 8,40 m -> largeur minimale 6,64 m (arrondi au cm supérieur)
  const lmin = (L) => Math.ceil(55.74 / L * 100 - 1e-9) / 100;
  proche(lmin(8.4), 6.64, 1e-9); assert.ok(A.hybrideOk(8.4, 6.64) && !A.hybrideOk(8.4, 6.63));
  // boss-conception : longueur 9,00 m -> 6,20 m
  proche(lmin(9), 6.20, 1e-9); assert.ok(A.hybrideOk(9, 6.2) && !A.hybrideOk(9, 6.19));
  // pression : l'air va du plus haut vers le plus bas
  assert.strictEqual(A.sensAir(15, 5), 1); assert.strictEqual(A.sensAir(0, 10), -1); assert.strictEqual(A.sensAir(3, 3), 0);
  // eclairage : un foyer est masqué par la tête, trois foyers écartés de 200 éclairent la plaie à 60 % au moins
  const G = { yS: 130, yO: 360, yF: 470, o1: 300, o2: 380 };
  const minPlaie = (k, e) => { let m = 1; for (let x = 320; x <= 360; x += 2) m = Math.min(m, A.lumiere(A.foyers(k, e, 340), x, G)); return m; };
  proche(minPlaie(1, 0), 0); assert.ok(minPlaie(3, 200) >= 0.6);
  procheVec(A.foyers(3, 200, 340), [140, 340, 540]);
});

// Module Systèmes embarqués
test("embarqués, chapitre 0 du jeu : réponses attendues (binaire, hexadécimal, signaux, révision, boss)", () => {
  const bin = (s) => parseInt(s, 2), bits = (v, nb) => v.toString(2).padStart(nb, "0");
  const max = (nb) => Math.pow(2, nb) - 1;
  // binaire
  assert.strictEqual(bits(37, 8), "00100101"); assert.strictEqual(32 + 4 + 1, 37);
  assert.strictEqual(Math.pow(2, 7), 128);
  assert.strictEqual(bin("11001000"), 200);
  assert.strictEqual(max(8), 255); assert.strictEqual(max(10), 1023); assert.strictEqual(max(12), 4095);
  // hexadécimal et registres
  assert.strictEqual(0xA5, 165); assert.strictEqual(bits(0xA5, 8), "10100101");
  assert.strictEqual(bits(0x3C, 8), "00111100"); assert.strictEqual(0x3C, 60);
  assert.strictEqual(0x88 + 0x4 * 3, 0x94); assert.strictEqual(0x88 + 0x4 * 1, 0x8C); assert.strictEqual(0x88 + 0x4 * 2, 0x90);
  const reg = bin("000100000001");
  assert.strictEqual(reg, 0x101); assert.strictEqual((reg >> 7) & 0b111, 2);
  assert.strictEqual(reg | (1 << 2), 0x105);
  assert.strictEqual(16 * 1024, 16384);
  // signaux
  const niv = [0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1];
  let montants = 0; for (let k = 1; k < niv.length; k++) if (niv[k - 1] === 0 && niv[k] === 1) montants++;
  assert.strictEqual(montants, 3);
  proche(1 / 8e6 * 1e9, 125, 1e-9);
  proche(1 / 9600 * 1e6, 104.17, 0.1);
  // révision
  assert.strictEqual(bits(97, 8), "01100001"); assert.strictEqual(97, 0x61);
  assert.strictEqual(0xFF, 255); assert.strictEqual(0x10, 16); assert.strictEqual(0x0A, 10); assert.notStrictEqual(0x1F, 15); assert.strictEqual(0x1F, 31);
  assert.strictEqual(max(16), 65535);
  const sig = [1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1];
  let desc = 0; for (let k = 1; k < sig.length; k++) if (sig[k - 1] === 1 && sig[k] === 0) desc++;
  assert.strictEqual(desc, 3);
  proche(1 / 40e6 * 1e9, 25, 1e-9);
  // boss : STATUS = 0xA1F4
  const st = 0xA1F4;
  assert.strictEqual(bits(st, 16), "1010000111110100");
  assert.strictEqual((st >> 15) & 1, 1); assert.strictEqual((st >> 12) & 0b111, 2); assert.strictEqual(st & 0xFFF, 500);
  proche((st & 0xFFF) * 3.3 / 4095, 0.403, 0.005);
});

test("systèmes embarqués, chapitre 1 : semelle, pilulier", () => {
  // semelle : 80 kg sur 16 capteurs, puis sur les 2 capteurs du talon ; plage 0,5 à 10 kg
  const parCapteur = 80 / 16, talon = 80 / 2;
  proche(parCapteur, 5, 1e-12); assert.ok(parCapteur >= 0.5 && parCapteur <= 10);
  proche(talon, 40, 1e-12); assert.ok(talon > 10);
  // cotes du capteur : deux disques D = 11 mm, entraxe L = 15 mm -> LT = L + D = 26 mm
  proche(15 + 11, 26, 0);
  // pilulier : 2000 mAh / 5 mA = 400 h, soit 16,7 jours (tolérance du niveau 0,05)
  const h = 2000 / 5;
  proche(h, 400, 1e-12); proche(h / 24, 16.7, 0.05);
});

test("chapitre 2 (embarqués) : cycles de bus, ARM2, choix des puces AVR", () => {
  // modèle simple ajouté : chaque instruction est lue puis accède à une donnée
  const vn = (N) => 2 * N, harvard = (N) => N + 1;
  assert.strictEqual(vn(4), 8); assert.strictEqual(harvard(4), 5);
  assert.strictEqual(vn(10), 20); assert.strictEqual(harvard(10), 11);
  assert.strictEqual(vn(6), 12); assert.strictEqual(harvard(6), 7);
  assert.strictEqual(vn(25), 50); assert.strictEqual(harvard(25), 26);
  // ARM2 : 2^24 mots de 32 bits = 64 Mio
  assert.strictEqual(Math.pow(2, 24) * 4 / Math.pow(2, 20), 64);
  // LSL #2 : R0 = R1 + 4 R2
  assert.strictEqual(10 + (3 << 2), 22);
  // CISC / RISC : MULT 6 × 7
  assert.strictEqual(6 * 7, 42);
  // tableau Microchip (diapositive 15) : [nom, flash KB, RAM KB, picoPower, UART, A/D]
  const T = [["ATmega6450", 64, 4, false, 1, 8], ["ATmega1284P", 128, 16, true, 2, 8], ["ATmega128", 128, 4, false, 2, 8], ["ATmega1280", 128, 8, false, 4, 16],
    ["ATmega1281", 128, 8, false, 2, 8], ["ATmega2560", 256, 8, false, 4, 16], ["ATmega2561", 256, 8, false, 2, 8]];
  const max = (l, k) => l.reduce((a, b) => (b[k] > a[k] ? b : a));
  const min = (l, k) => l.reduce((a, b) => (b[k] < a[k] ? b : a));
  assert.strictEqual(max(T.filter(r => r[5] >= 12), 1)[0], "ATmega2560");
  const pico = T.filter(r => r[3]); assert.strictEqual(pico.length, 1); assert.strictEqual(max(pico, 2)[0], "ATmega1284P");
  assert.strictEqual(min(T.filter(r => r[4] >= 4 && r[5] >= 12), 1)[0], "ATmega1280");
  // familles : 450 KB de flash
  const F = [["tinyAVR", 1, 16], ["megaAVR", 4, 256], ["AVR XMEGA", 16, 384], ["AVR32 UC3", 16, 512]];
  assert.deepStrictEqual(F.filter(f => 450 >= f[1] && 450 <= f[2]).map(f => f[0]), ["AVR32 UC3"]);
});

test("chapitre 3 du jeu (bus de communication) : réponses attendues dans les niveaux", () => {
  // bus : une liaison par paire de 7 composants
  proche(7 * 6 / 2, 21, 0);
  // UART : trame d'un octet, bit 0 envoyé en premier, start 0, stop 1
  const trame = (v) => [0].concat([0, 1, 2, 3, 4, 5, 6, 7].map(i => (v >> i) & 1), [1]);
  assert.deepStrictEqual(trame(75), [0, 1, 1, 0, 1, 0, 0, 1, 0, 1]);
  assert.strictEqual(parseInt("01001011", 2), 75);
  const lire = (bits) => bits.slice(1, 9).reduce((s, b, i) => s + b * Math.pow(2, i), 0);
  proche(lire([0, 1, 0, 1, 0, 0, 1, 0, 0, 1]), 37, 0);
  proche(10 / 9600 * 1000, 1.042, 0.005);
  proche(9600 / 10, 960, 0);
  proche(10 / 115200 * 1e6, 86.8, 0.1);
  proche(3 * 10 / 9600 * 1000, 3.125, 1e-9);
  assert.deepStrictEqual(trame(98).join(""), "0010001101");
  // vote 2 sur 3
  assert.strictEqual([1, 0, 1].reduce((s, b) => s + b, 0) >= 2 ? 1 : 0, 1);
  // SPI : anneau du cours (maître décale à gauche, esclave dessiné MSB à droite)
  const coup = (e) => ({ m: e.m.slice(1) + e.s[7], s: e.m[0] + e.s.slice(0, 7) });
  let e = { m: "10101010", s: "11000011" };
  e = coup(e); assert.deepStrictEqual(e, { m: "01010101", s: "11100001" });
  e = coup(e); assert.deepStrictEqual(e, { m: "10101011", s: "01110000" });
  for (let k = 2; k < 8; k++) e = coup(e);
  assert.deepStrictEqual(e, { m: "11000011", s: "01010101" });
  let r = { m: "11110000", s: "00110011" };
  for (let k = 0; k < 8; k++) r = coup(r);
  assert.deepStrictEqual(r, { m: "11001100", s: "00001111" });
  proche(8 / 2e6 * 1e6, 4, 1e-9);
  // SPI multi esclaves : 3 fils partagés + une ligne SS par esclave
  proche(3 + 4, 7, 0); proche(3 + 10, 13, 0);
  // I2C : tableau Bus / Clock du cours, impulsions SCL, adresses
  [[50e3, 800e3], [100e3, 1.6e6], [400e3, 6.4e6], [1000e3, 16e6]].forEach(([b, c]) => proche(c / b, 16, 1e-9));
  proche(3 * (8 + 1), 27, 0); proche(4 * (8 + 1), 36, 0);
  proche(Math.pow(2, 7), 128, 0);
  assert.strictEqual((parseInt("1010111", 2) << 1 | 1).toString(2), "10101111");
});

test("chapitre 4 du jeu (ESP32) : réponses attendues dans les niveaux", () => {
  // nomenclature (diapositive 4) : nombre de cœurs, MB de flash et de PSRAM intégrées
  const decode = (ref) => {
    const r = ref.replace(/^ESP32-/, "").replace(/-V3$/, "");
    return { coeurs: /^[DU]/.test(r) ? 2 : 1, flash: +r.charAt(1), psram: /R.?2/.test(r) ? 2 : 0, q6: /Q6/.test(r) };
  };
  const b = decode("ESP32-D0WDRH2-V3"); proche(b.coeurs, 2, 0); proche(b.psram, 2, 0); proche(b.flash, 0, 0);
  const u = decode("ESP32-U4WDH"); proche(u.coeurs, 2, 0); proche(u.flash, 4, 0);
  assert.ok(decode("ESP32-D0WDQ6-V3").q6 && decode("ESP32-S0WD").coeurs === 1);
  // plage de température : seul l'autoclave (134 °C) sort de −40 … +125 °C
  const dans = (t) => t >= -40 && t <= 125;
  assert.ok(!dans(134) && dans(22) && dans(-30));
  // brochage : quatre broches en entrée seule
  proche(["GPIO36", "GPIO39", "GPIO34", "GPIO35"].length, 4, 0);
  // spécifications : DMIPS par MHz, timers et watchdogs des deux groupes, périodes d'horloge
  proche(600 / 240, 2.5, 1e-12);
  proche(2 * 2, 4, 0); proche(2 * 1, 2, 0);
  proche(1e9 / 160e6, 6.25, 1e-12); proche(1e9 / 240e6, 4.17, 0.01);
  // alimentation : chute du LDO CPU, chute dans la résistance de 6 Ω à 50 mA
  proche(3.3 - 1.1, 2.2, 1e-12); proche(6 * 0.05, 0.3, 1e-12); proche(3.3 - 6 * 0.05, 3.0, 1e-12);
  // DMA : 500 échantillons/s × 2 octets × 10 s
  proche(500 * 2 * 10, 10000, 0);
  // plan d'adressage (diapositive 13)
  const h = (s) => parseInt(s.replace(/0x|_/g, ""), 16);
  const PLAN = [["0x3F40_0000", "0x3F7F_FFFF", "cache"], ["0x3F80_0000", "0x3FBF_FFFF", "cache"], ["0x3FF0_0000", "0x3FF7_FFFF", "periph"],
    ["0x3FF8_0000", "0x3FF8_1FFF", "rtcfast"], ["0x3FF9_0000", "0x3FF9_FFFF", "rom"], ["0x3FFA_E000", "0x3FFF_FFFF", "sram"],
    ["0x4000_0000", "0x4005_FFFF", "rom"], ["0x4007_0000", "0x400B_FFFF", "sram"], ["0x400C_0000", "0x400C_1FFF", "rtcfast"],
    ["0x400C_2000", "0x40BF_FFFF", "cache"], ["0x5000_0000", "0x5000_1FFF", "rtcslow"]];
  const dest = (a) => { const v = h(a), p = PLAN.find((x) => v >= h(x[0]) && v <= h(x[1])); return p ? p[2] : null; };
  assert.strictEqual(dest("0x3FF4_4000"), "periph"); assert.strictEqual(dest("0x4000_8000"), "rom");
  assert.strictEqual(dest("0x3FFB_0000"), "sram"); assert.strictEqual(dest("0x5000_0100"), "rtcslow");
  assert.strictEqual(dest("0x3FC0_1000"), null); assert.strictEqual(dest("0x400C_0100"), "rtcfast");
  assert.strictEqual(dest("0x3FF9_8000"), "rom"); assert.strictEqual(dest("0x3FF8_0800"), "rtcfast"); assert.strictEqual(dest("0x3FFC_0000"), "sram");
});

test("embarqués, chapitre 5 du jeu : périphériques de l'ESP32, réponses attendues", () => {
  // interruptions : 26 interruptions de périphériques par CPU, deux CPU
  proche(2 * 26, 52, 0);
  // registre GPIO_PINn_REG : décalage 0x88 + 0x4·n, valeur des champs
  proche(0x88 + 0x4 * 4, 0x98, 0);
  const valeur = (ena, wake, type, pad) => ena * 2 ** 13 + wake * 2 ** 10 + type * 2 ** 7 + pad * 2 ** 2;
  proche(1 << 2, 4, 0); // INT_ENA : seul le bit2 (PRO CPU interrupt enable)
  proche(valeur(4, 0, 2, 0), 0x8100, 0);
  proche(valeur(4, 0, 2, 0), 33024, 0);
  proche(valeur(4, 0, 2, 1), 0x8104, 0);
  proche(parseInt("010", 2), 2, 0); // INT_TYPE front descendant
  // ADC : ADC_OUT = 4095 × ADC_IN / 3,3
  const adc = (v) => 4095 * v / 3.3, adcInv = (c) => c * 3.3 / 4095;
  proche(adc(1.1), 1365, 1e-9);
  proche(adcInv(2730), 2.2, 1e-9);
  proche(2 ** 10 - 1, 1023, 0);
  proche(adcInv(1638), 1.32, 0.001);
  proche(adc(2.64), 3276, 1e-9);
  // SAR sur 1,1 V : 0, 1, 0, 1 pour les quatre premiers seuils
  let bas = 0, haut = 3.3, bits = "";
  for (let k = 0; k < 4; k++) { const s = (bas + haut) / 2, b = 1.1 >= s ? 1 : 0; bits += b; if (b) bas = s; else haut = s; }
  assert.strictEqual(bits, "0101");
  // DAC : DACn_OUT = VDD3P3_RTC × PDACn_DAC / 255
  const dac = (vdd, p) => vdd * p / 255;
  proche(dac(3.3, 200), 2.588, 0.001);
  assert.ok(Math.abs(dac(3.3, 77) - 1) <= 0.01 && Math.abs(dac(3.3, 76) - 1) > 0.01);
  proche(3300 / 255, 12.9, 0.05);
  proche(dac(3.0, 200), 2.35, 0.005);
  proche(1.65 * 255 / 3.3, 127.5, 1e-9);
  // timers : T_tic = prescaler / f, horloge 80 MHz (exemple ajouté)
  const tic = (p) => p / 80; // en µs
  proche(tic(80), 1, 1e-12);
  proche(2e-3 / (tic(80) * 1e-6), 2000, 1e-6);
  proche(80 / 2, 40, 0);
  proche(60 / (2000000 * tic(80) * 1e-6), 30, 1e-9);
  // watchdog : 2 MWDT + 1 RWDT
  proche(2 + 1, 3, 0);
  // PWM : V_moy = α × 3,3 ; f = 1 / T
  proche(0.3 * 3.3, 0.99, 1e-12);
  proche(0.75 * 3.3, 2.475, 1e-12);
  proche(1 / 0.0005, 2000, 1e-9);
  proche(0.5 * 1e6 / 2000, 250, 1e-9);
  // SPI : trois CS par bus, deux bus
  proche(3 * 2, 6, 0);
});

// Sous-module « Éléments mécaniques en robotique » (chapitres 5 à 8)

// ---------- Éléments mécaniques, chapitre 5 : architecture mécanique d'un axe ----------
const omega = (n) => 2 * Math.PI * n / 60; // (1.1)

test("chapitre 5 : ω = 2πn/60, P = Cω, réducteur Cs ≃ η i Ce", () => {
  proche(omega(60), 2 * Math.PI, 1e-12); proche(omega(60), 6.28, 0.01);
  proche(omega(3000), 314.16, 0.01);
  // viser 100 W à 3000 tr/min : seul C = 0,32 N·m (pas 0,01) tombe à moins de 1,6 W
  const bons = []; for (let c = 0; c <= 0.6001; c += 0.01) if (Math.abs(Math.round(c * 100) / 100 * omega(3000) - 100) <= 1.6) bons.push(Math.round(c * 100) / 100);
  assert.deepStrictEqual(bons, [0.32]);
  proche(omega(3000) / 50, 6.28, 0.02); proche(0.8 * 50 * 0.32, 12.8, 1e-12);
  proche(0.8 * 100 * 0.32, 25.6, 1e-12); proche(omega(3000) / 100, 3.14, 0.01);
  const Pe = 0.32 * omega(3000), Ps = 0.8 * 50 * 0.32 * omega(3000) / 50; proche(Ps / Pe, 0.8, 1e-12); proche(Pe, 100.5, 0.05); proche(Ps, 80.4, 0.05);
});

test("chapitre 5 : rigidité et jeu, exemple du cours L = 0,40 m, Δθ = 0,20°", () => {
  const dth = 0.20 * Math.PI / 180;
  proche(dth, 3.49e-3, 0.005e-3); proche(0.40 * dth * 1000, 1.40, 0.005);
  proche(20 / 0.010, 2000, 1e-9);               // kθ = C/θ
  proche(0.40 * (10 / 2000) * 1000, 2, 1e-12);   // Δx ≃ L C / kθ
});

test("chapitre 5 : révision et boss", () => {
  proche(omega(1500), 157.08, 0.005); proche(0.5 * omega(1500), 78.54, 0.005);
  proche(0.5 * 0.1 * Math.PI / 180 * 1000, 0.87, 0.005);   // l'erreur des degrés : 0,87 mm et non 5 cm
  proche((8 / 1000) / (8 / 4000), 4, 1e-12);
  proche(15 / (0.75 * 0.4), 50, 1e-9);
  proche(omega(3000) / 100, 3.14, 0.01); proche(0.7 * 100 * 0.25, 17.5, 1e-12);
  const jeu = 0.30 * 0.05 * Math.PI / 180 * 1000, tors = 0.30 * 17.5 / 5000 * 1000;
  proche(jeu, 0.26, 0.005); proche(tors, 1.05, 1e-9); assert.ok(tors > jeu);
});
// Chapitre 6 : assemblages et fixations (réponses attendues des niveaux, calculées)
test("assemblage vissé : T = K F0 d (M6, 4 kN, K = 0,20) et F0 avec K = 0,15", () => {
  const T = (K, F0, d) => K * F0 * d;
  proche(T(0.20, 4000, 0.006), 4.8, 1e-12);
  proche(4.8 / (0.15 * 0.006) / 1000, 5.333, 0.02);
  // révision : M5, 3 kN ; boss : M4, 2 kN
  proche(T(0.20, 3000, 0.005), 3, 1e-12);
  proche(T(0.20, 2000, 0.004), 1.6, 1e-12);
});

test("clavette : Ft = 2C/d et τ = Ft/(bL) (cours, cas nouveau, révision, boss)", () => {
  const Ft = (C, dmm) => 2 * C / (dmm / 1000), tau = (F, b, L) => F / (b * L);
  proche(Ft(8, 12), 1333.3, 2); proche(tau(Ft(8, 12), 4, 20), 16.67, 0.1);
  proche(tau(Ft(8, 12), 4, 40), tau(Ft(8, 12), 4, 20) / 2, 1e-9);
  proche(Ft(15, 20), 1500, 2); proche(tau(Ft(15, 20), 6, 16), 15.625, 0.1);
  proche(Ft(5, 10), 1000, 2); proche(tau(Ft(5, 10), 3, 12), 27.78, 0.1);
  const F = Ft(9, 14); proche(F, 1285.7, 3);
  // boss : la plus courte parmi 10, 12, 16, 25 mm qui reste sous 20 MPa (b = 5 mm) est 16 mm
  const ok = [10, 12, 16, 25].filter(L => tau(F, 5, L) <= 20);
  assert.strictEqual(ok[0], 16);
});

test("goupille d'arrêt : d ≈ D/3 ; ressorts : F = kx", () => {
  proche(24 / 3, 8, 1e-12);
  proche(1 * 12, 12, 1e-12); proche(12 / 12, 1, 1e-12); proche(2 * 15, 30, 1e-12);
  proche(6 / 4, 1.5, 1e-12); proche(18 / 6, 3, 1e-12); proche(3 * 10, 30, 1e-12);
});
test("chapitre 7 : raideur k = F/δ (critères, révision, boss)", () => {
  const k = (F, d) => F / d;
  proche(k(200, 0.05), 4000, 1e-9);                 // criteres-guidage, étape 2
  proche(k(200, 0.04), 5000, 1e-9); proche(k(200, 0.01), 20000, 1e-9); assert.ok(k(200, 0.01) > k(200, 0.04)); // étape 3 : B plus raide
  proche(4000 * 0.03, 120, 1e-9);                   // étape 4 : F max = k δ
  proche(k(900, 0.3), 3000, 1e-9);                  // revision-guidages, table
  proche(k(50, 0.02), 2500, 1e-9);                  // boss-guidages, raideur minimale
});

test("chapitre 7 : angle de contact, radial si α ≤ 45°", () => {
  const groupe = (a) => a <= 45 ? "R" : "B";
  assert.deepStrictEqual([15, 60, 40, 90].map(groupe), ["R", "B", "R", "B"]); // radiaux-butees, étape 3
  assert.strictEqual(groupe(45), "R"); assert.strictEqual(groupe(40), "R"); // limite, révision
});

test("chapitre 7 : déversements admissibles rangés du plus petit au plus grand", () => {
  // contact oblique ≈ 0 ; rigide à billes 2' à 10' ; rouleaux à rotule 1° à 2,5° ; billes à rotule 1,5° à 3°
  const max = [0, 10 / 60, 2.5, 3];
  for (let i = 1; i < max.length; i++) assert.ok(max[i] > max[i - 1]);
  assert.ok(2 > 10 / 60 && 2 <= 3 && 2 >= 1.5); // 2° : seule la rotule à billes convient parmi les choix de l'étape 1
});

test("chapitre 7 : durée nominale L10 et L10h (exemple du cours et niveaux)", () => {
  const L10 = (C, P, p) => Math.pow(C / P, p);
  const L10h = (C, P, p, n) => 1e6 / (60 * n) * L10(C, P, p);
  proche(L10(3.2, 0.8, 3), 64, 1e-9);                       // exemple du cours
  proche(L10h(3.2, 0.8, 3, 300), 3555.56, 0.01);            // ≃ 3556 h
  proche(L10(3.2, 0.8, 3) / L10(3.2, 1.6, 3), 8, 1e-9);     // charge doublée : divisée par 8
  proche(L10(3.2, 0.8, 10 / 3), 101.59, 0.01);              // rouleaux, C/P = 4
  const tours = 10000 * 60 * 300 / 1e6; proche(tours, 180, 1e-9);
  proche(0.8 * Math.cbrt(tours), 4.517, 0.001);             // C_req, exemple ajouté
  proche(L10(10, 2, 3), 125, 1e-9); proche(L10h(10, 2, 3, 5000), 416.67, 0.01); // centrifugeuse (révision)
  const t2 = 20000 * 60 * 100 / 1e6; proche(t2, 120, 1e-9); proche(0.4 * Math.cbrt(t2), 1.973, 0.001); // boss
  proche(L10(0.4 * Math.cbrt(t2), 0.4, 3), 120, 1e-9);     // vérification inverse
});

test("chapitre 7 : précharge, le jeu disparaît quand le serrage atteint le décalage", () => {
  const DEC = 15, jeu = (s) => Math.max(0, DEC - s);
  proche(jeu(15), 0, 0); assert.ok(jeu(10) > 0); proche(jeu(40), 0, 0);
});
test("chapitre 7 : guidages linéaires, rectitude par mètre et vitesses comparées", () => {
  const ecart = (umParM, L) => umParM * L;
  proche(ecart(20, 2), 40, 1e-12);       // niveau recirculation-galets
  proche(ecart(20, 1.5), 30, 1e-12);     // exemple ajouté de la page
  // 8 m/s : seuls les galets (≈ 10 m/s) conviennent ; douilles 2 à 5, recirculation 3 à 5
  const vmax = { douille: 5, recirculation: 5, galets: 10 };
  assert.deepStrictEqual(Object.keys(vmax).filter(k => vmax[k] >= 8), ["galets"]);
});
test("chapitre 8 : arbres, couple C = 60P/(2πn) et torsion", () => {
  const C = (P, n) => 60 * P / (2 * Math.PI * n);
  proche(C(100, 3000), 0.318, 0.002);                       // exemple du cours (4.1)
  proche(C(100, 1000), 0.955, 0.001);                       // niveau : viser 1000 tr/min
  proche(C(15 * 745.7, 1450), 73.7, 0.2);                   // photo du cours, 15 HP (exemple ajouté)
  proche(100 / 3000 / C(100, 3000), 2 * Math.PI / 60, 1e-12); // erreur « C = P/n » : facteur 2π/60
  proche(C(2, 600), 0.0318, 0.0005);                        // révision : pousse-seringue
  const dmin = (Mt, Rpg) => Math.cbrt(16 * Mt / (Math.PI * Rpg)); // d mm, Mt N·mm, Rpg N/mm²
  proche(dmin(20000, 40), 13.66, 0.05);
  proche(dmin(40000, 40) / dmin(20000, 40), Math.cbrt(2), 1e-12); proche(Math.cbrt(2), 1.26, 0.005);
  proche(dmin(20, 40), 1.37, 0.01);                         // l'erreur d'unités du niveau
  proche(dmin(20000, 80) / dmin(20000, 40), 0.79, 0.005);   // révision : R_pg doublée
});

test("chapitre 8 : denture, module, rapport, entraxe", () => {
  const m = 2, Z = 17, d = m * Z;
  proche(d, 34, 1e-12); proche(d + 2 * m, 38, 1e-12); proche(d - 2.5 * m, 29, 1e-12);
  proche(Math.PI * 1.5, 4.712, 0.01);                       // pas p = πm
  const mc = 2.34 * Math.sqrt(1000 / (8 * 100));
  proche(mc, 2.62, 0.01);
  const N = [0.3, 0.5, 0.8, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  proche(N.filter(x => x >= mc)[0], 3, 0);                  // module normalisé supérieur
  const MAX = { 13: 16, 14: 26, 15: 45, 16: 101, 17: Infinity };
  proche(+Object.keys(MAX).find(z => MAX[z] >= 40), 15, 0); // plus petit pignon pour 40 dents
  assert.ok(MAX[14] < 56 && MAX[15] >= 45);                 // boss : premier étage 14/56 refusé
  proche(17 / 20, 0.85, 1e-12); proche(2 * (17 + 20) / 2, 37, 1e-12);   // exemple du cours (4.2), (4.4)
  proche(15 * 3, 45, 0); proche(2 * (15 + 45) / 2, 60, 1e-12);
  proche(44 / (20 + 2), 2, 1e-12);                          // révision : d_a = m(Z + 2)
  proche(18 / 54, 0.333, 0.002); proche(1.5 * (18 + 54) / 2, 54, 1e-12);
});

test("chapitre 8 : trains, rendement en cascade, réducteur du boss", () => {
  const R41 = (Z1, Z2, Z3, Z4) => (Z3 * Z1) / (Z4 * Z2);
  proche(R41(15, 45, 12, 36), 1 / 9, 1e-12); proche(900 * R41(15, 45, 12, 36), 100, 1e-9);
  const eta = 0.97 * 0.97; proche(eta, 0.9409, 1e-12);
  proche(0.5 * 9 * eta, 4.23, 0.01);                        // C_s ≃ C_m i_tot η_tot, i = ωe/ωs = 9
  proche(0.5 * (1 / 9) * 0.94, 0.052, 0.001);               // l'erreur de convention du niveau
  const Cm = 60 * 60 / (2 * Math.PI * 6000); proche(Cm, 0.0955, 0.0005);
  const R = R41(14, 56, 15, 45); proche(R, 1 / 12, 1e-12); proche(6000 * R, 500, 1e-9);
  const et = 0.95 * 0.95; proche(et, 0.9025, 1e-12);
  const Cs = Cm * 12 * et; proche(Cs, 1.034, 0.01);
  proche(Cs * 2 * Math.PI * 500 / 60, 54.15, 0.01); proche(60 * et, 54.15, 1e-9);
  proche(Math.cbrt(16 * Cs * 1000 / (Math.PI * 30)), 5.6, 0.03);
});

test("chapitre 8 : courroies, réducteurs (niveaux et exemples des pages)", () => {
  const dp = (Z, p) => Z * p / Math.PI;                                             // (4.9)
  const Lc = (E, d1, d2) => 2 * E + Math.PI / 2 * (d1 + d2) + (d2 - d1) ** 2 / (4 * E); // (4.10)
  // page : exemple 3M du cours
  proche(dp(20, 3), 19.10, 0.005); proche(dp(60, 3), 57.30, 0.005);
  proche(Lc(120, dp(20, 3), dp(60, 3)), 363, 0.5); proche(Math.round(Lc(120, dp(20, 3), dp(60, 3)) / 3), 121, 0);
  // niveau courroies : 18 / 54 dents, pas 5 mm, E = 150 mm
  proche(1500 * 18 / 54, 500, 1e-9);
  proche(dp(18, 5), 28.65, 0.005); proche(dp(54, 5), 85.94, 0.005);
  proche(Lc(150, dp(18, 5), dp(54, 5)), 485.5, 0.05);
  proche(2 * 150 + Math.PI * (dp(18, 5) + dp(54, 5)) + (dp(54, 5) - dp(18, 5)) ** 2 / 600, 665, 1);  // l'erreur π au lieu de π/2
  proche(2 * 150 + Math.PI / 2 * (dp(18, 5) + dp(54, 5)), 480, 1e-9);
  // examen, méthode courroie : pas 2 mm, 16 / 48 dents, E = 100 mm
  proche(Lc(100, dp(16, 2), dp(48, 2)), 265.0, 0.05); proche(1800 / 3, 600, 0);
  // page réducteurs : 0,25 N·m à 4500 tr/min, i = 30, η = 0,92
  proche(4500 / 30, 150, 0); proche(0.25 * 30 * 0.92, 6.9, 1e-9);
  // niveau réducteurs : 0,4 N·m à 3000 tr/min, i = 25
  proche(3000 / 25, 120, 0); proche(0.4 * 25 * 0.92, 9.2, 1e-9); proche(0.4 * 25 * 0.6, 6, 1e-9);
  // examen, méthode réducteur : harmonique i = 100, η = 0,8
  const we = 2 * Math.PI * 3000 / 60, Pe = 0.3 * we, Ps = 24 * we / 100;
  proche(0.3 * 100 * 0.8, 24, 1e-9); proche(Pe, 94.2, 0.05); proche(Ps, 75.4, 0.05); proche(Ps / Pe, 0.8, 1e-12);
});

test("QCU d'entraînement (éléments mécaniques) : chaque bonne réponse recalculée", () => {
  const vm = require("vm"), fs = require("fs");
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(__dirname + "/../modules/robotique/qcu-meca.js", "utf8"), ctx);
  const Q = ctx.window.QCU;
  const w = (n) => 2 * Math.PI * n / 60, rad = (d) => d * Math.PI / 180;
  const dp = (Z, p) => Z * p / Math.PI, Lc = (E, d1, d2) => 2 * E + Math.PI / 2 * (d1 + d2) + (d2 - d1) ** 2 / (4 * E);
  const attendu = {
    "axe-omega": w(1500), "axe-puissance": 0.4 * w(3000), "axe-couple": 60 * 200 / (2 * Math.PI * 2000),
    "axe-reducteur-couple": 0.8 * 50 * 0.3, "axe-reducteur-vitesse": 3000 / 50, "axe-rigidite": 20 / rad(0.5),
    "axe-jeu": 0.6 * rad(0.1) * 1000, "axe-jeu-inverse": (0.0005 / 0.5) * 180 / Math.PI,
    "vis-couple": 0.2 * 5000 * 0.008, "vis-precharge": 10 / (0.2 * 0.01) / 1000, "cle-ft": 2 * 10 / 0.02,
    "cle-tau": 1000 / (6 * 25), "cle-complet": (2 * 15 / 0.025) / (8 * 30), "ressort-force": 2 * 15, "ressort-raideur": 24 / 8,
    "guid-raideur": 500 / 0.02, "l10-billes": (4 / 1) ** 3, "l10-rouleaux": (20 / 5) ** (10 / 3), "l10h": 64e6 / (60 * 500),
    "l10h-complet": (6 / 2) ** 3 * 1e6 / (60 * 1000), "l10-double": 2 ** 3,
    "arbre-couple": 60 * 1500 / (2 * Math.PI * 1450), "arbre-diametre": Math.cbrt(16 * 30000 / (Math.PI * 50)),
    "eng-diametre": 2.5 * 32, "eng-entraxe": 2 * (20 + 50) / 2, "eng-vitesse": 1200 * 20 / 60, "eng-train": 3000 / 4 / 5,
    "eng-rendement": 0.95 ** 3, "eng-couple": 0.2 * 36 * 0.9, "eng-module": 2.34 * Math.sqrt(900 / (10 * 100)),
    "cour-vitesse": 1000 / (50 / 20), "cour-dp": dp(40, 5), "cour-longueur": Lc(150, 30, 90), "cour-dents": 600 / 5,
    "red-planetaire": 0.5 * 20 * 0.92
  };
  const nombre = (t) => parseFloat((t.replace(/[\s  ]/g, "").replace(",", ".").match(/-?\d+(\.\d+)?/) || [NaN])[0]);
  const ids = new Set();
  Q.forEach((q) => {
    assert.ok(!ids.has(q.id), "id en double : " + q.id); ids.add(q.id);
    assert.strictEqual(q.o.length, 4, q.id); assert.strictEqual(new Set(q.o).size, 4, q.id + " : options identiques");
    if (!q.calc) return;
    assert.ok(q.id in attendu, "calcul non vérifié : " + q.id);
    const v = q.id === "l10-double" ? 8 : nombre(q.o[0]), a = attendu[q.id];
    assert.ok(Math.abs(v - a) <= Math.max(0.006 * Math.abs(a), 0.005), `${q.id} : ${q.o[0]} au lieu de ${a}`);
    // aucune mauvaise option ne tombe sur la bonne valeur
    q.o.slice(1).forEach((o) => { const x = nombre(o.replace(/^Divisée par /, "")); if (!isNaN(x)) assert.ok(Math.abs(x - a) > 0.006 * Math.abs(a), `${q.id} : l'option ${o} est juste aussi`); });
  });
  assert.strictEqual(Object.keys(attendu).filter((k) => !ids.has(k)).length, 0);
});

// Module Informatique médicale : calculs des niveaux (appariement, risque, temps de traitement, chaîne de passages, taux)
test("informatique médicale : réponses attendues dans les niveaux", () => {
  const S = require("../modules/informatique/sis.js").calc;
  const P = [8, 3, 4, 1, 2, 6];                                   // poids ajoutés : Nom, Prénom, Naissance, Sexe, Téléphone, CIN
  proche(S.scorePondere([0.85, 1, 1, 1, 1, 1], P), 0.95, 1e-12);  // appariement : exemple du cours, score global 0,95
  assert.strictEqual(S.decision(0.95), "match");
  proche(S.scorePondere([0.7, 1, 1, 1, 1, 1], P), 0.90, 1e-12);   // nom à 0,70 : 0,90, plus strictement au-dessus
  assert.strictEqual(S.decision(0.9 - 1e-12), "revue"); assert.strictEqual(S.decision(0.71 * 8 / 24 + 16 / 24), "match");
  proche(S.scorePondere([1, 1, 1, 1, 1, 0], P), 0.75, 1e-12); assert.strictEqual(S.decision(0.75), "revue");   // CIN différente
  proche(S.scorePondere([0.5, 1, 1, 1, 0, 1], P), 0.75, 1e-12);   // révision : nom 0,5, téléphone 0
  proche(S.scorePondere([1, 0.9, 1, 1, 1, 0], P), 0.7375, 1e-12); proche(Math.round(0.7375 * 100) / 100, 0.74, 1e-12);  // boss
  assert.strictEqual(S.decision(0.7375), "revue"); assert.strictEqual(S.decision(0.69), "non");
  // appariement déterministe : faute de frappe et date inversée
  const a = { nom: "BENJELLOUN", prenom: "AHMED", naissance: "15/03/1978" };
  assert.ok(S.deterministe(a, { ...a })); assert.ok(!S.deterministe(a, { ...a, nom: "BENJELLOUNE" }));
  assert.ok(!S.deterministe({ nom: "EL AMRANI", prenom: "SARA", naissance: "02/07/1990" }, { nom: "EL AMRANI", prenom: "SARA", naissance: "07/02/1990" }));
  // normalisation du pipeline
  assert.strictEqual(S.normaliser("Benjelloun  éva"), "BENJELLOUN EVA");
  assert.strictEqual(S.telephone("+212 6 66 66 44 44"), "06 66 66 44 44");
  // parcours d'une donnée : 6 passages fiables à 99 %
  proche(S.chaine(0.99, 6) * 100, 94.1, 0.05);   // 94,15 %, réponse 94,1 acceptée à 0,15 près
  // LIS : répartition 60 / 25 / 15 du TAT
  const t90 = S.tat(90); proche(t90[0], 54, 1e-9); proche(t90[1], 22.5, 1e-9); proche(t90[2], 13.5, 1e-9);
  proche(S.tat(120)[0], 72, 1e-9);
  // identitovigilance : 120 doublons sur 40 000 dossiers
  proche(120 / 40000 * 100, 0.3, 1e-12);
  // risque = probabilité × impact (notes de 1 à 4)
  assert.strictEqual(S.risque(3, 4), 12); assert.strictEqual(S.risque(4, 2), 8); assert.strictEqual(S.risque(3, 2), 6);
  assert.strictEqual(S.risque(2, 4), 8); assert.ok(S.risque(3, 4) > S.risque(4, 2));
  assert.strictEqual(S.niveauRisque(12), "élevé"); assert.strictEqual(S.niveauRisque(6), "moyen"); assert.strictEqual(S.niveauRisque(2), "faible");
  // séparateur : « BENNANI;Salma;37,8 » coupé aux virgules
  assert.strictEqual("BENNANI;Salma;37,8".split(",").length, 2); assert.strictEqual("A13;M;72,5;135;03/04/2026".split(",").length, 2);
  // TD 1 CHU Atlas : criticité C = G × O × D (modèle de l'enseignant) et seuil 100
  const lignes = [[10, 3, 5], [8, 4, 4], [6, 4, 5]];                                              // identité, étiquette, administration
  assert.deepStrictEqual(lignes.map(l => S.criticite(...l)), [150, 128, 120]);
  assert.ok([150, 128, 120, 108, 105].every((c, i, t) => c >= 100 && (i === 0 || t[i - 1] > c)));   // td1-amdec, classement
  assert.strictEqual(S.criticite(8, 3, 5), 120); assert.strictEqual(S.criticite(8, 3, 2), 48);    // révision
  assert.strictEqual(S.criticite(8, 4, 2), 64);                                                    // boss : contrôle à deux de l'étiquette
  // grille pondérée : notes du modèle (identiques au cours S5), trois jeux de poids
  const NA = [5, 3, 2, 4, 3], NB = [3, 4, 4, 3, 4], J1 = [35, 25, 15, 15, 10], J2 = [30, 25, 20, 15, 10], J3 = [25, 25, 25, 15, 10];
  for (const w of [J1, J2, J3, [30, 20, 30, 10, 10], [40, 25, 15, 10, 10]]) assert.strictEqual(w.reduce((a, b) => a + b, 0), 100);
  proche(S.totalPondere(J1, NA), 3.70, 1e-12); proche(S.totalPondere(J1, NB), 3.50, 1e-12);
  proche(S.totalPondere(J2, NA), 3.55, 1e-12); proche(S.totalPondere(J2, NB), 3.55, 1e-12);
  proche(S.totalPondere(J3, NA), 3.40, 1e-12); proche(S.totalPondere(J3, NB), 3.60, 1e-12);
  proche(S.totalPondere([30, 20, 30, 10, 10], NA), 3.40, 1e-12); proche(S.totalPondere([30, 20, 30, 10, 10], NB), 3.60, 1e-12);   // révision TD
  proche(S.totalPondere(J3, [3, 3, 4, 3, 4]), 3.35, 1e-12);                                         // boss TD : intégration de B à 3
  // figure du TD : A passe devant au-delà d'environ 28 % sur la sécurité (autres poids en proportions 25 / 15 / 15 / 10)
  const pw = ws => [ws, ...[25, 15, 15, 10].map(w => w * (100 - ws) / 65)];
  assert.ok(S.totalPondere(pw(25), NB) > S.totalPondere(pw(25), NA)); assert.ok(S.totalPondere(pw(30), NA) > S.totalPondere(pw(30), NB));
  // chapitre 7 SIS (S5) : figure de sensibilité, sécurité = 50 − coût, A = B à 20 %
  const wc = c => [50 - c, 25, c, 15, 10];
  proche(S.totalPondere(wc(15), NA), 3.70, 1e-12); proche(S.totalPondere(wc(20), NA), S.totalPondere(wc(20), NB), 1e-12); proche(S.totalPondere(wc(25), NB), 3.60, 1e-12);
  proche(S.totalPondere([40, 25, 15, 10, 10], NA), 3.75, 1e-12); proche(S.totalPondere([40, 25, 15, 10, 10], NB), 3.50, 1e-12);   // révision et boss
  // niveau sensibilite : offres C et D (exemple ajouté)
  const NC = [4, 2, 3, 5, 3], ND = [3, 4, 4, 2, 4];
  proche(S.totalPondere([40, 20, 20, 10, 10], NC), 3.40, 1e-12); proche(S.totalPondere([40, 20, 20, 10, 10], ND), 3.40, 1e-12);
  proche(S.totalPondere([30, 20, 30, 10, 10], NC), 3.30, 1e-12); proche(S.totalPondere([30, 20, 30, 10, 10], ND), 3.50, 1e-12);
  // niveau cout-complet : coût complet sur 7 ans (exemple ajouté), et l'offre X contre Y
  proche(5 + 1 + 7 * 0.4 + 7 * 0.3 + 0.2, 11.1, 1e-9); assert.strictEqual(4 + 7 + 3, 14); assert.strictEqual(6 + 2 + 2, 10);
  // panorama : quatre éditeurs, Enova sur cinq régions
  const SIS = require("../modules/informatique/sis.js");
  assert.strictEqual(SIS.EDITEURS.length, 4); assert.strictEqual(SIS.REGIONS.length, 12);
  assert.deepStrictEqual(SIS.EDITEURS.map((e, k) => SIS.REGIONS.filter(r => r.e === k).length), [5, 4, 2, 1]);
});

// Sécurité des réseaux (séances 2 et 3) : adresses, plages de ports, saturation, comptages des niveaux
test("informatique médicale : sécurité des réseaux, réponses des niveaux", () => {
  const S = require("../modules/informatique/sis.js").calc;
  assert.strictEqual(S.adresses(32), 4294967296); proche(S.adresses(32) / 1e9, 4.3, 0.05);   // encapsulation-ip
  proche(S.adresses(128) / 1e38, 3.4, 0.05);                                                   // page : 2^128 ≈ 3,4 × 10^38
  assert.strictEqual(8 * 4 * 4, 128);                                                          // revision-reseaux : 8 groupes × 4 chiffres × 4 bits
  assert.deepStrictEqual([443, 3389, 52000, 53, 8080, 61234].map(S.plagePort), ["bien connus", "réservés", "dynamiques", "bien connus", "réservés", "dynamiques"]);
  assert.strictEqual(S.plagePort(6000), "réservés");                                           // boss-reseaux
  assert.strictEqual(S.saturation(1000, 50), 20);                                              // icmp-flood
  const scan = [["22", "open"], ["23", "open"], ["445", "open"], ["3389", "filtered"]];
  assert.strictEqual(scan.filter(l => l[1] === "open").length, 3);                             // boss-attaque
  const chemin = [false, true, false, false];                                                  // spof-redondance : seul le cœur est doublé
  assert.strictEqual(chemin.filter(d => !d).length, 3);
});

// Module Laboratoire d'analyses médicales : les réponses des niveaux, recalculées avec labo.js.
test("laboratoire : centrifugation, minuteur, alarmes", () => {
  const L = require("../modules/laboratoire/labo.js").calc;
  proche(L.rcf(12, 3500), 1643.4, 0.1); proche(L.rcf(10, 4000), 1788.8, 0.1);
  const n16 = [L.rpmPour(2000, 16), L.rpmPour(2500, 16)]; assert.ok(n16[0] < 3550 && 3550 < n16[1]);
  proche(L.rpmPour(2200, 18), 3306.4, 0.05);
  proche(L.ecartPct(654, 600), 9, 1e-9); proche(L.ecartPct(801, 900), -11, 1e-9);
  procheVec(L.alarmes(-80), [-88, -72], 1e-9);
});
test("laboratoire : lumière, Beer-Lambert, étalon", () => {
  const L = require("../modules/laboratoire/labo.js").calc;
  proche(L.lambdaNm(6e14), 500, 1e-6);
  proche(L.transmittance(800, 200), 0.25); proche(L.absorbance(0.01), 2, 1e-12);
  proche(L.parEtalon(0.30, 0.40, 5), 3.75, 1e-12); proche(L.parEtalon(0.40, 0.25, 8), 12.8, 1e-12);
  proche(L.concentration(0.45, 9000, 1) * 1e6, 50, 1e-9);
  proche(L.transDepuisA(0.5) * 100, 31.6, 0.05);
  proche(3e8 / 1.5 / 1e8, 2, 1e-12);
});
test("laboratoire : Nernst, eau, calibration", () => {
  const L = require("../modules/laboratoire/labo.js").calc;
  proche(L.penteNernst(310.15, 1), 61.54, 0.01); proche(L.penteNernst(298.15, 2), 29.58, 0.01);
  proche(L.deltaE(100, 298.15, 1), 118.3, 0.05);
  proche(L.resistivite(0.1), 10, 1e-12); proche(L.conductivite(18.2), 0.055, 0.0005);
  proche(230 * 0.95, 218.5, 1e-9); proche(0.35 / 0.05, 7, 1e-12);
});
test("laboratoire : hémogramme, impédance, hémostase", () => {
  const L = require("../modules/laboratoire/labo.js").calc;
  proche(L.hematocrite(4.2, 95), 39.9, 1e-9); proche(L.tcmh(12.6, 4.2), 30, 1e-9); proche(L.ccmh(13.5, 40.5), 33.33, 0.005);
  proche(L.hematocrite(5.1, 82), 41.82, 1e-9); proche(L.tcmh(11.8, 5.1), 23.14, 0.005);
  proche(L.coincidence(50000, 2e-6), 55258.5, 0.1);
  assert.deepStrictEqual([8, 28, 92, 17, 240, 22, 27].map(L.classeVolume), ["PLT", "bruit", "GR", "PLT", "GR", "bruit", "bruit"]);
  proche(L.inr(30, 12, 1), 2.5, 1e-12); proche(L.inr(24, 12, 1.2), 2.30, 0.005); proche(L.inr(28, 14, 1.4), 2.64, 0.005);
});
test("laboratoire : microscope, transport, contrôle de qualité", () => {
  const L = require("../modules/laboratoire/labo.js").calc;
  assert.strictEqual(L.grossissement(40, 10), 400); assert.strictEqual(L.grossissement(100, 10), 1000);
  proche(440 / 5.5, 80, 1e-12);
  proche(L.z(4.5, 4.0, 0.2), 2.5, 1e-9); proche(L.z(147, 140, 2), 3.5, 1e-12);
  proche(L.z(5.6, 6.2, 0.3), -2, 1e-9); proche(L.z(7.25, 6.2, 0.3), 3.5, 1e-9);
});

test("chapitre Modélisation : matrice DH, 2R en DH, MGD de la biopsie, révision et boss", () => {
  const Rz = t => [[Math.cos(t), -Math.sin(t), 0, 0], [Math.sin(t), Math.cos(t), 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  const Rx = a => [[1, 0, 0, 0], [0, Math.cos(a), -Math.sin(a), 0], [0, Math.sin(a), Math.cos(a), 0], [0, 0, 0, 1]];
  const Tz = r => [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, r], [0, 0, 0, 1]];
  const Tx = d => [[1, 0, 0, d], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  const dh = (t, r, d, a) => m.matMul(m.matMul(m.matMul(Rz(t), Tz(r)), Tx(d)), Rx(a));
  // la forme développée du cours
  const [t, r, d, a] = [0.7, 0.4, 1.3, -0.9];
  procheMat(dh(t, r, d, a), [[Math.cos(t), -Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), d * Math.cos(t)], [Math.sin(t), Math.cos(t) * Math.cos(a), -Math.cos(t) * Math.sin(a), d * Math.sin(t)], [0, Math.sin(a), Math.cos(a), r], [0, 0, 0, 1]]);
  // exemple de la page : theta = 90°, d = 2 ; niveau : d = 5 ; alpha = 90° : 3e ligne (0, 1, 0, r)
  procheMat(dh(90 * D, 0, 2, 0), [[0, -1, 0, 0], [1, 0, 0, 2], [0, 0, 1, 0], [0, 0, 0, 1]], 1e-12);
  const c5 = dh(90 * D, 0, 5, 0); proche(c5[0][3], 0, 1e-12); proche(c5[1][3], 5); proche(c5[2][3], 0);
  const a90 = dh(0.3, 0.8, 1, 90 * D); proche(a90[2][1], 1); proche(a90[2][2], 0, 1e-12); proche(a90[2][3], 0.8);
  // 2R en DH = 2R du chapitre 4
  const p = (t1, t2, L1, L2) => m.matMul(dh(t1 * D, 0, L1, 0), dh(t2 * D, 0, L2, 0));
  for (const [t1, t2] of [[30, 40], [-20, 75]]) { const T = p(t1, t2, 40, 30), q = m.bras2R(t1 * D, t2 * D, 40, 30).M; proche(T[0][3], q[0]); proche(T[1][3], q[1]); }
  const e = p(90, -90, 40, 30); proche(e[0][3], 30, 1e-9); proche(e[1][3], 40, 1e-9);
  const n = p(0, 90, 40, 30); proche(n[0][3], 40, 1e-9); proche(n[1][3], 30, 1e-9);
  const g = p(60, -30, 40, 30); proche(g[0][3], 45.98, 0.005); proche(g[1][3], 49.64, 0.005);
  const s = p(30, 60, 40, 30); proche(s[0][3], 34.64, 0.005); proche(s[1][3], 50, 1e-9);
  const rv = p(90, 90, 25, 15); proche(rv[0][3], -15, 1e-9); proche(rv[1][3], 25, 1e-9);
  proche(Math.hypot(50, 40), 64.03, 0.005);
  for (const [t1, t2] of [[18, 48], [59, -48]]) { const T = p(t1, t2, 40, 30); assert.ok(Math.hypot(T[0][3] - 50, T[1][3] - 40) < 1.5); }
});

test("chapitre 6 : MGI du 2R (Al-Kashi), jacobienne, révision et boss", () => {
  const mgi = (xc, yc, L1, L2) => {
    const r = Math.hypot(xc, yc), c2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2), t2 = Math.acos(c2) / D;
    const al = Math.atan2(yc, xc) / D, be = Math.acos((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r)) / D;
    return { r, c2, t2, al, be, bas: [al - be, t2], haut: [al + be, -t2] };
  };
  // exemple du cours : (50 ; 40), 40 et 30
  const c = mgi(50, 40, 40, 30);
  proche(c.r, 64.03, 0.005); proche(c.c2, 2 / 3); proche(c.t2, 48.19, 0.005); proche(c.al, 38.66, 0.005); proche(c.be, 20.44, 0.005);
  proche(c.bas[0], 18.22, 0.01); proche(c.haut[0], 59.10, 0.01);
  for (const q of [c.bas, c.haut]) procheVec(m.bras2R(q[0] * D, q[1] * D, 40, 30).M, [50, 40, 0], 1e-9);
  // MGD du cours : 45° et 30°
  const g = m.bras2R(45 * D, 30 * D, 40, 30).M; proche(g[0], 36.05, 0.005); proche(g[1], 57.26, 0.005);
  // exemple ajouté (40 ; 30) et niveau (30 ; 40)
  const e = mgi(40, 30, 40, 30); proche(e.t2, 90, 1e-9); proche(e.bas[0], 0, 1e-9);
  const n = mgi(30, 40, 40, 30); proche(n.r, 50); proche(n.t2, 90, 1e-9); proche(n.al, 53.13, 0.005); proche(n.be, 36.87, 0.005); proche(n.bas[0], 16.26, 0.005); proche(n.haut[0], 90, 1e-9);
  // révision : (60 ; 0) ; boss : (50 ; 20)
  proche(mgi(60, 0, 40, 30).c2, 0.458, 0.0005);
  const b = mgi(50, 20, 40, 30); proche(b.r, 53.85, 0.005); proche(b.t2, 80.41, 0.005); proche(b.al, 21.80, 0.005); proche(b.be, 33.32, 0.005); proche(b.bas[0], -11.52, 0.005);
  for (const [a, t] of [[-12, 80], [55, -80]]) { const p = m.bras2R(a * D, t * D, 40, 30).M; assert.ok(Math.hypot(p[0] - 50, p[1] - 20) < 1.5); }
  // jacobienne du 2R du cours, L1 = L2 = 1, q = (30°, 60°)
  const J = (q1, q2, L1, L2) => [[-L1 * Math.sin(q1) - L2 * Math.sin(q1 + q2), -L2 * Math.sin(q1 + q2)], [L1 * Math.cos(q1) + L2 * Math.cos(q1 + q2), L2 * Math.cos(q1 + q2)]];
  const j = J(30 * D, 60 * D, 1, 1); procheMat(j, [[-1.5, -1], [Math.sqrt(3) / 2, 0]], 1e-9);
  const v = [j[0][0] * 0.4 + j[0][1] * -0.2, j[1][0] * 0.4 + j[1][1] * -0.2]; proche(v[0], -0.4, 1e-9); proche(v[1], 0.346, 0.0005);
  // la jacobienne est bien la dérivée de la MGD (différences finies)
  const h = 1e-6, f = (a, b) => m.bras2R(a, b, 1, 1).M;
  proche((f(30 * D + h, 60 * D)[0] - f(30 * D - h, 60 * D)[0]) / (2 * h), -1.5, 1e-6);
});

test("TD 1 : modèle cinématique direct (40 ; 35) et exercice 3 questions 1 et 2", () => {
  const J = (q1, q2, L1, L2) => [[-L1 * Math.sin(q1) - L2 * Math.sin(q1 + q2), -L2 * Math.sin(q1 + q2)], [L1 * Math.cos(q1) + L2 * Math.cos(q1 + q2), L2 * Math.cos(q1 + q2)]];
  const j = J(23.8 * D, 48.19 * D, 40, 35);
  proche(j[0][0], -49.43, 0.005); proche(j[1][0], 47.42, 0.005); proche(j[0][1], -33.29, 0.005); proche(j[1][1], 10.82, 0.005);
  const v = [j[0][0] * 0.1 + j[0][1] * -0.05, j[1][0] * 0.1 + j[1][1] * -0.05];
  proche(v[0], -3.28, 0.005); proche(v[1], 4.20, 0.005); proche(Math.hypot(...v), 5.33, 0.005); proche(Math.hypot(...v) / 2, 2.66, 0.005);
  const r = Math.hypot(55, 35); proche(r, 65.19, 0.005); assert.ok(r <= 35 + 25 + 10);
  const t2 = Math.acos((r * r - 1600 - 900) / 2400) / D, al = Math.atan2(35, 55) / D, be = Math.acos((1600 + r * r - 900) / (80 * r)) / D;
  proche(t2, 43.18, 0.005); proche(al, 32.47, 0.005); proche(be, 18.36, 0.005); proche(al - be, 14.12, 0.01);
  procheVec(m.bras2R((al - be) * D, t2 * D, 40, 30).M, [55, 35, 0], 1e-9);
});

test("TD 1 robotique : 3R de Denavit–Hartenberg, sonde d'échographie 2R, révision et boss", () => {
  // matrice DH du TD avec alpha = 0, r = 0, d = L : rotation theta puis L le long du nouvel x
  const dh = (t, L) => [[Math.cos(t), -Math.sin(t), 0, L * Math.cos(t)], [Math.sin(t), Math.cos(t), 0, L * Math.sin(t)], [0, 0, 1, 0], [0, 0, 0, 1]];
  const t = [20 * D, 35 * D, 40 * D], L = [4, 3, 2];
  const T = m.matMul(m.matMul(dh(t[0], L[0]), dh(t[1], L[1])), dh(t[2], L[2]));
  const s = t[0] + t[1] + t[2];
  proche(T[0][3], L[0] * Math.cos(t[0]) + L[1] * Math.cos(t[0] + t[1]) + L[2] * Math.cos(s));
  proche(T[1][3], L[0] * Math.sin(t[0]) + L[1] * Math.sin(t[0] + t[1]) + L[2] * Math.sin(s));
  proche(Math.atan2(T[1][0], T[0][0]) / D, 95, 1e-9);
  const T0 = m.matMul(m.matMul(dh(0, 30), dh(0, 20)), dh(0, 10));
  proche(T0[0][3], 60); proche(T0[1][3], 0);
  // révision : 30 / 20 / 10, 90° / -90° / 0°
  const R = m.matMul(m.matMul(dh(90 * D, 30), dh(-90 * D, 20)), dh(0, 10));
  proche(R[0][3], 30, 1e-9); proche(R[1][3], 30, 1e-9);
  // exercice 2 : L1 = 40, L2 = 35
  const sonde = (a, b) => m.bras2R(a * D, b * D, 40, 35).M;
  const q = sonde(30, 45); proche(q[0], 43.70, 0.005); proche(q[1], 53.81, 0.005);
  proche(45 - q[0], 1.30, 0.005); proche(50 - q[1], -3.81, 0.005);
  assert.ok(80 > 40 + 35);
  // page : exemple ajouté 60° / -30°
  const e = sonde(60, -30); proche(e[0], 50.31, 0.005); proche(e[1], 52.14, 0.005); proche(Math.hypot(e[0], e[1]), 72.5, 0.05);
  // boss
  const b = sonde(10, 80); proche(b[0], 39.39, 0.005); proche(b[1], 41.95, 0.005);
  proche(45 - b[0], 5.61, 0.005); proche(50 - b[1], 8.05, 0.005);
  proche(Math.hypot(45, 50), 67.27, 0.005);
  for (const [a, c] of [[24, 53], [72, -53]]) { const p = sonde(a, c); assert.ok(Math.hypot(p[0] - 45, p[1] - 50) < 1.5); }
});

// Module Biomatériaux : un fichier de tests par chapitre (tests/biomateriaux/), mêmes outils.
const dossierBio = require("path").join(__dirname, "biomateriaux");
if (require("fs").existsSync(dossierBio)) for (const f of require("fs").readdirSync(dossierBio).filter(f => f.endsWith(".test.js")).sort()) require("./biomateriaux/" + f)({ test, proche, assert });

test("instrumentation connectée : réponses attendues des niveaux et valeurs des labs", () => {
  const fs = require("fs"), path = require("path"), vm = require("vm");
  // correspondance topic / filtre MQTT : la même fonction que modules/embarques/dessins.js
  const bac = { window: {}, document: { createElementNS: () => ({}) } };
  vm.createContext(bac); vm.runInContext(fs.readFileSync(path.join(__dirname, "../modules/embarques/dessins.js"), "utf8"), bac);
  const corr = bac.window.EMB.correspond;
  const nb = (filtres, t) => filtres.filter(f => corr(f, t)).length;
  // cours (exemple ajouté) et figure : kitchen/temperature reçu par 3 écrans sur 4
  assert.strictEqual(nb(["home/groundfloor/+/temperature", "home/groundfloor/#", "home/+/+/temperature", "office/#"], "home/groundfloor/kitchen/temperature"), 3);
  assert.strictEqual(corr("home/+/temperature", "home/groundfloor/kitchen/temperature"), false);
  // niveau mqtt : 3 écrans (A, B, D) ; filtre construit
  assert.strictEqual(nb(["home/groundfloor/+/temperature", "home/groundfloor/#", "home/+/temperature", "home/#"], "home/groundfloor/kitchen/temperature"), 3);
  assert.ok(corr("home/firstfloor/+/humidity", "home/firstfloor/bedroom/humidity") && !corr("home/firstfloor/+/humidity", "home/firstfloor/bedroom/temperature"));
  // révision : anesthésiste et surveillance
  assert.deepStrictEqual(["clinique/bloc2/salle3/#", "clinique/+/+/spo2", "clinique/pharmacie/#"].map(f => corr(f, "clinique/bloc2/salle3/spo2")), [true, true, false]);
  // défi : 2 abonnés ; filtre du cadre
  assert.strictEqual(nb(["hopital/etage2/+/appel", "hopital/etage2/chambre12/#", "hopital/+/+/temperature"], "hopital/etage2/chambre12/appel"), 2);
  assert.ok(corr("hopital/+/+/appel", "hopital/etage5/chambre3/appel") && !corr("hopital/+/+/appel", "hopital/etage5/chambre3/temperature"));
  // comptes d'envois et volumes
  assert.strictEqual(24 * 60 / 15, 96);
  assert.strictEqual(8 * 60 / 10, 48);
  assert.strictEqual(250 * 2 * 60, 30000);
  assert.strictEqual(5 * 60 / 3, 100);
  assert.strictEqual(3600 / 15, 240);
  // power meter du lab Node-RED : V * I (chaînes converties par JavaScript)
  assert.strictEqual("220" * "20", 4400);
  assert.deepStrictEqual([[230, 12], [215, 25]].map(([v, i]) => v * i), [2760, 5375]);
  // val1 du lab ThingSpeak : +10, remis à 0 au-delà de 100
  let v = 0; const suite = [];
  for (let k = 0; k < 12; k++) { v += 10; if (v > 100) v = 0; suite.push(v); }
  assert.strictEqual(suite[11], 10); assert.strictEqual(suite[10], 0);
  // analyse MATLAB du cours : EPF < 80 -> 0, < 100 -> 1, sinon 2
  const etat = e => e < 80 ? 0 : e < 100 ? 1 : 2;
  assert.deepStrictEqual([70, 90, 110].map(etat), [0, 1, 2]);
  // JSON : exemples du cours et des niveaux
  const gps = JSON.parse('{"sensor":"gps","time":1351824120,"data":[48.756080,2.302038]}');
  assert.strictEqual(gps.data[0], 48.75608); assert.strictEqual(typeof gps.time, "number");
  assert.strictEqual(typeof JSON.parse('{"type":"Temperature", "Value":35, "position":"Zone1"}').Value, "number");
  assert.doesNotThrow(() => JSON.parse('{"V": 220, "I": 20}'));
  assert.throws(() => JSON.parse("{V: 220, I: 20}")); assert.throws(() => JSON.parse('{"V": 220; "I": 20}'));
  assert.deepStrictEqual(JSON.parse('{"id": "01", "values": [20, 21, 22.5]}').values, [20, 21, 22.5]);
  assert.strictEqual(JSON.parse('{"channel_id":1234567,"entry_id":42,"field1":"72","field2":"97"}').field2, "97");
  // lab ECG : 350 échantillons recopiés en entier, entre 2 et 255 ; première ligne Bluetooth E24,224
  const ecg = fs.readFileSync(path.join(__dirname, "../modules/embarques/cours/lab-ecg-code.html"), "utf8");
  const tab = ecg.match(/EcgWaveForm\[\] = \{([\s\S]*?)\};/)[1].split(",").map(Number);
  assert.strictEqual(tab.length, 350); assert.strictEqual(Math.max(...tab), 255); assert.strictEqual(Math.min(...tab), 2);
  assert.strictEqual("E" + tab[0] / 2 + "," + (tab[0] / 2 + 200), "E24,224");
});

test("embarques, TD 1 semelle : réponses des niveaux td1 et du corrigé", () => {
  const fs = require("fs"), path = require("path");
  const lireNiv = id => fs.readFileSync(path.join(__dirname, "../modules/embarques/niveaux/" + id + ".js"), "utf8");
  const attendus = id => [...lireNiv(id).matchAll(/attendu: ([0-9.]+)/g)].map(m => Number(m[1]));
  const g = 9.81;
  // questions 1 à 3 : surface, force et pression maximales, patient de 70 kg
  const S = 15 * 11 + Math.PI * 11 * 11 / 4, Fmax = 10 * g, Pmax = Fmax / (S * 1e-6) / 1000;
  const [aS, aP] = attendus("td1");
  proche(aS, S, 0.01); proche(aP, Pmax, 0.1); proche(Fmax, 98.1, 1e-9);
  proche(70 * g / 16, 42.92, 0.01); proche(70 * g / 2, 343.35, 0.01);
  // questions 6 et 7 : sensibilité supposée 2 mV/V sous 5 V, 1 V à 100 N, G = 1 + 50 kΩ / RG
  const Vo = 2 * 5 * 100 / 445, G = 1000 / Vo, RG = 50000 / (G - 1);
  const [aVo, aG, aRG] = attendus("td1-banc");
  proche(aVo, Vo, 0.001); proche(aG, G, 1e-6); proche(aRG, RG, 0.02);
  // questions 11 et 12 : voie 111 = 7, V+ par le pont, RFSR minimale pour VA = 3,3 V
  const Vp = 3.3 * 10 / 120, Rmin = 750 / (3.3 / Vp - 1);
  const [aK, aVp, aR] = attendus("td1-montage");
  assert.strictEqual(aK, 0b111); proche(aVp, Vp, 1e-9); proche(aR, Rmin, 0.01);
  proche(Vp * (1 + 750 / 150), 1.65, 1e-9); // exemple de la page td1
  // questions 13 et 14 : cadence, durée d'une voie, débit, CF maximal
  const fe = 120 / 60 * 20, tv = 1000 / fe / 8, D = 16 * fe * 8, CF = 3.125e-3 / (5 * 750e3) * 1e12;
  const [aFe, aTv, aD, aCF] = attendus("td1-acquisition");
  assert.strictEqual(aFe, fe); assert.strictEqual(aTv, tv); assert.strictEqual(aD, D); proche(aCF, CF, 0.05);
  proche(1 / (2 * Math.PI * 750e3 * 470e-12), 451.5, 0.1);
});

test("embarques, TD 2, TD 3 et projet pacemaker : réponses des niveaux et calculs des pages", () => {
  const fs = require("fs"), path = require("path");
  const lireNiv = id => fs.readFileSync(path.join(__dirname, "../modules/embarques/niveaux/" + id + ".js"), "utf8");
  const attendus = id => [...lireNiv(id).matchAll(/attendu: ([0-9.]+)/g)].map(m => Number(m[1]));
  const code = v => 4095 * v / 3.3, volts = c => c * 3.3 / 4095;
  const Vp = 3.3 * 10 / 120, rfsr = va => 750 / (va / Vp - 1);
  // TD 2 : code pour 2,2 V ; bit 2 de num ; 1365 -> 1,1 V -> 250 kΩ ; 160 lectures ; pré-diviseur, alarme
  assert.deepStrictEqual(attendus("td2"), [Math.round(code(2.2))]);
  const [aVA, aR] = attendus("td2-fonctions");
  proche(aVA, volts(1365), 0.005); proche(aR, rfsr(volts(1365)), 1);
  assert.strictEqual((5 >> 2) & 1, 1); assert.strictEqual(5 .toString(2), "101");
  assert.deepStrictEqual(attendus("td2-acquisition"), [8 * 20]);
  assert.deepStrictEqual(attendus("td2-timer"), [80e6 / 500e3, Math.round(25e-3 / 1e-6)]);
  // pages du TD 2 : 0,275 V, codes extrêmes, exemple 2048 -> 150 kΩ -> 8 N
  proche(Vp, 0.275, 1e-12); assert.strictEqual(Math.round(code(Vp)), 341);
  assert.strictEqual(Math.round(code(Vp * (1 + 750 / 71))), 3946);
  proche(rfsr(volts(2048)), 150, 0.1); proche(629 / (150 - 71), 7.96, 0.01);
  // TD 3 : cycles VN et Harvard ; pile ; contraintes temporelles
  assert.deepStrictEqual(attendus("td3-architecture"), [2 * 12, 12 + 1]);
  assert.deepStrictEqual(attendus("td3-pic"), [16]);
  const [aTmax, aPart, aBoucle] = attendus("td3-temps");
  assert.strictEqual(aTmax, 5); proche(aPart, (1 - 1 / 5) * 100, 1e-9); proche(aBoucle, 30 / (1 - 1 / 5), 1e-9);
  proche(50 / (1 - 4 / 10), 83.33, 0.01); assert.deepStrictEqual([50 + 8 * 4, 50 + 9 * 4], [82, 86]);
  // projet pacemaker : alarmes, RR, fréquences, batterie, garde-fou
  const [aAl, aRR, aFc] = attendus("pacemaker-esp32");
  assert.strictEqual(aAl, 60000 / 50 / 0.1); assert.strictEqual(aRR, 1800 - 1050); proche(aFc, 60000 / aRR, 1e-9);
  assert.deepStrictEqual(attendus("pacemaker-algorithme"), [60000 / 40]);
  const [aVadc, aVbat, aMin] = attendus("pacemaker-telemetrie");
  proche(aVadc, 4.2 * 100 / 300, 1e-9); proche(aVbat, 2 * volts(2234), 0.01); assert.strictEqual(aMin, 60000 / 150);
  assert.deepStrictEqual(attendus("pacemaker-programme"), [1e6 / 250, 60000 / 50, 10]);
  // pages du projet : 75 bpm, 800 000 µs, pont par 2, 2606 -> 4,20 V, 333 ms, ECG de test
  assert.strictEqual(60000 / (13200 - 12400), 75); assert.strictEqual(60e6 / 75, 800000);
  proche(2 * volts(2606), 4.2, 0.005); assert.strictEqual(Math.floor(60000 / 180), 333);
  let ph = 0, pas = 0; do { ph += 2; pas++; if (ph >= Math.floor(60000 / 70)) ph = 0; } while (ph !== 0);
  assert.strictEqual(pas * 2, 858);
  assert.deepStrictEqual([77 + 10 * 12, 117], [197, 117]); proche(197 * 3.3 / 255, 2.55, 0.005);
});

test("embarques, TD bio-impédance : modèle de Cole, Howland, détection synchrone", () => {
  const fs = require("fs"), path = require("path");
  const lireNiv = id => fs.readFileSync(path.join(__dirname, "../modules/embarques/niveaux/" + id + ".js"), "utf8");
  const attendus = id => [...lireNiv(id).matchAll(/attendu: ([0-9.]+)/g)].map(m => Number(m[1]));
  const cole = (RE, RM, CM, f) => { const x = 2 * Math.PI * f * RM * CM; return [RE + RM / (1 + x * x), -RM * x / (1 + x * x)]; };
  // page : RE 3 kΩ, RM 5 kΩ, CM 640 pF
  proche(1 / (2 * Math.PI * 5000 * 640e-12), 49735.9, 0.5);
  const s = cole(3000, 5000, 640e-12, 1 / (2 * Math.PI * 5000 * 640e-12));
  proche(s[0], 5500, 1e-6); proche(s[1], -2500, 1e-6);
  proche(cole(3000, 5000, 640e-12, 1e4)[0], 7805.7, 0.1); proche(cole(3000, 5000, 640e-12, 1e5)[1], -1993.6, 0.1);
  proche(cole(3000, 5000, 640e-12, 5e6)[1], -49.7, 0.1);
  // demi-cercle : distance au centre constante
  for (const f of [1e3, 3e4, 2e5]) { const z = cole(3000, 5000, 640e-12, f); proche(Math.hypot(z[0] - 5500, z[1]), 2500, 1e-6); }
  // niveau bioz : RE 1 kΩ, RM 4 kΩ, CM 1 nF
  const [aZ0, aZinf, aF0, aIm] = attendus("bioz");
  assert.deepStrictEqual([aZ0, aZinf, aIm], [5, 1, 2]); proche(aF0, 1 / (2 * Math.PI * 4000e-9) / 1000, 0.2);
  // Howland classique, condition et courant (vérifiés numériquement sur une charge quelconque)
  const howland = (VP, VN, R1, R2, R3, R4, R5, ZL) => {
    const num = (R1 * R3 + R1 * R4 + R2 * R4) * VN - R2 * (R4 + R5) * VP;
    return num / (R1 * R3 * (R4 + R5) + ZL * (R1 * R3 + R1 * R4 - R2 * R5)); };
  const [a2p, aR2, aIL, aRP, aIout] = attendus("bioz-sources");
  assert.strictEqual(a2p, 300 + 2 * 800); assert.strictEqual(aR2, 10 * (1 + 9) / 10);
  for (const ZL of [10, 1000, 5e4]) proche(howland(0, 0.2, 1e4, 1e4, 1e3, 9e3, 1e4, ZL) * 1e3, aIL, 1e-9);
  assert.strictEqual(aRP, 10 + 1); proche(0.3 / 600 * 1e3, aIout, 1e-12);
  // Howland symétrique : sous RP = R + RS, IL = -VIN / RS
  const sym = (VIN, R, RP, RS, ZL) => -(3 * R + RP + RS) * VIN / (2 * RS * (R + RP) + ZL * (R - RP + RS));
  for (const ZL of [10, 1000, 5e4]) proche(sym(1, 1e4, 1.1e4, 1e3, ZL), -1e-3, 1e-12);
  // MAX30009 : 47 nF
  const [aXc] = attendus("bioz-max"); proche(1 / (2 * Math.PI * 1e5 * 47e-9), aXc, 0.3);
  proche(1 / (2 * Math.PI * 5e4 * 47e-9), 67.7, 0.1);
  // détection synchrone : moyenne du produit sin(wt+phi) x carré = (2/pi) cos phi
  const moy = phi => { let s = 0; const N = 200000; for (let i = 0; i < N; i++) { const t = i / N; s += Math.sin(2 * Math.PI * t + phi) * (Math.sin(2 * Math.PI * t) >= 0 ? 1 : -1); } return s / N; };
  for (const d of [0, -30, -60, -90]) proche(moy(d * Math.PI / 180), 2 / Math.PI * Math.cos(d * Math.PI / 180), 1e-4);
  const [aMoy, aDC, aF3] = attendus("bioz-detection");
  assert.strictEqual(aMoy, 0); proche(aDC, 2 / Math.PI * 0.5, 0.005); proche(aF3, 4 / (3 * Math.PI), 0.005);
});

test("robotique, corrigé du TD 1 : valeurs de la page td1-corrige", () => {
  const r = d => d * Math.PI / 180;
  const mgd = (L1, L2, a, b) => [L1 * Math.cos(r(a)) + L2 * Math.cos(r(a + b)), L1 * Math.sin(r(a)) + L2 * Math.sin(r(a + b))];
  const [x, y] = mgd(40, 35, 30, 45);
  proche(x, 43.70, 0.005); proche(y, 53.81, 0.005);
  proche(45 - x, 1.30, 0.005); proche(50 - y, -3.81, 0.005); proche(Math.hypot(45 - x, 50 - y), 4.02, 0.005);
  // jacobienne et vitesse de l'aiguille
  const a = r(23.8), b = r(48.19);
  const J = [[-40 * Math.sin(a) - 35 * Math.sin(a + b), -35 * Math.sin(a + b)], [40 * Math.cos(a) + 35 * Math.cos(a + b), 35 * Math.cos(a + b)]];
  proche(J[0][0], -49.43, 0.005); proche(J[0][1], -33.29, 0.005); proche(J[1][0], 47.42, 0.005); proche(J[1][1], 10.82, 0.005);
  const vx = J[0][0] * 0.1 + J[0][1] * -0.05, vy = J[1][0] * 0.1 + J[1][1] * -0.05, V = Math.hypot(vx, vy);
  proche(vx, -3.28, 0.005); proche(vy, 4.20, 0.005); proche(V, 5.33, 0.005); proche(V / 2, 2.66, 0.005);
  // exercice 3 : distance, MGI 2R (40, 30) vers (55, 35), trajectoire rectiligne et zone interdite
  proche(Math.hypot(55, 35), 65.19, 0.005);
  const c2 = (55 * 55 + 35 * 35 - 1600 - 900) / 2400, t2 = Math.acos(c2);
  const al = Math.atan2(35, 55), be = Math.atan2(30 * Math.sin(t2), 40 + 30 * Math.cos(t2));
  proche(c2, 0.7292, 0.0001); proche(t2 * 180 / Math.PI, 43.18, 0.005);
  proche((al - be) * 180 / Math.PI, 14.12, 0.005); proche((al + be) * 180 / Math.PI, 50.83, 0.005);
  const [xc, yc] = mgd(40, 30, (al - be) * 180 / Math.PI, t2 * 180 / Math.PI); proche(xc, 55, 1e-9); proche(yc, 35, 1e-9);
  const ts = (40 * 55 + 50 * 35) / 4250; proche(Math.hypot(40 - 55 * ts, 50 - 35 * ts), 20.71, 0.005);
  const J3 = [[-40 * Math.sin(al - be) - 30 * Math.sin(al - be + t2), -30 * Math.sin(al - be + t2)], [40 * Math.cos(al - be) + 30 * Math.cos(al - be + t2), 30 * Math.cos(al - be + t2)]];
  proche(J3[0][0], -35, 1e-9); proche(J3[1][0], 55, 1e-9); proche(J3[0][1], -25.24, 0.005); proche(J3[1][1], 16.21, 0.005);
});

// Module Langues (anglais) : pas de calculs, mais chaque niveau est construit à partir de données (ANG.niveau).
// On vérifie que chaque étape a une réponse possible, et que les réponses suivent les corrigés des documents.
test("langues : chaque étape a une bonne réponse jouable", () => {
  const fs = require("fs"), path = require("path"), vm = require("vm");
  const ANG = require("../modules/langues/anglais.js"), dir = path.join(__dirname, "../modules/langues/niveaux");
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js"))) {
    let def = null; const bac = { ANG, NIVEAU: (d) => { def = d.donnees; } };
    vm.createContext(bac); vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), bac);
    assert.ok(def && def.id + ".js" === f, f + " : id");
    assert.ok(def.etapes.length >= 3 && def.etapes.length <=6, f + " : 3 à 6 étapes");
    def.etapes.forEach((e, k) => {
      const ou = f + " étape " + (k + 1);
      if (e.type === "choix") assert.strictEqual(e.options.filter(o => o.ok).length, 1, ou + " : une seule bonne option");
      if (e.type === "choix") e.options.filter(o => !o.ok).forEach(o => assert.ok(o.aide, ou + " : aide manquante"));
      if (e.type === "vf") assert.strictEqual(typeof e.vrai, "boolean", ou);
      if (e.type === "trous") {
        const mots = e.phrases.flatMap(p => [...p.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]));
        assert.ok(mots.length, ou + " : aucun trou");
        mots.forEach(m => assert.ok(e.jetons.includes(m), ou + " : « " + m + " » absent des jetons"));
        assert.strictEqual(new Set(mots).size, mots.length, ou + " : deux trous attendent le même jeton");
        assert.strictEqual(new Set(e.jetons).size, e.jetons.length, ou + " : jeton en double");
        assert.ok(e.jetons.length > mots.length, ou + " : pas de jeton en trop (on devinerait par élimination)");
      }
      if (e.type === "trier") { e.cartes.forEach(c => assert.ok(c.bac >= 0 && c.bac < e.bacs.length, ou)); assert.ok(e.cartes.length <= 12, ou); }
      if (e.type === "paires") {
        assert.strictEqual(e.bon.length, e.gauche.length, ou); assert.strictEqual(e.droite.length, e.gauche.length, ou);
        assert.strictEqual(new Set(e.bon).size, e.bon.length, ou + " : deux éléments vers la même case");
        assert.ok(e.bon.some((b, i) => b !== i), ou + " : paires dans l'ordre, rien à chercher");
      }
      if (e.type === "options") e.items.forEach((it, i) => [].concat(it.bon).forEach(b => assert.ok(b >= 0 && b < it.o.length, ou + " phrase " + (i + 1))));
    });
  }
});
test("langues : réponses des TD conformes aux corrigés reçus (key de Q004, answer key de The Skills of the Future)", () => {
  const fs = require("fs"), path = require("path"), vm = require("vm");
  const ANG = require("../modules/langues/anglais.js"), dir = path.join(__dirname, "../modules/langues/niveaux");
  const memes = (x, y) => assert.strictEqual(JSON.stringify(x), JSON.stringify(y));
  const lire = (id) => { let def = null; const bac = { ANG, NIVEAU: (d) => { def = d.donnees; } }; vm.createContext(bac); vm.runInContext(fs.readFileSync(path.join(dir, id + ".js"), "utf8"), bac); return def; };
  // Q004 : key de la fiche, phrase par phrase (la 15 accepte few et a few)
  const key = ["little", "a few", "few", "a little", "a little", "little", "little", "few", "a little", "a little", "few", "little", "a few", "a little", "few|a few", "little", "a few", "a little", "few", "little … a few"];
  const items = lire("td5").etapes.filter(e => e.type === "options").flatMap(e => e.items);
  assert.strictEqual(items.length, 20);
  items.forEach((it, i) => assert.strictEqual([].concat(it.bon).map(b => it.o[b]).join("|"), key[i], "Q004 phrase " + (i + 1)));
  // The Skills of the Future, Exercise 3 : 1 c, 2 b, 3 c, 4 c, 5 b, 6 b
  const qcm = lire("td2-qcm").etapes.map(e => e.options.find(o => o.ok).t.charAt(0));
  memes(qcm, ["c", "b", "c", "c", "b", "b"]);
  // Exercise 2 : True 2, 4, 5, 8 ; False 1, 3, 6, 7
  memes(lire("td2-vrai-faux").etapes[0].cartes.map(c => c.bac), [1, 0, 1, 0, 0, 1, 1, 0]);
  // Vocabulary, Exercise 2 : 1-e, 2-c, 3-d, 4-f, 5-b, 6-a, 7-g, 8-h
  const m2 = lire("td2-vocabulaire").etapes[2];
  memes(m2.bon.map(b => m2.droite[b].charAt(0)), ["e", "c", "d", "f", "b", "a", "g", "h"]);
  // Word formation : innovation, adaptability, critical, communication, intelligence, development, abilities, collaboration
  const wf = lire("td2-formation").etapes.filter(e => e.type === "options").flatMap(e => e.items).map(it => it.o[it.bon].toLowerCase());
  memes(wf, ["innovation", "adaptability", "critical", "communication", "intelligence", "development", "abilities", "collaboration"]);
  // Make or Do : autant de phrases que sur la fiche (16, 17, 15)
  memes(["a", "b", "c"].map(x => lire("td5-make-do-" + x).etapes.flatMap(e => e.items).length), [16, 17, 15]);
});

console.log(`${n} tests réussis`);
