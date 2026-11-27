# cv-portfolio

Site CV et portfolio professionnel, en HTML, CSS et JavaScript (sans framework), publié avec GitHub Pages.

Le projet contient trois templates de design. Ils partagent le même contenu, qui est écrit une seule fois dans `data.js`.

## Structure du projet (branche `main`)

```
cv-portfolio/
├── README.md          # présentation du projet (ce fichier)
├── ARCHITECTURE.md    # décisions techniques
├── JOURNAL.md         # apprentissages et explications
├── data.js            # contenu complet du CV : source unique
└── shared/            # logique commune aux templates, sans style
    ├── app.js         # lit data.js et remplit la page
    └── demo.html      # page de test qui affiche tout le contenu
```

- `data.js` définit un objet `CV_DATA`, chargé avec une balise `<script>`. Il fonctionne ainsi aussi en double-cliquant sur un fichier HTML.
- `shared/app.js` ne contient ni couleur, ni mise en page. Il remplit les éléments `data-cv="…"` et les conteneurs `data-cv-section="…"`.
- `shared/demo.html` permet de vérifier que la base fonctionne. Ouvre-le dans un navigateur.

## Branches

| Branche | Contenu |
|---|---|
| `main` | Base commune : `data.js`, `shared/`, workflow de déploiement, documentation |
| `template-1`, `template-2`, `template-3` | Un site CV complet par design, avec le même contenu |

**Règle :** `data.js` et `shared/` ne se modifient que dans `main`. Les templates les reçoivent par `git merge main`.

Chaque tâche a sa propre branche (par exemple `feature/base-commune`), puis une pull request vers `main` avant toute fusion.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) : choix techniques et leur justification.
- [JOURNAL.md](JOURNAL.md) : ce que j'ai compris à chaque étape.
