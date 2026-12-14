<script setup lang="ts">
import { ref } from "vue";

const initialQuantity = 1;
const quantity = ref(initialQuantity);
const unitPrice = 25;
</script>

<template>
	<div class="reactive-demo">
		<section
			class="reactive-demo__product"
			aria-label="Fiche produit"
		>
			<span class="reactive-demo__label">Produit</span>

			<h2>Keyboard</h2>

			<p class="reactive-demo__price">
				{{ unitPrice }} € <small>/ unité</small>
			</p>

			<div class="reactive-demo__quantity">
				<span>Quantité</span>

				<div class="reactive-demo__buttons">
					<button
						type="button"
						aria-label="Diminuer la quantité"
						:disabled="quantity <= 1"
						@click="quantity--"
					>
						−
					</button>

					<strong aria-live="polite">{{ quantity }}</strong>

					<button
						type="button"
						aria-label="Augmenter la quantité"
						@click="quantity++"
					>
						+
					</button>
				</div>
			</div>

			<div class="reactive-demo__total">
				<span>Total</span>

				<strong>{{ unitPrice * quantity }} €</strong>
			</div>
		</section>

		<div class="reactive-demo__explanation">
			<div class="reactive-demo__flow">
				<span>Interaction utilisateur</span>

				<span aria-hidden="true">↓</span>

				<span>Modification des données</span>

				<span aria-hidden="true">↓</span>

				<span>Évolution de l'interface</span>
			</div>

			<p class="reactive-demo__question">
				Comment synchroniser les données et l'interface ?
			</p>
		</div>
	</div>
</template>

<style scoped lang="scss">
.reactive-demo {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 65px;
  min-height: 370px;

  &__product {
    border: var(--border-thin);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    padding: 26px 30px;
  }

  &__label {
    color: var(--color-muted);
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  &__product h2 {
    margin: 8px 0;
    font-size: 1.6rem;
  }
  &__price {
    margin: 0 0 25px;
    font-size: 1.15rem;
  }
  &__price small {
    color: var(--color-muted);
    font-size: 0.75rem;
  }
  &__quantity, &__total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
  }
  &__buttons {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  &__buttons button {
    width: 36px;
    height: 36px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
    font-size: 1.2rem;
    cursor: pointer;
  }
  &__buttons button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  &__total {
    margin-top: 24px;
    border-top: var(--border-thin);
    padding-top: 17px;
  }
  &__total strong {
    color: var(--color-primary-strong);
    font-size: 1.4rem;
  }
  &__flow {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.5;
  }
  &__flow span:nth-child(even) {
    color: var(--color-primary-strong);
    font-size: 1.35rem;
  }
  &__question {
    margin: 25px 0 0;
    border-left: var(--accent-border-width) solid var(--color-primary);
    padding-left: 16px;
    font-size: 1.2rem;
    font-weight: 800;
    line-height: 1.3;
  }
}
</style>
