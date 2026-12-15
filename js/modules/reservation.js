
/* ============================================================================
   RESERVATION.JS
   GESTION DU FORMULAIRE DE RÉSERVATION ET DE L'ENVOI WHATSAPP
   ============================================================================

   RESPONSABILITÉS DU MODULE
   -------------------------

   1. Afficher le bouton WhatsApp classique.
   2. Afficher la barre de recherche pour le thème moderne.
   3. Créer et gérer la fenêtre de réservation.
   4. Afficher les chambres sélectionnées dans le panier.
   5. Permettre de modifier les quantités et de supprimer des chambres.
   6. Calculer le prix par nuit et le coût total du séjour.
   7. Vérifier les dates et les coordonnées du client.
   8. Préparer et transmettre la demande sur WhatsApp.

   COMMUNICATION AVEC LES AUTRES MODULES
   -------------------------------------

   - hotel.config.js :
     Fournit les coordonnées et les informations de l'hôtel.

   - panier-reservation.js :
     Fournit les fonctions de modification et de suppression des chambres.

   - panier-reservation.js communique également avec ce module
     grâce à l'événement personnalisé "panier-modifie".

   ============================================================================ */


/* ============================================================================
   1. IMPORTATION DES DÉPENDANCES
   ============================================================================ */

// Importer les informations configurées pour l'hôtel.
import { HOTEL_CONFIG } from "../config/hotel.config.js";

// SÉCURITÉ : les gardiens du site (voir js/utils/securite.js).
import {
    echapper,
    nettoyerLigne,
    nettoyerTelephone,
    emailValide,
    dateValide,
    entierBorne,
    assainirChambres,
    construireLienWhatsApp,
    ouvrirLienExterne,
    LIMITES
} from "../utils/securite.js";

// Importer les fonctions qui permettent de modifier le panier.
import {
    modifierQuantite,
    supprimerChambre
} from "./panier-reservation.js";


/* ============================================================================
   2. DONNÉES UTILISÉES PAR LE FORMULAIRE
   ============================================================================ */

// Cette variable contient les chambres actuellement sélectionnées
// pour la réservation.
//
// Elle est indépendante du tableau reçu lors de l'ouverture du formulaire.
// Cela permet au formulaire de travailler avec une copie des données.
//
// Exemple :
// [
//     {
//         id: "standard-01",
//         nom: "Chambre Standard",
//         categorie: "Standard",
//         prix: 15000,
//         quantite: 2
//     }
// ]

let chambresReservation = [];


/* ============================================================================
   3. ÉCHAPPEMENT DES CARACTÈRES HTML
   ============================================================================ */

/*
   OBJECTIF :
   Transformer certains caractères spéciaux en entités HTML.

   POURQUOI ?
   -----------

   Les noms et catégories des chambres sont insérés dans innerHTML.

   Si une donnée contient du HTML indésirable, elle pourrait être
   interprétée comme du code par le navigateur.

   Cette fonction transforme notamment :

   &  devient &amp;
   <  devient &lt;
   >  devient &gt;
   "  devient &quot;
   '  devient &#039;

   String(valeur) permet de convertir la valeur reçue en texte.
*/

function echapperHTMLReservation(valeur) {

    // SÉCURITÉ : fonction commune de utils/securite.js.
    return echapper(valeur);

}


/* ============================================================================
   4. AFFICHAGE DES CHAMBRES DANS LE FORMULAIRE
   ============================================================================ */

/*
   OBJECTIF :
   Afficher toutes les chambres sélectionnées dans le panier.

   Chaque chambre affiche :
   - Son nom.
   - Sa catégorie.
   - Son prix par nuit.
   - Sa quantité.
   - Un bouton pour diminuer la quantité.
   - Un bouton pour augmenter la quantité.
   - Un bouton pour supprimer la chambre.

   Cette fonction ne modifie pas les données.
   Elle s'occupe uniquement de leur présentation.
*/

function afficherChambresReservation() {

    // Récupérer la zone HTML destinée aux chambres.
    const conteneur = document.getElementById(
        "chambres-formulaire-reservation"
    );

    // Arrêter si la zone n'existe pas.
    if (!conteneur) {
        return;
    }

    // Afficher un message si aucune chambre n'est sélectionnée.
    if (chambresReservation.length === 0) {

        conteneur.innerHTML = `
            <p>Aucune chambre sélectionnée.</p>
        `;

        return;
    }

    /*
       map() parcourt le tableau chambresReservation.

       Pour chaque chambre, il construit un bloc HTML.

       join("") rassemble tous les blocs HTML
       en une seule chaîne de caractères.
    */

    conteneur.innerHTML = chambresReservation.map(function(chambre) {

        return `
            <div class="chambre-formulaire-reservation">

                <div>
                    <h4>${echapperHTMLReservation(chambre.nom)}</h4>

                    <p>
                        ${echapperHTMLReservation(chambre.categorie)}
                    </p>

                    <p>
                        ${Number(chambre.prix).toLocaleString("fr-FR")}
                        FCFA / nuit
                    </p>
                </div>

                <div class="quantite-chambre-reservation">

                    <button
                        type="button"
                        data-action="diminuer"
                        data-id="${echapperHTMLReservation(chambre.id)}"
                    >
                        −
                    </button>

                    <span>${chambre.quantite}</span>

                    <button
                        type="button"
                        data-action="augmenter"
                        data-id="${echapperHTMLReservation(chambre.id)}"
                    >
                        +
                    </button>

                </div>

                <button
                    type="button"
                    data-action="supprimer"
                    data-id="${echapperHTMLReservation(chambre.id)}"
                >
                    Supprimer
                </button>

            </div>
        `;

    }).join("");
}


/* ============================================================================
   5. CALCUL DU NOMBRE DE NUITS
   ============================================================================ */

/*
   OBJECTIF :
   Calculer le nombre de nuits entre deux dates.

   PARAMÈTRES :
   ------------

   dateArrivee : date d'arrivée du client.
   dateDepart  : date de départ du client.

   Les dates sont reçues au format AAAA-MM-JJ.

   Exemple :
   Arrivée : 2026-12-10
   Départ  : 2026-12-13

   Résultat : 3 nuits.

   L'ajout de T00:00:00Z permet de travailler en UTC
   et d'éviter les problèmes liés aux changements d'heure.
*/

function calculerNombreNuits(dateArrivee, dateDepart) {

    const arrivee = new Date(dateArrivee + "T00:00:00Z");

    const depart = new Date(dateDepart + "T00:00:00Z");

    const difference = depart - arrivee;

    return difference / (1000 * 60 * 60 * 24);
}


/* ============================================================================
   6. CALCUL DU COÛT TOTAL DU SÉJOUR
   ============================================================================ */

/*
   OBJECTIF :
   Calculer le montant total de toutes les chambres
   pour la durée du séjour.

   ÉTAPES :

   1. Calculer le nombre de nuits.
   2. Additionner les prix des chambres selon leurs quantités.
   3. Multiplier le montant par nuit par le nombre de nuits.

   Exemple :

   Deux chambres à 15 000 FCFA.

   Total par nuit :
   15 000 × 2 = 30 000 FCFA.

   Pour trois nuits :
   30 000 × 3 = 90 000 FCFA.
*/

function calculerTotalSejour(dateArrivee, dateDepart) {

    const nombreNuits = calculerNombreNuits(
        dateArrivee,
        dateDepart
    );

    const totalParNuit = chambresReservation.reduce(
        function(total, chambre) {

            return total + chambre.prix * chambre.quantite;

        },
        0
    );

    return totalParNuit * nombreNuits;
}


/* ============================================================================
   7. AFFICHAGE DU RÉSUMÉ FINANCIER
   ============================================================================ */

/*
   OBJECTIF :
   Afficher les informations financières de la réservation.

   Le résumé contient :
   - Le montant total par nuit.
   - Le nombre de nuits.
   - Le montant total du séjour.

   Les calculs dépendent :
   - Des chambres sélectionnées.
   - Des quantités.
   - Des dates choisies.

   Si les dates ne sont pas renseignées,
   le nombre de nuits et le total restent à zéro.
*/

function afficherResumeReservation() {

    const resume = document.getElementById(
        "resume-formulaire-reservation"
    );

    if (!resume) {
        return;
    }

    // Additionner le prix de toutes les chambres par nuit.
    const totalParNuit = chambresReservation.reduce(
        function(total, chambre) {

            return total + chambre.prix * chambre.quantite;

        },
        0
    );

    // Récupérer les dates saisies par le visiteur.
    const dateArrivee = document.getElementById(
        "date-arrivee-reservation"
    )?.value || "";

    const dateDepart = document.getElementById(
        "date-depart-reservation"
    )?.value || "";

    let nombreNuits = 0;

    let totalSejour = 0;

    // Effectuer les calculs uniquement si les deux dates existent.
    if (dateArrivee && dateDepart) {

        nombreNuits = calculerNombreNuits(
            dateArrivee,
            dateDepart
        );

        // Le calcul du séjour nécessite une durée positive.
        if (nombreNuits > 0) {

            totalSejour = calculerTotalSejour(
                dateArrivee,
                dateDepart
            );

        } else {

            nombreNuits = 0;
        }
    }

    // Afficher les résultats.
    resume.innerHTML = `

        <div class="resume-prix-reservation">

            <p>
                Total par nuit :

                <strong>
                    ${totalParNuit.toLocaleString("fr-FR")} FCFA
                </strong>
            </p>

            <p>
                Nombre de nuits :

                <strong>${nombreNuits}</strong>
            </p>

            <p>
                Total du séjour :

                <strong>
                    ${totalSejour.toLocaleString("fr-FR")} FCFA
                </strong>
            </p>

        </div>

    `;
}


/* ============================================================================
   8. INITIALISATION DES CHAMPS DE DATES
   ============================================================================ */

/*
   OBJECTIF :
   Préparer les champs de dates.

   Cette fonction :
   - Interdit une date d'arrivée antérieure à aujourd'hui.
   - Définit une première limite pour la date de départ.
   - Surveille les changements de dates.
   - Actualise le résumé financier.

   L'événement "change" est déclenché lorsque le visiteur
   modifie et valide la valeur d'un champ.
*/

function initialiserCalculDatesReservation() {

    const dateArrivee = document.getElementById(
        "date-arrivee-reservation"
    );

    const dateDepart = document.getElementById(
        "date-depart-reservation"
    );

    if (!dateArrivee || !dateDepart) {
        return;
    }

    // Construire la date du jour au format AAAA-MM-JJ.
    const aujourdHui = new Date();

    const annee = aujourdHui.getFullYear();

    const mois = String(
        aujourdHui.getMonth() + 1
    ).padStart(2, "0");

    const jour = String(
        aujourdHui.getDate()
    ).padStart(2, "0");

    // Le visiteur ne peut pas choisir une arrivée passée.
    dateArrivee.min = `${annee}-${mois}-${jour}`;

    // Le départ ne peut pas être antérieur à aujourd'hui.
    dateDepart.min = dateArrivee.value || dateArrivee.min;

    // Actualiser le résumé lorsque l'arrivée change.
    dateArrivee.addEventListener("change", function() {

        afficherResumeReservation();

    });

    // Actualiser le résumé lorsque le départ change.
    dateDepart.addEventListener("change", function() {

        afficherResumeReservation();

    });
}


/* ============================================================================
   9. VALIDATION DES DATES
   ============================================================================ */

/*
   OBJECTIF :
   Empêcher le visiteur de choisir des dates incohérentes.

   RÈGLE :
   La date de départ doit obligatoirement être postérieure
   à la date d'arrivée.

   Si le visiteur change son arrivée et que son départ
   devient invalide, le départ est réinitialisé.
*/

function validerDatesReservation() {

    const dateArrivee = document.getElementById(
        "date-arrivee-reservation"
    );

    const dateDepart = document.getElementById(
        "date-depart-reservation"
    );

    if (!dateArrivee || !dateDepart) {
        return;
    }

    dateArrivee.addEventListener("change", function() {

        // Adapter la date minimale du départ.
        dateDepart.min = dateArrivee.value || dateArrivee.min;

        // Vérifier si le départ est devenu invalide.
        if (
            dateDepart.value &&
            dateDepart.value <= dateArrivee.value
        ) {

            dateDepart.value = "";
        }

        afficherResumeReservation();

    });

    dateDepart.addEventListener("change", function() {

        // Refuser un départ égal ou antérieur à l'arrivée.
        if (
            dateArrivee.value &&
            dateDepart.value <= dateArrivee.value
        ) {

            dateDepart.value = "";
        }

        afficherResumeReservation();

    });
}


/* ============================================================================
   10. VALIDATION DU NOMBRE DE VOYAGEURS
   ============================================================================ */

/*
   OBJECTIF :
   Garantir que le nombre de voyageurs soit un entier
   supérieur ou égal à 1.

   Number() transforme la valeur du champ en nombre.

   Number.isInteger() vérifie que ce nombre est entier.
*/

function validerNombreVoyageursReservation() {

    const voyageurs = document.getElementById(
        "nombre-voyageurs-reservation"
    );

    if (!voyageurs) {
        return;
    }

    voyageurs.addEventListener("change", function() {

        const nombre = Number(voyageurs.value);

        if (!Number.isInteger(nombre) || nombre < 1) {

            voyageurs.value = 1;
        }

    });
}


/* ============================================================================
   11. GESTION DES ACTIONS SUR LES CHAMBRES
   ============================================================================ */

/*
   OBJECTIF :
   Gérer les clics sur les boutons des chambres.

   Les boutons possèdent deux attributs personnalisés :

   data-action :
   Indique l'action demandée :
   - augmenter
   - diminuer
   - supprimer

   data-id :
   Identifie précisément la chambre concernée.

   IMPORTANT :
   Les modifications sont réalisées par les fonctions
   du module panier-reservation.js.

   Ce module ne modifie donc pas directement le panier.
*/

function initialiserActionsChambresReservation() {

    const conteneur = document.getElementById(
        "chambres-formulaire-reservation"
    );

    if (!conteneur) {
        return;
    }

    /*
       Un seul écouteur est installé sur le conteneur.

       Grâce à la délégation d'événements, il peut détecter
       les clics sur les boutons créés dynamiquement.
    */

    conteneur.addEventListener("click", function(evenement) {

        // Chercher le bouton portant un attribut data-action.
        const bouton = evenement.target.closest(
            "button[data-action]"
        );

        if (!bouton || !conteneur.contains(bouton)) {
            return;
        }

        // Récupérer l'action et l'identifiant de la chambre.
        const action = bouton.dataset.action;

        const id = bouton.dataset.id;

        // Retrouver la chambre correspondante.
        const chambre = chambresReservation.find(
            function(element) {

                return element.id === id;

            }
        );

        if (!chambre) {
            return;
        }

        // Augmenter la quantité d'une unité.
        if (action === "augmenter") {

            modifierQuantite(
                id,
                chambre.quantite + 1
            );
        }

        // Diminuer la quantité sans descendre sous 1.
        if (action === "diminuer") {

            if (chambre.quantite > 1) {

                modifierQuantite(
                    id,
                    chambre.quantite - 1
                );
            }
        }

        // Supprimer complètement la chambre du panier.
        if (action === "supprimer") {

            supprimerChambre(id);
        }

    });
}


/* ============================================================================
   12. SYNCHRONISATION AVEC LE PANIER
   ============================================================================ */

/*
   OBJECTIF :
   Garder le formulaire synchronisé avec le panier.

   COMMUNICATION :

   Lorsqu'une modification est effectuée dans le panier,
   le module panier-reservation.js déclenche l'événement :

   "panier-modifie"

   Cet événement contient notamment :
   evenement.detail.panier

   Nous récupérons les nouvelles données pour actualiser :
   - La liste des chambres.
   - Le résumé financier.

   Ainsi, les deux interfaces restent cohérentes.
*/

function synchroniserChambresReservation() {

    document.addEventListener(
        "panier-modifie",
        function(evenement) {

            // Récupérer le panier actualisé.
            const panierActualise = evenement.detail?.panier;

            if (!Array.isArray(panierActualise)) {
                return;
            }

            // Créer une copie des nouvelles données.
            // SÉCURITÉ : on reconstruit les chambres depuis la fiche de l\'hôtel
            // (prix et noms fiables), quoi que contienne l\'événement reçu.
            chambresReservation = assainirChambres(panierActualise);

            // Actualiser les deux zones du formulaire.
            afficherChambresReservation();

            afficherResumeReservation();

        }
    );
}


/* ============================================================================
   13. INITIALISATION DE LA FENÊTRE DE RÉSERVATION
   ============================================================================ */

/*
   OBJECTIF :
   Gérer l'ouverture et la fermeture du formulaire.

   OUVERTURE :

   Le panier déclenche l'événement :
   "ouvrir-formulaire-reservation"

   Cet événement transmet les chambres sélectionnées.

   Nous récupérons ces chambres et affichons la fenêtre.

   FERMETURE :

   La fenêtre peut être fermée :
   - Avec la croix.
   - En cliquant sur le voile sombre.

   IMPORTANT :
   Fermer la fenêtre ne vide pas le panier.
*/

function initialiserFormulaireReservation() {

    const fenetre = document.getElementById(
        "fenetre-formulaire-reservation"
    );

    if (!fenetre) {
        return;
    }

    const boutonFermer = document.getElementById(
        "fermer-formulaire-reservation"
    );

    const voile = fenetre.querySelector(
        ".voile-formulaire-reservation"
    );

    // Fonction commune de fermeture.
    function fermerFenetre() {

        fenetre.hidden = true;

        fenetre.setAttribute("aria-hidden", "true");

        document.body.classList.remove(
            "reservation-ouverte"
        );
    }

    // Fermer en cliquant sur la croix.
    if (boutonFermer) {

        boutonFermer.addEventListener(
            "click",
            fermerFenetre
        );
    }

    // Fermer en cliquant sur le voile sombre.
    if (voile) {

        voile.addEventListener(
            "click",
            fermerFenetre
        );
    }

    // Écouter la demande d'ouverture envoyée par le panier.
    document.addEventListener(
        "ouvrir-formulaire-reservation",
        function(evenement) {

            const chambres = evenement.detail?.panier;

            // Vérifier que des chambres ont bien été transmises.
            if (!Array.isArray(chambres) || chambres.length === 0) {
                return;
            }

            // Copier les chambres dans la variable du formulaire.
            // SÉCURITÉ : on reconstruit les chambres depuis la fiche de l\'hôtel
            // (prix et noms fiables), quoi que contienne l\'événement reçu.
            chambresReservation = assainirChambres(chambres);

            // Actualiser les informations avant l'ouverture.
            afficherChambresReservation();

            afficherResumeReservation();

            // Afficher la fenêtre.
            fenetre.hidden = false;

            fenetre.setAttribute("aria-hidden", "false");

            document.body.classList.add(
                "reservation-ouverte"
            );

        }
    );

    // Permettre de fermer la fenêtre avec la touche Échap.
    document.addEventListener("keydown", function(evenement) {

        if (
            evenement.key === "Escape" &&
            !fenetre.hidden
        ) {

            fermerFenetre();
        }

    });
}


/* ============================================================================
   14. VALIDATION ET ENVOI DE LA DEMANDE WHATSAPP
   ============================================================================ */

/*
   OBJECTIF :
   Récupérer toutes les informations du formulaire,
   les vérifier et préparer le message WhatsApp.

   INFORMATIONS RÉCUPÉRÉES :

   - Dates d'arrivée et de départ.
   - Nombre de voyageurs.
   - Nom complet du client.
   - Téléphone du client.
   - Adresse e-mail facultative.
   - Chambres sélectionnées.
   - Quantités.
   - Montant estimé du séjour.

   IMPORTANT :
   Le navigateur ne confirme pas une réservation.

   Il transmet seulement une demande à l'hôtel.
   La disponibilité doit être confirmée par l'établissement.
*/

function initialiserEnvoiReservation() {

    const formulaire = document.getElementById(
        "formulaire-reservation-client"
    );

    if (!formulaire) {
        return;
    }

    formulaire.addEventListener(
        "submit",
        function(evenement) {

            // Empêcher le rechargement normal de la page.
            evenement.preventDefault();


            /* --------------------------------------
               RÉCUPÉRATION DES INFORMATIONS
               -------------------------------------- */

            const dateArrivee = document.getElementById(
                "date-arrivee-reservation"
            ).value;

            const dateDepart = document.getElementById(
                "date-depart-reservation"
            ).value;

            const voyageurs = Number(
                document.getElementById(
                    "nombre-voyageurs-reservation"
                ).value
            );

            // SÉCURITÉ : texte nettoyé (signes invisibles, retours à la ligne,
            // longueur maximale) avant d'être mis dans le message WhatsApp.
            const nom = nettoyerLigne(
                document.getElementById("nom-client-reservation").value,
                LIMITES.nom
            );

            // SÉCURITÉ : renvoie "" si le téléphone n'a pas une forme valide.
            const telephone = nettoyerTelephone(
                document.getElementById("telephone-client-reservation").value
            );

            const email = nettoyerLigne(
                document.getElementById("email-client-reservation").value,
                LIMITES.email
            );


            /* --------------------------------------
               VÉRIFICATION DES CHAMBRES
               -------------------------------------- */

            if (chambresReservation.length === 0) {

                alert(
                    "Veuillez sélectionner au moins une chambre."
                );

                return;
            }


            /* --------------------------------------
               VÉRIFICATION DES DATES
               -------------------------------------- */

            if (
                !dateValide(dateArrivee) ||
                !dateValide(dateDepart) ||
                dateDepart <= dateArrivee
            ) {

                alert(
                    "Veuillez vérifier vos dates de séjour."
                );

                return;
            }

            // Refuser également une date d'arrivée passée.
            const aujourdHui = new Date();

            const annee = aujourdHui.getFullYear();

            const mois = String(
                aujourdHui.getMonth() + 1
            ).padStart(2, "0");

            const jour = String(
                aujourdHui.getDate()
            ).padStart(2, "0");

            const dateDuJour = `${annee}-${mois}-${jour}`;

            if (dateArrivee < dateDuJour) {

                alert(
                    "La date d'arrivée ne peut pas être passée."
                );

                return;
            }


            /* --------------------------------------
               SÉCURITÉ : LIMITES DU SÉJOUR
               --------------------------------------
               Une date d'arrivée trop lointaine ou un séjour trop long
               est refusé : le visiteur est invité à appeler l'hôtel. */

            const dateArriveeObjet = dateValide(dateArrivee);
            const dateDepartObjet = dateValide(dateDepart);

            const joursAvantArrivee = Math.round(
                (dateArriveeObjet - new Date()) / 86400000
            );

            const nuitsDemandees = Math.round(
                (dateDepartObjet - dateArriveeObjet) / 86400000
            );

            if (joursAvantArrivee > LIMITES.joursReservationMax) {

                alert(
                    "La date d'arrivée est trop éloignée. " +
                    "Merci de contacter directement l'hôtel."
                );

                return;
            }

            if (nuitsDemandees > LIMITES.nuitsMax) {

                alert(
                    "Pour un séjour de plus de " + LIMITES.nuitsMax +
                    " nuits, merci de contacter directement l'hôtel."
                );

                return;
            }


            /* --------------------------------------
               VÉRIFICATION DES COORDONNÉES
               -------------------------------------- */

            if (!nom || !telephone) {

                alert(
                    "Veuillez renseigner votre nom et un numéro de téléphone valide."
                );

                return;
            }


            /* --------------------------------------
               SÉCURITÉ : FORME DE L'E-MAIL (facultatif)
               -------------------------------------- */

            if (email && !emailValide(email)) {

                alert("Veuillez vérifier votre adresse e-mail.");

                return;
            }


            /* --------------------------------------
               VÉRIFICATION DU NOMBRE DE VOYAGEURS
               -------------------------------------- */

            if (
                !Number.isInteger(voyageurs) ||
                voyageurs < 1 ||
                voyageurs > LIMITES.voyageursMax
            ) {

                alert(
                    "Le nombre de voyageurs doit être au moins égal à 1."
                );

                return;
            }


            /* --------------------------------------
               CALCUL DU SÉJOUR
               -------------------------------------- */

            const nombreNuits = calculerNombreNuits(
                dateArrivee,
                dateDepart
            );

            const totalSejour = calculerTotalSejour(
                dateArrivee,
                dateDepart
            );


            /* --------------------------------------
               PRÉPARATION DE LA LISTE DES CHAMBRES
               -------------------------------------- */

            const detailsChambres = chambresReservation.map(
                function(chambre) {

                    return (
                        "- " +
                        chambre.nom +
                        " (" +
                        chambre.categorie +
                        ")" +
                        " : " +
                        chambre.quantite +
                        " chambre(s)"
                    );

                }
            ).join("\n");


            /* --------------------------------------
               CONSTRUCTION DU MESSAGE WHATSAPP
               -------------------------------------- */

            const message = `

${HOTEL_CONFIG.whatsapp.message}

DEMANDE DE RÉSERVATION

Nom : ${nom}
Téléphone : ${telephone}
E-mail : ${email || "Non renseigné"}

ARRIVÉE : ${dateArrivee}
DÉPART : ${dateDepart}

Nombre de nuits : ${nombreNuits}
Voyageurs : ${voyageurs}

CHAMBRES SÉLECTIONNÉES :

${detailsChambres}

TOTAL ESTIMÉ : ${totalSejour.toLocaleString("fr-FR")} FCFA

Merci de confirmer la disponibilité.

`;


            /* --------------------------------------
               PRÉPARATION DU LIEN WHATSAPP
               -------------------------------------- */

            // Récupérer le numéro de téléphone de l'hôtel.
            //
            // Les espaces, le signe + et les autres caractères
            // sont supprimés pour respecter le format WhatsApp.

            // SÉCURITÉ : construireLienWhatsApp() vérifie le numéro (8 à 15 chiffres),
            // nettoie et plafonne le message, puis l'encode pour l'adresse web.
            const lienWhatsApp = construireLienWhatsApp(
                HOTEL_CONFIG.whatsapp.numero,
                message
            );

            // ouvrirLienExterne() n'ouvre que des liens https, avec
            // « noopener,noreferrer » (le nouvel onglet ne peut pas
            // contrôler notre page).
            if (!lienWhatsApp || !ouvrirLienExterne(lienWhatsApp)) {

                alert(
                    "Impossible d'ouvrir WhatsApp pour le moment. " +
                    "Merci de contacter directement l'hôtel."
                );
            }

        }
    );
}


/* ============================================================================
   15. CRÉATION DE LA FENÊTRE DE RÉSERVATION
   ============================================================================ */

/*
   OBJECTIF :
   Construire entièrement la fenêtre de réservation en JavaScript.

   Cette méthode évite de devoir placer tout le HTML du formulaire
   directement dans index.html.

   La fenêtre contient :

   1. Le voile sombre.
   2. Le bouton de fermeture.
   3. Le titre.
   4. La liste des chambres.
   5. Le résumé financier.
   6. Les dates du séjour.
   7. Le nombre de voyageurs.
   8. Les coordonnées du client.
   9. Le bouton d'envoi WhatsApp.

   La vérification au début empêche de créer plusieurs fenêtres
   si la fonction est appelée plusieurs fois.
*/

function creerFenetreFormulaireReservation() {

    // Vérifier si la fenêtre existe déjà.
    if (
        document.getElementById(
            "fenetre-formulaire-reservation"
        )
    ) {

        return;
    }

    // Créer le conteneur principal.
    const fenetre = document.createElement("div");

    fenetre.id = "fenetre-formulaire-reservation";

    fenetre.className = "fenetre-formulaire-reservation";

    // Masquer la fenêtre au démarrage.
    fenetre.hidden = true;


    /* --------------------------------------
       CONSTRUCTION DU CONTENU HTML
       -------------------------------------- */

    fenetre.innerHTML = `

        <div class="voile-formulaire-reservation"></div>

        <div
            class="contenu-formulaire-reservation"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titre-formulaire-reservation"
        >

            <button
                type="button"
                class="fermer-formulaire-reservation"
                id="fermer-formulaire-reservation"
                aria-label="Fermer le formulaire"
            >
                &times;
            </button>

            <p class="surtitre-formulaire-reservation">
                VOTRE SÉJOUR
            </p>

            <h2 id="titre-formulaire-reservation">
                Finaliser votre réservation
            </h2>

            <div id="chambres-formulaire-reservation"></div>

            <div id="resume-formulaire-reservation"></div>

            <form id="formulaire-reservation-client">

                <h3>Informations du séjour</h3>

                <label for="date-arrivee-reservation">
                    Date d'arrivée
                </label>

                <input
                    type="date"
                    id="date-arrivee-reservation"
                    required
                >

                <label for="date-depart-reservation">
                    Date de départ
                </label>

                <input
                    type="date"
                    id="date-depart-reservation"
                    required
                >

                <label for="nombre-voyageurs-reservation">
                    Nombre de voyageurs
                </label>

                <input
                    type="number"
                    id="nombre-voyageurs-reservation"
                    min="1"
                    max="${LIMITES.voyageursMax}"
                    inputmode="numeric"
                    value="1"
                    required
                >

                <h3>Vos coordonnées</h3>

                <label for="nom-client-reservation">
                    Nom complet
                </label>

                <input
                    type="text"
                    id="nom-client-reservation"
                    maxlength="${LIMITES.nom}"
                    autocomplete="name"
                    required
                >

                <label for="telephone-client-reservation">
                    Téléphone
                </label>

                <input
                    type="tel"
                    id="telephone-client-reservation"
                    maxlength="${LIMITES.telephone}"
                    autocomplete="tel"
                    inputmode="tel"
                    required
                >

                <label for="email-client-reservation">
                    Adresse e-mail (facultatif)
                </label>

                <input
                    type="email"
                    id="email-client-reservation"
                    maxlength="${LIMITES.email}"
                    autocomplete="email"
                >

                <button type="submit">
                    Envoyer ma demande sur WhatsApp
                </button>

            </form>

        </div>

    `;


    /* --------------------------------------
       INSERTION DANS LA PAGE
       -------------------------------------- */

    // Ajouter la fenêtre à la fin du document HTML.
    //
    // document.body est le corps de la page.
    // appendChild() ajoute la fenêtre comme enfant de body.

    document.body.appendChild(fenetre);

}


/* ============================================================================
   16. FONCTION PRINCIPALE DU MODULE
   ============================================================================ */

/*
   OBJECTIF :
   Initialiser toutes les fonctionnalités du module.

   Cette fonction est exportée afin que app.js puisse l'appeler.

   ORDRE D'INITIALISATION :

   1. Créer le bouton WhatsApp classique.
   2. Créer la barre de recherche si le thème est moderne.
   3. Créer la fenêtre de réservation.
   4. Initialiser les commandes de la fenêtre.
   5. Activer les boutons de gestion des chambres.
   6. Synchroniser le formulaire avec le panier.
   7. Initialiser les calculs et validations.
   8. Initialiser l'envoi WhatsApp.

   IMPORTANT :
   Le bouton WhatsApp classique et la barre de recherche moderne
   sont conservés indépendamment du nouveau formulaire.
*/

export function afficherReservation() {


    /* ========================================================================
       A. PRÉPARATION DU NUMÉRO WHATSAPP
       ======================================================================== */

    const numeroWhatsApp = HOTEL_CONFIG.whatsapp.numero.replace(
        /\D/g,
        ""
    );


    /* ========================================================================
       B. CRÉATION DU BOUTON WHATSAPP CLASSIQUE
       ======================================================================== */

    const zone = document.querySelector("#reservation-hotel");

    if (zone) {

        const lienClassique = construireLienWhatsApp(
            HOTEL_CONFIG.whatsapp.numero,
            HOTEL_CONFIG.whatsapp.message
        );

        const bouton = document.createElement("a");

        bouton.href = lienClassique || "#";

        bouton.target = "_blank";

        bouton.rel = "noopener noreferrer";

        bouton.textContent = "Réserver sur WhatsApp";

        bouton.classList.add("bouton-reservation");

        zone.appendChild(bouton);
    }


    /* ========================================================================
       C. BARRE DE RECHERCHE POUR LE THÈME MODERNE
       ======================================================================== */

    /*
       Cette partie reste réservée au thème moderne.

       Elle ne doit pas être confondue avec le nouveau formulaire
       de réservation qui est accessible depuis le panier.
    */

    if (HOTEL_CONFIG.theme.style === "moderne") {

        const sectionChambres = document.querySelector("#chambres");

        const listeChambres = document.querySelector(
            "#liste-chambres"
        );

        // Vérifier que les deux zones existent.
        if (sectionChambres && listeChambres) {

            const formulaire = document.createElement("form");

            formulaire.classList.add("barre-recherche-sejour");

            formulaire.innerHTML = `

                <div class="champ-sejour">

                    <label for="date-arrivee">
                        Arrivée
                    </label>

                    <input
                        type="date"
                        id="date-arrivee"
                        required
                    >

                </div>

                <div class="champ-sejour">

                    <label for="date-depart">
                        Départ
                    </label>

                    <input
                        type="date"
                        id="date-depart"
                        required
                    >

                </div>

                <div class="champ-sejour">

                    <label for="nombre-voyageurs">
                        Voyageurs
                    </label>

                    <input
                        type="number"
                        id="nombre-voyageurs"
                        min="1"
                        max="${LIMITES.voyageursMax}"
                        inputmode="numeric"
                        value="1"
                        required
                    >

                </div>

                <button type="submit">
                    Rechercher un séjour
                </button>

            `;

            // Insérer le formulaire avant la liste des chambres.
            sectionChambres.insertBefore(
                formulaire,
                listeChambres
            );


            /* ------------------------------------------------
               GESTION DE LA RECHERCHE DE SÉJOUR
               ------------------------------------------------ */

            formulaire.addEventListener(
                "submit",
                function(event) {

                    event.preventDefault();

                    const arrivee = formulaire.querySelector(
                        "#date-arrivee"
                    ).value;

                    const depart = formulaire.querySelector(
                        "#date-depart"
                    ).value;

                    // SÉCURITÉ : nombre entier entre 1 et le plafond.
                    const voyageurs = entierBorne(
                        formulaire.querySelector("#nombre-voyageurs").value,
                        1, LIMITES.voyageursMax, 1
                    );

                    if (
                        !dateValide(arrivee) ||
                        !dateValide(depart) ||
                        depart <= arrivee
                    ) {

                        alert(
                            "La date de départ doit être après la date d'arrivée."
                        );

                        return;
                    }

                    const messageSejour =
                        `${HOTEL_CONFIG.whatsapp.message}\n\n` +
                        `Demande de séjour :\n` +
                        `Arrivée : ${arrivee}\n` +
                        `Départ : ${depart}\n` +
                        `Voyageurs : ${voyageurs}\n\n` +
                        `Merci de me renseigner sur les disponibilités.`;

                    // SÉCURITÉ : lien fabriqué et ouvert par les fonctions sûres.
                    const lienWhatsApp = construireLienWhatsApp(
                        HOTEL_CONFIG.whatsapp.numero,
                        messageSejour
                    );

                    if (!lienWhatsApp || !ouvrirLienExterne(lienWhatsApp)) {

                        alert(
                            "Impossible d'ouvrir WhatsApp pour le moment."
                        );
                    }

                }
            );

        }
    }


    /* ========================================================================
       D. INITIALISATION DU FORMULAIRE DE RÉSERVATION
       ======================================================================== */

    // Créer d'abord la fenêtre dans le document.
    creerFenetreFormulaireReservation();

    // Initialiser son ouverture et sa fermeture.
    initialiserFormulaireReservation();

    // Activer les boutons de modification des chambres.
    initialiserActionsChambresReservation();

    // Écouter les modifications provenant du panier.
    synchroniserChambresReservation();

    // Préparer les champs de dates.
    initialiserCalculDatesReservation();

    // Activer les vérifications des dates.
    validerDatesReservation();

    // Activer la vérification du nombre de voyageurs.
    validerNombreVoyageursReservation();

    // Activer la validation et l'envoi WhatsApp.
    initialiserEnvoiReservation();

}
