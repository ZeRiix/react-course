<script setup lang="ts">
const products = [
	{
		name: "Keyboard",
		price: 49,
	},
	{
		name: "Monitor",
		price: 199,
	},
	{
		name: "Mouse",
		price: 29,
	},
];
</script>

<template>
	<div
		class="catalog-preview"
		role="img"
		aria-label="Maquette du catalogue avec un header, trois fiches produit et un footer"
	>
		<header class="catalog-preview__header">
			Catalogue
		</header>

		<main class="catalog-preview__main">
			<h2>Nos produits</h2>

			<div class="catalog-preview__products">
				<article
					v-for="product in products"
					:key="product.name"
					class="catalog-preview__product"
				>
					<span class="catalog-preview__name">{{ product.name }}</span>

					<span class="catalog-preview__price">{{ product.price }} €</span>
				</article>
			</div>
		</main>

		<footer class="catalog-preview__footer">
			Catalogue · 2026
		</footer>
	</div>
</template>

<style scoped lang="scss">
.catalog-preview {
  overflow: hidden;
  border: var(--border-thin);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.72rem;

  &__header,
  &__footer {
    padding: 14px 18px;
    background: var(--color-canvas);
  }

  &__header {
    font-weight: 800;
  }

  &__main {
    min-height: 180px;
    padding: 22px 18px;
  }

  &__main h2 {
    margin: 0 0 18px;
    font-size: 0.9rem;
  }

  &__products {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  &__product {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 8px;
    padding: 12px 8px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    font-size: 0.62rem;
  }

  &__name,
  &__price {
    font-weight: 700;
  }

  &__price {
    color: var(--color-primary-strong);
  }

  &__footer {
    color: var(--color-muted);
    font-size: 0.62rem;
  }
}
</style>
