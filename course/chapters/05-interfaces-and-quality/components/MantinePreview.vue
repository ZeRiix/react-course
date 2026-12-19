<script setup lang="ts">
import { createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
	Button,
	type ButtonProps,
	MantineProvider,
	MultiSelect,
	NumberInput,
	Stack,
	Switch,
	TextInput,
} from "@mantine/core";
import mantineStyles from "@mantine/core/styles.css?inline";
import { onBeforeUnmount, ref } from "vue";

const frame = ref<HTMLIFrameElement>();
let root: Root | undefined = undefined;

function mountPreview() {
	const document = frame.value?.contentDocument;
	const container = document?.getElementById("preview");

	if (!document || !container) {
		return;
	}

	const styles = document.createElement("style");
	styles.textContent = `${mantineStyles}\nbody { margin: 0; padding: 18px; }`;
	document.head.appendChild(styles);

	root = createRoot(container);
	root.render(
		createElement(
			MantineProvider,
			{ getRootElement: () => document.documentElement },
			createElement(
				Stack,
				{ gap: "sm" },
				createElement(TextInput, {
					label: "Nom",
					placeholder: "Nom du produit",
				}),
				createElement(NumberInput, {
					label: "Quantité",
					defaultValue: 2,
					min: 0,
				}),
				createElement(MultiSelect, {
					label: "Catégories",
					data: ["Accessoires", "Informatique", "Maison"],
					defaultValue: ["Informatique"],
				}),
				createElement(Switch, {
					label: "Disponible",
					defaultChecked: true,
				}),
				createElement(Button as ComponentType<ButtonProps>, { children: "Enregistrer" }),
			),
		),
	);
}

onBeforeUnmount(() => root?.unmount());
</script>

<template>
	<iframe
		ref="frame"
		class="mantine-preview"
		title="Aperçu de composants Mantine"
		srcdoc="<!doctype html><html><head></head><body><div id='preview'></div></body></html>"
		@load="mountPreview"
	/>
</template>
