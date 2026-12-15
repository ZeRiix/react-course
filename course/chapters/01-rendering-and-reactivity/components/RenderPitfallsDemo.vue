<script setup lang="ts">
import { computed, ref } from "vue";

const cases = [
	"Mise à jour pendant le rendu",
	"Boucle de synchronisation",
	"État dérivé",
	"Dépendance instable",
];
const renderCase = 0;
const effectCase = 1;
const initialStep = 0;
const renderPhaseCount = 2;
const effectPhaseCount = 4;
const maxStep = 7;
const selectedCase = ref(effectCase);
const step = ref(initialStep);
const phaseCount = computed(
	() => selectedCase.value === renderCase
		? renderPhaseCount
		: effectPhaseCount,
);
const phase = computed(() => step.value % phaseCount.value);
const count = computed(() => Math.floor(step.value / phaseCount.value));

function selectCase(index: number) {
	selectedCase.value = index;
	step.value = initialStep;
}
</script>

<template>
	<div class="render-pitfalls">
		<nav
			class="render-pitfalls__cases"
			aria-label="Situations"
		>
			<button
				v-for="(item, index) in cases"
				:key="item"
				type="button"
				:aria-pressed="selectedCase === index"
				@click="selectCase(index)"
			>
				{{ index + 1 }}. {{ item }}
			</button>
		</nav>

		<div class="render-pitfalls__surface">
			<div
				v-if="selectedCase < 2"
				class="render-pitfalls__loop"
			>
				<div class="render-pitfalls__code">
					<slot :name="selectedCase === 0 ? 'render' : 'effect'" />
				</div>

				<div class="render-pitfalls__explanation">
					<div
						class="render-pitfalls__phases"
						:class="{ 'render-pitfalls__phases--short': selectedCase === 0 }"
					>
						<div :class="{ active: phase === 0 }">
							<strong>Render</strong>

							<span>count = {{ count }}</span>
						</div>

						<div
							v-if="selectedCase === 1"
							:class="{ active: phase === 1 }"
						>
							<strong>Commit</strong>

							<span>DOM mis à jour</span>
						</div>

						<div
							v-if="selectedCase === 1"
							:class="{ active: phase === 2 }"
						>
							<strong>Effect</strong>

							<span>Setup exécuté</span>
						</div>

						<div :class="{ active: phase === (selectedCase === 0 ? 1 : 3) }">
							<strong>State update</strong>

							<span>count → {{ count + 1 }}</span>
						</div>
					</div>

					<p v-if="selectedCase === 0">
						<strong>↺ Nouveau render</strong>

						sans commit. React interrompt la boucle : <code>Too many re-renders</code>.
					</p>

					<p v-else>
						<strong>↺ Nouveau render</strong>

						: l'effet modifie l'état, puis sa dépendance <code>count</code> change.
					</p>

					<div class="render-pitfalls__controls">
						<button
							type="button"
							:disabled="step === 0"
							@click="step--"
						>
							← Précédent
						</button>

						<button
							type="button"
							:disabled="step === maxStep"
							@click="step++"
						>
							Suivant →
						</button>

						<button
							type="button"
							@click="step = 0"
						>
							Réinitialiser
						</button>
					</div>

					<p v-if="selectedCase === 0">
						Pour une interaction, placer <code>setCount</code> dans son gestionnaire d'événement.
					</p>

					<p v-else>
						Supprimer l'effet inutile ou revoir la logique de synchronisation selon le besoin.
					</p>
				</div>
			</div>

			<div
				v-else
				class="render-pitfalls__comparison"
			>
				<slot :name="selectedCase === 2 ? 'derived' : 'identity'" />
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.render-pitfalls {
  &__cases, &__controls {
    display: flex;
    gap: 6px;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    padding: 5px 8px;
    color: var(--color-muted);
    font-size: 0.68rem;
    font-weight: 700;
    cursor: pointer;
  }
  button[aria-pressed="true"], &__controls button {
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  &__surface {
    height: 245px;
    margin-top: 10px;
  }
  &__loop {
    display: grid;
    grid-template-columns: 0.95fr 1.05fr;
    align-items: center;
    gap: 20px;
    height: 100%;
  }
  &__phases {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
  }
  &__phases--short {
    grid-template-columns: repeat(2, 1fr);
  }
  &__phases div {
    border-top: 4px solid var(--color-border);
    padding-top: 7px;
    transition: border-color 200ms ease;
  }
  &__phases div.active {
    border-color: var(--color-primary-strong);
  }
  &__phases strong, &__phases span {
    display: block;
    font-size: 0.65rem;
  }
  &__phases span {
    margin-top: 5px;
    color: var(--color-muted);
  }
  &__explanation p {
    margin: 12px 0;
    font-size: 0.72rem;
    line-height: 1.35;
  }
  &__comparison {
    padding-top: 12px;
  }
}
</style>
