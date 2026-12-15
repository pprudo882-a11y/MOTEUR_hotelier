
// ============================================================================
// MOTEUR.CONFIG.JS
// CONFIGURATION GÉNÉRALE DU MOTEUR HÔTELIER
// ============================================================================
//
// OBJECTIF DU FICHIER
// -------------------
// Ce fichier contient les paramètres généraux du moteur hôtelier.
//
// Contrairement à hotel.config.js, qui contient les informations propres
// à un établissement, ce fichier définit les valeurs générales du moteur.
//
// Il permet notamment de définir :
// - la version actuelle du moteur ;
// - la langue utilisée par défaut ;
// - le thème visuel utilisé par défaut ;
// - le standing utilisé par défaut ;
// - le modèle d'en-tête utilisé par défaut ;
// - le modèle de couverture utilisé par défaut.
//
// IMPORTANT :
// Ces valeurs sont des valeurs de secours.
// Lorsqu'un hôtel définit lui-même une valeur dans hotel.config.js,
// le moteur peut utiliser le choix de cet hôtel à la place de la valeur
// par défaut, selon la logique prévue dans ses modules.
//
// ============================================================================
// DIFFÉRENCE ENTRE LES DEUX FICHIERS DE CONFIGURATION
// ============================================================================
//
// hotel.config.js :
// Contient les informations et les choix propres à un hôtel.
//
// moteur.config.js :
// Contient les paramètres généraux du moteur.
//
// Exemple :
//
// Dans hotel.config.js :
//
// theme: {
//     style: "luxe"
// }
//
// Dans moteur.config.js :
//
// themeParDefaut: "moderne"
//
// Le choix "luxe" appartient à l'hôtel.
// Le choix "moderne" sert de valeur de secours si aucun thème n'est choisi.
//
// ============================================================================


// ============================================================================
// EXPORTATION DE LA CONFIGURATION GÉNÉRALE
// ============================================================================
//
// export : rend la configuration accessible aux autres fichiers JavaScript.
//
// const : déclare une variable qui ne sera pas réaffectée à un autre objet.
//
// MOTEUR_CONFIG : nom utilisé pour identifier cette configuration.
//
// Le fichier moteur.js peut notamment importer cette configuration.
//
// Exemple :
//
// import { MOTEUR_CONFIG } from "../config/moteur.config.js";
//
// ============================================================================
export const MOTEUR_CONFIG = {


    // =========================================================================
    // 01. VERSION DU MOTEUR
    // =========================================================================
    //
    // Indique la version actuelle du moteur hôtelier.
    //
    // Cette version permet de suivre les évolutions du moteur.
    //
    // Exemple :
    // 1.0.0 : première version stable.
    // 1.1.0 : ajout de nouvelles fonctionnalités.
    // 2.0.0 : évolution importante de l'architecture.
    //
    // Cette valeur est informative tant qu'un autre module ne l'utilise
    // pas pour effectuer un contrôle ou afficher la version.
    //
    // =========================================================================

    version: "1.0.0",


    // =========================================================================
    // 02. LANGUE UTILISÉE PAR DÉFAUT
    // =========================================================================
    //
    // Définit la langue principale utilisée par le moteur lorsqu'aucune
    // langue particulière n'est définie dans la configuration de l'hôtel.
    //
    // "fr" correspond au français.
    //
    // Cette valeur peut servir de solution de secours au paramètre
    // seo.langue de hotel.config.js.
    //
    // =========================================================================

    langueParDefaut: "fr",


    // =========================================================================
    // 03. THÈME VISUEL PAR DÉFAUT
    // =========================================================================
    //
    // Définit le thème utilisé lorsqu'aucun style n'est précisé
    // dans la configuration de l'hôtel.
    //
    // Valeur actuelle :
    // "moderne"
    //
    // Cette valeur doit correspondre à un thème reconnu par le moteur.
    //
    // Dans hotel.config.js, l'hôtel peut choisir son propre style
    // avec la propriété theme.style.
    //
    // Si aucun style n'est fourni, le moteur peut utiliser cette valeur.
    //
    // =========================================================================

    themeParDefaut: "moderne",


    // =========================================================================
    // 04. STANDING PAR DÉFAUT
    // =========================================================================
    //
    // Définit le niveau de finition visuelle utilisé par défaut.
    //
    // Valeur actuelle :
    // "premium"
    //
    // Cette valeur est distincte du thème visuel.
    //
    // Le thème définit l'identité et l'ambiance graphique du site.
    // Le standing définit le niveau de raffinement de la présentation.
    //
    // Dans hotel.config.js, l'hôtel peut choisir son standing avec :
    //
    // theme: {
    //     standing: "premium"
    // }
    //
    // =========================================================================

    standingParDefaut: "premium",


    // =========================================================================
    // 05. MODÈLE D'EN-TÊTE PAR DÉFAUT
    // =========================================================================
    //
    // Définit le modèle d'en-tête utilisé lorsque l'hôtel ne précise
    // aucun modèle particulier dans presentation.header.style.
    //
    // Valeur actuelle :
    // "classique"
    //
    // Les modèles prévus sont :
    // - "classique" ;
    // - "elegant" ;
    // - "transparent".
    //
    // L'en-tête est la partie supérieure du site.
    // Il contient notamment l'identité de l'hôtel et la navigation.
    //
    // Le module header.js et le fichier header.css gèrent son fonctionnement
    // et son apparence.
    //
    // =========================================================================

    headerParDefaut: "classique",


    // =========================================================================
    // 06. MODÈLE DE COUVERTURE PAR DÉFAUT
    // =========================================================================
    //
    // Définit le modèle de couverture utilisé lorsqu'aucun modèle
    // particulier n'est précisé dans presentation.hero.style.
    //
    // Valeur actuelle :
    // "plein-ecran"
    //
    // Les modèles prévus sont :
    // - "plein-ecran" ;
    // - "lateral" ;
    // - "diaporama" ;
    // - "editorial".
    //
    // La couverture est la grande section de présentation située
    // au début de la page d'accueil.
    //
    // Le module couverture.js lit les choix de présentation et construit
    // le modèle correspondant.
    //
    // =========================================================================

    heroParDefaut: "plein-ecran"


};


// ============================================================================
// FIN DE LA CONFIGURATION GÉNÉRALE DU MOTEUR
// ============================================================================
//
// Cette configuration peut maintenant être importée par le cœur du moteur
// et par les autres modules qui ont besoin de connaître les valeurs par défaut.
//
// Pour modifier les choix généraux du moteur, il suffit de changer les valeurs
// ci-dessus, sans modifier les données propres à chaque hôtel.
//
// ============================================================================
