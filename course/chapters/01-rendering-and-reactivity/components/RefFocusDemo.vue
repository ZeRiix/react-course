<script setup lang="ts">
import { ref } from "vue";

const input = ref<HTMLInputElement | null>(null);
</script>

<template>
	<div class="ref-focus">
		<label for="ref-search">Recherche</label>

		<input
			id="ref-search"
			ref="input"
			placeholder="Rechercher un produit"
		/>

		<button
			type="button"
			@click="input?.focus()"
		>
			Focus
		</button>
	</div>
</template>

<style scoped lang="scss">
.ref-focus {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  input {
    min-width: 0;
    width: 180px;
    border: var(--border-thin);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    padding: 7px;
  }
  button {
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 7px 10px;
    color: var(--color-primary-strong);
    font-weight: 700;
    cursor: pointer;
  }
}
</style>
