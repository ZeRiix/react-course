# Exercice 07 - Panier partagé et persistant

Durée indicative : 20 à 25 minutes.

L'application fournit le catalogue, les fiches produits, le panier, le header et le routage. Implémentez la gestion du panier avec Zustand.

- Ajoutez des produits au panier depuis le catalogue et les fiches produits.
- Affichez la quantité totale de produits dans le header.
- Augmentez et diminuez les quantités depuis le panier, sans descendre en dessous de 1.
- Retirez des produits et calculez le montant total du panier.
- Conservez le contenu du panier après le rechargement de l'application.

## Contraintes

- Utilisez `createStore`, `useStore` et le middleware `persist` de Zustand.
- Centralisez les règles de gestion du panier dans le store.
- Sélectionnez uniquement les données nécessaires aux consommateurs.
- Ne dupliquez pas les états du store dans des signaux locaux.
- Calculez les valeurs dérivées à partir des données existantes.
- Respectez l'organisation architecturale du projet.

## Commandes

```sh
pnpm install
pnpm dev
pnpm test:types
pnpm test:lint
pnpm build
```

## Documentation

- [createStore](https://zustand.docs.pmnd.rs/reference/apis/create-store)
- [useStore](https://zustand.docs.pmnd.rs/reference/hooks/use-store)
- [persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist)
