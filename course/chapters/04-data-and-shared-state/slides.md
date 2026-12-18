---
layout: SectionTransitionLayout
kicker: Chapitre
part: "05"
title: Gestion des données et des états partagés
subtitle: Organiser les états partagés et communiquer avec des services externes.
variant: dark
---

---
layout: TheoryContentLayout
kicker: États
title: Du local au partagé
---

<script setup>
import SharedCartDiagram from './components/SharedCartDiagram.vue'
import CodeWindow from '../../components/CodeWindow.vue'
import TheDocumentation from '../../components/TheDocumentation.vue'
</script>

<SharedCartDiagram />

<!--
Tips :
- Un signal déclaré dans un module peut être partagé entre plusieurs composants.
- Un store organise une responsabilité réactive plus complexe, ses actions et ses mécanismes de gestion.
- Placer le store dans le domaine responsable de ses données lorsque c'est pertinent.

Attention :
- Un état partagé entre plusieurs pages n'est pas forcément global à toute l'application.
- Un état conservé pendant la navigation ne l'est pas nécessairement après le rechargement du document.
-->

---
layout: TheoryContentLayout
kicker: Zustand
title: Définir un store
---

<div class="shared-state-code">
<div>
<CodeWindow filename="domains/cart/stores/cartStore.ts">

```ts twoslash
import { createStore } from "zustand/vanilla";

interface CartStore {
    quantities: Record<string, number>;
    addProduct: (productId: string) => void;
    removeProduct: (productId: string) => void;
}

export const cartStore = createStore<CartStore>()(
    (set, get) => ({
        quantities: {},

// ---cut-after---
        addProduct() {},
        removeProduct() {},
    }),
);
```

</CodeWindow>
<p><strong>Contrat</strong> : état et actions · <strong>État initial</strong> : panier vide</p>
<p><code>get</code> lit l'état courant. <code>set</code> fusionne les propriétés au premier niveau : les objets modifiés sont remplacés.</p>
<TheDocumentation href="https://zustand.docs.pmnd.rs/reference/apis/create-store" label="createStore" />

</div>
<div>
<CodeWindow filename="cartStore.ts · suite">

```ts
        addProduct(productId) {
            const quantities = get().quantities;
            const quantity = quantities[productId] ?? 0;
            set({
                quantities: {
                    ...quantities,
                    [productId]: quantity + 1,
                },
            });
        },
        removeProduct(productId) {
        const quantities = { ...get().quantities };
        delete quantities[productId];
        set({ quantities });
    },
}),
);
```

</CodeWindow>
</div>
</div>

<!--
Tips :
- `createStore` construit un store indépendant du moteur de rendu de React.
- Les actions centralisent les règles de modification de l'état.
- `set` accepte aussi une fonction calculant le nouvel état à partir du précédent.
- Zustand propose également `create`, qui retourne un hook associé au store. Ici, `createStore` sépare le store de son intégration à React.

Attention :
- La fusion de `set` concerne uniquement le premier niveau.
- Remplacer les tableaux et objets modifiés par de nouvelles références.
- Ne pas appeler `get` pendant la construction initiale de l'état.
-->

---
layout: TheoryContentLayout
kicker: Zustand
title: Consommer un store
---

<div class="shared-state-code">
<div>
<CodeWindow filename="product/pages/catalog/composables/usePage.ts">

```ts twoslash
// @filename: cart.d.ts
declare module "@/domains/cart/stores/cartStore" {
    export const cartStore: import("zustand/vanilla").StoreApi<{
        quantities: Record<string, number>;
        addProduct: (productId: string) => void;
        removeProduct: (productId: string) => void;
    }>;
}
// @filename: index.ts
// ---cut---
import { useStore } from "zustand";
import { cartStore }
    from "@/domains/cart/stores/cartStore";

export function usePage() {
    const quantities = useStore(
        cartStore,
        state => state.quantities,
    );

    function addProduct(productId: string) {
        cartStore.getState().addProduct(productId);
    }

    return { quantities, addProduct };
}
```

</CodeWindow>
<p><code>useStore</code> souscrit aux quantités. <code>getState</code> lit ponctuellement le store pour exécuter son action.</p>
</div>
<div>
<CodeWindow filename="header/composables/useHeader.ts">

```ts twoslash
// @filename: cart.d.ts
declare module "@/domains/cart/stores/cartStore" {
    export const cartStore: import("zustand/vanilla").StoreApi<{
        quantities: Record<string, number>;
        addProduct: (productId: string) => void;
        removeProduct: (productId: string) => void;
    }>;
}
// @filename: index.ts
// ---cut---
import { useStore } from "zustand";
import { cartStore }
    from "@/domains/cart/stores/cartStore";

export function useHeader() {
    const productCount = useStore(
        cartStore,
        state => Object.values(state.quantities)
            .reduce(
                (total, quantity) => total + quantity,
                0,
            ),
    );

    return { productCount };
}
```

</CodeWindow>
<p>Un <strong>sélecteur</strong> choisit une propriété ou calcule une valeur. Chaque consommateur sélectionne l'information utile du même store.</p>

</div>
</div>

<!--
Tips :
- `useStore` intègre le store à la réactivité de React.
- `getState` lit l'état courant sans souscription.
- Le store expose aussi `subscribe` indépendamment de React.
- Documentation : https://zustand.docs.pmnd.rs/reference/hooks/use-store

Attention :
- Le résultat du sélecteur est comparé avec `Object.is` par défaut.
- Un sélecteur qui retourne systématiquement un nouvel objet ou tableau peut provoquer une boucle de rendu. Préférer des sélecteurs distincts ou utiliser `useShallow` si nécessaire.
- Les valeurs de `useStore` ne sont pas des signaux Preact et ne sont pas automatiquement suivies par `computed` ou `effect`.
- Éviter de dupliquer l'état du store dans des signaux locaux pour le synchroniser.
-->

---
layout: TheoryContentLayout
kicker: Zustand
title: Persister un store
---

<script setup>
import PersistDiagram from './components/PersistDiagram.vue'
</script>

<div class="shared-state-code persist-slide">
<div>
<CodeWindow filename="domains/cart/stores/cartStore.ts">

```ts twoslash
import { createStore } from "zustand/vanilla";
import { persist } from "zustand/middleware";
// ---cut-start---
interface CartStore {
    quantities: Record<string, number>;
    addProduct: (productId: string) => void;
    removeProduct: (productId: string) => void;
}
// ---cut-end---

export const cartStore = createStore<CartStore>()(
    persist(
        (set, get) => ({
            quantities: {},
            // Existing cart actions
// ---cut-start---
            addProduct(productId) {
                const quantities = get().quantities;
                const quantity = quantities[productId] ?? 0;
                set({
                    quantities: {
                        ...quantities,
                        [productId]: quantity + 1,
                    },
                });
            },
            removeProduct(productId) {
                const quantities = { ...get().quantities };
                delete quantities[productId];
                set({ quantities });
            },
// ---cut-end---
        }),
        {
            name: "shopping-cart",
            partialize: state => ({
                quantities: state.quantities,
            }),
        },
    ),
);
```

</CodeWindow>
<p><code>persist</code> encapsule le store. <code>name</code> identifie les données et <code>partialize</code> sélectionne celles à conserver.</p>
</div>
<div>
<PersistDiagram />
<TheDocumentation href="https://zustand.docs.pmnd.rs/reference/middlewares/persist" label="persist" />
</div>
</div>

<!--
Tips :
- La persistance est indépendante des composants qui consomment le store.
- `partialize` limite la persistance aux données nécessaires.
- La restauration des données persistées dans le store est appelée hydratation.

Attention :
- Le stockage local ne constitue pas une source de données fiable pour un serveur.
- La persistance ne garantit pas la synchronisation entre plusieurs onglets ou appareils.
- Ne pas persister systématiquement l'intégralité des états applicatifs.
-->

---
layout: ExerciseLayout
kicker: Exercice 07
title: Panier partagé et persistant
duration: 20 à 25 min
durationLabel: Durée estimée
---

<script setup>
import SharedCartExercisePreview from './components/SharedCartExercisePreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid shared-cart-exercise">
<section>

L'application fournit le catalogue, les fiches produits, le panier, le header et le routage. Implémenter la gestion du panier avec Zustand.

- Ajouter des produits depuis le catalogue et les fiches. Afficher leur quantité totale dans le header.
- Modifier les quantités, retirer des produits et calculer le montant total dans le panier.
- Conserver le panier après rechargement avec `persist`.
- Créer un store avec `createStore`, y centraliser les actions et utiliser `useStore` pour lire les données nécessaires.
- Garder le nombre de produits et le montant total comme valeurs dérivées, sans dupliquer le panier dans les composables ni synchroniser des états par des chaînes d'effets.
- Respecter l'architecture et les conventions de navigation du cours.

</section>
<div>
<SharedCartExercisePreview />
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo7" label="Lien exercice" />
</div>
</div>

---
layout: TheoryContentLayout
kicker: Données distantes
title: Le client HTTP
---

<script setup>
import HttpClientDiagram from './components/HttpClientDiagram.vue'
</script>

<HttpClientDiagram />

<!--
- Le client HTTP permet de consommer des ressources distantes.
- Un client HTTP est indépendant de React et peut utiliser différentes bibliothèques.
-->

---
layout: TheoryContentLayout
kicker: Données distantes
title: Configurer le client
---

<script setup>
import HttpCodeColumns from './components/HttpCodeColumns.vue'
</script>

<HttpCodeColumns>
<CodeWindow filename="httpClient.ts">

```ts twoslash
// @filename: shared/routes.ts
export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
// @filename: httpClient.ts
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";
export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});
// @filename: example.ts
declare function getAuthToken(): string | undefined;
// ---cut---
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";

export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});

httpClient.addDefaultHeader(
    "authorization",
    () => getAuthToken(),
);
```

</CodeWindow>
<template #aside>
<div class="http-explanation">
<p><strong>Contrat de routes</strong> Les méthodes, chemins et réponses sont vérifiés dès l'écriture.</p>
<p><strong>Adresse de base</strong> Les chemins des requêtes sont résolus pour ce service.</p>
<p><strong>Configuration commune</strong> Un même client partage ses headers et ses comportements.</p>
</div>
</template>
</HttpCodeColumns>

<!--
- Configurer le client une seule fois puis l'importer où il est nécessaire.
- Le contrat peut être généré depuis les déclarations du back-end. Le typage statique ne vérifie pas les données reçues à l'exécution.
- Un header commun peut être calculé à chaque requête.
- Les hooks permettent aussi de définir des comportements transversaux.
-->

---
layout: TheoryContentLayout
kicker: Données distantes
title: Construire une requête
---

<script setup>
import HttpCodeColumns from './components/HttpCodeColumns.vue'
</script>

<HttpCodeColumns variant="requests">
<div>
<CodeWindow filename="GET /products">

```ts twoslash
// @filename: shared/routes.ts
export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
// @filename: httpClient.ts
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";
export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});
// @filename: example.ts
import { httpClient } from "./httpClient";
// ---cut---
const request = httpClient.get(
    "/products",
    {
        query: {
            page: 1,
            search: "keyboard",
        },
    },
);
```

</CodeWindow>
<div class="http-wire">

```http
GET /products?page=1&search=keyboard
```

</div>
</div>
<template #aside>
<div>
<CodeWindow filename="POST /products/{productId}/reserve">

```ts twoslash
// @filename: shared/routes.ts
export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
// @filename: httpClient.ts
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";
export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});
// @filename: example.ts
import { httpClient } from "./httpClient";
// ---cut---
const request = httpClient.post(
    "/products/{productId}/reserve",
    {
        params: {
            productId: 12,
        },
        body: {
            quantity: 2,
        },
    },
);
```

</CodeWindow>
<div class="http-wire">

```http
POST /products/12/reserve
```

```json
{
    "quantity": 2
}
```

</div>
</div>
</template>
</HttpCodeColumns>

<!--
- Le contrat détermine les routes et leurs paramètres.
- L'autocomplétion et la vérification statique facilitent la construction des requêtes.
-->

---
layout: TheoryContentLayout
kicker: Données distantes
title: Traiter une réponse
---

<div class="http-response">
<div>
<p>L'<strong>information</strong> identifie le résultat métier, y compris lorsque plusieurs réponses partagent le même statut.</p>

| Code HTTP | Information |
| --- | --- |
| 204 | `product.reserved` |
| 409 | `product.outOfStock` |
| 409 | `product.limitReached` |

</div>
<div>
<CodeWindow filename="Réservation">

```ts twoslash
// @filename: shared/routes.ts
export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
// @filename: httpClient.ts
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";
export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});
// @filename: example.ts
import { httpClient } from "./httpClient";
declare function onReserved(): void;
declare function onOutOfStock(quantity: number): void;
declare function onLimitReached(): void;
// ---cut---
await httpClient
    .post("/products/{productId}/reserve", {
        params: { productId: 12 },
        body: { quantity: 2 },
    })
    .whenInformation("product.reserved", () => {
        onReserved();
    })
    .whenInformation("product.outOfStock", ({ body }) => {
        onOutOfStock(body.availableQuantity);
    })
    .whenInformation("product.limitReached", () => {
        onLimitReached();
    });
```

</CodeWindow>
</div>
</div>

<!--
- Une information peut être transmise sans body.
- `whenInformation` affine le type de la réponse. `whenCode` sélectionne selon le statut HTTP.
- `whenInformation` ne garantit pas un traitement exhaustif et ne couvre pas à lui seul les erreurs de transport.
-->

---
layout: TheoryContentLayout
kicker: Données distantes
title: Consommer une API
---

<script setup>
import HttpCodeColumns from './components/HttpCodeColumns.vue'
import HttpPageFlow from './components/HttpPageFlow.vue'
</script>

<HttpCodeColumns variant="page">
<CodeWindow filename="product/pages/catalog/composables/usePage.ts">

```ts twoslash
// @filename: shared/routes.ts
export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
// @filename: httpClient.ts
import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./shared/routes";
export const httpClient = createHttpClient<Routes>({
    baseUrl: "http://localhost:3000",
});
// @filename: example.ts
// ---cut---
import { useSignal, type ReadonlySignal }
    from "@preact/signals-react";
import { httpClient } from "./httpClient";
import type { Product } from "./shared/routes";

export function usePage() {
    const products = useSignal<readonly Product[]>([]);
    const page = useSignal(1);
    const search = useSignal("");
    const readonlyPage: ReadonlySignal<number> = page;

    async function loadProducts() {
        await httpClient
            .get("/products", {
                query: {
                    page: page.value,
                    search: search.value,
                },
            })
            .whenInformation("product.findMany", ({ body }) => {
                products.value = body;
            });
    }

    async function next() {
        page.value += 1;

        await loadProducts();
    }

    async function previous() {
        if (page.value <= 1) {
            return;
        }

        page.value -= 1;

        await loadProducts();
    }

    return {
        products,
        page: readonlyPage,
        search,
        loadProducts,
        next,
        previous,
    };
}
```

</CodeWindow>
<template #aside>
<HttpPageFlow />
</template>
</HttpCodeColumns>

<!--
- Une action utilisateur ou un mécanisme de cycle de vie peut déclencher une requête.
- Les données reçues peuvent alimenter les primitives réactives déjà présentées.
- Une requête est un effet de bord : ne pas la déclencher directement dans un `computed`.
- `ReadonlySignal` empêche la modification de `page.value` au niveau du typage TypeScript.
- `previous` s'arrête à la page 1. Le contrat ne fournit pas de limite supérieure pour `next`.
- La recherche conserve la page courante. L'exemple ne traite pas la concurrence entre plusieurs requêtes.
-->

---
layout: ExerciseLayout
kicker: Exercice 08
title: Application de réservation
duration: 30 à 45 minutes
durationLabel: Durée estimée
---

<script setup>
import ReservationExercisePreview from './components/ReservationExercisePreview.vue'
import TheCopyLink from '../../components/TheCopyLink.vue'
</script>

<div class="course-exercise-grid reservation-exercise">
<section>

Construire une application de réservation à partir de l'API HTTP et du contrat fournis.

- **Catalogue** : récupérer les détails de pagination et les produits, naviguer entre les pages disponibles et accéder au détail d’un produit.
- **Produit** : charger ses informations et son stock à partir de son identifiant, puis réserver une unité. Afficher le résultat ou la raison du refus et actualiser les données après une réservation réussie.
- **Réservations** : récupérer et afficher les produits réservés et leurs quantités.
- Organiser l'application par domaines et par pages, composer les interfaces et utiliser des composables, des signaux et TanStack Router.
- Configurer un client DuploJS HTTP commun à partir du contrat et exploiter les informations des réponses pour les traitements métier.

Le back-end et les ressources de typage sont fournis.

Routes POST : `/find-product-page-details`, `/find-many-product`, `/find-product`, `/reserve-product`, `/find-many-reservation`.

</section>
<div>
<ReservationExercisePreview />
<br />
<TheCopyLink href="https://github.com/ZeRiix/react-course/tree/main/exercises/exo8" label="Lien exercice" />
</div>
</div>
