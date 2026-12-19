<script setup lang="ts">
import reactLogo from "../../../assets/react.svg";
import preactLogo from "../assets/preact.svg";
import viteLogo from "../assets/vitejs.svg";
import zodLogo from "../assets/zod.svg";
import tanstackLogo from "../assets/tanstack.png";
import zustandLogo from "../assets/zustand.png";
import mantineLogo from "../assets/mantine.svg";
import shadcnLogo from "../assets/shadcn.svg";
import playwrightLogo from "../assets/playwright.svg";
import duploLogo from "../assets/duplojs.svg";
import githubLogo from "../assets/github-icon.svg";
import linkedinLogo from "../assets/linkedin-icon.svg";

const resources = [
	{
		name: "React",
		href: "https://react.dev/",
		logo: reactLogo,
	},
	{
		name: "Preact Signals",
		href: "https://preactjs.com/guide/v10/signals/",
		logo: preactLogo,
	},
	{
		name: "Vite",
		href: "https://vite.dev/",
		logo: viteLogo,
	},
	{
		name: "TanStack Router",
		href: "https://tanstack.com/router/",
		logo: tanstackLogo,
	},
	{
		name: "Zustand",
		href: "https://zustand.docs.pmnd.rs/",
		logo: zustandLogo,
	},
	{
		name: "Zod",
		href: "https://zod.dev/",
		logo: zodLogo,
	},
	{
		name: "Mantine",
		href: "https://mantine.dev/",
		logo: mantineLogo,
	},
	{
		name: "shadcn/ui",
		href: "https://ui.shadcn.com/",
		logo: shadcnLogo,
	},
	{
		name: "Playwright",
		href: "https://playwright.dev/",
		logo: playwrightLogo,
	},
	{
		name: "DuploJS",
		href: "https://duplojs.dev/",
		logo: duploLogo,
	},
];
</script>

<template>
	<div class="course-resources">
		<section class="course-resources__author">
			<div>
				<span class="course-resources__eyebrow">Un cours de</span>

				<h2>William Florentin</h2>
			</div>

			<div class="course-resources__contacts">
				<a
					href="https://github.com/ZeRiix"
					target="_blank"
					rel="noreferrer"
				>
					<img
						:src="githubLogo"
						alt=""
					/> GitHub
				</a>

				<a
					href="https://www.linkedin.com/in/wflorentin/"
					target="_blank"
					rel="noreferrer"
				>
					<img
						:src="linkedinLogo"
						alt=""
					/> LinkedIn
				</a>

				<a
					href="https://github.com/ZeRiix/react-course"
					target="_blank"
					rel="noreferrer"
				>
					<img
						:src="githubLogo"
						alt=""
					/> Dépôt du cours
				</a>
			</div>
		</section>

		<section>
			<h2 class="course-resources__heading">
				Documentations et outils
			</h2>

			<div class="course-resources__grid">
				<a
					v-for="resource in resources"
					:key="resource.name"
					:href="resource.href"
					target="_blank"
					rel="noreferrer"
				>
					<span
						v-if="resource.logo"
						class="course-resources__logo"
					>
						<img
							:src="resource.logo"
							alt=""
						/>
					</span>

					<strong>{{ resource.name }}</strong>

					<svg
						class="course-resources__arrow"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path d="M7 17 17 7M8 7h9v9" />
					</svg>
				</a>
			</div>
		</section>
	</div>
</template>
