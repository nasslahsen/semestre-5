# Semestre 5 : plateforme d'étude, méthode de construction des modules

Lire ce fichier en entier avant toute tâche dans ce dépôt. Il décrit la plateforme, le style pédagogique retenu
et la méthode complète pour construire un module à partir des PDF de cours. La demande type est :
« construis le module X » après avoir déposé les PDF dans `modules/<id>/sources/`.

Site publié : https://nasslahsen.github.io/semestre-5/ (dépôt `nasslahsen/semestre-5`).
Utilisation : uniquement sur iPad, en paysage, au doigt et parfois à l'Apple Pencil. Pas de version téléphone.

## 1. Structure

```
index.html                 tableau de bord : une carte par module, bandeau « Reprendre », lien « Mon suivi »
suivi.html                 Mon suivi : progression par module et chapitre, questions à revoir, documents reçus
registre.js                registre central : modules, sous-modules, couleurs, statut
commun/                    système de design partagé (ne pas copier dans les modules)
  css/jeu.css              écran de niveau (et styles des nœuds repris par la carte)
  css/chapitres.css        carte des chapitres d'un module
  css/cours.css            pages de cours et pages de chapitre (sections, blocs « Jouer », fenêtre d'exercice)
  css/barre.css            barre du site (retour d'un cran : la carte du module, ou le semestre depuis la carte ; « Accueil » vers le tableau de bord, partout où le retour n'y mène pas ; nom du module vers sa carte)
  css/tableau.css          tableau de bord
  js/plateforme.js         chemins, couleur du module, progression (localStorage « s5-progres »), chapitres, reprise
  js/chapitres.js          carte d'un module : un nœud par chapitre, choix Cours / TD / Préparer l'examen
  js/arbre.js, css/arbre.css   arbre d'un module (parties, chapitres, notions qui ouvrent le cours, à retenir, cartes), données `arbre` de module.js
  js/section.js            page de chapitre : indicateur « 2 / 4 », sections lues, un bloc « Jouer » par section, fin de chapitre
  js/nav.js                anciennes pages de cours isolées : ancres des sections (repris par les pages de chapitre)
  js/lib.js                figures des pages de cours (RM) : calculs, SVG 2D/3D, curseurs, étapes, mise en page sur un écran
  js/tableau.js            tableau de bord
  js/suivi.js, css/suivi.css   page « Mon suivi »
  jeu/moteur.js            moteur des niveaux : étapes, retours, étoiles, « Revoir dans le cours », écran de fin ;
                           mode « cadre » quand l'exercice s'ouvre par-dessus une page de chapitre
  jeu/dessin.js, outils.js dessins des niveaux (D) et outils (E)
  vendor/katex/            KaTeX 0.16.11, servi localement
  vendor/three/            three.js r149 (UMD), servi localement : vues 3D des éléments mécaniques (modules/robotique/meca/3d.js,
                           M3D : pièces, coupe, éclaté, rotation au doigt, toucher une pièce pour la nommer ; repris par outils/regrouper.js)
modules/<id>/              un dossier par module actif
  module.js                documents reçus, chapitres (avec `ligne`), niveaux, sections, pages de cours
  index.html               carte des chapitres d'un sous-module (index.html?sm=<sous-module>), espace TD (&vue=td)
  examen.html              « Préparer l'examen » (examen.html?sm=…), une par module, dans le choix « Cours / TD » de chaque carte :
                           en haut ce que le professeur a annoncé (écrit à la main, s'il y en a), puis « Chapitre par chapitre »
                           (commun/js/examen.js : version courte, révision, défi final), puis les « Vidéos à chercher » de chaque
                           chapitre de cours (demandé par l'utilisatrice) : `videos` de module.js ({ chapitre: [[sujet, chaîne,
                           recherche YouTube]] }), sinon la section « Vidéos à chercher » de sa version courte ; vérifié par static-check
  podcasts.html            « Podcasts » (demandé par l'utilisatrice) : tous les podcasts du module sur une page, cours après cours,
                           dans le choix « Cours / TD / Préparer l'examen / Podcasts » de la carte quand le module en a ; seule page
                           pensée aussi pour le téléphone ; reprise d'écoute partagée avec la page du chapitre, un seul épisode à la
                           fois, le suivant enchaîné, titre sur l'écran verrouillé (commun/js/podcasts.js, css/podcasts.css)
  vue-ensemble.html        vue d'ensemble : l'arbre du module en plein écran, cartes de révision (lien sur la page d'examen ;
                           pas un chapitre, ne compte pas dans la progression)
  chapitres/chapitre-<n>.html   une grande page par chapitre (générée, voir outils/regrouper.js)
  jouer.html               écran de niveau (jouer.html#<niveau>, jouer.html?cadre=1#<niveau> dans la fenêtre)
  niveaux/<niveau>.js      un fichier par niveau
  cours/<page>.html        une page de cours par notion : la source des pages de chapitre
  figures/<page>.js        les figures interactives d'une page de cours
  images/                  photos réelles : du cours ou sous licence libre (voir section 8)
  court/chapitre-<n>.html  version courte d'un chapitre (demandée par l'utilisatrice) : l'essentiel sans chiffres de marché ni
                           historique détaillé, schémas repris, puis 6 à 10 questions d'examen à réponse cachée ; `court: [ids]`
                           de module.js ajoute l'accès « Version courte » sous le titre de la page du chapitre
  questions.js             « Teste-toi » (demandé par l'utilisatrice) : en fin de page de chapitre, une grande section repliée avec
                           toutes les questions du chapitre, chaque réponse cachée derrière « Voir la réponse » ; `questions: true`
                           de module.js, QUESTIONS[<chapitre>] = [[question, [ligne de réponse, …]]], tout tiré des pages de cours
  audio/                   podcasts des chapitres (m4a, AAC mono 64 kb/s) : `podcasts[<chapitre>]` de module.js, lecteur sous le titre
  liens-cours.js           pour chaque étape de chaque niveau, la section du cours qui l'explique (généré)
  sources/                 PDF du cours (jamais commités ni publiés, voir .gitignore)
modules/_modele/           modèle à copier pour un nouveau module (non publié)
outils/regrouper.js        assemble les pages de cours d'un chapitre en une page de chapitre
jouer.html, cours.html, concepts/   redirections des anciennes adresses du site de robotique
tests/math.test.js         calculs et réponses attendues de chaque niveau
tests/static-check.js      registre, module.js, fichiers, équations, liens, règles d'écriture
tests/navigateur/          tests dans Chromium : niveaux joués, pages, chapitres et liens, figures sur un écran
```

Le tableau de bord, les cartes et les pages de chapitre sont générés à partir de `registre.js` et des `module.js`.
Aucune liste n'est écrite ailleurs.

### Structure d'un module : une carte, puis une grande page par chapitre

Le but : peu de choses à toucher. On lit en faisant défiler, on joue si on veut, on ne change de page qu'au
chapitre suivant.

- **La carte** (`index.html`, `commun/js/chapitres.js`) : un nœud rond par chapitre, dans l'ordre, reliés par un
  chemin ; sous le titre de chaque chapitre, sa `ligne` (60 caractères au plus). L'en-tête est le même sur toutes les cartes
  (demandé par l'utilisatrice) : le choix du sous-module (s'il y en a plusieurs) et « Cours / TD / Préparer l'examen » (plus « Podcasts » quand le
  module en a), sur une ligne, ou sur deux, alignés à droite, quand ils n'y tiennent pas ; puis le titre seul. Pas de bouton « Reprendre » ni « Commencer » sur la carte : on touche le chapitre conseillé (en bleu) ; « Reprendre »
  reste sur le tableau de bord. Rien d'autre ne s'ajoute à l'en-tête. Chapitre fait en vert, chapitre
  conseillé en bleu ; rien n'est verrouillé. Un sous-module par carte (choix discret en haut quand il y en a plusieurs).
  Un sous-module est un cours à part entière (son professeur, ses documents) : ses chapitres sont numérotés à partir
  de 1 (ou de 0 s'il commence par « Les bases ») partout où un numéro s'affiche (`PLATEFORME.numero`), même si leurs
  `id` dans `module.js` suivent ceux du sous-module précédent.
- **Les TD ont leur propre espace** : un chapitre de TD porte `td: true` et son numéro affiché (`numero: "TD 1"`)
  dans `chapitres` ; ses titres (chapitre, sections, niveaux) ne répètent pas « TD 1 : », déjà affiché sur la carte et la page. Il n'est pas sur le chemin du cours : la carte a un choix discret « Cours / TD » (`index.html?sm=…&vue=td`),
  l'espace TD montre les séries reçues (ou dit qu'aucune n'est reçue), et « Chapitre suivant » reste dans le même espace
  (`PLATEFORME.chapitresDe(mid, sm, "cours" | "td")`). La page du TD dit où chercher chaque réponse dans le cours et
  signale ce que le cours reçu ne couvre pas ; ses sections comptent dans la progression comme les autres.
  Un corrigé de TD est une page `cours/<td>-corrige.html`, dans la dernière section du TD (`<id>-corrige`) : un titre
  par exercice, la correction cachée dans `<details class="corrige"><summary>Voir la correction</summary>…</details>`,
  et ce qui attend une partie du cours pas encore reçue, signalé. Les exercices du TD restent dans la section d'avant.
  **Correction complète, comme un cours** (demandée par l'utilisatrice, modèle : TD 1 semelle d'`embarques`) : le TD tient sur la
  page du chapitre, une section par partie du sujet (`cours/td1.html`, `td1-banc.html`…, chacune avec son niveau du même id) ;
  d'abord le sujet expliqué (mise en situation, chaîne, données), puis pour chaque question « On te demande. », « Ce qu'il faut
  savoir. » (le rappel utile, sur la page, sans renvoi vers un autre chapitre), « Réponse. » visible, et un schéma interactif quand
  il aide (`figures/td1-visuels.js`) ; « À retenir » à la fin. Ce que l'extrait reçu ne donne pas reste signalé.
- **Les labs ont aussi leur propre espace** : un chapitre de lab porte `lab: true` et `numero: "Lab 1"`. La carte ajoute
  alors « Labs » au choix « Cours / TD » (`&vue=lab`) ; un cours qui a des labs et aucun TD n'a pas d'onglet « TD » (les labs
  en tiennent lieu, demandé par l'utilisatrice). Une page de lab (`cours/<page>.html`, dans une section comme les
  autres) n'a pas la structure d'une notion : des étapes `<div class="etape-lab"><h2>Étape 1 : …</h2> … </div>`, avec
  le code à copier dans `<pre class="code" data-titre="…"><code>…</code></pre>` (le `<` échappé ; bouton « Copier »
  ajouté par `PLATEFORME.boutonsCopier`), ce qu'on doit voir (`<p class="attendu">`), les pièges (`<p class="attention">`).
  Sur la page de chapitre, chaque étape a un bouton « J'ai fait cette étape » ; une partie de lab est faite quand
  toutes ses étapes sont cochées (`PLATEFORME.cocherLab`, `etapesLab`). Le code vient du cours, en entier, assemblé si
  les diapositives le découpent ; jamais de vraie clé ni de vrai mot de passe (`TA_CLE_WRITE`, `TON_WIFI`) ; toute
  correction du code du cours est dite sur la page.
- **La page de chapitre** (`chapitres/chapitre-<n>.html`) : tout le cours du chapitre sur une seule page à faire
  défiler, découpé en 3 à 5 **sections** (moins seulement si le chapitre a moins de pages de cours). Chaque section
  regroupe une ou plusieurs notions (`sections` dans `module.js`) ; chaque notion garde intacte sa page de cours
  (intuition, figures, formalisation, exemple, formules clés). Un indicateur discret « 2 / 4 » dans la barre suit
  le défilement ; une section est lue quand sa fin passe à l'écran.
- **Blocs « Jouer »** : un seul bloc discret à la fin de chaque section qui a des exercices. Son bouton enchaîne les
  niveaux des notions de la section, en commençant par le premier pas fait, par-dessus la page (fenêtre,
  `jouer.html?cadre=1&suite=b,c#a`) : à la fin d'un niveau, « Exercice suivant » ouvre le suivant, « Revenir au cours »
  referme la fenêtre au même endroit. Jouer reste facultatif. Les niveaux de TD sans page vont dans le bloc de la dernière section.
- **Fin du chapitre** : un seul bloc pour la révision puis le boss (facultatifs), puis « Chapitre suivant » (ou « Retour à la carte »).
- Les exercices ne testent que ce que la notion juste avant explique, avec la même notation et les mêmes figures ;
  les exemples de la page n'utilisent pas les nombres exacts des questions.
- Après une erreur ou une réponse vue, « Revoir dans le cours » ouvre la page de chapitre à la section ou au passage
  qui l'explique (`liens-cours.js`, `#<ancre>` ou `#<ancre>~<bloc>`, ancres calculées par `PLATEFORME.ancre`).

**Cours de langue (anglais)** : le sous-module porte `lang: "en"` et `titreEn` dans `registre.js` ; tout y est en anglais,
interface comprise (carte, page de chapitre, écran de niveau : `PLATEFORME.t`, `reglerLangue`, dictionnaire `EN` de
`plateforme.js`), pages de cours en `<html lang="en">`. Son `module.js` porte `pagesLibres: true` : les pages de cours suivent
leur propre plan (key points, useful language, exam tips…), sans la structure Intuition / Formalisation / Formules clés ni
figure obligatoire. Un module n'a pas à ressembler aux autres : sa forme suit sa matière. Les niveaux sont construits par
`ANG.niveau` (`modules/langues/anglais.js`) à partir de données.

Les pages de chapitre sont **générées** : on écrit et on corrige toujours `cours/<page>.html` et
`figures/<page>.js`, puis on lance `node outils/regrouper.js <id>` (ou `--tous`). `tests/static-check.js` vérifie que
chaque page de chapitre est identique à ce que produit le générateur.

Chaque page d'un module porte `<html lang="fr" data-module="<id>">` et charge dans le `<head>` :
`registre.js`, `commun/js/plateforme.js`, puis `module.js`. La couleur du module est appliquée avant l'affichage.

## 2. Registre et couleurs

Chaque module du registre a : `id`, `titre`, `statut` (`actif` ou `a-venir`), `couleur` (forte : accents, barres,
bandeaux, boutons), `clair` (étiquettes des sous-modules), `texte` (même teinte assombrie pour le petit texte
sur fond blanc, contraste au moins 4,5), `sousModules` (`id`, `titre`, éventuellement `statut: "a-venir"`).
Couleurs : celles du schéma Notion de l'utilisatrice, déjà saisies. Ne jamais en inventer d'autres.

Seule la couleur d'accent change d'un module à l'autre : `--jeu`, `--jeu-pale`, `--jeu-texte` en CSS,
`PLATEFORME.couleur()`, `PLATEFORME.clair()`, `PLATEFORME.teinte(alpha)` en JavaScript (`D.C.jeu`, `RM.C.acc`).
Ne jamais écrire une couleur d'accent en dur dans un niveau ou une figure.

## 3. Progression

Lire ne suffit pas. Le tableau de bord compte les sections **faites** (`PLATEFORME.sectionFaite`) : une section est
faite quand les niveaux de ses notions sont réussis (terminés, donc au moins une question trouvée seule) ; une section
sans exercices est faite quand elle est lue (`PLATEFORME.marquerSection`, qui sert aussi à « Reprendre »). Un chapitre
est « fait » (vert sur la carte) quand toutes ses sections sont faites ; la révision et le boss restent en plus.
Un niveau est fait quand ses défis sont finis
(écran de résultats), avec 1 à 3 étoiles (3 sans erreur, 2 avec une ou deux, 1 sinon ; la meilleure est gardée).
Chaque question a aussi « Voir la réponse » et « Passer » (ajoutés par le moteur). Une question passée ou dont la
réponse a été vue ne compte pas comme trouvée : le niveau se termine quand même, avec au plus 1 étoile (aucune, et
non marqué terminé, si rien n'a été trouvé seul), et l'écran de fin liste ces questions avec « Réessayer ».
« Reprendre » (tableau de bord) rouvre la dernière position notée dans une page de chapitre
(`PLATEFORME.noterPlan`, `reprendre`), ou le premier chapitre pas fait. Tout passe par `PLATEFORME` (`chapitresDe`,
`chapitre`, `marquer`, `marquerSection`, `compte`, `reprendre`, `continuer`, `effacer`). La progression déjà
enregistrée est toujours gardée.

À la fin de chaque niveau, le moteur note le dernier passage (`PLATEFORME.noterEssai`) : les étapes avec erreurs,
réponse vue ou passées. La page « Mon suivi » (`suivi.html`) en fait la liste « À revoir », avec « Revoir le cours »
et « Rejouer ». Elle montre aussi la progression de chaque module, chapitre par chapitre, et les documents reçus.

## 4. Construire un module à partir des PDF

1. **Lire tous les PDF** de `modules/<id>/sources/` en entier (pages, formules, exemples, exercices, notations).
   Noter la notation exacte du professeur, les exemples numériques et les exercices corrigés : ils deviennent
   des défis. Rien d'autre ne sert de source, sauf des références réelles et précises.
   Noter chaque document reçu dans `module.js`, `documents.recus` (`{ sousModule, titre, couvre }`, le titre exact du
   document, jamais le fichier), et ce qui manque ou n'a que son titre dans `documents.manque` : la page « Mon suivi »
   montre ce qui a été envoyé et ce qui ne l'a pas été (un sous-module sans document y est « à envoyer »).
   Si l'utilisatrice donne le programme officiel du module, le noter dans `module.js`, `programme`
   (`{ sousModule, sujet, chapitres: [ids], recu, note }`, ou `{ projet: true, sujet }`) : « Mon suivi » montre pour
   chaque sujet s'il est sur le site, reçu mais pas encore construit, ou pas encore reçu. Le tenir à jour à chaque module construit.
2. **Plan** : découper en chapitres, rattacher chaque chapitre à un sous-module du registre. Si l'appartenance d'une
   partie à un sous-module n'est pas claire, demander. Ajouter un chapitre 0 « Les bases » quand le module
   suppose des prérequis (mathématiques, physique) que le cours ne rappelle pas ; il a lui aussi une page de cours
   par notion, pour garder le rythme Cours → Exercices.
   Présenter ce plan à l'utilisatrice avant d'écrire, sauf si elle a dit de tout faire d'un coup.
3. **Créer le dossier** : copier `modules/_modele/` en `modules/<id>/`, remplacer `_modele` par `<id>`
   (dans `module.js` et `data-module` de chaque page), supprimer les exemples, passer le module en
   `statut: "actif"` dans `registre.js`.
4. **Écrire les niveaux** (section 5), un fichier `niveaux/<niveau>.js` par notion, puis pour chaque chapitre
   un niveau de révision (`revision: true`) et un boss (`boss: true`). Les ajouter dans `module.js` avec `pret: true`.
5. **Écrire les pages de cours** (section 6), une par notion, avec `cours: true` sur le niveau du même id
   (seuls les exercices de TD peuvent ne pas avoir de page). Dans `module.js`, donner à chaque chapitre sa `ligne`
   et découper son cours en 3 à 5 `sections` (`{ id, chapitre, titre, notions: [...] }`, une idée chacune), puis
   générer les pages de chapitre (`node outils/regrouper.js <id>`). Puis générer `liens-cours.js`
   (`node tests/navigateur/liens.js <id>`), relire `captures/<id>/liens-rapport.tsv` (les scores faibles en premier)
   et corriger à la main dans `CORRECTIONS` si besoin.
6. **Tests** : les réponses attendues de chaque niveau dans `tests/math.test.js` (calculées, jamais recopiées) ;
   un parcours par niveau dans `tests/navigateur/parcours/<id>.js`.
7. **Vérifier** (section 9) et corriger jusqu'à ce que tout passe et que chaque capture soit propre.
8. **Publier** (section 10).

## 5. Style pédagogique : les niveaux

Le cours devient un jeu. On apprend en faisant : une situation d'abord, un défi, un retour immédiat, puis
seulement une explication courte. La formule est la réponse à ce qu'on vient de faire.

**Un niveau** = 3 à 6 étapes courtes qui se débloquent l'une après l'autre, autour d'une figure.
**Une étape** :
1. une situation concrète et une question en une ou deux lignes (« La pince doit viser le flacon : quel angle ? ») ;
2. on agit tout de suite sur la figure ou les commandes : glisser, tourner, toucher, choisir, taper un nombre, poser des jetons ;
3. retour immédiat : une erreur secoue et donne une aide qui montre où regarder ; une bonne réponse coche en vert ;
4. ensuite seulement deux ou trois phrases d'explication et la formule (`j.expliquer`) ;
5. « Continuer ».

**Varier les formats** d'une étape à l'autre : prédire puis révéler, trouver la valeur, construire (jetons à placer),
trouver l'erreur dans une réponse rédigée, comparer deux cas, viser une cible, « pourquoi ? » avec des raisons
pour options, la même idée sur un cas jamais vu. Comprendre, pas réciter.

**Fin de chapitre** : une révision (« RÉV ») qui mélange les idées du chapitre dans des situations nouvelles,
puis un boss plus dur, sans aide avant le premier essai.

**Aides** : chaque mauvaise option a une `aide` qui pointe ce qu'il faut regarder, jamais la réponse brute.

**Voir la réponse** : le moteur sait répondre seul aux `j.choix`, `j.nombre` et `j.jetons`. Une étape où l'on
répond par un geste (glisser, tourner, toucher la figure, curseurs, boutons propres au niveau) doit enregistrer la
fonction qui la réussit : `j.reponse(gagne)`, ou `j.reponse(function () { … })` qui règle la figure sur la bonne
réponse puis appelle la même vérification. Le message de `j.bravo` devient alors « Réponse : … », sans compter
d'erreur. `tests/navigateur/reveler.js` vérifie que chaque étape de chaque niveau donne sa réponse.

**API d'un niveau** (`NIVEAU({ id, init(fig) → n, etapes: [{ nom, jouer(j, n) }] })`) :
- `fig` : `svg` (viewBox 680 × 600), `bande(html)` (bande de nombres sous la figure), `chip(texte)`, `astuce(texte)`, `coin`.
- `j` : `titre`, `consigne`, `texte`, `zone(classe, html)`, `choix(options, {colonnes, ok})`, `reponse(f)`,
  `nombre({avant, apres, cases: [{attendu, tol}], ligne, colonnes, aide(k), ok})`,
  `jetons({trous, jetons: [{id, html|tex}], aide, ok})`, `curseur({nom, min, max, pas, val, unite, dec, change})`,
  `erreur(html)` (compte une erreur), `info`, `bravo(html, pointSVG)`, `expliquer(html)`, `suite()`, `nettoyer(f)`, `el`.
- `D` (dessin) : `D.plan(svg, O, u)` (`P`, `U`, `grille`, `vec`, `arc`, `secteur`), `D.scene(svg, {...})` (3D : `sol`,
  `repere`, `pave`, `cylindre`, `fleche`, `segment`, `point`, `texte`, `orbite`), `D.glisser`, `D.cadran`,
  `D.fleche`, `D.texte`, `D.ligne`, `D.rond`, `D.poignee`, couleurs `D.C`.
- `E` (outils) : `Rz, Ry, Rx, mm, mv, col, fmt, k (KaTeX), rendre, s (SVG), h (HTML), anime, vider`.
- Toujours garder un garde dans les gestes (`if (!n.libre) return;`) pour qu'un doigt qui bouge encore
  après la réussite ne défasse pas la réponse.
- Le modèle `modules/_modele/niveaux/exemple.js` montre les trois formats de base.

## 6. Pages de cours

**Règle permanente (demandée par l'utilisatrice) : le plan suit la matière, pas un modèle.** Elle lit tout pour
comprendre ; ce qui n'aide pas à comprendre casse son attention. Pas d'« Intuition » ni d'exemple inventé quand la
notion n'en a pas besoin : on garde un exemple seulement s'il y a un calcul à montrer. Des titres qui disent de quoi
parle la section, des listes à puces plutôt que des phrases enchaînées par des « ; », des tableaux, des schémas en
blocs, les photos du cours, les mots qui comptent en gras, et « À retenir » en fin de page. Un module construit ainsi
porte `pagesLibres: true` dans son `module.js` (le laboratoire, l'anglais) : `tests/static-check.js` ne demande alors
qu'un titre et un chapeau. Le plan ci-dessous reste utile quand la notion se construit pas à pas (mathématiques,
mécanique, robotique), sans être une obligation. Pas de redondance : pas de résumé « Le chapitre en bref » qui annonce
les sections qui suivent, et un même titre n'apparaît jamais deux fois (`outils/regrouper.js` retire le titre d'une
notion quand elle est seule dans sa section, ou quand elle est la première et que son titre redit celui de la section).
Pas de phrase qui redit une étiquette (« Version courte : … » sous « Version courte »), ni de bloc qui redit le titre juste au-dessus.

Une page par notion, pour relire. Structure classique (vérifiée par `tests/static-check.js` sauf `pagesLibres`) :
titre, `chapeau` (une ou deux phrases qui disent directement ce que couvre la section : pas de mise en situation ni de
question d'accroche, demandé par l'utilisatrice pour que la lecture reste fluide), **Intuition**, au moins une figure
(`<div id="fig-...">`), **Formalisation**, **Exemple**, **Formules clés**. Un rappel de prérequis va sur la page,
sous « Rappel : ... ». Pas de section de questions : l'entraînement est dans le jeu.

**Schémas en blocs, partout où ils aident.** Dès qu'il y a des types et des sous-types, un classement, un choix
(« si … alors … »), un enchaînement d'étapes ou une chronologie, la page de cours a son schéma : des blocs reliés par des
flèches, de gauche à droite (`commun/js/schema.js`). La page pose `<div class="schema" id="sc-…"></div>` (juste avant
« Exemple ») et charge `../../../commun/js/schema.js` puis `../schemas.js` ; le module décrit ses schémas dans
`modules/<id>/schemas.js` (`SCHEMAS["sc-…"] = { titre, cols: [[{ id, t, s, k }]], liens: [[de, vers]] }`, `k` : `doux`, `fort`,
`neutre` ; ou une fonction pour une courbe). Les couleurs suivent le module. Pas de texte qui déborde ni qui se chevauche :
vérifier en capture. Un classement (une racine, un parent par bloc) devient de lui-même un arbre qui se déplie : on touche un bloc pour voir ses types, un bloc par type (une feuille « Fixe, mobile, hybride » est coupée), traits simples sans pointe de flèche ; `deplier: false` le garde fixe. Ces schémas s'ajoutent aux figures interactives, ils ne les remplacent pas.

Figures (`figures/<page>.js`, bibliothèque `RM` de `commun/js/lib.js`) : `R.figure(id, {largeur, hauteur, titre, essai})`
crée le dessin et ses panneaux ; `R.plan`, `R.grille` (quadrillage plein), `R.vue3D` avec `R.orbite` et
`R.basculeOrbite`, `R.curseur`, `R.bouton`, `R.bascule`, `R.etapes`, `R.poignee`, `R.rendre(zone, tex)` pour les
formules en direct. Pas de texte « Essaie : … Observe : … » sous les figures (retiré à la demande de l'utilisatrice :
il prenait de la place sans aider) ; `R.figure` ignore `essai`. Format large conseillé (960 × 540).

**Règle permanente : une figure tient sur un écran.** `R.figure` pose le dessin à gauche, les commandes à droite, sur toute la largeur de la colonne (la même que le texte, les tableaux et les blocs « Jouer » : mêmes bords gauche et droit) ; le bloc entier tient sous la barre, sans défilement (le dessin se
réduit). Le texte et les nombres en direct (`f.direct`) vont sous le dessin, en taille normale (demandé par l'utilisatrice : à
droite, il se comprime) ; `directCote: true` seulement par exception. Pas de colonne de droite à moitié vide : une figure
sans commandes, ou dont les commandes ne sont que des boutons (étapes, recommencer), devient un seul bloc centré (dessin,
boutons sur une ligne, texte), largeur plafonnée ; curseurs et bascules restent à droite. Des espacements réguliers dans
le dessin (mêmes marges entre les blocs et jusqu'au cadre). Une ligne de formule trop large est réduite, au plus de 30 % :
au-delà, la couper en plusieurs lignes. Peu de commandes, noms de
curseur courts (sur une ligne), étiquettes du dessin d'au moins 16 dans le viewBox. Vérifier avec
`node tests/navigateur/ecran.js <id>` aux deux tailles d'écran.

## 7. Design

- iPad paysage (1180 × 820 et 1366 × 1024) ; zones tactiles d'au moins 48 px, poignées avec une zone de 60 px.
- Fond blanc. Titres en Bricolage Grotesque 800, texte en Inter, nombres en JetBrains Mono.
- Encre `#15171f`, interaction `#3b5bdb`, réussite `#12a26b`, erreur `#e5484d`, accent = couleur du module.
  Axes : x rouge, y vert, z bleu, vecteurs supplémentaires violet.
- Boutons de jeu : contour encre et ombre décalée nette ; cartes de figure : bords doux, coins arrondis.
- Écran de niveau : figure à gauche (environ 58 %), carte de l'étape à droite, pas de défilement de page.
  La légende de la figure (`chip`, `astuce`) a sa propre rangée au-dessus du dessin : elle ne le recouvre jamais.
- Carte : un rond par chapitre ; fait en vert, chapitre conseillé en bleu.
- Dessins qui remplissent le cadre, traits épais, étiquettes qui ne se chevauchent pas (halo blanc).
- Pas de barre latérale, pas de table des matières, pas de décoration sans rôle.

### Principe permanent : pas d'encombrement

Trop de petites étiquettes, de badges et de petits textes surstimulent l'utilisatrice. Le style visuel ci-dessus
ne change pas, mais chaque écran garde une seule action principale bien visible, le secondaire reste discret,
pas de compteurs ni de badges sur chaque élément, aucune animation qui pulse ou tourne en boucle.

## 8. Contenu et écriture

- Tout en français, tutoiement, phrases courtes, comme un bon étudiant ingénieur, pas comme une IA.
- La notation du professeur, telle quelle. Ne jamais inventer de contenu de cours, de résultat ou de citation.
  Un exemple ajouté pour s'entraîner est marqué « Exemple ajouté » quand il pourrait passer pour celui du cours.
- Photos réelles bienvenues quand elles montrent l'objet du cours (prothèse, valve, stent, implant…) : photos extraites
  des PDF du cours (demandé par l'utilisatrice ; légende « Photos du cours « titre » ») ou images sous licence libre
  (Wikimedia Commons : CC0, domaine public, CC BY, CC BY-SA, avec auteur et licence). JPEG de 1000 px au plus dans
  `modules/<id>/images/`, dans `<figure class="photo">` (`photo duo` pour deux) avec `<img src="../images/x.jpg" alt="…">`
  et une `<figcaption>` qui cite la source (vérifié par `tests/static-check.js`). Jamais une diapositive entière, ni un
  schéma de texte, ni une image avec filigrane ou publicité ; jamais de PDF dans le dépôt, pas d'emoji, pas de tiret
  cadratin (—), pas d'encadré (callout). Tiret demi-cadratin seulement pour les intervalles (2026–2027).
- Virgule décimale (`0{,}5` dans les formules) ; espace insécable avant `:` `;` `?` `!` ; guillemets « ».
- Formules en KaTeX : `\( … \)` en ligne, `\[ … \]` isolées (dans une chaîne JavaScript : `\\( … \\)`).
- Gras dans le texte courant pour ce qui doit se repérer d'un coup d'œil (demandé par l'utilisatrice) : le terme défini, les éléments d'une énumération rédigée en phrase (les trois critères, les types) et le vocabulaire propre au cours, à leur première apparition sur la page ; pas dans le chapeau, les titres ni les tableaux, et pas de phrases entières en gras.
- Corrections et réponses : une idée par ligne, jamais une suite d'éléments enchaînés par des « ; » (une liste ou des lignes séparées).
  Un calcul s'écrit dans l'ordre : la formule littérale, puis l'application numérique, puis le résultat avec son unité, chacun sur sa ligne.

## 9. Vérifier

```bash
node tests/math.test.js
node tests/static-check.js
python3 -m http.server 8765 &                 # à la racine du dépôt
npm install --no-save playwright-core         # si absent
node tests/navigateur/jouer.js <id>           # chaque niveau joué jusqu'à 3 étoiles, sans erreur
node tests/navigateur/reveler.js <id>         # « Voir la réponse » sur chaque étape, bilan et « Réessayer »
MODE=passer node tests/navigateur/reveler.js <id>   # « Passer » sur chaque étape
node tests/navigateur/pages.js <id>           # tableau de bord et pages du module sans erreur
node tests/navigateur/chapitres.js <id>       # carte, pages de chapitre, blocs « Jouer », fenêtre d'exercice, Reprendre
node tests/navigateur/ecran.js <id>           # chaque figure de cours tient sur un écran (W=1366 H=1024 aussi)
node tests/navigateur/niveaux-ecran.js <id>   # écrans de niveau : pas d'étiquettes qui se chevauchent
node tests/navigateur/figures.js <id>         # une capture par figure de cours
python3 tests/navigateur/planche.py tests/navigateur/captures/<id>/figures planche
```

Avec `CAPTURES=1`, `jouer.js` garde une capture par étape. Relire **chaque** capture (figures et étapes) :
dessin centré et assez grand, rien de coupé, pas de chevauchement, couleurs du module. Un module est terminé
quand les deux tests Node passent, que chaque niveau finit à 3 étoiles sans erreur, que chaque page charge
sans erreur et que chaque capture a été relue.

## 10. Publier

- Travailler sur une branche, ouvrir une pull request en brouillon, attendre que l'intégration continue
  (`.github/workflows/deploy.yml`) soit verte, puis fusionner en « merge » (pas « squash ») : le site se déploie.
- Messages de commit et pull requests sans ligne `Co-Authored-By` et sans aucune mention de Claude ;
  auteur : l'utilisatrice seulement. Pas de fichier README.
- Ne pas changer le contenu ni le style d'un module existant sans demande explicite.
