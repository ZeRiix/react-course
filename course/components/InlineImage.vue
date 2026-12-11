<script setup lang="ts">
import { useSlideAsset } from "../composables/useSlideAsset";

const props = withDefaults(
	defineProps<{
		src?: string;
		alt?: string;
		placeholder?: string;
		fit?: "contain" | "cover";
	}>(),
	{
		alt: "",
		placeholder: "Capture à ajouter.",
		fit: "contain",
	},
);

const image = useSlideAsset(() => props.src);
</script>

<template>
	<figure class="course-inline-image">
		<img
			v-if="image"
			class="course-inline-image__asset"
			:class="fit === 'cover' ? 'course-inline-image__asset--cover' : ''"
			:src="image"
			:alt="alt"
		/>

		<div
			v-else
			class="course-inline-image__placeholder"
		>
			{{ placeholder }}
		</div>
	</figure>
</template>
