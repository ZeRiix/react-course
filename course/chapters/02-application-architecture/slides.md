---
layout: SectionTransitionLayout
kicker: Chapitre
part: "03"
title: Architecture applicative
subtitle: Structurer une application et organiser ses responsabilités.
variant: dark
---

---
layout: TheoryContentLayout
kicker: Architecture applicative
title: Séparer les responsabilités
---

<script setup>
import ResponsibilityComparison from './components/ResponsibilityComparison.vue'
</script>

<ResponsibilityComparison />

<!--
- L'architecture organise la complexité sans nécessairement modifier le comportement.
- Une composable principale peut coordonner plusieurs composables lorsque la complexité le justifie.
- Un composant peut conserver une logique locale propre à son comportement visuel.
- Éviter les abstractions qui ne séparent aucune responsabilité réelle.
-->

---
layout: TheoryContentLayout
kicker: Organisation
title: Organiser une application par domaine
---

<script setup>
import ApplicationTree from './components/ApplicationTree.vue'
</script>

<ApplicationTree />

<!--
- Placer une ressource au plus près de son usage. La remonter lorsque plusieurs pages ou domaines ont réellement besoin de la partager.
- Ne pas créer systématiquement tous les dossiers possibles.
- Cette organisation est une convention architecturale du cours, indépendante de React.
- Une ressource générique ne doit pas dépendre de l'implémentation d'une page particulière.
-->

---
layout: TheoryContentLayout
kicker: Composables
title: Extraire la logique d'un composant
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="architecture-code-intro">Une <strong>composable</strong> utilisant des hooks est un <strong>custom hook</strong> : elle expose les données et actions nécessaires à la page.</div>

<div class="course-code-compare-grid architecture-code">
<CodeWindow filename="composables/usePage.ts">

```ts
import { useSignal, useComputed } from "@preact/signals-react";
import { products } from "../products";

export function usePage() {
    const availableOnly = useSignal(false);

    const visibleProducts = useComputed(() => {
        if (!availableOnly.value) {
            return products;
        }

        return products.filter(
            product => product.isAvailable,
        );
    });

    function toggleAvailability() {
        availableOnly.value = !availableOnly.value;
    }

    return {
        availableOnly, visibleProducts, toggleAvailability,
    };
}
```

</CodeWindow>
<CodeWindow filename="ThePage.tsx">

```tsx
import { usePage } from "./composables/usePage";
import { ProductCard } from "./components/ProductCard";

export function ThePage() {
    const page = usePage();

    return (
        <main>
            <button
                aria-pressed={page.availableOnly.value}
                onClick={page.toggleAvailability}
            >
                Available only
            </button>

            {page.visibleProducts.value.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </main>
    );
}
```

</CodeWindow>
</div>

<div class="architecture-code-footer">
<span>La page consomme ces ressources et compose l'interface.</span>
<TheDocumentation href="https://react.dev/learn/reusing-logic-with-custom-hooks" label="Custom Hooks" />
</div>

<!--
- Une composable peut appeler d'autres composables.
- Extraire un hook ne change pas son cycle de vie : le corps du custom hook est réexécuté lors du rendu du composant.
- Le préfixe `use` et les règles des hooks s'appliquent aux composables qui utilisent des hooks.
- Deux appels indépendants ne partagent pas automatiquement leurs états locaux.
-->

---
layout: TheoryContentLayout
kicker: Signals
title: Maîtriser les mises à jour réactives
---

<div class="course-code-compare-grid architecture-code architecture-reactive">
<div>
<h2>Regrouper les mises à jour</h2>
<CodeWindow filename="Réinitialiser les filtres">

```ts
import { signal, effect, batch } from "@preact/signals-react";

const search = signal("keyboard");
const availableOnly = signal(true);

effect(() => {
    console.log(search.value, availableOnly.value);
});

batch(() => {
    search.value = "";
    availableOnly.value = false;
});
```

</CodeWindow>
<p><code>effect</code> réagit aux changements des signaux lus. Avec <code>batch</code>, il attend la fin de la fonction pour réagir aux modifications.</p>
<p>Après l'exécution initiale de l'effet :</p>
<p><strong>Sans batch</strong> : <code>"", true</code> puis <code>"", false</code><br><strong>Avec batch</strong> : <code>"", false</code></p>
</div>
<div>
<h2>Lire sans s'abonner</h2>
<CodeWindow filename="peek">

```ts
effect(() => {
    console.log(
        search.value,
        availableOnly.peek(),
    );
});
```

</CodeWindow>
<CodeWindow filename="untracked">

```ts
import { untracked } from "@preact/signals-react";

effect(() => {
    console.log(
        search.value,
        untracked(() => availableOnly.value),
    );
});
```

</CodeWindow>
<p>Dans les deux cas, <code>search</code> relance l'effet. Une modification isolée de <code>availableOnly</code> ne le relance pas.</p>
</div>
</div>

<div class="architecture-code-footer"><span></span><TheDocumentation href="https://preactjs.com/guide/v10/signals/" label="Preact Signals" /></div>

<!--
Tips :
- `batch` convient aux actions qui modifient plusieurs états liés.
- `peek` convient à une lecture ponctuelle. `untracked` peut encadrer plusieurs lectures ou un appel de fonction.

Attention :
- Les nouvelles valeurs sont accessibles pendant le `batch`. Il ne s'agit pas d'une transaction avec rollback.
- `batch` ne garantit pas un nombre précis de rendus React.
- Une lecture non suivie ne doit pas masquer une dépendance nécessaire au comportement attendu.
-->

---
layout: ExerciseLayout
kicker: Exercice 05
title: Restructurer une application
duration: 20 à 25 min
durationLabel: Durée estimée
---

<script setup>
import CatalogExercisePreview from './components/CatalogExercisePreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid architecture-exercise">
<section>

Le catalogue fourni est fonctionnel, mais son implémentation est principalement regroupée dans un composant. Restructurer l'application sans modifier son comportement ni son apparence.

- Organiser l'application par domaine fonctionnel et par page, en gardant les ressources au plus près de leur usage.
- Extraire la logique applicative dans une composable `usePage` et, si pertinent, les composants de présentation propres à la page.
- Utiliser les signaux pour les états réactifs et les valeurs dérivées.
- Regrouper les modifications liées lorsque c'est pertinent.

</section>
<div>
<CatalogExercisePreview />
<div class="architecture-exercise__link">
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo5" label="Lien exercice" />
</div>
</div>
</div>
