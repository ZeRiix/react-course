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
- Créé chez Facebook et publié en open source en 2013, React est une bibliothèque de construction d'interfaces.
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
      <strong>Interfaces et formulaires</strong>
      <small>Composer des interfaces et gérer les saisies utilisateur.</small>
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
Le navigateur construit en mémoire le DOM, une représentation vivante du document sous forme d'arbre. Les balises deviennent des nœuds éléments et leur contenu peut devenir des nœuds textuels.

Les API DOM permettent à JavaScript de lire et modifier cet arbre sans modifier le fichier HTML initial. Le DOM décrit la structure du document ; CSS détermine sa présentation visuelle.

[MDN — Introduction au DOM](https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction)
-->

---
layout: TheoryContentLayout
kicker: Construction d'une interface
title: Impératif et déclaratif
variant: dark
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import './assets/chapter.css'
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

<!--
L'approche impérative décrit les opérations à effectuer sur le DOM ; l'approche déclarative décrit la structure souhaitée à partir des données. Dans les deux cas, la liste est construite à partir du tableau de produits.

En TSX, `map` transforme chaque produit en élément. La `key` aide React à identifier chaque élément de la liste. `createRoot` crée une racine dans le conteneur HTML et `render` y affiche l'application. Les assertions `!` supposent que les éléments ciblés existent dans le HTML.

La construction dépend des données, mais ces exemples ne réagissent pas encore à leur modification. La programmation déclarative ne se limite pas à React ; les approches impérative et déclarative peuvent coexister dans une application.
-->
