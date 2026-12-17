<template>
	<div class="architecture-tree">
		<pre aria-label="Arborescence du projet"><span class="architecture-tree__app">src/
├── components/
│   └── Button.tsx
├── composables/
│   └── useOnlineStatus.ts</span>
└── domains/
    └── <span class="architecture-tree__domain">product/
        ├── components/
        │   └── ProductPrice.tsx
        ├── composables/
        │   └── useProductAvailability.ts</span>
        └── pages/
            ├── <span class="architecture-tree__page">catalog/
            │   ├── components/
            │   │   └── ProductCard.tsx
            │   ├── composables/
            │   │   └── usePage.ts
            │   └── ThePage.tsx</span>
            └── details/
                └── ThePage.tsx</pre>

		<div class="architecture-tree__legend">
			<div>
				<strong>Application</strong>

				<p>Ressources transversales</p>
			</div>

			<div>
				<strong>Domaine</strong>

				<p>Ressources métier partagées entre pages</p>
			</div>

			<div>
				<strong>Page</strong>

				<p>Ressources propres à une page</p>
			</div>
		</div>
	</div>
</template>
