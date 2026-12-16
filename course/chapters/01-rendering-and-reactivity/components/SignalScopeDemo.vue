<script setup lang="ts">
import { ref } from "vue";

const initialCount = 0;
const secondIndex = 1;
const incrementAmount = 1;
const mode = ref<"shared" | "local">("shared");
const sharedCount = ref(initialCount);
const localCounts = ref([initialCount, initialCount]);
const mounted = ref(true);

function increment(index: number) {
	if (mode.value === "shared") {
		sharedCount.value++;
		return;
	}

	localCounts.value[index] = (localCounts.value[index] ?? initialCount) + incrementAmount;
}

function toggleMount() {
	mounted.value = !mounted.value;
	if (mounted.value) {
		localCounts.value[secondIndex] = initialCount;
	}
}
</script>

<template>
	<div class="signal-demo">
		<div class="signal-demo__controls">
			<button
				type="button"
				:aria-pressed="mode === 'shared'"
				@click="mode = 'shared'"
			>
				Signal partagé
			</button>

			<button
				type="button"
				:aria-pressed="mode === 'local'"
				@click="mode = 'local'"
			>
				Signaux locaux
			</button>

			<button
				type="button"
				@click="toggleMount"
			>
				{{ mounted ? 'Démonter' : 'Remonter' }} Counter 2
			</button>
		</div>

		<div class="signal-demo__scope">
			<div
				v-if="mode === 'shared'"
				class="signal-demo__node signal-demo__shared"
			>
				<small>Module · signal unique</small>

				<code>count</code>

				<strong>{{ sharedCount }}</strong>
			</div>

			<div
				v-for="index in 2"
				:key="index"
				class="signal-demo__instance"
				:class="{ absent: index === 2 && !mounted }"
			>
				<strong>Counter {{ index }}</strong>

				<template v-if="index === 1 || mounted">
					<div
						v-if="mode === 'local'"
						class="signal-demo__node"
					>
						<small>Signal local</small>

						<code>count</code>

						<strong>{{ localCounts[index - 1] }}</strong>
					</div>

					<div
						v-else
						class="signal-demo__link"
					>
						↑ abonnement
					</div>

					<button
						type="button"
						@click="increment(index - 1)"
					>
						Add · {{ mode === 'shared' ? sharedCount : localCounts[index - 1] }}
					</button>
				</template>

				<span v-else>Instance démontée</span>
			</div>
		</div>

		<p>Le signal partagé conserve sa valeur. Au remontage, le signal local repart de 0.</p>
	</div>
</template>
