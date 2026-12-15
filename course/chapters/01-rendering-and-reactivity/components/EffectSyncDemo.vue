<script setup lang="ts">
import { computed, ref } from "vue";

const initialQuantity = 1;
const statePhase = 1;
const commitPhase = 2;
const effectPhase = 3;
const quantity = ref(initialQuantity);
const phase = ref(effectPhase);
const previousQuantity = ref(initialQuantity);
const displayedQuantity = computed(() => phase.value >= commitPhase ? quantity.value : previousQuantity.value);
const documentQuantity = computed(() => phase.value >= effectPhase ? quantity.value : previousQuantity.value);

function add() {
	previousQuantity.value = quantity.value;
	quantity.value++;
	phase.value = statePhase;
}

function reset() {
	quantity.value = initialQuantity;
	previousQuantity.value = initialQuantity;
	phase.value = effectPhase;
}
</script>

<template>
	<div class="effect-sync">
		<div class="effect-sync__browser">
			<div class="effect-sync__tab">
				<strong>Quantity: {{ documentQuantity }}</strong>
			</div>

			<div class="effect-sync__page">
				<span class="effect-sync__label">JSX · QuantitySelector</span>

				<div>
					<strong>{{ displayedQuantity }}</strong>

					<button
						type="button"
						:disabled="phase !== 3"
						@click="add"
					>
						Add
					</button>
				</div>
			</div>
		</div>

		<div class="effect-sync__phases">
			<div :class="{ active: phase === 1 }">
				<b>01</b>

				<strong>État</strong>

				<span>quantity = {{ quantity }}</span>
			</div>

			<div :class="{ active: phase === 2 }">
				<b>02</b>

				<strong>Render → Commit</strong>

				<span>Interface mise à jour</span>
			</div>

			<div :class="{ active: phase === 3 }">
				<b>03</b>

				<strong>Effect</strong>

				<span>Titre synchronisé</span>
			</div>
		</div>

		<div class="effect-sync__navigation">
			<button
				type="button"
				:disabled="phase <= 1 || quantity === 1"
				@click="phase--"
			>
				← Précédent
			</button>

			<button
				type="button"
				:disabled="phase === 3"
				@click="phase++"
			>
				Suivant →
			</button>

			<button
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>
	</div>
</template>

<style scoped lang="scss">
.effect-sync {
  font-size: 0.75rem;
  &__browser {
    overflow: hidden;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }
  &__tab {
    border-bottom: 3px solid var(--color-primary-strong);
    background: var(--color-canvas);
    padding: 9px 13px;
  }
  &__page {
    min-height: 85px;
    padding: 10px 15px;
  }
  &__label {
    display: block;
    margin-bottom: 8px;
    color: var(--color-muted);
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  &__page strong {
    margin-right: 10px;
    font-size: 1.1rem;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 5px 10px;
    color: var(--color-primary-strong);
    font-weight: 800;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  &__phases {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-top: 14px;
  }
  &__phases div {
    border-top: 4px solid var(--color-border);
    padding-top: 6px;
    transition: border-color 200ms ease;
  }
  &__phases div.active {
    border-color: var(--color-primary-strong);
  }
  &__phases b, &__phases strong, &__phases span {
    display: block;
  }
  &__phases b, &__phases span {
    color: var(--color-muted);
    font-size: 0.65rem;
  }
  &__phases strong {
    margin: 2px 0;
  }
  &__navigation {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 12px;
  }
}
</style>
