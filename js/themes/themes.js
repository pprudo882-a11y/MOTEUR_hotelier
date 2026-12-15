
// ======================================
// BIBLIOTHÈQUE DES THÈMES ET PRÉSENTATIONS
// ======================================
//
// RESPONSABILITÉ :
// Ce fichier centralise toutes les options visuelles
// que le moteur hôtelier peut utiliser.
//
// Il sert de catalogue de référence.
// Les autres fichiers peuvent consulter cette bibliothèque
// pour connaître les modèles disponibles.
//
// IMPORTANT :
// Ce fichier ne crée aucune mise en page.
// Il décrit simplement les choix possibles.
// ======================================

export const THEMES = {

    // ==================================
    // 1. STYLES VISUELS GÉNÉRAUX
    // ==================================
    //
    // Le style détermine l'identité visuelle générale
    // du site de l'hôtel.
    //
    // Il influence notamment l'ambiance graphique,
    // les couleurs et certaines présentations CSS.
    //
    // Chaque style possède :
    // - id : identifiant technique utilisé par le moteur.
    // - nom : nom lisible destiné à l'utilisateur.

    styles: [
        {
            id: "naturel",
            nom: "Naturel"
        },
        {
            id: "moderne",
            nom: "Moderne"
        },
        {
            id: "luxe",
            nom: "Luxe"
        },
        {
            id: "bord-de-mer",
            nom: "Bord de mer"
        }
    ],


    // ==================================
    // 2. MODÈLES DE HEADER
    // ==================================
    //
    // Le header est la partie supérieure du site.
    // Il contient généralement le logo, le nom de l'hôtel
    // et les éléments de navigation.
    //
    // Cette liste indique les modèles de header
    // que le moteur hôtelier sait utiliser.
    //
    // Elle ne définit pas leur apparence CSS :
    // cette apparence est gérée par les fichiers de style.

    headers: [
        {
            id: "classique",
            nom: "Header classique"
        },
        {
            id: "elegant",
            nom: "Header élégant"
        },
        {
            id: "transparent",
            nom: "Header transparent"
        }
    ],


    // ==================================
    // 3. MODÈLES DE HERO
    // ==================================
    //
    // Le Hero est la grande zone de présentation
    // située généralement au début de la page.
    //
    // Il met en valeur l'identité de l'hôtel
    // à travers une image, un texte ou plusieurs images.
    //
    // Le moteur propose quatre compositions différentes.

    heroes: [
        {
            id: "plein-ecran",
            nom: "Image plein écran"
        },
        {
            id: "lateral",
            nom: "Image avec texte latéral"
        },
        {
            id: "diaporama",
            nom: "Diaporama"
        },
        {
            id: "editorial",
            nom: "Composition éditoriale"
        }
    ],


    // ==================================
    // 4. NIVEAUX DE STANDING
    // ==================================
    //
    // Le standing représente le niveau de raffinement
    // que le moteur doit appliquer à la présentation.
    //
    // Il est différent du style visuel :
    //
    // - Le style définit l'identité graphique générale.
    // - Le standing définit le niveau de finition
    //   et de raffinement de la présentation.
    //
    // Exemple :
    // Un hôtel peut avoir un style "naturel"
    // avec un standing "premium".
    //
    // Le standing ne remplace donc pas le style.

    standings: [
        {
            id: "premium",
            nom: "Premium accessible"
        },
        {
            id: "luxe",
            nom: "Luxe international"
        }
    ]

};
