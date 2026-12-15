
// ======================================
// IMPORTATION DE LA CONFIGURATION
// ======================================

// Importer les informations de l'hôtel.
// Le module utilise notamment la liste des services
// définis dans HOTEL_CONFIG.
import { HOTEL_CONFIG } from "../config/hotel.config.js";


// ======================================
// MODULE D'AFFICHAGE DES SERVICES
// ======================================
//
// RESPONSABILITÉ :
// Ce module affiche les services proposés par l'hôtel.
//
// Exemples :
// - Restaurant.
// - Piscine.
// - Wi-Fi.
// - Parking.
//
// Il affiche uniquement les services activés
// dans le fichier de configuration.
//
// Chaque service devient une carte cliquable
// qui dirige le visiteur vers les détails du service.
// ======================================

export function afficherServices() {

    // --------------------------------------
    // RÉCUPÉRATION DE LA ZONE HTML
    // --------------------------------------

    // Rechercher dans le HTML la zone qui accueillera
    // les différentes cartes des services.
    const zone = document.querySelector("#liste-services");


    // --------------------------------------
    // NETTOYAGE DE LA ZONE
    // --------------------------------------

    // Vider la zone avant d'ajouter les services.
    //
    // Cela évite de conserver d'anciens éléments
    // si la fonction est exécutée plusieurs fois.
    zone.innerHTML = "";


    // --------------------------------------
    // PARCOURS DES SERVICES
    // --------------------------------------

    // forEach() parcourt chaque élément du tableau services.
    //
    // À chaque passage, la variable service représente
    // un service particulier de l'hôtel.
    HOTEL_CONFIG.services.forEach((service) => {


        // --------------------------------------
        // VÉRIFICATION DE LA DISPONIBILITÉ
        // --------------------------------------

        // Vérifier si le service est activé
        // dans le fichier de configuration.
        //
        // Si disponible vaut true, on crée sa carte.
        // Sinon, ce service n'est pas affiché.
        if (service.disponible === true) {


            // --------------------------------------
            // CRÉATION DE LA CARTE DU SERVICE
            // --------------------------------------

            // Créer un véritable élément HTML <a>.
            //
            // Il s'agit d'un lien cliquable qui permettra
            // au visiteur d'accéder aux détails du service.
            const carte = document.createElement("a");


            // Ajouter la classe CSS qui définit
            // l'apparence de la carte.
            carte.classList.add("carte-service");


            // Définir la destination du lien.
            //
            // service.id identifie le service.
            //
            // Exemple :
            // Si service.id vaut "piscine",
            // le lien devient "#detail-piscine".
            //
            // Cette destination correspond à l'identifiant
            // de la section détaillée du service.
            carte.href = `#detail-${service.id}`;


            // --------------------------------------
            // CRÉATION DE L'ICÔNE
            // --------------------------------------

            // Créer un élément HTML <span>
            // qui contiendra l'icône du service.
            const icone = document.createElement("span");

            // Ajouter la classe CSS de l'icône.
            icone.classList.add("icone-service");

            // Insérer l'icône définie dans la configuration.
            //
            // Exemple : "🏊" pour une piscine.
            icone.textContent = service.icone;


            // --------------------------------------
            // CRÉATION DU NOM DU SERVICE
            // --------------------------------------

            // Créer un élément HTML <p>
            // pour afficher le nom du service.
            const nom = document.createElement("p");

            // Ajouter la classe CSS du nom.
            nom.classList.add("nom-service");

            // Insérer le nom récupéré dans la configuration.
            //
            // Exemple : "Piscine".
            nom.textContent = service.nom;


            // --------------------------------------
            // CRÉATION DE L'INDICATION DE CLIC
            // --------------------------------------

            // Créer un élément HTML <span>
            // pour inviter le visiteur à découvrir le service.
            const indication = document.createElement("span");

            // Ajouter la classe CSS de cette indication.
            indication.classList.add("indication-service");

            // Définir le texte visible dans la carte.
            indication.textContent = "Découvrir →";


            // --------------------------------------
            // ASSEMBLAGE DE LA CARTE
            // --------------------------------------

            // Ajouter l'icône à l'intérieur de la carte.
            carte.appendChild(icone);

            // Ajouter le nom du service après l'icône.
            carte.appendChild(nom);

            // Ajouter l'indication de clic après le nom.
            carte.appendChild(indication);


            // --------------------------------------
            // INSERTION DANS LA PAGE
            // --------------------------------------

            // Ajouter la carte terminée dans la zone des services.
            zone.appendChild(carte);
        }

    });

}
