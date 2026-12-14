<script setup lang="ts">
import { ref } from "vue";

const triggerPhase = 0;
const phase = ref(triggerPhase);
</script>

<template>
	<div class="render-process">
		<div class="render-process__phases">
			<section :class="{ active: phase === 0 }">
				<span class="render-process__number">01</span>

				<h2>Trigger</h2>

				<p>Une interaction modifie l'état et demande un rendu.</p>

				<div class="render-process__interaction">
					<span>Quantité : 1</span>

					<button
						type="button"
						@click="phase = 1"
					>
						+ Ajouter
					</button>
				</div>
			</section>

			<div
				class="render-process__arrow"
				:class="{ passed: phase >= 1 }"
				aria-hidden="true"
			>
				→
			</div>

			<section :class="{ active: phase === 1 }">
				<span class="render-process__number">02</span>

				<h2>Render</h2>

				<p>React exécute le composant et décrit la prochaine interface.</p>

				<div class="render-process__component">
					<code>QuantitySelector</code>

					<span>quantité : {{ phase >= 1 ? 2 : 1 }}</span>
				</div>

				<small>Le DOM reste inchangé.</small>
			</section>

			<div
				class="render-process__arrow"
				:class="{ passed: phase >= 2 }"
				aria-hidden="true"
			>
				→
			</div>

			<section :class="{ active: phase === 2 }">
				<span class="render-process__number">03</span>

				<h2>Commit</h2>

				<p>React applique au DOM les modifications nécessaires.</p>

				<div class="render-process__dom">
					<span>Keyboard</span>

					<strong>Quantité : {{ phase >= 2 ? 2 : 1 }}</strong>

					<span>25 € / unité</span>
				</div>
			</section>
		</div>

		<div class="render-process__navigation">
			<button
				type="button"
				:disabled="phase === 0"
				@click="phase--"
			>
				← Précédent
			</button>

			<span>{{ phase + 1 }} / 3</span>

			<button
				type="button"
				:disabled="phase === 2"
				@click="phase++"
			>
				Suivant →
			</button>
		</div>
	</div>
</template>

<style scoped lang="scss">
.render-process {
  &__phases {
    display: grid;
    grid-template-columns: 1fr 32px 1fr 32px 1fr;
    align-items: start;
    gap: 5px;
  }
  section {
    min-width: 0;
    border-top: 4px solid var(--color-border);
    padding: 12px 5px 0;
    transition: border-color 200ms ease;
  }
  section.active {
    border-color: var(--color-primary-strong);
  }
  &__number {
    color: var(--color-muted);
    font-size: 0.7rem;
    font-weight: 800;
  }
  h2 {
    margin: 3px 0 8px;
    font-size: 1.25rem;
  }
  p {
    min-height: 52px;
    margin: 0 0 12px;
    font-size: 0.8rem;
    line-height: 1.35;
  }
  &__arrow {
    padding-top: 96px;
    color: var(--color-border);
    font-size: 1.6rem;
    text-align: center;
    transition: color 200ms ease;
  }
  &__arrow.passed {
    color: var(--color-primary-strong);
  }
  &__interaction, &__component, &__dom {
    display: flex;
    min-height: 72px;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 10px 13px;
    font-size: 0.8rem;
  }
  &__interaction {
    align-items: flex-start;
  }
  &__interaction button, &__navigation button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 5px 10px;
    color: var(--color-primary-strong);
    font-size: 0.75rem;
    font-weight: 800;
    cursor: pointer;
  }
  &__component code {
    font-size: 0.75rem;
  }
  &__dom strong {
    color: var(--color-primary-strong);
  }
  small {
    display: block;
    margin-top: 6px;
    color: var(--color-muted);
    font-size: 0.7rem;
  }
  &__navigation {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 18px;
    margin-top: 22px;
    color: var(--color-muted);
    font-size: 0.75rem;
  }
  &__navigation button:disabled {
    opacity: 0.35;
    cursor: default;
  }
}
</style>
