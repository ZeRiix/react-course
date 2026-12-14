# Exercice 02 - Catalogue interactif

Durée indicative : 15 à 20 minutes.

## Consignes

À partir du catalogue fourni :

- Filtrez les produits par leur nom.
- Permettez de sélectionner ou désélectionner les produits et affichez leur nombre.
- Réinitialisez la recherche et redonnez le focus au champ.
- Conservez la sélection des produits temporairement masqués par la recherche.

Utilisez `useState` pour les données affichées, `useRef` pour le champ de recherche, les événements et les callbacks transmis via les props. N'utilisez ni `useEffect`, ni signaux, ni bibliothèque de gestion d'état.

Pour vérifier le projet :

```bash
pnpm test:types
pnpm test:lint
pnpm build
pnpm preview
```
