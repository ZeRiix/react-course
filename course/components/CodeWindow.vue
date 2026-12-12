<script setup lang="ts">
withDefaults(defineProps<{
	filename: string;
	controls?: "muted" | "accent";
}>(), {
	controls: "muted",
});
</script>

<template>
	<div class="code-window">
		<div class="code-window__bar">
			<div
				class="code-window__controls"
				:class="`code-window__controls--${controls}`"
				aria-hidden="true"
			>
				<span />

				<span />

				<span />
			</div>

			<span class="code-window__filename">{{ filename }}</span>
		</div>

		<div class="code-window__content">
			<slot />
		</div>
	</div>
</template>
