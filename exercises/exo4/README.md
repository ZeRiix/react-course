# Exercice 04 - Panier réactif

Durée indicative : 25 à 30 minutes.

L'application représente un panier contenant plusieurs produits. Rendez son contenu réactif et persistant.

## Consignes

- Augmenter et diminuer la quantité de chaque produit, sans descendre en dessous de 1.
- Retirer un produit du panier.
- Calculer automatiquement le montant total.
- Sauvegarder le contenu du panier dans le `localStorage` et le restaurer au rechargement de la page.

## Contraintes

- Utiliser les primitives de `@preact/signals-react`.
- Le montant total doit être une valeur dérivée, pas un état indépendant.
- Ne pas utiliser un effet pour recalculer le montant total.
- La suppression de tous les produits doit également être persistée.

## Vérification

```bash
pnpm test:types
pnpm test:lint
pnpm build
pnpm preview
```

## Documentation

- [Preact Signals pour React](https://github.com/preactjs/signals/tree/main/packages/react)
