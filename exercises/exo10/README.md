# Exercice 10 - Tester une application

Durée indicative : 30 minutes.

L'application permet de gérer une collection locale d'articles. Structurez les pages et composants de test avec `@duplojs/playwright` avant d'écrire vos scénarios. Choisissez les parcours et réalisez autant de scénarios que possible : il n'est pas nécessaire de tous les couvrir.

## Parcourir les articles

En tant qu'utilisateur, je souhaite parcourir les articles disponibles afin de trouver ceux qui m'intéressent.

- Les articles sont affichés à l'arrivée sur la page.
- La page suivante affiche d'autres articles et le retour restitue les articles attendus.
- Une recherche affiche les résultats correspondants ou un état vide.
- Une recherche réinitialise la pagination.

## Consulter un article

En tant qu'utilisateur, je souhaite consulter un article afin de prendre connaissance de son contenu.

- La sélection ouvre la page de l'article et affiche les informations correspondantes.
- Le retour à la liste fonctionne.
- Un article inexistant affiche un état approprié.

## Créer un article

En tant qu'utilisateur, je souhaite créer un article afin de le rendre disponible dans l'application.

- Un formulaire vide affiche les erreurs.
- Un titre de deux caractères ou un contenu trop court est refusé.
- Les limites de longueur sont respectées : titre de 3 à 80 caractères, contenu de 10 à 500 caractères.
- Un formulaire valide crée un article consultable et accessible depuis la liste.

Les données sont conservées en mémoire pendant la navigation et réinitialisées au rechargement.

## Commandes

```sh
pnpm install
pnpm dev
pnpm exec playwright install chromium
pnpm test:e2e
pnpm test:types
pnpm test:lint
```

## Documentation

- [Playwright](https://playwright.dev/docs/intro)
- [Tests E2E avec DuploJS](https://github.com/duplojs/ecosystem/tree/v0.1.0-beta.12/packages/agents-kit/docs/concepts/04-tests/02-e2e)
- [@duplojs/playwright](https://playwright.duplojs.dev/fr/)
