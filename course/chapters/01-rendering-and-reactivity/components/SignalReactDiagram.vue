<script setup lang="ts">
import { ref } from "vue";

const initialQuantity = 1;
const quantity = ref(initialQuantity);
</script>

<template>
	<div class="signal-demo">
		<div class="signal-demo__flow">
			<div class="signal-demo__node">
				<small>Signal autonome</small>

				<code>quantity.value</code>

				<strong>{{ quantity }}</strong>

				<button
					type="button"
					@click="quantity++"
				>
					Modifier +
				</button>
			</div>

			<span>→</span>

			<div class="signal-demo__node">
				<small>Adaptateur</small>

				<strong>Preact Signals</strong>

				<span>notifie l'abonné</span>
			</div>

			<span>→</span>

			<div class="signal-demo__node">
				<small>React</small>

				<strong>QuantitySelector</strong>

				<span>nouveau rendu</span>
			</div>

			<span>→</span>

			<div class="signal-demo__node">
				<small>DOM</small>

				<strong>{{ quantity }}</strong>
			</div>
		</div>

		<p>La modification peut venir de l'extérieur du composant. L'adaptateur demande son actualisation.</p>
	</div>
</template>
