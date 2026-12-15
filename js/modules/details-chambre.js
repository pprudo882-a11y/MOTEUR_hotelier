
 // ============================================================================
 // DETAILS-CHAMBRE.JS
 // MODULE DE PRÉSENTATION DES DÉTAILS D'UNE CHAMBRE
 // ============================================================================
 //
 // OBJECTIF :
 // Afficher une fenêtre détaillée lorsqu'un visiteur sélectionne une chambre.
 //
 // La fenêtre contient :
 // 1. Le nom de la catégorie et de la chambre.
 // 2. Une galerie photographique avec miniatures.
 // 3. La description détaillée.
 // 4. La capacité d'accueil.
 // 5. Les équipements disponibles.
 // 6. Le prix par nuit.
 // 7. Un sélecteur de quantité.
 // 8. Un bouton pour ajouter la chambre à la réservation.
 //
 // ============================================================================

import { HOTEL_CONFIG } from "../config/hotel.config.js";

// SÉCURITÉ : textes échappés, adresses d'images vérifiées.
import { echapper, urlSure } from "../utils/securite.js";
// ============================================================================
// 01. VARIABLES DU MODULE
// ============================================================================

// Référence à la fenêtre de détails.
let fenetreDetails = null;

// Chambre actuellement consultée.
let chambreSelectionnee = null;

// Catégorie de la chambre actuellement consultée.
let categorieSelectionnee = null;

// Quantité sélectionnée par le visiteur.
let quantiteSelectionnee = 1;


// ============================================================================
// 02. CRÉER LA FENÊTRE DE DÉTAILS
// ============================================================================

function creerFenetreDetails() {

    // Éviter de créer plusieurs fenêtres identiques.
    if (fenetreDetails) {
        return;
    }

    // Créer le conteneur principal.
    fenetreDetails = document.createElement("div");

    // Ajouter la classe générale de la fenêtre.
fenetreDetails.className = "fenetre-details-chambre";

// Ajouter automatiquement le style choisi par l'hôtel.
fenetreDetails.classList.add(
    `details-style-${HOTEL_CONFIG.theme.style}`
);

// Ajouter le standing de l'établissement.
fenetreDetails.classList.add(
    `details-standing-${HOTEL_CONFIG.theme.standing}`
);
    // Construire la structure de la fenêtre.
    fenetreDetails.innerHTML = `

        <div
            class="contenu-fenetre-details"
            role="dialog"
            aria-modal="true"
            aria-label="Détails de la chambre"
        >

            <button
                type="button"
                class="fermer-details-chambre"
                aria-label="Fermer la fenêtre"
            >
                &times;
            </button>

            <div class="zone-contenu-details"></div>

        </div>
    `;

    // Insérer la fenêtre dans le document.
    document.body.appendChild(fenetreDetails);


    // ------------------------------------------------------------------------
    // GESTION DE LA FERMETURE
    // ------------------------------------------------------------------------

    const boutonFermer = fenetreDetails.querySelector(
        ".fermer-details-chambre"
    );

    boutonFermer.addEventListener("click", fermerDetailsChambre);


    // Fermer lorsque le visiteur clique sur le fond.
    fenetreDetails.addEventListener("click", (evenement) => {

        if (evenement.target === fenetreDetails) {
            fermerDetailsChambre();
        }

    });


    // Fermer avec la touche Échap.
    document.addEventListener("keydown", gererToucheEchap);

}


// ============================================================================
// 03. GÉRER LA TOUCHE ÉCHAP
// ============================================================================

function gererToucheEchap(evenement) {

    if (evenement.key === "Escape") {
        fermerDetailsChambre();
    }

}


// ============================================================================
// 04. FERMER LA FENÊTRE
// ============================================================================

function fermerDetailsChambre() {

    // Vérifier que la fenêtre existe.
    if (!fenetreDetails) {
        return;
    }

    // Retirer la fenêtre du document.
    fenetreDetails.remove();

    // Supprimer l'écouteur du clavier.
    document.removeEventListener("keydown", gererToucheEchap);

    // Réinitialiser les variables.
    fenetreDetails = null;

    chambreSelectionnee = null;

    categorieSelectionnee = null;

    quantiteSelectionnee = 1;

}


// ============================================================================
// 05. OUVRIR LES DÉTAILS D'UNE CHAMBRE
// ============================================================================

export function ouvrirDetailsChambre(categorie, chambre) {

    // Mémoriser la catégorie sélectionnée.
    categorieSelectionnee = categorie;

    // Mémoriser la chambre sélectionnée.
    chambreSelectionnee = chambre;

    // Réinitialiser la quantité à une unité.
    quantiteSelectionnee = 1;

    // Créer la fenêtre si nécessaire.
    creerFenetreDetails();

    // Construire son contenu.
    afficherContenuDetails();

}


// ============================================================================
// 06. AFFICHER LE CONTENU DES DÉTAILS
// ============================================================================

function afficherContenuDetails() {

    // Récupérer la zone de contenu.
    const zone = fenetreDetails.querySelector(
        ".zone-contenu-details"
    );

    // Récupérer les informations sélectionnées.
    const chambre = chambreSelectionnee;

    const categorie = categorieSelectionnee;


    // ------------------------------------------------------------------------
    // A. RÉCUPÉRER LES PHOTOGRAPHIES
    // ------------------------------------------------------------------------

    // Vérifier que les images sont bien présentes sous forme de tableau.
    const images = Array.isArray(chambre.images)
        ? chambre.images.filter((image) => image && image.src)
        : [];


    // ------------------------------------------------------------------------
    // B. RÉCUPÉRER LES ÉQUIPEMENTS
    // ------------------------------------------------------------------------

    const equipements = Array.isArray(chambre.equipements)
        ? chambre.equipements
        : [];


    // ------------------------------------------------------------------------
    // C. CONSTRUIRE LA STRUCTURE HTML
    // ------------------------------------------------------------------------

    zone.innerHTML = `

        <div class="entete-details-chambre">

            <p class="categorie-details-chambre">
                ${echapper(categorie.nom)}
            </p>

            <h2>
                ${echapper(chambre.nom)}
            </h2>

        </div>


        <!-- GALERIE PHOTOGRAPHIQUE -->

        <div class="galerie-details-chambre">

            <div class="image-principale-details">

                ${
                    images.length > 0
                    ? `
                        <img
                            src="${echapper(urlSure(images[0].src))}"
                            alt="${echapper(images[0].description || chambre.nom)}"
                            class="image-details-chambre"
                        >
                    `
                    : `
                        <p class="message-image-details">
                            Aucune photo disponible pour cette chambre.
                        </p>
                    `
                }

            </div>

            <div class="miniatures-details-chambre">

                ${images.map((image, index) => `

                    <img
                        src="${echapper(urlSure(image.src))}"
                        alt="${echapper(image.description || chambre.nom)}"
                        class="miniature-details-chambre
                        ${index === 0 ? "miniature-details-active" : ""}"
                        data-index="${index}"
                    >

                `).join("")}

            </div>

        </div>


        <!-- INFORMATIONS DE LA CHAMBRE -->

        <div class="informations-details-chambre">

            <div class="description-complete-chambre">

                <h3>À propos de cette chambre</h3>

                <p class="description-details-chambre">
                    ${echapper(chambre.descriptionDetaillee || chambre.description || "Aucune description disponible.")}
                </p>

            </div>


            <!-- CAPACITÉ -->

            <div class="capacite-details-chambre">

                <h3>Capacité d'accueil</h3>

                <p>
                    ${echapper(chambre.capacite || "Non précisée")}
                </p>

            </div>


            <!-- ÉQUIPEMENTS -->

            <div class="equipements-details-chambre">

                <h3>Équipements</h3>

                ${
                    equipements.length > 0
                    ? `
                        <ul>
                            ${equipements.map((equipement) => `
                                <li>${equipement}</li>
                            `).join("")}
                        </ul>
                    `
                    : `
                        <p>
                            Les équipements ne sont pas encore renseignés.
                        </p>
                    `
                }

            </div>


            <!-- PRIX -->

            <div class="prix-details-chambre">

                <h3>Tarif par nuit</h3>

                <p>
                    ${Number(chambre.prix).toLocaleString("fr-FR")} FCFA
                </p>

            </div>


            <!-- QUANTITÉ -->

            <div class="quantite-details-chambre">

                <h3>Nombre de chambres</h3>

                <div class="controle-quantite-details">

                    <button
                        type="button"
                        class="diminuer-quantite-chambre"
                        aria-label="Diminuer la quantité"
                    >
                        −
                    </button>

                    <input
                        type="number"
                        class="champ-quantite-chambre"
                        value="1"
                        min="1"
                        step="1"
                        aria-label="Quantité de chambres"
                    >

                    <button
                        type="button"
                        class="augmenter-quantite-chambre"
                        aria-label="Augmenter la quantité"
                    >
                        +
                    </button>

                </div>

            </div>


            <!-- AJOUT À LA RÉSERVATION -->

            <button
                type="button"
                class="bouton-ajouter-reservation"
            >
                Ajouter à ma réservation
            </button>

        </div>

    `;


    // ------------------------------------------------------------------------
    // D. INSTALLER LES ÉVÉNEMENTS DES MINIATURES
    // ------------------------------------------------------------------------

    const imagePrincipale = zone.querySelector(
        ".image-details-chambre"
    );

    const miniatures = zone.querySelectorAll(
        ".miniature-details-chambre"
    );

    miniatures.forEach((miniature, index) => {

        miniature.addEventListener("click", () => {

            // Changer la grande photographie.
            imagePrincipale.src = images[index].src;

            imagePrincipale.alt =
                images[index].description || chambre.nom;

            // Retirer la sélection précédente.
            miniatures.forEach((photo) => {

                photo.classList.remove("miniature-details-active");

            });

            // Activer la miniature sélectionnée.
            miniature.classList.add("miniature-details-active");

        });

    });


    // ------------------------------------------------------------------------
    // E. INSTALLER LES ÉVÉNEMENTS DE QUANTITÉ
    // ------------------------------------------------------------------------

    const champQuantite = zone.querySelector(
        ".champ-quantite-chambre"
    );

    const boutonDiminuer = zone.querySelector(
        ".diminuer-quantite-chambre"
    );

    const boutonAugmenter = zone.querySelector(
        ".augmenter-quantite-chambre"
    );


    // Diminuer la quantité.
    boutonDiminuer.addEventListener("click", () => {

        quantiteSelectionnee = Math.max(
            1,
            quantiteSelectionnee - 1
        );

        champQuantite.value = quantiteSelectionnee;

    });


    // Augmenter la quantité.
    boutonAugmenter.addEventListener("click", () => {

        quantiteSelectionnee++;

        champQuantite.value = quantiteSelectionnee;

    });


    // Autoriser la saisie directe.
    champQuantite.addEventListener("change", () => {

        const valeur = Number(champQuantite.value);

        quantiteSelectionnee = Number.isFinite(valeur)
            ? Math.max(1, Math.floor(valeur))
            : 1;

        champQuantite.value = quantiteSelectionnee;

    });


    // ------------------------------------------------------------------------
    // F. INSTALLER LE BOUTON D'AJOUT À LA RÉSERVATION
    // ------------------------------------------------------------------------

    const boutonAjouter = zone.querySelector(
        ".bouton-ajouter-reservation"
    );

    boutonAjouter.addEventListener("click", () => {

        // Vérifier la quantité avant l'envoi.
        const valeur = Number(champQuantite.value);

        quantiteSelectionnee = Number.isFinite(valeur)
            ? Math.max(1, Math.floor(valeur))
            : 1;

        // Transmettre les informations au futur module du panier.
        document.dispatchEvent(
            new CustomEvent("ajouter-chambre-panier", {

                detail: {
                    categorie: categorieSelectionnee,
                    chambre: chambreSelectionnee,
                    quantite: quantiteSelectionnee
                }

            })
        );

        // Fermer la fenêtre après l'ajout.
        fermerDetailsChambre();

    });

}


// ============================================================================
// FIN DU MODULE DETAILS-CHAMBRE
// ============================================================================
//
// Le module chambres.js appelle :
//
// ouvrirDetailsChambre(categorie, chambre);
//
// Le visiteur peut alors consulter les informations détaillées,
// sélectionner une quantité et ajouter cette chambre à sa réservation.
//
// L'événement "ajouter-chambre-panier" sera récupéré par le module
// panier-reservation.js.
//
// ============================================================================
