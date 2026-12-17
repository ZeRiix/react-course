<script setup lang="ts">
const products = [
	{
		name: "Keyboard",
		price: 49,
		available: true,
	},
	{
		name: "Monitor",
		price: 199,
		available: false,
	},
	{
		name: "Mouse",
		price: 29,
		available: true,
	},
];
</script>

<template>
	<div class="catalog-exercise-preview">
		<strong>Catalogue de produits</strong>

		<div class="catalog-exercise-preview__search">
			<span>Rechercher un produit</span>

			<span class="catalog-exercise-preview__reset">Réinitialiser</span>
		</div>

		<div class="catalog-exercise-preview__filters">
			<span>☐ Produits disponibles uniquement</span>

			<small>3 résultats</small>
		</div>

		<div
			v-for="product in products"
			:key="product.name"
			class="catalog-exercise-preview__product"
		>
			<span>{{ product.name }} · {{ product.price }} €</span>

			<small>{{ product.available ? 'Disponible' : 'Indisponible' }}</small>
		</div>
	</div>
</template>

<style scoped lang="scss">
.catalog-exercise-preview {
  display: grid;
  gap: 10px;
  border-left: var(--accent-border-width) solid var(--color-primary);
  background: var(--color-surface);
  padding: 18px;
  font-size: 0.8rem;

  &__search,
  &__filters,
  &__product {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  &__search > span:first-child {
    flex: 1;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    padding: 7px;
    color: var(--color-muted);
  }

  &__reset {
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 8px;
    color: var(--color-primary-strong);
    font-size: 0.7rem;
    font-weight: 700;
  }

  &__filters small,
  &__product small {
    color: var(--color-muted);
  }

  &__product {
    border-bottom: var(--border-thin);
    padding: 6px 0;
  }
}
</style>
