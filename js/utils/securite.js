// =====================================================================
//  SECURITE.JS — LA « BOÎTE À OUTILS DE SÉCURITÉ » DU SITE
// =====================================================================
//
//  POURQUOI CE FICHIER ?
//  ---------------------
//  Un site statique (sans serveur à nous) n'a pas de « pare-feu » à
//  régler : un pare-feu protège un SERVEUR, et ici le serveur est celui
//  de l'hébergeur (Cloudflare, Netlify...). Par contre, le code qui
//  tourne dans le NAVIGATEUR du visiteur peut être attaqué de plusieurs
//  façons. Ce fichier regroupe, à UN SEUL endroit, tous les gardiens :
//
//   1. echapper()           → empêche qu'un texte soit pris pour du CODE
//                             (attaque « XSS » : injection de script).
//   2. nettoyerLigne(),
//      nettoyerTexte()      → nettoient ce que tape le visiteur
//                             (caractères invisibles, longueur excessive).
//   3. nettoyerTelephone(),
//      emailValide()        → vérifient la forme d'un téléphone / e-mail.
//   4. urlSure()            → n'accepte que les liens https:// ou les
//                             chemins du site (refuse « javascript: »).
//   5. chambreDepuisConfig()→ reconstruit une chambre du panier à partir
//                             de la FICHE de l'hôtel : le prix ne peut
//                             plus être falsifié dans le navigateur.
//   6. construireLienWhatsApp(), ouvrirLienExterne()
//                           → fabriquent et ouvrent le lien WhatsApp de
//                             façon sûre.
//   7. LIMITES              → les plafonds (nombre de nuits, de chambres...).
//
//  IDÉE À RETENIR (la règle d'or de la sécurité web) :
//  ----------------------------------------------------
//  « NE JAMAIS FAIRE CONFIANCE À CE QUI VIENT DE L'EXTÉRIEUR. »
//  Est « extérieur » : ce que tape le visiteur, ce qui est enregistré
//  dans son navigateur (localStorage), et même les textes de la fiche
//  quand un jour le client pourra la modifier lui-même.
//
//  COMMENT S'EN SERVIR (exemple) :
//     import { echapper } from "../utils/securite.js";
//     zone.innerHTML = `<h3>${echapper(chambre.nom)}</h3>`;
//
// =====================================================================

import { HOTEL_CONFIG } from "../config/hotel.config.js";


// ---------------------------------------------------------------------
// 1. LES LIMITES (modifiables ici, à un seul endroit)
// ---------------------------------------------------------------------
//
// Pourquoi des limites ? Sans plafond, quelqu'un pourrait coller un
// texte de 5 millions de lettres dans un champ, ou demander 9999 nuits :
// le site ralentirait, et le lien WhatsApp deviendrait trop long pour
// fonctionner (une adresse web ne doit pas dépasser environ 2000 signes).

export const LIMITES = {

    // Longueur maximale du nom saisi par le visiteur.
    nom: 80,

    // Longueur maximale d'un numéro de téléphone saisi.
    telephone: 20,

    // Longueur maximale d'une adresse e-mail (la norme dit 254).
    email: 120,

    // Longueur maximale du message envoyé sur WhatsApp.
    // (Au-delà, on coupe la fin : voir construireLienWhatsApp.)
    messageWhatsApp: 1500,

    // Nombre de nuits maximum pour une demande en ligne.
    // Pour un séjour plus long, le visiteur appelle l'hôtel.
    nuitsMax: 60,

    // Nombre de voyageurs maximum pour une demande en ligne.
    voyageursMax: 20,

    // Nombre de chambres identiques maximum dans le panier.
    quantiteMax: 20,

    // Jusqu'à combien de jours à l'avance on accepte une arrivée (2 ans).
    joursReservationMax: 730
};


// ---------------------------------------------------------------------
// 2. ÉCHAPPER : TRANSFORMER UN TEXTE EN TEXTE « INOFFENSIF »
// ---------------------------------------------------------------------
//
// Le problème : quand on écrit  zone.innerHTML = `<p>${texte}</p>`,
// le navigateur lit « texte » comme du HTML. Si « texte » vaut
//     <img src=x onerror="voler()">
// le navigateur EXÉCUTE ce code. C'est une attaque XSS.
//
// La solution : remplacer les caractères dangereux par leur version
// « décorative » (on les appelle des entités HTML) :
//     &  →  &amp;      <  →  &lt;      >  →  &gt;
//     "  →  &quot;     '  →  &#039;    `  →  &#096;
// Le navigateur AFFICHE alors les signes tels quels, sans les exécuter.
//
// L'opérateur « ?? "" » veut dire : « si la valeur est vide (null ou
// undefined), prends un texte vide » — pour ne jamais écrire « undefined ».

const TABLE_ECHAPPEMENT = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
    "`": "&#096;"
};

export function echapper(valeur) {

    return String(valeur ?? "").replace(/[&<>"'`]/g, function (caractere) {
        return TABLE_ECHAPPEMENT[caractere];
    });
}


// ---------------------------------------------------------------------
// 3. NETTOYER CE QUE TAPE LE VISITEUR
// ---------------------------------------------------------------------

// Les « caractères de contrôle » sont des signes invisibles (retour
// arrière, fin de texte...) qui n'ont rien à faire dans un nom.
// Les écritures \u0000-\u0008 etc. sont des numéros de caractères.
// On garde volontairement \n (retour à la ligne, \u000A) pour nettoyerTexte.
const CONTROLES_SAUF_LIGNE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

// Les caractères qui permettent de « tromper l'œil » : texte écrit de
// droite à gauche, espaces de largeur zéro... Utilisés pour falsifier un
// message. On les enlève aussi.
const CARACTERES_TROMPEURS = /[​-‏‪-‮⁦-⁩﻿]/g;

// Nettoie un texte sur UNE SEULE LIGNE (un nom par exemple) :
//  - convertit en texte, enlève les signes invisibles/trompeurs ;
//  - transforme les retours à la ligne en espaces (sinon quelqu'un
//    pourrait « fabriquer » de fausses lignes dans le message WhatsApp,
//    par exemple une fausse ligne « TOTAL ESTIMÉ : 0 FCFA ») ;
//  - réduit les espaces multiples ; coupe à la longueur maximale.
export function nettoyerLigne(valeur, longueurMax = LIMITES.nom) {

    return String(valeur ?? "")
        .replace(CARACTERES_TROMPEURS, "")
        .replace(CONTROLES_SAUF_LIGNE, "")
        .replace(/[\r\n\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim()
        .slice(0, longueurMax);
}

// Nettoie un texte sur PLUSIEURS lignes (le message final) : garde les
// retours à la ligne mais enlève signes invisibles et lignes vides en
// excès (plus de 2 d'affilée).
export function nettoyerTexte(valeur, longueurMax = LIMITES.messageWhatsApp) {

    return String(valeur ?? "")
        .replace(CARACTERES_TROMPEURS, "")
        .replace(CONTROLES_SAUF_LIGNE, "")
        .replace(/\r\n?/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
        .slice(0, longueurMax);
}

// Garde seulement les chiffres : « +229 01 29 41 23 40 » → « 229012941234 ».
// Sert pour le numéro WhatsApp de l'hôtel (le format wa.me l'exige).
export function chiffresSeulement(valeur) {
    return String(valeur ?? "").replace(/\D/g, "");
}

// Nettoie un téléphone saisi : on garde chiffres, +, espaces, points,
// tirets et parenthèses. Renvoie "" si le résultat est trop court
// (moins de 8 chiffres) ou trop long (plus de 15 : maximum international).
export function nettoyerTelephone(valeur) {

    const propre = String(valeur ?? "")
        .replace(/[^\d+\-().\s]/g, "")
        .replace(/\s{2,}/g, " ")
        .trim()
        .slice(0, LIMITES.telephone);

    const nombreChiffres = chiffresSeulement(propre).length;

    if (nombreChiffres < 8 || nombreChiffres > 15) {
        return "";
    }

    return propre;
}

// Vérifie grossièrement la FORME d'un e-mail : « quelquechose@domaine.xx ».
// (On ne peut pas savoir si l'adresse existe vraiment, seulement sa forme.)
export function emailValide(valeur) {

    const texte = String(valeur ?? "").trim();

    return texte.length <= LIMITES.email &&
        /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(texte);
}

// Renvoie un nombre entier entre un minimum et un maximum.
// Si la valeur n'est pas un nombre, renvoie la valeur par défaut.
// Exemple : entierBorne("abc", 1, 20, 1) → 1 ; entierBorne(500, 1, 20, 1) → 20.
export function entierBorne(valeur, minimum, maximum, parDefaut = minimum) {

    const nombre = Math.floor(Number(valeur));

    if (!Number.isFinite(nombre)) {
        return parDefaut;
    }

    return Math.min(maximum, Math.max(minimum, nombre));
}

// Vérifie qu'une date « AAAA-MM-JJ » existe vraiment (pas le 31 février)
// et renvoie un objet Date (à midi, pour éviter les décalages d'heure),
// ou null si la date est invalide.
export function dateValide(texte) {

    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(texte ?? ""))) {
        return null;
    }

    const date = new Date(texte + "T12:00:00");

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    // Contrôle retour : JavaScript « corrige » 2026-02-31 en 2026-03-03.
    // On compare donc le texte de départ avec la date reconstruite.
    const reconstruite =
        date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");

    return reconstruite === texte ? date : null;
}


// ---------------------------------------------------------------------
// 4. LIENS SÛRS
// ---------------------------------------------------------------------
//
// Un lien peut être piégé : « javascript:voler() » exécute du code quand
// on clique ; « data:text/html,... » ouvre une page fabriquée.
// urlSure() n'accepte que :
//   - un chemin du site : « images/hotels/facade.jpg » ;
//   - une adresse « https://... » (et, si on le précise, seulement
//     certains sites : la liste « hotesAutorises »).
// Sinon elle renvoie "" (texte vide) : le lien est simplement ignoré.

export function urlSure(valeur, hotesAutorises = null) {

    const texte = String(valeur ?? "").trim();

    if (texte === "" || /[\u0000-\u001F\u007F\s]/.test(texte)) {
        return "";
    }

    // Une adresse complète : doit être en https et, éventuellement,
    // appartenir à un site de la liste autorisée.
    if (/^[a-z][a-z0-9+.-]*:/i.test(texte)) {

        let adresse;

        try {
            adresse = new URL(texte);
        } catch (erreur) {
            return "";
        }

        if (adresse.protocol !== "https:") {
            return "";
        }

        if (Array.isArray(hotesAutorises) &&
            !hotesAutorises.includes(adresse.hostname)) {
            return "";
        }

        return adresse.href;
    }

    // Un chemin relatif : pas de « // » au début (ce serait un autre
    // site déguisé) ni de « .. » (remonter dans les dossiers).
    if (texte.startsWith("//") || texte.includes("..") || texte.includes("\\")) {
        return "";
    }

    return texte;
}

// Les sites autorisés pour la carte intégrée (iframe) de la localisation.
export const HOTES_CARTE_AUTORISES = [
    "www.google.com",
    "maps.google.com",
    "google.com"
];

// Pour un lien « tel: » : on ne garde que + et les chiffres.
export function lienTelephone(valeur) {

    const chiffres = String(valeur ?? "").replace(/[^\d+]/g, "");

    return chiffres ? "tel:" + chiffres : "";
}


// ---------------------------------------------------------------------
// 5. LE PANIER NE DOIT PAS ÊTRE CROYABLE À 100 %
// ---------------------------------------------------------------------
//
// Le panier est enregistré dans le navigateur (localStorage). N'importe
// qui peut OUVRIR les outils du navigateur et y changer le prix d'une
// chambre à 1 FCFA, ou le nom en code piégé. Règle : on ne garde du
// panier enregistré QUE l'identifiant de la chambre et la quantité. Le
// nom, la catégorie et le PRIX sont relus dans la fiche de l'hôtel
// (hotel.config.js), qui, elle, est la source de vérité.

// Cherche une chambre ACTIVE par son id dans la fiche de l'hôtel.
// Renvoie { id, nom, categorie, prix } ou null si elle n'existe pas.
export function chambreDepuisConfig(identifiant) {

    const categories = HOTEL_CONFIG.chambres || [];

    for (const categorie of categories) {

        if (categorie.active === false) {
            continue;
        }

        for (const chambre of (categorie.chambres || [])) {

            if (chambre.active !== false && chambre.id === identifiant) {

                return {
                    id: chambre.id,
                    nom: chambre.nom,
                    categorie: categorie.nom || "Autre",
                    prix: Number(chambre.prix) || 0
                };
            }
        }
    }

    return null;
}

// Prend une liste « suspecte » (lue dans le navigateur ou reçue d'un
// événement) et renvoie une liste PROPRE : chambres connues seulement,
// prix de la fiche, quantités bornées, doublons fusionnés.
export function assainirChambres(liste) {

    if (!Array.isArray(liste)) {
        return [];
    }

    const resultat = [];

    for (const element of liste) {

        // On ignore tout ce qui n'est pas un objet avec un id texte.
        if (!element || typeof element !== "object" ||
            typeof element.id !== "string") {
            continue;
        }

        const reference = chambreDepuisConfig(element.id);

        // Chambre inconnue (ou désactivée depuis) : on l'écarte.
        if (!reference) {
            continue;
        }

        const quantite = entierBorne(
            element.quantite, 1, LIMITES.quantiteMax, 1
        );

        // Doublon ? On additionne les quantités (sans dépasser le plafond).
        const existante = resultat.find(item => item.id === reference.id);

        if (existante) {
            existante.quantite = Math.min(
                LIMITES.quantiteMax, existante.quantite + quantite
            );
        } else {
            resultat.push({ ...reference, quantite });
        }
    }

    return resultat;
}


// ---------------------------------------------------------------------
// 6. WHATSAPP : FABRIQUER ET OUVRIR LE LIEN EN SÉCURITÉ
// ---------------------------------------------------------------------

// Fabrique « https://wa.me/NUMERO?text=MESSAGE ».
//  - le numéro est réduit à ses chiffres, et doit en avoir 8 à 15 ;
//  - le message est nettoyé, plafonné, puis encodé
//    (encodeURIComponent transforme espaces, accents et & en code
//    sûr pour une adresse web) ;
// Renvoie "" si le numéro de la fiche est invalide.
export function construireLienWhatsApp(numero, message) {

    const chiffres = chiffresSeulement(numero);

    if (chiffres.length < 8 || chiffres.length > 15) {
        return "";
    }

    const texte = nettoyerTexte(message, LIMITES.messageWhatsApp);

    return "https://wa.me/" + chiffres +
        "?text=" + encodeURIComponent(texte);
}

// Ouvre un lien externe dans un nouvel onglet, SEULEMENT s'il est en https.
//  - noopener  : le nouvel onglet ne peut pas contrôler notre page ;
//  - noreferrer: on ne lui dit pas d'où le visiteur vient.
export function ouvrirLienExterne(lien) {

    const adresse = urlSure(lien);

    if (!adresse.startsWith("https://")) {
        return false;
    }

    window.open(adresse, "_blank", "noopener,noreferrer");

    return true;
}


// ---------------------------------------------------------------------
// 7. IMAGE DE FOND EN CSS
// ---------------------------------------------------------------------
//
// Pour écrire  style.backgroundImage = `url("...")`  il faut que le
// chemin ne contienne ni guillemet ni antislash, sinon il pourrait
// « sortir » des guillemets et injecter d'autres règles CSS.
// On valide d'abord avec urlSure, puis on retire ces signes.

export function urlImageCss(valeur) {

    return urlSure(valeur).replace(/["'\\\n\r()]/g, "");
}
