<script setup lang="ts">
import { ref } from "vue";

interface Commit {
	id: number;
	label: string;
	quantityChanged: boolean;
}

const initialQuantity = 1;
const initialId = 0;
const historyLimit = 5;
const quantity = ref(initialQuantity);
const isHighlighted = ref(false);
const isMounted = ref(false);
const commits = ref<Commit[]>([]);
let nextId = initialId;

function addCommit(label: string, quantityChanged: boolean) {
	commits.value = [
		...commits.value,
		{
			id: nextId++,
			label,
			quantityChanged,
		},
	].slice(-historyLimit);
}

function runsEffect(row: string, commit: Commit) {
	return row === "all"
		|| (row === "mount" && commit.label === "Montage")
		|| (row === "quantity" && commit.quantityChanged);
}

function mount() {
	isMounted.value = true;
	addCommit("Montage", true);
}

function increment() {
	quantity.value++;
	addCommit("Quantité", true);
}

function highlight() {
	isHighlighted.value = !isHighlighted.value;
	addCommit("Style", false);
}

function reset() {
	quantity.value = initialQuantity;
	isHighlighted.value = false;
	isMounted.value = false;
	commits.value = [];
	nextId = initialId;
}
</script>

<template>
	<div class="effect-dependencies">
		<div class="effect-dependencies__controls">
			<button
				type="button"
				:disabled="isMounted"
				@click="mount"
			>
				Monter
			</button>

			<div
				class="effect-dependencies__selector"
				:class="{ highlighted: isHighlighted }"
			>
				<span>Quantity: {{ isMounted ? quantity : '—' }}</span>

				<button
					type="button"
					:disabled="!isMounted"
					@click="increment"
				>
					Add
				</button>
			</div>

			<button
				type="button"
				:disabled="!isMounted"
				@click="highlight"
			>
				Changer le style
			</button>

			<button
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>

		<div class="effect-dependencies__grid">
			<div class="effect-dependencies__label">
				Commit du composant
			</div>

			<div class="effect-dependencies__columns">
				<div
					v-for="commit in commits"
					:key="commit.id"
					class="effect-dependencies__commit"
				>
					<strong>●</strong>

					<span>{{ commit.label }}</span>
				</div>
			</div>

			<template
				v-for="row in ['all', 'mount', 'quantity']"
				:key="row"
			>
				<div class="effect-dependencies__code">
					<slot :name="row" />
				</div>

				<div class="effect-dependencies__columns effect-dependencies__track">
					<div
						v-for="commit in commits"
						:key="commit.id"
						class="effect-dependencies__point"
					>
						<span
							v-if="runsEffect(row, commit)"
							title="Effet exécuté"
						>●</span>
					</div>
				</div>
			</template>
		</div>

		<div class="effect-dependencies__legend">
			● Commit <span>● Exécution de l'effet</span> · Les 5 derniers commits sont affichés
		</div>
	</div>
</template>

<style scoped lang="scss">
.effect-dependencies {
  &__controls {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    font-size: 0.72rem;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 6px 10px;
    color: var(--color-primary-strong);
    font-weight: 800;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  &__selector {
    display: flex;
    align-items: center;
    gap: 10px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 4px 8px;
    transition: background-color 200ms;
  }
  &__selector.highlighted {
    background: var(--color-primary-soft);
  }
  &__grid {
    display: grid;
    grid-template-columns: 300px 1fr;
    column-gap: 22px;
    align-items: center;
  }
  &__label {
    color: var(--color-muted);
    font-size: 0.72rem;
    font-weight: 800;
  }
  &__columns {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    min-width: 0;
  }
  &__commit {
    text-align: center;
    color: var(--color-muted);
    font-size: 0.65rem;
  }
  &__commit strong, &__commit span {
    display: block;
  }
  &__commit strong {
    font-size: 0.85rem;
  }
  &__code {
    padding: 4px 0;
  }
  &__track {
    align-items: center;
    height: 100%;
    background: linear-gradient(var(--color-border), var(--color-border)) center / 100% 2px no-repeat;
  }
  &__point {
    text-align: center;
    color: var(--color-primary-strong);
    font-size: 1.15rem;
  }
  &__point span {
    display: inline-block;
    background: var(--color-canvas);
    padding: 0 4px;
  }
  &__legend {
    margin-top: 6px;
    color: var(--color-muted);
    font-size: 0.68rem;
  }
  &__legend span {
    margin-left: 14px;
    color: var(--color-primary-strong);
  }
}
</style>
