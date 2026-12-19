import { createElement, type ComponentProps, type ComponentType } from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { Button, type ButtonProps, Group, MultiSelect, NumberInput, SimpleGrid, Stack, TextInput } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { usePage } from "./usePage";

const technicianOptions = ["Alex Morgan", "Sam Taylor", "Robin Lee"];
const firstErrorIndex = 0;

export function InterventionForm() {
	useSignals();
	const page = usePage();

	return createElement(
		"form",
		{
			noValidate: true,
			onSubmit: page.submit,
		},
		createElement(
			Stack,
			{ gap: "xs" },
			createElement(TextInput, {
				label: "Désignation",
				value: page.designation.value,
				onChange: (event) => {
					page.designation.value = event.currentTarget.value;
				},
				error: page.errors.value.designation?.[firstErrorIndex],
			}),
			createElement(
				SimpleGrid,
				{
					cols: 2,
					spacing: "xs",
				},
				createElement(NumberInput<number>, {
					label: "Durée (min)",
					value: page.duration.value,
					onChange: (value) => {
						page.duration.value = value;
					},
					error: page.errors.value.duration?.[firstErrorIndex],
				}),
				createElement(DatePickerInput<"default">, {
					label: "Date prévue",
					value: page.plannedDate.value,
					onChange: (value) => {
						page.plannedDate.value = value;
					},
					error: page.errors.value.plannedDate?.[firstErrorIndex],
					popoverProps: {
						withinPortal: false,
						trapFocus: false,
					},
				}),
			),
			createElement(MultiSelect<string>, {
				label: "Techniciens",
				data: technicianOptions,
				value: page.technicians.value,
				onChange: (value) => {
					page.technicians.value = value;
				},
				error: page.errors.value.technicians?.[firstErrorIndex],
				comboboxProps: { withinPortal: false },
			}),
			createElement(
				Group,
				{
					justify: "space-between",
					align: "center",
				},
				createElement(Button as ComponentType<ButtonProps & ComponentProps<"button">>, {
					type: "submit",
					size: "xs",
					children: "Créer",
				}),
				Boolean(page.interventions.value.length) && createElement(
					"small",
					{ role: "status" },
					`${page.interventions.value.length} intervention(s) créée(s)`,
				),
			),
		),
	);
}
