
import { HOTEL_CONFIG } from "../config/hotel.config.js";

// SÉCURITÉ : textes échappés, chemins d'images vérifiés.
import { echapper, urlSure, urlImageCss } from "../utils/securite.js";

// ======================================
// MODULE DE LA SECTION COUVERTURE
// ======================================
//
// Ce module construit la grande section située en haut
// de la page d'accueil du site de l'hôtel.
//
// Il récupère les informations dans HOTEL_CONFIG,
// puis choisit la présentation selon le modèle de Hero
// défini dans HOTEL_CONFIG.presentation.hero.style.
//
// Les quatre modèles disponibles sont :
// - plein-ecran
// - lateral
// - diaporama
// - editorial
//
// Les classes CSS ajoutées ici permettent au fichier CSS
// de reconnaître le modèle choisi et de lui appliquer
// la bonne mise en page.
//

export function afficherCouverture() {

    // Récupérer dans le HTML l'élément qui accueillera
    // la section couverture.
    //
    // Le sélecteur # signifie qu'on recherche un élément
    // possédant l'identifiant "couverture-hotel".
    const zone = document.querySelector("#couverture-hotel");


    // Récupérer toutes les informations de la couverture
    // enregistrées dans le fichier hotel.config.js.
    //
    // On y trouve notamment le titre, la description
    // et les chemins des images.
    const couverture = HOTEL_CONFIG.couverture;


    // Récupérer le modèle de présentation choisi pour le Hero.
    //
    // Exemple : "diaporama", "lateral" ou "plein-ecran".
    const modele = HOTEL_CONFIG.presentation.hero.style;


    // Ajouter une classe CSS correspondant au modèle choisi.
    //
    // Si modele vaut "diaporama", la classe ajoutée sera :
    // hero-diaporama
    //
    // Le CSS utilise cette classe pour appliquer
    // les règles visuelles correspondantes.
    zone.classList.add(`hero-${modele}`);


    // ======================================
    // CONTENU COMMUN AUX QUATRE MODÈLES
    // ======================================
    //
    // Quel que soit le modèle choisi, le titre et la
    // description restent les mêmes.
    //
    // On prépare donc leur HTML une seule fois afin
    // de ne pas répéter le même code dans chaque modèle.

    const contenu = `
        <div class="contenu-couverture">

            <h2>${echapper(couverture.titre)}</h2>

            <p>${echapper(couverture.description)}</p>

        </div>
    `;


    // ======================================
    // CHOIX DU MODÈLE DE COUVERTURE
    // ======================================
    //
    // switch compare la valeur de "modele" aux différents
    // cas possibles.
    //
    // Dès qu'un cas correspond, JavaScript exécute
    // son contenu puis s'arrête au break.

    switch (modele) {


        // ======================================
        // MODÈLE 1 : IMAGE PLEIN ÉCRAN
        // ======================================
        //
        // Le texte est placé dans la couverture.
        // L'image est appliquée comme arrière-plan CSS
        // directement sur la zone principale.

        case "plein-ecran":

            // Insérer le titre et la description.
            zone.innerHTML = contenu;


            // Définir l'image de couverture comme image
            // d'arrière-plan de la section.
            zone.style.backgroundImage =
                `url("${urlImageCss(couverture.image)}")`;

            break;



        // ======================================
        // MODÈLE 2 : IMAGE AVEC TEXTE LATÉRAL
        // ======================================
        //
        // L'image et le texte sont deux éléments distincts.
        // Le CSS décide de leur position respective.

        case "lateral":

            // Construire la structure HTML du modèle latéral.
            zone.innerHTML = `
                <div class="image-couverture">
                    <img src="${echapper(urlSure(couverture.image))}" alt="${echapper(couverture.titre)}">
                </div>

                ${contenu}
            `;

            break;



        // ======================================
        // MODÈLE 3 : DIAPORAMA AUTOMATIQUE
        // ======================================
        //
        // Ce modèle permet de présenter plusieurs photos.
        // L'utilisateur peut changer de photo avec les flèches
        // ou les indicateurs.
        //
        // Le diaporama change aussi automatiquement de photo.

        case "diaporama": {

            // Vérifier si plusieurs images ont été renseignées
            // dans le fichier de configuration.
            //
            // Si oui, on utilise cette liste.
            // Sinon, on crée une liste contenant uniquement
            // l'image principale.
            //
            // Cela permet au diaporama de fonctionner même
            // lorsqu'un hôtel ne possède qu'une seule image.

            const images = couverture.images && couverture.images.length > 0
                ? couverture.images
                : [couverture.image];


            // Construire la structure HTML du diaporama.
            //
            // Elle contient :
            // - la zone de l'image ;
            // - le titre et la description ;
            // - le bouton pour revenir en arrière ;
            // - le bouton pour avancer ;
            // - la zone des indicateurs.

            zone.innerHTML = `
                <div class="image-couverture">
                    <img src="${echapper(urlSure(images[0]))}" alt="${echapper(couverture.titre)}">
                </div>

                ${contenu}

                <button class="diaporama-precedent" aria-label="Photo précédente">
                    &#10094;
                </button>

                <button class="diaporama-suivant" aria-label="Photo suivante">
                    &#10095;
                </button>

                <div class="indicateurs-diaporama"></div>
            `;


            // ======================================
            // RÉCUPÉRER LES ÉLÉMENTS DU DIAPORAMA
            // ======================================
            //
            // querySelector recherche un élément HTML
            // à l'intérieur de la zone de couverture.

            // Image actuellement affichée.
            const imageDiaporama = zone.querySelector(
                ".image-couverture img"
            );


            // Bouton permettant d'afficher la photo précédente.
            const boutonPrecedent = zone.querySelector(
                ".diaporama-precedent"
            );


            // Bouton permettant d'afficher la photo suivante.
            const boutonSuivant = zone.querySelector(
                ".diaporama-suivant"
            );


            // Zone dans laquelle seront créés les petits
            // indicateurs permettant de choisir une photo.
            const zoneIndicateurs = zone.querySelector(
                ".indicateurs-diaporama"
            );


            // ======================================
            // SUIVRE LA PHOTO ACTUELLEMENT AFFICHÉE
            // ======================================
            //
            // indexImage représente la position de la photo
            // actuellement affichée dans le tableau "images".
            //
            // Les tableaux commencent à l'index 0 :
            // première photo = 0
            // deuxième photo = 1
            // troisième photo = 2

            let indexImage = 0;


            // ======================================
            // CRÉER LES INDICATEURS
            // ======================================
            //
            // map parcourt le tableau des images.
            // Pour chaque image, il prépare un petit bouton.
            //
            // data-index mémorise la position de la photo
            // que ce bouton doit afficher.
            //
            // La première photo reçoit la classe "actif"
            // parce qu'elle est affichée au démarrage.
            //
            // join("") rassemble tous les boutons en une
            // seule chaîne HTML.

            zoneIndicateurs.innerHTML = images.map((image, index) => `
                <button
                    class="indicateur-diaporama ${index === 0 ? "actif" : ""}"
                    data-index="${index}"
                    aria-label="Afficher la photo ${index + 1}">
                </button>
            `).join("");


            // Récupérer tous les indicateurs qui viennent
            // d'être créés dans le HTML.
            const indicateurs = zone.querySelectorAll(
                ".indicateur-diaporama"
            );


            // ======================================
            // FONCTION POUR CHANGER DE PHOTO
            // ======================================
            //
            // Cette fonction centralise le changement d'image.
            //
            // Elle est utilisée par :
            // - le bouton précédent ;
            // - le bouton suivant ;
            // - les indicateurs ;
            // - le changement automatique.

            function changerImage(nouvelIndex) {


                // Calculer le nouvel index.
                //
                // Le reste de la division (%) permet de revenir
                // au début lorsque l'on dépasse la dernière photo.
                //
                // Ajouter images.length permet aussi d'éviter
                // un index négatif lorsqu'on revient en arrière.

                indexImage = (nouvelIndex + images.length) % images.length;


                // Rendre progressivement l'image transparente.
                // Cette propriété permet de créer un effet
                // de transition entre les photos.
                imageDiaporama.style.opacity = "0";


                // Attendre 600 millisecondes avant de remplacer
                // la source de l'image.
                //
                // setTimeout exécute le code après le délai indiqué.

                setTimeout(() => {

                    // Remplacer l'ancienne image par la nouvelle.
                    imageDiaporama.src = images[indexImage];


                    // Faire réapparaître la nouvelle image.
                    imageDiaporama.style.opacity = "1";

                }, 600);


                // ======================================
                // ACTUALISER LES INDICATEURS
                // ======================================
                //
                // forEach parcourt tous les indicateurs.
                //
                // toggle ajoute la classe "actif" lorsque
                // l'indicateur correspond à l'image actuelle.
                //
                // Il retire cette classe des autres indicateurs.

                indicateurs.forEach((indicateur, index) => {

                    indicateur.classList.toggle(
                        "actif",
                        index === indexImage
                    );

                });

            }



            // ======================================
            // BOUTON PHOTO PRÉCÉDENTE
            // ======================================
            //
            // addEventListener écoute le clic de l'utilisateur.
            //
            // On retire 1 à l'index actuel pour revenir
            // à la photo précédente.

            boutonPrecedent.addEventListener("click", () => {

                changerImage(indexImage - 1);

            });



            // ======================================
            // BOUTON PHOTO SUIVANTE
            // ======================================
            //
            // On ajoute 1 à l'index actuel pour avancer
            // vers la photo suivante.

            boutonSuivant.addEventListener("click", () => {

                changerImage(indexImage + 1);

            });



            // ======================================
            // CLIC SUR UN INDICATEUR
            // ======================================
            //
            // Chaque indicateur possède un data-index.
            // Il indique la position de la photo à afficher.

            indicateurs.forEach(indicateur => {

                // Écouter le clic sur chaque indicateur.
                indicateur.addEventListener("click", () => {


                    // Lire la valeur de data-index.
                    //
                    // dataset permet de récupérer les attributs
                    // HTML qui commencent par "data-".
                    //
                    // Number transforme la valeur récupérée
                    // en nombre pour pouvoir l'utiliser comme index.

                    const choix = Number(indicateur.dataset.index);


                    // Afficher directement la photo sélectionnée.
                    changerImage(choix);

                });

            });



            // ======================================
            // CHANGEMENT AUTOMATIQUE DES PHOTOS
            // ======================================
            //
            // Si plusieurs images existent, le diaporama
            // avance automatiquement toutes les 4 secondes.
            //
            // setInterval répète une fonction à intervalles réguliers.
            //
            // Avec une seule image, il n'est pas nécessaire
            // de lancer ce changement automatique.

            if (images.length > 1) {

                setInterval(() => {

                    changerImage(indexImage + 1);

                }, 4000);

            }

            break;
        }



        // ======================================
        // MODÈLE 4 : COMPOSITION ÉDITORIALE
        // ======================================
        //
        // L'image et le contenu sont deux éléments séparés.
        // Leur disposition et leur apparence sont contrôlées
        // par les règles CSS du modèle éditorial.

        case "editorial":

            // Construire l'image et le contenu de la couverture.
            zone.innerHTML = `
                <div class="image-couverture">
                    <img src="${echapper(urlSure(couverture.image))}" alt="${echapper(couverture.titre)}">
                </div>

                ${contenu}
            `;

            break;



        // ======================================
        // MODÈLE PAR DÉFAUT
        // ======================================
        //
        // Si le modèle indiqué dans la configuration
        // ne correspond à aucun des quatre modèles connus,
        // on utilise une présentation simple.
        //
        // Cela évite de laisser la couverture sans contenu.

        default:

            // Afficher le titre et la description.
            zone.innerHTML = contenu;


            // Utiliser l'image principale en arrière-plan.
            zone.style.backgroundImage =
                `url("${urlImageCss(couverture.image)}")`;

    }



    // ======================================
    // BOUTON FLOTTANT VERS LA RÉSERVATION
    // ======================================
    //
    // Ce bouton reste visible au-dessus de la page
    // selon les règles définies dans le CSS.
    //
    // Lorsqu'un visiteur clique dessus, il est envoyé
    // directement vers la section de réservation.
    //
    // Le bouton est créé ici en JavaScript : il n'est
    // donc pas nécessaire de le placer manuellement
    // dans le fichier index.html.


    // ======================================
    // SUPPRIMER UN ANCIEN BOUTON
    // ======================================
    //
    // Rechercher un éventuel bouton flottant déjà présent.
    //
    // Cette vérification évite de créer plusieurs boutons
    // si afficherCouverture() est exécutée plusieurs fois.

    const ancienBouton = document.querySelector(
        ".bouton-contact-flottant"
    );


    // Si un ancien bouton existe, le supprimer.
    if (ancienBouton) {

        ancienBouton.remove();

    }



    // ======================================
    // CRÉER LE NOUVEAU BOUTON
    // ======================================

    // Créer un élément HTML de type lien <a>.
    //
    // On utilise un lien plutôt qu'un bouton classique
    // parce que son rôle est de conduire le visiteur
    // vers une autre section de la page.

    const boutonContact = document.createElement("a");


    // Lui attribuer sa classe CSS.
    //
    // Le CSS utilise cette classe pour gérer :
    // sa position, sa taille, sa couleur et son apparence.

    boutonContact.className = "bouton-contact-flottant";


    // Définir la destination du lien.
    //
    // Le symbole # indique qu'on veut atteindre
    // un élément HTML possédant cet identifiant.
    //
    // Ici, le visiteur sera dirigé vers :
    // id="section-reservation"

    boutonContact.href = "#section-reservation";


    // Ajouter une description destinée notamment
    // aux lecteurs d'écran.
    //
    // Elle permet aux personnes utilisant une assistance
    // vocale de comprendre la fonction du bouton.

    boutonContact.setAttribute(
        "aria-label",
        "Accéder à la réservation"
    );



    // ======================================
    // AJOUTER L'ICÔNE DU BOUTON
    // ======================================
    //
    // L'icône est dessinée directement avec du SVG.
    //
    // SVG est un format graphique vectoriel :
    // il permet d'afficher une icône nette à différentes tailles.
    //
    // currentColor signifie que l'icône reprend
    // la couleur définie par le CSS pour le texte.

    boutonContact.innerHTML = `
    <svg
        class="icone-contact"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.66 15L2 22l5.17-1.32A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.13l-.3-.18-3.07.79.82-2.99-.2-.31A8 8 0 1 1 12 20Zm4.4-5.99c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
        />
    </svg>
    `;



    // ======================================
    // AJOUTER LE BOUTON À LA PAGE
    // ======================================
    //
    // Jusqu'ici, le bouton a été créé et configuré,
    // mais il n'est pas encore visible dans la page.
    //
    // appendChild l'ajoute comme enfant de document.body.
    //
    // Il devient alors un élément réel du HTML affiché
    // par le navigateur.

    document.body.appendChild(boutonContact);

}
