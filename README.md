# Portfolio — Wassim El Fellaoui

## Structure du projet

```
portfolio/
├── index.html          → Page d'accueil
├── cv-lettre.html       → Aperçu + téléchargement CV et lettre de motivation
├── projets.html         → Projets réalisés (blocs BTS, AP, projet personnel)
├── projets/              → Pages détaillées de chaque projet
│   ├── bloc1.html         → Bloc 1 — Support et mise à disposition de services
│   ├── bloc2.html         → Bloc 2 — Conception et développement d'applications
│   ├── bloc3.html         → Bloc 3 — Cybersécurité
│   ├── ap.html            → Atelier Professionnel (TechLine Care)
│   └── tendreloreille.html → Projet personnel Tendre l'Oreille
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
    ├── cv/               → CV_Wassim_El_Fellaoui.pdf
    ├── lettre/           → Lettre_motivation_Wassim_El_Fellaoui.pdf
    ├── rapports/         → Rapport de stage Valeo
    └── img/              → Images et captures d'écran
```

## Déjà fait ✅

- **CV et lettre de motivation** : intégrés dans `assets/cv/` et `assets/lettre/`,
  avec aperçu et téléchargement fonctionnels sur `cv-lettre.html`.
- **Page stage** (`stage.html`) : stage Valeo (avec rapport PDF téléchargeable dans
  `assets/rapports/`), stage Amundi, stage 3ᵉ (CPE) et les 3 DuoDay (Dior E-commerce,
  Air France, Dior IT) sont renseignés avec le contenu réel.
- **Page projets** (`projets.html`) : blocs 1, 2 et 3, Atelier Professionnel
  (TechLine Care) et projet personnel Tendre l'Oreille.
- **Page contact** (`contact.html`) : email et LinkedIn réels sont en place.

## À faire

- **Page veille** (`veille.html`) : chaque bloc `<div class="veille-topic">`
  correspond à un sujet suivi. Duplique-le pour en ajouter, complète les liens
  `href="#"` avec tes vraies sources.

## Comment voir le site

En local : ouvre `index.html` dans ton navigateur (double-clic dessus).

En ligne : le site est publié avec GitHub Pages depuis le dépôt
`WassimEF.github.io` (branche `main`). Chaque `git push` met le site à jour.

## Personnalisation des couleurs

Toutes les couleurs sont centralisées en haut du fichier `css/style.css` dans
le bloc `:root`. Modifie les valeurs hexadécimales pour changer la palette
sans toucher au reste du CSS.
