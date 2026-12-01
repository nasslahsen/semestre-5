/*
 * Schémas du module Informatique médicale (dessinés par commun/js/schema.js) : une entrée par <div class="schema" id="sc-...">.
 */
window.SCHEMAS = {
  /* ---------- Lab 1 : sécurité de la couche 2 ---------- */
  "sc-lab1-couches": { titre: "Chaque menace de la couche 2 a sa parade",
    cols: [[{ id: "m1", t: "Équipement inconnu", s: "branché sur une prise" },
            { id: "m2", t: "Personne non identifiée", s: "prise ou Wi-Fi" },
            { id: "m3", t: "Serveur DHCP pirate", s: "fausse passerelle" },
            { id: "m4", t: "Usurpation ARP", s: "homme du milieu" }],
           [{ id: "p1", t: "Port security", s: "exercice 1", k: "doux" },
            { id: "p2", t: "AAA, 802.1X", s: "exercice 2", k: "doux" },
            { id: "p3", t: "DHCP snooping", s: "exercice 3", k: "doux" },
            { id: "p4", t: "DAI", s: "exercice 4", k: "doux" }]],
    liens: [["m1", "p1"], ["m2", "p2"], ["m3", "p3"], ["m4", "p4"]] },

  "sc-lab1-deploiement": { titre: "Ordre de déploiement dans un hôpital",
    cols: [[{ id: "i", t: "Inventaire", s: "IP, MAC, ports", k: "fort" }],
           [{ id: "ps", t: "Port security", s: "restrict sur\nles postes critiques" }],
           [{ id: "ds", t: "DHCP snooping", s: "ports de confiance" }],
           [{ id: "dai", t: "DAI", s: "mêmes VLAN" }],
           [{ id: "x", t: "802.1X ou MAB", s: "d'abord\nen observation" }],
           [{ id: "siem", t: "Supervision", s: "SIEM, tests\nde restauration", k: "doux" }]],
    liens: [["i", "ps"], ["ps", "ds"], ["ds", "dai"], ["dai", "x"], ["x", "siem"]] }
};
