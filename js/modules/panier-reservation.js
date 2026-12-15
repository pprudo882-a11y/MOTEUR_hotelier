// SÉCURITÉ : outils de js/utils/securite.js (échappement du HTML, plafonds,
// reconstruction du panier depuis la fiche de l'hôtel).
import {
    echapper,
    entierBorne,
    assainirChambres,
    LIMITES
} from "../utils/securite.js";


/* ============================================================================
   PANIER-RESERVATION.JS
   GESTION DU PANIER DE CHAMBRES ET DE SON AFFICHAGE
   ============================================================================

   OBJECTIF DU MODULE
   ------------------

   Ce module assure deux grandes responsabilités.

   1. GESTION DES DONNÉES
      - Ajouter une chambre.
      - Modifier une quantité.
      - Supprimer une chambre.
      - Vider le panier.
      - Calculer le nombre total de chambres.
      - Calculer le prix total par nuit.
      - Sauvegarder les données dans sessionStorage.

   2. GESTION DE L'INTERFACE
      - Créer le bouton flottant du panier.
      - Créer la fenêtre du panier.
      - Afficher les chambres sélectionnées.
      - Modifier les quantités.
      - Supprimer des chambres.
      - Demander confirmation avant de vider le panier.

   COMMUNICATION ENTRE LES MODULES
   -------------------------------

   Le module details-chambre.js transmet les informations
   d'une chambre avec l'événement :

       ajouter-chambre-panier

   Le module reservation.js pourra ensuite utiliser
   les données du panier pour préparer une réservation.

============================================================================ */


/* ============================================================================
   1. DONNÉES DU PANIER
============================================================================ */

/*
   Un tableau est utilisé pour stocker les chambres sélectionnées.

   Chaque chambre constitue un objet JavaScript.

   Exemple :

   {
       id: "standard-01",
       nom: "Chambre Standard",
       categorie: "Standard",
       prix: 15000,
       quantite: 2
   }

   Pourquoi utiliser let ?

   Parce que nous devons pouvoir remplacer entièrement
   le tableau lorsque nous supprimons ou vidons le panier.
*/

let panier = [];

// Clés utilisées pour enregistrer le panier.
const CLE_PANIER = "panier-hotel";
const CLE_EXPIRATION_PANIER = "panier-hotel-expiration";

// Durée de conservation : 7 jours en millisecondes.
const DUREE_CONSERVATION_PANIER = 7 * 24 * 60 * 60 * 1000;


/* ============================================================================
   2. SAUVEGARDE ET RÉCUPÉRATION DU PANIER
============================================================================ */


/*
   chargerPanier()

   RÔLE :
   Récupérer les données du panier enregistrées dans le navigateur.

   sessionStorage conserve les données pendant la session
   de navigation.

   FONCTIONNEMENT :

   1. Lire les données enregistrées.
   2. Vérifier si elles existent.
   3. Transformer le texte JSON en tableau JavaScript.
   4. Vérifier que le résultat est bien un tableau.

   JSON.parse() effectue la transformation du texte en données JavaScript.
*/

function chargerPanier() {
    
    let donnees = localStorage.getItem(CLE_PANIER);
    let expiration = localStorage.getItem(CLE_EXPIRATION_PANIER);
    
    // Récupérer un ancien panier si nécessaire.
    if (!donnees) {
        
        donnees = sessionStorage.getItem(CLE_PANIER);
        
        if (donnees) {
            try {
                const ancienPanier = JSON.parse(donnees);
                
                if (Array.isArray(ancienPanier)) {
                    // SÉCURITÉ : on ne garde que les chambres connues, avec les prix de la fiche.
                    panier = assainirChambres(ancienPanier);
                    
                    sauvegarderPanier();
                    
                    sessionStorage.removeItem(CLE_PANIER);
                    return;
                }
                
            } catch (erreur) {
                sessionStorage.removeItem(CLE_PANIER);
            }
        }
        
        panier = [];
        return;
    }
    
    // Vérifier l'expiration.
    if (expiration && Date.now() > Number(expiration)) {
        
        localStorage.removeItem(CLE_PANIER);
        localStorage.removeItem(CLE_EXPIRATION_PANIER);
        
        panier = [];
        return;
    }
    
    try {
        
        const panierEnregistre = JSON.parse(donnees);
        
        // SÉCURITÉ : le panier enregistré dans le navigateur peut avoir été
        // modifié par quelqu'un. On le reconstruit à partir de la fiche.
        panier = assainirChambres(panierEnregistre);
        
    } catch (erreur) {
        
        localStorage.removeItem(CLE_PANIER);
        localStorage.removeItem(CLE_EXPIRATION_PANIER);
        
        panier = [];
    }
}

/*
   sauvegarderPanier()

   RÔLE :
   Enregistrer le contenu actuel du panier.

   JSON.stringify() transforme le tableau JavaScript en texte JSON.

   Pourquoi ?

   Parce que sessionStorage ne peut enregistrer que des chaînes
   de caractères.
*/

function sauvegarderPanier() {
    
    // Si le panier est vide, supprimer les données enregistrées.
    if (panier.length === 0) {
        localStorage.removeItem(CLE_PANIER);
        localStorage.removeItem(CLE_EXPIRATION_PANIER);
        return;
    }
    
    // Enregistrer le contenu du panier.
    localStorage.setItem(
        CLE_PANIER,
        JSON.stringify(panier)
    );
    
    // Définir une expiration dans 7 jours.
    const expiration = Date.now() + DUREE_CONSERVATION_PANIER;
    
    localStorage.setItem(
        CLE_EXPIRATION_PANIER,
        expiration
    );
}


/* ============================================================================
   3. CALCULS DU PANIER
============================================================================ */


/*
   calculerNombreChambres()

   RÔLE :
   Calculer le nombre total de chambres sélectionnées.

   Exemple :

   Chambre Standard : quantité 2
   Chambre VIP : quantité 1

   Résultat : 3 chambres.

   reduce() parcourt le tableau et additionne les quantités.

   total représente le résultat accumulé.
   chambre représente l'élément actuellement parcouru.

   Le zéro placé à la fin représente la valeur de départ.
*/

function calculerNombreChambres() {

    return panier.reduce(function (total, chambre) {

        return total + chambre.quantite;

    }, 0);

}


/*
   calculerTotalParNuit()

   RÔLE :
   Calculer le prix total des chambres pour une nuit.

   Pour chaque chambre :

   prix × quantité

   Ensuite, reduce() additionne tous les résultats.
*/

function calculerTotalParNuit() {

    return panier.reduce(function (total, chambre) {

        return total + (chambre.prix * chambre.quantite);

    }, 0);

}


/* ============================================================================
   4. NOTIFICATION DES AUTRES MODULES
============================================================================ */


/*
   notifierChangementPanier()

   RÔLE :
   Signaler qu'une modification vient d'être effectuée.

   Cette fonction réalise deux opérations :

   1. Actualiser l'affichage du panier.
   2. Informer les autres modules avec un événement personnalisé.

   CustomEvent() permet de créer notre propre événement JavaScript.

   Les informations sont transmises dans la propriété detail.
*/

function notifierChangementPanier() {

    afficherPanier();

    document.dispatchEvent(

        new CustomEvent("panier-modifie", {

            detail: {

                panier: panier,

                nombre: calculerNombreChambres(),

                totalParNuit: calculerTotalParNuit()

            }

        })

    );

}


/* ============================================================================
   5. AJOUTER UNE CHAMBRE
============================================================================ */


/*
   ajouterChambre(categorie, chambre, quantite)

   PARAMÈTRES :

   categorie : informations de la catégorie.

   chambre : informations de la chambre.

   quantite : nombre de chambres souhaitées.

   FONCTIONNEMENT :

   - Si la chambre existe déjà, augmenter sa quantité.
   - Sinon, créer une nouvelle entrée dans le panier.

   find() permet de rechercher un élément dans un tableau.

   push() permet d'ajouter un nouvel élément dans un tableau.
*/

function ajouterChambre(categorie, chambre, quantite) {

    if (!categorie || !chambre || !chambre.id) {

        return;

    }

    // SÉCURITÉ : quantité entière, entre 1 et le plafond (LIMITES.quantiteMax).
    const quantiteValide = entierBorne(quantite, 1, LIMITES.quantiteMax, 1);

    const chambreExistante = panier.find(function (element) {

        return element.id === chambre.id;

    });

    if (chambreExistante) {

        chambreExistante.quantite = Math.min(
            LIMITES.quantiteMax,
            chambreExistante.quantite + quantiteValide
        );

    } else {

        panier.push({

            id: chambre.id,

            nom: chambre.nom,

            categorie: categorie.nom || "Autre",

            prix: Number(chambre.prix) || 0,

            quantite: quantiteValide

        });

    }

    sauvegarderPanier();

    notifierChangementPanier();

}


/* ============================================================================
   6. MODIFIER LA QUANTITÉ D'UNE CHAMBRE
============================================================================ */


/*
   modifierQuantite(id, nouvelleQuantite)

   RÔLE :
   Modifier la quantité d'une chambre déjà présente dans le panier.

   find() recherche la chambre grâce à son identifiant.

   Math.max() empêche la quantité de descendre en dessous de 1.
*/

function modifierQuantite(id, nouvelleQuantite) {

    const chambre = panier.find(function (element) {

        return element.id === id;

    });

    if (!chambre) {

        return;

    }

    chambre.quantite = entierBorne(
        nouvelleQuantite, 1, LIMITES.quantiteMax, 1
    );

    sauvegarderPanier();

    notifierChangementPanier();

}


/* ============================================================================
   7. SUPPRIMER UNE CHAMBRE
============================================================================ */


/*
   supprimerChambre(id)

   RÔLE :
   Supprimer une chambre précise du panier.

   filter() crée un nouveau tableau.

   Il conserve uniquement les chambres dont l'identifiant
   est différent de celui que nous voulons supprimer.

   Le nouveau tableau remplace ensuite l'ancien.
*/

function supprimerChambre(id) {

    panier = panier.filter(function (chambre) {

        return chambre.id !== id;

    });

    sauvegarderPanier();

    notifierChangementPanier();

}


/* ============================================================================
   8. VIDER COMPLÈTEMENT LE PANIER
============================================================================ */


/*
   viderPanier()

   RÔLE :
   Supprimer toutes les chambres sélectionnées.

   Cette fonction ne demande pas elle-même de confirmation.

   La confirmation est gérée séparément par l'interface.

   Cela permet de réutiliser viderPanier() depuis d'autres modules
   sans mélanger la gestion des données et celle de l'affichage.
*/

function viderPanier() {

    panier = [];

    sauvegarderPanier();

    notifierChangementPanier();

}


/* ============================================================================
   9. PROTECTION DU TEXTE AFFICHÉ
============================================================================ */


/*
   echapperHTML(texte)

   RÔLE :
   Transformer les caractères spéciaux en entités HTML.

   Exemple :

   < devient &lt;

   Cela évite qu'un texte contenant des caractères HTML
   soit interprété comme du code lors de son insertion
   dans innerHTML.
*/

function echapperHTML(texte) {

    // SÉCURITÉ : on utilise la fonction commune de utils/securite.js
    // (une seule version à maintenir, au lieu de plusieurs copies).
    return echapper(texte);

}


/* ============================================================================
   10. CRÉATION DE L'INTERFACE DU PANIER
============================================================================ */


/*
   creerInterfacePanier()

   RÔLE :
   Construire automatiquement le HTML du panier.

   Le fichier index.html doit contenir :

       <div id="fenetre-panier"></div>

   C'est dans cet élément que nous allons insérer toute l'interface.

   innerHTML permet d'insérer une structure HTML créée sous forme de texte.
*/

function creerInterfacePanier() {

    const zonePanier = document.getElementById("fenetre-panier");

    if (!zonePanier) {

        console.error("La zone #fenetre-panier est introuvable.");

        return;

    }


    /* ------------------------------------------------------------------------
       CONSTRUCTION DU HTML
    ------------------------------------------------------------------------ */

    zonePanier.innerHTML = `

        <button
            type="button"
            class="bouton-ouvrir-panier"
            id="bouton-ouvrir-panier"
            aria-label="Ouvrir le panier"
            aria-expanded="false"
            aria-controls="contenu-fenetre-panier"
        >

            <svg
                class="icone-panier"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >

                <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />

                <circle cx="10" cy="21" r="1" />

                <circle cx="19" cy="21" r="1" />

            </svg>

            <span
                class="nombre-articles-panier"
                id="nombre-articles-panier"
            >
                0
            </span>

        </button>


        <div
            class="fenetre-panier"
            id="contenu-fenetre-panier"
            hidden
            aria-hidden="true"
        >

            <div
                class="voile-panier"
                id="voile-panier"
            ></div>


            <div
                class="contenu-fenetre-panier"
                role="dialog"
                aria-modal="true"
                aria-labelledby="titre-fenetre-panier"
            >

                <div class="entete-panier">

                    <div>

                        <h2 id="titre-fenetre-panier">
                            Votre panier
                        </h2>

                        <p>
                            Retrouvez les chambres sélectionnées.
                        </p>

                    </div>


                    <button
                        type="button"
                        class="bouton-fermer-panier"
                        id="bouton-fermer-panier"
                        aria-label="Fermer le panier"
                    >
                        &times;
                    </button>

                </div>


                <div
                    class="liste-chambres-panier"
                    id="liste-chambres-panier"
                ></div>


                <div class="resume-panier" id="resume-panier">

                    <div class="ligne-resume-panier">

                        <span>Nombre de chambres</span>

                        <strong id="total-chambres-panier">0</strong>

                    </div>


                    <div class="ligne-resume-panier">

                        <span>Total par nuit</span>

                        <strong id="total-prix-panier">0 FCFA</strong>

                    </div>

                </div>


               <div class="actions-panier">

    <button
        type="button"
        class="bouton-vider-panier"
        id="bouton-vider-panier"
    >
        Vider le panier
    </button>

    <button
        type="button"
        class="bouton-proceder-reservation"
        id="bouton-proceder-reservation"
    >
        Procéder à la réservation
    </button>

</div>

            </div>

        </div>


        <!-- FENÊTRE PERSONNALISÉE DE CONFIRMATION -->

        <div
            class="confirmation-vider-panier"
            id="confirmation-vider-panier"
            hidden
            aria-hidden="true"
        >

            <div class="voile-confirmation-panier"></div>


            <div
                class="contenu-confirmation-panier"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="titre-confirmation-panier"
                aria-describedby="texte-confirmation-panier"
            >

                <div class="icone-confirmation-panier">
                    !
                </div>


                <p class="surtitre-confirmation-panier">
                    GESTION DU PANIER
                </p>


                <h2 id="titre-confirmation-panier">
                    Vider votre panier ?
                </h2>


                <p id="texte-confirmation-panier">
                    Toutes les chambres sélectionnées seront supprimées
                    de votre panier. Cette action est irréversible.
                </p>


                <div class="actions-confirmation-panier">

                    <button
                        type="button"
                        id="annuler-vider-panier"
                        class="bouton-annuler-vider"
                    >
                        Conserver mon panier
                    </button>


                    <button
                        type="button"
                        id="confirmer-vider-panier"
                        class="bouton-confirmer-vider"
                    >
                        Vider le panier
                    </button>

                </div>

            </div>

        </div>

    `;


    /* ------------------------------------------------------------------------
       RÉCUPÉRATION DES ÉLÉMENTS HTML
    ------------------------------------------------------------------------ */

    /*
       getElementById() recherche un élément HTML grâce à son ID.

       Nous stockons chaque élément dans une constante.

       Cela évite de rechercher plusieurs fois le même élément
       dans le document.
    */

    const boutonOuvrir = document.getElementById("bouton-ouvrir-panier");

    const boutonFermer = document.getElementById("bouton-fermer-panier");
    

    const boutonVider = document.getElementById("bouton-vider-panier");
    const boutonProcederReservation = document.getElementById(
    "bouton-proceder-reservation"
);


    const listeChambres = document.getElementById(
        "liste-chambres-panier"
    );


    const fenetreConfirmation = document.getElementById(
        "confirmation-vider-panier"
    );


    const boutonAnnulerVider = document.getElementById(
        "annuler-vider-panier"
    );


    const boutonConfirmerVider = document.getElementById(
        "confirmer-vider-panier"
    );


    const voileConfirmation = fenetreConfirmation.querySelector(
        ".voile-confirmation-panier"
    );


    const voile = document.getElementById("voile-panier");


    /* ------------------------------------------------------------------------
       ÉVÉNEMENTS D'OUVERTURE ET DE FERMETURE DU PANIER
    ------------------------------------------------------------------------ */

    /*
       addEventListener() permet d'écouter une action.

       Ici, nous écoutons l'événement "click".

       Lorsque le visiteur clique sur le bouton, JavaScript
       exécute la fonction indiquée.
    */

    boutonOuvrir.addEventListener("click", ouvrirPanier);
    boutonProcederReservation.addEventListener("click", function() {
    
    if (panier.length === 0) {
        return;
    }
    
    const chambresSelectionnees = panier.map(function(chambre) {
        return { ...chambre };
    });
    
    fermerPanier();
    
    document.dispatchEvent(
        new CustomEvent("ouvrir-formulaire-reservation", {
            detail: {
                panier: chambresSelectionnees
            }
        })
    );
    
});

    boutonFermer.addEventListener("click", fermerPanier);

    voile.addEventListener("click", fermerPanier);


    /* ------------------------------------------------------------------------
       ÉVÉNEMENTS DE LA FENÊTRE DE CONFIRMATION
    ------------------------------------------------------------------------ */

    /*
       PREMIER CAS : DEMANDE DE VIDAGE

       Le visiteur clique sur "Vider le panier".

       Nous vérifions d'abord si le panier contient des chambres.

       S'il est vide, aucune confirmation n'est nécessaire.

       Sinon, nous ouvrons notre fenêtre personnalisée.
    */

    boutonVider.addEventListener("click", function () {

        if (panier.length === 0) {

            return;

        }

        ouvrirConfirmationVider();

    });


    /*
       DEUXIÈME CAS : ANNULATION

       Le visiteur clique sur "Conserver mon panier".

       Nous fermons simplement la fenêtre de confirmation.

       Les données du panier ne sont pas modifiées.
    */

    boutonAnnulerVider.addEventListener("click", function () {

        fermerConfirmationVider();

    });


    /*
       TROISIÈME CAS : CONFIRMATION

       Le visiteur confirme le vidage.

       Nous fermons d'abord la fenêtre de confirmation.

       Ensuite, nous appelons viderPanier().

       Cette fonction supprime les données, sauvegarde le nouveau
       tableau vide et actualise l'affichage.
    */

    boutonConfirmerVider.addEventListener("click", function () {

        fermerConfirmationVider();

        viderPanier();

    });


    /*
       QUATRIÈME CAS : CLIC SUR LE VOILE

       Le voile est le fond sombre situé derrière la confirmation.

       Un clic dessus ferme également la fenêtre.

       Le contenu de la confirmation est un élément séparé :
       un clic sur ses boutons ne déclenche donc pas cet événement.
    */

    voileConfirmation.addEventListener("click", function () {

        fermerConfirmationVider();

    });


    /* ------------------------------------------------------------------------
       FERMETURE AVEC LA TOUCHE ÉCHAP
    ------------------------------------------------------------------------ */

    /*
       keydown détecte les touches du clavier.

       Escape correspond à la touche Échap.

       Nous vérifions d'abord si la confirmation est ouverte.

       - Si oui : fermer uniquement la confirmation.
       - Sinon : fermer la fenêtre du panier.

       Cela évite de fermer les deux fenêtres en même temps.
    */

    document.addEventListener("keydown", function (evenement) {

        if (evenement.key !== "Escape") {

            return;

        }

        if (!fenetreConfirmation.hidden) {

            fermerConfirmationVider();

        } else {

            fermerPanier();

        }

    });


    /* ------------------------------------------------------------------------
       GESTION DES BOUTONS DE QUANTITÉ ET DE SUPPRESSION
    ------------------------------------------------------------------------ */

    /*
       Nous utilisons ici la délégation d'événement.

       Pourquoi ?

       Les boutons +, − et Supprimer sont créés dynamiquement
       par afficherPanier().

       Ils ne sont donc pas tous présents au moment où
       creerInterfacePanier() est exécutée.

       Nous plaçons un seul écouteur sur leur élément parent :
       listeChambres.

       Lorsqu'un bouton est cliqué, nous identifions son action
       grâce à ses attributs data-action et data-id.
    */

    listeChambres.addEventListener("click", function (evenement) {

        const bouton = evenement.target.closest("button");

        if (!bouton || !listeChambres.contains(bouton)) {

            return;

        }

        const id = bouton.dataset.id;

        const action = bouton.dataset.action;


        const chambre = panier.find(function (element) {

            return element.id === id;

        });


        if (!chambre) {

            return;

        }


        if (action === "diminuer") {

            modifierQuantite(id, chambre.quantite - 1);

        }


        if (action === "augmenter") {

            modifierQuantite(id, chambre.quantite + 1);

        }


        if (action === "supprimer") {

            supprimerChambre(id);

        }

    });

}


/* ============================================================================
   11. OUVERTURE ET FERMETURE DU PANIER
============================================================================ */


/*
   ouvrirPanier()

   RÔLE :
   Afficher la fenêtre principale du panier.

   hidden = false rend l'élément visible.

   aria-hidden = false indique aux technologies d'assistance
   que la fenêtre est affichée.

   aria-expanded = true actualise l'état du bouton flottant.

   classList.add() ajoute une classe CSS au body.
*/

function ouvrirPanier() {

    const fenetre = document.getElementById(
        "contenu-fenetre-panier"
    );

    const bouton = document.getElementById(
        "bouton-ouvrir-panier"
    );

    if (!fenetre || !bouton) {

        return;

    }

    fenetre.hidden = false;

    fenetre.setAttribute("aria-hidden", "false");

    bouton.setAttribute("aria-expanded", "true");

    document.body.classList.add("panier-ouvert");

}


/*
   fermerPanier()

   RÔLE :
   Masquer la fenêtre principale du panier.

   hidden = true masque l'élément.

   classList.remove() retire la classe CSS qui bloque
   le défilement de la page.
*/

function fermerPanier() {

    const fenetre = document.getElementById(
        "contenu-fenetre-panier"
    );

    const bouton = document.getElementById(
        "bouton-ouvrir-panier"
    );

    if (!fenetre || !bouton) {

        return;

    }

    fenetre.hidden = true;

    fenetre.setAttribute("aria-hidden", "true");

    bouton.setAttribute("aria-expanded", "false");

    document.body.classList.remove("panier-ouvert");

}


/* ============================================================================
   12. OUVERTURE ET FERMETURE DE LA CONFIRMATION
============================================================================ */


/*
   ouvrirConfirmationVider()

   RÔLE :
   Afficher la fenêtre personnalisée de confirmation.

   Cette fonction est appelée lorsque le visiteur
   clique sur le bouton "Vider le panier".

   Nous utilisons getElementById() pour retrouver la fenêtre.

   hidden = false permet de l'afficher.

   setAttribute() actualise son état d'accessibilité.

   focus() place le curseur de navigation sur le bouton d'annulation.

   Le visiteur peut ainsi conserver facilement son panier.
*/

function ouvrirConfirmationVider() {

    const fenetre = document.getElementById(
        "confirmation-vider-panier"
    );

    if (!fenetre) {

        return;

    }

    fenetre.hidden = false;

    fenetre.setAttribute("aria-hidden", "false");

    document.getElementById(
        "annuler-vider-panier"
    )?.focus();

}


/*
   fermerConfirmationVider()

   RÔLE :
   Masquer la fenêtre personnalisée de confirmation.

   Cette fonction est utilisée dans trois situations :

   1. Le visiteur annule.
   2. Le visiteur confirme.
   3. Le visiteur appuie sur Échap.

   Après la fermeture, nous redonnons le focus au bouton
   "Vider le panier".

   Le symbole ?. est l'opérateur de chaînage optionnel.

   Il évite une erreur si le bouton n'existe pas.
*/

function fermerConfirmationVider() {

    const fenetre = document.getElementById(
        "confirmation-vider-panier"
    );

    if (!fenetre) {

        return;

    }

    fenetre.hidden = true;

    fenetre.setAttribute("aria-hidden", "true");

    document.getElementById(
        "bouton-vider-panier"
    )?.focus();

}


/* ============================================================================
   13. AFFICHAGE DES CHAMBRES DANS LE PANIER
============================================================================ */


/*
   afficherPanier()

   RÔLE :
   Actualiser les informations visibles du panier.

   Cette fonction est appelée après chaque modification.

   Elle met à jour :

   - Le nombre de chambres.
   - Le prix total par nuit.
   - La liste des chambres.
   - Le message affiché lorsque le panier est vide.
*/

function afficherPanier() {

    const liste = document.getElementById(
        "liste-chambres-panier"
    );

    const nombreArticles = document.getElementById(
        "nombre-articles-panier"
    );

    const totalChambres = document.getElementById(
        "total-chambres-panier"
    );

    const totalPrix = document.getElementById(
        "total-prix-panier"
    );

    const resume = document.getElementById(
        "resume-panier"
    );


    if (!liste || !nombreArticles || !totalChambres || !totalPrix) {

        return;

    }


    /* CALCUL DES NOUVELLES VALEURS */

    const nombre = calculerNombreChambres();

    const total = calculerTotalParNuit();


    /* MISE À JOUR DU BOUTON FLOTTANT */

    nombreArticles.textContent = nombre;


    /* MISE À JOUR DU RÉSUMÉ */

    totalChambres.textContent = nombre;

    totalPrix.textContent =
        total.toLocaleString("fr-FR") + " FCFA";


    /* AFFICHAGE DU PANIER VIDE */

    if (panier.length === 0) {

        liste.innerHTML = `

            <div class="panier-vide">

                <span aria-hidden="true">🛒</span>

                <h3>Votre panier est vide</h3>

                <p>
                    Sélectionnez une chambre pour commencer
                    votre demande de réservation.
                </p>

            </div>

        `;

        if (resume) {

            resume.hidden = true;

        }

        return;

    }


    /* AFFICHAGE DU RÉSUMÉ */

    if (resume) {

        resume.hidden = false;

    }


    /*
       CONSTRUCTION DES CARTES DE CHAMBRES

       map() parcourt le tableau panier.

       Pour chaque chambre, il produit un bloc HTML.

       join("") rassemble tous les blocs en une seule chaîne.

       Cette chaîne est ensuite insérée dans liste.innerHTML.
    */

    liste.innerHTML = panier.map(function (chambre) {

        const sousTotal = chambre.prix * chambre.quantite;

        return `

            <article class="carte-chambre-panier">

                <div class="informations-chambre-panier">

                    <p class="categorie-chambre-panier">
                        ${echapperHTML(chambre.categorie)}
                    </p>

                    <h3>
                        ${echapperHTML(chambre.nom)}
                    </h3>

                    <p class="prix-unitaire-panier">
                        ${chambre.prix.toLocaleString("fr-FR")} FCFA / nuit
                    </p>

                </div>


                <div class="commandes-chambre-panier">

                    <div class="controle-quantite-panier">

                        <button
                            type="button"
                            data-action="diminuer"
                            data-id="${echapperHTML(chambre.id)}"
                            aria-label="Diminuer la quantité"
                        >
                            −
                        </button>


                        <span>
                            ${chambre.quantite}
                        </span>


                        <button
                            type="button"
                            data-action="augmenter"
                            data-id="${echapperHTML(chambre.id)}"
                            aria-label="Augmenter la quantité"
                        >
                            +
                        </button>

                    </div>


                    <strong class="sous-total-panier">
                        ${sousTotal.toLocaleString("fr-FR")} FCFA
                    </strong>


                    <button
                        type="button"
                        class="bouton-supprimer-chambre"
                        data-action="supprimer"
                        data-id="${echapperHTML(chambre.id)}"
                    >
                        Supprimer
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


/* ============================================================================
   14. RÉCEPTION DES CHAMBRES AJOUTÉES DEPUIS LES DÉTAILS
============================================================================ */


/*
   ÉVÉNEMENT : ajouter-chambre-panier

   Le module details-chambre.js déclenche cet événement
   lorsque le visiteur ajoute une chambre à sa réservation.

   evenement.detail contient les informations transmises.

   Nous récupérons ces informations et nous les envoyons
   à la fonction ajouterChambre().
*/

document.addEventListener(
    "ajouter-chambre-panier",

    function (evenement) {

        const donnees = evenement.detail;

        if (!donnees) {

            return;

        }

        ajouterChambre(
            donnees.categorie,
            donnees.chambre,
            donnees.quantite
        );

    }

);


/* ============================================================================
   15. INITIALISATION DU MODULE
============================================================================ */


/*
   ORDRE D'INITIALISATION

   1. Récupérer les anciennes données.
   2. Créer l'interface HTML.
   3. Afficher le contenu du panier.

   Cet ordre est important.

   Nous récupérons d'abord les données avant de construire
   leur affichage.
*/


chargerPanier();

creerInterfacePanier();

afficherPanier();


/* ============================================================================
   16. EXPORTATION DES FONCTIONS
============================================================================ */


/*
   export permet de rendre certaines fonctions accessibles
   aux autres modules JavaScript.

   Par exemple, reservation.js pourra importer les fonctions
   nécessaires pour préparer une réservation.

   Nous exportons également panier pour permettre aux autres
   modules d'accéder aux données du panier.
*/

export {

    panier,

    calculerNombreChambres,

    calculerTotalParNuit,

    modifierQuantite,

    supprimerChambre,

    viderPanier

};
