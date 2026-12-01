# cv-portfolio

Site CV et portfolio professionnel, en HTML, CSS et JavaScript (sans framework), publié avec GitHub Pages.

Le projet contient trois templates de design. Ils partagent le même contenu, qui est écrit une seule fois dans `data.js`.

## Structure du projet (branche `main`)

```
cv-portfolio/
├── README.md          # présentation du projet (ce fichier)
├── ARCHITECTURE.md    # décisions techniques
├── JOURNAL.md         # apprentissages et explications
├── .github/workflows/
│   └── deploy.yml     # publication manuelle du template choisi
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

## Publier un template sur GitHub Pages

### Configuration initiale

1. Fusionner la pull request du workflow [deploy.yml](.github/workflows/deploy.yml) dans `main`, la branche par défaut du dépôt.
2. Dans **Settings → Pages → Build and deployment → Source**, choisir **GitHub Actions**.
3. Si l'environnement **Settings → Environments → github-pages** restreint les branches autorisées à déployer, autoriser `main`. C'est la branche qui exécute le workflow ; le template est récupéré séparément.

Le compte doit avoir les droits nécessaires pour configurer Pages et lancer des workflows. Selon la visibilité du dépôt et l'abonnement GitHub, GitHub Pages peut ne pas être disponible.

### Lancer une publication

1. Ouvrir **Actions → Publier un template sur GitHub Pages → Run workflow**.
2. Laisser **Use workflow from** sur `main`.
3. Dans **template**, choisir `template-1`, `template-2` ou `template-3`.
4. Cliquer sur **Run workflow** et ouvrir l'exécution pour suivre les étapes.
5. Après la réussite de **Publier le site**, ouvrir l'adresse affichée dans le déploiement `github-pages` et vérifier le rendu sur ordinateur et mobile.

Répéter avec chaque template. Il n'y a qu'un site public : chaque publication réussie remplace le design précédent. Un commit ou un push seul ne déclenche pas de publication.

Le workflow vérifie `index.html` et `data.js` avant de préparer le site. Si l'un manque, l'étape **Vérifier les fichiers obligatoires** affiche une erreur, le job de publication est ignoré et le site déjà en ligne reste inchangé.

Seuls les fichiers destinés au site sont transmis : les métadonnées Git, les workflows, les fichiers Markdown, les métadonnées Windows `*.Zone.Identifier` et la page de démonstration commune sont exclus. Les dossiers de styles, images et scripts sont conservés.

### Tester volontairement un échec

Ne pas supprimer de fichier dans un template validé. Après la fusion du workflow dans `main` :

1. Créer une branche temporaire `test/verification-pages` depuis `main`, sans y ajouter de page `index.html`.
2. Sur cette branche uniquement, ajouter temporairement `main` aux `options` de l'entrée `template` dans le workflow, puis enregistrer et pousser cette branche. Ne pas fusionner cette modification dans `main`.
3. Avec GitHub CLI installé et authentifié, lancer :

   ```bash
   gh workflow run deploy.yml --ref test/verification-pages -f template=main
   ```

   `--ref` sélectionne la version temporaire du workflow. `template=main` lui demande de vérifier le contenu de `main`, qui ne possède pas de `index.html`. Aucun token ne doit être écrit dans les fichiers ou partagé.

4. Dans **Actions**, ouvrir cette exécution : vérifier l'erreur **Fichier obligatoire absent : index.html. Publication annulée.**, le job **Publier le site** ignoré et le site public inchangé.
5. Supprimer la branche temporaire après le test. Le menu normal sur `main` conserve uniquement les trois templates.

### Autorisations et publications simultanées

Aucun token personnel n'est nécessaire dans le workflow. GitHub fournit des autorisations temporaires :

- préparation : `contents: read` pour récupérer le template et `pages: read` pour lire la configuration Pages ;
- publication : `pages: write` pour publier et `id-token: write` pour prouver à Pages l'identité de l'exécution.

`needs: prepare` interdit de publier si la préparation échoue. Le groupe de concurrence `github-pages` évite des publications simultanées. Une nouvelle demande n'interrompt pas une publication en cours ; GitHub peut remplacer une demande encore en attente par une demande plus récente.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) : choix techniques et leur justification.
- [JOURNAL.md](JOURNAL.md) : ce que j'ai compris à chaque étape.
