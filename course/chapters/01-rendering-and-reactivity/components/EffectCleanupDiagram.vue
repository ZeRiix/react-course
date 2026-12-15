<script setup lang="ts">
import { onUnmounted, ref } from "vue";

interface TimelineEvent {
	id: number;
	component: string;
	effect: string;
	timer: string;
	active: boolean;
}

const initialCount = 0;
const initialId = 0;
const slowInterval = 1000;
const fastInterval = 500;
const historyLimit = 6;
const isMounted = ref(false);
const count = ref(initialCount);
const intervalMs = ref(slowInterval);
const events = ref<TimelineEvent[]>([]);
let timer: number | undefined = undefined;
let nextId = initialId;
let timerId = initialId;

function addEvent(component: string, effect: string, active: boolean) {
	events.value = [
		...events.value,
		{
			id: nextId++,
			component,
			effect,
			timer: `Timer ${timerId}`,
			active,
		},
	].slice(-historyLimit);
}

function startTimer() {
	timerId++;
	timer = window.setInterval(() => {
		count.value++;
	}, intervalMs.value);
}

function stopTimer() {
	window.clearInterval(timer);
	timer = undefined;
}

function mount() {
	count.value = initialCount;
	isMounted.value = true;
	startTimer();
	addEvent("Montage · état 0", "Setup", true);
}

function changeInterval() {
	stopTimer();
	addEvent("Prop modifiée", "Cleanup", false);
	intervalMs.value = intervalMs.value === slowInterval ? fastInterval : slowInterval;
	startTimer();
	addEvent("Toujours monté", "Setup", true);
}

function unmount() {
	stopTimer();
	isMounted.value = false;
	addEvent("Démontage", "Cleanup", false);
}

function reset() {
	stopTimer();
	isMounted.value = false;
	count.value = initialCount;
	intervalMs.value = slowInterval;
	events.value = [];
	nextId = initialId;
	timerId = initialId;
}

onUnmounted(stopTimer);
</script>

<template>
	<div class="effect-cleanup">
		<div class="effect-cleanup__top">
			<div class="effect-cleanup__interface">
				<span class="effect-cleanup__label">TickCounter</span>

				<strong>{{ isMounted ? count : 'Absent' }}</strong>

				<span v-if="isMounted"> · mise à jour à chaque incrément</span>

				<span v-if="isMounted"> · intervalMs : {{ intervalMs }} ms</span>
			</div>

			<div class="effect-cleanup__resource">
				<span class="effect-cleanup__label">Ressource externe</span>

				<strong>{{ isMounted ? `Timer ${timerId} actif` : 'Aucun timer actif' }}</strong>
			</div>
		</div>

		<div class="effect-cleanup__controls">
			<button
				type="button"
				:disabled="isMounted"
				@click="mount"
			>
				Monter
			</button>

			<button
				type="button"
				:disabled="!isMounted"
				@click="changeInterval"
			>
				Passer à {{ intervalMs === slowInterval ? fastInterval : slowInterval }} ms
			</button>

			<button
				type="button"
				:disabled="!isMounted"
				@click="unmount"
			>
				Démonter
			</button>

			<button
				type="button"
				@click="reset"
			>
				Réinitialiser
			</button>
		</div>

		<div class="effect-cleanup__timeline">
			<div class="effect-cleanup__row-label">
				Composant
			</div>

			<div class="effect-cleanup__events">
				<div
					v-for="event in events"
					:key="event.id"
					class="effect-cleanup__component-event"
				>
					{{ event.component }}
				</div>
			</div>

			<div class="effect-cleanup__row-label">
				Effet
			</div>

			<div class="effect-cleanup__events">
				<div
					v-for="event in events"
					:key="event.id"
					class="effect-cleanup__effect-event"
					:class="{ 'effect-cleanup__effect-event--active': event.active }"
				>
					<strong>{{ event.effect }}</strong>

					<span>{{ event.timer }}</span>
				</div>
			</div>
		</div>

		<div class="effect-cleanup__caption">
			Les incréments mettent à jour le composant sans recréer le timer.
		</div>
	</div>
</template>

<style scoped lang="scss">
.effect-cleanup {
  display: flex;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  font-size: 0.75rem;
  &__top {
    display: flex;
    gap: 16px;
  }
  &__interface, &__resource {
    flex: 1;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 10px 14px;
  }
  &__label {
    display: block;
    margin-bottom: 5px;
    color: var(--color-muted);
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  &__controls {
    display: flex;
    gap: 8px;
    margin: 12px 0 18px;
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
  &__timeline {
    display: grid;
    grid-template-columns: 100px 1fr;
    row-gap: 12px;
    align-items: center;
  }
  &__row-label {
    font-weight: 800;
  }
  &__events {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    min-height: 38px;
  }
  &__component-event, &__effect-event {
    position: relative;
    border-top: 3px solid var(--color-border);
    padding: 8px 4px 0 0;
    font-size: 0.65rem;
    line-height: 1.2;
  }
  &__component-event::before, &__effect-event::before {
    position: absolute;
    top: -6px;
    left: 0;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--color-muted);
    content: "";
  }
  &__effect-event--active {
    border-color: var(--color-primary-strong);
  }
  &__effect-event--active::before {
    background: var(--color-primary-strong);
  }
  &__effect-event strong, &__effect-event span {
    display: block;
  }
  &__effect-event span {
    color: var(--color-muted);
  }
  &__caption {
    margin-top: 12px;
    color: var(--color-muted);
    font-size: 0.68rem;
  }
}
</style>
