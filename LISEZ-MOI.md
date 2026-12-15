# MOTEUR-HOTELIER — Guide de lecture

Un moteur qui construit le site d'un hôtel **à partir d'une seule fiche**
(`js/config/hotel.config.js`). Pour un nouvel hôtel : on change la fiche,
le reste ne bouge pas.

## Comment ça marche (l'image du restaurant)

```
 hotel.config.js         app.js              js/modules/*.js          index.html
 La FICHE de l'hôtel     Le CHEF             Les CUISINIERS           Les ASSIETTES vides
 (nom, chambres,    ──►  (appelle chacun ──► (chacun construit   ──►  (cases avec un id,
  photos, couleurs)       dans l'ordre)        une section)             qu'on remplit)
```

## Ce qui se passe quand on ouvre le site

1. `index.html` s'affiche avec l'**écran d'accueil** (« Bienvenue à … »).
2. `js/app.js` démarre et construit toutes les sections derrière l'écran.
3. Quand tout est prêt (minimum 1,5 s, photos chargées, maximum 6 s),
   `app.js` ajoute la classe `site-pret` sur `<html>` : le CSS fait
   disparaître l'écran d'accueil en fondu.
4. Si une étape plante : message d'erreur poli (et le détail dans la console).
5. Si le JavaScript ne démarre jamais : au bout de 12 s, un petit script
   de secours (dans `index.html`) affiche le même message d'erreur.

## Où se trouve quoi

| Je veux…                               | Je regarde…                              |
|----------------------------------------|------------------------------------------|
| Changer le nom, les prix, les photos   | `js/config/hotel.config.js`              |
| Changer le style (luxe, naturel…)      | `js/config/hotel.config.js` → `theme`    |
| Comprendre l'ordre de construction     | `js/app.js`                              |
| Comprendre couleurs et classes de style| `js/core/moteur.js`                      |
| Modifier l'affichage des chambres      | `js/modules/chambres.js`                 |
| Modifier la couverture (hero)          | `js/modules/couverture.js`               |
| Modifier le menu                       | `js/modules/header.js` + `css/composants/header.css` |
| Modifier l'apparence                   | `css/style.css`                          |
| Modifier l'écran d'accueil             | `index.html` + `css/style.css` (fin du fichier) |

## Le geste de base de chaque module

1. Trouver sa case dans la page (`querySelector`).
2. La vider.
3. Parcourir les données de la fiche (`forEach`) et, pour chacune,
   fabriquer un élément (`createElement`) puis le poser (`appendChild`).

## Fichiers volontairement vides (réservés pour plus tard)

`js/core/chargement.js`, `js/core/navigation.js`, `js/modules/contact.js`,
`js/utils/helpers.js`, `css/responsive.css`, `css/composants/hero.css`,
`css/themes/luxe.css`, `moderne.css`, `naturel.css`.

## Tester en local

Le site utilise des modules JavaScript : il faut l'ouvrir via un petit
serveur (extension « Live Server » de VS Code, par exemple) et non en
double-cliquant sur `index.html`.

## 🔒 Sécurité (ajoutée dans cette version)

Un site statique n'a pas de « vrai » pare-feu : le pare-feu (WAF) est chez
l'hébergeur. Sur Cloudflare, active-le dans le tableau de bord
(Sécurité → WAF → règles gérées). Dans le projet, on ajoute des **couches de protection** :

| Protection | Où | Ce qu'elle fait |
|---|---|---|
| Nettoyage des textes | `js/utils/securite.js` (`echapper`, `nettoyerLigne`…) | Un texte hostile (`<script>…`) s'affiche comme du texte, il ne s'exécute pas |
| Liens sûrs | `urlSure`, `construireLienWhatsApp`, `ouvrirLienExterne` | Refuse `javascript:`, `data:`, `http:`, `//`, `..` ; WhatsApp = chiffres uniquement |
| Panier non fiable | `assainirChambres` | Le panier du navigateur (localStorage) n'est jamais cru : nom/prix sont reconstruits depuis la fiche |
| Limites | `LIMITES` dans `securite.js` | Nuits ≤ 60, voyageurs ≤ 20, quantité ≤ 20, séjour ≤ 730 jours, longueurs de champs |
| CSP | `<meta>` dans `index.html` + `_headers` | Le navigateur refuse tout script/style/ressource venant d'ailleurs |
| En-têtes HTTP | `_headers` | Anti-iframe (clickjacking), `nosniff`, HSTS, Permissions-Policy… |
| Carte Google | `localisation.js` | iframe limitée (`sandbox`) et seulement aux hôtes Google |
| Filet de secours | `js/filet-securite.js` | Script externe (la CSP interdit les scripts écrits dans la page) |

**À retenir quand tu modifies le site**
- Pas de `<script>` ni de `style="…"` écrits directement dans `index.html` : la CSP les bloquerait. Mets-les dans un fichier `.js` / `.css`.
- Si tu ajoutes un service externe (police Google, vidéo YouTube, analytics…), il faut l'autoriser dans la CSP (`index.html` **et** `_headers`).
- `_headers` marche sur Cloudflare Pages / Netlify. Sur workers.dev, si les en-têtes ne sont pas pris, la CSP du `<meta>` protège déjà l'essentiel.
- Le seul stockage local est le panier (`panier-hotel`, 7 jours). Aucun mot de passe, aucune donnée de carte.
- Pour les aperçus WhatsApp/Facebook : mets des balises `og:` statiques dans `index.html` avec une URL d'image **absolue**.
