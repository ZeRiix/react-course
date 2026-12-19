---
layout: SectionTransitionLayout
kicker: Chapitre
part: "06"
title: Interfaces et qualité applicative
subtitle: Bibliothèques de composants, formulaires et tests de bout en bout.
variant: dark
---

---
layout: TheoryContentLayout
kicker: Interfaces
title: Les bibliothèques de composants
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
import mantineLogo from './assets/mantine.svg'
import shadcnLogo from './assets/shadcn.svg'
</script>

<div class="component-approaches">
<section>
<div class="component-approaches__heading">
<img :src="mantineLogo" alt="" />
<h2>Mantine</h2>
</div>
<p>Une bibliothèque distribuée sous forme de packages.</p>
<div class="component-approaches__flow">
<span>Package npm</span><b>→</b><span>Import</span><b>→</b><strong>Utilisation</strong>
</div>
<p class="component-approaches__ownership">Le composant reste dans la <strong>dépendance</strong>.</p>
<ul>
<li>Composants importables, API et thème communs</li>
<li>Personnalisation par les interfaces fournies</li>
<li>Maintenance principalement assurée par la bibliothèque</li>
</ul>
<TheDocumentation href="https://mantine.dev/" label="Mantine" />
</section>
<section>
<div class="component-approaches__heading">
<img :src="shadcnLogo" alt="" />
<h2>shadcn/ui</h2>
</div>
<p>Un système de distribution de code source.</p>
<div class="component-approaches__flow">
<span>Registry</span><b>→</b><span>CLI</span><b>→</b><strong>Composant local</strong><b>→</b><span>Utilisation</span>
</div>
<p class="component-approaches__ownership">Le composant appartient au <strong>projet</strong>.</p>
<ul>
<li>Composants choisis et intégrés au projet</li>
<li>Code source directement modifiable</li>
<li>Maintenance du code intégré à la charge du développeur</li>
</ul>
<TheDocumentation href="https://ui.shadcn.com/" label="shadcn/ui" />
</section>
</div>

<!--
- Mantine facilite la construction rapide d'interfaces cohérentes.
- shadcn/ui peut servir de base à un design system. Il s'appuie sur des composants accessibles et Tailwind CSS.
- La distribution du code source implique une responsabilité supplémentaire de maintenance.
- Le poids des dépendances installées ne correspond pas nécessairement à celui du bundle final.
-->

---
layout: TheoryContentLayout
kicker: Interfaces
title: Utiliser Mantine
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import MantinePreview from './components/MantinePreview.vue'
</script>

<div class="mantine-setup">
<div class="mantine-setup__code">

```bash
pnpm add @mantine/core @mantine/hooks
```

<CodeWindow filename="src/main.tsx">

```tsx twoslash
// @jsx: react-jsx
// @filename: styles.d.ts
declare module "*.css";
// @filename: main.tsx
// ---cut---
import "@mantine/core/styles.css";
import { createRoot } from "react-dom/client";
import { Button, createTheme, MantineProvider }
    from "@mantine/core";

const theme = createTheme({ primaryColor: "blue" });

createRoot(document.getElementById("root")!).render(
    <MantineProvider theme={theme}>
        <Button>Enregistrer</Button>
    </MantineProvider>,
);
```

</CodeWindow>
<TheDocumentation href="https://mantine.dev/getting-started/" label="Documentation Mantine" />
</div>
<div class="mantine-setup__preview">
<strong>Aperçu des composants</strong>
<MantinePreview />
</div>
</div>

<!--
- `MantineProvider` partage notamment la configuration du thème.
- Les composants proposent des props typées et des interfaces de personnalisation.
- `Stack`, `Group`, `Grid` et `SimpleGrid` facilitent la mise en page.
- Des packages complémentaires sont disponibles selon les besoins de l'application.
-->

---
layout: TheoryContentLayout
kicker: Formulaires
title: Construire un formulaire
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import InterventionPreview from './components/InterventionPreview.vue'
</script>

<div class="intervention-slide">
<div>
<CodeWindow filename="InterventionForm.tsx · extrait">

```tsx
<form noValidate onSubmit={page.submit}>
  <Stack gap="xs">
    <TextInput label="Désignation"
      value={page.designation.value}
      onChange={(event) => {
        page.designation.value = event.currentTarget.value;
      }} />
    <SimpleGrid cols={2} spacing="xs">
      <NumberInput label="Durée (min)"
        value={page.duration.value}
        onChange={(value) => { page.duration.value = value; }} />
      <DatePickerInput label="Date prévue"
        value={page.plannedDate.value}
        onChange={(value) => { page.plannedDate.value = value; }} />
    </SimpleGrid>
    <MultiSelect label="Techniciens" data={technicianOptions}
      value={page.technicians.value}
      onChange={(value) => { page.technicians.value = value; }} />
    <Button type="submit" size="xs">Créer</Button>
  </Stack>
</form>
```

</CodeWindow>
<p class="intervention-slide__caption"><code>usePage</code> : <code>string</code>, <code>number | string</code>, <code>string | null</code>, <code>string[]</code></p>
</div>
<InterventionPreview />
</div>

<!--
- Mantine fournit les composants d'interface sans imposer de mécanisme de gestion d'état.
- Les types des valeurs saisies ne correspondent pas nécessairement aux types attendus par le métier.
- L'élément `form` préserve les comportements natifs de soumission.
- Installer `@mantine/dates` et `dayjs`, puis charger `@mantine/dates/styles.css` après les styles de `@mantine/core`.
-->

---
layout: TheoryContentLayout
kicker: Formulaires
title: Valider et soumettre un formulaire
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
import InterventionPreview from './components/InterventionPreview.vue'
</script>

<div class="intervention-slide intervention-slide--validation">
<div>
<CodeWindow filename="usePage.ts · extraits">

```ts
const interventionSchema = z.object({
  designation: z.string().trim().min(3).max(80),
  duration: z.number().int().positive(),
  plannedDate: z.iso.date(),
  technicians: z.array(z.string()).min(1),
});

function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const result = interventionSchema.safeParse({
    designation: designation.value,
    duration: duration.value,
    plannedDate: plannedDate.value,
    technicians: technicians.value,
  });

  if (!result.success) {
    errors.value = z.flattenError(result.error).fieldErrors;
    return;
  }
  errors.value = {};
  interventions.value = [...interventions.value, result.data];
}
```

</CodeWindow>
<p class="intervention-slide__caption">Chaque champ reçoit son message avec <code>error={page.errors.value.designation?.[0]}</code>.</p>
<TheDocumentation href="https://zod.dev/" label="Documentation Zod" />
</div>
<InterventionPreview />
</div>

<!--
- Un parseur peut valider, normaliser et transformer les données.
- `safeParse` retourne un résultat discriminé : `data` est disponible en cas de succès, `error` en cas d'échec.
- La validation front-end ne remplace jamais la validation back-end.
- `noValidate` laisse Zod traiter la soumission sans blocage par la validation native du navigateur.
-->

---
layout: ExerciseLayout
kicker: Exercice 09
title: Créer une interface de gestion d'interventions
duration: 30 minutes
durationLabel: Durée estimée
---

Réaliser une interface pour créer et consulter des interventions. Chaque intervention comporte une **désignation**, une **durée estimée en minutes**, une **date prévue**, un ou plusieurs **techniciens** et une **description facultative**.

- Construire une interface cohérente avec Mantine et composer le formulaire à partir de ses composants.
- Organiser les valeurs et les actions dans une composable.
- Valider les données avec Zod et afficher les erreurs de saisie.
- Ajouter les interventions valides à une liste locale et les afficher.

Aucun backend ni store global n'est nécessaire.
