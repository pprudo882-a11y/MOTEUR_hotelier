
// ======================================
// IMPORTATION DE LA CONFIGURATION
// ======================================

// Importer les informations de l'hôtel.
// Le module SEO utilise ces données pour personnaliser
// les informations de référencement du site.
import { HOTEL_CONFIG } from "../config/hotel.config.js";


// ======================================
// MODULE DE RÉFÉRENCEMENT SEO
// ======================================
//
// RESPONSABILITÉ :
// Ce module prépare les informations SEO du site.
//
// Il permet de définir :
// - La langue de la page.
// - Le titre affiché dans les résultats de recherche.
// - La description de l'hôtel.
// - Le nom de l'auteur.
// - Les informations d'aperçu pour les réseaux sociaux.
//
// Les paramètres sont récupérés dans HOTEL_CONFIG.seo.
// ======================================

export function initialiserSEO() {

    // Récupérer les paramètres SEO configurés pour l'hôtel.
    const seo = HOTEL_CONFIG.seo;


    // --------------------------------------
    // VÉRIFICATION DE LA CONFIGURATION SEO
    // --------------------------------------

    // Vérifier si le référencement personnalisé est activé.
    //
    // Si la configuration SEO n'existe pas
    // ou si elle est désactivée, arrêter la fonction.
    if (!seo || !seo.disponible) return;


    // --------------------------------------
    // PRÉPARATION DE L'IMAGE SEO
    // --------------------------------------

    // Transformer le chemin de l'image en adresse complète.
    //
    // Exemple :
    // "images/hotel.jpg" devient une adresse complète
    // à partir de l'adresse de base du site.
    //
    // new URL() construit une adresse URL valide.
    // .href permet de récupérer cette adresse sous forme de texte.
    //
    // Si aucune image n'est définie, utiliser une chaîne vide.
    const imageSEO = seo.image
        ? new URL(seo.image, document.baseURI).href
        : "";


    // --------------------------------------
    // CONFIGURATION DE LA LANGUE
    // --------------------------------------

    // Modifier l'attribut lang de la balise <html>.
    //
    // Cette information indique aux navigateurs
    // et aux outils de recherche la langue principale du site.
    //
    // Si aucune langue n'est définie dans la configuration,
    // utiliser le français ("fr").
    document.documentElement.lang = seo.langue || "fr";


    // --------------------------------------
    // CONFIGURATION DU TITRE DE LA PAGE
    // --------------------------------------

    // Modifier le titre de la page.
    //
    // Ce titre apparaît notamment :
    // - Dans l'onglet du navigateur.
    // - Dans les résultats des moteurs de recherche,
    //   lorsque le moteur choisit de l'utiliser.
    //
    // Si aucun titre SEO n'est défini,
    // utiliser le nom de l'hôtel.
    document.title = seo.titre || HOTEL_CONFIG.nom;


    // ======================================
    // FONCTION INTERNE DE MODIFICATION DES META
    // ======================================

    // Cette fonction sert à modifier une balise meta
    // sans répéter le même code pour chaque information.
    //
    // Elle reçoit deux paramètres :
    // - selecteur : indique quelle balise rechercher.
    // - valeur : indique le contenu à lui attribuer.
    //
    // Cette fonction est interne au module SEO :
    // elle n'est pas exportée.
    function modifierMeta(selecteur, valeur) {

        // Rechercher dans le document la balise
        // correspondant au sélecteur fourni.
        const balise = document.querySelector(selecteur);

        // Vérifier que la balise existe
        // et que la valeur à insérer n'est pas vide.
        if (balise && valeur) {

            // Modifier l'attribut content de la balise.
            //
            // C'est cet attribut qui contient
            // la description ou l'information SEO.
            balise.setAttribute("content", valeur);
        }
    }


    // ======================================
    // INFORMATIONS DESTINÉES AUX MOTEURS DE RECHERCHE
    // ======================================

    // Modifier la description de la page.
    //
    // Elle peut être utilisée par Google
    // pour présenter le site dans ses résultats.
    modifierMeta('meta[name="description"]', seo.description);

    // Définir le nom de l'hôtel comme auteur du contenu.
    modifierMeta('meta[name="author"]', HOTEL_CONFIG.nom);


    // ======================================
    // INFORMATIONS DESTINÉES AUX RÉSEAUX SOCIAUX
    // ======================================

    // Open Graph permet notamment de contrôler
    // l'aperçu du site lorsqu'un lien est partagé
    // sur des plateformes comme Facebook ou WhatsApp.

    // Définir le titre de l'aperçu.
    modifierMeta('meta[property="og:title"]', seo.titre || HOTEL_CONFIG.nom);

    // Définir la description de l'aperçu.
    modifierMeta('meta[property="og:description"]', seo.description);

    // Définir l'image affichée dans l'aperçu.
    modifierMeta('meta[property="og:image"]', imageSEO);


    // ======================================
    // INFORMATIONS DESTINÉES À TWITTER / X
    // ======================================

    // Définir le titre de l'aperçu Twitter / X.
    modifierMeta('meta[property="twitter:title"]', seo.titre || HOTEL_CONFIG.nom);

    // Définir la description de l'aperçu.
    modifierMeta('meta[name="twitter:description"]', seo.description);

    // Définir l'image de l'aperçu.
    modifierMeta('meta[name="twitter:image"]', imageSEO);
}
