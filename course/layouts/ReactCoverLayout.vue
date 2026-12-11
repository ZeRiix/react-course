<script setup lang="ts">
import { useFrontmatter } from "../composables/useFrontmatter";
import reactLogo from "../assets/react.svg";

export interface ReactCoverFrontmatter {
	kicker?: string;
	title?: string;
	subtitle?: string;
	eyebrow?: string;
	trainer?: string;
	institution?: string;
	footerNote?: string;
}

const frontmatter = useFrontmatter<ReactCoverFrontmatter>();
</script>

<template>
	<section class="course-slide react-cover">
		<header class="react-cover__bar">
			<span class="course-kicker">{{ frontmatter.kicker }}</span>

			<span>{{ frontmatter.institution }}</span>
		</header>

		<main class="react-cover__body">
			<div class="react-cover__content">
				<span class="react-cover__eyebrow">{{ frontmatter.eyebrow }}</span>

				<h1>{{ frontmatter.title }}</h1>

				<p>{{ frontmatter.subtitle }}</p>

				<div
					class="react-cover__tags"
					aria-hidden="true"
				>
					<span>Components</span>

					<span>UI</span>

					<span>State</span>
				</div>
			</div>

			<div
				class="react-cover__visual"
				aria-hidden="true"
			>
				<div class="react-cover__window">
					<div class="react-cover__window-bar">
						<span />

						<span />

						<span />

						<small>App.tsx</small>
					</div>

					<div class="react-cover__window-body">
						<img
							:src="reactLogo"
							alt=""
						/>

						<div class="react-cover__line react-cover__line--long" />

						<div class="react-cover__line" />

						<div class="react-cover__line react-cover__line--short" />

						<div class="react-cover__cards">
							<i />

							<i />

							<i />
						</div>
					</div>
				</div>

				<span class="react-cover__badge react-cover__badge--component">&lt;Component /&gt;</span>

				<span class="react-cover__badge react-cover__badge--state">● state updated</span>
			</div>
		</main>

		<footer class="react-cover__bar react-cover__footer">
			<span>{{ frontmatter.trainer }}</span>

			<span>{{ frontmatter.footerNote }}</span>
		</footer>
	</section>
</template>
