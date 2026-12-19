<script setup lang="ts">
import { createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import mantineStyles from "@mantine/core/styles.css?inline";
import datesStyles from "@mantine/dates/styles.css?inline";
import { onBeforeUnmount, ref } from "vue";
import { InterventionForm } from "../examples/intervention/InterventionForm";

const frame = ref<HTMLIFrameElement>();
let root: Root | undefined = undefined;

function mountPreview() {
	const document = frame.value?.contentDocument;
	const container = document?.getElementById("preview");

	if (!document || !container) {
		return;
	}

	const styles = document.createElement("style");
	styles.textContent = `${mantineStyles}\n${datesStyles}\nbody { margin: 0; padding: 14px; }`;
	document.head.appendChild(styles);
	root = createRoot(container);
	root.render(createElement(
		MantineProvider,
		{ getRootElement: () => document.documentElement },
		createElement(InterventionForm),
	));
}

onBeforeUnmount(() => root?.unmount());
</script>

<template>
	<iframe
		ref="frame"
		class="intervention-preview"
		title="Formulaire de création d'une intervention"
		srcdoc="<!doctype html><html><head></head><body><div id='preview'></div></body></html>"
		@load="mountPreview"
	/>
</template>
