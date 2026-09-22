<<<<<<< HEAD
# Portfolio — Wassim El Fellaoui

## Structure du projet

```
portfolio/
├── index.html          → Page d'accueil
├── cv-lettre.html       → Aperçu + téléchargement CV et lettre de motivation
├── projets.html         → Projets réalisés en BTS
├── stage.html           → Aperçu des stages (liens cliquables vers le détail)
├── stages/               → Pages détaillées de chaque stage/DuoDay
│   ├── valeo.html         → Stage BTS Valeo (captures d'écran + rapport PDF)
│   ├── amundi.html
│   ├── duoday-dior-it.html
│   ├── duoday-air-france.html
│   ├── duoday-dior-ecommerce.html
│   └── cpe.html
├── veille.html          → Veille technologique
├── contact.html         → Email (mailto) + LinkedIn
├── css/style.css        → Toute la mise en forme du site
├── js/script.js         → Menu mobile
└── assets/
    ├── cv/               → Dépose ici ton CV : CV_Wassim_El_Fellaoui.pdf
    ├── lettre/           → Dépose ici ta lettre : Lettre_motivation_Wassim_El_Fellaoui.pdf
    └── img/              → Pour tes futures images/captures d'écran
```

## Déjà fait ✅

- **CV et lettre de motivation** : intégrés dans `assets/cv/` et `assets/lettre/`,
  avec aperçu et téléchargement fonctionnels sur `cv-lettre.html`.
- **Page stage** (`stage.html`) : stage Valeo (avec rapport PDF téléchargeable dans
  `assets/rapports/`), stage Amundi, stage 3ᵉ (CPE) et les 3 DuoDay (Dior E-commerce,
  Air France, Dior IT) sont renseignés avec le contenu réel.
- **Page contact** (`contact.html`) : email et LinkedIn réels sont en place.

## À faire pour finaliser le site

1. **Page projets** (`projets.html`) : chaque bloc `<div class="project-card">`
   correspond à un projet. Duplique le bloc pour en ajouter, ou remplace le
   contenu (titre, description, technologies utilisées via les `<span class="chip">`).
   Tu peux notamment y ajouter une carte dédiée au site Valeo développé en stage.

2. **Page veille** (`veille.html`) : chaque bloc `<div class="veille-topic">`
   correspond à un sujet suivi. Duplique-le pour en ajouter, complète les liens
   `href="#"` avec tes vraies sources.

## Comment voir le site

Ouvre simplement `index.html` dans ton navigateur (double-clic dessus).

## Comment le mettre en ligne gratuitement

**Option recommandée : GitHub Pages**
1. Crée un compte sur [github.com](https://github.com) si tu n'en as pas.
2. Crée un nouveau dépôt (repository), par exemple `portfolio`.
3. Mets-y tous les fichiers de ce dossier.
4. Dans les paramètres du dépôt → onglet "Pages" → active GitHub Pages sur la
   branche `main`.
5. Ton site sera accessible à une adresse du type
   `https://ton-pseudo.github.io/portfolio/`.

**Alternative tout aussi simple : Netlify**
1. Va sur [netlify.com](https://netlify.com) et crée un compte gratuit.
2. Glisse-dépose directement le dossier `portfolio` sur la page d'accueil de
   Netlify ("Deploy manually").
3. Le site est en ligne en quelques secondes avec une URL fournie automatiquement.

## Personnalisation des couleurs

Toutes les couleurs sont centralisées en haut du fichier `css/style.css` dans
le bloc `:root`. Modifie les valeurs hexadécimales pour changer la palette
sans toucher au reste du CSS.
=======
# WassimEF.github.io
tu peux
>>>>>>> 41f69c486a7b143f9f08f41d886eb1427a90b3b8
