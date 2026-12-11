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
			<span aria-hidden="true">↗</span>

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
