<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";

const props = withDefaults(defineProps<{
	href: string;
	label?: string;
}>(), {
	label: "Copier le lien",
});
const STATUS_DURATION_MS = 2500;
const status = ref<"idle" | "copied" | "error">("idle");
let timer: ReturnType<typeof setTimeout> | undefined = undefined;

async function copy() {
	clearTimeout(timer);
	try {
		await navigator.clipboard.writeText(props.href);
		status.value = "copied";
	} catch {
		status.value = "error";
	}
	timer = setTimeout(() => {
		status.value = "idle";
	}, STATUS_DURATION_MS);
}

onBeforeUnmount(() => void clearTimeout(timer));
</script>

<template>
	<span class="course-copy-link">
		<button
			class="course-copy-link__button"
			type="button"
			@click="copy"
		>
			<svg
				class="course-action__icon"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					v-if="status === 'copied'"
					d="m5 12 4 4L19 6"
				/>

				<template v-else>
					<rect
						x="8"
						y="8"
						width="12"
						height="12"
						rx="2"
					/>

					<path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
				</template>
			</svg>

			<span>{{ label }}</span>
		</button>

		<span
			class="course-copy-link__status"
			role="status"
			aria-live="polite"
		>
			{{ status === 'copied' ? 'Lien copié' : status === 'error' ? 'Impossible de copier le lien' : '' }}
		</span>
	</span>
</template>
