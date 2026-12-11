<script setup lang="ts">
import { computed } from "vue";
import { useFrontmatter } from "../composables/useFrontmatter";
import { useSlideAsset } from "../composables/useSlideAsset";

const DEFAULT_GRID_UNITS = 4;
const WIDE_GRID_UNITS = 6;
const MIN_COLUMN_SPAN = 1;

export interface VisualContentFrontmatter {
	kicker?: string;
	title?: string;
	image?: string;
	imageAlt?: string;
	imageCaption?: string;
	imageSide?: "left" | "right";
	imageFit?: "contain" | "cover";
	contentSpan?: number;
	gridUnits?: typeof DEFAULT_GRID_UNITS | typeof WIDE_GRID_UNITS;
	placeholder?: string;
}

const frontmatter = useFrontmatter<VisualContentFrontmatter>();
const image = useSlideAsset(() => frontmatter.value.image);

const gridStyle = computed(() => {
	const contentSpan = frontmatter.value.contentSpan;

	if (!contentSpan) {
		return undefined;
	}

	const units = frontmatter.value.gridUnits === WIDE_GRID_UNITS ? WIDE_GRID_UNITS : DEFAULT_GRID_UNITS;
	const safeContentSpan = Math.min(Math.max(contentSpan, MIN_COLUMN_SPAN), units - MIN_COLUMN_SPAN);
	const imageSpan = units - safeContentSpan;
	const contentColumn = `minmax(0, ${safeContentSpan}fr)`;
	const imageColumn = `minmax(330px, ${imageSpan}fr)`;

	return {
		gridTemplateColumns: frontmatter.value.imageSide === "left"
			? `${imageColumn} ${contentColumn}`
			: `${contentColumn} ${imageColumn}`,
	};
});
</script>

<template>
	<section class="course-slide course-visual course-light">
		<header class="course-header">
			<span class="course-kicker">{{ frontmatter.kicker || 'Concepts' }}</span>

			<h1>{{ frontmatter.title }}</h1>
		</header>

		<div
			class="course-visual__grid"
			:class="frontmatter.imageSide === 'left' ? 'course-visual__grid--image-left' : ''"
			:style="gridStyle"
		>
			<article class="course-prose course-visual__content">
				<slot />
			</article>

			<figure class="course-visual__figure">
				<img
					v-if="image"
					class="course-visual__image"
					:class="frontmatter.imageFit === 'cover' ? 'course-visual__image--cover' : ''"
					:src="image"
					:alt="frontmatter.imageAlt || ''"
				/>

				<div
					v-else
					class="course-visual__placeholder"
				>
					<span>Capture à ajouter</span>

					<p>{{ frontmatter.placeholder || 'Ajouter une image ciblée pour illustrer la notion.' }}</p>
				</div>

				<figcaption v-if="frontmatter.imageCaption">
					{{ frontmatter.imageCaption }}
				</figcaption>
			</figure>
		</div>
	</section>
</template>
