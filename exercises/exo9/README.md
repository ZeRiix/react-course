# Exercice 09 - Gestion des interventions

Durée indicative : 30 minutes.

Créez une interface permettant de saisir et de consulter des interventions. Les données sont conservées localement.

- Renseignez une désignation, une durée estimée en minutes, une date prévue, un ou plusieurs techniciens et une description facultative.
- Affichez les erreurs de validation à côté des champs concernés.
- Ajoutez les interventions valides à une liste et affichez-les.
- Conservez les valeurs après une soumission invalide et réinitialisez le formulaire après une création.

## Contraintes

- Utilisez Mantine pour l'interface, les signaux Preact pour l'état et Zod pour la validation.
- Placez la logique de la page dans une composable.
- La désignation contient entre 3 et 80 caractères après suppression des espaces en début et fin.
- La durée est un nombre entier strictement positif et la date prévue est valide.
- Sélectionnez au moins un technicien parmi ceux fournis dans `src/domains/technician/technicians.ts`.
- La description est facultative.

## Commandes

```sh
pnpm install
pnpm dev
pnpm test:types
pnpm test:lint
pnpm build
```

## Documentation

- [Mantine](https://mantine.dev/getting-started/)
- [Mantine Dates](https://mantine.dev/dates/getting-started/)
- [Preact Signals pour React](https://github.com/preactjs/signals/tree/main/packages/react)
- [Zod](https://zod.dev/)
