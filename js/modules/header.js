
/*
=========================================================
MOTEUR-HOTELIER
MODULE : HEADER
FICHIER : js/modules/header.js
=========================================================

RÔLE DU MODULE
--------------
Ce fichier gère les interactions du header :

1. Ouvrir le menu hamburger.
2. Fermer le menu latéral.
3. Fermer le menu après un clic sur un lien.
4. Gérer la navigation au clavier.
5. Fermer le menu avec la touche Échap.
6. Réduire le header pendant le défilement.

IMPORTANT
---------
Ce fichier ne construit pas le HTML du header.
Il récupère les éléments déjà présents dans index.html
et leur ajoute des comportements avec JavaScript.

CLASSES CSS UTILISÉES PAR CE MODULE
-----------------------------------
body.menu-ouvert :
    Affiche le panneau latéral et le voile sombre.

html.header-defile :
    Indique que la page a commencé à défiler.

Cette dernière classe est utilisée par header.css
pour réduire le header et masquer certains éléments.
=========================================================
*/


// =======================================================
// 1. FONCTION PRINCIPALE D'INITIALISATION
// =======================================================

/*
Cette fonction est appelée depuis app.js.

Elle rassemble toutes les fonctionnalités du header
pour éviter de disperser leur initialisation dans
plusieurs fichiers.
*/

export function initialiserHeader() {


    // ===================================================
    // 2. RÉCUPÉRER LES ÉLÉMENTS HTML
    // ===================================================

    /*
    querySelector() recherche un élément HTML
    grâce à son sélecteur CSS.

    Exemple :
    "#ouvrir-menu" recherche l'élément qui possède
    l'identifiant id="ouvrir-menu".
    */

    const boutonOuvrir = document.querySelector("#ouvrir-menu");

    const boutonFermer = document.querySelector("#fermer-menu");

    const menuLateral = document.querySelector("#menu-lateral");

    const voileMenu = document.querySelector("#voile-menu");


    // Vérifier que tous les éléments indispensables existent.
    // Sans eux, le menu hamburger ne pourrait pas fonctionner.

    if (
        !boutonOuvrir ||
        !boutonFermer ||
        !menuLateral ||
        !voileMenu
    ) {

        console.error(
            "Impossible d'initialiser le menu Header : élément HTML manquant."
        );

        return;
    }


    // ===================================================
    // 3. FONCTION POUR OUVRIR LE MENU
    // ===================================================

    /*
    Cette fonction est exécutée lorsque l'utilisateur
    clique sur le bouton hamburger.

    Elle ajoute la classe "menu-ouvert" au body.

    C'est le CSS qui utilise cette classe pour :
    - faire apparaître le panneau latéral ;
    - afficher le voile sombre ;
    - empêcher le défilement de la page derrière le menu.
    */

    function ouvrirMenu() {

        // Ajouter la classe qui active l'affichage du menu.
        document.body.classList.add("menu-ouvert");

        // Informer les technologies d'assistance que le menu est ouvert.
        boutonOuvrir.setAttribute("aria-expanded", "true");

        // Placer le curseur clavier sur le bouton de fermeture.
        boutonFermer.focus();
    }


    // ===================================================
    // 4. FONCTION POUR FERMER LE MENU
    // ===================================================

    /*
    Cette fonction réalise l'opération inverse.

    Elle retire "menu-ouvert" du body.
    Le CSS masque alors le panneau latéral et le voile.
    */

    function fermerMenu() {

        // Retirer la classe qui affiche le menu.
        document.body.classList.remove("menu-ouvert");

        // Signaler que le menu est maintenant fermé.
        boutonOuvrir.setAttribute("aria-expanded", "false");

        // Rendre le focus au bouton hamburger.
        boutonOuvrir.focus();
    }


    // ===================================================
    // 5. ÉCOUTER LES CLICS SUR LES BOUTONS
    // ===================================================

    /*
    addEventListener("click", fonction) signifie :

    Lorsque l'utilisateur clique sur cet élément,
    exécuter la fonction indiquée.
    */

    // Clic sur le hamburger : ouvrir le menu.
    boutonOuvrir.addEventListener("click", ouvrirMenu);

    // Clic sur la croix : fermer le menu.
    boutonFermer.addEventListener("click", fermerMenu);

    // Clic sur le fond sombre : fermer le menu.
    voileMenu.addEventListener("click", fermerMenu);


    // ===================================================
    // 6. FERMER LE MENU APRÈS UN CHOIX
    // ===================================================

    /*
    On récupère tous les liens présents dans le panneau
    latéral.

    querySelectorAll("a") sélectionne toutes les balises
    <a> contenues dans menuLateral.
    */

    const liensMenu = menuLateral.querySelectorAll("a");

    // Parcourir chaque lien pour lui associer un événement.
    liensMenu.forEach(lien => {

        // Lorsqu'un lien est sélectionné, fermer le menu.
        lien.addEventListener("click", fermerMenu);

    });


    // ===================================================
    // 7. GESTION DU FOCUS AU CLAVIER
    // ===================================================

    /*
    Le focus trap permet de garder la navigation clavier
    à l'intérieur du menu lorsqu'il est ouvert.

    Sans cette protection, la touche Tab pourrait déplacer
    le curseur vers les éléments de la page situés derrière
    le panneau latéral.
    */

    // Sélectionner les éléments accessibles au clavier.
    const elementsNavigables = menuLateral.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    // Vérifier qu'il existe au moins un élément navigable.
    if (elementsNavigables.length > 0) {

        menuLateral.addEventListener("keydown", evenement => {

            // Cette fonctionnalité concerne uniquement la touche Tab.
            if (evenement.key !== "Tab") {
                return;
            }

            // Identifier le premier et le dernier élément du menu.
            const premierElement = elementsNavigables[0];

            const dernierElement =
                elementsNavigables[elementsNavigables.length - 1];


            // Tab sur le dernier élément :
            // revenir au premier élément du menu.
            if (
                !evenement.shiftKey &&
                document.activeElement === dernierElement
            ) {

                evenement.preventDefault();

                premierElement.focus();
            }


            // Maj + Tab sur le premier élément :
            // revenir au dernier élément du menu.
            if (
                evenement.shiftKey &&
                document.activeElement === premierElement
            ) {

                evenement.preventDefault();

                dernierElement.focus();
            }

        });

    }


    // ===================================================
    // 8. FERMER LE MENU AVEC LA TOUCHE ÉCHAP
    // ===================================================

    /*
    La touche Escape (Échap) permet de fermer le menu
    sans devoir cliquer sur le bouton de fermeture.
    */

    document.addEventListener("keydown", evenement => {

        // Vérifier que la touche pressée est Échap.
        // Vérifier également que le menu est réellement ouvert.
        if (
            evenement.key === "Escape" &&
            document.body.classList.contains("menu-ouvert")
        ) {

            fermerMenu();

        }

    });


    // ===================================================
    // 9. GESTION DU HEADER PENDANT LE DÉFILEMENT
    // ===================================================

    /*
    OBJECTIF
    --------
    Lorsque l'utilisateur descend dans la page,
    le header doit devenir moins encombrant.

    Le JavaScript ne masque pas directement les éléments.

    Il ajoute simplement la classe "header-defile"
    sur la balise <html>.

    C'est ensuite header.css qui décide :
    - de masquer le slogan ;
    - de masquer le téléphone ;
    - de réduire les espacements ;
    - d'ajouter le fond et le flou.

    CONDITION
    ---------
    Cette fonctionnalité est activée uniquement lorsque
    le header possède la classe "header-sticky".

    Elle fonctionne donc avec les différents styles
    de header, et pas uniquement le modèle transparent.
    */

    // Récupérer la balise HTML.
    const html = document.documentElement;

    // Vérifier si le header est configuré en position sticky.
    const headerEstSticky =
        html.classList.contains("header-sticky");


    // Ne pas installer l'écouteur si le header n'est pas sticky.
    if (headerEstSticky) {


        // -----------------------------------------------
        // Fonction appelée lorsque la page défile.
        // -----------------------------------------------

        function gererDefilement() {

            // Vérifier si la page a dépassé 20 pixels de défilement.
            const pageDefile = window.scrollY > 20;

            /*
            classList.toggle("header-defile", condition)

            Si pageDefile vaut true :
                ajouter la classe.

            Si pageDefile vaut false :
                retirer la classe.

            Cela permet aussi de rétablir le header normal
            lorsque l'utilisateur revient en haut de la page.
            */

            html.classList.toggle("header-defile", pageDefile);
        }


        // Écouter les mouvements de défilement de la page.
        window.addEventListener("scroll", gererDefilement);


        // Vérifier immédiatement la position de la page.
        // Utile si le navigateur restaure une ancienne position.
        gererDefilement();

    }

}
