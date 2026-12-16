<script setup lang="ts">
import { ref } from "vue";

const initialQuantity = 1;
const initialChangeCount = 0;
const quantity = ref(initialQuantity);
const changeCount = ref(initialChangeCount);

function changeQuantity(amount: number) {
	quantity.value += amount;
	changeCount.value++;
}
</script>

<template>
	<div class="signal-principle">
		<div class="signal-principle__source">
			<div class="signal-principle__label">
				Signal : même objet
			</div>

			<div class="signal-principle__container">
				<code>quantity</code>

				<div class="signal-principle__value">
					<span>.value</span>

					<strong>{{ quantity }}</strong>
				</div>
			</div>

			<div class="signal-principle__controls">
				<button
					type="button"
					aria-label="Diminuer la quantité"
					@click="changeQuantity(-1)"
				>
					−
				</button>

				<button
					type="button"
					aria-label="Augmenter la quantité"
					@click="changeQuantity(1)"
				>
					+
				</button>
			</div>
		</div>

		<div class="signal-principle__connection">
			<span>abonnements</span>

			<svg
				:key="changeCount"
				:class="{ 'signal-principle__pulse': changeCount > 0 }"
				viewBox="0 0 200 16"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<path d="M 0 8 H 198 M 190 2 L 198 8 L 190 14" />
			</svg>
		</div>

		<div class="signal-principle__consumers">
			<div>
				<small>Affichage abonné</small>

				<strong>Quantité : {{ quantity }}</strong>
			</div>

			<div>
				<small>Console abonnée</small>

				<code>changement : {{ quantity }}</code>
			</div>

			<div class="signal-principle__independent">
				<small>Élément indépendant</small>

				<strong>Catalogue</strong>
			</div>
		</div>

		<p>Simulation du principe : seuls les consommateurs abonnés sont notifiés.</p>
	</div>
</template>

<style scoped lang="scss">
.signal-principle {
  display: grid;
  height: 100%;
  grid-template-columns: 1fr 1fr 1.15fr;
  align-items: center;
  gap: 18px;
  text-align: center;

  &__label, small {
    color: var(--color-muted);
    font-size: .72rem;
    font-weight: 800;
  }

  &__container {
    margin-top: 10px;
    border: 2px solid var(--color-primary-strong);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    padding: 14px;
  }

  &__container > code {
    font-size: .9rem;
    font-weight: 800;
  }

  &__value {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12px;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 10px 15px;
  }

  &__value span {
    font-family: var(--font-mono);
    font-size: .75rem;
  }

  &__value strong {
    font-size: 1.6rem;
  }

  &__controls {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 10px;
  }

  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 5px 16px;
    color: var(--color-primary-strong);
    font-size: 1.1rem;
    font-weight: 800;
    cursor: pointer;
  }

  &__connection {
    color: var(--color-primary-strong);
    font-size: .72rem;
    font-weight: 800;
  }

  &__connection svg {
    display: block;
    width: 100%;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }

  &__connection path {
    vector-effect: non-scaling-stroke;
  }

  &__pulse {
    animation: signal-pulse 450ms ease-out;
  }

  &__consumers {
    display: grid;
    gap: 10px;
    text-align: left;
  }

  &__consumers > div {
    border-left: 4px solid var(--color-primary-strong);
    background: var(--color-surface);
    padding: 8px 12px;
  }

  &__consumers small, &__consumers strong, &__consumers code {
    display: block;
  }

  &__consumers strong, &__consumers code {
    font-size: .85rem;
  }

  &__consumers .signal-principle__independent {
    border-color: var(--color-border);
  }

  p {
    grid-column: 1 / -1;
    margin: -8px 0 0;
    color: var(--color-muted);
    font-size: .7rem;
  }
}
@keyframes signal-pulse {
  50% {
    color: var(--color-primary);
    transform: translateX(6px);
  }
}
</style>
