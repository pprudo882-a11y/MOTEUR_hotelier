
import { HOTEL_CONFIG } from "../config/hotel.config.js";

// SÉCURITÉ : liens vérifiés (https seulement, carte limitée à Google)
// et textes échappés avant insertion dans le HTML.
import {
    echapper,
    urlSure,
    HOTES_CARTE_AUTORISES
} from "../utils/securite.js";

// ======================================
// MODULE DE LOCALISATION
// ======================================
//
// RESPONSABILITÉ :
// Ce module affiche les informations permettant
// aux visiteurs de trouver l'hôtel.
//
// Il peut afficher :
// - L'adresse de l'hôtel.
// - Une carte Google Maps.
// - Un bouton pour obtenir un itinéraire.
//
// Les paramètres sont récupérés dans HOTEL_CONFIG.
// ======================================

export function afficherLocalisation() {

    // Récupérer la zone HTML qui accueillera la localisation.
    const zone = document.querySelector("#localisation-hotel");

    // Récupérer les paramètres de localisation
    // définis dans le fichier de configuration de l'hôtel.
    const localisation = HOTEL_CONFIG.localisation;

    // Vérifier que les conditions nécessaires sont réunies :
    //
    // 1. La zone HTML existe.
    // 2. Les paramètres de localisation existent.
    // 3. La localisation est activée dans la configuration.
    //
    // Si une condition n'est pas remplie, on arrête la fonction.
    if (!zone || !localisation || !localisation.disponible) {
        return;
    }

    // --------------------------------------
    // PRÉPARATION DU LIEN D'ITINÉRAIRE
    // --------------------------------------

    // Si un lien d'itinéraire personnalisé existe dans la configuration,
    // on l'utilise.
    //
    // Sinon, on construit automatiquement un lien Google Maps
    // à partir de l'adresse de l'hôtel.
    //
    // encodeURIComponent() transforme l'adresse en texte compatible
    // avec une adresse URL.
    const lienItineraire = urlSure(localisation.lienItineraire) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(localisation.adresse)}`;

    // --------------------------------------
    // PRÉPARATION DE LA CARTE GOOGLE MAPS
    // --------------------------------------

    // La carte est affichée uniquement si :
    // - afficherCarte est activé.
    // - un lien d'intégration Google Maps est fourni.
    //
    // Si ces conditions ne sont pas réunies,
    // la variable carte contient une chaîne vide.
    const carte = localisation.afficherCarte && urlSure(localisation.lienCarte, HOTES_CARTE_AUTORISES)
        ? `
            <div class="carte-google-maps">
                <iframe
                    src="${echapper(urlSure(localisation.lienCarte, HOTES_CARTE_AUTORISES))}"
                    title="Localisation de ${echapper(HOTEL_CONFIG.nom)}"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    allowfullscreen
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        `
        : "";

    // --------------------------------------
    // PRÉPARATION DU BOUTON D'ITINÉRAIRE
    // --------------------------------------

    // Le bouton est créé uniquement si afficherItineraire
    // est activé dans la configuration.
    //
    // Le visiteur pourra cliquer dessus pour ouvrir
    // Google Maps dans un nouvel onglet.
    const itineraire = localisation.afficherItineraire
        ? `
            <a
                class="bouton-itineraire"
                href="${echapper(lienItineraire)}"
                target="_blank"
                rel="noopener noreferrer">
                Obtenir l'itinéraire
            </a>
        `
        : "";

    // --------------------------------------
    // CONSTRUCTION DE LA SECTION
    // --------------------------------------

    // innerHTML insère le contenu HTML préparé
    // dans la zone de localisation de la page.
    //
    // Les variables ${...} permettent d'intégrer
    // les informations de HOTEL_CONFIG dans le HTML.
    //
    // Les variables ${itineraire} et ${carte} permettent
    // d'ajouter ou non ces éléments selon la configuration.
    zone.innerHTML = `

        <div class="contenu-localisation">

            <div class="texte-localisation">

                <h3>Où nous trouver ?</h3>

                <p>${echapper(localisation.adresse)}</p>

                ${itineraire}

            </div>

            ${carte}

        </div>

    `;
}
