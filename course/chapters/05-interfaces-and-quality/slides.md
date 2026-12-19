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

<script setup>
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

Réaliser une interface pour créer et consulter des interventions. Chaque intervention comporte une **désignation**, une **durée estimée en minutes**, une **date prévue**, un ou plusieurs **techniciens** et une **description facultative**.

- Construire une interface cohérente avec Mantine et composer le formulaire à partir de ses composants.
- Organiser les valeurs et les actions dans une composable.
- Valider les données avec Zod et afficher les erreurs de saisie.
- Ajouter les interventions valides à une liste locale et les afficher.

Aucun backend ni store global n'est nécessaire.

<br />
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo9" label="Lien exercice" />

---
layout: TheoryContentLayout
kicker: Tests de bout en bout
title: Les tests de bout en bout
---

<script setup>
import TheDocumentation from '../../components/TheDocumentation.vue'
import playwrightLogo from './assets/playwright.svg'
import duplojsLogo from './assets/duplojs.svg'
</script>

<p>Un test E2E reproduit un <strong>parcours utilisateur</strong> pour vérifier le comportement observable de l'application.</p>

<div class="e2e-flow">
<strong>Scénario de test</strong><span>→</span><strong>Navigateur</strong><span>→</span><strong>Application</strong>
</div>
<p class="e2e-flow__caption">Le navigateur exécute les actions et vérifie les résultats dans l'interface.</p>

<div class="e2e-tools">
<section>
<h2><img :src="playwrightLogo" alt="" /> Playwright</h2>
<p>Automatise le navigateur, interagit avec l'interface et vérifie ses comportements.</p>
<TheDocumentation href="https://playwright.dev/docs/intro" label="Playwright" />
</section>
<section>
<h2><img :src="duplojsLogo" alt="" /> DuploJS Playwright</h2>
<p>Une surcouche de Playwright pour organiser les pages et composants et utiliser des actions et assertions typées.</p>
<TheDocumentation href="https://playwright.duplojs.dev/fr/" label="DuploJS Playwright" />
</section>
</div>

<!--
- Un test E2E vérifie le comportement observable de l'application, sans remplacer les tests unitaires.
- Playwright prend en charge plusieurs navigateurs.
- Les tests E2E sont généralement plus coûteux à exécuter et à maintenir que les tests unitaires.
-->

---
layout: TheoryContentLayout
kicker: Tests de bout en bout
title: Cibler les éléments de l'interface
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<p>Un <strong>Locator</strong> décrit comment retrouver un ou plusieurs éléments de la page.</p>

<div class="e2e-locators">
<CodeWindow filename="Extrait HTML">

```html
<form data-testid="category-form">
  <label for="designation">Designation</label>
  <input id="designation" />
  <button type="submit">Create</button>
</form>
<ul data-testid="category-list">
  <li>Maintenance</li>
</ul>
```

</CodeWindow>
<CodeWindow filename="Locators">

```ts
const form = page.getByTestId("category-form");
form.locator("#designation");
form.getByLabel("Designation");
form.getByRole("button", { name: "Create" });
page.getByText("Maintenance");
```

</CodeWindow>
</div>

<p class="e2e-locators-caption">CSS · label associé · rôle et nom accessible · texte · identifiant de test</p>
<br />
<TheDocumentation href="https://playwright.dev/docs/locators" label="Documentation Locators" />

<!--
- Un Locator décrit une sélection, pas une référence figée au DOM. La sélection est réévaluée à chaque utilisation.
- Composer les locators permet de restreindre la recherche à une zone. Certaines opérations exigent un élément unique.
- Privilégier les sélecteurs sémantiques et les identifiants de test stables aux sélecteurs dépendants de la structure interne du DOM.
-->

---
layout: TheoryContentLayout
kicker: Tests de bout en bout
title: Écrire un test avec Playwright
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import CategoriesPreview from './components/CategoriesPreview.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="e2e-scenario">
<div>
<CodeWindow filename="specs/categories.spec.ts">

```ts twoslash
import { test, expect } from "playwright/test";

test("create a category", async ({ page }) => {
  await page.goto("http://localhost:3000/categories");
  const form = page.getByTestId("category-form");

  await form.getByLabel("Designation").fill("Maintenance");
  await form.getByRole("button", { name: "Create" }).click();
  await expect(page.getByTestId("category-list"))
    .toContainText("Maintenance");
});
```

</CodeWindow>
<p class="e2e-scenario-caption"><strong>test</strong> déclare le scénario · <strong>goto</strong> navigue<br /><strong>fill / click</strong> agissent · <strong>expect</strong> vérifie</p>
<br />
<TheDocumentation href="https://playwright.dev/docs/writing-tests" label="Documentation Playwright" />
</div>
<CategoriesPreview />
</div>

<!--
- La fixture `page` pilote une page du navigateur. Par défaut, chaque test dispose d'un contexte navigateur isolé.
- Les actions attendent que leurs conditions d'exécution soient satisfaites. Les assertions web attendent l'état attendu dans la limite du timeout.
- Le type `Locator` ne garantit pas que toutes les actions conviennent à l'élément ciblé.
- Répéter les locators dans de nombreux scénarios augmente le coût de maintenance.
- Documentation : https://playwright.dev/docs/auto-waiting et https://playwright.dev/docs/test-assertions
-->

---
layout: TheoryContentLayout
kicker: Tests de bout en bout
title: Structurer les tests
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
</script>

<div class="e2e-architecture">
<div class="e2e-architecture__explanation">
<p><strong>Website</strong> : site et contexte de navigation</p>
<p><strong>Page</strong> : page navigable</p>
<p><strong>Component</strong> : zone de l'interface</p>
<p><strong>Spec</strong> : scénario de test</p>
<div class="e2e-architecture__tree">tests/<br />├─ testClient.ts<br />├─ components/categoryForm.ts<br />├─ pages/categoriesPage.ts<br />└─ specs/categories.spec.ts</div>
<p>Les locators sont associés à des noms utilisés dans les scénarios.</p>
</div>
<div class="e2e-architecture__code">

<CodeWindow filename="components/categoryForm.ts">

```ts twoslash
import { createComponent } from "@duplojs/playwright";

export const categoryForm = createComponent("categoryForm", {
  getMainElement: ({ body }) => body.getByTestId("category-form"),
  getElements: ({ mainElement }) => ({
    designation: mainElement.getByLabel("Designation"),
    submit: mainElement.getByRole("button", { name: "Create" }),
  }),
});
```

</CodeWindow>
<CodeWindow filename="pages/categoriesPage.ts">

```ts twoslash
// @filename: components/categoryForm.ts
import { createComponent } from "@duplojs/playwright";

export const categoryForm = createComponent("categoryForm", {
	getMainElement: ({ body }) => body.getByTestId("category-form"),
	getElements: ({ mainElement }) => ({
		designation: mainElement.getByLabel("Designation"),
		submit: mainElement.getByRole("button", { name: "Create" }),
	}),
});
// @filename: pages/categoriesPage.ts
// ---cut---
import { createPage } from "@duplojs/playwright";
import { categoryForm } from "../components/categoryForm";

export const categoriesPage = createPage("categories", {
	makePath: () => "/categories",
	getMainElement: ({ body }) => body.getByTestId("categories-page"),
	getElements: ({ mainElement }) => ({
		list: mainElement.getByTestId("category-list"),
	}),
	components: [categoryForm],
});
```

</CodeWindow>
</div>
</div>

<!--
- Les locators peuvent être réutilisés dans plusieurs scénarios. Une modification de l'interface peut être répercutée dans la déclaration concernée.
- Les pages et composants peuvent aussi exposer des méthodes réutilisables avec `getMethods`.
-->

---
layout: TheoryContentLayout
kicker: Tests de bout en bout
title: Écrire un test
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import CategoriesPreview from './components/CategoriesPreview.vue'
</script>

<div class="e2e-scenario">
<div>
<CodeWindow filename="specs/categories.spec.ts">

```ts twoslash
// @filename: components/categoryForm.ts
import { createComponent } from "@duplojs/playwright";

export const categoryForm = createComponent("categoryForm", {
	getMainElement: ({ body }) => body.getByTestId("category-form"),
	getElements: ({ mainElement }) => ({
		designation: mainElement.getByLabel("Designation"),
		submit: mainElement.getByRole("button", { name: "Create" }),
	}),
});
// @filename: pages/categoriesPage.ts
import { createPage } from "@duplojs/playwright";
import { categoryForm } from "../components/categoryForm";

export const categoriesPage = createPage("categories", {
	makePath: () => "/categories",
	getMainElement: ({ body }) => body.getByTestId("categories-page"),
	getElements: ({ mainElement }) => ({
		list: mainElement.getByTestId("category-list"),
	}),
	components: [categoryForm],
});
// @filename: testClient.ts
import { createWebsite, type Website } from "@duplojs/playwright";
import { test } from "playwright/test";

interface TestFixtures {
	website: Website;
}

export const testClient = test.extend<TestFixtures>({
	async website({ page, context }, use) {
		const website = createWebsite({
			playwrightPage: page,
			playwrightBrowserContext: context,
			envConfig: {
				baseUrl: "http://localhost:3000",
			},
		});

		await use(website);
	},
});
// @filename: specs/categories.spec.ts
// ---cut---
import { Actions, Assertions } from "@duplojs/playwright";
import { categoriesPage } from "../pages/categoriesPage";
import { testClient } from "../testClient";

testClient("create a category", async({ website }) => {
	const page = await website.iNavigateTo(categoriesPage);
	const form = await page.iWantToSeeComponent("categoryForm");

	await Actions.fill(form, "designation", "Maintenance");
	await Actions.click(form, "submit");
	await Assertions.toContainText(page, "list", "Maintenance");
});
```

</CodeWindow>
</div>
<CategoriesPreview />
</div>

<!--
- Une action manipule l'interface. Une assertion vérifie un résultat attendu.
- Chaque scénario doit être indépendant des autres.
- Éviter les délais arbitraires avec `waitForTimeout`. Les assertions Playwright attendent l'état attendu dans les limites du timeout configuré.
- Documentation : https://playwright.dev/docs/test-assertions et https://playwright.duplojs.dev/fr/
-->

---
layout: ExerciseLayout
kicker: Exercice 10
title: Tester une application
duration: 30 minutes
durationLabel: Durée estimée
---

<script setup>
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

Une application de gestion d'articles fonctionnelle est fournie.

- Structurer et écrire des tests de bout en bout avec Playwright et `@duplojs/playwright`.
- Choisir parmi les parcours : rechercher et parcourir les articles, consulter un article, créer un article.
- Envisager les cas nominaux et les cas limites, et réaliser autant de scénarios que possible.

<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo10" label="Lien exercice" />

---
layout: StaticCodeExampleLayout
kicker: Pour aller plus loin
title: Ressources et liens
---

<script setup>
import CourseResources from './components/CourseResources.vue'
</script>

<CourseResources />

---
layout: QuestionLayout
kicker: Conclusion
title: Fin du cours
subtitle: Merci pour votre attention !
---
