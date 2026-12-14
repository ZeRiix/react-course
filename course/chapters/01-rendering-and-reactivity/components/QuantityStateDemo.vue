<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{
	mode: "local" | "state";
}>();

const initialQuantity = 1;
const quantity = ref(initialQuantity);
const displayedQuantity = ref(initialQuantity);
const consoleValues = ref<number[]>([]);
const lastAction = ref<"initial" | "increment" | "external">("initial");

const isOutOfSync = computed(() => quantity.value !== displayedQuantity.value);

function increment() {
	quantity.value += 1;

	if (props.mode === "local") {
		consoleValues.value.push(quantity.value);
		return;
	}

	displayedQuantity.value = quantity.value;
	lastAction.value = "increment";
}

function renderExternally() {
	if (props.mode === "local") {
		quantity.value = initialQuantity;
	}

	displayedQuantity.value = quantity.value;
	lastAction.value = "external";
}

function reset() {
	quantity.value = initialQuantity;
	displayedQuantity.value = initialQuantity;
	consoleValues.value = [];
	lastAction.value = "initial";
}
</script>

<template>
	<div class="quantity-demo">
		<div class="quantity-demo__values">
			<div>
				<span>{{ mode === "local" ? "Variable locale" : "État conservé" }}</span>

				<strong :class="{ 'quantity-demo__changed': isOutOfSync }">{{ quantity }}</strong>
			</div>

			<span
				class="quantity-demo__relation"
				aria-hidden="true"
			>{{ isOutOfSync ? '≠' : '=' }}</span>

			<div>
				<span>Valeur affichée</span>

				<strong>{{ displayedQuantity }}</strong>
			</div>
		</div>

		<div class="quantity-demo__interface">
			<span>Quantité</span>

			<strong aria-live="polite">{{ displayedQuantity }}</strong>

			<button
				type="button"
				@click="increment"
			>
				Add
			</button>
		</div>

		<div
			class="quantity-demo__feedback"
			aria-live="polite"
		>
			<template v-if="mode === 'local'">
				<span>Console</span>

				<code>{{ consoleValues.length ? consoleValues.join('  ·  ') : '—' }}</code>
			</template>

			<template v-else>
				<span>Mise à jour</span>

				<code v-if="lastAction === 'increment'">setQuantity → rendu → interface</code>

				<code v-else-if="lastAction === 'external'">rendu externe → état conservé</code>

				<code v-else>En attente d’une interaction</code>
			</template>
		</div>

		<p class="quantity-demo__explanation">
			<template v-if="mode === 'local'">
				<span v-if="isOutOfSync">La modification ne déclenche pas de rendu.</span>

				<span v-else>Un nouveau rendu réinitialise la variable.</span>
			</template>

			<template v-else>
				L’état est conservé entre les rendus.
			</template>
		</p>

		<div class="quantity-demo__actions">
			<button
				type="button"
				@click="renderExternally"
			>
				Déclencher un rendu externe
			</button>

			<button
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>

		<small>Simulation du comportement React</small>
	</div>
</template>

<style scoped lang="scss">
.quantity-demo {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  min-width: 0;
  font-size: 0.78rem;

  &__values {
    display: flex;
    align-items: center;
    justify-content: space-around;
    text-align: center;
  }
  &__values div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 110px;
  }
  &__values span, small {
    color: var(--color-muted);
  }
  &__values strong {
    color: var(--color-primary-strong);
    font-size: 1.65rem;
    line-height: 1;
  }
  &__values strong.quantity-demo__changed, &__relation {
    color: var(--color-text);
  }
  &__relation {
    font-size: 1.5rem;
  }
  &__interface {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    border: var(--border-thin);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    padding: 16px 20px;
  }
  &__interface strong {
    margin-left: auto;
    color: var(--color-primary-strong);
    font-size: 1.2rem;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 7px 11px;
    color: var(--color-primary-strong);
    font-weight: 800;
    cursor: pointer;
  }
  &__feedback {
    display: flex;
    align-items: baseline;
    gap: 12px;
    min-height: 44px;
    border-radius: var(--radius-sm);
    background: var(--color-text);
    padding: 10px 12px;
    color: var(--color-border);
  }
  &__feedback span {
    flex: none;
    font-weight: 800;
  }
  &__feedback code {
    overflow: hidden;
    color: var(--color-primary);
    font-size: 0.7rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &__explanation {
    min-height: 22px;
    margin: 0;
    font-weight: 700;
  }
  &__actions {
    display: flex;
    gap: 8px;
  }
  &__actions button {
    font-size: 0.68rem;
  }
  small {
    font-size: 0.65rem;
  }
}
</style>
