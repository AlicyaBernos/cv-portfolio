# Architecture du projet CV Portfolio

Ce document décrit les décisions techniques du projet et la raison de chacune.

## 1. Technologies

**Choix : HTML / CSS / JavaScript sans framework (vanilla).**

- GitHub Pages ne publie que des fichiers statiques. Il n'exécute ni serveur ni build.
- React demanderait une étape de build (Node.js, npm, Vite) à chaque déploiement, avec des dépendances à maintenir.
- Pour un CV composé de pages statiques, React apporte de la complexité sans bénéfice visible.

## 2. Structure des dossiers (branche `main`)

```
cv-portfolio/
├── README.md          # présentation du projet
├── ARCHITECTURE.md    # décisions techniques (ce fichier)
├── JOURNAL.md         # apprentissages et explications du chef de projet
├── data.js            # contenu complet du CV : source unique de vérité
├── shared/            # code commun aux 3 templates (navigation, fonctionnalités)
└── .github/workflows/
    └── deploy.yml     # workflow manuel qui publie une branche template
```

Chaque branche `template-1`, `template-2`, `template-3` ajoute ses propres fichiers : `index.html`, CSS et assets. Elle ne contient ni copie du contenu, ni code de navigation dupliqué.

## 3. Gestion du contenu

- `data.js` contient toutes les informations du CV (expériences, formations, compétences...).
- Chaque template charge `data.js` avec `<script src="data.js">`.
- Les trois templates utilisent les mêmes données : aucune duplication de contenu.
- **Propagation d'un changement :** on modifie `data.js` sur `main`, puis on fait un `git merge main` dans chaque branche template, via une pull request. Les templates reçoivent ainsi la nouvelle version et restent prévisualisables en local.

## 4. Stratégie Git

| Branche | Rôle | Contenu |
|---|---|---|
| `main` | Base commune et version stable | `data.js`, `shared/`, workflow, documentation |
| `template-1` | Template de design 1 | Un site CV complet |
| `template-2` | Template de design 2 | Un site CV complet |
| `template-3` | Template de design 3 | Un site CV complet |

- Les templates ne sont **pas fusionnés** dans `main` : ils restent séparés.
- Une branche par tâche (par exemple `docs/architecture`), puis une **pull request** vers `main` avant toute fusion.
- Après une modification de `main`, chaque branche template reçoit les changements par merge.

## 5. Déploiement : GitHub Pages et GitHub Actions

- La source de GitHub Pages est configurée sur « GitHub Actions ».
- Le workflow `deploy.yml` est présent sur `main` et se lance **manuellement** (`workflow_dispatch`).
- Il demande en entrée la branche à publier (`template-1`, `template-2` ou `template-3`), récupère cette branche et publie son contenu sur GitHub Pages.
- Le workflow étant sur `main`, il reste disponible quelle que soit la branche publiée.

## 6. IHM de contrôle CI/CD (prévue, non construite)

- **Emplacement :** l'IHM vit dans un **dépôt séparé** (déjà créé). Elle n'est pas dans `cv-portfolio`.
- **Rôle :** une page avec trois boutons, un par template. Chaque bouton demande au dépôt `cv-portfolio` de lancer le workflow `deploy.yml` via l'API GitHub (événement `workflow_dispatch`), en transmettant la branche choisie.
- **Lien avec `cv-portfolio` :** le seul point de contact est le workflow `deploy.yml` de `main`. L'IHM ne modifie aucun fichier de `cv-portfolio`.
- **Raison de la séparation :** garder `cv-portfolio` centré sur le contenu et le déploiement, et isoler les droits d'accès.
- **Token :**
  - un *fine-grained token* limité au seul dépôt `cv-portfolio` ;
  - droit unique : écriture sur les workflows (« Actions: write ») ;
  - date d'expiration courte ;
  - stocké hors du code (saisi au lancement ou dans une variable locale), **jamais écrit dans un dépôt**.
- **Règle de sécurité :** si l'IHM est elle-même publiée sur une page web, le token ne doit jamais apparaître dans le code de cette page. Une page publique est lisible par tout le monde.
- **Limite :** l'IHM dépend d'un token valide et du dépôt `cv-portfolio` accessible. Sa conception détaillée relève du dépôt séparé.

## 7. Ce qui reste à faire

- Construire le squelette de `main` (`data.js`, `shared/`, `deploy.yml`).
- Créer les branches `template-1`, `template-2`, `template-3`.
- Construire l'IHM dans son dépôt séparé (hors `cv-portfolio`).
