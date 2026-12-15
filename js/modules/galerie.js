
// ======================================
// IMPORTER LA CONFIGURATION DE L'HÔTEL
// ======================================
//
// HOTEL_CONFIG contient les informations propres à l'hôtel.
// On récupère ici les photographies enregistrées dans
// HOTEL_CONFIG.galerie.

import { HOTEL_CONFIG } from "../config/hotel.config.js";


// ======================================
// MODULE GALERIE ET LIGHTBOX
// ======================================
//
// Ce module construit la galerie photographique de l'hôtel.
//
// Il possède deux parties :
//
// 1. La galerie : les photographies affichées directement
//    dans la page.
//
// 2. La Lightbox : une fenêtre qui affiche une photographie
//    en grand lorsque le visiteur clique dessus.
//
// La Lightbox permet également :
// - de passer à la photo suivante ;
// - de revenir à la photo précédente ;
// - de fermer la fenêtre ;
// - de naviguer avec les touches du clavier.
//
// Les classes CSS définissent l'apparence et les animations.


export function afficherGalerie() {


    // ======================================
    // RÉCUPÉRER LA ZONE DE LA GALERIE
    // ======================================
    //
    // Rechercher dans le HTML l'élément qui possède
    // l'identifiant "galerie-hotel".
    //
    // C'est dans cette zone que les petites photographies
    // de la galerie seront affichées.

    const zone = document.querySelector("#galerie-hotel");


    // Vérifier que la zone existe.
    //
    // Si elle est absente du HTML, on arrête la fonction.
    // Cela évite de provoquer une erreur JavaScript.

    if (!zone) return;


    // Vider la galerie avant de construire son contenu.
    //
    // Cela évite de conserver les anciennes photographies
    // si la fonction est exécutée plusieurs fois.

    zone.innerHTML = "";



    // ======================================
    // RÉCUPÉRER LES PHOTOGRAPHIES
    // ======================================
    //
    // HOTEL_CONFIG.galerie contient le tableau des photos.
    //
    // L'opérateur || permet de prévoir une valeur de secours.
    //
    // Si galerie n'existe pas dans la configuration,
    // on utilise un tableau vide [].

    const photos = HOTEL_CONFIG.galerie || [];


    // Vérifier si la galerie contient des photographies.
    //
    // Si le tableau est vide, il n'y a rien à afficher.
    // On arrête donc la fonction.

    if (photos.length === 0) return;



    // ======================================
    // CRÉER LA FENÊTRE LIGHTBOX
    // ======================================
    //
    // La Lightbox est la fenêtre qui apparaît au-dessus
    // de la page lorsqu'un visiteur clique sur une photo.
    //
    // On crée une div qui contiendra :
    // - le bouton de fermeture ;
    // - le bouton précédent ;
    // - la grande photographie ;
    // - le bouton suivant ;
    // - le compteur de photographies.

    const lightbox = document.createElement("div");


    // Attribuer la classe CSS principale.
    //
    // Le CSS utilise cette classe pour définir
    // l'apparence et la position de la fenêtre.

    lightbox.className = "lightbox-galerie";


    // Indiquer aux technologies d'assistance que la fenêtre
    // est initialement masquée.
    //
    // aria-hidden="true" signifie que son contenu ne doit
    // pas être présenté comme visible aux lecteurs d'écran.

    lightbox.setAttribute("aria-hidden", "true");



    // ======================================
    // CONSTRUIRE LE CONTENU DE LA LIGHTBOX
    // ======================================
    //
    // innerHTML permet d'insérer plusieurs éléments HTML
    // dans la fenêtre en une seule opération.

    lightbox.innerHTML = `

        <!-- Bouton pour fermer la fenêtre -->
        <button class="lightbox-fermer" aria-label="Fermer">
            ×
        </button>


        <!-- Bouton pour revenir à la photo précédente -->
        <button class="lightbox-precedent" aria-label="Photo précédente">
            ‹
        </button>


        <!-- Grande image affichée dans la Lightbox -->
        <img class="lightbox-image" src="" alt="Photo de l'hôtel">


        <!-- Bouton pour afficher la photo suivante -->
        <button class="lightbox-suivant" aria-label="Photo suivante">
            ›
        </button>


        <!-- Compteur : position de la photo dans la galerie -->
        <p class="lightbox-compteur"></p>

    `;



    // ======================================
    // AJOUTER LA LIGHTBOX AU DOCUMENT
    // ======================================
    //
    // La fenêtre vient d'être créée, mais elle n'est pas
    // encore intégrée dans la page.
    //
    // appendChild l'ajoute directement dans document.body.
    //
    // Elle pourra ainsi apparaître au-dessus des autres
    // sections du site grâce aux règles CSS.

    document.body.appendChild(lightbox);



    // ======================================
    // RÉCUPÉRER LES ÉLÉMENTS DE LA LIGHTBOX
    // ======================================
    //
    // On récupère les éléments qui seront manipulés
    // pendant la navigation entre les photographies.


    // La grande image qui sera remplacée à chaque navigation.

    const grandeImage = lightbox.querySelector(".lightbox-image");


    // Le paragraphe qui affiche le numéro de la photo actuelle.

    const compteur = lightbox.querySelector(".lightbox-compteur");



    // ======================================
    // MÉMORISER LA PHOTO ACTUELLE
    // ======================================
    //
    // indexActuel représente la position de la photographie
    // actuellement affichée dans le tableau "photos".
    //
    // Le premier élément d'un tableau possède l'index 0.
    //
    // Cette variable évoluera lorsque le visiteur
    // passera d'une photo à une autre.

    let indexActuel = 0;



    // ======================================
    // FONCTION DE PRÉCHARGEMENT
    // ======================================
    //
    // Cette fonction prépare une photographie en mémoire
    // sans l'afficher dans la Lightbox.
    //
    // Le but est de rendre la navigation plus fluide :
    // lorsque le visiteur demande la photo suivante,
    // le navigateur peut avoir déjà commencé à la télécharger.

    function prechargerPhoto(index) {


        // Créer un nouvel objet Image.
        //
        // Il permet de demander au navigateur de charger
        // une photographie sans créer une image visible
        // dans la page HTML.

        const image = new Image();


        // Indiquer au navigateur quelle photographie
        // il doit préparer.

        image.src = photos[index];

    }



    // ======================================
    // FONCTION POUR AFFICHER UNE PHOTOGRAPHIE
    // ======================================
    //
    // Cette fonction est au cœur de la Lightbox.
    //
    // Elle reçoit un index et affiche la photographie
    // correspondante.
    //
    // Elle actualise également le compteur et prépare
    // les photographies voisines.

    function afficherPhoto(index) {


        // ======================================
        // CALCULER LE BON INDEX
        // ======================================
        //
        // On utilise l'opérateur % (modulo).
        //
        // Il permet de revenir au début lorsque l'on dépasse
        // la dernière photo.
        //
        // Il permet aussi de revenir à la dernière photo
        // lorsqu'on recule depuis la première.
        //
        // Exemple avec 4 photographies :
        // index 0 = première photo
        // index 1 = deuxième photo
        // index 2 = troisième photo
        // index 3 = quatrième photo
        //
        // Après la quatrième, on revient à la première.

        indexActuel = (index + photos.length) % photos.length;



        // ======================================
        // PRÉPARER LA TRANSITION VISUELLE
        // ======================================
        //
        // Rendre progressivement la grande image transparente.
        //
        // Le CSS peut définir une transition sur opacity
        // pour produire un effet de disparition.

        grandeImage.style.opacity = "0";


        // ======================================
        // ATTENDRE LE CHARGEMENT DE LA NOUVELLE IMAGE
        // ======================================
        //
        // onload est une fonction exécutée lorsque
        // le navigateur a terminé de charger l'image.
        //
        // On attend donc que la nouvelle photographie
        // soit chargée avant de la rendre visible.

        grandeImage.onload = () => {

            // Faire réapparaître progressivement la photographie.

            grandeImage.style.opacity = "1";

        };


        // Remplacer la source de la grande image.
        //
        // photos[indexActuel] récupère le chemin
        // de la photographie sélectionnée.

        grandeImage.src = photos[indexActuel];


        // Actualiser le texte alternatif.
        //
        // Il indique le numéro de la photo actuellement affichée.

        grandeImage.alt = `Photo ${indexActuel + 1} de l'hôtel`;



        // ======================================
        // GÉRER LES IMAGES DÉJÀ EN CACHE
        // ======================================
        //
        // Une image peut être déjà téléchargée et enregistrée
        // temporairement par le navigateur.
        //
        // Dans ce cas, elle peut être disponible immédiatement.
        //
        // complete indique si le chargement est terminé.
        //
        // naturalWidth > 0 permet de vérifier que l'image
        // a bien été chargée et possède une largeur valide.

        if (grandeImage.complete && grandeImage.naturalWidth > 0) {

            // Afficher immédiatement l'image déjà disponible.

            grandeImage.style.opacity = "1";

        }



        // ======================================
        // ACTUALISER LE COMPTEUR
        // ======================================
        //
        // indexActuel commence à 0.
        // On ajoute donc 1 pour afficher un numéro naturel.
        //
        // Exemple :
        // 1 / 8 signifie que la première photo sur huit
        // est actuellement affichée.

        compteur.textContent = `${indexActuel + 1} / ${photos.length}`;



        // ======================================
        // PRÉCHARGER LES PHOTOGRAPHIES VOISINES
        // ======================================
        //
        // On prépare la photo suivante et la photo précédente.
        //
        // Cela permet d'améliorer la fluidité de navigation.


        // Calculer l'index de la photo suivante.

        const suivante = (indexActuel + 1) % photos.length;


        // Calculer l'index de la photo précédente.
        //
        // On ajoute photos.length pour éviter un index négatif.

        const precedente = (indexActuel - 1 + photos.length) % photos.length;


        // Préparer la photographie suivante.

        prechargerPhoto(suivante);


        // Préparer la photographie précédente.

        prechargerPhoto(precedente);

    }



    // ======================================
    // FONCTION POUR OUVRIR LA LIGHTBOX
    // ======================================
    //
    // Cette fonction est appelée lorsqu'un visiteur
    // clique sur une photographie de la galerie.
    //
    // Elle reçoit l'index de la photo sélectionnée.

    function ouvrirLightbox(index) {


        // Afficher d'abord la photographie demandée.

        afficherPhoto(index);


        // Ajouter la classe CSS qui rend la Lightbox visible.
        //
        // Le CSS utilise "lightbox-active" pour afficher
        // la fenêtre et éventuellement déclencher son animation.

        lightbox.classList.add("lightbox-active");


        // Indiquer aux lecteurs d'écran que la fenêtre
        // est maintenant visible.

        lightbox.setAttribute("aria-hidden", "false");


        // Bloquer le défilement de la page derrière la Lightbox.
        //
        // hidden empêche le visiteur de faire défiler
        // la page pendant qu'il consulte une photo en grand.

        document.body.style.overflow = "hidden";

    }



    // ======================================
    // FONCTION POUR FERMER LA LIGHTBOX
    // ======================================
    //
    // Cette fonction masque la fenêtre et rétablit
    // le défilement normal de la page.

    function fermerLightbox() {


        // Retirer la classe qui rend la fenêtre visible.

        lightbox.classList.remove("lightbox-active");


        // Indiquer que la fenêtre est maintenant masquée.

        lightbox.setAttribute("aria-hidden", "true");


        // Rétablir le défilement normal du document.
        //
        // Une chaîne vide permet de retirer la valeur
        // inline "hidden" définie lors de l'ouverture.

        document.body.style.overflow = "";

    }



    // ======================================
    // CONSTRUIRE LA GALERIE PRINCIPALE
    // ======================================
    //
    // On parcourt toutes les photographies de la configuration.
    //
    // Pour chaque photo, on crée une image cliquable
    // qui sera affichée dans la galerie de la page.

    photos.forEach((photo, index) => {


        // Créer une balise HTML <img>.

        const image = document.createElement("img");


        // Définir le chemin de la photographie.

        image.src = photo;


        // Chargement différé.
        //
        // Le navigateur peut attendre que le visiteur
        // approche de l'image avant de la télécharger.
        //
        // Cela réduit le poids du chargement initial.

        image.loading = "lazy";


        // Demander au navigateur de décoder l'image
        // de manière asynchrone.
        //
        // Cela peut aider à éviter de bloquer inutilement
        // l'affichage de la page pendant le décodage.

        image.decoding = "async";


        // Texte alternatif de la photographie.
        //
        // index + 1 permet d'afficher un numéro commençant à 1.

        image.alt = `Photo ${index + 1} de l'hôtel`;


        // Ajouter la classe CSS de chaque image de la galerie.

        image.classList.add("image-galerie");



        // ======================================
        // OUVRIR LA LIGHTBOX AU CLIC
        // ======================================
        //
        // Chaque image possède un écouteur d'événement.
        //
        // Lorsqu'on clique dessus, on appelle ouvrirLightbox()
        // en lui transmettant l'index de cette photographie.

        image.addEventListener("click", () => {

            ouvrirLightbox(index);

        });



        // Ajouter la photographie à la galerie de la page.

        zone.appendChild(image);

    });



    // ======================================
    // BOUTON DE FERMETURE
    // ======================================
    //
    // Récupérer le bouton de fermeture dans la Lightbox.
    //
    // Lorsqu'on clique dessus, on appelle fermerLightbox().

    lightbox.querySelector(".lightbox-fermer")

        .addEventListener("click", fermerLightbox);



    // ======================================
    // BOUTON PHOTO PRÉCÉDENTE
    // ======================================
    //
    // Lorsqu'on clique sur ce bouton, on retire 1
    // à l'index actuel pour afficher la photo précédente.

    lightbox.querySelector(".lightbox-precedent")

        .addEventListener("click", () => {

            afficherPhoto(indexActuel - 1);

        });



    // ======================================
    // BOUTON PHOTO SUIVANTE
    // ======================================
    //
    // Lorsqu'on clique sur ce bouton, on ajoute 1
    // à l'index actuel pour afficher la photo suivante.

    lightbox.querySelector(".lightbox-suivant")

        .addEventListener("click", () => {

            afficherPhoto(indexActuel + 1);

        });



    // ======================================
    // FERMER EN CLIQUANT SUR LE FOND
    // ======================================
    //
    // On écoute les clics sur toute la Lightbox.
    //
    // event représente l'événement déclenché par le clic.
    //
    // event.target indique précisément l'élément
    // sur lequel le visiteur a cliqué.
    //
    // On ferme uniquement si le clic a été effectué
    // directement sur le fond de la Lightbox.
    //
    // Cela évite de fermer la fenêtre lorsque le visiteur
    // clique sur la photographie ou sur un bouton.

    lightbox.addEventListener("click", (event) => {


        // Vérifier si la cible du clic est exactement
        // la fenêtre Lightbox elle-même.

        if (event.target === lightbox) {

            // Fermer la fenêtre.

            fermerLightbox();

        }

    });



    // ======================================
    // NAVIGATION AU CLAVIER
    // ======================================
    //
    // On écoute les touches du clavier sur le document.
    //
    // Le visiteur peut utiliser :
    // - Échap (Escape) pour fermer la Lightbox ;
    // - Flèche droite (ArrowRight) pour avancer ;
    // - Flèche gauche (ArrowLeft) pour reculer.
    //
    // Cette navigation fonctionne uniquement lorsque
    // la Lightbox est ouverte.

    document.addEventListener("keydown", (event) => {


        // Vérifier si la Lightbox est actuellement visible.
        //
        // Si elle n'a pas la classe "lightbox-active",
        // on arrête immédiatement le traitement.

        if (!lightbox.classList.contains("lightbox-active")) return;



        // ======================================
        // TOUCHE ÉCHAP
        // ======================================
        //
        // Escape correspond à la touche Échap du clavier.
        //
        // Elle permet de fermer la Lightbox.

        if (event.key === "Escape") {

            fermerLightbox();

        }



        // ======================================
        // FLÈCHE DROITE
        // ======================================
        //
        // ArrowRight correspond à la flèche droite.
        //
        // Elle affiche la photographie suivante.

        if (event.key === "ArrowRight") {

            afficherPhoto(indexActuel + 1);

        }



        // ======================================
        // FLÈCHE GAUCHE
        // ======================================
        //
        // ArrowLeft correspond à la flèche gauche.
        //
        // Elle affiche la photographie précédente.

        if (event.key === "ArrowLeft") {

            afficherPhoto(indexActuel - 1);

        }

    });

}
