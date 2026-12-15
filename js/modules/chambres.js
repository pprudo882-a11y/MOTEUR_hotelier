
// ============================================================================
// CHAMBRES.JS
// MODULE DE PRÉSENTATION DES CHAMBRES DE L'HÔTEL
// ============================================================================
//
// OBJECTIF DU FICHIER
// -------------------
// Ce module construit et affiche les catégories et les chambres de l'hôtel.
//
// Il récupère les informations depuis hotel.config.js et construit
// automatiquement les éléments HTML nécessaires.
//
// Il gère notamment :
//
// 1. La galerie photographique de chaque chambre.
// 2. Les miniatures permettant de changer la photo principale.
// 3. Les catégories de chambres.
// 4. Le modèle Luxe avec navigation entre les chambres.
// 5. Les cartes de chambres pour les autres styles.
// 6. L'affichage progressif dans le style Naturel.
// 7. L'ouverture de la fenêtre de détails d'une chambre.
//
// IMPORTANT :
// Les informations des chambres se trouvent dans HOTEL_CONFIG.chambres.
// Les règles de présentation se trouvent dans les fichiers CSS.
//
// ============================================================================


// ============================================================================
// 01. IMPORTATION DES MODULES
// ============================================================================
//
// HOTEL_CONFIG :
// Contient les informations et les réglages propres à l'hôtel.
//
// ouvrirDetailsChambre :
// Permet d'ouvrir la fenêtre contenant les informations détaillées
// de la chambre sélectionnée.
//
// ============================================================================

import { HOTEL_CONFIG } from "../config/hotel.config.js";

import { ouvrirDetailsChambre } from "./details-chambre.js";



// SÉCURITÉ : textes de la fiche échappés avant insertion dans le HTML.
import { echapper } from "../utils/securite.js";
// ============================================================================
// 02. CRÉER LA GALERIE PHOTOGRAPHIQUE D'UNE CHAMBRE
// ============================================================================
//
// FONCTION : creerGalerieChambre(chambre)
//
// OBJECTIF :
// Construire une galerie photographique contenant :
//
// - Une grande image principale.
// - Des miniatures.
// - Un événement au clic sur chaque miniature.
//
// NOUVELLE STRUCTURE DES IMAGES :
//
// images: [
//     {
//         src: "images/hotels/standard.jpg",
//         description: "Vue de la chambre"
//     }
// ]
//
// La fonction utilise donc :
//
// image.src :
// Le chemin de la photographie.
//
// image.description :
// La description de la photographie.
//
// ============================================================================

function creerGalerieChambre(chambre) {


    // ------------------------------------------------------------------------
    // ÉTAPE 1 : CRÉER LE CONTENEUR PRINCIPAL
    // ------------------------------------------------------------------------

    const galerie = document.createElement("div");

    galerie.classList.add("galerie-chambre");


    // ------------------------------------------------------------------------
    // ÉTAPE 2 : VÉRIFIER LES PHOTOGRAPHIES DISPONIBLES
    // ------------------------------------------------------------------------
    //
    // Array.isArray() vérifie que chambre.images est bien un tableau.
    //
    // filter() conserve uniquement les images qui possèdent un chemin src.
    //
    // Cette vérification évite les erreurs lorsqu'une chambre ne possède
    // aucune photographie correctement renseignée.
    //
    // ------------------------------------------------------------------------

    const images = Array.isArray(chambre.images)
        ? chambre.images.filter((image) => image && image.src)
        : [];


    // Si aucune image n'est disponible, afficher un message.
    if (images.length === 0) {

        galerie.textContent = "Aucune photo disponible pour cette chambre.";

        return galerie;

    }


    // ------------------------------------------------------------------------
    // ÉTAPE 3 : CRÉER LA GRANDE IMAGE
    // ------------------------------------------------------------------------

    const imagePrincipale = document.createElement("img");

    // Le chemin de la première photographie.
    imagePrincipale.src = images[0].src;

    imagePrincipale.loading = "lazy";

    // Utiliser la description si elle existe.
    imagePrincipale.alt = images[0].description || chambre.nom;

    imagePrincipale.classList.add("image-principale-chambre");


    // ------------------------------------------------------------------------
    // ÉTAPE 4 : CRÉER LA ZONE DES MINIATURES
    // ------------------------------------------------------------------------

    const miniatures = document.createElement("div");

    miniatures.classList.add("miniatures-chambre");


    // ------------------------------------------------------------------------
    // ÉTAPE 5 : PARCOURIR LES PHOTOGRAPHIES
    // ------------------------------------------------------------------------
    //
    // forEach() parcourt chaque photographie du tableau.
    //
    // image : objet contenant src et description.
    // index : position de la photographie dans le tableau.
    //
    // ------------------------------------------------------------------------

    images.forEach((image, index) => {


        // ---------------------------------------------------------------------
        // A. CRÉER UNE MINIATURE
        // ---------------------------------------------------------------------

        const miniature = document.createElement("img");

        miniature.src = image.src;

        miniature.loading = "lazy";

        miniature.alt = image.description ||
            `${echapper(chambre.nom)} - photo ${index + 1}`;

        miniature.classList.add("miniature-chambre");


        // ---------------------------------------------------------------------
        // B. SÉLECTIONNER LA PREMIÈRE MINIATURE
        // ---------------------------------------------------------------------
        //
        // Au départ, la première photographie est affichée en grand.
        // On lui attribue donc la classe miniature-active.
        //
        // ---------------------------------------------------------------------

        if (index === 0) {

            miniature.classList.add("miniature-active");

        }


        // ---------------------------------------------------------------------
        // C. CHANGER LA GRANDE PHOTO AU CLIC
        // ---------------------------------------------------------------------
        //
        // Lorsqu'un visiteur clique sur une miniature :
        //
        // 1. La grande image prend le chemin de la photo sélectionnée.
        // 2. Toutes les miniatures perdent leur sélection.
        // 3. La miniature cliquée devient active.
        //
        // ---------------------------------------------------------------------

        miniature.addEventListener("click", () => {


            // Afficher la photographie sélectionnée.
            imagePrincipale.src = image.src;

            imagePrincipale.alt = image.description || chambre.nom;


            // Retirer la sélection de toutes les miniatures.
            miniatures.querySelectorAll(".miniature-chambre")
                .forEach((photo) => {

                    photo.classList.remove("miniature-active");

                });


            // Sélectionner uniquement la miniature cliquée.
            miniature.classList.add("miniature-active");

        });


        // Ajouter la miniature à la zone prévue.
        miniatures.appendChild(miniature);

    });


    // ------------------------------------------------------------------------
    // ÉTAPE 6 : ASSEMBLER LA GALERIE
    // ------------------------------------------------------------------------

    galerie.appendChild(imagePrincipale);

    galerie.appendChild(miniatures);


    // ------------------------------------------------------------------------
    // ÉTAPE 7 : RETOURNER LA GALERIE
    // ------------------------------------------------------------------------
    //
    // La fonction retourne la galerie complète.
    // Une autre partie du module pourra ensuite l'insérer dans la page.
    //
    // ------------------------------------------------------------------------

    return galerie;

}


// ============================================================================
// 03. FONCTION PRINCIPALE : AFFICHER LES CHAMBRES
// ============================================================================
//
// FONCTION : afficherChambres()
//
// OBJECTIF :
// Construire toute la section des chambres à partir de HOTEL_CONFIG.
//
// Cette fonction est appelée depuis app.js.
//
// ============================================================================

export function afficherChambres() {


    // =========================================================================
    // ÉTAPE 1 : RÉCUPÉRER LA ZONE PRINCIPALE
    // =========================================================================

    const zone = document.querySelector("#liste-chambres");


    // Vérifier que la zone existe dans le HTML.
    if (!zone) {

        console.error("La zone #liste-chambres est introuvable.");

        return;

    }


    // =========================================================================
    // ÉTAPE 2 : NETTOYER LA ZONE
    // =========================================================================

    zone.innerHTML = "";


    // =========================================================================
    // ÉTAPE 3 : RÉCUPÉRER LES CATÉGORIES ACTIVES
    // =========================================================================
    //
    // filter() conserve uniquement les catégories dont active vaut true.
    //
    // =========================================================================

    const categoriesActives = HOTEL_CONFIG.chambres.filter(
        (categorie) => categorie.active
    );


    // =========================================================================
    // ÉTAPE 4 : VÉRIFIER LES CATÉGORIES DISPONIBLES
    // =========================================================================

    if (categoriesActives.length === 0) {

        zone.textContent =
            "Aucune catégorie de chambre disponible pour le moment.";

        return;

    }


    // =========================================================================
    // 04. CRÉER LES ZONES DE CATÉGORIES
    // =========================================================================


    // -------------------------------------------------------------------------
    // A. ZONE DES BOUTONS DE CATÉGORIES
    // -------------------------------------------------------------------------

    const zoneCategories = document.createElement("div");

    zoneCategories.classList.add("categories-chambres");


    // -------------------------------------------------------------------------
    // B. ZONE DU CONTENU DES CATÉGORIES
    // -------------------------------------------------------------------------

    const zoneContenu = document.createElement("div");

    zoneContenu.classList.add("contenu-categories-chambres");


    // -------------------------------------------------------------------------
    // C. INSÉRER LES DEUX ZONES DANS LE CONTENEUR PRINCIPAL
    // -------------------------------------------------------------------------

    zone.appendChild(zoneCategories);

    zone.appendChild(zoneContenu);


    // =========================================================================
    // 05. FONCTION INTERNE : AFFICHER UNE CATÉGORIE
    // =========================================================================
    //
    // Cette fonction construit les chambres appartenant à une catégorie.
    //
    // Elle utilise zoneContenu pour afficher les chambres.
    //
    // =========================================================================

    function afficherCategorie(categorie) {


        // =====================================================================
        // ÉTAPE 1 : NETTOYER L'ANCIEN CONTENU
        // =====================================================================

        zoneContenu.innerHTML = "";


        // =====================================================================
        // ÉTAPE 2 : RÉCUPÉRER LES CHAMBRES ACTIVES
        // =====================================================================

        const chambresActives = categorie.chambres.filter(
            (chambre) => chambre.active
        );


        // =====================================================================
        // ÉTAPE 3 : VÉRIFIER LES CHAMBRES DISPONIBLES
        // =====================================================================

        if (chambresActives.length === 0) {

            zoneContenu.textContent =
                "Aucune chambre disponible dans cette catégorie pour le moment.";

            return;

        }


        // =====================================================================
        // 06. MODÈLE LUXE : DIAPORAMA DES CHAMBRES
        // =====================================================================
        //
        // Dans le style Luxe, une seule chambre est affichée à la fois.
        //
        // Les boutons précédent et suivant permettent de naviguer
        // entre les chambres de la catégorie.
        //
        // =====================================================================

        if (HOTEL_CONFIG.theme.style === "luxe") {


            // -----------------------------------------------------------------
            // A. MÉMORISER LA POSITION DE LA CHAMBRE ACTUELLE
            // -----------------------------------------------------------------

            let indexActuel = 0;


            // -----------------------------------------------------------------
            // B. FONCTION INTERNE : AFFICHER UNE CHAMBRE
            // -----------------------------------------------------------------

            function afficherUneChambre(index) {


                // Récupérer la chambre correspondant à la position demandée.
                const chambre = chambresActives[index];


                // -------------------------------------------------------------
                // CONSTRUIRE LE HTML DU DIAPORAMA
                // -------------------------------------------------------------

                zoneContenu.innerHTML = `

                    <div class="diaporama-luxe">

                        <div class="image-diaporama-luxe"></div>

                        <div class="contenu-diaporama-luxe">

                            <p class="numero-chambre-luxe">
                                ${echapper(categorie.nom.toUpperCase())}
                                — CHAMBRE ${index + 1} / ${chambresActives.length}
                            </p>

                            <h3>${echapper(chambre.nom)}</h3>

                            <p class="description-luxe">
                                ${echapper(chambre.description)}
                            </p>

                            <p class="prix-luxe">
                                ${chambre.prix.toLocaleString("fr-FR")} FCFA
                                <span>/ nuit</span>
                            </p>

                            <button
                                type="button"
                                class="bouton-chambre bouton-details-chambre">

                                Voir plus de détails

                            </button>

                            <div class="navigation-luxe">

                                <button type="button" class="precedent-luxe">
                                    ←
                                </button>

                                <button type="button" class="suivant-luxe">
                                    →
                                </button>

                            </div>

                        </div>

                    </div>

                `;


                // -------------------------------------------------------------
                // INSTALLER LA GALERIE PHOTOGRAPHIQUE
                // -------------------------------------------------------------
                //
                // On recherche la zone qui doit recevoir les photographies.
                //
                // creerGalerieChambre() construit la galerie de cette chambre.
                //
                // appendChild() l'insère dans la zone prévue.
                //
                // -------------------------------------------------------------

                const zoneImage = zoneContenu.querySelector(
                    ".image-diaporama-luxe"
                );

                zoneImage.appendChild(creerGalerieChambre(chambre));


                // -------------------------------------------------------------
                // OUVRIR LA FENÊTRE DE DÉTAILS
                // -------------------------------------------------------------
                //
                // On récupère le bouton qui vient d'être créé.
                //
                // Au clic, on transmet deux informations :
                //
                // categorie :
                // La catégorie à laquelle appartient la chambre.
                //
                // chambre :
                // La chambre dont le visiteur souhaite consulter les détails.
                //
                // ouvrirDetailsChambre() utilise ces informations pour
                // construire la fenêtre de détails.
                //
                // -------------------------------------------------------------

                const boutonDetails = zoneContenu.querySelector(
                    ".bouton-details-chambre"
                );

                boutonDetails.addEventListener("click", () => {

                    ouvrirDetailsChambre(categorie, chambre);

                });


                // -------------------------------------------------------------
                // RÉCUPÉRER LES BOUTONS DE NAVIGATION
                // -------------------------------------------------------------

                const precedent = zoneContenu.querySelector(".precedent-luxe");

                const suivant = zoneContenu.querySelector(".suivant-luxe");


                // -------------------------------------------------------------
                // C. PASSER À LA CHAMBRE PRÉCÉDENTE
                // -------------------------------------------------------------
                //
                // Le modulo permet de revenir à la dernière chambre
                // lorsqu'on se trouve déjà sur la première.
                //
                // -------------------------------------------------------------

                precedent.addEventListener("click", () => {

                    indexActuel =
                        (indexActuel - 1 + chambresActives.length)
                        % chambresActives.length;

                    afficherUneChambre(indexActuel);

                });


                // -------------------------------------------------------------
                // D. PASSER À LA CHAMBRE SUIVANTE
                // -------------------------------------------------------------

                suivant.addEventListener("click", () => {

                    indexActuel =
                        (indexActuel + 1) % chambresActives.length;

                    afficherUneChambre(indexActuel);

                });

            }


            // -----------------------------------------------------------------
            // C. AFFICHER LA PREMIÈRE CHAMBRE
            // -----------------------------------------------------------------

            afficherUneChambre(indexActuel);


            // -----------------------------------------------------------------
            // D. QUITTER LE MODÈLE LUXE
            // -----------------------------------------------------------------

            return;

        }


        // =====================================================================
        // 07. AUTRES MODÈLES : CARTES DE CHAMBRES
        // =====================================================================


        // ---------------------------------------------------------------------
        // A. DÉTECTER LE STYLE NATUREL
        // ---------------------------------------------------------------------

        const estNaturel = HOTEL_CONFIG.theme.style === "naturel";


        // ---------------------------------------------------------------------
        // B. DÉTERMINER LE NOMBRE INITIAL DE CHAMBRES VISIBLES
        // ---------------------------------------------------------------------
        //
        // Sur un petit écran : une chambre.
        // Sur un écran moyen : deux chambres.
        // Sur un grand écran : trois chambres.
        //
        // ---------------------------------------------------------------------

        const nombreInitial = window.innerWidth <= 400 ? 1 :
            window.innerWidth <= 700 ? 2 : 3;


        // ---------------------------------------------------------------------
        // C. MÉMORISER LE NOMBRE DE CHAMBRES VISIBLES
        // ---------------------------------------------------------------------

        let nombreVisible = Math.min(
            nombreInitial,
            chambresActives.length
        );


        // =====================================================================
        // 08. CONSTRUIRE LES CARTES DES CHAMBRES
        // =====================================================================
        //
        // On parcourt les chambres actives pour construire une carte par chambre.
        //
        // =====================================================================

        chambresActives.forEach((chambre, index) => {


            // -----------------------------------------------------------------
            // A. CRÉER LA CARTE
            // -----------------------------------------------------------------

            const carte = document.createElement("article");

            carte.classList.add("carte-chambre");


            // -----------------------------------------------------------------
            // B. MASQUER CERTAINES CHAMBRES DANS LE MODÈLE NATUREL
            // -----------------------------------------------------------------

            if (estNaturel && index >= nombreVisible) {

                carte.classList.add("chambre-masquee");

            }


            // -----------------------------------------------------------------
            // C. CONSTRUIRE LE CONTENU HTML DE LA CARTE
            // -----------------------------------------------------------------
            //
            // La carte contient :
            //
            // - Une zone pour la galerie photographique.
            // - Le nom de la chambre.
            // - Sa description.
            // - Son prix par nuit.
            // - Un bouton pour consulter ses détails.
            //
            // -----------------------------------------------------------------

            carte.innerHTML = `

                <div class="conteneur-image-chambre"></div>

                <div class="contenu-carte-chambre">

                    <h3>${echapper(chambre.nom)}</h3>

                    <p class="description-chambre">
                        ${echapper(chambre.description)}
                    </p>

                    <div class="pied-carte-chambre">

                        <p class="prix-chambre">
                            ${chambre.prix.toLocaleString("fr-FR")} FCFA
                            <span>/ nuit</span>
                        </p>

                        <button
                            type="button"
                            class="bouton-chambre bouton-details-chambre">

                            Voir plus de détails

                        </button>

                    </div>

                </div>

            `;


            // -----------------------------------------------------------------
            // D. INSTALLER LA GALERIE PHOTOGRAPHIQUE
            // -----------------------------------------------------------------

            const zoneImage = carte.querySelector(
                ".conteneur-image-chambre"
            );

            zoneImage.appendChild(creerGalerieChambre(chambre));


            // -----------------------------------------------------------------
            // E. OUVRIR LA FENÊTRE DE DÉTAILS
            // -----------------------------------------------------------------
            //
            // Le bouton ouvre la fenêtre correspondant à cette chambre.
            //
            // On transmet la catégorie et la chambre à la fonction
            // ouvrirDetailsChambre().
            //
            // -----------------------------------------------------------------

            const boutonDetails = carte.querySelector(
                ".bouton-details-chambre"
            );

            boutonDetails.addEventListener("click", () => {

                ouvrirDetailsChambre(categorie, chambre);

            });


            // -----------------------------------------------------------------
            // F. AJOUTER LA CARTE À LA ZONE DE CONTENU
            // -----------------------------------------------------------------

            zoneContenu.appendChild(carte);

        });


        // =====================================================================
        // 09. AFFICHAGE PROGRESSIF : MODÈLE NATUREL
        // =====================================================================
        //
        // Lorsque la catégorie contient beaucoup de chambres,
        // le visiteur peut découvrir progressivement les autres chambres.
        //
        // =====================================================================

        if (estNaturel && chambresActives.length > nombreInitial) {


            // -----------------------------------------------------------------
            // A. CRÉER LE BOUTON
            // -----------------------------------------------------------------

            const bouton = document.createElement("button");

            bouton.type = "button";

            bouton.classList.add("bouton-autres-chambres");

            bouton.textContent = "Découvrir les autres chambres";


            // -----------------------------------------------------------------
            // B. GÉRER LE CLIC SUR LE BOUTON
            // -----------------------------------------------------------------

            bouton.addEventListener("click", () => {


                // Récupérer toutes les cartes de chambres.
                const toutesLesCartes =
                    zoneContenu.querySelectorAll(".carte-chambre");


                // -------------------------------------------------------------
                // CAS 1 : RÉDUIRE L'AFFICHAGE
                // -------------------------------------------------------------
                //
                // Si toutes les chambres sont déjà visibles,
                // on revient au nombre initial.
                //
                // -------------------------------------------------------------

                if (nombreVisible >= toutesLesCartes.length) {


                    // Réinitialiser le nombre de chambres visibles.
                    nombreVisible = nombreInitial;


                    // Parcourir toutes les cartes.
                    toutesLesCartes.forEach((carte, index) => {


                        // Masquer les cartes qui dépassent la limite initiale.
                        if (index >= nombreVisible) {

                            carte.classList.add("chambre-masquee");

                        }

                    });


                    // Modifier le texte du bouton.
                    bouton.textContent = "Découvrir les autres chambres";


                } else {


                    // ---------------------------------------------------------
                    // CAS 2 : AFFICHER DE NOUVELLES CHAMBRES
                    // ---------------------------------------------------------
                    //
                    // Ajouter deux chambres supplémentaires.
                    //
                    // Math.min() empêche de dépasser le nombre réel de cartes.
                    //
                    // ---------------------------------------------------------

                    nombreVisible = Math.min(
                        nombreVisible + 2,
                        toutesLesCartes.length
                    );


                    // Parcourir toutes les cartes.
                    toutesLesCartes.forEach((carte, index) => {


                        // Afficher les cartes situées dans la limite autorisée.
                        if (index < nombreVisible) {

                            carte.classList.remove("chambre-masquee");

                        }

                    });


                    // Adapter le texte du bouton.
                    if (nombreVisible >= toutesLesCartes.length) {

                        bouton.textContent = "Réduire les chambres";

                    }

                }

            });


            // -----------------------------------------------------------------
            // C. AJOUTER LE BOUTON APRÈS LES CARTES
            // -----------------------------------------------------------------

            zoneContenu.appendChild(bouton);

        }

    }


    // =========================================================================
    // 10. CRÉER LES BOUTONS DES CATÉGORIES
    // =========================================================================
    //
    // Chaque catégorie active possède un bouton.
    //
    // Exemple :
    //
    // [Standard] [VIP] [Présidentielle] [Double]
    //
    // ==========================================================================

    categoriesActives.forEach((categorie, index) => {


        // ---------------------------------------------------------------------
        // A. CRÉER LE BOUTON
        // ---------------------------------------------------------------------

        const bouton = document.createElement("button");

        bouton.type = "button";

        bouton.classList.add("bouton-categorie-chambre");

        bouton.textContent = categorie.nom;


        // ---------------------------------------------------------------------
        // B. SÉLECTIONNER LA PREMIÈRE CATÉGORIE
        // ---------------------------------------------------------------------

        if (index === 0) {

            bouton.classList.add("categorie-active");

        }


        // ---------------------------------------------------------------------
        // C. GÉRER LE CLIC SUR UNE CATÉGORIE
        // ---------------------------------------------------------------------

        bouton.addEventListener("click", () => {


            // Retirer la sélection des autres boutons.
            zoneCategories.querySelectorAll(".bouton-categorie-chambre")
                .forEach((element) => {

                    element.classList.remove("categorie-active");

                });


            // Activer le bouton cliqué.
            bouton.classList.add("categorie-active");


            // Afficher les chambres de la catégorie sélectionnée.
            afficherCategorie(categorie);

        });


        // Ajouter le bouton à la zone des catégories.
        zoneCategories.appendChild(bouton);

    });


    // =========================================================================
    // 11. AFFICHER LA PREMIÈRE CATÉGORIE
    // =========================================================================
    //
    // Les boutons sont maintenant créés.
    //
    // On affiche automatiquement les chambres de la première catégorie active.
    //
    // ==========================================================================

    afficherCategorie(categoriesActives[0]);

}


// ============================================================================
// FIN DU MODULE CHAMBRES
// ============================================================================
//
// La fonction afficherChambres() est exportée.
//
// Elle est appelée depuis app.js :
//
// import { afficherChambres } from "./modules/chambres.js";
//
// afficherChambres();
//
// Le module construit automatiquement les catégories, les chambres,
// leurs galeries photographiques et les boutons permettant de consulter
// les détails de chaque chambre.
//
// ============================================================================
