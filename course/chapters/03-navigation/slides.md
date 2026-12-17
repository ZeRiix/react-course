---
layout: SectionTransitionLayout
kicker: Chapitre
part: "04"
title: Navigation
subtitle: Configurer les routes et naviguer entre les pages d'une application.
variant: dark
---

---
layout: TheoryContentLayout
kicker: Navigation
title: De l'URL à la page
---

<div class="navigation-flow">
<section>
<h2>Adresse du navigateur</h2>
<p class="navigation-address"><code>/products</code></p>
<p>Le routeur recherche la route correspondante.</p>
</section>
<div class="navigation-arrow">→</div>
<section>
<h2>Correspondance</h2>
<table>
<thead><tr><th>Chemin</th><th>Composant</th></tr></thead>
<tbody>
<tr><td><code>/</code></td><td><code>HomePage</code></td></tr>
<tr class="navigation-selected"><td><code>/products</code></td><td><code>CatalogPage</code></td></tr>
<tr><td><code>/about</code></td><td><code>AboutPage</code></td></tr>
</tbody>
</table>
</section>
<div class="navigation-arrow">→</div>
<section>
<h2>Application</h2>
<div class="navigation-app">
<div>Header commun</div>
<div>CatalogPage<br><small>Page sélectionnée</small></div>
</div>
<p>Le header peut rester affiché pendant la navigation.</p>
</section>
</div>

<!--
- Le routeur associe une URL à une hiérarchie de composants.
- La navigation côté client change de page sans recharger intégralement le document HTML.
- L'historique du navigateur permet de revenir aux navigations précédentes.
- Avec des URL classiques, le serveur d'hébergement doit généralement rediriger les routes applicatives vers le document HTML d'entrée lors d'un accès direct.
-->

---
layout: TheoryContentLayout
kicker: TanStack Router
title: Définir les routes
---

<script setup>
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<div class="navigation-definition">
<div>
<pre class="navigation-tree">src/
├── router/
│   └── rootRoute.ts
└── domains/product/pages/
    └── catalog/
        ├── router.ts
        └── ThePage.tsx</pre>
<CodeWindow filename="src/router/rootRoute.ts">

```ts
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const rootRoute = createRootRoute({
    component: Outlet,
});
```

</CodeWindow>
<p><code>Outlet</code> accueille la route enfant. Un layout commun peut aussi contenir cet emplacement.</p>
</div>
<div>
<CodeWindow filename="domains/product/pages/catalog/router.ts">

```ts
import { createRoute }
    from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { ThePage } from "./ThePage";

export const catalogRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/products",
    component: ThePage,
});
```

</CodeWindow>
<p><code>getParentRoute</code> : parent · <code>path</code> : chemin · <code>component</code> : page</p>
<TheDocumentation href="https://tanstack.com/router/latest/docs/routing/code-based-routing" label="Code-based routing" />
</div>
</div>

<!--
- Les routes sont organisées hiérarchiquement. La route racine est le point de départ de cette hiérarchie, pas la page d'accueil.
- La route parente explicite permet notamment de propager les informations de typage.
- En code-based routing, le nom et l'emplacement des fichiers ne déterminent pas les URL.
-->

---
layout: TheoryContentLayout
kicker: TanStack Router
title: Configurer le routeur
---

<div class="navigation-configuration">
<div>
<CodeWindow filename="src/router/index.ts">

```ts
import { createRouter } from "@tanstack/react-router";
import { rootRoute } from "./rootRoute";
import { homeRoute }
    from "@/domains/home/pages/home/router";
import { catalogRoute }
    from "@/domains/product/pages/catalog/router";

const routeTree = rootRoute.addChildren([
    homeRoute,
    catalogRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}
```

</CodeWindow>
</div>
<div>
<CodeWindow filename="src/main.tsx">

```tsx
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";

createRoot(document.getElementById("root")!)
    .render(<RouterProvider router={router} />);
```

</CodeWindow>

```ts twoslash
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
const rootRoute = createRootRoute();
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/" });
const catalogRoute = createRoute({ getParentRoute: () => rootRoute, path: "/products" });
const router = createRouter({ routeTree: rootRoute.addChildren([homeRoute, catalogRoute]) });
// ---cut---
type Paths = keyof typeof router.routesByPath;
//   ^?
```

<p class="navigation-steps"><strong>1.</strong> Assembler les routes<br><strong>2.</strong> Créer le routeur<br><strong>3.</strong> Enregistrer son type</p>
<p>La déclaration de module enrichit <code>Register</code> pour typer les fonctionnalités de navigation. <code>RouterProvider</code> affiche les pages à la racine.</p>
<TheDocumentation href="https://tanstack.com/router/latest/docs/guide/type-safety" label="Type safety" />
</div>
</div>

<!--
- Les routes sont assemblées avant la création du routeur.
- L'enregistrement de `Register` propage les types de la configuration aux composants et hooks publics de TanStack Router.
- Instancier le routeur en dehors du cycle de rendu des composants.
- Éviter les dépendances circulaires entre les déclarations de routes et le fichier qui les assemble.
- Documentation : https://tanstack.com/router/latest/docs/guide/creating-a-router
-->

---
layout: TheoryContentLayout
kicker: TanStack Router
title: Naviguer entre les pages
---

<div class="navigation-examples">
<section>
<h2>Déclarative</h2>
<CodeWindow filename="home/ThePage.tsx">

```tsx
import { Link } from "@tanstack/react-router";
import { catalogRoute }
    from "@/domains/product/pages/catalog/router";

export function ThePage() {
    return (
        <main>
            <h1>Welcome</h1>

            <Link to={catalogRoute.to}>
                Browse products
            </Link>
        </main>
    );
}
```

</CodeWindow>
</section>
<section>
<h2>Impérative</h2>
<CodeWindow filename="home/composables/usePage.ts">

```ts
import { homeRoute } from "../router";
import { catalogRoute }
    from "@/domains/product/pages/catalog/router";

export function usePage() {
    const navigate = homeRoute.useNavigate();

    function openCatalog() {
        return navigate({ to: catalogRoute.to });
    }

    return { openCatalog };
}
```

</CodeWindow>

```tsx
<button onClick={page.openCatalog}>Browse products</button>
```

<TheDocumentation href="https://tanstack.com/router/latest/docs/guide/navigation" label="Navigation" />
</section>
</div>

<!--
Tips :
- Privilégier `Link` pour un lien de navigation.
- Utiliser la navigation impérative lorsqu'elle fait partie d'une action applicative.
- `useNavigate` sur une route associe la navigation à sa route d'origine.
- Les objets de route évitent de dupliquer les chemins dans le code applicatif.
-->

---
layout: TheoryContentLayout
kicker: TanStack Router
title: Les paramètres de route
---

<div class="navigation-params">
<section>
<h2>1. Déclarer</h2>
<CodeWindow filename="product/pages/details/router.ts">

```ts
import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { ThePage } from "./ThePage";

export const productDetailsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/products/$productId",
    component: ThePage,
});
```

</CodeWindow>
<p><code>/products/<strong>$productId</strong></code> → <code>/products/<strong>42</strong></code></p>
<p>Ajouter <code>productDetailsRoute</code> à l’arbre des routes. Le paramètre est une chaîne inférée.</p>
<TheDocumentation href="https://tanstack.com/router/latest/docs/guide/path-params" label="Path params" />
</section>
<section>
<h2>2. Transmettre</h2>
<CodeWindow filename="catalog/ThePage.tsx">

```tsx
<Link
    to={productDetailsRoute.to}
    params={{ productId: product.id }}>
    View product
</Link>
```

</CodeWindow>

<h2>3. Récupérer</h2>
<CodeWindow filename="details/composables/usePage.ts">

```ts twoslash
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
const rootRoute = createRootRoute();
const productDetailsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/products/$productId" });
const router = createRouter({ routeTree: rootRoute.addChildren([productDetailsRoute]) });
declare module "@tanstack/react-router" { interface Register { router: typeof router } }
const products: { id: string; name: string }[] = [];
// ---cut---
export function usePage() {
    const { productId } = productDetailsRoute.useParams();
    const product = products.find(
        product => product.id === productId,
    );
    return { product };
}
```

</CodeWindow>

</section>
</div>

<!--
Tips :
- Une route dynamique représente plusieurs ressources avec une même définition.
- Dans le catalogue, importer `productDetailsRoute` depuis la page de détail. Dans sa composable, importer cette route depuis `../router` et `products` depuis `@/domains/product/products`.
- Les paramètres extraits de l'URL sont des chaînes par défaut.
- Un paramètre peut évoluer sans démontage du composant associé.
- En cas de cycle d’inférence entre la route et sa page, expliciter le type de retour du composant.

Attention :
- Un identifiant dans l'URL ne garantit pas l'existence de la ressource.
- Le typage ne remplace pas la vérification des données à l'exécution.
-->

---
layout: ExerciseLayout
kicker: Exercice 06
title: Catalogue et fiches produits
duration: 20 à 25 min
durationLabel: Durée estimée
---

<script setup>
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid navigation-exercise">
<section>

Construire trois pages : accueil, catalogue et détail d'un produit.

- Naviguer de l'accueil au catalogue, puis vers une fiche et revenir au catalogue.
- Identifier le produit par un paramètre de route et prévoir le cas où il n'existe pas.
- Configurer explicitement TanStack Router dans les fichiers `router.ts` des pages et importer les objets de route.
- Respecter l'organisation par domaine et par page. Récupérer les paramètres et centraliser les actions applicatives dans les composables adaptées.

</section>
<div>
<div class="navigation-exercise__pages">
<div><strong>Accueil</strong><p>Bienvenue</p><span>Voir le catalogue →</span></div>
<div><strong>Catalogue</strong><p>Keyboard<br>Mouse</p><span>Voir une fiche →</span></div>
<div><strong>Produit</strong><p>Keyboard<br>49 €</p><span>← Retour au catalogue</span></div>
</div>
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo6" label="Lien exercice" />
</div>
</div>
