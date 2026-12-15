# Exercice 03 - Chronomètre et débogage

Durée indicative : 20 à 25 minutes.

Un chronomètre partiellement implémenté présente plusieurs anomalies.

## Installation et lancement

```bash
pnpm install
pnpm dev
```

Ouvrez l'adresse indiquée par Vite et la console du navigateur.

## Consignes

- Identifier et expliquer les problèmes existants.
- Corriger le démarrage, la pause et la réinitialisation.
- Conserver le temps écoulé à la pause et reprendre à partir de celui-ci.
- Garantir qu'un seul timer est actif et qu'il s'arrête au démontage.

La réinitialisation arrête le chronomètre et le remet à zéro.

## Vérification

Le chronomètre démarre à zéro et augmente chaque seconde lorsqu'il est actif. Pour examiner son comportement et vérifier votre correction :

- Laissez-le fonctionner plusieurs secondes et observez le compteur et la console.
- Mettez-le en pause, puis redémarrez-le plusieurs fois. Vérifiez que le temps est conservé et que les messages `Tick` ne s'accumulent pas.
- Réinitialisez-le pendant son fonctionnement. Vérifiez qu'il reste à zéro et à l'arrêt.
- Masquez-le pendant son fonctionnement avec Show stopwatch. Vérifiez qu'aucun nouveau `Tick` n'apparaît dans la console après son démontage.
- Affichez-le de nouveau. Vérifiez qu'il est à zéro et à l'arrêt, puis redémarrez-le.

Pour vérifier le projet :

```bash
pnpm test:types
pnpm test:lint
pnpm build
pnpm preview
```
