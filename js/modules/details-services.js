
// Importer la configuration de l'hôtel.
//
// Ce fichier contient les données des services :
// leurs noms, descriptions, photographies et informations.
//
// Le module lit ces données pour construire automatiquement
// les sections détaillées de chaque service.

import { HOTEL_CONFIG } from "../config/hotel.config.js";


// ======================================
// MODULE DE DÉTAILS DES SERVICES
// ======================================
//
// Ce module construit les sections détaillées des services
// de l'hôtel.
//
// Exemple :
// - Piscine
// - Restaurant
// - Parking
// - Wi-Fi
//
// Chaque service disponible peut contenir :
// - un titre ;
// - une description ;
// - une galerie de photographies ;
// - des informations complémentaires.
//
// Le CSS s'occupe ensuite de leur apparence.


export function afficherDetailsServices() {


    // ======================================
    // RÉCUPÉRER LA ZONE PRINCIPALE
    // ======================================
    //
    // Rechercher dans index.html l'élément qui possède
    // l'identifiant "details-services".
    //
    // C'est dans cette zone que toutes les sections
    // détaillées des services seront ajoutées.

    const zone = document.querySelector("#details-services");


    // Vider la zone avant de construire les sections.
    //
    // Cela évite de conserver les anciens éléments
    // si cette fonction est exécutée plusieurs fois.

    zone.innerHTML = "";


    // ======================================
    // PARCOURIR LES SERVICES DE L'HÔTEL
    // ======================================
    //
    // HOTEL_CONFIG.services contient un tableau de services.
    //
    // forEach parcourt chaque service individuellement.
    //
    // À chaque passage, la variable "service" représente
    // un seul service du tableau.

    HOTEL_CONFIG.services.forEach((service) => {


        // ======================================
        // VÉRIFIER SI LE SERVICE EST DISPONIBLE
        // ======================================
        //
        // On ne veut afficher que les services activés
        // dans le fichier hotel.config.js.
        //
        // Si disponible n'est pas exactement égal à true,
        // on ignore ce service.
        //
        // return arrête uniquement le traitement du service
        // actuel et passe au service suivant du forEach.

        if (service.disponible !== true) {

            return;

        }


        // ======================================
        // CRÉER LA SECTION DU SERVICE
        // ======================================
        //
        // createElement crée un nouvel élément HTML.
        //
        // Ici, on crée une balise <section>.
        // Chaque service disposera de sa propre section.

        const section = document.createElement("section");


        // Donner à la section un identifiant unique
        // construit à partir de l'identifiant du service.
        //
        // Exemple :
        // Si service.id vaut "piscine",
        // l'identifiant obtenu sera "detail-piscine".
        //
        // Cet identifiant peut être utilisé par un lien
        // pour accéder directement au détail du service.

        section.id = `detail-${service.id}`;


        // Ajouter la classe CSS qui permet de personnaliser
        // l'apparence de toutes les sections de services.

        section.classList.add("detail-service");



        // ======================================
        // CRÉER LE TITRE DU SERVICE
        // ======================================
        //
        // Créer une balise <h2> pour afficher le nom du service.

        const titre = document.createElement("h2");


        // Insérer le nom provenant de la configuration.
        //
        // Exemple : "Piscine".

        titre.textContent = service.nom;


        // Ajouter le titre à l'intérieur de la section.
        section.appendChild(titre);



        // ======================================
        // AJOUTER LA DESCRIPTION
        // ======================================
        //
        // La description est facultative.
        //
        // On vérifie donc qu'elle existe avant de créer
        // son élément HTML.

        if (service.description) {


            // Créer une balise <p> pour le texte.

            const description = document.createElement("p");


            // Insérer la description du service.

            description.textContent = service.description;


            // Ajouter la description à la section.

            section.appendChild(description);

        }



        // ======================================
        // GALERIE PHOTOGRAPHIQUE DU SERVICE
        // ======================================
        //
        // La galerie n'est créée que si le service possède
        // au moins une photographie.
        //
        // service.images est un tableau d'images.
        // Chaque image contient notamment :
        // - src : le chemin de la photographie ;
        // - description : le texte qui accompagne la photo.

        if (service.images && service.images.length > 0) {


            // ======================================
            // CRÉER LE CONTENEUR DE LA GALERIE
            // ======================================
            //
            // Cette div regroupera :
            // - la grande image ;
            // - sa description ;
            // - les miniatures.

            const galerie = document.createElement("div");


            // Ajouter la classe CSS de la galerie.

            galerie.classList.add("galerie-detail-service");



            // ======================================
            // RÉCUPÉRER LA PREMIÈRE PHOTOGRAPHIE
            // ======================================
            //
            // Les tableaux commencent à l'index 0.
            //
            // images[0] représente donc la première photographie.
            //
            // Elle sera affichée en grand au démarrage.

            const premiereImage = service.images[0];



            // ======================================
            // CRÉER LA GRANDE IMAGE
            // ======================================

            const imagePrincipale = document.createElement("img");


            // Définir le chemin de la première photographie.
            //
            // La propriété src indique au navigateur
            // quelle image doit être affichée.

            imagePrincipale.src = premiereImage.src;


            // Chargement différé.
            //
            // Le navigateur peut attendre que le visiteur
            // approche de cette image avant de la télécharger.
            //
            // Cela réduit le chargement initial de la page,
            // ce qui est utile sur les réseaux mobiles lents.

            imagePrincipale.loading = "lazy";


            // Texte alternatif pour décrire l'image.
            //
            // Ce texte peut être lu par un lecteur d'écran
            // et peut aussi apparaître si l'image ne se charge pas.

            imagePrincipale.alt = `Photo du service ${service.nom}`;


            // Classe CSS de la grande photographie.

            imagePrincipale.classList.add("image-principale-service");



            // ======================================
            // DESCRIPTION DE LA PHOTOGRAPHIE
            // ======================================
            //
            // Ce paragraphe affiche la description de l'image
            // actuellement sélectionnée.

            const descriptionImage = document.createElement("p");


            // Afficher la description de la première image.

            descriptionImage.textContent = premiereImage.description;


            // Classe CSS de cette description.

            descriptionImage.classList.add("description-image-service");



            // ======================================
            // CRÉER LA ZONE DES MINIATURES
            // ======================================
            //
            // Les miniatures sont les petites images affichées
            // sous la grande photographie.
            //
            // Elles permettent au visiteur de choisir
            // quelle photographie afficher en grand.

            const miniatures = document.createElement("div");


            // Classe CSS qui organise les miniatures.

            miniatures.classList.add("miniatures-service");



            // ======================================
            // PARCOURIR TOUTES LES PHOTOGRAPHIES
            // ======================================
            //
            // On parcourt le tableau service.images.
            //
            // "image" représente la photographie actuelle.
            // "index" représente sa position dans le tableau.

            service.images.forEach((image, index) => {


                // ======================================
                // CRÉER UNE MINIATURE
                // ======================================
                //
                // Chaque photographie possède sa propre
                // miniature cliquable.

                const miniature = document.createElement("img");


                // Définir le chemin de cette miniature.

                miniature.src = image.src;


                // Chargement différé pour éviter de télécharger
                // toutes les petites images dès l'ouverture du site.

                miniature.loading = "lazy";


                // Texte alternatif de la miniature.
                //
                // index + 1 permet d'afficher un numéro
                // commençant à 1 plutôt qu'à 0.

                miniature.alt = `Miniature ${index + 1} du service ${service.nom}`;


                // Classe CSS commune à toutes les miniatures.

                miniature.classList.add("miniature-service");



                // ======================================
                // SÉLECTION INITIALE
                // ======================================
                //
                // Au démarrage, la première miniature correspond
                // à la grande image affichée.
                //
                // On lui ajoute donc la classe "miniature-active".
                //
                // Le CSS peut utiliser cette classe pour
                // mettre en évidence la photo sélectionnée.

                if (index === 0) {

                    miniature.classList.add("miniature-active");

                }



                // ======================================
                // CHANGER LA GRANDE IMAGE AU CLIC
                // ======================================
                //
                // Lorsqu'un visiteur clique sur une miniature,
                // on remplace la grande image par celle choisie.

                miniature.addEventListener("click", () => {


                    // Modifier la source de la grande image.
                    //
                    // L'ancienne photographie est remplacée
                    // par celle de la miniature sélectionnée.

                    imagePrincipale.src = image.src;


                    // Actualiser également le texte descriptif.

                    descriptionImage.textContent = image.description;



                    // ======================================
                    // RETIRER L'ANCIENNE SÉLECTION
                    // ======================================
                    //
                    // querySelectorAll récupère toutes les miniatures.
                    //
                    // forEach parcourt chacune d'elles pour retirer
                    // la classe qui indique la sélection active.

                    miniatures.querySelectorAll(".miniature-service")

                        .forEach((photo) => {

                            photo.classList.remove("miniature-active");

                        });



                    // ======================================
                    // ACTIVER LA NOUVELLE MINIATURE
                    // ======================================
                    //
                    // On ajoute la classe à la miniature cliquée.
                    //
                    // Le CSS pourra alors la distinguer
                    // visuellement des autres photographies.

                    miniature.classList.add("miniature-active");

                });



                // Ajouter la miniature à la zone qui les regroupe.

                miniatures.appendChild(miniature);

            });



            // ======================================
            // ASSEMBLER LA GALERIE
            // ======================================
            //
            // Jusqu'ici, les éléments ont été créés séparément.
            //
            // appendChild permet de les placer les uns
            // à la suite des autres dans le conteneur principal.


            // Ajouter la grande photographie.

            galerie.appendChild(imagePrincipale);


            // Ajouter sa description.

            galerie.appendChild(descriptionImage);


            // Ajouter la zone des miniatures.

            galerie.appendChild(miniatures);



            // Ajouter toute la galerie à la section du service.

            section.appendChild(galerie);

        }



        // ======================================
        // INFORMATIONS COMPLÉMENTAIRES DU SERVICE
        // ======================================
        //
        // Ces informations permettent de présenter
        // des détails supplémentaires.
        //
        // Exemple :
        // - horaires ;
        // - équipements ;
        // - conditions d'accès ;
        // - caractéristiques particulières.
        //
        // Chaque information possède :
        // - une icône ;
        // - un titre ;
        // - une description.

        if (service.informations && service.informations.length > 0) {


            // ======================================
            // CRÉER LE CONTENEUR DES INFORMATIONS
            // ======================================
            //
            // Il regroupera toutes les cartes d'informations
            // appartenant à ce service.

            const conteneur = document.createElement("div");


            // Classe CSS du conteneur.

            conteneur.classList.add("informations-service");



            // ======================================
            // PARCOURIR LES INFORMATIONS
            // ======================================
            //
            // Chaque passage traite une seule information.

            service.informations.forEach((information) => {


                // ======================================
                // CRÉER UNE CARTE
                // ======================================
                //
                // Chaque information sera présentée
                // dans un bloc HTML indépendant.

                const carte = document.createElement("div");


                // Classe CSS de cette carte.

                carte.classList.add("carte-information-service");



                // ======================================
                // CRÉER L'ICÔNE
                // ======================================
                //
                // L'icône est récupérée dans la configuration.
                // Elle peut être un symbole ou un emoji.

                const icone = document.createElement("span");


                // Classe CSS de l'icône.

                icone.classList.add("icone-information-service");


                // Insérer le symbole de l'icône.

                icone.textContent = information.icone;



                // ======================================
                // CRÉER LE TITRE DE L'INFORMATION
                // ======================================

                const titreInformation = document.createElement("h3");


                // Insérer le titre provenant de la configuration.

                titreInformation.textContent = information.titre;



                // ======================================
                // CRÉER LA DESCRIPTION DE L'INFORMATION
                // ======================================

                const descriptionInformation = document.createElement("p");


                // Insérer le texte descriptif.

                descriptionInformation.textContent = information.description;



                // ======================================
                // ASSEMBLER LA CARTE
                // ======================================
                //
                // Ajouter les trois éléments à la carte :
                // l'icône, le titre et la description.

                carte.appendChild(icone);

                carte.appendChild(titreInformation);

                carte.appendChild(descriptionInformation);



                // Ajouter cette carte au conteneur général.

                conteneur.appendChild(carte);

            });



            // Ajouter toutes les cartes d'informations
            // à la section du service.

            section.appendChild(conteneur);

        }



        // ======================================
        // AJOUTER LA SECTION À LA PAGE
        // ======================================
        //
        // À ce stade, la section contient tous les éléments
        // disponibles pour ce service :
        //
        // - son titre ;
        // - sa description éventuelle ;
        // - sa galerie éventuelle ;
        // - ses informations complémentaires éventuelles.
        //
        // On ajoute maintenant la section complète
        // dans la zone principale de la page.

        zone.appendChild(section);

    });

}
