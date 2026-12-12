<script setup lang="ts">
import { useSlideAsset } from "../composables/useSlideAsset";

const props = withDefaults(defineProps<{
	href: string;
	label?: string;
}>(), {
	label: "Download",
});

const url = useSlideAsset(() => props.href);
</script>

<template>
	<a
		class="course-download"
		:href="url"
		download
	>
		<svg
			class="course-action__icon"
			viewBox="0 0 24 24"
			aria-hidden="true"
		>
			<path d="M12 3v12m-4-4 4 4 4-4" />

			<path d="M5 17v3h14v-3" />
		</svg>

		<span>{{ label }}</span>
	</a>
</template>
