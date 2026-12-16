---
layout: SectionTransitionLayout
kicker: Chapitre
part: "02"
title: Rendu, cycle de vie et réactivité
subtitle: Comprendre et maîtriser l'évolution d'une interface.
variant: dark
---

---
layout: TheoryContentLayout
kicker: Réactivité
title: Faire évoluer une interface
---

<script setup>
import ReactiveInterfaceDemo from './components/ReactiveInterfaceDemo.vue'
</script>

<ReactiveInterfaceDemo />

<!--
- La réactivité adapte l'interface aux changements de données.
- Origines possibles : interaction utilisateur, événement extérieur, timer ou réponse HTTP.
- Une mise à jour ne reconstruit pas nécessairement toute l'interface.
-->

---
layout: TheoryContentLayout
kicker: Rendu
title: Le processus de rendu
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import RenderProcessDiagram from './components/RenderProcessDiagram.vue'
</script>

<IllustrationCodeSwitch>
<template #illustration>
<RenderProcessDiagram />
</template>
<template #code>
<div class="render-code">
<CodeWindow filename="QuantitySelector.tsx">

```tsx
import { useState } from "react";

function QuantitySelector() {
    const [quantity, setQuantity] = useState(1);

    function increment() {
        setQuantity(quantity + 1);
    }

    return (
        <div>
            <span>{quantity}</span>

            <button onClick={increment}>
                Add
            </button>
        </div>
    );
}
```

</CodeWindow>
<div class="render-code__legend">
<p><strong>Trigger</strong> : <code>setQuantity</code> demande un rendu.</p>
<p><strong>Render</strong> : <code>QuantitySelector</code> s'exécute à nouveau.</p>
<p><strong>Commit</strong> : la quantité affichée est mise à jour si nécessaire.</p>
</div>
</div>
</template>
</IllustrationCodeSwitch>

<TheDocumentation href="https://react.dev/learn/render-and-commit" label="Render and Commit" />

<!--
- `root.render` déclenche le rendu initial.
- Une mise à jour d'état peut déclencher le rendu du composant et de ses descendants.
- Le rendu doit rester pur, sans effets de bord.
- Un rendu ne mène pas toujours à un commit. Même après un commit, le DOM peut rester inchangé.
-->

---
layout: TheoryContentLayout
kicker: Interactions
title: Les événements
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="events-example">
<div>

**Interaction → `onClick` → `handleClick`**

<CodeWindow filename="App.tsx">

```tsx
function App() {
    function handleClick() {
        console.log("Button clicked");
    }

    return (
        <button onClick={handleClick}>
            Add
        </button>
    );
}
```

</CodeWindow>
</div>
<div>

**Transmettre une action par une prop**

<CodeWindow filename="AddButton.tsx">

```tsx
interface AddButtonProps {
    onAdd: () => void;
}

function AddButton(props: AddButtonProps) {
    return (
        <button onClick={props.onAdd}>
            Add
        </button>
    );
}

// In the parent component
<AddButton onAdd={handleClick} />
```

</CodeWindow>
</div>
</div>

<div class="events-footer">
<span>Événements courants : <code>onClick</code> · <code>onChange</code> · <code>onSubmit</code> · <code>onFocus</code></span>
<TheDocumentation href="https://react.dev/learn/responding-to-events" />
</div>

<!--
- React appelle le gestionnaire lorsqu'un événement correspondant survient. Il reçoit un objet événement React, typé selon l'élément et l'événement si nécessaire.
- Un gestionnaire peut mettre à jour un état, lancer une requête ou déclencher une autre action.
- Une prop comme `onAdd` transmet une fonction du parent à l'enfant. L'enfant choisit quand l'appeler.
- `onClick={handleClick}` transmet la fonction. `onClick={handleClick()}` l'exécute pendant le rendu.
-->

---
layout: TheoryContentLayout
kicker: Réactivité
title: Les limites d'une variable locale
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import QuantityStateDemo from './components/QuantityStateDemo.vue'
</script>

<div class="quantity-example">
<CodeWindow filename="QuantitySelector.tsx">

```tsx
function QuantitySelector() {
    let quantity = 1;

    function increment() {
        quantity += 1;
        console.log(quantity);
    }

    return (
        <div>
            <span>{quantity}</span>

            <button onClick={increment}>
                Add
            </button>
        </div>
    );
}
```

</CodeWindow>
<QuantityStateDemo mode="local" />
</div>

<TheDocumentation href="https://react.dev/learn/state-a-components-memory" />

<!--
- Modifier une variable locale ne demande pas de rendu. À la prochaine exécution du composant, elle est initialisée à nouveau.
- Les variables locales restent adaptées aux calculs temporaires pendant un rendu. Pour conserver une valeur évolutive entre les rendus, il faut un état.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: useState
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import QuantityStateDemo from './components/QuantityStateDemo.vue'
</script>

<div class="quantity-example">
<CodeWindow filename="QuantitySelector.tsx">

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { useState } from "react";

function QuantitySelector() {
    const [quantity, setQuantity] = useState(1);

    function increment() {
        setQuantity(quantity + 1);
    }

    return (
        <div>
            <span>{quantity}</span>
            <button onClick={increment}>
                Add
            </button>
        </div>
    );
}
```

</CodeWindow>
<QuantityStateDemo mode="state" />
</div>

<div class="quantity-state-legend"><code>1</code> : valeur initiale · <code>quantity</code> : valeur du rendu · <code>setQuantity</code> : mise à jour (survoler pour voir les types)</div>

<div class="quantity-footer">
<span>État local : champ de formulaire · sélection · visibilité · données évolutives</span>
<TheDocumentation href="https://react.dev/reference/react/useState" />
</div>

<!--
- Un hook est une fonction qui donne accès à des fonctionnalités de React. `useState` conserve l'état entre les rendus, séparément pour chaque instance du composant.
- La valeur initiale est utilisée au premier rendu. Le setter demande une mise à jour et un rendu : React peut ignorer une valeur identique à l'état actuel.
- La valeur du rendu courant ne change pas immédiatement après l'appel au setter.
- Appeler `useState` au niveau supérieur d'un composant ou d'un custom hook, jamais dans une condition ou une boucle.
- Une valeur qui n'a pas besoin d'être conservée entre les rendus ne nécessite pas `useState`.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Les mises à jour d'état
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import StateUpdateDiagram from './components/StateUpdateDiagram.vue'
</script>

<IllustrationCodeSwitch class="state-updates-switch">
<template #illustration>
<StateUpdateDiagram />
</template>
<template #code>
<div class="state-update-code">
<div>

**Nouvelle valeur : +1**

<CodeWindow filename="QuantitySelector.tsx">

```tsx
function increment() {
    setQuantity(quantity + 1);
    setQuantity(quantity + 1);
    setQuantity(quantity + 1);
}
```

</CodeWindow>
</div>
<div>

**Fonction de mise à jour : +3**

<CodeWindow filename="QuantitySelector.tsx">

```tsx
function increment() {
    setQuantity((previous) => previous + 1);
    setQuantity((previous) => previous + 1);
    setQuantity((previous) => previous + 1);
}
```

</CodeWindow>
</div>
</div>
</template>
</IllustrationCodeSwitch>

<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/learn/state-as-a-snapshot" label="State as a Snapshot" />
<TheDocumentation href="https://react.dev/learn/queueing-a-series-of-state-updates" label="Queueing State Updates" />
</div>

<!--
- Chaque rendu dispose de son propre snapshot des valeurs d'état. Le setter ne modifie pas la variable du rendu courant.
- React peut regrouper plusieurs mises à jour pour éviter des rendus intermédiaires : c'est le batching.
- Une fonction de mise à jour est utile lorsque la nouvelle valeur dépend de l'état précédent. Elle doit rester pure.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: useRef
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import RefFocusDemo from './components/RefFocusDemo.vue'
</script>

<div class="ref-overview">
<CodeWindow filename="SearchField.tsx">

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { useRef } from "react";

function SearchField() {
    const inputRef = useRef<HTMLInputElement>(null);

    function focusInput() {
        inputRef.current?.focus();
    }

    return (
        <div>
            <input ref={inputRef} />
            <button onClick={focusInput}>Focus</button>
        </div>
    );
}
```

</CodeWindow>
<div>

**Accéder à un élément du DOM**

<RefFocusDemo />

| Mécanisme | Conservé | Déclenche un rendu |
|---|---|---|
| Variable locale | Non | Non |
| `useState` | Oui | Via le setter, si la valeur change |
| `useRef` | Oui | Non |

Une ref conserve aussi une valeur qui ne participe pas au rendu.

</div>
</div>

<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/reference/react/useRef" label="useRef" />
<TheDocumentation href="https://react.dev/learn/manipulating-the-dom-with-refs" label="Manipulating the DOM with Refs" />
</div>

<!--
- `useRef` conserve le même objet entre les rendus. Il peut contenir une référence DOM, un identifiant de timer ou une instance de bibliothèque.
- Éviter de lire ou modifier `current` pendant le rendu, sauf pour les initialisations autorisées.
- Utiliser un état lorsque la valeur détermine l'affichage.
-->

---
layout: ExerciseLayout
kicker: Exercice 02
title: Catalogue interactif
duration: 15 à 20 min
durationLabel: Durée estimée
---

<script setup>
import InteractiveCatalogPreview from './components/InteractiveCatalogPreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid interactive-exercise-grid">
<section>

À partir du catalogue fourni :

- Filtrer les produits par leur nom.
- Sélectionner ou désélectionner les produits et afficher leur nombre.
- Réinitialiser la recherche et redonner le focus au champ.
- Conserver la sélection des produits masqués par la recherche.

Utiliser `useState` pour l'affichage et `useRef` pour le champ, sans `useEffect` ni bibliothèque d'état.

</section>
<div>
<InteractiveCatalogPreview />
<div class="interactive-exercise-link">
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo2" label="Lien exercice" />
</div>
</div>
</div>

---
layout: TheoryContentLayout
kicker: Cycle de vie
title: Le cycle de vie d'un composant
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import ComponentLifecycleDiagram from './components/ComponentLifecycleDiagram.vue'
</script>

<IllustrationCodeSwitch class="lifecycle-switch">
<template #illustration>
<ComponentLifecycleDiagram />
</template>
<template #code>
<div class="lifecycle-code">
<CodeWindow filename="App.tsx">

```tsx
import { useState } from "react";

function App() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <main>
            <button onClick={() => setIsVisible(!isVisible)}>
                Toggle
            </button>

            {isVisible && <Counter />}
        </main>
    );
}

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}
```

</CodeWindow>
</div>
</template>
</IllustrationCodeSwitch>

<TheDocumentation href="https://react.dev/learn/preserving-and-resetting-state" label="Preserving and Resetting State" />

<!--
- React conserve l'état local tant que l'identité de l'instance est préservée dans l'arborescence. Une nouvelle exécution de sa fonction n'est pas un nouveau montage.
- Une modification des props ou de l'état peut entraîner une mise à jour.
- Le démontage retire l'instance et détruit son état local. Un nouveau montage initialise un nouvel état.
- Masquer un élément avec CSS ne démonte pas le composant : son cycle de vie ne se réduit pas à sa visibilité.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: useEffect
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import EffectSyncDemo from './components/EffectSyncDemo.vue'
</script>

<div class="effect-example">
<div>
<CodeWindow filename="QuantitySelector.tsx">

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { useEffect, useState } from "react";

function QuantitySelector() {
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        document.title = `Quantity: ${quantity}`;
    }, [quantity]);

    return (
        <div>
            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
                Add
            </button>
        </div>
    );
}
```

</CodeWindow>
<div class="effect-example__legend">Fonction : synchronisation · <code>[quantity]</code> : dépendance</div>
</div>
<EffectSyncDemo />
</div>

<div class="effect-example__footer">Synchroniser : timer · événement navigateur · bibliothèque externe · API du navigateur</div>
<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/reference/react/useEffect" label="useEffect" />
<TheDocumentation href="https://react.dev/learn/synchronizing-with-effects" label="Synchronizing with Effects" />
</div>

<!--
- Un effet synchronise le composant avec un système extérieur à React. Il s'exécute après un commit selon ses dépendances, sans garantir qu'un affichage du navigateur ait déjà eu lieu.
- Le rendu calcule l'interface. Un gestionnaire répond à une interaction précise. Un effet maintient une synchronisation avec un système extérieur.
- Une valeur dérivée se calcule généralement pendant le rendu. Une action causée par une interaction appartient généralement à son gestionnaire.
- Certains effets nécessitent un nettoyage pour libérer une ressource ou annuler la synchronisation. Les dépendances et le nettoyage déterminent leur comportement.
- La progression de l'illustration montre un ordre logique, pas un délai imposé par React.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Les dépendances d'un effet
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
import EffectDependenciesDiagram from './components/EffectDependenciesDiagram.vue'
</script>

<EffectDependenciesDiagram class="dependencies-example">
<template #all>

```tsx
useEffect(() => {
    console.log("Commit");
});
```

</template>
<template #mount>

```tsx
useEffect(() => {
    console.log("Mounted");
}, []);
```

</template>
<template #quantity>

```tsx
useEffect(() => {
    console.log(quantity);
}, [quantity]);
```

</template>
</EffectDependenciesDiagram>

<div class="dependencies-summary">Après le montage, React compare chaque dépendance avec <code>Object.is</code>. Le tableau contient les valeurs réactives utilisées par l'effet.</div>
<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/learn/lifecycle-of-reactive-effects" label="Lifecycle of Reactive Effects" />
<TheDocumentation href="https://react.dev/learn/removing-effect-dependencies" label="Removing Effect Dependencies" />
</div>

<!--
- Les dépendances déterminent quand une nouvelle synchronisation est nécessaire. Elles ne sont pas une liste arbitraire de conditions.
- Les props, les états et les valeurs déclarées dans le corps du composant peuvent être réactifs. Omettre une valeur utilisée par l'effet peut conduire à utiliser une ancienne valeur.
- Un tableau vide ne garantit pas une exécution unique pendant toute la durée de vie de l'application : un nouveau montage crée une nouvelle instance.
- Modifier ref.current ne déclenche pas de rendu et ne permet donc pas de déclencher fiablement un effet.
- L'illustration présente le comportement normal, sans les vérifications supplémentaires de StrictMode en développement.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Le nettoyage d'un effet
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import EffectCleanupDiagram from './components/EffectCleanupDiagram.vue'
</script>

<IllustrationCodeSwitch class="cleanup-switch">
<template #illustration>
<EffectCleanupDiagram />
</template>
<template #code>
<div class="cleanup-code">
<CodeWindow filename="TickCounter.tsx">

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { useEffect, useState } from "react";

interface TickCounterProps {
    intervalMs: number;
}

function TickCounter(props: TickCounterProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setCount((previous) => previous + 1);
        }, props.intervalMs);

        return () => {
            window.clearInterval(timer);
        };
    }, [props.intervalMs]);

    return <span>{count}</span>;
}
```

</CodeWindow>
</div>
</template>
</IllustrationCodeSwitch>

<div class="cleanup-summary"><strong>Setup</strong> : démarrer la synchronisation · <strong>Cleanup</strong> : l'arrêter</div>
<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/reference/react/useEffect" label="useEffect" />
<TheDocumentation href="https://react.dev/learn/lifecycle-of-reactive-effects" label="Lifecycle of Reactive Effects" />
</div>

<!--
- Le cycle de synchronisation d'un effet est distinct du cycle de vie du composant : plusieurs cycles peuvent se succéder pendant un montage.
- Le setup peut retourner une fonction de cleanup. React l'exécute avant une nouvelle synchronisation si les dépendances changent, puis au démontage. Elle utilise les valeurs capturées par le setup correspondant.
- Un effet ne nécessite pas systématiquement de cleanup. Lorsque c'est nécessaire, celui-ci arrête ou annule les opérations du setup pour éviter les abonnements multiples, les traitements inutiles et les fuites de ressources.
- La fonction de mise à jour de setCount calcule le nouvel état à partir du précédent sans ajouter count aux dépendances de cet effet.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Les pièges du cycle de rendu
---

<script setup>
import RenderPitfallsDemo from './components/RenderPitfallsDemo.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<RenderPitfallsDemo class="pitfalls-example">
<template #render>

```tsx
function Counter() {
    const [count, setCount] = useState(0);

    setCount(count + 1);

    return <span>{count}</span>;
}
```

</template>
<template #effect>

```tsx
function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(count + 1);
    }, [count]);

    return <span>{count}</span>;
}
```

</template>
<template #derived>
<div class="pitfalls-comparison">
<div>
<strong>État et effet inutiles</strong>

```tsx
const [quantity, setQuantity] = useState(1);
const [total, setTotal] = useState(25);

useEffect(() => {
    setTotal(quantity * 25);
}, [quantity]);
```

<p>Un état supplémentaire et potentiellement un rendu supplémentaire.</p>
</div>
<div>
<strong>Calcul pendant le rendu</strong>

```tsx
const [quantity, setQuantity] = useState(1);

const total = quantity * 25;
```

<p>La valeur reste calculée à partir de l'état courant.</p>
</div>
</div>
</template>
<template #identity>
<div class="pitfalls-comparison">
<div>
<strong>Objet recréé à chaque rendu</strong>

```tsx
const options = {
    interval: 1000,
};

useEffect(() => {
    console.log(options);
}, [options]);
```

</div>
<div>
<strong>Objet créé dans l'effet</strong>

```tsx
useEffect(() => {
    const options = {
        interval: 1000,
    };

    console.log(options);
}, []);
```

</div>
</div>
<p class="pitfalls-caption">Même contenu, nouvelle identité : <code>Object.is</code> considère les deux objets différents.</p>
</template>
</RenderPitfallsDemo>

<div class="pitfalls-caption"><strong>StrictMode</strong> effectue des vérifications supplémentaires en développement : ce n'est pas une boucle infinie.</div>
<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/learn/you-might-not-need-an-effect" label="You Might Not Need an Effect" />
<TheDocumentation href="https://react.dev/learn/removing-effect-dependencies" label="Effect Dependencies" />
<TheDocumentation href="https://react.dev/reference/react/StrictMode" label="StrictMode" />
</div>

<!--
- Une mauvaise compréhension du cycle peut provoquer des boucles, des rendus inutiles ou des désynchronisations.
- Une dépendance omise peut laisser l'effet utiliser une ancienne valeur capturée par sa closure. Ne pas supprimer arbitrairement une dépendance pour arrêter une boucle.
- Modifier ref.current ne déclenche pas de rendu : une ref n'est pas une source réactive pour l'affichage.
- Un calcul directement dérivé des props ou de l'état ne nécessite généralement pas d'effet.
- En développement, StrictMode peut réexécuter le rendu pour détecter son impureté. Activé à la racine, il ajoute aussi un cycle de setup et cleanup des effets au montage. Ces vérifications sont limitées et n'ont pas lieu en production.
- Désactiver StrictMode pour masquer un problème de nettoyage ne le corrige pas.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Les règles des hooks
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="hooks-rules-intro">Appeler les hooks <strong>au niveau supérieur</strong> et uniquement depuis un <strong>composant React ou un custom hook</strong>. Leur ordre doit rester cohérent entre les rendus.</div>
<div class="hooks-rules-code">
<div>
<strong>Incorrect : appel conditionnel</strong>

```tsx {2-4}
function Search(props: SearchProps) {
    if (props.isEnabled) {
        const [query, setQuery] = useState("");
    }

    // ...
}
```

</div>
<div>
<strong>Correct : appel au niveau supérieur</strong>

```tsx {2}
function Search(props: SearchProps) {
    const [query, setQuery] = useState("");

    if (!props.isEnabled) {
        return null;
    }
    // ...
}
```

</div>
</div>
<div class="hooks-rules-details">Éviter aussi les appels dans les boucles, fonctions imbriquées, gestionnaires d'événements et fonctions JavaScript ordinaires.</div>
<div class="hooks-tools"><strong>Formatter</strong> : présentation · <strong>Linter</strong> : règles et patterns · <strong>Type checker</strong> : cohérence des types<br><strong>eslint-plugin-react-hooks</strong> : <code>rules-of-hooks</code> · <code>exhaustive-deps</code> · <code>set-state-in-render</code> · <code>set-state-in-effect</code> · <code>refs</code></div>
<div class="chapter-documentation">
<TheDocumentation href="https://react.dev/reference/rules/rules-of-hooks" label="Rules of Hooks" />
<TheDocumentation href="https://react.dev/reference/eslint-plugin-react-hooks" label="Hooks lint rules" />
<TheDocumentation href="https://react.dev/learn/react-developer-tools" label="React Developer Tools" />
</div>

<!--
- React associe les états et autres données des hooks à leurs appels successifs. Un ordre différent empêche de les retrouver correctement.
- L'analyse statique détecte certains usages problématiques sans exécuter le programme, mais ne prouve pas sa correction. TypeScript vérifie les types et complète le linter : un code accepté par les deux peut contenir une erreur de logique.
- Les exercices disposent déjà d'outils de formatage, lint et vérification des types. La liste ci-dessus ne signifie pas que toutes ces règles sont activées.
- rules-of-hooks vérifie les contraintes d'appel et exhaustive-deps les dépendances. set-state-in-render signale notamment les mises à jour inconditionnelles pendant le rendu, set-state-in-effect les mises à jour synchrones potentiellement inutiles, et refs certains accès incorrects aux références pendant le rendu.
- React Developer Tools propose Components pour inspecter l'arborescence, les props et les états, et Profiler pour observer les rendus et mesurer leur coût.
- Ces règles concernent les hooks classiques. L'API use possède des contraintes particulières qui ne sont pas abordées ici. Les custom hooks seront approfondis dans le chapitre sur l'architecture.
-->

---
layout: TheoryContentLayout
kicker: Hooks
title: Les autres hooks
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="other-hooks">
<div><strong>Gestion des états</strong><p><code>useReducer</code> centralise la logique de mise à jour d'un état dans un reducer.</p></div>
<div><strong>Partage de dépendances</strong><p><code>useContext</code> accède à une valeur fournie par un contexte dans l'arborescence.</p></div>
<div><strong>Optimisation</strong><p><code>useMemo</code> mémorise le résultat d'un calcul. <code>useCallback</code> conserve une référence de fonction tant que ses dépendances ne changent pas.</p></div>
<div><strong>Synchronisation</strong><p><code>useLayoutEffect</code> synchronise après les modifications du DOM, avant l'affichage du navigateur.</p></div>
<div><strong>Autres besoins</strong><p><code>useId</code> génère des identifiants pour associer des éléments d'interface. <code>useTransition</code> permet des mises à jour non urgentes sans bloquer les interactions prioritaires.</p></div>
</div>
<TheDocumentation href="https://react.dev/reference/react/hooks" label="Référence des hooks" />

<!--
- useReducer peut aider lorsque plusieurs actions modifient un même état selon des règles communes.
- useContext permet notamment de distribuer des dépendances à une arborescence. Son utilisation sera illustrée avec le routage.
- useMemo et useCallback servent principalement à optimiser et ne sont pas systématiques. useLayoutEffect peut retarder l'affichage : réserver son usage aux synchronisations qui doivent précéder celui-ci.
- Cette sélection n'est pas exhaustive. Choisir les primitives selon le besoin plutôt que leur disponibilité.
-->

---
layout: ExerciseLayout
kicker: Exercice 03
title: Chronomètre et débogage
duration: 20 à 25 min
durationLabel: Durée estimée
---

<script setup>
import StopwatchPreview from './components/StopwatchPreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid interactive-exercise-grid">
<section>

Un chronomètre partiellement implémenté présente plusieurs anomalies.

- Identifier et expliquer les problèmes existants.
- Corriger le démarrage, la pause et la réinitialisation.
- Conserver le temps écoulé à la pause et reprendre à partir de celui-ci.
- Garantir qu'un seul timer est actif et qu'il s'arrête au démontage.

La réinitialisation arrête le chronomètre et le remet à zéro.

</section>
<div>
<StopwatchPreview />
<div class="interactive-exercise-link">
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo3" label="Lien exercice" />
</div>
</div>
</div>

---
layout: TheoryContentLayout
kicker: Signaux
title: Le principe des signaux
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import SignalPrincipleDemo from './components/SignalPrincipleDemo.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<IllustrationCodeSwitch>
<template #illustration>
<SignalPrincipleDemo />
</template>
<template #code>

```typescript twoslash
import { signal } from "@preact/signals-core";

const quantity = signal(1);

console.log(quantity.value); // 1

quantity.value += 1;

console.log(quantity.value); // 2
```

</template>
</IllustrationCodeSwitch>

<TheDocumentation href="https://github.com/preactjs/signals/tree/main/packages/core" label="Preact Signals Core" />

<!--
- Un signal est une primitive qui conserve une valeur observable et évolutive. Son identité reste stable lorsque sa valeur change.
- La lecture et la modification passent par value. Contrairement à une variable ordinaire, le signal peut notifier ses consommateurs abonnés.
- Une nouvelle lecture de value donne immédiatement la valeur modifiée, contrairement à une variable d'état capturée dans un rendu React. Une lecture ponctuelle ne rend pas la variable qui reçoit la valeur réactive.
- Un signal peut être utilisé indépendamment d'un composant ou d'un framework. Vue, Angular et Solid proposent des mécanismes similaires, avec leurs propres implémentations.
- Les propriétés internes des objets et tableaux ne sont pas automatiquement réactives. Pour notifier le signal, remplacer généralement sa valeur par un nouvel objet ou tableau.
-->

---
layout: TheoryContentLayout
kicker: Signaux
title: Les dépendances réactives
---

<script setup>
import ReactiveDependenciesDiagram from './components/ReactiveDependenciesDiagram.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<ReactiveDependenciesDiagram>
<template #multiple>

```typescript twoslash
import { signal, computed } from "@preact/signals-core";

const quantity = signal(2);
const unitPrice = signal(25);

const total = computed(() => {
    return quantity.value * unitPrice.value;
});

console.log(total.value); // 50
quantity.value = 3;
console.log(total.value); // 75
```

</template>
<template #dynamic>

```typescript twoslash
import { signal, computed } from "@preact/signals-core";

const isDiscounted = signal(false);
const regularPrice = signal(50);
const discountPrice = signal(35);

const price = computed(() => {
    return isDiscounted.value
        ? discountPrice.value
        : regularPrice.value;
});
```

</template>
</ReactiveDependenciesDiagram>

<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/core/README.md#computedfn" label="computed" />

<!--
- computed crée une valeur dérivée réactive. Les lectures effectuées pendant son calcul identifient automatiquement ses dépendances et forment un graphe.
- Seules les lectures réellement exécutées sont suivies : une condition peut faire évoluer les dépendances lors d'une réévaluation. Une lecture hors contexte réactif ne crée pas automatiquement d'abonnement.
- Contrairement au tableau de dépendances de useEffect, les dépendances sont découvertes par les lectures du calcul. Ce suivi n'élimine pas les dépendances circulaires ni les effets mal conçus.
- Les valeurs dérivées de Preact Signals sont évaluées à la demande : une invalidation ne provoque pas nécessairement un recalcul immédiat sans consommateur. Dans l'illustration, le consommateur observe la valeur dérivée.
-->

---
layout: TheoryContentLayout
kicker: Signaux
title: Les signaux dans React
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import SignalReactDiagram from './components/SignalReactDiagram.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<IllustrationCodeSwitch class="signals-slide">
<template #illustration>
<SignalReactDiagram />
</template>
<template #code>

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { signal } from "@preact/signals-react";

const quantity = signal(1);

function QuantitySelector() {
    function increment() {
        quantity.value++;
    }

    return (
        <div>
            <span>{quantity.value}</span>
            <button onClick={increment}>Add</button>
        </div>
    );
}
```

</template>
</IllustrationCodeSwitch>

<div class="signals-summary"><code>@preact/signals-react</code> fournit les primitives et l'adaptateur. <code>@preact/signals-react-transform</code> instrumente les composants.<br><code>{quantity.value}</code> lit la valeur au rendu. <code>{quantity}</code> peut actualiser directement le texte.</div>
<div class="chapter-documentation">
<TheDocumentation href="https://github.com/preactjs/signals/tree/main/packages/react" label="Signals React" />
<TheDocumentation href="https://github.com/preactjs/signals/tree/main/packages/react-transform" label="Transformateur" />
</div>

<!--
- Les signaux ne sont pas une primitive native de React. Le système réactif existe indépendamment du moteur de rendu et l'adaptateur relie les changements aux composants consommateurs.
- L'exemple suppose le transformateur configuré. Le cours et les exercices retiennent son mode « all » ; son intégration Vite et sa compatibilité seront vérifiées lors de la préparation de l'exercice 04. useSignals() permet une instrumentation manuelle.
- Dans <span>{quantity.value}</span>, le composant lit la valeur pendant son rendu. Dans <span>{quantity}</span>, l'adaptateur peut actualiser directement ce contenu textuel sans réexécuter le composant englobant pour cette modification. Cette optimisation concerne les usages compatibles, pas tous les attributs ou expressions JSX.
- Le cours privilégie .value pour distinguer le signal de sa valeur. Un composant peut être réexécuté pour d'autres raisons, notamment un rendu de son parent. Les contraintes générales du cycle de vie React restent applicables.
-->

---
layout: TheoryContentLayout
kicker: Signaux
title: Signaux et cycle de vie
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import SignalScopeDemo from './components/SignalScopeDemo.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<IllustrationCodeSwitch class="signals-slide">
<template #illustration>
<SignalScopeDemo />
</template>
<template #code>

::code-group
```tsx twoslash [Signal partagé]
// @jsx: react-jsx
// ---cut---
import { signal } from "@preact/signals-react";

const count = signal(0); // partagé entre les instances

function Counter() {
    return <button onClick={() => count.value++}>{count.value}</button>;
}
```
```tsx twoslash [Signal local]
// @jsx: react-jsx
// ---cut---
import { useSignal } from "@preact/signals-react";

function Counter() {
    const count = useSignal(0); // propre à cette instance

    return <button onClick={() => count.value++}>{count.value}</button>;
}
```
```tsx twoslash [À éviter]
// @jsx: react-jsx
// ---cut---
import { signal } from "@preact/signals-react";

function Counter() {
    const count = signal(0); // nouveau signal à chaque rendu

    return <button onClick={() => count.value++}>{count.value}</button>;
}
```
::

</template>
</IllustrationCodeSwitch>

<div class="signals-summary"><strong>Réactivité</strong> : notifier les consommateurs. <strong>Durée de vie</strong> : conserver la bonne instance.</div>
<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/react/README.md#hooks" label="Hooks Signals" />

<!--
- signal crée une nouvelle instance à chaque appel, dans un module ou une fonction ordinaire. Sa durée de vie dépend de la conservation de cette instance.
- Un signal déclaré dans un module peut être consommé par plusieurs composants. Le déclarer systématiquement à cet endroit introduirait des états partagés involontaires.
- useSignal conserve l'instance entre les rendus et l'associe au cycle de vie du composant. Chaque montage possède son propre signal. Ce hook respecte les règles générales des hooks.
- Appeler signal directement dans le corps du composant recrée le signal à chaque exécution et ne conserve donc pas l'état local entre les rendus. Choisir la portée selon la responsabilité de la donnée.
-->

---
layout: TheoryContentLayout
kicker: Signaux
title: Les valeurs dérivées
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import SignalComputedDiagram from './components/SignalComputedDiagram.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<IllustrationCodeSwitch class="signals-slide">
<template #illustration>
<SignalComputedDiagram />
</template>
<template #code>

```tsx twoslash
// @jsx: react-jsx
// ---cut---
import { useSignal, useComputed } from "@preact/signals-react";

function QuantitySelector() {
    const quantity = useSignal(1);
    const unitPrice = useSignal(25);
    const total = useComputed(() => quantity.value * unitPrice.value);

    return (
        <div>
            <p>Quantity: {quantity.value}</p>
            <p>Total: {total.value} €</p>
            <button onClick={() => quantity.value++}>Add</button>
        </div>
    );
}
```

</template>
</IllustrationCodeSwitch>

<div class="signals-summary"><code>computed(() =&gt; ...)</code> crée une valeur dérivée autonome. <code>useComputed(() =&gt; ...)</code> conserve son instance dans le composant.</div>
<div class="chapter-documentation">
<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/core/README.md#computedfn" label="computed" />
<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/react/README.md#hooks" label="Hooks Signals" />
</div>

<!--
- Une valeur calculée est en lecture seule et son calcul doit être exempt d'effets de bord : pas de requête HTTP, de modification d'un autre signal ou d'action applicative.
- Les dépendances sont les signaux effectivement lus pendant le calcul. Une valeur JavaScript ordinaire ne devient pas automatiquement réactive. L'évaluation peut être différée jusqu'à la consommation et le résultat reste mémorisé tant qu'une réévaluation n'est pas nécessaire.
- Une valeur dérivée peut être consommée par plusieurs composants ou d'autres valeurs dérivées, indépendamment du cycle de rendu.
- Comme pour l'état dérivé inutile vu précédemment, éviter de dupliquer une information calculable dans un état mutable. Avec les hooks natifs, un calcul simple peut être effectué directement pendant le rendu. computed n'est pas nécessaire pour chaque calcul trivial et ne correspond pas directement à useMemo.
-->

---
layout: TheoryContentLayout
kicker: Signaux
title: Les effets réactifs
---

<script setup>
import IllustrationCodeSwitch from '../../components/IllustrationCodeSwitch.vue'
import SignalEffectDemo from './components/SignalEffectDemo.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<IllustrationCodeSwitch class="signals-slide">
<template #illustration>
<SignalEffectDemo />
</template>
<template #code>

::code-group
```typescript twoslash [Autonome]
import { signal, effect } from "@preact/signals-react";

const quantity = signal(1);
const dispose = effect(() => {
    console.log(quantity.value); // 1, puis 2, puis 3
});

quantity.value = 2;
quantity.value = 3;
dispose();
quantity.value = 4; // aucun affichage
```
```tsx twoslash [Dans React]
// @jsx: react-jsx
// ---cut---
import { useSignal, useSignalEffect } from "@preact/signals-react";

function QuantitySelector() {
    const quantity = useSignal(1);

    useSignalEffect(() => {
        document.title = `Quantity: ${quantity.value}`;
    });

    return <button onClick={() => quantity.value++}>{quantity.value}</button>;
}
```
```typescript twoslash [Boucle réactive]
import { signal, effect } from "@preact/signals-react";

const count = signal(0);

effect(() => {
    count.value++; // lit et modifie sa propre dépendance
}); // Boucle réactive : ne pas exécuter
```
::

</template>
</IllustrationCodeSwitch>

<div class="signals-summary"><code>effect</code> retourne un disposer. <code>useSignalEffect</code> associe l'abonnement au composant. Les lectures synchrones de signaux déterminent les dépendances.</div>
<div class="chapter-documentation">
<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/core/README.md#effectfn" label="effect" />
<TheDocumentation href="https://github.com/preactjs/signals/blob/main/packages/react/README.md#hooks" label="Hooks Signals" />
</div>

<!--
- Un effet réalise un traitement en réaction aux signaux lus pendant son exécution. Il sert par exemple à synchroniser le stockage local, le titre du document ou une bibliothèque externe. Contrairement à computed, il ne produit pas une valeur dérivée.
- effect s'exécute immédiatement puis lors des modifications de ses dépendances. Son disposer détruit l'abonnement. Un effet autonome créé hors du composant ne disparaît pas automatiquement au démontage de celui-ci.
- Le callback peut lui-même retourner une fonction de cleanup pour libérer une ressource avant la prochaine exécution ou à la destruction. Cette fonction est distincte du disposer retourné par effect.
- useSignalEffect associe l'abonnement au cycle de vie du composant et suit automatiquement les lectures synchrones de signaux. Les lectures après await ne sont pas automatiquement suivies.
- Un effet qui lit et modifie sa propre dépendance peut créer un cycle. Le suivi automatique ne dispense pas de comprendre les dépendances ni de gérer les ressources.
- Une action utilisateur peut généralement être traitée par une fonction ordinaire. Réserver les effets aux synchronisations justifiées.
-->

---
layout: ExerciseLayout
kicker: Exercice 04
title: Panier réactif
duration: 25 à 30 min
durationLabel: Durée estimée
---

<script setup>
import CartPreview from './components/CartPreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid interactive-exercise-grid cart-exercise">
<section>

À partir du panier fourni :

- Augmenter ou diminuer la quantité de chaque produit, sans descendre sous 1.
- Retirer un produit du panier.
- Calculer automatiquement le montant total.
- Sauvegarder le panier dans le `localStorage` et le restaurer au rechargement.

Utiliser `@preact/signals-react` pour l'état, les valeurs dérivées et la synchronisation avec le stockage. Ne pas stocker le total comme un état indépendant ni utiliser un effet pour le recalculer.

</section>
<div>
<CartPreview />
<div class="interactive-exercise-link">
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo4" label="Lien exercice" />
</div>
</div>
</div>
