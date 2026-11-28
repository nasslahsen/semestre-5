/*
 * « Teste-toi » : les questions de fin de chapitre, réponses cachées (commun/js/section.js, module.js questions: true).
 * QUESTIONS[<id du chapitre>] = [[question, [ligne de réponse, …]], …]. Tout vient des pages de cours du chapitre.
 */
var QUESTIONS = {};

// SIS, chapitre 1 : Système d'information, les bases
QUESTIONS[1] = [
  ["Quelles sont les trois disciplines de l'informatique médicale ?", ["La médecine / biologie.", "L'informatique.", "Les mathématiques / statistiques."]],
  ["Dans la dualité DM / logiciel, quel est le rôle de chacun ?", ["Le DM (matériel) est le corps du système : la physique, l'acquisition de la donnée brute.", "Le software est l'intelligence du système : le traitement du signal, l'aide à la décision médicale."]],
  ["Selon le cours, que fait l'informatique à la médecine ?", ["Elle la transforme d'une science réactive en une science prédictive."]],
  ["Donne la définition d'un système.", ["Un « ensemble d'éléments en interaction dynamique, organisé en fonction d'un but ».", "Son contraire : désordre, confusion."]],
  ["Quelle est la différence entre une donnée, une information et une connaissance ?", ["Donnée : élément factuel neutre et objectif, explicite et stocké.", "Information : des données organisées auxquelles on donne un sens.", "Connaissance : des informations mémorisées et interprétées."]],
  ["« 122 », puis « tension systolique de M. Alaoui ce matin : 122 mmHg », puis « elle est normale » : classe chacun.", ["122 : une donnée.", "La tension de M. Alaoui : une information.", "Savoir qu'elle est normale : une connaissance."]],
  ["Que veut dire DIKW, et où s'arrête la pyramide du cours ?", ["Data / Information / Knowledge / Wisdom.", "La pyramide du cours s'arrête à la connaissance ; la sagesse est l'étage au-dessus."]],
  ["Donne la définition du système d'information.", ["L'ensemble des éléments (personnel, matériel, logiciel et organisation) qui participent à la production, la gestion, le traitement, le stockage, le transport et la diffusion de l'information au sein d'une organisation."]],
  ["Système d'information et système informatique : quelle différence ?", ["Le système informatique (matériel, logiciels, réseaux) est la partie technique du SI.", "Le SI comprend aussi les personnes et l'organisation."]],
  ["Le serveur tombe en panne et les infirmières passent au papier. Le SI s'est-il arrêté ?", ["Non : le système informatique est arrêté, mais le SI continue de tourner avec les personnes et l'organisation."]],
  ["Donne les deux types de SI cités par le cours.", ["Automatisé.", "Informatisé (certaines tâches restent manuelles)."]],
  ["Que veulent dire SIH, SIR, SIL, SIG et WMS ?", ["SIH : système d'information hospitalier.", "SIR : radiologie.", "SIL : laboratoires.", "SIG : géographique.", "WMS : logistique."]],
  ["Donne les cinq vues d'un SI et ce que décrit chacune.", ["Vue métier : les processus.", "Vue fonctionnelle : l'organisation.", "Vue application : les composants.", "Vue technique : l'infrastructure.", "Vue information : les données, à travers toutes les couches."]],
  ["Quelles vues forment la vue système informatique ?", ["La vue application et la vue technique."]],
  ["Qu'est-ce qui encadre l'ensemble des vues ?", ["Les référentiels : standards et normes, charte d'urbanisme.", "La stratégie pilote le haut du schéma, la technologie porte le bas."]]
];

// SIS, chapitre 2 : Les cinq composants d'un SI
QUESTIONS[2] = [
  ["Quels sont les cinq composants d'un SI ?", ["Organisation.", "Logiciels.", "Données.", "Matériel.", "Personnels."]],
  ["Une clinique achète le meilleur logiciel et des serveurs neufs, mais personne ne s'en sert. Qu'est-ce qui manquait ?", ["La formation et l'organisation : les composants personnels et organisation."]],
  ["Donne la définition d'un processus (ISO 9000:2000).", ["Un ensemble d'activités corrélées ou interactives qui transforme des éléments d'entrée en éléments de sortie.", "Entre l'entrée et la sortie : la valeur ajoutée."]],
  ["Processus, procédure, workflow : à quelle question répond chacun ?", ["Processus : quoi transformer en quoi ?", "Procédure : comment faire cette activité ?", "Workflow : qui fait quoi, et quand ?"]],
  ["Qu'a toujours un workflow ?", ["Un déclencheur."]],
  ["Donne les cinq niveaux de maturité d'un processus.", ["1 Initial : aléatoire.", "2 Géré : planifié, exécuté et évalué.", "3 Défini : organisé et maîtrisé.", "4 Quantifié : mesuré et contrôlé.", "5 Optimisé : stable et flexible."]],
  ["Chacun étalonne l'automate à sa façon, quand il y pense : quel niveau de maturité ?", ["Niveau 1, initial : le processus est aléatoire."]],
  ["Qu'est-ce que la cartographie des processus, et quels sont ses trois macroprocessus ?", ["Une représentation graphique de tous les processus, liés par des liens logiques d'informations, de matière ou de production.", "Management / pilotage, opérationnel / métier, support."]],
  ["À l'hôpital, la facturation et la maintenance sont-elles des processus opérationnels ?", ["Non, ce sont des processus support.", "Les processus opérationnels sont en lien direct avec le patient : accueil, diagnostic, décision thérapeutique, traitement, surveillance."]],
  ["Qui établit le schéma directeur du SI, qui le valide, et pour combien de temps ?", ["Établi par la DSI.", "Validé par la direction générale et métier.", "Valable 3 à 5 ans."]],
  ["Donne les quatre phases du schéma directeur.", ["1. Initialisation et cadrage.", "2. Analyse critique du SI existant.", "3. Définition des axes stratégiques SI.", "4. Élaboration du schéma directeur."]],
  ["Donne un exemple de logiciel système et deux types d'applications métiers.", ["Logiciel système : un système d'exploitation (Linux, Windows), un hyperviseur (VMware), un système de fichiers (NTFS).", "Applications métiers : ERP / PGI (SAP, odoo), CRM (salesforce), développement spécifique."]],
  ["Un petit sujet stratégique : progiciel ou développement spécifique ?", ["Développement spécifique."]],
  ["Un sujet énorme et normé : quelle solution ?", ["Un progiciel."]],
  ["Donne les critères de qualité d'un logiciel en développement.", ["La conformité aux besoins.", "L'ergonomie (dont la facilité d'emploi).", "La flexibilité.", "La maintenabilité.", "La sécurité d'usage (intégrité, confidentialité, disponibilité)."]],
  ["Quels sont les avantages d'une base de données ?", ["Indépendance des logiciels d'applications particuliers.", "Cohérence.", "Redondance minimale.", "Accès simultané par plusieurs utilisateurs."]],
  ["Que doit assurer un SGBD ? Donne un exemple de commande pour les trois langages.", ["La définition (LDD : CREATE, ALTER).", "La manipulation (LMD : INSERT, UPDATE).", "Le contrôle d'accès (LCD : GRANT, DENY).", "L'intégrité (contraintes, verrous) et la disponibilité (réplication, backup)."]],
  ["Quelles méthodes de modélisation des données le cours cite-t-il ?", ["UML et Merise."]],
  ["Quel est l'impact du choix du matériel ? Et du réseau ?", ["Matériel : capacité de traitement et de stockage, aisance de manipulation, automatisation des processus.", "Réseau : débit de communication, fiabilité des liens."]],
  ["Équipement réseau actif ou passif : quelle différence ?", ["Actif : alimenté, il traite le signal (switch, routeur, borne wifi).", "Passif : il transporte (câbles, fibre, prises)."]],
  ["Qui sont les acteurs internes d'un SI ? Et les externes ?", ["Internes : direction de gestion, direction métier, direction SI (DSI, RSSI, administrateurs, chefs de projet, développeurs...).", "Externes : partenaires, clients, fournisseurs, régulateurs."]],
  ["Donne les trois catégories de métiers du SI.", ["Projet (chef de projet, Scrum master, PMO).", "Technique (administrateur, RSSI, développeur, DBA, data scientist).", "Conception, organisation et évolution des SI (urbaniste, architecte SI, consultant SI)."]]
];

// SIS, chapitre 3 : Le système d'information hospitalier
QUESTIONS[3] = [
  ["Donne la définition d'un SIH.", ["Un SI destiné à faciliter la gestion de l'ensemble des informations médicales et administratives d'un hôpital.", "Son architecture logicielle : des modules et solutions en interaction pour rassembler, traiter et fournir les informations nécessaires à son activité."]],
  ["Cite au moins quatre apports de la mise en œuvre d'un SIH.", ["Pilotage des indicateurs de l'hôpital.", "Satisfaction des patients.", "Qualité et sécurité des soins, respect des réglementations.", "Optimisation des coûts, maîtrise des dépenses.", "Satisfaction des professionnels et des partenaires.", "Échange informatisé des données entre services, partage de l'information."]],
  ["Que contient le DPI, et qu'y saisit-on ?", ["Dossier médical, dossier infirmier, prescriptions, comptes rendus, ordonnances, plan de soins...", "On y saisit les données hospitalières du patient : CIM-10, diagnostics, paramètres médicaux, évolution de la prise en charge, pièces jointes."]],
  ["Que gèrent les modules médico-administratifs ?", ["RDV, admission, mouvements de séjour.", "Cotation des actes et facturation (NGAP, NABM, TNR)."]],
  ["À quoi servent les modules des plateaux médico-techniques ? Cite-en trois.", ["À gérer les processus de réalisation des prescriptions multimodales.", "Biologie, radiologie, pharmacie, transfusion sanguine."]],
  ["Quel composant transporte les messages entre applications, et avec quel standard ?", ["La plateforme d'intégration, avec HL7."]],
  ["Entrepôt de données et portail / BI : quel rôle pour chacun ?", ["Entrepôt (DataWareHouse) : consolider les données pour l'analyse et le pilotage.", "Portail / BI : tableaux de bord et indicateurs."]],
  ["La troponine est validée au labo mais n'arrive pas dans le DPI. Quel composant regarder en premier ?", ["La plateforme d'intégration : c'est elle qui transporte le message HL7 du LIS vers le DPI."]],
  ["Résume le rôle de chaque composant du SIH en un verbe.", ["DPI : saisir.", "Médico-administratif : organiser et facturer.", "Médico-technique : réaliser.", "Plateforme : transporter.", "SGBD : stocker.", "Entrepôt : consolider.", "BI : afficher."]],
  ["Donne les cinq couches de l'architecture fonctionnelle d'un SIH.", ["Présentation (modules RDV, consultation, biologie...).", "Métiers (pharmacovigilance, aide à la prescription, protocoles...).", "Données (structurées, documents, images, référentiels).", "Interopérabilité interne (HL7 V2, MWL).", "Interopérabilité externe (DPI national, télémédecine, identité, partenaires)."]],
  ["Dans quelle couche se trouve le moteur d'aide à la prescription ?", ["La couche métiers."]],
  ["Dans le SIH des centres hospitaliers publics, qu'y a-t-il au centre, et avec quel organisme échange-t-on à l'extérieur ?", ["Le DPP (dossier patient partagé) au centre.", "La CNSS : identification et éligibilité, recouvrement digital des factures."]],
  ["Quels sont les quatre éditeurs de SIH publics au Maroc, et combien de régions chacun ?", ["Enova : 5 régions.", "Sivsa : 4 régions.", "Belmed : 2 régions.", "Dedalus : 1 région (Rabat-Salé-Kénitra)."]],
  ["Quel éditeur à Fès-Meknès, et lequel à Rabat ? Quel problème pour un transfert ?", ["Fès-Meknès : Sivsa. Rabat-Salé-Kénitra : Dedalus.", "Deux éditeurs différents : le dossier ne suit que si les systèmes sont interopérables."]]
];

// SIS, chapitre 4 : Les données de santé
QUESTIONS[4] = [
  ["Donne la définition de l'information personnelle de santé, et la norme qui la précise.", ["Les informations relatives à la santé physique ou mentale d'une personne identifiable.", "La norme ISO 27799."]],
  ["Un numéro de dossier ou un paiement de consultation est-il une information de santé ?", ["Oui : la norme y range l'inscription aux soins, les paiements, le numéro qui identifie le patient, et même le nom de son soignant."]],
  ["Quels sont les critères de qualité de l'information personnelle de santé ?", ["Confidentialité, intégrité, disponibilité.", "Et aussi maintenabilité, évolutivité, traçabilité."]],
  ["Donne les sept étapes du parcours d'une donnée de santé.", ["1 Mesure (lit du patient).", "2 Saisie DPI.", "3 HL7 (message).", "4 Base de données (production).", "5 ETL (entrepôt).", "6 Analyse (interprétation).", "7 Décision (comité médical)."]],
  ["Pourquoi ce parcours pose-t-il problème, et quelle est la première qualité de l'analyste hospitalier ?", ["La donnée traverse 6 à 7 systèmes : chaque passage est un risque d'erreur.", "Le doute scientifique."]],
  ["Classe ces données : une table SQL, un message FHIR, un compte rendu dicté.", ["Table SQL : structurée.", "Message FHIR (JSON / XML) : semi-structurée.", "Compte rendu dicté : non structurée."]],
  ["Que faut-il vérifier avant d'importer un fichier CSV ?", ["L'encodage (latin-1 ou utf-8).", "Le séparateur (; ou ,)."]],
  ["Quels pièges avec Excel ?", ["Les formats de dates FR.", "Les cellules fusionnées."]],
  ["Quels formats d'échange demandent un parsing spécifique ?", ["HL7 v2, FHIR (JSON / XML), DICOM."]],
  ["Quel schéma pour un entrepôt de données ou un data mart ?", ["Le schéma en étoile."]],
  ["Donne les six dimensions de la qualité des données.", ["Complétude.", "Exactitude / possibilité.", "Cohérence.", "Unicité.", "Validité (format).", "Actualité."]],
  ["Un âge de 250 ans : quelle dimension est en défaut ?", ["L'exactitude / possibilité : la valeur n'est pas réaliste."]],
  ["Le sexe noté F, f, Masculin, M dans la même colonne : quelle dimension ?", ["La cohérence : le même concept n'est pas codé de la même façon."]],
  ["Une glycémie manquante pour 40 patients ? Des lignes en double ? Une date « date inconnue » ?", ["Glycémie manquante : complétude.", "Doublons : unicité.", "« date inconnue » : validité (format)."]]
];

// SIS, chapitre 5 : Le dossier patient informatisé
QUESTIONS[5] = [
  ["Que désigne le terme DPI ? Donne ses deux sens.", ["Le dossier informatique qui rassemble les données médicales des patients.", "Le logiciel dans lequel les agents hospitaliers accèdent à ces informations."]],
  ["DSI / DMI : qu'est-ce que c'est ?", ["Le dossier de soins informatisé et le dossier médical informatisé.", "Ils font partie du DPI."]],
  ["Qu'est-ce qu'un dossier communiquant ?", ["Un DPI capable d'échanger des données avec d'autres systèmes à l'intérieur de l'hôpital (le LIS envoie un résultat vers le DPI)."]],
  ["Quelle différence entre DPI, DPP et DSN ?", ["DPI : le dossier dans l'hôpital.", "DPP : accessible par plusieurs acteurs, potentiellement dans plusieurs établissements.", "DSN : un DPI de portée nationale, avec un profil de santé complet (hôpitaux, médecins de ville, vaccination)."]],
  ["Donne les trois utilités du DPI.", ["Faciliter la coordination des soins entre professionnels.", "Faciliter l'exercice quotidien (classer et retrouver vite les informations).", "Aider à la décision, à l'évaluation et aux études cliniques (protocoles prédéfinis)."]],
  ["Quels sont les trois bénéfices du DPI selon le cours ?", ["Un gain de temps.", "La qualité des soins.", "La traçabilité des données de santé du patient."]],
  ["Comment le DPI organise-t-il les passages d'un patient ?", ["Chaque passage est un séjour avec un identifiant unique.", "Les soins, traitements, mouvements et décisions d'un passage sont rattachés à l'identifiant de ce séjour."]],
  ["Donne les volets du DPI.", ["Autour de la synthèse : administratif, médical, paramédical, pharmaceutique, social, GED."]],
  ["Quels standards côté médico-technique, et quelles nomenclatures côté administratif ?", ["Médico-technique (RIS, PACS, LIS) : HL7, DICOM, SNOMED.", "Administratif (admission, facturation, RDV) : NGAP, NABM, CIM-10."]],
  ["Qu'est-ce que le plan de soins, et d'où vient-il ?", ["L'outil de planification des actions à réaliser pour un patient : tâches, soins techniques, examens, surveillances.", "Il découle directement des prescriptions médicales."]],
  ["Qu'est-ce que la pancarte dans un DPI ?", ["La feuille de surveillance numérisée : l'outil de recueil et de visualisation des constantes (température, tension, fréquence cardiaque, saturation)."]],
  ["Prescription créée, modifiée, interrompue, annulée : quel effet sur le plan de soins ?", ["Créée : ajout de tâches.", "Modifiée : mise à jour.", "Interrompue : suspension.", "Annulée : retrait du plan."]],
  ["Le médecin interrompt une perfusion le temps d'un examen. Que devient la tâche ?", ["Elle est suspendue, pas retirée."]],
  ["Dans le portail national de santé, quels standards utilise la plateforme d'échange ?", ["HL7, HL7 FHIR, HL7 CDA, IHE, XDS, DICOM ISO 12052."]],
  ["Sur quoi s'appuie le serveur d'identification du patient du portail national, et qui sont les utilisateurs ?", ["Sur la carte nationale d'identité électronique.", "Le citoyen, le médecin privé, le MSPS."]],
  ["Donne les six étapes de la prise en charge aux urgences.", ["Accueil (identité, motif).", "Triage (score de tri).", "Consultation urgence.", "Explorations (bio, imagerie).", "Salle d'observation.", "Sortie (domicile ou hospitalisation)."]],
  ["Qui attribue le score de tri aux urgences ?", ["L'IOA, l'infirmier organisateur de l'accueil."]]
];

// SIS, chapitre 6 : Circuits patient dans le SIH
QUESTIONS[6] = [
  ["Donne les étapes du parcours d'un patient arrivé aux urgences, avec le module de chacune.", ["N1 Accueil urgences : DPI-Urgences.", "N2 Guichet d'admission : Admission.", "N3 Consultation des urgences : DPI-Urgences.", "N4 Laboratoire (LIS) et imagerie (RIS).", "N5 Zone d'observation : DPI-Urgences.", "N6 Guichet de sortie : Admission / facturation."]],
  ["Le patient arrive sans pièce d'identité : que fait l'agent d'admission ?", ["Il crée une identité provisoire, avec identitovigilance, et la met à jour plus tard."]],
  ["Avant de créer une identité, que doit faire l'agent d'admission ?", ["Rechercher l'identité du patient dans le système."]],
  ["La recherche affiche plusieurs résultats sans CIN : que fait-on ?", ["On contrôle la cohérence avec la date de naissance.", "Cohérente : on sélectionne l'identité.", "Date de naissance non renseignée : identitovigilance.", "Sinon : on crée une nouvelle identité."]],
  ["Donne la définition de l'identitovigilance et ses objectifs.", ["Un système de surveillance et de gestion des risques qui garantit la fiabilité de l'identification des patients tout au long de leur parcours.", "Le bon soin au bon patient, au bon moment.", "Sécuriser les données et les échanges.", "Éviter les doublons et les confusions d'identité."]],
  ["Doublon et collision de DPI : quelle différence ?", ["Doublon : une même personne a plusieurs dossiers.", "Collision : les données de deux patients différents mélangées dans un seul dossier."]],
  ["Qu'est-ce que le MPI ?", ["Le Master Patient Index : la base centrale qui attribue un identifiant unique à chaque patient et détecte les doublons."]],
  ["Qu'est-ce que l'appariement (record linkage) ?", ["Le processus algorithmique qui détermine si deux enregistrements correspondent à la même personne."]],
  ["Appariement déterministe : quelle règle ? Que donne BENJELLOUN contre BENJELLOUNE ?", ["Même patient si NOM + PRÉNOM + DATE_DE_NAISSANCE sont identiques.", "BENJELLOUNE : pas de match, à cause de la faute de frappe."]],
  ["Que fait l'appariement probabiliste (Fellegi-Sunter) ?", ["Il calcule un score de similarité pour chaque champ et pondère l'importance de chaque correspondance."]],
  ["Donne les seuils de décision de l'appariement probabiliste.", ["Score > 0,90 : match automatique.", "Entre 0,70 et 0,90 : revue manuelle par l'agent d'admission.", "Score < 0,70 : pas de match."]],
  ["Qu'est-ce que le Golden Record ?", ["La « fiche pivot » : la version unique et consolidée des données d'un patient, issue de la fusion des doublons."]],
  ["Donne les quatre étapes du pipeline de qualité des données patient.", ["1. Capture (saisie à l'admission).", "2. Normalisation (majuscules, accents retirés, format du numéro).", "3. Contrôle (date de naissance, téléphone, CIN).", "4. Appariement MPI : fusion, création ou revue manuelle."]],
  ["Comité et cellule d'identitovigilance : qui fait quoi ?", ["Comité : fixe la politique d'identification, valide les procédures, examine le bilan annuel des incidents.", "Cellule : traite doublons et collisions, valide les fusions, forme, audite, suit les indicateurs."]],
  ["Quels sont les deux principaux indicateurs d'identitovigilance ?", ["Le taux de doublons.", "Les identités provisoires non régularisées à 48 h."]],
  ["Donne les étapes du circuit admission → facturation.", ["Ouverture du séjour et mouvements.", "Couverture sociale et droits.", "Production des actes et du séjour.", "Sortie et clôture.", "Facturation et recouvrement."]],
  ["Rapidité d'admission aux urgences ou fiabilité de l'identité : que propose le cours ?", ["Favoriser la qualité des données.", "En urgence totale, une procédure d'identité provisoire."]],
  ["Donne les trois phases d'un examen biologique et leur part du TAT.", ["Pré-analytique : 60 %.", "Analytique : 25 %.", "Post-analytique : 15 %."]],
  ["Quelle phase est le principal gisement d'erreurs au laboratoire ?", ["La phase pré-analytique (prescription, prélèvement, acheminement, préparation)."]],
  ["Cite les points de risque du module LIS.", ["Prélèvement mal identifié.", "Valeur critique non communiquée.", "Résultat rendu sur le mauvais dossier.", "Panne du LIS : mode dégradé papier."]],
  ["Donne les cinq étapes du circuit RIS (imagerie).", ["Demande.", "Planification.", "Accueil et réalisation.", "Compte rendu.", "Archivage."]],
  ["Donne les cinq étapes du circuit PIS (médicament).", ["Prescription.", "Analyse pharmaceutique.", "Dispensation.", "Administration.", "Traçabilité."]],
  ["Quel risque majeur dans le PIS, et quel nom porte le phénomène ?", ["Une alerte ignorée : la fatigue d'alerte.", "Aussi l'interaction non détectée et l'erreur de dose (pharmacovigilance)."]],
  ["Donne les cinq étapes du circuit du bloc opératoire.", ["Programmation.", "Accueil et check-list.", "Intervention.", "Salle de réveil.", "Comptes rendus et actes."]],
  ["Que vérifie la check-list du bloc, et quelle erreur vise-t-elle ?", ["L'identité, le site opératoire, le consentement.", "Elle vise l'erreur de patient ou de site."]],
  ["Donne la définition de la matériovigilance.", ["La surveillance sanitaire qui détecte, enregistre, analyse et corrige les incidents graves liés à un DM après sa mise sur le marché."]],
  ["Donne les cinq étapes du circuit transfusionnel.", ["Prescription de PSL.", "Bilan pré-transfusionnel (groupage ABO / Rh, RAI).", "Dépôt de sang.", "Contrôle ultime au lit du malade.", "Traçabilité (donneur, poche, receveur)."]],
  ["Qu'est-ce que l'hémovigilance ?", ["La surveillance de toute la chaîne transfusionnelle, du donneur au patient transfusé : détecter, signaler, analyser tout incident pour qu'il ne se reproduise pas."]],
  ["Dans l'incident type du circuit du sang, d'où part l'erreur et quelles barrières ont cédé ?", ["D'un prélèvement mal étiqueté (erreur d'identité).", "Barrières informatiques : rapprochement poche – patient, alerte de compatibilité.", "Barrières humaines : vérification d'identité, contrôle ultime au lit."]],
  ["Que gère la GMAO, et avec quels indicateurs ?", ["Inventaire des DM, maintenance préventive et corrective, traçabilité des interventions, lien avec le service et le patient.", "Disponibilité, délai d'intervention, coût de maintenance, cycle de vie."]],
  ["Donne les trois incidents typiques des DM communicants.", ["Mauvais rattachement (l'appareil associé au mauvais patient).", "Horodatage erroné.", "Valeur aberrante intégrée sans contrôle."]],
  ["Alerte de matériovigilance sur un lot de prothèses : comment retrouver les patients ?", ["Par le lien dispositif – lot – patient : on part du lot et on remonte aux patients."]],
  ["Dans la matrice des responsabilités, qui est responsable de l'association moniteur – patient ? Et de la panne d'un scanner ?", ["Association moniteur – patient : le service clinique.", "Panne d'un scanner : le biomédical et le fournisseur."]],
  ["Quels sont les trois messages de la séance ?", ["Des circuits interdépendants.", "L'identité, point critique qui traverse tous les modules.", "L'ingénieur biomédical à l'interface de trois mondes : clinique, technique, information médicale."]]
];

// SIS, chapitre 7 (id 19) : Gouvernance, audit et benchmarking
QUESTIONS[19] = [
  ["Quels sont les trois verbes qui guident la séance ?", ["Décider, évaluer, comparer."]],
  ["Énonce la règle « exigences = preuves » avec un exemple.", ["Une exigence : ce que le système doit garantir (la bonne prescription arrive sur le bon patient).", "Une preuve : comment le fournisseur le démontre (site de référence, tests, engagement contractuel)."]],
  ["Donne les cinq étapes du circuit de chimiothérapie.", ["Prescription du protocole.", "Validation pharmaceutique.", "Préparation cytotoxique et contrôle.", "Transport et administration.", "Traçabilité."]],
  ["Qui décide et finance l'investissement ? Qui arbitre le projet ?", ["La direction générale décide et finance.", "Le comité de pilotage arbitre."]],
  ["Que porte l'ingénieur biomédical dans le projet, et que ne décide-t-il pas ?", ["Il porte les exigences techniques et de sécurité : descriptifs, cohérence avec les locaux, analyse technique des offres, réception, maintenance, formation technique.", "Il ne décide pas des protocoles thérapeutiques ni de leur paramétrage clinique (oncologues et pharmaciens)."]],
  ["Donne les cinq étapes du cycle de décision d'un projet d'extension.", ["Étude d'opportunité.", "Programme technique.", "Consultation et choix.", "Déploiement et qualification.", "Ouverture et évaluation."]],
  ["À chaque étape du cycle de décision, quelles trois questions se pose-t-on ?", ["Qui décide ?", "Qui est consulté ?", "Quelle trace écrite ?"]],
  ["Dans la matrice du projet, qui est responsable du mode dégradé en cas de panne ?", ["Tous les acteurs de l'hôpital ; le fournisseur est seulement consulté."]],
  ["Qui est responsable de la recette de l'intégration au SIH ?", ["Le biomédical et la DSI, ensemble."]],
  ["Que comprend le coût complet sur 7 ans ?", ["Investissement, locaux adaptés, consommables spécifiques, maintenance, formation, remplacement."]],
  ["Quels bénéfices attend-on, au-delà de l'argent ?", ["Sécurité du patient et du personnel.", "Médicaments coûteux non gaspillés.", "Temps soignant.", "Attractivité du centre."]],
  ["Qu'est-ce qu'un coût caché ? Donne deux exemples du cours.", ["Une dépense, perte ou manque à gagner qui ne figure pas dans le budget initial.", "Un interfaçage non prévu, un périmètre mal exprimé, trop de réunions de validation."]],
  ["De quoi un audit a-t-il besoin, et quels sont ses critères ?", ["Un référentiel et une méthodologie.", "Objectivité et neutralité."]],
  ["Donne les sept familles du cahier d'exigences.", ["Conformité réglementaire.", "Sécurité du patient.", "Sécurité du personnel.", "Intégration au SIH.", "Cybersécurité.", "Continuité.", "Maintenance et cycle de vie."]],
  ["Pour l'intégration au SIH, quelle preuve exiger ?", ["Un site de référence comparable, des tests avec identités fictives, un engagement contractuel."]],
  ["Pour la continuité, quelle preuve exiger ?", ["Une procédure de mode dégradé testée, un délai de reprise, un stock de secours."]],
  ["Donne les trois moments d'audit.", ["Avant l'achat (dossier, site de référence, démonstration scénarisée).", "À la réception (livraison, qualification, tests avec identités fictives).", "Après l'ouverture (indicateurs, retours, incidents)."]],
  ["Sur quoi s'appuie un constat d'audit ?", ["Sur une preuve vérifiable : on distingue fait, écart et opinion."]],
  ["Un délai de préparation qui baisse prouve-t-il un meilleur système ?", ["Pas forcément : on peut contourner les contrôles en période de pointe pour faire baisser le chiffre (effet pervers)."]],
  ["Donne les trois niveaux de comparaison du benchmarking.", ["Les offres entre elles.", "Leurs sites de référence.", "Des établissements comparables."]],
  ["Donne la méthode de comparaison en cinq étapes.", ["Critères éliminatoires.", "Critères pondérés (poids fixés avant de voir les offres).", "Notes sur preuves.", "Coût complet sur 7 ans.", "Analyse de sensibilité."]],
  ["Une offre a le meilleur score mais échoue à un critère éliminatoire : que fait-on ?", ["Elle est écartée, quel que soit son score."]],
  ["Quels trois scénarios l'hôpital impose-t-il pour la démonstration ?", ["Identité provisoire.", "Protocole modifié en urgence.", "Panne de l'étiqueteuse."]],
  ["Comment calcule-t-on le total pondéré d'une offre ?", ["Total = somme (poids × note) / 100."]],
  ["À quoi sert l'analyse de sensibilité ?", ["À refaire le calcul avec d'autres poids : si le classement s'inverse, il dépend des priorités."]],
  ["Qu'est-ce que le piège de la compensation, et comment l'éviter ?", ["Avec la pondération seule, un bon prix peut compenser une sécurité plus faible.", "On met un seuil éliminatoire sur la sécurité."]],
  ["Donne les cinq pièges du benchmarking.", ["Démonstration préparée par l'éditeur.", "Intégration non prouvée.", "Périmètres différents.", "Références non comparables.", "Dépendance fournisseur (clause de réversibilité)."]],
  ["Quels sont les trois messages de la séance ?", ["Gouvernance partagée.", "Des preuves, pas des promesses.", "Des priorités explicites, avec des seuils éliminatoires pour la sécurité."]]
];

// Sécurité, chapitre 1 (id 7) : L'hôpital face à la menace cyber
QUESTIONS[7] = [
  ["Rançongiciel à l'hôpital : quelles parties sont compromises, et lesquelles fonctionnent en mode dégradé ?", ["Compromis : l'administratif (postes chiffrés), les serveurs et le PACS (indisponibles).", "Dégradé : l'imagerie (scanner actif), le laboratoire (envoi des résultats bloqué)."]],
  ["Que font les urgences dans l'heure qui suit l'attaque ?", ["Bascule papier.", "Tri des urgences."]],
  ["Que font l'imagerie et le laboratoire ?", ["Imagerie : isoler le scanner, stocker en local.", "Laboratoire : résultats papier, contacter la DSI."]],
  ["Que font le biomédical et le RSSI ?", ["Biomédical : isoler le réseau, repérer les DM.", "RSSI : alerter la DGSSI, isoler le SI."]],
  ["Résume en trois verbes la réaction à un rançongiciel.", ["Continuer les soins (papier).", "Protéger ce qui marche (isoler).", "Alerter (DSI, DGSSI)."]],
  ["À l'hôpital, quels critères de sécurité priment souvent, et pourquoi ?", ["La disponibilité et l'intégrité, souvent avant la confidentialité.", "Un retard dû à une erreur ou une panne informatique n'est pas toléré."]],
  ["Pourquoi les correctifs sont-ils retardés à l'hôpital ?", ["Il fonctionne 24 h / 24 : les fenêtres de maintenance sont trop serrées, les redémarrages difficiles à planifier."]],
  ["Pourquoi trouve-t-on des DM sous des systèmes non supportés ?", ["Les DM durent 10 à 15 ans, plus longtemps que leur système d'exploitation.", "Et on ne peut pas les mettre à jour sans le fabricant (qualification des intervenants, responsabilité du fabricant)."]],
  ["Pourquoi la surface d'attaque d'un hôpital dépasse-t-elle son périmètre ?", ["À cause des nombreux tiers connectés : télémaintenance, éditeurs, hébergeurs, groupements sanitaires."]],
  ["Pourquoi un vol de données de santé a-t-il des conséquences durables ?", ["Un dossier médical ne se « révoque » pas comme une carte bancaire : chantage, usurpation, phishing ciblé."]],
  ["Quelle conséquence a le parc hétérogène de l'hôpital ?", ["Inventaire incomplet, protocoles disparates, maintenance par des dizaines de prestataires."]],
  ["Pourquoi 2025 est-elle un point de bascule ?", ["Attaques plus sophistiquées, rançongiciels industrialisés, exploitation massive de l'IA, coût économique record.", "Et la santé est le secteur le plus touché."]],
  ["Qu'est-ce que l'ablitération ?", ["La suppression des fonctions de sécurité des modèles d'IA."]],
  ["WannaCry au NHS (2017) : quelle faille, et quel enseignement ?", ["Un ver exploitant SMBv1 (EternalBlue).", "Des équipements d'imagerie sous Windows non corrigé ont été atteints : il faut corriger."]],
  ["Qu'apprend l'attaque du CH Sud Francilien (2022) ?", ["La double extorsion : les données ont été publiées après le refus de payer la rançon (LockBit)."]],
  ["Qu'apprend Change Healthcare (2024) ?", ["Un prestataire de paiement unique paralyse des milliers de structures : la dépendance à un tiers."]],
  ["Moniteurs Contec CMS8000 (2025) : que s'est-il passé, et quelle leçon ?", ["Une backdoor cachée dans le micrologiciel envoyait des données vers une adresse IP codée en dur.", "Importance des nomenclatures logicielles (SBOM) et des exigences d'achat."]],
  ["Qu'apprend le CH de Chaumont (2026) ?", ["Une bonne pratique : alerte, déconnexion immédiate d'Internet et coordination avec le GHT limitent l'impact."]],
  ["Donne les leçons de ces incidents.", ["Corriger, isoler, exiger des fabricants (SBOM), surveiller les tiers, réagir vite."]]
];

// Sécurité, chapitre 2 (id 8) : Les principes de la sécurité
QUESTIONS[8] = [
  ["Qu'est-ce que le mythe de la sécurité ?", ["Croire qu'un système est sûr parce qu'il a un mot de passe et un pare-feu : rien n'est sécurisé à 100 %."]],
  ["Donne les trois éléments de la défense en profondeur.", ["La sécurité en couches.", "Le durcissement.", "La veille et la sensibilisation."]],
  ["Que signifie CID, et son équivalent anglais ?", ["Confidentialité, intégrité, disponibilité.", "En anglais : CIA (confidentiality, integrity, availability)."]],
  ["Une atteinte à la confidentialité : sur quelles données, quelle conséquence ?", ["DPI, imagerie, génétique.", "Une atteinte à la vie privée."]],
  ["Une posologie modifiée par erreur : quel critère est atteint, et quelle conséquence ?", ["L'intégrité.", "Une erreur de soins, souvent non détectable."]],
  ["Le PACS est en panne : quel critère, quelle conséquence ?", ["La disponibilité.", "Un retard de prise en charge."]],
  ["Que résume la formule « données des patients = sécurité du patient » ?", ["Protéger la confidentialité, l'intégrité et la disponibilité des données, c'est protéger le patient lui-même."]],
  ["Donne les trois A de la règle AAA, et la question à laquelle répond chacun.", ["Authentification : qui ?", "Autorisation : quoi ?", "Traçabilité (accounting) : qu'a-t-il fait ?"]],
  ["Une infirmière ouvre le DPI à 7 h : comment s'applique la règle AAA ?", ["Le système sait qui elle est (authentification).", "Ce qu'elle a le droit de voir (autorisation).", "Il garde la trace de ce qu'elle a consulté (traçabilité)."]],
  ["Pourquoi faut-il savoir agir comme un hacker ?", ["C'est la sécurité offensive : connaître les attaques pour mieux se défendre."]],
  ["Qu'est-ce que le dilemme de la défensive ?", ["Une seule faille suffit à l'attaquant, alors qu'on ne peut pas tout protéger.", "Et il faut arbitrer entre une sécurité rigide et l'ouverture du SI."]]
];

// Sécurité, chapitre 3 (id 9) : Le cadre réglementaire
QUESTIONS[9] = [
  ["Qu'est-ce qu'une IIV, et quelle loi la régit ?", ["Une infrastructure d'importance vitale : une entité critique dont l'indisponibilité impacterait gravement le pays.", "La loi 05-20 sur la cybersécurité."]],
  ["Que doivent faire les RSSI des IIV selon la loi 05-20 ?", ["Déclarer leurs SI sensibles auprès de la DGSSI.", "Réaliser une cartographie des risques.", "Procéder à des audits de sécurité.", "Homologuer leurs SIS.", "Faire accepter formellement les risques résiduels."]],
  ["Que prévoit la loi 05-20 pour les établissements publics ?", ["Désigner un RSSI, une politique de sécurité, des audits par PASSI, la déclaration des incidents à l'autorité nationale."]],
  ["Un hôpital public est-il concerné par la loi 05-20 ?", ["Oui : hôpitaux publics, CHU et groupements sanitaires sont des établissements publics qui détiennent des SIS."]],
  ["Qu'est-ce que la DGSSI, et le maCERT ?", ["DGSSI : l'autorité nationale de cybersécurité, rattachée à l'Administration de la défense nationale.", "maCERT : le centre national de veille et de réponse aux incidents."]],
  ["Un rançongiciel paralyse un CHU : qui faut-il prévenir ?", ["La DGSSI (et son maCERT), l'interlocuteur en cas d'incident grave."]],
  ["Qu'est-ce que la DNSSI, et depuis quand s'applique-t-elle ?", ["La directive nationale de la sécurité des SI : un socle de mesures pour les administrations et organismes publics (gouvernance, actifs, accès, réseaux, continuité, conformité).", "Depuis 2014. Elle recoupe largement ISO 27001."]],
  ["Que dit la loi 09-08 des données de santé, et quelle autorité la fait appliquer ?", ["Ce sont des données sensibles : formalités préalables, information des patients, mesures de sécurité, encadrement des transferts hors du Maroc.", "La CNDP."]],
  ["Un fabricant veut copier les données des moniteurs sur son cloud en Europe. Que faut-il ?", ["C'est un transfert hors du Maroc : interdit, sauf sous conditions, avec une autorisation de la CNDP (loi 09-08)."]],
  ["Quels textes encadrent la sécurité d'un dispositif médical importé ?", ["Le marquage CE (règlement UE 2017/745, MDR, annexe I pour la cybersécurité) ou l'autorisation FDA."]],
  ["Quelle norme gère les risques d'un réseau qui incorpore des DM ?", ["IEC 80001-1 : elle répartit les responsabilités entre l'établissement et le fabricant. C'est la norme de métier de l'ingénieur biomédical."]],
  ["Que couvrent ISO/IEC 27001, 27002, 27799 et 27005 ?", ["27001 : le système de management de la sécurité de l'information.", "27002 : les mesures.", "27799 : les spécificités de la santé.", "27005 : la gestion des risques."]],
  ["Quel lien entre le Maroc, le RGPD et la Convention 108 ?", ["Le Maroc a ratifié la Convention 108 en 2019 et la loi 09-08 partage ses principes.", "Le RGPD s'applique en plus avec des données de résidents européens ou un prestataire européen."]],
  ["NIS2 et CRA s'appliquent-ils aux dispositifs médicaux ?", ["Les DM relevant du MDR sont exclus du CRA.", "Ces cadres sont des repères qui influencent les fabricants européens."]]
];

// Sécurité, chapitre 4 (id 10) : Le vocabulaire du risque
QUESTIONS[10] = [
  ["Donne la définition d'une menace, et ses deux types.", ["La cause potentielle d'un incident qui pourrait entraîner des dommages sur un bien si elle se concrétisait.", "Délibérée (personne malveillante) ou accidentelle (perte de service)."]],
  ["Donne la définition d'une vulnérabilité, avec deux exemples.", ["Une faiblesse d'un bien : conception, réalisation, installation, configuration ou utilisation.", "Un OS non patché, un mot de passe faible."]],
  ["Qu'est-ce qu'une attaque ?", ["Une action malveillante contre la sécurité d'un bien : la concrétisation d'une menace, qui exploite une vulnérabilité."]],
  ["Un groupe de rançongiciel vise les hôpitaux ; le PACS tourne sous Windows non corrigé. Classe les deux.", ["Le groupe : une menace.", "Le Windows non corrigé : une vulnérabilité."]],
  ["Donne la définition de la surface d'attaque et ses trois types.", ["L'ensemble des points d'entrée vulnérables qu'un attaquant peut exploiter.", "Physique, numérique, humaine."]],
  ["Un faux technicien au téléphone : quelle surface d'attaque ?", ["La surface humaine (ingénierie sociale)."]],
  ["Donne les huit phases de la cyber kill chain du cours.", ["Reconnaissance.", "Intrusion.", "Exploitation.", "Élévation de privilèges.", "Déplacement latéral.", "Obfuscation.", "Déni de service.", "Exfiltration."]],
  ["Dans la kill chain, que fait l'attaquant au déplacement latéral ?", ["Il utilise des identifiants compromis pour passer d'un système à l'autre."]],
  ["Qu'est-ce que l'obfuscation (anti-forensics) ?", ["L'attaquant cache sa présence et masque son activité."]],
  ["L'équipe repère un scan du réseau : à quelle phase en est l'attaquant ?", ["La reconnaissance, le tout premier pas."]],
  ["Donne la définition du risque et sa formule.", ["La probabilité qu'une menace exploite une vulnérabilité, avec des conséquences négatives.", "Risque = Probabilité × Impact."]],
  ["Donne les quatre niveaux d'impact de la matrice du cours.", ["Mineur, modéré, important, majeur."]],
  ["Explique l'analogie des clés sous le tapis.", ["Vulnérabilité : les clés sous le tapis.", "Menace : l'intrusion.", "Incident : le vol des objets de valeur."]],
  ["Donne la définition d'un incident de sécurité.", ["Un événement malveillant ou accidentel qui compromet la CID, perturbe le fonctionnement normal et entraîne des risques financiers, juridiques, de réputation."]],
  ["Un antivirus bloque une pièce jointe piégée : incident ou événement ?", ["Un événement : la CID n'est pas compromise. Les incidents ne sont qu'une partie des événements."]],
  ["Qu'est-ce qu'un SPOF, à quels niveaux en trouve-t-on, et quel est le remède ?", ["Un point de défaillance unique : un maillon dont la panne interrompt tout.", "Hardware, logiciel, humain.", "La redondance."]]
];

// Sécurité, chapitre 6 (id 12) : Préparer une attaque réseau
QUESTIONS[12] = [
  ["Donne les sept phases de la kill chain de la séance 2.", ["Reconnaissance.", "Armement.", "Livraison.", "Exploitation.", "Installation.", "C2 (pilotage).", "Objectifs."]],
  ["Pourquoi découper une attaque en phases aide-t-il le défenseur ?", ["Chaque phase prépare la suivante : si on en casse une, la chaîne s'arrête."]],
  ["Quelles deux phases sont en rouge sur le schéma du cours, et pourquoi ?", ["L'exploitation : le moment où l'attaquant entre vraiment.", "Les objectifs : le dommage (vol ou chiffrement)."]],
  ["Que se passe-t-il aux phases installation et C2 ?", ["Installation : pose d'une porte dérobée.", "C2 : liaison distante entre l'attaquant et la machine prise."]],
  ["Qu'est-ce que MITRE ATT&CK ?", ["Une base de connaissances publique des techniques réellement observées chez des attaquants."]],
  ["Dans ATT&CK, quelle différence entre tactique et technique ?", ["Tactique : ce que l'attaquant cherche à obtenir (une colonne).", "Technique : le moyen précis qu'il utilise (une case)."]],
  ["Kill chain et ATT&CK : quelle différence d'ordre ?", ["La kill chain suit des phases dans l'ordre.", "ATT&CK n'impose pas d'ordre strict : retours et sauts possibles."]],
  ["Qu'est-ce que la phase de reconnaissance (footprinting) ?", ["La première étape d'une attaque ou d'un test de pénétration : collecter un maximum d'informations sur la cible pour cartographier son infrastructure et trouver ses faiblesses."]],
  ["Reconnaissance passive et active : quelle différence ?", ["Passive : OSINT, sans contact avec la cible (réseaux sociaux, DNS publics).", "Active : avec contact, des paquets envoyés aux machines (Nmap, Nessus, OpenVAS, scan de ports)."]],
  ["Laquelle des deux reconnaissances l'hôpital peut-il voir ?", ["L'active : elle apparaît dans les journaux ou par un IDS, souvent le premier signal d'une attaque.", "La passive ne laisse aucune trace sur son réseau."]],
  ["Donne les quatre fonctionnalités de Nmap.", ["Découverte d'hôtes.", "Scan de ports.", "Détection de services (et de leur version).", "Identification de l'OS."]],
  ["Scan TCP connect et scan SYN : quelle différence ?", ["TCP connect : connexion TCP complète, très visible dans les journaux.", "SYN (« furtif ») : seulement le premier paquet de la poignée de main, plus discret mais visible par un IDS bien réglé."]],
  ["Que teste le scan UDP, et pourquoi est-il souvent ignoré à tort ?", ["Les services sans connexion : DNS, SNMP, NTP.", "Il est plus lent et moins fiable."]],
  ["Pourquoi la détection de version est-elle la plus dangereuse ?", ["Connaître la version exacte d'un logiciel, c'est savoir s'il a une faille connue non corrigée."]]
];

// Sécurité, chapitre 7 (id 13) : Notions de réseaux
QUESTIONS[13] = [
  ["Qu'est-ce que le modèle OSI ?", ["Un cadre conceptuel normatif à 7 couches qui standardise les fonctions de communication réseau entre systèmes hétérogènes."]],
  ["Donne les sept couches OSI, de 7 à 1.", ["Application, présentation, session, transport, réseau, liaison, physique."]],
  ["Donne l'unité de données de chaque couche.", ["Couches 7 à 5 : données.", "Couche 4 : segments.", "Couche 3 : paquets.", "Couche 2 : trames.", "Couche 1 : bits."]],
  ["À quelle couche OSI se trouvent TCP et UDP ? IP et ARP ? Ethernet ?", ["TCP, UDP : couche 4, transport.", "IP, ARP : couche 3, réseau.", "Ethernet : couche 2, liaison."]],
  ["Quel est le rôle de la couche présentation ?", ["Préparer les données : formatage, chiffrement, encodage."]],
  ["Donne les quatre couches TCP/IP et les couches OSI qu'elles regroupent.", ["Application : OSI 7, 6, 5.", "Transport : OSI 4.", "Internet : OSI 3.", "Accès au réseau : OSI 2 et 1."]],
  ["Encapsulation et désencapsulation : que se passe-t-il ?", ["À l'envoi, on descend les couches : chacune ajoute son en-tête.", "À la réception, on remonte : chacune lit et retire son en-tête."]],
  ["Compare IPv4 et IPv6 (taille, notation, configuration).", ["IPv4 : 32 bits, notation à points (192.168.5.18), DHCP ou manuelle.", "IPv6 : 128 bits, notation hexadécimale, autoconfiguration possible."]],
  ["Combien d'adresses IPv4, et comment le calcule-t-on ?", ["N = 2 puissance n, avec n le nombre de bits.", "2 puissance 32 = 4 294 967 296, environ 4,3 milliards."]],
  ["Comment simplifie-t-on une adresse IPv6 ?", ["Les zéros en tête d'un groupe tombent (0000 devient 0).", "Une seule suite de groupes nuls est remplacée par ::."]],
  ["Service, port, protocole, socket : donne une définition courte de chacun.", ["Service : application qui écoute sur un port.", "Port : numéro de 0 à 65 535 qui dirige le trafic vers la bonne application.", "Protocole : règles de formatage et de transmission.", "Socket : adresse IP + port (192.168.1.10:80)."]],
  ["Donne les ports de FTP, SSH, Telnet, SMTP, DNS, HTTP, POP3, IMAP.", ["FTP 20 (données) et 21 (contrôle).", "SSH 22, Telnet 23, SMTP 25.", "DNS 53, HTTP 80.", "POP3 110, IMAP 143."]],
  ["Donne les trois plages de ports.", ["0 – 1023 : ports bien connus.", "1024 – 49 151 : ports réservés.", "49 152 – 65 535 : ports dynamiques."]],
  ["Dans netstat -ano, que veulent dire LISTENING et ESTABLISHED ?", ["LISTENING : un service attend.", "ESTABLISHED : une connexion est ouverte.", "Chaque port en écoute est une porte possible pour un attaquant."]],
  ["Hub, switch, routeur, switch multicouche : à quelle couche travaille chacun ?", ["Hub : couche 1.", "Switch : couche 2.", "Routeur : couche 3.", "Switch multicouche : couches 2 et 3."]],
  ["Quelle table gère un switch ? Et un routeur ?", ["Switch : une table d'adresses MAC.", "Routeur : une table de routage (routage statique et dynamique : RIP, OSPF)."]],
  ["Qu'apporte un switch multicouche ?", ["Commutation rapide et routage : routage inter-VLAN, commutation L2 et L3, sécurité par ACL. Il sert au cœur de réseau."]],
  ["Quels équipements visent les attaques de couche 2 ? Et de couche 3 ?", ["Couche 2 : les switchs (table MAC, ARP, VLAN).", "Couche 3 : les routeurs (adresses IP, ICMP, DNS du routeur)."]]
];

// Sécurité, chapitre 8 (id 14) : Attaques des couches 2 et 3
QUESTIONS[14] = [
  ["Cite les quatre vulnérabilités courantes des équipements réseau.", ["Firmware obsolète ou non corrigé.", "Identifiants par défaut (admin/admin).", "Services de gestion exposés à Internet.", "Configurations par défaut non sécurisées (Telnet, SNMP v1/v2)."]],
  ["Quelles attaques visent un switch (couche 2) ?", ["ARP spoofing / poisoning.", "MAC flooding.", "VLAN hopping."]],
  ["Quelles attaques visent un routeur (couche 3) ?", ["IP spoofing.", "ICMP flood (ping flood).", "Détournement DNS du routeur."]],
  ["Qu'est-ce que le MAC flooding ? Et le VLAN hopping ?", ["MAC flooding : saturer la table MAC du switch.", "VLAN hopping : sauter d'un VLAN à un autre."]],
  ["Qu'est-ce que l'IP spoofing ?", ["L'attaquant falsifie l'adresse IP source dans l'en-tête du paquet."]],
  ["De quoi une attaque de couche 2 a-t-elle besoin ?", ["Seulement d'une présence sur le bon segment réseau, y compris par un Wi-Fi mal isolé. Pas besoin de casser un mot de passe."]],
  ["Comment fonctionne ARP normalement ?", ["ARP Request en broadcast : « Qui est 192.168.1.1 ? ».", "ARP Reply en unicast : « Mon adresse MAC est … ».", "La correspondance IP – MAC est rangée dans le cache ARP."]],
  ["Qu'est-ce qu'un gratuitous ARP ? Un proxy ARP ?", ["Gratuitous ARP : une annonce envoyée sans qu'on l'ait demandée.", "Proxy ARP : un mandataire répond à la place d'une autre machine (à désactiver sur les routeurs)."]],
  ["Comment se déroule une attaque ARP spoofing ?", ["Le hacker envoie de faux gratuitous ARP aux deux victimes, en associant leur IP à sa propre MAC.", "Leurs caches sont mis à jour sans vérification : il se retrouve au milieu (MitM) et relaie le trafic."]],
  ["D'où vient la faiblesse d'ARP ?", ["Aucune authentification, et une machine accepte une réponse qu'elle n'a pas demandée."]],
  ["Donne les quatre protections contre l'ARP spoofing.", ["DHCP Snooping.", "DAI (Dynamic ARP Inspection).", "Segmentation par VLAN.", "Entrées ARP statiques pour les équipements critiques."]],
  ["Que fait la DAI, et sur quoi s'appuie-t-elle ?", ["Le switch intercepte et vérifie tous les paquets ARP.", "Il les compare à une base fiable générée par le DHCP Snooping."]],
  ["Qu'est-ce qu'un ping flood ? Et quand devient-il une DDoS ?", ["Un déni de service : submerger la cible de demandes d'écho ICMP.", "DDoS quand le trafic vient de plusieurs appareils."]],
  ["Pourquoi ICMP se prête-t-il au déni de service ?", ["Sans connexion : aucune session à établir.", "Réponse obligatoire : chaque demande fait travailler la cible.", "Pas d'authentification de la source (IP spoofing possible)."]],
  ["Comment se protéger d'une inondation ICMP, et quel critère est touché ?", ["Limiter ou désactiver les réponses ICMP, utiliser des solutions anti-DDoS.", "La disponibilité."]]
];

// Sécurité, chapitre 9 (id 15) : Couches 4 à 7, Wi-Fi et télémaintenance
QUESTIONS[15] = [
  ["Pourquoi FTP (21) et Telnet (23) sont-ils visés ?", ["Ils transmettent en clair, sans chiffrement : sniffing et vol de données."]],
  ["SSH (22), SMTP (25), DNS (53) : pourquoi chacun est-il visé ?", ["SSH : force brute pour accéder aux serveurs.", "SMTP : spam et phishing.", "DNS : attaques DDoS."]],
  ["Quels ports visent les rançongiciels sous Windows ? Quel exemple ?", ["NetBIOS 137 – 139 et SMB 445.", "WannaCry exploitait SMBv1 sur le port 445."]],
  ["À quoi sont vulnérables HTTP / HTTPS (80 / 443) ?", ["Aux injections (XSS) et au détournement de session."]],
  ["Cite les six attaques des couches 4 à 7.", ["Scan de ports.", "Man-in-the-Middle.", "Déni de service (DDoS).", "Exploitation de services (rançongiciel).", "Détournement DNS.", "Exploitation de vulnérabilités non corrigées."]],
  ["Que fait le DNS, et sur quel port ?", ["Il traduit un nom de site en adresse IP.", "UDP port 53 (et TCP)."]],
  ["Décris la résolution d'une requête DNS.", ["Le client demande à son résolveur.", "Le résolveur interroge le serveur racine, puis le TLD, puis le serveur du domaine.", "Il renvoie l'adresse au client et la garde en cache."]],
  ["Qu'est-ce que l'empoisonnement du cache DNS, et pourquoi est-il si dangereux ?", ["Des données falsifiées sont introduites dans le cache d'un résolveur, qui redirige vers des sites malveillants.", "Une seule fausse réponse acceptée sert à tous les utilisateurs tant qu'elle reste en mémoire."]],
  ["Comment se protéger de l'empoisonnement DNS ?", ["Administrateurs : activer DNSSEC, mettre à jour les serveurs, résolveurs réputés.", "Utilisateurs : ipconfig /flushdns, VPN, résolveur sûr (1.1.1.1, 8.8.8.8)."]],
  ["Faille non corrigée et 0-day : quelle différence ?", ["Faille non corrigée : exploitée avant que le correctif soit développé ou appliqué.", "0-day : exploitée avant même que l'éditeur connaisse la faille."]],
  ["Pourquoi la fenêtre entre correctif et installation est-elle longue à l'hôpital ?", ["Fenêtres de maintenance serrées.", "DM qu'on ne peut pas corriger sans le fabricant."]],
  ["Qu'a de nouveau PHP2Shell (octobre 2026) ?", ["L'usage de l'IA pour trouver et exploiter des failles zero-day « dormantes » dans PHP (environ 70 % du web)."]],
  ["Rogue AP et evil twin : quelle différence ?", ["Rogue AP : un point d'accès non autorisé branché sur le réseau filaire, volontaire ou non (porte dérobée Wi-Fi).", "Evil twin : un point d'accès de l'attaquant qui copie le SSID légitime avec un signal plus fort, malveillant."]],
  ["Classe les protocoles Wi-Fi du plus faible au plus sûr.", ["WEP (obsolète, cassé en minutes).", "WPA (TKIP, vulnérable).", "WPA2 (vulnérable à KRACK).", "WPA3 (le plus robuste)."]],
  ["Qu'est-ce que l'attaque KRACK ?", ["L'attaquant force la victime à réutiliser une clé de chiffrement déjà utilisée : il déchiffre le trafic WPA2 sans connaître le mot de passe."]],
  ["Quelle faille touche WPA3 ?", ["Les attaques par canal auxiliaire : mesurer le temps ou la mémoire du routeur pour deviner des indices sur le mot de passe."]],
  ["Pourquoi la télémaintenance est-elle un risque majeur ? Donne l'exemple du cours.", ["Elle présente une surface d'attaque active.", "Un identifiant VPN du fabricant volé par hameçonnage chez un sous-traitant donne un accès direct, légitime en apparence, au réseau biomédical."]],
  ["Qu'ont en commun le Wi-Fi et la télémaintenance ?", ["Ils étendent le réseau de l'hôpital au-delà de ses murs physiques."]],
  ["Cite des manques d'organisation qui fragilisent un réseau hospitalier.", ["Pas de politique de sécurité de l'information.", "Pas de politique de correctifs et de mises à jour.", "Pas d'analyse des risques.", "Pas de procédures de gestion des accès."]],
  ["Et les manques techniques, de conception et physiques ?", ["Pas de cryptographie, équipements mal configurés.", "Conception aléatoire, administration sans maîtrise de la sécurité.", "Sécurité physique des équipements négligée."]]
];

// Sécurité, chapitre 10 (id 16) : Cloisonner le réseau
QUESTIONS[16] = [
  ["Quel est l'objectif de la séance 3 ?", ["Donner des recommandations pour la conception et la configuration du réseau hospitalier, pour qu'il soit le moins vulnérable possible."]],
  ["Quels objectifs de sécurité intégrer à la conception d'un réseau ?", ["Le triangle d'or (confidentialité, intégrité, disponibilité) plus la traçabilité."]],
  ["Quand faut-il intégrer la sécurité dans un réseau ?", ["Dès la phase de conception, pas une fois qu'il est installé."]],
  ["Qu'est-ce que le cloisonnement, et quels sont ses deux moyens ?", ["Séparer le réseau en domaines physiques et logiques, chacun protégé par un périmètre de sécurité.", "Les VLAN et la DMZ."]],
  ["Qu'est-ce qu'un VLAN ?", ["Une technologie qui segmente un réseau physique unique en plusieurs réseaux logiques indépendants."]],
  ["À quoi sert le mode trunk ?", ["À relier les switchs : un seul lien transporte le trafic de tous les VLAN, chaque trame portant l'étiquette de son VLAN."]],
  ["Comment deux VLAN communiquent-ils ?", ["Par le routage inter-VLAN : un routeur ou un switch de couche 3, qui peut filtrer ce qui passe."]],
  ["Quelles sont les deux vulnérabilités des VLAN ?", ["Le VLAN hopping : envoyer du trafic d'un VLAN à un autre.", "Le double tagging : deux étiquettes VLAN pour contourner le switch."]],
  ["Donne les bonnes pratiques de sécurité des VLAN.", ["Désactiver le DTP.", "Ne jamais utiliser le VLAN 1 comme VLAN natif.", "Désactiver les ports non utilisés, limiter l'accès.", "Un VLAN de gestion dédié, distinct du VLAN 1.", "Limiter le nombre de VLAN au strict nécessaire."]],
  ["Pourquoi désactiver le DTP ?", ["Pour empêcher la négociation automatique des trunks : un poste ne peut plus se faire passer pour un switch."]],
  ["Qu'est-ce qu'une DMZ ?", ["Un sous-réseau intermédiaire, zone tampon entre Internet (non fiable) et le réseau local (fiable)."]],
  ["Que met-on dans une DMZ, et pourquoi deux pare-feu ?", ["Les services publics : web, mail, DNS.", "Si le serveur de la DMZ est compromis, l'attaquant bute encore sur le second pare-feu avant les données."]],
  ["Le portail de rendez-vous en ligne de l'hôpital : où le placer ?", ["Dans la DMZ, jamais à côté de la base des dossiers patients."]],
  ["Donne les cinq règles du cours pour cloisonner un réseau hospitalier.", ["Faire une analyse des risques.", "Subdiviser selon la criticité des informations.", "Subdiviser selon les niveaux de sécurité des accès (DMZ, interne, critique).", "Dédier une zone d'administration séparée.", "Tenir compte du cloisonnement dans toute extension."]],
  ["Pourquoi l'analyse des risques vient-elle en premier ?", ["C'est elle qui dit quelles zones sont critiques."]]
];

// Sécurité, chapitre 11 (id 17) : Défense en profondeur et architectures
QUESTIONS[17] = [
  ["Donne la définition de la défense en profondeur.", ["Des barrières selon la criticité du bien à protéger, en couches : si une couche est franchie, les autres peuvent réagir."]],
  ["Cite les couches de défense du cours.", ["Sécurité physique.", "Pare-feu.", "IDS / IPS.", "VPN.", "Journalisation, supervision.", "Solutions antivirales."]],
  ["IDS et IPS : quelle différence ?", ["IDS : il détecte les comportements d'attaque.", "IPS : il les bloque."]],
  ["Qu'est-ce qu'un VPN, que fournit-il et qu'utilise-t-il ?", ["Un tunnel chiffré entre un appareil et Internet, qui masque l'adresse IP et les données.", "Il fournit authentification, intégrité, confidentialité.", "Il utilise chiffrement, encapsulation, masquage IP."]],
  ["Donne les trois protocoles VPN du cours et le point fort de chacun.", ["IKEv2/IPsec : stabilité, idéal sur mobile lors des changements de réseau.", "WireGuard : moderne, open source, très rapide, la nouvelle norme.", "OpenVPN : robuste, polyvalent, standard pour la confidentialité."]],
  ["Qu'est-ce qu'IPsec ?", ["Une suite de protocoles qui sécurise les communications en authentifiant et en chiffrant chaque paquet IP."]],
  ["IKE, ESP, AH : quel rôle pour chacun ?", ["IKE (plan de contrôle) : négocie les paramètres et établit les clés.", "ESP : chiffre, valide et authentifie les données.", "AH : valide et authentifie, sans chiffrer."]],
  ["Mode transport et mode tunnel d'IPsec : quelle différence ?", ["Transport : l'en-tête IP original reste visible, seules les données sont chiffrées.", "Tunnel : tout le paquet est chiffré sous un nouvel en-tête IP. C'est le mode des VPN entre sites."]],
  ["Qu'est-ce que le SD-WAN, et quel est son principe ?", ["L'architecture moderne pour connecter des sites distants.", "Il virtualise le contrôle du réseau : plusieurs liaisons (fibre, 4G/5G, VSAT) pilotées par logiciel."]],
  ["Dans un SD-WAN, que sont l'overlay et l'underlay ?", ["Overlay : les tunnels IPsec chiffrés.", "Underlay : le réseau de transport (fibre ou MPLS, Internet, 4G/5G)."]],
  ["Donne les trois niveaux de l'architecture tri-tiers.", ["Présentation (DMZ) : reverse proxy, WAF, portail patient.", "Application : serveurs DPI, API, moteur d'interface.", "Données : bases de données, stockage PACS."]],
  ["Quel est le bénéfice du tri-tiers ?", ["Chaque niveau ne parle qu'au niveau voisin : un serveur web piraté n'atteint pas directement la base de données."]],
  ["Donne les trois principes du zero trust.", ["Personne n'est approuvé d'office, sur site ou à distance.", "Micro-segmentation en îlots de sécurité.", "Contrôle d'accès dynamique (ZTNA) qui remplace les VPN, vérifié à chaque demande."]],
  ["Dans le schéma zero trust, que font le PEP et le PDP ?", ["Le PEP (passerelle ZTNA) applique la décision à chaque session.", "Le PDP prend la décision, à partir de l'identité + MFA, de la conformité du poste et du contexte de risque."]],
  ["Un poste du bureau des entrées est infecté : qu'apporte le zero trust ?", ["La micro-segmentation empêche le rançongiciel de se propager horizontalement aux autres postes et aux serveurs."]],
  ["SD-WAN, tri-tiers, zero trust : à quelle question répond chacun ?", ["SD-WAN : comment relier les sites ?", "Tri-tiers : où placer les serveurs, quels flux autoriser ?", "Zero trust : à qui faire confiance, et quand ?"]],
  ["Un tunnel chiffré SD-WAN, est-ce du zero trust ?", ["Non : dans l'overlay, les sites se font souvent confiance. Un rançongiciel peut remonter d'un centre vers l'hôpital : il faut des segments séparés et un pare-feu interne."]],
  ["Qu'est-ce que le modèle de Purdue, et dans quelle norme est-il intégré ?", ["Un standard pour structurer les réseaux industriels et séparer l'OT de l'IT.", "La norme ISA/IEC 62443."]],
  ["Donne les niveaux du modèle de Purdue.", ["5 et 4 : IT (entreprise).", "3.5 : DMZ industrielle.", "3 : opérations (historian).", "2 : supervision (SCADA, IHM).", "1 : contrôle (PLC, RTU, DCS).", "0 : processus physique (capteurs, actionneurs)."]],
  ["Comment applique-t-on Purdue à la sécurité réseau ?", ["Pare-feu industriels à chaque frontière.", "Une DMZ industrielle (IDMZ) stricte.", "Inspection profonde des protocoles (DPI).", "Accès distants (télémaintenance) sécurisés."]]
];

// Sécurité, chapitre 12 (id 18) : Gestion centralisée et disponibilité
QUESTIONS[18] = [
  ["Qu'est-ce qu'une gestion réseau centralisée, et qu'apporte-t-elle ?", ["Piloter configuration, accès, supervision, journalisation et correctifs de tous les équipements depuis une plateforme commune.", "Cohérence, visibilité, rapidité de réaction."]],
  ["Pourquoi le plan de gestion est-il la cible numéro un ?", ["Un attaquant qui obtient un accès d'administration sur un pare-feu ou un switch peut changer les règles et contourner toute la segmentation."]],
  ["Quelle politique pour les accès d'administration ?", ["Comptes nominatifs, moindre privilège, MFA.", "Aucun compte partagé, accès uniquement via le bastion, sessions enregistrées."]],
  ["Quels protocoles d'administration sont autorisés, et lesquels sont interdits ?", ["Autorisés : SSH, HTTPS, SNMPv3.", "Interdits : Telnet, HTTP, SNMP v1/v2c, TFTP."]],
  ["Comment doit être gérée la configuration des équipements ?", ["Une configuration de référence durcie et versionnée.", "Sauvegarde automatique, détection de toute dérive, benchmarks CIS comme base."]],
  ["Comment doit se faire un changement sur le réseau ?", ["Demandé, validé, planifié, réversible : fenêtre de maintenance, plan de retour arrière, trace de qui a changé quoi."]],
  ["Pourquoi faut-il une horloge unique (NTP) ?", ["Pour reconstituer une attaque en mettant bout à bout les journaux de plusieurs équipements : s'ils ne sont pas à la même heure, l'enchaînement devient illisible."]],
  ["Comment gérer correctifs et vulnérabilités ?", ["Inventaire à jour, classement selon la criticité.", "Veille (constructeurs, bulletins DGSSI / maCERT), scan des vulnérabilités, délai maximal de correction par gravité."]],
  ["Comment gérer les secrets ?", ["Aucun mot de passe en clair, rotation.", "Coffre-fort de secrets, clés SSH et certificats gérés par une PKI."]],
  ["Associe chaque besoin à un outil du cours : authentification, supervision, configuration, vulnérabilités.", ["Authentification : serveur AAA (FreeRADIUS, NAC).", "Supervision : Zabbix, Centreon.", "Configuration : Ansible.", "Vulnérabilités : OpenVAS, Nessus."]],
  ["Pourquoi la plateforme de gestion doit-elle être la mieux protégée du réseau ?", ["C'est un point unique de défaillance et de compromission."]],
  ["Comment gérer les accès de maintenance des DM par le fabricant ?", ["Par le même bastion, avec des accès limités dans le temps."]],
  ["Quels sont les deux autres points de vigilance du cours ?", ["L'hôpital fonctionne 24 h/24 : les fenêtres de maintenance se négocient avec les services de soins.", "Une politique non vérifiée n'existe pas : sans détection de dérive ni audit, les configurations divergent."]],
  ["Qu'est-ce qui menace la disponibilité d'un réseau ?", ["Les cyberattaques (déni de service, rançongiciel).", "Les pannes d'infrastructure.", "Les erreurs humaines et d'exploitation.", "Une architecture non adaptée."]],
  ["Donne les trois leviers de la disponibilité.", ["Supprimer les SPOF.", "Empêcher leur dégradation.", "Maîtriser la restauration après incident."]],
  ["Comment supprimer les SPOF au niveau des équipements ?", ["Cœur de réseau en paire (stacking, VSS, MLAG).", "Pare-feu en haute disponibilité actif/passif (CARP, VRRP, HSRP).", "Alimentations doubles sur onduleurs et groupe électrogène."]],
  ["Et au niveau des liens ?", ["Agrégation (LACP).", "Double attachement des serveurs critiques.", "Deux opérateurs aux cheminements physiques différents.", "SD-WAN pour basculer entre fibre et 4G/5G."]],
  ["Pourquoi deux opérateurs doivent-ils avoir des cheminements différents ?", ["Si les deux fibres passent dans la même tranchée, un seul coup de pelleteuse coupe les deux."]],
  ["Et au niveau de la topologie et des services ?", ["Topologie : anneaux RSTP/MSTP, routage OSPF/BGP, BFD (panne détectée en moins d'une seconde).", "Services : DNS, DHCP, NTP, annuaire en double ; DPI et PACS en cluster ou derrière un répartiteur de charge."]]
];
