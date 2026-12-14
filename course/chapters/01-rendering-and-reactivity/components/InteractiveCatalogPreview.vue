<script setup lang="ts">
const products = [
	{
		name: "Keyboard",
		price: 49,
		selected: true,
	},
	{
		name: "Monitor",
		price: 199,
		selected: false,
	},
	{
		name: "Mouse",
		price: 29,
		selected: true,
	},
];
</script>

<template>
	<div class="catalog-preview">
		<strong>Catalogue de produits</strong>

		<div class="catalog-preview__search">
			<span>Rechercher un produit</span>

			<button type="button">
				Réinitialiser
			</button>
		</div>

		<small>2 produits sélectionnés</small>

		<div
			v-for="product in products"
			:key="product.name"
			class="catalog-preview__product"
		>
			<span>{{ product.name }} · {{ product.price }} €</span>

			<span>{{ product.selected ? '☑' : '☐' }}</span>
		</div>
	</div>
</template>

<style scoped lang="scss">
.catalog-preview {
  display: grid;
  gap: 10px;
  border-left: var(--accent-border-width) solid var(--color-primary);
  background: var(--color-surface);
  padding: 18px;
  font-size: 0.8rem;
  &__search, &__product {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  &__search span {
    flex: 1;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    padding: 7px;
    color: var(--color-muted);
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 8px;
    color: var(--color-primary-strong);
    font-size: 0.7rem;
    font-weight: 700;
  }
  small {
    color: var(--color-muted);
  }
  &__product {
    border-bottom: var(--border-thin);
    padding: 6px 0;
  }
  &__product span:last-child {
    color: var(--color-primary-strong);
    font-size: 1.1rem;
  }
}
</style>
