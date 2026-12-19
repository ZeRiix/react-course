---
layout: ReactCoverLayout
kicker: Développement web
title: React
subtitle: Concevoir des applications web réactives et maintenables
eyebrow: React & TypeScript
footerNote: Architecture, composition et réactivité
institution: ESGI
trainer: William FLORENTIN
---

<!--
**Tips:**
- React est une bibliothèque de construction d'interfaces par composition de composants.
- Créé chez Facebook, il est publié en open source en 2013.
- Les hooks apparaissent en 2019 avec React 16.8.
-->

---
layout: QrLinkLayout
kicker: Évaluation initiale
title: Test de positionnement
caption: Questionnaire individuel non noté.
qr:
url:
---

---
layout: SummaryLayout
kicker: Parcours
title: Programme du cours
intro: Des premiers composants à une application structurée.
---

<ol class="course-toc-list w-85/100 origin-top-left scale-115">
  <li>
    <span class="course-toc-list__number">01</span>
    <div>
      <strong>Introduction</strong>
      <small>DOM, JSX, composition et premiers composants.</small>
    </div>
  </li>
  <li>
    <span class="course-toc-list__number">02</span>
    <div>
      <strong>Rendu, cycle de vie et réactivité</strong>
      <small>Comprendre et maîtriser l'évolution d'une interface.</small>
    </div>
  </li>
  <li>
    <span class="course-toc-list__number">03</span>
    <div>
      <strong>Architecture applicative</strong>
      <small>Structurer une application et séparer les responsabilités.</small>
    </div>
  </li>
  <li>
    <span class="course-toc-list__number">04</span>
    <div>
      <strong>Navigation</strong>
      <small>Organiser les pages et les déplacements dans l'application.</small>
    </div>
  </li>
  <li>
    <span class="course-toc-list__number">05</span>
    <div>
      <strong>Gestion des données et des états partagés</strong>
      <small>Communiquer avec des services externes et partager les données.</small>
    </div>
  </li>
  <li>
    <span class="course-toc-list__number">06</span>
    <div>
      <strong>Interfaces et qualité applicative</strong>
      <small>Composer des interfaces, gérer les formulaires et tester l’application.</small>
    </div>
  </li>
</ol>

---
layout: SectionTransitionLayout
kicker: Chapitre
part: "01"
title: Introduction
subtitle: Du DOM aux premiers composants.
variant: dark
---

---
layout: TheoryContentLayout
kicker: Rappel
title: Le DOM
---

<script setup>
import DomDiagram from './components/DomDiagram.vue'
</script>

<DomDiagram>

```html
<main>
    <h2>Hello</h2>
    <p>Welcome</p>
</main>
```

</DomDiagram>

<!--
- [Documentation MDN sur le DOM](https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction)
-->

---
layout: TheoryContentLayout
kicker: Construction d'une interface
title: Impératif et déclaratif
variant: dark
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
</script>

<div class="course-code-compare-grid intro-compare">
<section>
<h2>Impératif</h2>
<p>Décrire les opérations.</p>
<CodeWindow filename="index.html">

```html
<ul id="products"></ul>

<script type="module" src="/src/main.ts"></script>
```

</CodeWindow>
<CodeWindow filename="main.ts">

```typescript
const products = [
    { id: 1, name: "Keyboard" },
    { id: 2, name: "Monitor" },
    { id: 3, name: "Mouse" },
];

const list = document
    .querySelector<HTMLUListElement>("#products")!;

for (const product of products) {
    const item = document.createElement("li");

    item.textContent = product.name;

    list.append(item);
}
```

</CodeWindow>
</section>
<section>
<h2>Déclaratif</h2>
<p>Décrire le résultat.</p>
<CodeWindow filename="index.html">

```html
<div id="root"></div>

<script type="module" src="/src/main.tsx"></script>
```

</CodeWindow>
<CodeWindow filename="main.tsx">

```tsx
import { createRoot } from "react-dom/client";

const products = [
    { id: 1, name: "Keyboard" },
    { id: 2, name: "Monitor" },
    { id: 3, name: "Mouse" },
];

function App() {
    return (
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name}
                </li>
            ))}
        </ul>
    );
}

createRoot(document.getElementById("root")!)
    .render(<App />);
```

</CodeWindow>
</section>
</div>

---
layout: TheoryContentLayout
kicker: JSX
title: Du JSX au rendu
---

<script setup>
import JsxRenderFlow from './components/JsxRenderFlow.vue'
</script>

<JsxRenderFlow>
<template #source>

```tsx
const element = (
    <h2 className="title">
        Hello
    </h2>
);
```

</template>
<template #transformed>

```typescript
const element = jsx("h2", {
    className: "title",
    children: "Hello",
});
```

</template>
<template #element>

```javascript
{
    type: "h2",
    props: {
        className: "title",
        children: "Hello",
    },
    key: null,
}
```

</template>
<template #dom>

```html
<h2 class="title">Hello</h2>
```

</template>
</JsxRenderFlow>

<!--
**Tips:**
- JSX est une extension syntaxique pour décrire des éléments dans du JavaScript. TSX permet de l'utiliser avec TypeScript.
- Le runtime JSX moderne transforme JSX en appels à `jsx` ou `jsxs`.
- React DOM manipule des nœuds DOM sans nécessairement produire de chaîne HTML intermédiaire.
-->

---
layout: TheoryContentLayout
kicker: Composition
title: La conception en composants
---

<script setup>
import ComponentDecomposition from './components/ComponentDecomposition.vue'
</script>

<ComponentDecomposition />

<!--
Une même interface peut être découpée de plusieurs façons pertinentes selon les responsabilités et les besoins de réutilisation.
-->

---
layout: StaticCodeExampleLayout
kicker: Composants
title: Écrire un composant
class: intro-component-example
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
</script>

<CodeWindow filename="App.tsx">

```tsx
interface ProductCardProps {
    name: string;
    price: number;
}

function ProductCard(props: ProductCardProps) {
    return (
        <article>
            <h2>{props.name}</h2>

            <p>{props.price} €</p>
        </article>
    );
}

function App() {
    return (
        <main>
            <ProductCard name="Keyboard" price={49} />
            <ProductCard name="Monitor" price={199} />
        </main>
    );
}
```

</CodeWindow>

::note::

- `ProductCardProps` définit le contrat des propriétés.
- `ProductCard` est une fonction nommée en PascalCase ; elle reçoit les propriétés dans `props`.
- Le JSX retourné décrit l'interface.
- `App` compose deux composants `ProductCard`.
- `name="Keyboard"` transmet une chaîne ; `price={49}` transmet une expression JavaScript.

<!--
- Les props sont des entrées en lecture seule.
- Une prop peut recevoir toute valeur JavaScript compatible avec son contrat, y compris un objet ou une fonction.
- [Documentation React : transmettre des props à un composant](https://react.dev/learn/passing-props-to-a-component)
-->

---
layout: TheoryContentLayout
kicker: Environnement de développement
title: Initialiser un projet
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="intro-vite">
<section class="intro-vite__setup">

## Initialisation

```bash
pnpm create vite
```

Choisir **React** puis **TypeScript**.

## Configuration Vite

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
});
```

<TheDocumentation href="https://vite.dev/guide/" label="Documentation Vite" />

</section>
<section class="intro-vite__files">

## Repères dans le projet

```text
src/
  main.tsx
  App.tsx
  index.css
index.html
vite.config.ts
```

- `main.tsx` : point d'entrée React.
- `App.tsx` : composant principal.
- `index.css` : styles globaux.
- `index.html` : page chargée par le navigateur.
- `vite.config.ts` : configuration de Vite.

</section>
</div>

<!--
- `create-vite` génère le projet. Un projet Vite peut aussi être configuré manuellement.
- `defineConfig` facilite la configuration grâce à l'autocomplétion permis par le typage.
-->

---
layout: ExerciseLayout
kicker: Exercice 01
title: Catalogue de produits
duration: 20 à 30 min
durationLabel: Durée estimée
class: intro-exercise
---

<script setup>
import CatalogPreview from './components/CatalogPreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid">
<section>

Construire une page avec :

- Un header, une liste de produits et un footer.
- Un composant `ProductCard` réutilisable avec des props typées.
- Le nom et le prix de chaque produit, à partir de la collection `src/products.ts`.

</section>
<CatalogPreview />
</div>

<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo1" label="Lien exercice" />
