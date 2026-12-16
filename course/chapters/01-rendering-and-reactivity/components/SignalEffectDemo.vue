<script setup lang="ts">
import { ref } from "vue";

const initialQuantity = 1;
const quantity = ref(initialQuantity);
const active = ref(true);
const output = ref([initialQuantity]);

function increment() {
	quantity.value++;
	if (active.value) {
		output.value.push(quantity.value);
	}
}

function reset() {
	quantity.value = initialQuantity;
	active.value = true;
	output.value = [initialQuantity];
}
</script>

<template>
	<div class="signal-demo">
		<div class="signal-demo__flow">
			<div class="signal-demo__node">
				<small>Signal</small>

				<code>quantity.value</code>

				<strong>{{ quantity }}</strong>

				<button
					type="button"
					@click="increment"
				>
					Modifier +
				</button>
			</div>

			<span :class="{ 'signal-demo__inactive': !active }">→</span>

			<div class="signal-demo__node">
				<small>Effet {{ active ? 'abonné' : 'arrêté' }}</small>

				<code>effect</code>

				<button
					type="button"
					:disabled="!active"
					@click="active = false"
				>
					dispose()
				</button>
			</div>

			<span :class="{ 'signal-demo__inactive': !active }">→</span>

			<div class="signal-demo__node">
				<small>Console</small>

				<code>{{ output.join(', ') }}</code>
			</div>
		</div>

		<div class="signal-demo__controls">
			<button
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>

		<p>L'effet s'exécute immédiatement, puis à chaque modification jusqu'à son arrêt.</p>
	</div>
</template>
