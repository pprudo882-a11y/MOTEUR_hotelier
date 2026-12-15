// =====================================================================
//  FILET-SECURITE.JS — LE SCRIPT DE SECOURS AU DÉMARRAGE
// =====================================================================
//
//  Ce petit script est VOLONTAIREMENT séparé de js/app.js : il doit
//  fonctionner même si app.js (ou un de ses modules) plante ou ne se
//  charge pas.
//
//  Il était avant écrit directement dans index.html. On l'a déplacé
//  dans ce fichier parce que la « politique de sécurité du contenu »
//  (CSP, voir la balise <meta http-equiv="Content-Security-Policy">)
//  INTERDIT les scripts écrits dans la page : c'est ce qui empêche un
//  pirate d'y glisser son propre code.
//
//  Ce n'est PAS un module (pas de « import ») : il est chargé comme un
//  script classique, avec <script src="js/filet-securite.js">.
//
// =====================================================================


    // Attendre 12 secondes avant de vérifier l'état du site.
    setTimeout(function () {

        // Vérifier si la classe "site-pret" est présente
        // sur la balise <html>.
        //
        // Si elle existe, le site est prêt :
        // aucune intervention n'est nécessaire.
        if (document.documentElement.classList.contains("site-pret")) {
            return;
        }


        // --------------------------------------
        // LE SITE N'EST PAS PRÊT
        // --------------------------------------

        // Ajouter une classe permettant au CSS
        // d'adapter l'affichage en cas d'erreur.
        document.body.classList.add("site-en-erreur");

        // Rendre visible le message d'erreur.
        document.getElementById("erreur-site").hidden = false;

        // Retirer l'écran de chargement en signalant
        // que le processus d'initialisation est terminé,
        // même si celui-ci a échoué.
        document.documentElement.classList.add("site-pret");

    }, 12000);
