/* QCU d'entraînement de l'examen « Éléments mécaniques en robotique » (support 1 à 4, Pr. Oubrek).
 * Chaque question : id, s (section du cours qui l'explique), q, o (options ; la première est la bonne, la page les mélange),
 * c (correction : formule, application numérique, résultat, puis le piège), calc (question de calcul). Vérifié par tests/math.test.js. */
window.QCU = [
{
"id": "axe-omega",
"s": "vitesse-couple",
"q": "Un moteur tourne à \\(n = 1500\\) tr/min. Sa vitesse angulaire vaut :",
"o": [
"157,1 rad/s",
"25 rad/s",
"9 425 rad/s",
"78,5 rad/s"
],
"c": [
"\\[\\omega = \\frac{2\\pi n}{60}\\]",
"\\[\\omega = \\frac{2\\pi \\times 1500}{60}\\]",
"\\[\\omega \\approx 157{,}1\\ \\text{rad/s}\\]",
"Pièges : 25 rad/s oublie le 2π (c'est n en tr/s), 9 425 oublie la division par 60."
],
"calc": true
},
{
"id": "axe-puissance",
"s": "vitesse-couple",
"q": "Un axe fournit \\(C = 0{,}4\\) N·m à 3000 tr/min. Sa puissance mécanique vaut :",
"o": [
"125,7 W",
"1 200 W",
"20 W",
"62,8 W"
],
"c": [
"\\[P = C\\,\\omega \\quad \\text{avec} \\quad \\omega = \\frac{2\\pi n}{60} = \\frac{2\\pi \\times 3000}{60} \\approx 314{,}2\\ \\text{rad/s}\\]",
"\\[P = 0{,}4 \\times 314{,}2\\]",
"\\[P \\approx 125{,}7\\ \\text{W}\\]",
"Piège : 1 200 W multiplie le couple par n en tr/min. ω doit être en rad/s."
],
"calc": true
},
{
"id": "axe-couple",
"s": "vitesse-couple",
"q": "Un moteur de 200 W tourne à 2000 tr/min. Son couple vaut :",
"o": [
"0,955 N·m",
"0,1 N·m",
"6 N·m",
"0,016 N·m"
],
"c": [
"\\[C = \\frac{60P}{2\\pi n}\\]",
"\\[C = \\frac{60 \\times 200}{2\\pi \\times 2000}\\]",
"\\[C \\approx 0{,}955\\ \\text{N}\\cdot\\text{m}\\]",
"Piège : 0,1 N·m divise P par n en tr/min, sans passer en rad/s."
],
"calc": true
},
{
"id": "axe-reducteur-couple",
"s": "vitesse-couple",
"q": "Un réducteur de rapport \\(i = \\omega_e/\\omega_s = 50\\) et de rendement \\(\\eta = 0{,}8\\) reçoit \\(C_e = 0{,}3\\) N·m. Le couple de sortie vaut :",
"o": [
"12 N·m",
"15 N·m",
"0,0048 N·m",
"18,75 N·m"
],
"c": [
"\\[C_s \\simeq \\eta\\, i\\, C_e\\]",
"\\[C_s \\simeq 0{,}8 \\times 50 \\times 0{,}3\\]",
"\\[C_s \\simeq 12\\ \\text{N}\\cdot\\text{m}\\]",
"15 N·m oublie le rendement. Un réducteur multiplie le couple : 0,0048 N·m est impossible."
],
"calc": true
},
{
"id": "axe-reducteur-vitesse",
"s": "vitesse-couple",
"q": "Le même réducteur (\\(i = 50\\)) est entraîné à 3000 tr/min. La sortie tourne à :",
"o": [
"60 tr/min",
"150 000 tr/min",
"48 tr/min",
"2 950 tr/min"
],
"c": [
"\\[n_s = \\frac{n_e}{i}\\]",
"\\[n_s = \\frac{3000}{50}\\]",
"\\[n_s = 60\\ \\text{tr/min}\\]",
"Le rendement ne change pas la vitesse : 48 tr/min applique η par erreur."
],
"calc": true
},
{
"id": "axe-rigidite",
"s": "rigidite-jeu",
"q": "Un couple de 20 N·m tord un axe de 0,5°. Sa rigidité torsionnelle vaut :",
"o": [
"2 292 N·m/rad",
"40 N·m/rad",
"0,000 44 N·m/rad",
"229 N·m/rad"
],
"c": [
"\\[k_\\theta = \\frac{C}{\\theta} \\quad \\text{avec } \\theta \\text{ en radians}\\]",
"\\[\\theta = 0{,}5 \\times \\frac{\\pi}{180} \\approx 8{,}727 \\times 10^{-3}\\ \\text{rad}\\]",
"\\[k_\\theta = \\frac{20}{8{,}727 \\times 10^{-3}} \\approx 2\\,292\\ \\text{N}\\cdot\\text{m/rad}\\]",
"Piège : 40 N·m/rad divise par des degrés."
],
"calc": true
},
{
"id": "axe-jeu",
"s": "rigidite-jeu",
"q": "Un bras de 0,6 m a un jeu angulaire de 0,1°. Le déplacement en bout de bras vaut :",
"o": [
"1,05 mm",
"60 mm",
"0,105 mm",
"6 mm"
],
"c": [
"\\[\\Delta x \\simeq L\\,\\Delta\\theta \\quad \\text{avec } \\Delta\\theta \\text{ en radians}\\]",
"\\[\\Delta\\theta = 0{,}1 \\times \\frac{\\pi}{180} \\approx 1{,}745 \\times 10^{-3}\\ \\text{rad}\\]",
"\\[\\Delta x \\simeq 0{,}6 \\times 1{,}745 \\times 10^{-3} \\approx 1{,}05 \\times 10^{-3}\\ \\text{m} = 1{,}05\\ \\text{mm}\\]",
"Piège : 60 mm multiplie par 0,1 sans convertir les degrés."
],
"calc": true
},
{
"id": "axe-jeu-inverse",
"s": "rigidite-jeu",
"q": "Un bras de 0,5 m ne doit pas dévier de plus de 0,5 mm en bout. Le jeu angulaire maximal est :",
"o": [
"0,057°",
"0,001°",
"1°",
"0,57°"
],
"c": [
"\\[\\Delta\\theta \\simeq \\frac{\\Delta x}{L}\\]",
"\\[\\Delta\\theta \\simeq \\frac{0{,}0005}{0{,}5} = 0{,}001\\ \\text{rad}\\]",
"\\[\\Delta\\theta = 0{,}001 \\times \\frac{180}{\\pi} \\approx 0{,}057°\\]",
"Piège : 0,001 est en radians, pas en degrés."
],
"calc": true
},
{
"id": "axe-chaine",
"s": "chaine-nomenclature",
"q": "La chaîne fonctionnelle simplifiée d'un axe robotique est :",
"o": [
"Moteur → Réduction → Transmission → Guidage → Bras / effecteur",
"Moteur → Guidage → Réduction → Transmission → Bras / effecteur",
"Réduction → Moteur → Transmission → Bras / effecteur → Guidage",
"Moteur → Transmission → Bras / effecteur → Réduction → Guidage"
],
"c": [
"Le moteur produit, la réduction adapte vitesse et couple, la transmission amène le mouvement, le guidage le contraint, le bras le porte jusqu'à l'effecteur."
],
"calc": false
},
{
"id": "axe-unite-k",
"s": "rigidite-jeu",
"q": "L'unité de la rigidité torsionnelle \\(k_\\theta\\) est :",
"o": [
"N·m/rad",
"N/mm",
"N·m",
"rad/N·m"
],
"c": [
"\\(k_\\theta = C/\\theta\\) : un couple (N·m) divisé par un angle (rad). N/mm est l'unité d'une raideur linéaire \\(k = F/\\delta\\)."
],
"calc": false
},
{
"id": "axe-biomedical",
"s": "contraintes-biomedicales",
"q": "Laquelle de ces exigences n'est pas citée par le cours comme contrainte du contexte biomédical ?",
"o": [
"Maximiser la vitesse de rotation",
"Limiter la masse mobile",
"Lubrifiants confinés",
"Pas de points de pincement"
],
"c": [
"Le cours cite : charge, rigidité, durée de vie, coût, puis masse mobile limitée, bruit, vibrations, points de pincement, nettoyage et maintenance faciles, lubrifiants confinés."
],
"calc": false
},
{
"id": "axe-performances",
"s": "chaine-nomenclature",
"q": "De quoi dépendent les performances d'un robot selon le cours ?",
"o": [
"De toute la chaîne mécanique : jeu, rigidité, frottement, rendement, déformations, alignement, tolérances",
"Seulement du moteur",
"Seulement du réducteur",
"Seulement de la commande"
],
"c": [
"Chaque maillon de la chaîne mécanique ajoute son jeu, sa souplesse et ses pertes."
],
"calc": false
},
{
"id": "vis-couple",
"s": "assemblage-visse",
"q": "Vis M8, précharge \\(F_0 = 5\\) kN, \\(K = 0{,}20\\). Le couple de serrage estimé vaut :",
"o": [
"8 N·m",
"8 000 N·m",
"0,8 N·m",
"40 N·m"
],
"c": [
"\\[T \\simeq K F_0 d \\quad (d \\text{ en mètres})\\]",
"\\[T \\simeq 0{,}20 \\times 5000 \\times 0{,}008\\]",
"\\[T \\simeq 8\\ \\text{N}\\cdot\\text{m}\\]",
"8 000 N·m garde d en mm, 40 N·m oublie K."
],
"calc": true
},
{
"id": "vis-precharge",
"s": "assemblage-visse",
"q": "Vis M10 serrée à \\(T = 10\\) N·m avec \\(K = 0{,}20\\). La précharge vaut :",
"o": [
"5 kN",
"0,02 kN",
"50 kN",
"0,5 kN"
],
"c": [
"\\[F_0 \\simeq \\frac{T}{K\\,d}\\]",
"\\[F_0 \\simeq \\frac{10}{0{,}20 \\times 0{,}010}\\]",
"\\[F_0 \\simeq 5\\,000\\ \\text{N} = 5\\ \\text{kN}\\]"
],
"calc": true
},
{
"id": "cle-ft",
"s": "clavettes-goupilles",
"q": "Un arbre de diamètre \\(d = 20\\) mm transmet \\(C = 10\\) N·m. La force tangentielle sur la clavette vaut :",
"o": [
"1 000 N",
"500 N",
"1 N",
"2 000 N"
],
"c": [
"\\[F_t = \\frac{2C}{d} \\quad (d \\text{ en mètres})\\]",
"\\[F_t = \\frac{2 \\times 10}{0{,}020}\\]",
"\\[F_t = 1\\,000\\ \\text{N}\\]",
"500 N oublie le 2 (le rayon est d/2). 1 N garde d en mm."
],
"calc": true
},
{
"id": "cle-tau",
"s": "clavettes-goupilles",
"q": "Clavette de largeur \\(b = 6\\) mm et de longueur utile \\(L = 25\\) mm, \\(F_t = 1\\,000\\) N. La contrainte moyenne de cisaillement vaut :",
"o": [
"6,67 MPa",
"166,7 MPa",
"40 MPa",
"0,15 MPa"
],
"c": [
"\\[\\tau \\simeq \\frac{F_t}{b\\,L} \\quad (\\text{N/mm}^2 = \\text{MPa})\\]",
"\\[\\tau \\simeq \\frac{1000}{6 \\times 25}\\]",
"\\[\\tau \\simeq 6{,}67\\ \\text{MPa}\\]"
],
"calc": true
},
{
"id": "cle-complet",
"s": "clavettes-goupilles",
"q": "\\(C = 15\\) N·m, \\(d = 25\\) mm, clavette \\(b = 8\\) mm, \\(L = 30\\) mm. La contrainte de cisaillement vaut :",
"o": [
"5 MPa",
"2,5 MPa",
"10 MPa",
"0,6 MPa"
],
"c": [
"\\[F_t = \\frac{2C}{d} = \\frac{2 \\times 15}{0{,}025} = 1\\,200\\ \\text{N}\\]",
"\\[\\tau \\simeq \\frac{F_t}{b\\,L} = \\frac{1200}{8 \\times 30}\\]",
"\\[\\tau \\simeq 5\\ \\text{MPa}\\]",
"2,5 MPa vient de \\(F_t = C/d\\), sans le 2."
],
"calc": true
},
{
"id": "cle-verif",
"s": "clavettes-goupilles",
"q": "Une clavette en acier C45 est calculée à \\(\\tau \\approx 250\\) MPa. Conclusion :",
"o": [
"Elle ne convient pas : la limite élastique en cisaillement du C45 est d'environ 200 MPa",
"Elle convient : le C45 résiste à 2 000 MPa",
"Elle convient : une clavette ne travaille pas en cisaillement",
"On ne peut rien conclure sans le couple de serrage"
],
"c": [
"Le cours donne environ 200 MPa pour la limite élastique en cisaillement du C45 : 250 MPa la dépasse. Le calcul complet vérifie aussi le matage, les dimensions normalisées, les concentrations de contraintes et le cycle de charge."
],
"calc": false
},
{
"id": "ressort-force",
"s": "ressorts",
"q": "Un ressort de raideur \\(k = 2\\) N/mm est comprimé de 15 mm. La force vaut :",
"o": [
"30 N",
"7,5 N",
"0,13 N",
"30 000 N"
],
"c": [
"\\[F = k\\,x\\]",
"\\[F = 2 \\times 15\\]",
"\\[F = 30\\ \\text{N}\\]"
],
"calc": true
},
{
"id": "ressort-raideur",
"s": "ressorts",
"q": "Pour une variation de force \\(\\Delta F = 24\\) N sur \\(\\Delta x = 8\\) mm, la raideur requise est :",
"o": [
"3 N/mm",
"0,33 N/mm",
"192 N/mm",
"16 N/mm"
],
"c": [
"\\[k = \\frac{\\Delta F}{\\Delta x}\\]",
"\\[k = \\frac{24}{8}\\]",
"\\[k = 3\\ \\text{N/mm}\\]"
],
"calc": true
},
{
"id": "liaison-positionner",
"s": "fonctions-liaison",
"q": "Pour un positionnement répétable entre deux pièces, le cours conseille :",
"o": [
"Des goupilles, des épaulements ou des centrages",
"Des vis seules",
"Une clavette",
"Un anneau élastique"
],
"c": [
"Serrer : vis.",
"Positionner : goupilles, épaulements, centrages.",
"Transmettre un couple : clavette, cannelures, moyeu de serrage."
],
"calc": false
},
{
"id": "liaison-couple",
"s": "fonctions-liaison",
"q": "Pour transmettre un couple entre un arbre et un moyeu, le cours cite :",
"o": [
"Une clavette, des cannelures ou un moyeu de serrage",
"Un anneau élastique",
"Une rondelle frein",
"Un épaulement"
],
"c": [
"L'anneau élastique maintient axialement, la rondelle frein empêche le desserrage, l'épaulement positionne."
],
"calc": false
},
{
"id": "vis-traction",
"s": "assemblage-visse",
"q": "Dans un assemblage vissé préchargé :",
"o": [
"La vis travaille en traction et les pièces serrées en compression",
"La vis travaille en compression et les pièces en traction",
"La vis et les pièces travaillent en cisaillement",
"La vis ne travaille pas tant qu'aucun effort extérieur n'agit"
],
"c": [
"Si la précharge est suffisante, les surfaces restent en contact et le frottement reprend une partie des efforts transversaux."
],
"calc": false
},
{
"id": "anneau-role",
"s": "clavettes-goupilles",
"q": "Le rôle principal d'un anneau élastique (circlip) est :",
"o": [
"Empêcher le déplacement axial d'une pièce, tout en restant démontable",
"Transmettre un couple",
"Créer une précharge",
"Positionner deux pièces avec précision"
],
"c": [
"Il est monté dans une gorge, sur un arbre (extérieur) ou dans un alésage (intérieur)."
],
"calc": false
},
{
"id": "goupille-cisaillement",
"s": "clavettes-goupilles",
"q": "Dans une liaison arbre-roue par goupille transversale, la goupille transmet le couple par :",
"o": [
"Cisaillement",
"Traction",
"Flexion du moyeu",
"Frottement seul"
],
"c": [
"La goupille traverse les deux pièces : le couple tend à la couper en deux sections. Elle contribue aussi au maintien axial."
],
"calc": false
},
{
"id": "vis-tendre",
"s": "assemblage-visse",
"q": "Dans un carter en aluminium ou imprimé en 3D démonté souvent, pour améliorer la tenue du filetage, on utilise :",
"o": [
"Un insert fileté métallique",
"Une vis plus longue seulement",
"Un coefficient K plus grand",
"Une goupille"
],
"c": [
"Dans un matériau tendre, le taraudage est le point faible. L'insert métallique améliore la tenue et la répétabilité du montage."
],
"calc": false
},
{
"id": "guid-raideur",
"s": "criteres-guidage",
"q": "Un effort de 500 N déplace un guidage de 0,02 mm. Sa raideur vaut :",
"o": [
"25 000 N/mm",
"10 N/mm",
"0,000 04 N/mm",
"2 500 N/mm"
],
"c": [
"\\[k = \\frac{F}{\\delta}\\]",
"\\[k = \\frac{500}{0{,}02}\\]",
"\\[k = 25\\,000\\ \\text{N/mm}\\]"
],
"calc": true
},
{
"id": "l10-billes",
"s": "choix-duree",
"q": "Roulement à billes : \\(C = 4\\) kN, \\(P = 1\\) kN. Sa durée nominale vaut :",
"o": [
"64 millions de tours",
"4 millions de tours",
"101,6 millions de tours",
"16 millions de tours"
],
"c": [
"\\[L_{10} = \\left(\\frac{C}{P}\\right)^p \\quad p = 3 \\text{ (billes)}\\]",
"\\[L_{10} = \\left(\\frac{4}{1}\\right)^3\\]",
"\\[L_{10} = 64 \\text{ millions de tours}\\]",
"101,6 utilise p = 10/3, réservé aux rouleaux."
],
"calc": true
},
{
"id": "l10-rouleaux",
"s": "choix-duree",
"q": "Roulement à rouleaux : \\(C = 20\\) kN, \\(P = 5\\) kN. Sa durée nominale vaut :",
"o": [
"101,6 millions de tours",
"64 millions de tours",
"4 millions de tours",
"13,3 millions de tours"
],
"c": [
"\\[L_{10} = \\left(\\frac{C}{P}\\right)^p \\quad p = \\frac{10}{3} \\text{ (rouleaux)}\\]",
"\\[L_{10} = 4^{10/3}\\]",
"\\[L_{10} \\approx 101{,}6 \\text{ millions de tours}\\]"
],
"calc": true
},
{
"id": "l10h",
"s": "choix-duree",
"q": "Un roulement a \\(L_{10} = 64\\) millions de tours et tourne à 500 tr/min. Sa durée en heures vaut :",
"o": [
"2 133 h",
"128 000 h",
"35,6 h",
"0,13 h"
],
"c": [
"\\[L_{10h} = \\frac{10^6}{60\\,n}\\left(\\frac{C}{P}\\right)^p = \\frac{L_{10} \\times 10^6}{60\\,n}\\]",
"\\[L_{10h} = \\frac{64 \\times 10^6}{60 \\times 500}\\]",
"\\[L_{10h} \\approx 2\\,133\\ \\text{h}\\]",
"128 000 est en minutes : il manque la division par 60."
],
"calc": true
},
{
"id": "l10h-complet",
"s": "choix-duree",
"q": "Roulement à billes : \\(C = 6\\) kN, \\(P = 2\\) kN, \\(n = 1000\\) tr/min. Durée en heures :",
"o": [
"450 h",
"27 h",
"0,05 h",
"27 000 h"
],
"c": [
"\\[L_{10} = \\left(\\frac{6}{2}\\right)^3 = 27 \\text{ millions de tours}\\]",
"\\[L_{10h} = \\frac{27 \\times 10^6}{60 \\times 1000}\\]",
"\\[L_{10h} = 450\\ \\text{h}\\]"
],
"calc": true
},
{
"id": "l10-double",
"s": "choix-duree",
"q": "Sur un roulement à billes, la charge équivalente P double. La durée \\(L_{10}\\) est :",
"o": [
"Divisée par 8",
"Divisée par 2",
"Divisée par 4",
"Inchangée"
],
"c": [
"\\[L_{10} = \\left(\\frac{C}{2P}\\right)^3 = \\frac{1}{8}\\left(\\frac{C}{P}\\right)^3\\]"
],
"calc": true
},
{
"id": "l10-fiabilite",
"s": "choix-duree",
"q": "La durée nominale \\(L_{10}\\) correspond à une fiabilité de :",
"o": [
"90 %",
"10 %",
"50 %",
"99 %"
],
"c": [
"Base statistique de 90 % de fiabilité, pour le modèle de base, dans des conditions de laboratoire parfaites. Les modèles avancés ajoutent la lubrification et la contamination."
],
"calc": false
},
{
"id": "roul-angle",
"s": "roulements",
"q": "Un roulement a un angle de contact de 60°. C'est :",
"o": [
"Une butée",
"Un roulement radial",
"Un roulement à aiguilles",
"Un roulement à rotule"
],
"c": [
"Angle de contact ≤ 45° : roulement radial. Au-delà : butée."
],
"calc": false
},
{
"id": "roul-cyl",
"s": "choix-duree",
"q": "Les roulements à rouleaux cylindriques supportent :",
"o": [
"Des charges radiales élevées mais aucune charge axiale",
"Des charges purement axiales",
"Des charges combinées dans les deux sens",
"Seulement de faibles charges"
],
"c": [
"Pour une charge combinée : roulement rigide à billes, à contact oblique, ou à rouleaux coniques."
],
"calc": false
},
{
"id": "roul-contact",
"s": "roulements",
"q": "Le contact d'une bille et celui d'un rouleau sur leur chemin sont :",
"o": [
"Elliptique pour la bille, rectangulaire pour le rouleau",
"Rectangulaire pour la bille, elliptique pour le rouleau",
"Ponctuel pour les deux",
"Surfacique pour les deux"
],
"c": [
"C'est ce qui distingue les deux familles de base : roulements à billes et roulements à rouleaux."
],
"calc": false
},
{
"id": "roul-rotule",
"s": "choix-duree",
"q": "Les paliers sont difficiles à aligner précisément. Quel roulement choisir ?",
"o": [
"À rotule (déversement admissible de 1,5° à 3° pour deux rangées de billes)",
"À aiguilles (déversement ≈ 0)",
"À contact oblique (déversement ≈ 0)",
"À rouleaux cylindriques (déversement 2')"
],
"c": [
"La rotule dans la bague extérieure tolère un défaut d'alignement."
],
"calc": false
},
{
"id": "roul-coniques",
"s": "choix-duree",
"q": "Les roulements à rouleaux coniques sont habituellement :",
"o": [
"Utilisés par paire et montés en opposition",
"Montés seuls, sans réglage",
"Réservés aux charges purement radiales",
"Conseillés pour les très grandes vitesses"
],
"c": [
"Ils supportent des charges radiales et axiales importantes, permettent de régler le jeu, mais ne conviennent pas aux grandes vitesses."
],
"calc": false
},
{
"id": "fixe-libre",
"s": "montage-precharge",
"q": "Le montage fixe-libre sert à :",
"o": [
"Positionner l'arbre axialement sans le sur-contraindre lors des dilatations",
"Supprimer tout frottement",
"Augmenter la vitesse maximale",
"Bloquer l'arbre aux deux paliers"
],
"c": [
"Le palier fixe positionne axialement, le palier libre laisse la dilatation se faire (une bague coulisse)."
],
"calc": false
},
{
"id": "precharge-effets",
"s": "montage-precharge",
"q": "Une précharge trop forte sur un roulement :",
"o": [
"Réduit sa durée de vie",
"Augmente le jeu",
"Diminue le frottement",
"Diminue la rigidité"
],
"c": [
"La précharge réduit le jeu et augmente la rigidité, mais augmente aussi les efforts internes, le frottement et l'échauffement."
],
"calc": false
},
{
"id": "lin-galets",
"s": "guidages-lineaires",
"q": "Quel guidage linéaire est le moins sensible aux blocages dus à une pollution externe, avec une vitesse de l'ordre de 10 m/s ?",
"o": [
"Le guidage à galets",
"La douille à billes",
"Le patin à recirculation",
"La bague lisse"
],
"c": [
"Douilles à billes : 2 à 5 m/s. Recirculation : 3 à 5 m/s. Galets : environ 10 m/s, contact ouvert qui accumule peu les impuretés."
],
"calc": false
},
{
"id": "lin-douille",
"s": "guidages-lineaires",
"q": "Quelle douille à billes permet de régler le jeu fonctionnel ?",
"o": [
"La douille à bague extérieure fendue",
"La douille massive",
"La douille ouverte",
"Aucune"
],
"c": [
"Massive : jeu d'environ 0,1 mm. Fendue : réglage du jeu. Ouverte : se fixe sur un rail supporté, contre la flexion des arbres longs."
],
"calc": false
},
{
"id": "lin-recirc",
"s": "guidages-lineaires",
"q": "L'écart de rectitude d'un guidage à recirculation est compris entre :",
"o": [
"3 et 20 µm par mètre",
"0,1 et 1 mm par mètre",
"3 et 5 m/s",
"150 et 250 µm par mètre"
],
"c": [
"Corps et rails en acier trempé et rectifié (HRC 60), vitesse 3 à 5 m/s, accélérations de 150 à 250 m/s²."
],
"calc": false
},
{
"id": "lin-bague",
"s": "guidages-lineaires",
"q": "Une bague en bronze fritté lubrifie grâce à :",
"o": [
"De l'huile dans ses micro-pores, qui se dilate et remonte avec la chaleur et le mouvement",
"Des pastilles de graphite incrustées",
"Une couche de PTFE",
"Un graisseur externe"
],
"c": [
"Polymère : PTFE qui se transfère sur l'axe. Inserts solides : graphite dans du bronze. Fritté : huile dans les pores."
],
"calc": false
},
{
"id": "arbre-couple",
"s": "arbres",
"q": "Un moteur de 1,5 kW tourne à 1450 tr/min. Le couple sur l'arbre vaut :",
"o": [
"9,88 N·m",
"1,03 N·m",
"62,1 N·m",
"0,0099 N·m"
],
"c": [
"\\[C = \\frac{60P}{2\\pi n} \\quad (P \\text{ en W})\\]",
"\\[C = \\frac{60 \\times 1500}{2\\pi \\times 1450}\\]",
"\\[C \\approx 9{,}88\\ \\text{N}\\cdot\\text{m}\\]",
"0,0099 laisse P en kW."
],
"calc": true
},
{
"id": "arbre-diametre",
"s": "arbres",
"q": "Un arbre plein transmet \\(M_t = 30\\) N·m. \\(R_{pg} = 50\\) N/mm². Le diamètre minimal vaut :",
"o": [
"14,5 mm",
"1,45 mm",
"55,3 mm",
"5,8 mm"
],
"c": [
"\\[d > \\sqrt[3]{\\frac{16\\,M_t}{\\pi\\,R_{pg}}} \\quad (M_t \\text{ en N·mm})\\]",
"\\[d > \\sqrt[3]{\\frac{16 \\times 30\\,000}{\\pi \\times 50}}\\]",
"\\[d > 14{,}5\\ \\text{mm}\\]",
"1,45 mm garde \\(M_t\\) en N·m. 55,3 mm prend une racine carrée."
],
"calc": true
},
{
"id": "eng-diametre",
"s": "engrenages-denture",
"q": "Roue de module \\(m = 2{,}5\\) mm et \\(Z = 32\\) dents. Son diamètre primitif vaut :",
"o": [
"80 mm",
"12,8 mm",
"34,5 mm",
"160 mm"
],
"c": [
"\\[d = m\\,Z\\]",
"\\[d = 2{,}5 \\times 32\\]",
"\\[d = 80\\ \\text{mm}\\]"
],
"calc": true
},
{
"id": "eng-entraxe",
"s": "rapports-trains",
"q": "Deux roues extérieures : \\(m = 2\\) mm, \\(Z_1 = 20\\), \\(Z_2 = 50\\). L'entraxe vaut :",
"o": [
"70 mm",
"140 mm",
"35 mm",
"30 mm"
],
"c": [
"\\[a = m\\,\\frac{Z_1 + Z_2}{2}\\]",
"\\[a = 2 \\times \\frac{20 + 50}{2}\\]",
"\\[a = 70\\ \\text{mm}\\]",
"140 mm oublie la division par 2."
],
"calc": true
},
{
"id": "eng-vitesse",
"s": "rapports-trains",
"q": "Pignon \\(Z_1 = 20\\) à 1200 tr/min, roue \\(Z_2 = 60\\). La roue tourne à :",
"o": [
"400 tr/min",
"3 600 tr/min",
"1 200 tr/min",
"240 tr/min"
],
"c": [
"\\[i_{12} = \\frac{n_2}{n_1} = \\frac{Z_1}{Z_2}\\]",
"\\[n_2 = 1200 \\times \\frac{20}{60}\\]",
"\\[n_2 = 400\\ \\text{tr/min}\\]"
],
"calc": true
},
{
"id": "eng-train",
"s": "rapports-trains",
"q": "Un train à deux étages a des rapports \\(1/4\\) puis \\(1/5\\) (sortie sur entrée). L'entrée tourne à 3000 tr/min. La sortie tourne à :",
"o": [
"150 tr/min",
"1 350 tr/min",
"750 tr/min",
"600 tr/min"
],
"c": [
"\\[i_{tot} = \\prod_{k=1}^{N} i_k = \\frac{1}{4} \\times \\frac{1}{5} = \\frac{1}{20}\\]",
"\\[n_s = 3000 \\times \\frac{1}{20}\\]",
"\\[n_s = 150\\ \\text{tr/min}\\]",
"1 350 tr/min additionne les rapports : ils se multiplient."
],
"calc": true
},
{
"id": "eng-rendement",
"s": "rapports-trains",
"q": "Un train de 3 étages a un rendement de 0,95 par étage. Le rendement total vaut :",
"o": [
"0,857",
"2,85",
"0,85",
"0,95"
],
"c": [
"\\[\\eta_{tot} = \\prod_{k=1}^{N} \\eta_k\\]",
"\\[\\eta_{tot} = 0{,}95^3\\]",
"\\[\\eta_{tot} \\approx 0{,}857\\]"
],
"calc": true
},
{
"id": "eng-couple",
"s": "rapports-trains",
"q": "Moteur \\(C_m = 0{,}2\\) N·m, \\(i_{tot} = \\omega_e/\\omega_s = 36\\), \\(\\eta_{tot} = 0{,}9\\). Le couple de sortie vaut :",
"o": [
"6,48 N·m",
"7,2 N·m",
"0,005 N·m",
"8 N·m"
],
"c": [
"\\[C_s \\simeq C_m\\, i_{tot}\\, \\eta_{tot}\\]",
"\\[C_s \\simeq 0{,}2 \\times 36 \\times 0{,}9\\]",
"\\[C_s \\simeq 6{,}48\\ \\text{N}\\cdot\\text{m}\\]"
],
"calc": true
},
{
"id": "eng-module",
"s": "engrenages-denture",
"q": "Première approximation du module : \\(F_t = 900\\) N, \\(k = 10\\), \\(Rp_e = 100\\) MPa. Le module vaut :",
"o": [
"2,22 mm",
"0,95 mm",
"2,11 mm",
"7,02 mm"
],
"c": [
"\\[m = 2{,}34\\sqrt{\\frac{F_t}{k \\cdot Rp_e}}\\]",
"\\[m = 2{,}34\\sqrt{\\frac{900}{10 \\times 100}} = 2{,}34 \\times 0{,}949\\]",
"\\[m \\approx 2{,}22\\ \\text{mm}\\]",
"0,95 mm oublie le facteur 2,34. 2,11 mm oublie la racine. On prend ensuite le module normalisé au-dessus."
],
"calc": true
},
{
"id": "eng-vis",
"s": "engrenages-denture",
"q": "Grand rapport de réduction entre deux arbres non concourants et perpendiculaires, système souvent irréversible :",
"o": [
"Roue et vis sans fin",
"Engrenage conique",
"Denture hélicoïdale",
"Crémaillère"
],
"c": [
"Coniques : arbres qui se croisent (concourants). Hélicoïdale : axes parallèles, progressive et silencieuse."
],
"calc": false
},
{
"id": "eng-helico",
"s": "engrenages-denture",
"q": "Par rapport à la denture droite, la denture hélicoïdale :",
"o": [
"Fonctionne de façon plus progressive et silencieuse",
"Relie des arbres perpendiculaires",
"Est irréversible",
"Transforme la rotation en translation"
],
"c": [
"Les dents sont inclinées par rapport à l'axe : elles entrent en prise progressivement."
],
"calc": false
},
{
"id": "eng-cremaillere",
"s": "engrenages-denture",
"q": "Une crémaillère engrenée avec un pignon :",
"o": [
"Transforme la rotation du pignon en déplacement rectiligne, ou inversement",
"Réduit la vitesse entre deux arbres parallèles",
"A ses dents sur sa face intérieure",
"Relie deux arbres concourants"
],
"c": [
"La couronne, elle, a ses dents sur sa face intérieure."
],
"calc": false
},
{
"id": "cour-vitesse",
"s": "courroies-chaines",
"q": "Courroie synchrone : poulie motrice \\(Z_1 = 20\\) à 1000 tr/min, poulie menée \\(Z_2 = 50\\). La poulie menée tourne à :",
"o": [
"400 tr/min",
"2 500 tr/min",
"1 000 tr/min",
"600 tr/min"
],
"c": [
"\\[i = \\frac{Z_2}{Z_1} = \\frac{50}{20} = 2{,}5\\]",
"\\[n_2 = \\frac{n_1}{i} = \\frac{1000}{2{,}5}\\]",
"\\[n_2 = 400\\ \\text{tr/min}\\]"
],
"calc": true
},
{
"id": "cour-dp",
"s": "courroies-chaines",
"q": "Poulie de 40 dents pour une courroie de pas \\(p = 5\\) mm. Son diamètre primitif vaut :",
"o": [
"63,7 mm",
"200 mm",
"628 mm",
"31,8 mm"
],
"c": [
"\\[d_p = \\frac{Z\\,p}{\\pi}\\]",
"\\[d_p = \\frac{40 \\times 5}{\\pi}\\]",
"\\[d_p \\approx 63{,}7\\ \\text{mm}\\]",
"200 mm est le périmètre primitif \\(Z p\\), pas le diamètre."
],
"calc": true
},
{
"id": "cour-longueur",
"s": "courroies-chaines",
"q": "\\(d_{p1} = 30\\) mm, \\(d_{p2} = 90\\) mm, entraxe \\(E = 150\\) mm. La longueur primitive vaut :",
"o": [
"494,5 mm",
"488,5 mm",
"344,5 mm",
"683,0 mm"
],
"c": [
"\\[L \\simeq 2E + \\frac{\\pi}{2}(d_{p1} + d_{p2}) + \\frac{(d_{p2} - d_{p1})^2}{4E}\\]",
"\\[L \\simeq 300 + \\frac{\\pi}{2} \\times 120 + \\frac{60^2}{600} = 300 + 188{,}5 + 6\\]",
"\\[L \\approx 494{,}5\\ \\text{mm}\\]",
"488,5 oublie le dernier terme, 683,0 met π au lieu de π/2, 344,5 prend E au lieu de 2E."
],
"calc": true
},
{
"id": "cour-dents",
"s": "courroies-chaines",
"q": "Une courroie de pas 5 mm a une longueur primitive de 600 mm. Elle a :",
"o": [
"120 dents",
"3 000 dents",
"377 dents",
"38 dents"
],
"c": [
"\\[N = \\frac{L}{p}\\]",
"\\[N = \\frac{600}{5}\\]",
"\\[N = 120 \\text{ dents}\\]"
],
"calc": true
},
{
"id": "cour-profil",
"s": "courroies-chaines",
"q": "Quel profil de courroie synchrone offre un jeu nul, du silence et de la vitesse (effecteurs, imprimantes 3D) ?",
"o": [
"Curviligne modifié (GT / STD)",
"Trapézoïdal (AT)",
"Curviligne (HTD)",
"Courroie plate"
],
"c": [
"AT : rigidité de la dent, précision. HTD : capacité de couple maximale (axes 1 et 2 de bras lourds)."
],
"calc": false
},
{
"id": "chaine-medical",
"s": "courroies-chaines",
"q": "Pourquoi les chaînes ne sont-elles pas utilisées à proximité directe du patient ?",
"o": [
"Hygiène (lubrification par graisse ou huile) et bruit",
"Elles glissent",
"Elles ne supportent pas les efforts élevés",
"Elles ne transmettent pas la rotation"
],
"c": [
"Une chaîne transmet sans glissement et supporte des efforts très élevés. Elle sert au levage lourd, au convoyage, dans les châssis."
],
"calc": false
},
{
"id": "accoupl-rigide",
"s": "courroies-chaines",
"q": "Un accouplement trop rigide avec des axes mal alignés :",
"o": [
"Charge inutilement les paliers de rotation",
"Diminue la vitesse de sortie",
"Augmente le rendement",
"Supprime le désalignement"
],
"c": [
"Un accouplement compense, selon son type, un désalignement radial, axial ou angulaire."
],
"calc": false
},
{
"id": "red-role",
"s": "reducteurs",
"q": "Le rôle d'un réducteur associé à un moteur est de :",
"o": [
"Diminuer la vitesse de sortie et augmenter le couple",
"Augmenter la vitesse et le couple",
"Augmenter la puissance",
"Diminuer le couple pour protéger la charge"
],
"c": [
"Le moteur tourne vite avec un couple faible. Le réducteur divise la vitesse et multiplie le couple, moins les pertes."
],
"calc": false
},
{
"id": "red-planetaire",
"s": "reducteurs",
"q": "Moteur 0,5 N·m, réducteur planétaire à 2 étages de rapport \\(i = 20\\) et de rendement 0,92. Le couple de sortie vaut :",
"o": [
"9,2 N·m",
"10 N·m",
"0,023 N·m",
"10,9 N·m"
],
"c": [
"\\[C_s \\simeq C_m\\, i\\, \\eta\\]",
"\\[C_s \\simeq 0{,}5 \\times 20 \\times 0{,}92\\]",
"\\[C_s \\simeq 9{,}2\\ \\text{N}\\cdot\\text{m}\\]",
"10,9 N·m divise par η au lieu de multiplier."
],
"calc": true
},
{
"id": "red-harmonique",
"s": "reducteurs",
"q": "Jeu angulaire quasi nul, ultra-compact, coaxial, idéal pour la robotique de précision :",
"o": [
"Le réducteur harmonique",
"La roue et vis sans fin",
"Le couple conique",
"Les engrenages cylindriques à 3 étages"
],
"c": [
"Réducteur harmonique : rapport de 30 à 320 en un étage, rendement de 70 à 85 %."
],
"calc": false
},
{
"id": "red-vis",
"s": "reducteurs",
"q": "Le rendement moyen d'un réducteur à roue et vis sans fin à un étage est de :",
"o": [
"50 à 90 %",
"97 à 98 %",
"95 à 97 %",
"10 à 20 %"
],
"c": [
"97 à 98 % : engrenages cylindriques à un étage. 95 à 97 % : planétaire à un étage."
],
"calc": false
},
{
"id": "red-cyl",
"s": "reducteurs",
"q": "La plage de rapport typique d'un réducteur à engrenages cylindriques à un étage est :",
"o": [
"1,2 à 6",
"30 à 320",
"5 à 100",
"100 à 1 000"
],
"c": [
"2 étages : 5 à 40. 3 étages : 30 à 250 et plus."
],
"calc": false
},
{
"id": "red-roles",
"s": "reducteurs",
"q": "Pour qu'un train planétaire transmette de la puissance :",
"o": [
"Un élément est bloqué, un deuxième reçoit la rotation (entrée), le troisième est la sortie",
"Les trois éléments tournent librement",
"Deux éléments sont bloqués",
"La couronne doit toujours être l'entrée"
],
"c": [
"Les trois éléments : planétaire, satellites et porte-satellites, couronne."
],
"calc": false
},
{
"id": "red-onde",
"s": "reducteurs",
"q": "Le réducteur harmonique fonctionne grâce à :",
"o": [
"Une différence du nombre de dents entre la couronne flexible et la couronne rigide",
"Des satellites qui roulent dans une couronne",
"Une vis qui entraîne une roue",
"Une courroie crantée"
],
"c": [
"Trois composants : générateur d'ondes, couronne flexible (flexspline), couronne rigide (circular spline)."
],
"calc": false
}
];
