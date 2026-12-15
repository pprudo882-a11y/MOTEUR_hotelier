
// ============================================================================
// HOTEL.CONFIG.JS
// FICHE D'IDENTITÉ ET CONFIGURATION COMPLÈTE DE L'HÔTEL
// ============================================================================
//
// OBJECTIF DU FICHIER
// -------------------
// Ce fichier contient toutes les informations propres à un hôtel.
//
// Il permet de créer le site d'un nouvel établissement sans devoir modifier
// les modules JavaScript qui constituent le moteur hôtelier.
//
// Le principe est simple :
//
// 1. L'hôtelier ou le développeur renseigne les informations ici.
// 2. Le moteur importe HOTEL_CONFIG.
// 3. Les différents modules lisent les informations dont ils ont besoin.
// 4. Le site affiche automatiquement le contenu correspondant.
//
// IMPORTANT :
// Ce fichier contient des DONNÉES et non des instructions de mise en page.
// Les règles d'affichage se trouvent principalement dans les fichiers CSS.
// Le fonctionnement des différentes sections se trouve dans les modules JS.
//
// ============================================================================
// SOMMAIRE DU FICHIER
// ============================================================================
//
// 01. Identité de l'hôtel
// 02. Identité visuelle et thème
// 03. Présentation du site (en-tête et couverture)
// 04. Services de l'hôtel
// 05. Catégories et chambres
// 06. Galerie de photos
// 07. Réservation WhatsApp
// 08. Couverture principale
// 09. Informations pratiques
// 10. Référencement SEO
// 11. Pied de page
// 12. Localisation et carte
//
// ============================================================================
// RÈGLES IMPORTANTES POUR MODIFIER CE FICHIER
// ============================================================================
//
// - Respecter les noms des propriétés : ils sont utilisés par les modules.
// - Conserver les virgules entre les propriétés et les éléments des listes.
// - Mettre les textes entre guillemets.
// - Respecter la structure des objets et des tableaux.
// - Les chemins des photos doivent correspondre aux vrais fichiers.
// - Les valeurs true et false ne prennent pas de guillemets.
// - Ne pas supprimer une propriété sans vérifier si un module l'utilise.
//
// Exemple :
//
// disponible: true
// signifie que l'élément est activé.
//
// disponible: false
// signifie que l'élément est désactivé.
//
// ============================================================================


// ============================================================================
// EXPORTATION DE LA CONFIGURATION
// ============================================================================
//
// export : permet aux autres fichiers JavaScript d'utiliser cette configuration.
//
// const : crée une variable qui ne sera pas réaffectée à un autre objet.
//
// HOTEL_CONFIG : nom de la configuration importée par le moteur.
//
// Exemple d'utilisation dans un autre fichier :
//
// import { HOTEL_CONFIG } from "../config/hotel.config.js";
//
// Les modules peuvent ensuite lire :
//
// HOTEL_CONFIG.nom
// HOTEL_CONFIG.services
// HOTEL_CONFIG.chambres
//
// ============================================================================
export const HOTEL_CONFIG = {


    // =========================================================================
    // 01. IDENTITÉ DE L'HÔTEL
    // =========================================================================
    //
    // Cette rubrique contient les informations générales de l'établissement.
    //
    // nom       : nom commercial de l'hôtel.
    // slogan    : courte phrase de présentation.
    // adresse   : adresse générale de l'établissement.
    // telephone : numéro de téléphone affiché sur le site.
    //
    // Ces informations peuvent être utilisées par plusieurs modules :
    // - l'en-tête ;
    // - le pied de page ;
    // - les informations de contact ;
    // - les éléments de présentation du site.
    //
    // Attention :
    // Le numéro telephone et le numéro WhatsApp sont deux propriétés
    // distinctes. Ils peuvent être identiques ou différents.
    //
    // =========================================================================

    nom: "ECOFERME Maktub",
    slogan: "Votre confort, notre priorité",
    adresse: "Dassa-Zoumè, Bénin",
    telephone: "+229 0129412340",


    // =========================================================================
    // 02. IDENTITÉ VISUELLE ET THÈME
    // =========================================================================
    //
    // Cette rubrique définit l'apparence générale du site.
    //
    // couleurPrincipale :
    // Couleur dominante utilisée notamment pour les éléments importants.
    //
    // couleurSecondaire :
    // Couleur complémentaire utilisée pour apporter du contraste.
    //
    // couleurFond :
    // Couleur de fond générale des différentes parties du site.
    //
    // couleurTexte :
    // Couleur principale des textes.
    //
    // style :
    // Définit l'identité visuelle du site.
    // Les styles disponibles dans cette configuration sont :
    // "naturel", "moderne" et "luxe".
    //
    // standing :
    // Définit le niveau de finition visuelle souhaité.
    // Ici, "premium" représente le niveau choisi pour cet hôtel.
    //
    // IMPORTANT :
    // Le style et le standing ne remplissent pas le même rôle.
    //
    // - Le style définit l'identité visuelle et l'ambiance.
    // - Le standing définit le niveau de raffinement de la présentation.
    //
    // Les règles correspondantes sont gérées par le moteur et les CSS.
    //
    // =========================================================================

    theme: {

        couleurPrincipale: "#216b4e",
        couleurSecondaire: "#D6B779",
        couleurFond: "#F5F5F0",
        couleurTexte: "#222222",

        style: "luxe",
        standing: "premium"

    },


    // =========================================================================
    // 03. PRÉSENTATION DU SITE
    // =========================================================================
    //
    // Cette rubrique permet de choisir les modèles de présentation du site.
    //
    // Elle est divisée en deux parties :
    //
    // A. header : configuration de l'en-tête.
    // B. hero   : configuration de la couverture principale.
    //
    // Ces choix ne contiennent pas directement les règles CSS.
    // Le moteur lit les valeurs et applique les classes et les styles adaptés.
    //
    // =========================================================================

    presentation: {


        // ---------------------------------------------------------------------
        // A. EN-TÊTE DU SITE
        // ---------------------------------------------------------------------
        //
        // style :
        // "classique"    : présentation classique de l'en-tête.
        // "elegant"      : présentation plus structurée et raffinée.
        // "transparent" : en-tête transparent sur la couverture.
        //
        // position :
        // "sticky" : l'en-tête reste visible pendant le défilement.
        // "normal" : l'en-tête reste dans sa position habituelle.
        //
        // Le comportement du menu, son affichage mobile et son animation
        // sont gérés par le module header.js et header.css.
        //
        // ---------------------------------------------------------------------

        header: {
            style: "transparent",
            position: "sticky"
        },


        // ---------------------------------------------------------------------
        // B. COUVERTURE PRINCIPALE
        // ---------------------------------------------------------------------
        //
        // style :
        // "plein-ecran" : couverture occupant une grande partie de l'écran.
        // "lateral"     : présentation avec image et texte côte à côte.
        // "diaporama"   : présentation avec plusieurs images qui défilent.
        // "editorial"   : présentation inspirée d'une mise en page éditoriale.
        //
        // hauteur :
        // "petite"  : couverture de faible hauteur.
        // "moyenne" : couverture de hauteur intermédiaire.
        // "grande"  : couverture plus imposante.
        //
        // Le module couverture.js lit ces informations pour construire
        // la présentation correspondante.
        //
        // ---------------------------------------------------------------------

        hero: {
            style: "diaporama",
            hauteur: "petite"
        }

    },


    // =========================================================================
    // 04. SERVICES DE L'HÔTEL
    // =========================================================================
    //
    // Cette liste contient les différents services proposés aux clients.
    //
    // Chaque service est représenté par un objet indépendant.
    //
    // PROPRIÉTÉS D'UN SERVICE
    // -----------------------
    //
    // id :
    // Identifiant technique du service.
    // Il permet de distinguer un service des autres.
    // Il doit rester unique dans cette liste.
    //
    // nom :
    // Nom affiché aux visiteurs.
    //
    // icone :
    // Symbole visuel utilisé pour représenter le service.
    //
    // disponible :
    // true  = le service est disponible et peut être affiché.
    // false = le service est désactivé.
    //
    // description :
    // Texte de présentation du service.
    //
    // images :
    // Liste des photos associées au service.
    //
    // Chaque image possède :
    // - src         : chemin du fichier image.
    // - description : texte décrivant la photo.
    //
    // informations :
    // Liste des renseignements complémentaires sur le service.
    //
    // Chaque information possède :
    // - icone       : symbole associé à l'information.
    // - titre       : intitulé de l'information.
    // - description : explication ou valeur correspondante.
    //
    // EXEMPLE :
    // Un service Piscine peut contenir ses photos, ses horaires et
    // les conditions d'accès à cet espace.
    //
    // Le module services.js et les modules associés utilisent ces données
    // pour construire les différentes présentations des services.
    //
    // Pour ajouter un service, il suffit de créer un nouvel objet
    // en respectant la même structure.
    //
    // =========================================================================

    services: [

        // ---------------------------------------------------------------------
        // SERVICE 1 : PISCINE
        // ---------------------------------------------------------------------

        {
            id: "piscine",
            nom: "Piscine",
            icone: "🏊",
            disponible: true,

            description: "Profitez de notre piscine dans un cadre agréable et reposant.",

            // Photos qui présentent la piscine.
            images: [
                {
                    src: "images/hotels/piscine.jpg",
                    description: "Vue générale de notre piscine."
                },
                {
                    src: "images/hotels/piscine-2.jpg",
                    description: "Profitez de nos transats au bord de l'eau."
                }
            ],

            // Renseignements complémentaires sur la piscine.
            informations: [
                {
                    icone: "🕒",
                    titre: "Horaires d'ouverture",
                    description: "De 8h00 à 20h00"
                },
                {
                    icone: "👥",
                    titre: "Accès",
                    description: "Réservé aux clients de l'hôtel"
                },
                {
                    icone: "🏊",
                    titre: "Espace détente",
                    description: "Piscine accessible toute la journée"
                }
            ]
        },


        // ---------------------------------------------------------------------
        // SERVICE 2 : RESTAURANT
        // ---------------------------------------------------------------------

        {
            id: "restaurant",
            nom: "Restaurant",
            icone: "🍽️",
            disponible: true,

            description: "Découvrez notre espace de restauration et nos différentes spécialités.",

            // Photos qui présentent le restaurant.
            images: [
                {
                    src: "images/hotels/restaurant.jpg",
                    description: "Découvrez notre espace de restauration."
                },
                {
                    src: "images/hotels/restaurant-2.jpg",
                    description: "Un cadre agréable pour vos repas."
                }
            ],

            // Horaires et informations concernant la restauration.
            informations: [
                {
                    icone: "🕒",
                    titre: "Petit-déjeuner",
                    description: "De 7h00 à 10h00"
                },
                {
                    icone: "🍽️",
                    titre: "Déjeuner",
                    description: "De 12h00 à 15h00"
                },
                {
                    icone: "🌙",
                    titre: "Dîner",
                    description: "De 19h00 à 22h00"
                }
            ]
        },


        // ---------------------------------------------------------------------
        // SERVICE 3 : WI-FI
        // ---------------------------------------------------------------------

        {
            id: "wi-fi",
            nom: "WiFi gratuit",
            icone: "📶",
            disponible: true,

            description: "Restez connecté pendant toute la durée de votre séjour.",

            // Photo associée à la connexion Wi-Fi.
            images: [
                {
                    src: "images/hotels/wifi.jpg",
                    description: "Une connexion exceptionnelle pour vous."
                }
            ],

            // Information concernant la disponibilité du réseau.
            informations: [
                {
                    icone: "📶",
                    titre: "Connexion wi-fi",
                    description: "24h/24h"
                }
            ]
        },


        // ---------------------------------------------------------------------
        // SERVICE 4 : PARKING
        // ---------------------------------------------------------------------

        {
            id: "parking",
            nom: "Parking",
            icone: "🚗",
            disponible: true,

            description: "Un espace de stationnement est prévu pour les véhicules de nos clients.",

            // Photos qui présentent le parking.
            images: [
                {
                    src: "images/hotels/parking.jpg",
                    description: "Un espace de stationnement pour nos clients."
                },
                {
                    src: "images/hotels/parking-2.jpg",
                    description: "Un accès pratique et sécurisé."
                }
            ],

            // Informations relatives au stationnement.
            informations: [
                {
                    icone: "🚗",
                    titre: "Parking Disponible",
                    description: "24h/24h"
                },
                {
                    icone: "️👥",
                    titre: "Clients",
                    description: "Parking réservé aux clients de l'hôtel"
                }
            ]
        }

    ],


    // =========================================================================
    // 05. CATÉGORIES ET CHAMBRES DE L'HÔTEL
    // =========================================================================
    //
    // Cette liste organise les chambres par catégories.
    //
    // STRUCTURE GÉNÉRALE
    // ------------------
    //
    // chambres
    //    |
    //    |-- catégorie Standard
    //    |       |
    //    |       |-- Chambre standard 01
    //    |
    //    |-- catégorie VIP
    //    |       |
    //    |       |-- Chambre VIP 01
    //    |
    //    |-- catégorie Présidentielle
    //    |       |
    //    |       |-- Chambre présidentielle 01
    //    |
    //    |-- catégorie Double
    //            |
    //            |-- Chambre double 01
    //
    //
    // PROPRIÉTÉS D'UNE CATÉGORIE
    // -------------------------
    //
    // id :
    // Identifiant technique de la catégorie.
    // Il doit être unique parmi les catégories.
    //
    // nom :
    // Nom visible de la catégorie sur le site.
    //
    // active :
    // true  = la catégorie est active.
    // false = la catégorie est désactivée.
    //
    // chambres :
    // Tableau contenant les chambres appartenant à cette catégorie.
    //
    //
    // PROPRIÉTÉS D'UNE CHAMBRE
    // ------------------------
    //
    // id :
    // Identifiant unique de la chambre.
    //
    // nom :
    // Nom affiché aux visiteurs.
    //
    // active :
    // true  = la chambre peut être affichée.
    // false = la chambre est désactivée.
    //
    // prix :
    // Prix de la chambre.
    // La valeur est numérique, sans guillemets.
    //
    // description :
    // Texte qui présente la chambre.
    //
    // images :
    // Liste des chemins des photos de la chambre.
    //
    // Le module chambres.js lit cette structure pour construire
    // les catégories et leurs chambres.
    //
    // IMPORTANT :
    // Désactiver une catégorie et désactiver une chambre sont deux actions
    // différentes. Une catégorie peut être active tout en contenant
    // une chambre désactivée.
    //
    // =========================================================================

    chambres: [


        // ---------------------------------------------------------------------
        // CATÉGORIE 1 : STANDARD
        // ---------------------------------------------------------------------

        {
            id: "standard",
            nom: "Chambres Standard",
            active: true,

            // Chambres appartenant à la catégorie Standard.
            chambres: [
                
{
    id: "standard-01",
    nom: "Chambre standard",
    active: true,

    // Prix de la chambre pour une nuit.
    // La valeur est numérique et ne doit pas avoir de guillemets.
    prix: 15000,

    // Description courte utilisée sur la carte de présentation.
    description: "Une chambre confortable pour un séjour agréable.",

    // Description plus complète affichée dans la fenêtre des détails.
    // Elle permet de mieux présenter la chambre au visiteur.
    descriptionDetaillee: "Profitez d'un espace agréable et confortable pour passer un séjour reposant.",

    // Nombre maximum de personnes pouvant occuper cette chambre.
    // Cette valeur doit correspondre à la capacité réelle de la chambre.
    capacite: 2,

    // Liste des équipements disponibles dans cette chambre.
    // Chaque équipement sera présenté séparément dans la fenêtre des détails.
    // Ajouter uniquement les équipements réellement disponibles.
    equipements: [
        "🛏 Lit confortable",
        "🛁 Salle de bain privée",
        "🖥 Télévision",
        "📶 Connexion Wi-Fi"
    ],

    // Photos de la chambre.
    //
    // Chaque photo est maintenant représentée par un objet contenant :
    // - src         : chemin du fichier image.
    // - description : texte décrivant la photo.
    //
    // Cette structure permettra au module de présenter les photos
    // dans une galerie et d'afficher une description adaptée à chacune.
    images: [

        {
            src: "images/hotels/standard.jpg",
            description: "Vue principale de la chambre."
        },

        {
            src: "images/hotels/standard-salle-de-bain.jpg",
            description: "Vue de la salle de bain."
        },

        {
            src: "images/hotels/standard-salon.jpg",
            description: "Vue de l'espace salon."
        }

    ]
}


            ]
        },


        // ---------------------------------------------------------------------
        // CATÉGORIE 2 : VIP
        // ---------------------------------------------------------------------

        {
            id: "vip",
            nom: "Chambres VIP",
            active: true,

            chambres: [
                
{
    id: "vip-01",
    nom: "Chambre VIP",
    active: true,

    // Prix de la chambre pour une nuit.
    prix: 30000,

    // Description courte utilisée sur la carte de présentation.
    description: "Profitez d'un espace élégant avec davantage de confort.",

    // Présentation détaillée affichée dans la fenêtre des détails.
    descriptionDetaillee: "Découvrez un espace élégant et accueillant, pensé pour vous offrir davantage de confort et de tranquillité pendant votre séjour.",

    // Nombre maximum de personnes pouvant occuper cette chambre.
    capacite: 2,

    // Équipements disponibles dans cette chambre.
    // Adapter cette liste aux équipements réellement présents.
    equipements: [
        "🛏 Grand lit confortable",
        "🛁 Salle de bain privée",
        "❄ Climatisation",
        "🖥 Télévision",
        "📶 Connexion Wi-Fi",
        "🛋 Espace salon"
    ],

    // Galerie de photos de la chambre VIP.
    // Chaque photo possède son chemin et sa description.
    images: [

        {
            src: "images/hotels/vip.jpg",
            description: "Vue principale de la chambre VIP."
        },

        {
            src: "images/hotels/vip-salle-de-bain.jpg",
            description: "Salle de bain de la chambre VIP."
        },

        {
            src: "images/hotels/vip-salon.jpg",
            description: "Espace salon de la chambre VIP."
        },

        {
            src: "images/hotels/vip-cuisine.jpg",
            description: "Espace cuisine de la chambre VIP."
        }

    ]
}
            ]
        },


        // ---------------------------------------------------------------------
        // CATÉGORIE 3 : PRÉSIDENTIELLE
        // ---------------------------------------------------------------------

        {
            id: "presidentielle",
            nom: "Chambres Présidentielles",
            active: true,

            chambres: [
                
{
    id: "presidentielle-01",
    nom: "Chambre Présidentielle",
    active: true,

    // Prix de la chambre pour une nuit.
    prix: 200000,

    // Description courte utilisée sur la carte de présentation.
    description: "Profitez d'un espace élégant réservé uniquement pour vous.",

    // Présentation détaillée affichée dans la fenêtre des détails.
    descriptionDetaillee: "Découvrez un espace raffiné et spacieux, conçu pour vous offrir une expérience de séjour privilégiée, dans un cadre confortable et reposant.",

    // Nombre maximum de personnes pouvant occuper cette chambre.
    capacite: 2,

    // Équipements disponibles dans cette chambre.
    // Adapter cette liste aux équipements réellement présents.
    equipements: [
        "🛏 Grand lit confortable",
        "🛁 Salle de bain privée",
        "❄ Climatisation",
        "🖥 Télévision",
        "📶 Connexion Wi-Fi",
        "🛋 Espace salon",
        "🍴Espace cuisine"
    ],

    // Galerie de photos de la chambre Présidentielle.
    // Chaque photo possède son chemin et sa description.
    images: [

        {
            src: "images/hotels/president.jpg",
            description: "Vue principale de la chambre Présidentielle."
        },

        {
            src: "images/hotels/president-salle-de-bain.jpg",
            description: "Salle de bain de la chambre Présidentielle."
        },

        {
            src: "images/hotels/president-salon.jpg",
            description: "Espace salon de la chambre Présidentielle."
        },

        {
            src: "images/hotels/president-cuisine.jpg",
            description: "Espace cuisine de la chambre Présidentielle."
        }

    ]
}


            ]
        },


        // ---------------------------------------------------------------------
        // CATÉGORIE 4 : CHAMBRES À DOUBLES LITS
        // ---------------------------------------------------------------------
        //
        // Cette catégorie permet de présenter séparément les chambres
        // disposant de deux lits.
        //
        // Son identifiant est actuellement écrit "Double" avec une majuscule.
        // On le conserve ici pour ne pas modifier les données existantes.
        //
        // ---------------------------------------------------------------------

        {
            id: "Double",
            nom: "Chambres à doubles lits",
            active: true,

            chambres: [
                
{
    id: "Double-01",
    nom: "Chambre à double lits",
    active: true,

    // Prix de la chambre pour une nuit.
    prix: 70000,

    // Description courte utilisée sur la carte de présentation.
    description: "Profitez d'un espace élégant et chaleureux à double lits.",

    // Présentation détaillée affichée dans la fenêtre des détails.
    descriptionDetaillee: "Profitez d'une chambre spacieuse et accueillante, aménagée avec deux lits pour vous offrir davantage de confort pendant votre séjour.",

    // Nombre maximum de personnes pouvant occuper cette chambre.
    capacite: 2,

    // Équipements disponibles dans cette chambre.
    // Adapter cette liste aux équipements réellement présents.
    equipements: [
        "🛏 Deux lits confortables",
        "🛁 Salle de bain privée",
        "❄ Climatisation",
        "🖥 Télévision",
        "📶 Connexion Wi-Fi"
    ],

    // Galerie de photos de la chambre à doubles lits.
    // Chaque photo possède son chemin et sa description.
    images: [

        {
            src: "images/hotels/Double.jpg",
            description: "Vue principale de la chambre à doubles lits."
        },

        {
            src: "images/hotels/Double-salle-de-bain.jpg",
            description: "Salle de bain de la chambre."
        },

        {
            src: "images/hotels/Double-salon.jpg",
            description: "Espace salon de la chambre."
        }

    ]
}


            ]
        }

    ],


    // =========================================================================
    // 06. GALERIE DE PHOTOS
    // =========================================================================
    //
    // Cette liste contient les photos générales de présentation de l'hôtel.
    //
    // Elle est différente des images des services et des chambres :
    //
    // - chambres : photos propres à chaque chambre.
    // - services : photos propres à chaque service.
    // - galerie  : sélection générale de photos de l'établissement.
    //
    // Chaque élément est simplement un chemin vers une image.
    //
    // Le module galerie.js utilise cette liste pour construire la galerie.
    //
    // Pour ajouter une photo :
    // 1. Placer le fichier dans le dossier prévu.
    // 2. Ajouter son chemin entre guillemets.
    // 3. Séparer les chemins par des virgules.
    //
    // =========================================================================

    galerie: [
        "images/hotels/facade.jpg",
        "images/hotels/reception.jpg",
        "images/hotels/restaurant.jpg",
        "images/hotels/piscine.jpg"
    ],


    // =========================================================================
    // 07. CONFIGURATION DES RÉSERVATIONS WHATSAPP
    // =========================================================================
    //
    // Cette rubrique définit les informations utilisées pour préparer
    // une demande de réservation par WhatsApp.
    //
    // numero :
    // Numéro WhatsApp de l'hôtel.
    // Il doit être écrit avec l'indicatif international.
    //
    // message :
    // Message initial qui sera proposé au visiteur lorsqu'il souhaite
    // contacter l'hôtel pour effectuer une réservation.
    //
    // Le module de réservation utilise ces informations pour construire
    // le lien de contact WhatsApp.
    //
    // IMPORTANT :
    // Ce numéro est indépendant de la propriété telephone située plus haut.
    //
    // =========================================================================

    whatsapp: {

        numero: "+229 01 29 41 23 40",

        message: "Bonjour, je souhaite réserver une chambre dans votre hôtel."

    },


    // =========================================================================
    // 08. COUVERTURE PRINCIPALE DE L'HÔTEL
    // =========================================================================
    //
    // Cette rubrique contient le contenu textuel et photographique
    // de la première grande section visible par le visiteur.
    //
    // titre :
    // Titre principal affiché dans la couverture.
    //
    // description :
    // Texte de présentation qui accompagne le titre.
    //
    // image :
    // Photo principale utilisée par les modèles qui ont besoin
    // d'une seule image.
    //
    // images :
    // Liste des photos utilisées par le modèle diaporama.
    //
    // Différence entre image et images :
    //
    // image  = une seule photo.
    // images = plusieurs photos.
    //
    // Le module couverture.js lit ces informations et les associe
    // au modèle sélectionné dans presentation.hero.
    //
    // =========================================================================

    couverture: {

        titre: "Bienvenue dans notre hôtel",

        description: "Découvrez un cadre agréable, confortable et accueillant.",

        // Photo principale utilisée par les autres modèles.
        image: "images/hotels/facade.jpg",

        // Photos utilisées par le diaporama.
        images: [
            "images/hotels/facade.jpg",
            "images/hotels/reception.jpg",
            "images/hotels/restaurant.jpg",
            "images/hotels/piscine.jpg"
        ]

    },


    // =========================================================================
    // 09. INFORMATIONS PRATIQUES DE L'HÔTEL
    // =========================================================================
    //
    // Cette rubrique rassemble les renseignements utiles avant et pendant
    // le séjour des clients.
    //
    // heureArrivee :
    // Heure habituelle à laquelle le client peut prendre possession
    // de sa chambre.
    //
    // heureDepart :
    // Heure habituelle à laquelle le client doit libérer sa chambre.
    //
    // moyensPaiement :
    // Liste des moyens de paiement acceptés par l'hôtel.
    //
    // languesParlees :
    // Liste des langues utilisées pour accueillir les clients.
    //
    // conditionsAnnulation :
    // Texte présentant les conditions d'annulation.
    //
    // preparerArrivee :
    // Informations complémentaires pour aider le client à préparer
    // son arrivée à l'hôtel.
    //
    // Dans preparerArrivee :
    //
    // accueil       : informations sur la réception.
    // arriveeTardive: informations sur les arrivées tardives.
    // bagages       : informations sur la conservation des bagages.
    // demandes      : informations pour les demandes particulières.
    //
    // Le module informations.js utilise ces données pour afficher
    // les renseignements pratiques de l'établissement.
    //
    // =========================================================================

    informationsPratiques: {

        heureArrivee: "14h00",
        heureDepart: "12h00",

        // Moyens de paiement acceptés.
        moyensPaiement: [
            "Espèces",
            "Mobile Money",
            "Carte bancaire"
        ],

        // Langues parlées par le personnel.
        languesParlees: [
            "Français",
            "Anglais"
        ],

        // Conditions applicables en cas d'annulation.
        conditionsAnnulation: "Les conditions d'annulation sont communiquées lors de la réservation.",

        // Informations destinées à préparer l'arrivée du client.
        preparerArrivee: {

            accueil: "Notre équipe vous accueille à la réception.",

            arriveeTardive: "Les arrivées tardives sont possibles sur demande.",

            bagages: "Un espace est prévu pour garder vos bagages.",

            demandes: "Pour toute demande particulière, contactez notre équipe."

        }

    },


    // =========================================================================
    // 10. CONFIGURATION DU RÉFÉRENCEMENT SEO
    // =========================================================================
    //
    // SEO signifie Search Engine Optimization.
    // En français : optimisation pour les moteurs de recherche.
    //
    // Cette rubrique contient les informations qui aident les moteurs
    // de recherche à comprendre et présenter le site.
    //
    // disponible :
    // true  = le référencement personnalisé est activé.
    // false = le module SEO ne doit pas appliquer cette configuration.
    //
    // titre :
    // Titre de la page utilisé notamment dans les résultats de recherche.
    //
    // description :
    // Résumé qui présente l'hôtel dans les résultats de recherche.
    //
    // image :
    // Image utilisée pour représenter le site lors de certains partages.
    //
    // langue :
    // Langue principale du contenu du site.
    //
    // Le module seo.js lit cette rubrique pour mettre à jour les balises
    // correspondantes dans le document HTML.
    //
    // ATTENTION :
    // Certains robots de réseaux sociaux lisent directement le HTML
    // sans exécuter le JavaScript.
    // Pour garantir leur aperçu, les balises de partage doivent aussi
    // être correctement renseignées dans index.html.
    //
    // =========================================================================

    seo: {

        disponible: true,

        titre: "Hôtel Ecoferme Maktub | Hôtel à Dassa-Zoumè, Bénin",

        description: "Découvrez l'Hôtel Ecoferme Maktub à Dassa-Zoumè, au Bénin. Profitez de chambres confortables, d'un cadre agréable et d'une réservation directe.",

        image: "images/hotels/facade.jpg",

        langue: "fr"

    },


    // =========================================================================
    // 11. CONFIGURATION DU PIED DE PAGE
    // =========================================================================
    //
    // Le pied de page est la partie située tout en bas du site.
    //
    // disponible :
    // true  = le pied de page est activé.
    // false = le pied de page est désactivé.
    //
    // afficherSlogan :
    // Permet de choisir si le slogan de l'hôtel apparaît dans le pied de page.
    //
    // afficherNavigation :
    // Permet d'afficher ou de masquer les liens de navigation.
    //
    // afficherContact :
    // Permet d'afficher ou de masquer les coordonnées de l'hôtel.
    //
    // afficherCopyright :
    // Permet d'afficher ou de masquer la mention de droits d'auteur.
    //
    // copyright :
    // Texte complémentaire affiché dans la zone de copyright.
    //
    // Le module footer.js lit ces paramètres pour construire le pied de page.
    //
    // =========================================================================

    footer: {

        disponible: true,

        afficherSlogan: true,
        afficherNavigation: true,
        afficherContact: true,
        afficherCopyright: true,

        copyright: "Tous droits réservés."

    },


    // =========================================================================
    // 12. LOCALISATION DE L'HÔTEL
    // =========================================================================
    //
    // Cette rubrique permet de présenter l'emplacement géographique
    // de l'établissement.
    //
    // disponible :
    // true  = la section de localisation est activée.
    // false = la section de localisation est désactivée.
    //
    // adresse :
    // Adresse détaillée qui peut être affichée au visiteur.
    //
    // lienCarte :
    // Adresse web utilisée pour intégrer la carte dans le site.
    // Ici, il s'agit d'un lien Google Maps destiné à l'affichage intégré.
    //
    // lienItineraire :
    // Adresse web permettant au visiteur d'ouvrir un itinéraire
    // vers l'hôtel dans Google Maps.
    //
    // afficherCarte :
    // true  = afficher la carte.
    // false = masquer la carte.
    //
    // afficherItineraire :
    // true  = afficher le lien ou bouton d'itinéraire.
    // false = masquer le lien ou bouton d'itinéraire.
    //
    // Le module localisation.js utilise ces informations pour construire
    // la section géographique de l'hôtel.
    //
    // =========================================================================

    localisation: {

        disponible: true,

        adresse: "Quartier Ayédèro, Dassa-Zoumè, Bénin",

        lienCarte: "https://www.google.com/maps?q=Ecoferme+Maktub+chez+Armand,+Dassa-Zoum%C3%A8&output=embed",

        lienItineraire: "https://maps.app.goo.gl/16c5FJuXFSKF4gVH6",

        afficherCarte: true,
        afficherItineraire: true

    }


// ============================================================================
// FIN DE LA CONFIGURATION DE L'HÔTEL
// ============================================================================
//
// L'accolade ci-dessus ferme l'objet HOTEL_CONFIG.
//
// Le point-virgule termine l'instruction d'exportation.
//
// Les autres fichiers peuvent maintenant importer les informations
// et les utiliser pour construire le site.
//
// Pour créer le site d'un autre hôtel, il faudra principalement remplacer
// les données de cette configuration par celles du nouvel établissement.
//
// ============================================================================
};
