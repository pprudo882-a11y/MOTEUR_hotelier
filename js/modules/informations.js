
// ======================================
// IMPORTER LA CONFIGURATION DE L'HÔTEL
// ======================================
//
// HOTEL_CONFIG contient les informations propres à l'hôtel.
// Ce module utilise la partie "informationsPratiques"
// pour présenter les conditions de séjour aux visiteurs.
//
// Les données sont définies dans hotel.config.js.
// Il n'est donc pas nécessaire de modifier ce module
// pour changer les horaires ou les conditions de l'hôtel.

import { HOTEL_CONFIG } from "../config/hotel.config.js";



// SÉCURITÉ : textes échappés avant insertion dans le HTML.
import { echapper } from "../utils/securite.js";
// ======================================
// MODULE DES INFORMATIONS PRATIQUES
// ======================================
//
// Ce module construit la section des informations pratiques.
//
// Elle est divisée en deux parties :
//
// 1. Les informations générales :
//    - heure d'arrivée ;
//    - heure de départ ;
//    - moyens de paiement ;
//    - langues parlées ;
//    - conditions d'annulation.
//
// 2. La préparation de l'arrivée :
//    - accueil ;
//    - arrivée tardive ;
//    - bagages ;
//    - demandes particulières.
//
// Le CSS se charge de la présentation visuelle
// à partir des classes ajoutées dans le HTML.


export function afficherInformations() {


    // ======================================
    // RÉCUPÉRER LA ZONE DES INFORMATIONS
    // ======================================
    //
    // Rechercher dans index.html l'élément qui possède
    // l'identifiant "informations-hotel".
    //
    // C'est dans cette zone que les informations
    // pratiques seront affichées.

    const zone = document.querySelector("#informations-hotel");


    // ======================================
    // RÉCUPÉRER LES DONNÉES DE CONFIGURATION
    // ======================================
    //
    // HOTEL_CONFIG.informationsPratiques contient
    // toutes les informations relatives au séjour.
    //
    // On place ces données dans une variable plus courte
    // pour faciliter leur utilisation dans le module.

    const infos = HOTEL_CONFIG.informationsPratiques;


    // Récupérer les informations concernant la préparation
    // de l'arrivée du visiteur.
    //
    // arrivee est une propriété de infos.
    //
    // Elle contient notamment :
    // - accueil ;
    // - arriveeTardive ;
    // - bagages ;
    // - demandes.

    const arrivee = infos.preparerArrivee;


    // ======================================
    // CONSTRUIRE LA SECTION HTML
    // ======================================
    //
    // innerHTML permet d'insérer toute la structure HTML
    // dans la zone des informations.
    //
    // Les ${...} permettent d'insérer les valeurs
    // provenant du fichier hotel.config.js.
    //
    // On utilise ici deux grandes cartes :
    // - carte-information ;
    // - carte-arrivee.
    //
    // Le CSS utilise ces classes pour organiser
    // et personnaliser les deux parties.


    zone.innerHTML = `

        <!-- ==================================
             CARTE DES INFORMATIONS GÉNÉRALES
             ================================== -->

        <!--
            Cette première carte présente les règles
            et les informations essentielles du séjour.
        -->

        <div class="carte-information">


            <!-- HEURE D'ARRIVÉE -->
            <p>

                <strong>Arrivée :</strong>

                ${echapper(infos.heureArrivee)}

            </p>


            <!-- HEURE DE DÉPART -->
            <p>

                <strong>Départ :</strong>

                ${echapper(infos.heureDepart)}

            </p>


            <!-- MOYENS DE PAIEMENT -->
            <p>

                <strong>Moyens de paiement :</strong>

                ${echapper(infos.moyensPaiement.join(", "))}

            </p>


            <!-- LANGUES PARLÉES -->
            <p>

                <strong>Langues parlées :</strong>

                ${echapper(infos.languesParlees.join(", "))}

            </p>


            <!-- CONDITIONS D'ANNULATION -->
            <p>

                <strong>Conditions d'annulation :</strong>

                ${echapper(infos.conditionsAnnulation)}

            </p>


        </div>


        <!-- ==================================
             CARTE DE PRÉPARATION DE L'ARRIVÉE
             ================================== -->

        <!--
            Cette deuxième carte donne des précisions
            pour aider le visiteur à organiser son arrivée.

            Les informations proviennent de la propriété
            infos.preparerArrivee.
        -->

        <div class="carte-arrivee">


            <!-- TITRE DE LA CARTE -->
            <h3>Préparer votre arrivée</h3>


            <!-- ==================================
                 ACCUEIL
                 ================================== -->

            <!-- Présente les modalités d'accueil du visiteur. -->

            <div class="information-arrivee">

                <h4>Accueil</h4>

                <p>${echapper(arrivee.accueil)}</p>

            </div>


            <!-- ==================================
                 ARRIVÉE TARDIVE
                 ================================== -->

            <!--
                Informe le visiteur sur les possibilités
                d'arrivée en dehors des horaires habituels.
            -->

            <div class="information-arrivee">

                <h4>Arrivée tardive</h4>

                <p>${echapper(arrivee.arriveeTardive)}</p>

            </div>


            <!-- ==================================
                 BAGAGES
                 ================================== -->

            <!--
                Présente les informations concernant
                la gestion ou la conservation des bagages.
            -->

            <div class="information-arrivee">

                <h4>Bagages</h4>

                <p>${echapper(arrivee.bagages)}</p>

            </div>


            <!-- ==================================
                 DEMANDES PARTICULIÈRES
                 ================================== -->

            <!--
                Permet à l'hôtel de préciser les modalités
                pour les besoins particuliers des visiteurs.
            -->

            <div class="information-arrivee">

                <h4>Demandes particulières</h4>

                <p>${echapper(arrivee.demandes)}</p>

            </div>


        </div>

    `;

}
