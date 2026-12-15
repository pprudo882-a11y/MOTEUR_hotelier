
// ============================================================================
// MOTEUR.JS
// CŒUR PRINCIPAL DU MOTEUR HÔTELIER
// ============================================================================
//
// OBJECTIF DU FICHIER
// -------------------
// Ce fichier constitue le point de liaison entre :
//
// 1. hotel.config.js : les informations propres à l'hôtel.
// 2. moteur.config.js : les valeurs générales de secours.
// 3. themes.js : les modèles visuels disponibles.
// 4. Le document HTML : les éléments visibles sur la page.
// 5. Les fichiers CSS : les règles qui déterminent l'apparence du site.
//
// Le moteur lit les choix de configuration, les vérifie puis les transmet
// au navigateur sous forme de contenu HTML, de variables CSS et de classes.
//
// IMPORTANT :
// JavaScript ne dessine pas directement l'apparence du site.
// Il prépare les informations et ajoute des classes.
// Les fichiers CSS utilisent ensuite ces classes pour appliquer les styles.
//
// ============================================================================
// SOMMAIRE
// ============================================================================
//
// 01. Importation des configurations et des thèmes.
// 02. Affichage de l'identité de l'hôtel.
// 03. Vérification des modèles disponibles.
// 04. Application de l'identité visuelle.
//
// ============================================================================


// ============================================================================
// 01. IMPORTATION DES CONFIGURATIONS ET DES THÈMES
// ============================================================================
//
// import : permet d'utiliser dans ce fichier des éléments exportés
// par d'autres fichiers JavaScript.
//
// HOTEL_CONFIG : contient les informations propres à l'hôtel.
//
// MOTEUR_CONFIG : contient les valeurs générales utilisées par défaut.
//
// THEMES : contient les collections de modèles visuels disponibles.
//
// Les chemins indiquent où se trouvent les fichiers à importer.
//
// ../ signifie que l'on remonte d'un dossier avant d'entrer dans le dossier
// indiqué.
//
// ============================================================================
import { HOTEL_CONFIG } from "../config/hotel.config.js";
import { MOTEUR_CONFIG } from "../config/moteur.config.js";
import { THEMES } from "../themes/themes.js";


// ============================================================================
// 02. AFFICHER L'IDENTITÉ DE L'HÔTEL
// ============================================================================
//
// FONCTION : afficherIdentite()
//
// OBJECTIF :
// Récupérer les informations de l'hôtel dans HOTEL_CONFIG et les afficher
// dans les emplacements correspondants du document HTML.
//
// Cette fonction fait le lien entre les données JavaScript et les éléments
// HTML de l'en-tête.
//
// Les éléments concernés sont :
// - #identite-hotel
// - #slogan-hotel
// - #adresse-hotel
// - #telephone-hotel
//
// RAPPEL :
// Le symbole # dans querySelector indique que l'on recherche un élément
// HTML possédant l'identifiant (id) indiqué.
//
// Exemple HTML :
// <h1 id="identite-hotel"></h1>
//
// textContent permet de placer du texte dans cet élément.
//
// ============================================================================
export function afficherIdentite() {


    // ------------------------------------------------------------------------
    // ÉTAPE 1 : RÉCUPÉRER LES ÉLÉMENTS HTML
    // ------------------------------------------------------------------------
    //
    // document.querySelector() recherche un élément dans la page HTML.
    //
    // Chaque const reçoit l'élément trouvé.
    //
    // zoneNom       : emplacement du nom de l'hôtel.
    // zoneSlogan    : emplacement du slogan.
    // zoneAdresse   : emplacement de l'adresse.
    // zoneTelephone : emplacement du téléphone.
    //
    // Ces identifiants doivent correspondre à ceux présents dans index.html.
    //
    // ------------------------------------------------------------------------

    const zoneNom = document.querySelector("#identite-hotel");
    const zoneSlogan = document.querySelector("#slogan-hotel");
    const zoneAdresse = document.querySelector("#adresse-hotel");
    const zoneTelephone = document.querySelector("#telephone-hotel");


    // ------------------------------------------------------------------------
    // ÉTAPE 2 : INSÉRER LES INFORMATIONS DE L'HÔTEL
    // ------------------------------------------------------------------------
    //
    // HOTEL_CONFIG.nom récupère le nom défini dans hotel.config.js.
    //
    // zoneNom.textContent place cette valeur dans l'élément HTML correspondant.
    //
    // Même principe pour le slogan, l'adresse et le téléphone.
    //
    // L'avantage :
    // Pour changer le nom ou les coordonnées d'un hôtel, il suffit de modifier
    // hotel.config.js sans devoir modifier le HTML.
    //
    // ------------------------------------------------------------------------

    zoneNom.textContent = HOTEL_CONFIG.nom;
    zoneSlogan.textContent = HOTEL_CONFIG.slogan;
    zoneAdresse.textContent = HOTEL_CONFIG.adresse;
    zoneTelephone.textContent = HOTEL_CONFIG.telephone;

}


// ============================================================================
// 03. VÉRIFIER LES MODÈLES DISPONIBLES
// ============================================================================
//
// FONCTION : verifierModele()
//
// OBJECTIF :
// Vérifier qu'un modèle choisi dans la configuration de l'hôtel existe
// réellement dans la collection des modèles disponibles.
//
// Cette fonction évite d'appliquer une classe CSS correspondant à un modèle
// qui n'existe pas dans le moteur.
//
// PARAMÈTRES
// ----------
//
// collection :
// Liste des modèles disponibles.
// Exemple : THEMES.styles.
//
// choix :
// Identifiant du modèle demandé par l'hôtel.
// Exemple : "luxe".
//
// defaut :
// Identifiant du modèle à utiliser si le choix demandé n'existe pas.
// Exemple : MOTEUR_CONFIG.themeParDefaut.
//
// FONCTIONNEMENT
// --------------
//
// 1. some() parcourt la collection.
// 2. Pour chaque modèle, on compare modele.id avec choix.
// 3. Si au moins un modèle correspond, some() renvoie true.
// 4. Sinon, some() renvoie false.
// 5. La fonction retourne le choix valide ou la valeur par défaut.
//
// EXEMPLE
// -------
//
// verifierModele(THEMES.styles, "luxe", "moderne")
//
// Si "luxe" existe :
// La fonction retourne "luxe".
//
// Si "luxe" n'existe pas :
// La fonction retourne "moderne".
//
// POURQUOI CETTE FONCTION EST-ELLE PRIVÉE ?
//
// Elle ne possède pas le mot export.
// Elle est donc destinée à être utilisée uniquement à l'intérieur
// de ce fichier moteur.js.
//
// ============================================================================
function verifierModele(collection, choix, defaut) {


    // ------------------------------------------------------------------------
    // ÉTAPE 1 : RECHERCHER LE MODÈLE
    // ------------------------------------------------------------------------
    //
    // some() vérifie si au moins un élément du tableau satisfait la condition.
    //
    // modele représente successivement chaque élément de la collection.
    //
    // modele.id === choix signifie :
    // vérifier si l'identifiant du modèle correspond au choix demandé.
    //
    // Le résultat est enregistré dans modeleExiste.
    //
    // ------------------------------------------------------------------------

    const modeleExiste = collection.some(
        modele => modele.id === choix
    );


    // ------------------------------------------------------------------------
    // ÉTAPE 2 : RETOURNER LE RÉSULTAT
    // ------------------------------------------------------------------------
    //
    // Si modeleExiste vaut true :
    // le choix est reconnu et on le conserve.
    //
    // Sinon :
    // on retourne la valeur de secours defaut.
    //
    // return renvoie une valeur à l'endroit où la fonction a été appelée.
    //
    // ------------------------------------------------------------------------

    if (modeleExiste) {
        return choix;
    }

    return defaut;

}


// ============================================================================
// 04. APPLIQUER L'IDENTITÉ VISUELLE
// ============================================================================
//
// FONCTION : appliquerTheme()
//
// OBJECTIF :
// Lire les choix visuels de l'hôtel, vérifier leur validité puis les appliquer
// au document HTML.
//
// Cette fonction agit principalement sur la balise <html>.
//
// Elle réalise trois grandes opérations :
//
// 1. Récupérer les choix de l'hôtel et les valeurs par défaut.
// 2. Appliquer les couleurs sous forme de variables CSS.
// 3. Ajouter les classes CSS correspondant aux modèles sélectionnés.
//
// Les classes ajoutées ici sont ensuite utilisées par les feuilles de style.
//
// ============================================================================
export function appliquerTheme() {


    // =========================================================================
    // ÉTAPE 1 : RÉCUPÉRER LES PARAMÈTRES DE L'HÔTEL
    // =========================================================================
    //
    // HOTEL_CONFIG.theme contient les couleurs, le style et le standing.
    //
    // HOTEL_CONFIG.presentation contient les choix de présentation :
    // l'en-tête et la couverture principale.
    //
    // On range ces objets dans des constantes plus courtes pour faciliter
    // leur utilisation dans la suite de la fonction.
    //
    // =========================================================================

    const theme = HOTEL_CONFIG.theme;
    const presentation = HOTEL_CONFIG.presentation;


    // =========================================================================
    // ÉTAPE 2 : VÉRIFIER LES MODÈLES CHOISIS
    // =========================================================================
    //
    // Chaque appel à verifierModele() reçoit trois arguments :
    //
    // 1. La collection dans laquelle rechercher le modèle.
    // 2. Le choix fait dans hotel.config.js.
    // 3. La valeur de secours dans moteur.config.js.
    //
    // La valeur retournée est enregistrée dans une constante.
    //
    // =========================================================================


    // -------------------------------------------------------------------------
    // A. VÉRIFIER LE STYLE VISUEL
    // -------------------------------------------------------------------------
    //
    // THEMES.styles contient les styles disponibles.
    //
    // theme.style contient le choix de l'hôtel.
    //
    // MOTEUR_CONFIG.themeParDefaut contient le style de secours.
    //
    // Résultat : style contient un identifiant reconnu.
    //
    // -------------------------------------------------------------------------

    const style = verifierModele(
        THEMES.styles,
        theme.style,
        MOTEUR_CONFIG.themeParDefaut
    );


    // -------------------------------------------------------------------------
    // B. VÉRIFIER LE STANDING
    // -------------------------------------------------------------------------
    //
    // THEMES.standings contient les niveaux de finition disponibles.
    //
    // theme.standing contient le choix de l'hôtel.
    //
    // MOTEUR_CONFIG.standingParDefaut contient le standing de secours.
    //
    // Résultat : standing contient un identifiant reconnu.
    //
    // -------------------------------------------------------------------------

    const standing = verifierModele(
        THEMES.standings,
        theme.standing,
        MOTEUR_CONFIG.standingParDefaut
    );


    // -------------------------------------------------------------------------
    // C. VÉRIFIER LE MODÈLE D'EN-TÊTE
    // -------------------------------------------------------------------------
    //
    // THEMES.headers contient les modèles d'en-tête disponibles.
    //
    // presentation.header.style contient le choix de l'hôtel.
    //
    // MOTEUR_CONFIG.headerParDefaut contient le modèle de secours.
    //
    // Résultat : header contient un identifiant reconnu.
    //
    // -------------------------------------------------------------------------

    const header = verifierModele(
        THEMES.headers,
        presentation.header.style,
        MOTEUR_CONFIG.headerParDefaut
    );


    // -------------------------------------------------------------------------
    // D. VÉRIFIER LA POSITION DE L'EN-TÊTE
    // -------------------------------------------------------------------------
    //
    // La position de l'en-tête ne fait pas partie de THEMES.
    // Elle est donc vérifiée directement avec un tableau de valeurs autorisées.
    //
    // positionsHeader contient les deux positions reconnues :
    //
    // "sticky" : l'en-tête reste visible pendant le défilement.
    // "normal" : l'en-tête reste dans le flux normal de la page.
    //
    // includes() vérifie si la valeur demandée se trouve dans le tableau.
    //
    // Si la valeur existe :
    // positionHeader reçoit le choix de l'hôtel.
    //
    // Sinon :
    // positionHeader reçoit "normal".
    //
    // L'opérateur ternaire fonctionne comme une petite condition :
    //
    // condition ? valeur_si_vrai : valeur_si_faux
    //
    // -------------------------------------------------------------------------

    const positionsHeader = ["sticky", "normal"];

    const positionHeader = positionsHeader.includes(
        presentation.header.position
    )
        ? presentation.header.position
        : "normal";


    // -------------------------------------------------------------------------
    // E. VÉRIFIER LE MODÈLE DE COUVERTURE
    // -------------------------------------------------------------------------
    //
    // THEMES.heroes contient les modèles de couverture disponibles.
    //
    // presentation.hero.style contient le choix de l'hôtel.
    //
    // MOTEUR_CONFIG.heroParDefaut contient le modèle de secours.
    //
    // Résultat : hero contient un identifiant reconnu.
    //
    // -------------------------------------------------------------------------

    const hero = verifierModele(
        THEMES.heroes,
        presentation.hero.style,
        MOTEUR_CONFIG.heroParDefaut
    );


    // -------------------------------------------------------------------------
    // F. VÉRIFIER LA HAUTEUR DE LA COUVERTURE
    // -------------------------------------------------------------------------
    //
    // La hauteur est vérifiée directement avec un tableau de valeurs permises.
    //
    // hauteursDisponibles contient les choix acceptés :
    //
    // "petite"  : hauteur réduite.
    // "moyenne" : hauteur intermédiaire.
    // "grande"  : hauteur importante.
    //
    // includes() vérifie si la hauteur choisie est autorisée.
    //
    // Si elle existe :
    // hauteurChoisie reçoit le choix de l'hôtel.
    //
    // Sinon :
    // hauteurChoisie reçoit "grande".
    //
    // -------------------------------------------------------------------------

    const hauteursDisponibles = ["petite", "moyenne", "grande"];

    const hauteurChoisie = hauteursDisponibles.includes(
        presentation.hero.hauteur
    )
        ? presentation.hero.hauteur
        : "grande";


    // =========================================================================
    // ÉTAPE 3 : APPLIQUER LES COULEURS
    // =========================================================================
    //
    // Les couleurs sont appliquées directement sur la balise <html>.
    //
    // document.documentElement représente l'élément racine du document HTML.
    //
    // Dans une page classique, cet élément correspond à :
    //
    // <html lang="fr">
    //
    // style.setProperty() permet de définir une propriété CSS.
    //
    // Exemple :
    //
    // setProperty("--couleur-principale", "#216b4e")
    //
    // Cela revient à définir une variable CSS :
    //
    // --couleur-principale: #216b4e;
    //
    // Les fichiers CSS peuvent ensuite utiliser cette variable avec :
    //
    // var(--couleur-principale)
    //
    // AVANTAGE :
    // Chaque hôtel peut avoir ses propres couleurs sans modifier les fichiers
    // CSS du moteur.
    //
    // =========================================================================


    // Couleur principale de l'hôtel.
    document.documentElement.style.setProperty(
        "--couleur-principale",
        theme.couleurPrincipale
    );


    // Couleur secondaire de l'hôtel.
    document.documentElement.style.setProperty(
        "--couleur-secondaire",
        theme.couleurSecondaire
    );


    // Couleur générale du fond.
    document.documentElement.style.setProperty(
        "--couleur-fond",
        theme.couleurFond
    );


    // Couleur principale des textes.
    document.documentElement.style.setProperty(
        "--couleur-texte",
        theme.couleurTexte
    );


    // =========================================================================
    // ÉTAPE 4 : NETTOYER LES ANCIENNES CLASSES VISUELLES
    // =========================================================================
    //
    // Les classes visuelles sont ajoutées sur la balise <html>.
    //
    // Exemple de classes :
    //
    // style-luxe
    // standing-premium
    // header-transparent
    // header-sticky
    // hero-diaporama
    // hero-hauteur-moyenne
    //
    // Avant d'ajouter les nouveaux choix, on supprime les anciennes classes
    // appartenant à ces familles.
    //
    // Pourquoi ?
    //
    // Si on ajoute un nouveau thème sans supprimer l'ancien, la balise HTML
    // pourrait conserver plusieurs classes contradictoires.
    //
    // Exemple :
    //
    // style-moderne style-luxe
    //
    // Les deux classes pourraient alors appliquer des règles CSS différentes.
    //
    // =========================================================================


    // -------------------------------------------------------------------------
    // A. RÉCUPÉRER LES CLASSES ACTUELLES
    // -------------------------------------------------------------------------
    //
    // document.documentElement.classList contient les classes de la balise
    // <html>.
    //
    // Array.from() transforme cette collection en véritable tableau.
    //
    // On crée une copie afin de pouvoir parcourir les classes sans modifier
    // directement la collection pendant son parcours.
    //
    // -------------------------------------------------------------------------

    const anciennesClasses = Array.from(
        document.documentElement.classList
    );


    // -------------------------------------------------------------------------
    // B. PARCOURIR ET SUPPRIMER LES ANCIENNES CLASSES
    // -------------------------------------------------------------------------
    //
    // forEach() exécute une opération pour chaque élément du tableau.
    //
    // classe représente ici une classe CSS à examiner.
    //
    // startsWith() vérifie si son nom commence par un texte donné.
    //
    // Exemple :
    //
    // "style-luxe".startsWith("style-") renvoie true.
    //
    // On supprime les classes qui commencent par :
    //
    // style-    : anciens styles visuels.
    // standing- : anciens standings.
    // header-   : anciens modèles et positions d'en-tête.
    // hero-     : anciens modèles et hauteurs de couverture.
    //
    // remove() supprime la classe concernée de la balise <html>.
    //
    // Les autres classes éventuelles sont conservées.
    //
    // -------------------------------------------------------------------------

    anciennesClasses.forEach(classe => {

        if (
            classe.startsWith("style-") ||
            classe.startsWith("standing-") ||
            classe.startsWith("header-") ||
            classe.startsWith("hero-")
        ) {

            document.documentElement.classList.remove(classe);

        }

    });


    // =========================================================================
    // ÉTAPE 5 : AJOUTER LES NOUVELLES CLASSES VISUELLES
    // =========================================================================
    //
    // Après le nettoyage, on ajoute les classes correspondant aux choix
    // qui viennent d'être vérifiés.
    //
    // classList.add() permet d'ajouter une ou plusieurs classes CSS.
    //
    // Les valeurs entre ${...} sont insérées dans les chaînes de caractères
    // grâce aux accents graves `...`.
    //
    // Exemple :
    //
    // style = "luxe"
    //
    // `style-${style}` devient :
    //
    // "style-luxe"
    //
    // CLASSES AJOUTÉES
    // ----------------
    //
    // style-luxe :
    // Identifie le style visuel choisi.
    //
    // standing-premium :
    // Identifie le standing choisi.
    //
    // header-transparent :
    // Identifie le modèle d'en-tête.
    //
    // header-sticky :
    // Définit la position de l'en-tête.
    //
    // hero-diaporama :
    // Identifie le modèle de couverture.
    //
    // hero-hauteur-moyenne :
    // Identifie la hauteur de la couverture.
    //
    // Les fichiers CSS utilisent ces classes pour sélectionner les règles
    // visuelles correspondant aux choix de l'hôtel.
    //
    // =========================================================================

    document.documentElement.classList.add(
        `style-${style}`,
        `standing-${standing}`,
        `header-${header}`,
        `header-${positionHeader}`,
        `hero-${hero}`,
        `hero-hauteur-${hauteurChoisie}`
    );


    // =========================================================================
    // ÉTAPE 6 : SIGNALER QUE LE THÈME EST PRÊT
    // =========================================================================
    //
    // La classe theme-pret indique que le moteur a terminé l'application
    // de l'identité visuelle.
    //
    // Elle peut être utilisée par le CSS pour déclencher certaines animations
    // uniquement après la préparation du thème.
    //
    // Exemple :
    //
    // html.theme-pret .entete-hotel { ... }
    //
    // IMPORTANT :
    // Cette classe n'est pas une classe de thème comme style-luxe.
    // C'est un indicateur d'état.
    //
    // =========================================================================

    document.documentElement.classList.add("theme-pret");

}


// ============================================================================
// FIN DU MOTEUR PRINCIPAL
// ============================================================================
//
// Les deux fonctions exportées peuvent être appelées depuis app.js :
//
// afficherIdentite();
// appliquerTheme();
//
// afficherIdentite() remplit les informations de l'en-tête.
//
// appliquerTheme() applique les couleurs et les classes visuelles.
//
// Le moteur principal prépare ainsi l'identité et l'apparence de l'hôtel.
// Les autres modules se chargent ensuite de construire les différentes
// sections du site.
//
// ============================================================================
