<script setup lang="ts">
import { ref } from "vue";

const activeView = ref<"illustration" | "code">("illustration");
</script>

<template>
	<div class="illustration-code-switch">
		<div
			class="illustration-code-switch__controls"
			aria-label="Vue affichée"
		>
			<button
				type="button"
				:aria-pressed="activeView === 'illustration'"
				@click="activeView = 'illustration'"
			>
				Illustration
			</button>

			<button
				type="button"
				:aria-pressed="activeView === 'code'"
				@click="activeView = 'code'"
			>
				Code
			</button>
		</div>

		<div class="illustration-code-switch__surface">
			<Transition name="switch-view">
				<div
					v-show="activeView === 'illustration'"
					class="illustration-code-switch__view"
				>
					<slot name="illustration" />
				</div>
			</Transition>

			<Transition name="switch-view">
				<div
					v-show="activeView === 'code'"
					class="illustration-code-switch__view"
				>
					<slot name="code" />
				</div>
			</Transition>
		</div>
	</div>
</template>

<style scoped lang="scss">
.illustration-code-switch {
  &__controls {
    display: flex;
    justify-content: flex-end;
    gap: 4px;
    height: 32px;
    margin-bottom: 10px;
  }

  &__controls button {
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    padding: 5px 12px;
    color: var(--color-muted);
    font-size: 0.75rem;
    font-weight: 700;
    cursor: pointer;
  }

  &__controls button[aria-pressed="true"] {
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
  }

  &__surface {
    position: relative;
    height: 315px;
  }

  &__view {
    position: absolute;
    inset: 0;
  }
}

.switch-view-enter-active,
.switch-view-leave-active {
  transition: opacity 160ms ease;
}

.switch-view-enter-from,
.switch-view-leave-to {
  opacity: 0;
}
</style>
