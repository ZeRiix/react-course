<script setup lang="ts">
import { computed, ref } from "vue";
import IllustrationCodeSwitch from "../../../components/IllustrationCodeSwitch.vue";

const initialQuantity = 2;
const initialUnitPrice = 25;
const initialRegularPrice = 50;
const initialDiscountPrice = 35;
const mode = ref<"multiple" | "dynamic">("multiple");
const quantity = ref(initialQuantity);
const unitPrice = ref(initialUnitPrice);
const isDiscounted = ref(false);
const regularPrice = ref(initialRegularPrice);
const discountPrice = ref(initialDiscountPrice);
const changedSource = ref("");
const initialChangeCount = 0;
const changeCount = ref(initialChangeCount);

const sources = computed(() => {
	if (mode.value === "multiple") {
		return [
			{
				name: "quantity",
				value: quantity.value,
				active: true,
			},
			{
				name: "unitPrice",
				value: unitPrice.value,
				active: true,
			},
		];
	}

	return [
		{
			name: "isDiscounted",
			value: isDiscounted.value,
			active: true,
		},
		{
			name: "regularPrice",
			value: regularPrice.value,
			active: !isDiscounted.value,
		},
		{
			name: "discountPrice",
			value: discountPrice.value,
			active: isDiscounted.value,
		},
	];
});

const result = computed(() => {
	if (mode.value === "multiple") {
		return quantity.value * unitPrice.value;
	}

	return isDiscounted.value ? discountPrice.value : regularPrice.value;
});

function changeSource(name: string, amount: number) {
	if (name === "quantity") {
		quantity.value += amount;
	}
	if (name === "unitPrice") {
		unitPrice.value += amount;
	}
	if (name === "regularPrice") {
		regularPrice.value += amount;
	}
	if (name === "discountPrice") {
		discountPrice.value += amount;
	}
	if (name === "isDiscounted") {
		isDiscounted.value = !isDiscounted.value;
	}
	changedSource.value = name;
	changeCount.value++;
}

function selectMode(nextMode: "multiple" | "dynamic") {
	mode.value = nextMode;
	changedSource.value = "";
}
</script>

<template>
	<div class="reactive-dependencies">
		<div
			class="reactive-dependencies__modes"
			aria-label="Configuration du graphe"
		>
			<button
				type="button"
				:aria-pressed="mode === 'multiple'"
				@click="selectMode('multiple')"
			>
				Dépendances multiples
			</button>

			<button
				type="button"
				:aria-pressed="mode === 'dynamic'"
				@click="selectMode('dynamic')"
			>
				Dépendances dynamiques
			</button>
		</div>

		<IllustrationCodeSwitch>
			<template #illustration>
				<div class="reactive-dependencies__graph">
					<div class="reactive-dependencies__sources">
						<div
							v-for="source in sources"
							:key="source.name"
							class="reactive-dependencies__source"
							:class="{ inactive: !source.active, changed: changedSource === source.name }"
						>
							<div>
								<code>{{ source.name }}</code>

								<strong>{{ source.value }}</strong>
							</div>

							<div class="reactive-dependencies__controls">
								<button
									v-if="source.name !== 'isDiscounted'"
									type="button"
									:aria-label="`Diminuer ${source.name}`"
									@click="changeSource(source.name, -1)"
								>
									−
								</button>

								<button
									type="button"
									:aria-label="source.name === 'isDiscounted'
										? 'Changer la réduction'
										: `Augmenter ${source.name}`"
									@click="changeSource(source.name, 1)"
								>
									{{ source.name === 'isDiscounted' ? 'Inverser' : '+' }}
								</button>
							</div>
						</div>
					</div>

					<svg
						class="reactive-dependencies__links"
						viewBox="0 0 100 265"
						preserveAspectRatio="none"
						aria-hidden="true"
					>
						<line
							v-for="(source, index) in sources"
							:key="`${source.name}-${changeCount}`"
							x1="0"
							:y1="(index + 0.5) * 265 / sources.length"
							x2="100"
							y2="132.5"
							:class="{
								inactive: !source.active,
								changed: source.active && changedSource === source.name,
							}"
						/>
					</svg>

					<div class="reactive-dependencies__derived">
						<small>Valeur dérivée</small>

						<code><span>{{ mode === 'multiple' ? 'total' : 'price' }}</span></code>

						<strong>{{ result }} €</strong>
					</div>

					<div class="reactive-dependencies__output-link">
						→
					</div>

					<div class="reactive-dependencies__consumer">
						<small>Consommateur</small>

						<strong>{{ result }} €</strong>
					</div>
				</div>

				<p class="reactive-dependencies__caption">
					Les lectures dans le calcul créent les connexions actives. Animation logique, simulation Vue.
				</p>
			</template>

			<template #code>
				<slot
					v-if="mode === 'multiple'"
					name="multiple"
				/>

				<slot
					v-else
					name="dynamic"
				/>
			</template>
		</IllustrationCodeSwitch>
	</div>
</template>

<style scoped lang="scss">
.reactive-dependencies {
  &__modes {
    display: flex;
    gap: 5px;
    float: left;
    position: relative;
    z-index: 1;
  }

  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 5px 9px;
    color: var(--color-primary-strong);
    font-size: .7rem;
    font-weight: 800;
    cursor: pointer;
  }

  &__modes button {
    background: transparent;
    color: var(--color-muted);
  }

  &__modes button[aria-pressed="true"] {
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
  }

  &__graph {
    display: grid;
    height: 265px;
    grid-template-columns: 220px minmax(0, 1fr) 145px 48px 145px;
    grid-template-rows: 265px;
    align-items: center;
  }

  &__sources {
    display: grid;
    height: 100%;
    grid-auto-rows: 1fr;
    align-items: center;
  }

  &__source {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    border-left: 4px solid var(--color-primary-strong);
    background: var(--color-surface);
    padding: 8px;
    transition: opacity 200ms, border-color 200ms;
  }

  &__source.inactive {
    opacity: .48;
  }

  &__source.changed {
    border-color: var(--color-primary);
  }

  &__source code, &__source strong {
    display: block;
    font-size: .75rem;
  }

  &__controls {
    display: flex;
    gap: 3px;
  }

  &__controls button {
    padding: 4px 7px;
  }

  &__links {
    width: 100%;
    height: 265px;
    min-width: 0;
    overflow: visible;
  }

  &__links line {
    stroke: var(--color-primary-strong);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
    transition: opacity 250ms, stroke 250ms;
  }

  &__links line.inactive {
    opacity: .15;
    stroke-dasharray: 4 4;
  }

  &__links line.changed {
    animation: dependency-pulse 450ms ease-out;
  }

  &__derived, &__consumer {
    display: grid;
    gap: 8px;
    border: 2px solid var(--color-primary-strong);
    border-radius: var(--radius-md);
    background: var(--color-primary-soft);
    padding: 14px;
    text-align: center;
  }

  &__consumer {
    border-color: var(--color-border);
    background: var(--color-surface);
  }

  &__derived small, &__consumer small {
    color: var(--color-muted);
    font-size: .67rem;
    font-weight: 800;
  }

  &__derived code {
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1.2;
    font-size: .8rem;
  }

  &__derived code span {
    transform: translateY(4px);
  }

  &__derived strong, &__consumer strong {
    font-size: 1.3rem;
  }

  &__output-link {
    color: var(--color-primary-strong);
    font-size: 1.5rem;
    text-align: center;
  }

  &__caption {
    margin: 4px 0 0;
    color: var(--color-muted);
    font-size: .7rem;
    text-align: center;
  }
}
@keyframes dependency-pulse {
  50% {
    stroke: var(--color-primary);
    stroke-width: 5;
  }
}
</style>
