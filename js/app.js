// =====================================================================
//  APP.JS — LE « CHEF D'ORCHESTRE » DU SITE
// =====================================================================
//
//  Ce fichier est le premier à s'exécuter. Il ne fabrique rien lui-même :
//  il appelle, dans le bon ordre, les « cuisiniers » (les modules).
//
//  Schéma de ce qui se passe quand quelqu'un ouvre le site :
//
//   1. Le navigateur affiche l'ÉCRAN D'ACCUEIL (#accueil-chargement,
//      défini dans index.html). Le site, lui, se construit derrière.
//   2. Ce fichier construit toutes les sections du site à partir
//      de hotel.config.js (nom, chambres, services, photos...).
//   3. Quand tout est construit ET que les photos sont arrivées
//      (ou qu'on a trop attendu), on ajoute la classe « site-pret »
//      sur <html>. Le CSS fait alors disparaître l'écran d'accueil.
//   4. Si UNE étape plante, on affiche un message d'erreur poli
//      au lieu d'une page cassée ou blanche.
//
// =====================================================================


// ---------------------------------------------------------------------
// 1. IMPORTATION DES OUTILS
//    « import » = aller chercher une fonction écrite dans un autre fichier.
// ---------------------------------------------------------------------

import {
    afficherIdentite,
    appliquerTheme
} from "./core/moteur.js";

import { HOTEL_CONFIG } from "./config/hotel.config.js";

import { afficherCouverture } from "./modules/couverture.js";
import { afficherChambres } from "./modules/chambres.js";
import { afficherServices } from "./modules/services.js";
import { afficherGalerie } from "./modules/galerie.js";
import { afficherInformations } from "./modules/informations.js";
import { afficherReservation } from "./modules/reservation.js";
import { afficherDetailsServices } from "./modules/details-services.js";
import "./modules/panier-reservation.js";
import { initialiserHeader } from "./modules/header.js";

import { afficherFooter } from "./modules/footer.js";
import { afficherLocalisation } from "./modules/localisation.js";
import { initialiserSEO } from "./modules/seo.js";

// ---------------------------------------------------------------------
// 2. RÉGLAGES DE L'ÉCRAN D'ACCUEIL (en millisecondes : 1000 = 1 seconde)
// ---------------------------------------------------------------------

// Durée minimale d'affichage de l'écran d'accueil.
// Sans ça, sur une connexion rapide, il clignoterait à peine
// et le visiteur verrait un « flash » au lieu d'une belle entrée.
const DUREE_MINIMUM_ACCUEIL = 1500;

// Durée maximale d'attente des photos.
// Sur une connexion lente, on n'attend pas les photos indéfiniment :
// passé ce délai, on montre le site quand même.
const DUREE_MAXIMUM_PHOTOS = 6000;


// ---------------------------------------------------------------------
// 3. RÉCUPÉRER LES ZONES DE LA PAGE UTILISÉES ICI
// ---------------------------------------------------------------------

// Le message d'erreur (caché tant qu'il n'y a pas de problème).
const messageErreur = document.querySelector("#erreur-site");

// L'endroit de l'écran d'accueil où s'écrit le nom de l'hôtel.
const nomHotelChargement = document.querySelector("#nom-hotel-chargement");


// ---------------------------------------------------------------------
// 4. FONCTIONS D'AIDE
// ---------------------------------------------------------------------

// Attendre un certain temps. Utilisable avec « await ».
// Exemple : await attendre(1000)  → on patiente 1 seconde.
function attendre(duree) {
    return new Promise(resolve => setTimeout(resolve, duree));
}

// Attendre que TOUTES les photos de la page soient chargées.
// L'événement « load » du navigateur signifie exactement ça.
function attendrePhotos() {

    return new Promise(resolve => {

        // Si la page a déjà tout chargé, on n'attend pas.
        if (document.readyState === "complete") {
            resolve();
            return;
        }

        // Sinon, on attend l'événement « load » (une seule fois).
        window.addEventListener("load", resolve, { once: true });
    });
}

// Ouvrir le « rideau » : on dit au CSS que le site est prêt.
// (Voir « html.site-pret #accueil-chargement » dans style.css)
function afficherLeSite() {
    document.documentElement.classList.add("site-pret");
}

// Afficher le message d'erreur à la place du site.
function afficherErreur(erreur) {

    // On garde la vraie erreur dans la console (pour le développeur).
    console.error("Erreur pendant la construction du site :", erreur);

    // Cette classe fait disparaître tout le site, sauf le message
    // (voir « body.site-en-erreur » dans style.css).
    document.body.classList.add("site-en-erreur");
    messageErreur.hidden = false;

    // On enlève l'écran d'accueil pour que le message soit visible.
    afficherLeSite();
}


// ---------------------------------------------------------------------
// 5. CONSTRUCTION DU SITE
// ---------------------------------------------------------------------

try {

    // Écrire le nom de l'hôtel sur l'écran d'accueil.
    nomHotelChargement.textContent = HOTEL_CONFIG.nom;
    initialiserSEO();
    // --- 5.1 Le thème (couleurs + classes de style sur <html>) ---
    appliquerTheme();
    initialiserHeader();

    // --- 5.2 Les informations générales ---
    afficherIdentite();
    afficherCouverture();

    // --- 5.3 Les rubriques du site ---
    afficherChambres();
    afficherServices();
    afficherDetailsServices();
    afficherGalerie();
    afficherInformations();
    afficherReservation();
    afficherLocalisation();
    afficherFooter();
    

    // --- 5.4 Montrer le site quand tout est prêt ---
    //
    // On attend DEUX choses en même temps :
    //   a) le minimum d'affichage de l'écran d'accueil,
    //   b) que les photos soient chargées (mais pas plus de 6 s).
    //
    // « Promise.all » = attendre que les deux soient terminées.
    // « Promise.race » = prendre la première qui se termine.
    Promise.all([

        attendre(DUREE_MINIMUM_ACCUEIL),

        Promise.race([
            attendrePhotos(),
            attendre(DUREE_MAXIMUM_PHOTOS)
        ])

    ]).then(afficherLeSite);

} catch (erreur) {

    // Une étape a planté : on affiche le message d'erreur.
    afficherErreur(erreur);
}
