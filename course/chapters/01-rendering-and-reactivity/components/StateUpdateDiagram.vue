<script setup lang="ts">
import { computed, ref } from "vue";

const initialQuantity = 1;
const initialStep = 0;
const updateCount = 3;
const increment = 1;
const mode = ref<"value" | "function">("value");
const step = ref(initialStep);
const results = computed(() => Array.from(
	{ length: updateCount },
	(unused, index) => initialQuantity + (mode.value === "value" ? increment : index + increment),
));

function selectMode(nextMode: "value" | "function") {
	mode.value = nextMode;
	step.value = initialStep;
}
</script>

<template>
	<div class="state-update">
		<div class="state-update__controls">
			<button
				type="button"
				:aria-pressed="mode === 'value'"
				@click="selectMode('value')"
			>
				Nouvelle valeur
			</button>

			<button
				type="button"
				:aria-pressed="mode === 'function'"
				@click="selectMode('function')"
			>
				Fonction de mise à jour
			</button>
		</div>

		<div class="state-update__snapshot">
			Rendu courant : <code>quantity = 1</code>
		</div>

		<div class="state-update__label">
			File des mises à jour
		</div>

		<div class="state-update__queue">
			<div
				v-for="(result, index) in results"
				:key="index"
				:class="{ processed: step > index }"
			>
				<code>{{ mode === 'value' ? '2' : 'previous → previous + 1' }}</code>

				<span>{{ step > index ? `${index === 0 ? 1 : results[index - 1]} → ${result}` : 'En attente' }}</span>
			</div>
		</div>

		<div class="state-update__result">
			Prochain rendu : <strong>{{ step === updateCount ? results[updateCount - 1] : '—' }}</strong>
		</div>

		<div class="state-update__controls">
			<button
				type="button"
				:disabled="step === updateCount"
				@click="step++"
			>
				Traiter la mise à jour suivante
			</button>

			<button
				type="button"
				@click="step = initialStep"
			>
				Réinitialiser
			</button>
		</div>
	</div>
</template>

<style scoped lang="scss">
.state-update {
  display: grid;
  gap: 8px;
  font-size: 0.85rem;
  &__controls {
    display: flex;
    gap: 8px;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 8px 12px;
    color: var(--color-primary-strong);
    font-weight: 700;
    cursor: pointer;
  }
  button[aria-pressed="true"] {
    background: var(--color-primary-strong);
    color: var(--color-surface);
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  &__snapshot, &__result {
    font-weight: 700;
  }
  &__label {
    color: var(--color-muted);
    font-weight: 700;
  }
  &__queue {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  &__queue div {
    display: grid;
    gap: 8px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 12px;
    transition: background 180ms;
  }
  &__queue div.processed {
    background: var(--color-primary-soft);
  }
  &__queue span {
    color: var(--color-muted);
  }
  &__result strong {
    color: var(--color-primary-strong);
    font-size: 1.3rem;
  }
}
</style>
