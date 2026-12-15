<script setup lang="ts">
import { nextTick, ref } from "vue";

interface LifecycleEvent {
	id: number;
	label: string;
	detail: string;
}

const initialCount = 0;
const initialInstance = 0;
const timeline = ref<HTMLElement | null>(null);
const isVisible = ref(false);
const count = ref(initialCount);
const instance = ref(initialInstance);
const events = ref<LifecycleEvent[]>([]);
let nextEventId = initialInstance;

function addEvent(label: string, detail: string) {
	events.value.push({
		id: nextEventId++,
		label,
		detail,
	});
	void nextTick(() => {
		timeline.value?.scrollTo({
			left: timeline.value.scrollWidth,
			behavior: "smooth",
		});
	});
}

function toggle() {
	if (isVisible.value) {
		isVisible.value = false;
		addEvent("Démontage", "Retiré du DOM · état détruit");
		return;
	}

	instance.value++;
	count.value = initialCount;
	events.value = [];
	isVisible.value = true;
	addEvent("Montage", "État initial : 0 · rendu · insertion DOM");
}

function increment() {
	count.value++;
	addEvent("Mise à jour", `Rendu · commit : ${count.value}`);
}

function reset() {
	isVisible.value = false;
	count.value = initialCount;
	instance.value = initialInstance;
	events.value = [];
}
</script>

<template>
	<div class="lifecycle">
		<div class="lifecycle__top">
			<div class="lifecycle__interface">
				<span class="lifecycle__label">Interface</span>

				<div class="lifecycle__buttons">
					<button
						type="button"
						@click="toggle"
					>
						Toggle
					</button>

					<button
						v-if="isVisible"
						type="button"
						@click="increment"
					>
						{{ count }}
					</button>
				</div>
			</div>

			<div class="lifecycle__tree">
				<span class="lifecycle__label">Arborescence</span>

				<div>
					<code>App</code>

					<span v-if="isVisible">→ <code>Counter</code> · instance {{ instance }} · état {{ count }}</span>
				</div>

				<small v-if="!isVisible">Counter absent de l'arborescence</small>
			</div>

			<button
				class="lifecycle__reset"
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>

		<div class="lifecycle__heading">
			<strong>Cycle de vie de Counter</strong>

			<span>{{ instance ? `Instance ${instance}` : 'En attente du montage' }}</span>
		</div>

		<div
			ref="timeline"
			class="lifecycle__timeline"
			aria-live="polite"
		>
			<TransitionGroup
				name="lifecycle-event"
				tag="div"
				class="lifecycle__events"
			>
				<div
					v-for="event in events"
					:key="event.id"
					class="lifecycle__event"
					:class="{ 'lifecycle__event--end': event.label === 'Démontage' }"
				>
					<strong>{{ event.label }}</strong>

					<span>{{ event.detail }}</span>
				</div>
			</TransitionGroup>
		</div>
	</div>
</template>

<style scoped lang="scss">
.lifecycle {
  display: flex;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  font-size: 0.8rem;
  &__top {
    display: flex;
    align-items: stretch;
    gap: 20px;
  }
  &__interface, &__tree {
    min-height: 92px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 10px 14px;
  }
  &__interface {
    width: 215px;
  }
  &__tree {
    flex: 1;
  }
  &__label {
    display: block;
    margin-bottom: 8px;
    color: var(--color-muted);
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  &__buttons {
    display: flex;
    gap: 8px;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 6px 12px;
    color: var(--color-primary-strong);
    font-weight: 800;
    cursor: pointer;
  }
  &__reset {
    align-self: flex-start;
  }
  &__tree small {
    color: var(--color-muted);
  }
  &__heading {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }
  &__heading span {
    color: var(--color-muted);
    font-size: 0.7rem;
  }
  &__timeline {
    height: 100px;
    flex: none;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }
  &__timeline::-webkit-scrollbar {
    display: none;
  }
  &__events {
    display: flex;
    width: max-content;
    min-width: 100%;
    padding-top: 17px;
  }
  &__event {
    position: relative;
    width: 190px;
    flex: none;
    border-top: 3px solid var(--color-primary-strong);
    padding: 12px 18px 0 0;
  }
  &__event::before {
    position: absolute;
    top: -7px;
    left: 0;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: var(--color-primary-strong);
    content: "";
  }
  &__event--end {
    border-top-color: var(--color-border);
  }
  &__event--end::before {
    border-radius: 0;
    background: var(--color-muted);
  }
  &__event strong, &__event span {
    display: block;
  }
  &__event span {
    margin-top: 3px;
    color: var(--color-muted);
    font-size: 0.7rem;
    line-height: 1.25;
  }
}
.lifecycle-event-enter-active {
  transition: opacity 250ms ease, transform 250ms ease;
}
.lifecycle-event-enter-from {
  opacity: 0;
  transform: translateX(12px);
}
</style>
