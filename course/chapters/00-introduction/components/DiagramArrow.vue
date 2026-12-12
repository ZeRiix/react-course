<script setup lang="ts">
withDefaults(defineProps<{
	direction?: "right" | "up";
}>(), {
	direction: "right",
});
</script>

<template>
	<svg
		class="diagram-arrow"
		:class="{ 'diagram-arrow--up': direction === 'up' }"
		viewBox="0 0 32 32"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M4 16h23 M20 9l7 7-7 7" />
	</svg>
</template>

<style scoped>
.diagram-arrow {
  display: block;
  width: 30px;
  height: 30px;
  color: var(--color-primary-strong);
}

.diagram-arrow--up {
  transform: rotate(-90deg);
}
</style>
