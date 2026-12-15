
// ======================================
// IMPORTER LA CONFIGURATION DE L'HÔTEL
// ======================================
//
// HOTEL_CONFIG contient les informations propres à chaque hôtel.
// Le Footer utilise ces données pour afficher automatiquement
// le nom, le slogan, l'adresse et le numéro de téléphone.
//
// Ainsi, pour créer le site d'un autre hôtel, il suffit
// notamment de modifier les informations dans hotel.config.js.

import { HOTEL_CONFIG } from "../config/hotel.config.js";

// SÉCURITÉ : les textes de la fiche sont « échappés » avant d'être
// insérés dans le HTML, et le lien tel: est nettoyé.
import { echapper, lienTelephone } from "../utils/securite.js";


// ======================================
// MODULE DU PIED DE PAGE
// ======================================
//
// Ce module construit automatiquement le Footer du site.
//
// Le Footer correspond à la partie située tout en bas
// de la page internet.
//
// Il peut contenir plusieurs éléments :
// - l'identité de l'hôtel ;
// - le slogan ;
// - les liens de navigation ;
// - les coordonnées de contact ;
// - les mentions de copyright.
//
// Chaque partie peut être activée ou désactivée
// depuis la configuration de l'hôtel.


export function afficherFooter() {


    // ======================================
    // RÉCUPÉRER LA ZONE DU FOOTER
    // ======================================
    //
    // Rechercher dans index.html l'élément qui possède
    // l'identifiant "pied-page-hotel".
    //
    // C'est dans cet élément que le Footer sera construit.

    const zone = document.querySelector("#pied-page-hotel");


    // Récupérer les paramètres du Footer.
    //
    // footer contient les options qui déterminent
    // les éléments à afficher ou à masquer.
    //
    // Exemple :
    // footer.disponible
    // footer.afficherSlogan
    // footer.afficherNavigation

    const footer = HOTEL_CONFIG.footer;



    // ======================================
    // VÉRIFIER SI LE FOOTER EST ACTIVÉ
    // ======================================
    //
    // On vérifie deux choses :
    //
    // 1. footer existe dans la configuration.
    // 2. footer.disponible vaut exactement true.
    //
    // Si l'une de ces conditions n'est pas remplie,
    // on vide la zone et on arrête la fonction.
    //
    // return empêche l'exécution du reste du code.

    if (!footer || footer.disponible !== true) {

        zone.innerHTML = "";

        return;

    }



    // ======================================
    // PRÉPARER LES DIFFÉRENTES PARTIES
    // ======================================
    //
    // Chaque partie du Footer est préparée séparément.
    //
    // L'opérateur ternaire fonctionne comme une condition :
    //
    // condition ? résultat_si_vrai : résultat_si_faux
    //
    // Ici, chaque variable reçoit du HTML si son option
    // est activée, sinon elle reçoit une chaîne vide "".
    //
    // Cela permet de construire un Footer modulable.



    // ======================================
    // 1. SLOGAN DE L'HÔTEL
    // ======================================
    //
    // Si afficherSlogan vaut true, on prépare un paragraphe
    // contenant le slogan de l'hôtel.
    //
    // Sinon, aucune balise n'est ajoutée.

    const slogan = footer.afficherSlogan

        ? `<p class="footer-slogan">${echapper(HOTEL_CONFIG.slogan)}</p>`

        : "";



    // ======================================
    // 2. NAVIGATION DU FOOTER
    // ======================================
    //
    // Si afficherNavigation est activé, on crée un bloc
    // contenant des liens vers les différentes sections
    // du site.
    //
    // Chaque href commence par # :
    // cela signifie que le lien pointe vers un élément
    // de la même page possédant l'identifiant correspondant.
    //
    // Exemple :
    // href="#chambres" conduit vers id="chambres".
    //
    // Si l'option est désactivée, navigation reste vide.

    const navigation = footer.afficherNavigation

        ? `
            <div class="footer-navigation">

                <h3>Navigation</h3>

                <a href="#accueil">Accueil</a>

                <a href="#chambres">Chambres</a>

                <a href="#services">Services</a>

                <a href="#galerie">Galerie</a>

                <a href="#section-reservation">Réservation</a>

            </div>
        `

        : "";



    // ======================================
    // 3. INFORMATIONS DE CONTACT
    // ======================================
    //
    // Si afficherContact est activé, le Footer présente :
    // - l'adresse de l'hôtel ;
    // - son numéro de téléphone.
    //
    // L'adresse provient de HOTEL_CONFIG.adresse.
    //
    // Le lien tel: permet au visiteur de toucher le numéro
    // depuis son téléphone pour lancer un appel.
    //
    // Exemple :
    // tel:+229012345678
    //
    // Si l'option est désactivée, le bloc n'est pas affiché.

    const contact = footer.afficherContact

        ? `
            <div class="footer-contact">

                <h3>Nous contacter</h3>

                <p>${echapper(HOTEL_CONFIG.adresse)}</p>

                <a href="${echapper(lienTelephone(HOTEL_CONFIG.telephone))}">
                    ${echapper(HOTEL_CONFIG.telephone)}
                </a>

            </div>
        `

        : "";



    // ======================================
    // 4. COPYRIGHT
    // ======================================
    //
    // Le copyright est une mention qui indique
    // les droits associés au contenu du site.
    //
    // new Date().getFullYear() récupère automatiquement
    // l'année actuelle sur l'appareil du visiteur.
    //
    // Il n'est donc pas nécessaire de modifier l'année
    // manuellement chaque nouvelle année.
    //
    // footer.copyright contient le texte complémentaire
    // défini dans la configuration de l'hôtel.
    //
    // Si afficherCopyright est désactivé,
    // aucune mention de copyright n'est créée.

    const copyright = footer.afficherCopyright

        ? `
            <div class="footer-copyright">

                <p>

                    © ${new Date().getFullYear()}

                    ${echapper(HOTEL_CONFIG.nom)}.

                    ${echapper(footer.copyright)}

                </p>

            </div>
        `

        : "";



    // ======================================
    // CONSTRUIRE LE FOOTER COMPLET
    // ======================================
    //
    // Toutes les parties ont maintenant été préparées.
    //
    // On les rassemble dans une seule structure HTML.
    //
    // Les variables slogan, navigation, contact et copyright
    // contiennent soit leur bloc HTML, soit une chaîne vide.
    //
    // Cela permet de créer différentes versions du Footer
    // sans avoir besoin de modifier ce module.



    zone.innerHTML = `

        <div class="contenu-footer">


            <!-- IDENTITÉ DE L'HÔTEL -->
            <div class="footer-identite">

                <h2>${echapper(HOTEL_CONFIG.nom)}</h2>

                ${slogan}

            </div>


            <!-- NAVIGATION : affichée selon la configuration -->
            ${navigation}


            <!-- CONTACT : affiché selon la configuration -->
            ${contact}


        </div>


        <!-- COPYRIGHT : affiché selon la configuration -->
        ${copyright}


    `;

}
