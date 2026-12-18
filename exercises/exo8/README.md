# Exercice 8 - Application de réservation

Durée indicative : 30 à 45 minutes.

Construisez une application organisée par domaines et par pages. Utilisez des composables, des signaux, TanStack Router et un client DuploJS HTTP commun configuré à partir du contrat fourni. Vous pouvez réutiliser vos travaux précédents.

```bash
pnpm install
pnpm dev
```

L'application est accessible sur <http://localhost:3380> et le serveur sur le port 3381.

## Pages attendues

- **Catalogue** : récupérer les détails de pagination puis les produits de la première page. Afficher les produits, permettre d’accéder à leur détail et de naviguer entre les pages disponibles. Utiliser les informations renvoyées par le serveur pour limiter la navigation.
- **Produit** : charger le produit à partir de son identifiant, afficher ses informations et son stock, puis permettre de réserver une unité. Afficher le résultat ou la raison du refus et actualiser les informations après une réservation réussie.
- **Réservations** : récupérer et afficher les produits réservés et leurs quantités.

## API HTTP

Toutes les routes utilisent POST. Les routes de détail d’un produit et de réservation reçoivent `{ productId: number }`. La route du catalogue reçoit `{ page: number }`, un entier à partir de 1. Une page au-delà de la dernière renvoie une liste vide. Un numéro de page invalide reçoit une réponse 400 `product.invalidPage`. Un body absent ou de type incorrect reçoit une réponse 422 `extract-error`.

| Route | Code | Information | Body |
| --- | --- | --- | --- |
| `/find-product-page-details` | 200 | `product.pageDetails` | Nombre de produits `productCount`, nombre de pages `pageCount` et nombre de produits par page `productsPerPage` |
| `/find-many-product` | 200 | `product.findMany` | Produits de la page demandée |
| `/find-many-product` | 400 | `product.invalidPage` | Aucun |
| `/find-product` | 200 | `product.found` | Produit |
| `/find-product` | 404 | `product.notFound` | Aucun |
| `/reserve-product` | 204 | `product.reserved` | Aucun |
| `/reserve-product` | 404 | `product.notFound` | Aucun |
| `/reserve-product` | 409 | `product.outOfStock` | Aucun |
| `/reserve-product` | 409 | `product.limitReached` | Aucun |
| `/find-many-reservation` | 200 | `reservation.findMany` | Réservations avec produit et quantité |

## Ressources partagées

- `shared/routes.d.ts` fournit le type `Routes`, le contrat du client HTTP.
- `shared/slices` expose les types `Structures.Product` et `Structures.Reservation`, ainsi que les structures associées.

Les produits et réservations sont conservés en mémoire et réinitialisés au redémarrage du serveur.
