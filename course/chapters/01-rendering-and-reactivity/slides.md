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
