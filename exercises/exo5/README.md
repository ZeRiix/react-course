# Exercice 05 - Restructurer une application

Durée indicative : 20 à 25 minutes.

Le catalogue fourni est entièrement fonctionnel. Restructurez son implémentation sans modifier son comportement ni son apparence.

## Consignes

- Organiser l'application par domaine fonctionnel et par page.
- Centraliser la logique applicative de la page dans une composable `usePage`.
- Extraire les composants de présentation pertinents.
- Respecter le principe de proximité des ressources.
- Conserver le fonctionnement de toutes les fonctionnalités existantes.

## Vérification

```bash
pnpm test:types
pnpm test:lint
pnpm build
pnpm preview
```

## Documentation

- [Preact Signals pour React](https://github.com/preactjs/signals/tree/main/packages/react)
