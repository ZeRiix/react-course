<script setup lang="ts">
withDefaults(defineProps<{
	variant?: "configuration" | "requests" | "page";
}>(), {
	variant: "configuration",
});
</script>

<template>
	<div
		class="http-code-columns"
		:class="`http-code-columns--${variant}`"
	>
		<div class="http-code-columns__main">
			<slot />
		</div>

		<div class="http-code-columns__aside">
			<slot name="aside" />
		</div>
	</div>
</template>

<style scoped lang="scss">
.http-code-columns {
	display: grid;
	grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
	gap: 26px;
	align-items: center;

	&--configuration {
		min-height: 100%;
	}

	&--requests {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		gap: 18px;
	}

	&--page {
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
	}

	&__main,
	&__aside {
		min-width: 0;
	}

	:deep(.slidev-code) {
		font-size: 13px;
		line-height: 1.3;
	}

	&--requests :deep(.slidev-code) {
		font-size: 12px;
		line-height: 1.18;
	}

	&--page :deep(.code-window__content) {
		max-height: 348px;
		overflow-y: auto;
	}

	&--page :deep(.slidev-code) {
		font-size: 12px;
		line-height: 1.25;
	}

	:deep(.http-scroll-hint) {
		margin: 6px 0 0;
		color: var(--color-muted);
		font-size: 0.65rem;
	}

	:deep(.http-explanation) {
		display: grid;
		gap: 20px;
	}

	:deep(.http-explanation p) {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.4;
	}

	:deep(.http-explanation strong) {
		display: block;
		color: var(--color-primary-strong);
	}

	:deep(.http-wire) {
		margin-top: 10px;
		padding: 10px 14px;
		border-left: 3px solid var(--color-primary-strong);
		background: var(--color-inverse);
		font-size: 0.8rem;
	}

	:deep(.http-wire pre) {
		margin: 3px 0 0;
		padding: 0;
		border: 0;
		background: transparent;
		font-size: 0.8rem;
		line-height: 1.2;
	}

	:deep(.http-wire code) {
		font-size: 0.8rem;
	}

	:deep(.http-wire .shiki),
	:deep(.http-wire .shiki span) {
		color: var(--shiki-dark);
	}
}
</style>
