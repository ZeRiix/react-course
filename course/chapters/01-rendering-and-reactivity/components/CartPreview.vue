<script setup lang="ts">
const products = [
	{
		name: "Keyboard",
		price: 49,
		quantity: 1,
	},
	{
		name: "Monitor",
		price: 199,
		quantity: 1,
	},
	{
		name: "Mouse",
		price: 29,
		quantity: 2,
	},
];
</script>

<template>
	<div class="cart-preview">
		<strong>Panier</strong>

		<div
			v-for="product in products"
			:key="product.name"
			class="cart-preview__product"
		>
			<div class="cart-preview__description">
				<strong>{{ product.name }}</strong>

				<span>{{ product.price }} € / unité</span>
			</div>

			<div
				class="cart-preview__quantity"
				aria-label="Quantité"
			>
				<span>−</span>

				<b>{{ product.quantity }}</b>

				<span>+</span>
			</div>

			<span class="cart-preview__remove">Retirer</span>
		</div>

		<div class="cart-preview__total">
			<strong>Total</strong>

			<strong>306 €</strong>
		</div>
	</div>
</template>

<style scoped lang="scss">
.cart-preview {
  display: grid;
  gap: 10px;
  border-left: var(--accent-border-width) solid var(--color-primary);
  background: var(--color-surface);
  padding: 18px;
  font-size: 0.8rem;

  &__product,
  &__total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  &__product {
    border-bottom: var(--border-thin);
    padding: 8px 0;
  }

  &__description {
    display: grid;
    flex: 1;
  }

  &__description span {
    color: var(--color-muted);
    font-size: 0.7rem;
  }

  &__quantity {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__quantity span {
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 3px 8px;
    color: var(--color-primary-strong);
    font-weight: 700;
  }

  &__remove {
    color: var(--color-primary-strong);
    font-size: 0.7rem;
    font-weight: 700;
  }
}
</style>
