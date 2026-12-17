# Exercice 06 - Catalogue et fiches produits

Durée indicative : 20 à 25 minutes.

Construisez trois pages : accueil, catalogue et détail d'un produit. Les composants de présentation et la collection de produits sont fournis.

- Configurez TanStack Router et déclarez les trois routes.
- Permettez de naviguer de l'accueil au catalogue, puis vers une fiche et de revenir au catalogue.
- Identifiez le produit par un paramètre de route et prévoyez un affichage adapté si le produit n'existe pas.
- Respectez l'organisation par domaine et par page. Centralisez la logique applicative propre aux pages dans leurs composables.

Utilisez le code-based routing. Déclarez les routes dans les fichiers `router.ts` associés aux pages et référencez explicitement les objets de route importés. Utilisez les méthodes de hooks associées aux routes et évitez de dupliquer leurs chemins dans le code applicatif.

## Commandes

```sh
pnpm install
pnpm dev
pnpm test:types
pnpm test:lint
pnpm build
```

## Documentation

- [Code-based routing](https://tanstack.com/router/latest/docs/routing/code-based-routing)
- [Créer un routeur](https://tanstack.com/router/latest/docs/guide/creating-a-router)
- [Navigation](https://tanstack.com/router/latest/docs/guide/navigation)
- [Paramètres de route](https://tanstack.com/router/latest/docs/guide/path-params)
