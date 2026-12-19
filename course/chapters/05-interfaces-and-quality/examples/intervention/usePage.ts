import { useSignal } from "@preact/signals-react";
import type { FormEvent } from "react";
// eslint-disable-next-line id-length
import * as z from "zod";

const minimumDesignationLength = 3;
const maximumDesignationLength = 80;
const minimumTechnicians = 1;

const interventionSchema = z.object({
	designation: z.string().trim()
		.min(minimumDesignationLength, "Au moins 3 caractères")
		.max(maximumDesignationLength, "80 caractères maximum"),
	duration: z.number({ error: "Saisissez une durée" })
		.int("Durée entière requise")
		.positive("Durée positive requise"),
	plannedDate: z.iso.date({ error: "Sélectionnez une date valide" }),
	technicians: z.array(z.string()).min(minimumTechnicians, "Sélectionnez un technicien"),
});

type Intervention = z.infer<typeof interventionSchema>;
type FieldErrors = z.inferFlattenedErrors<typeof interventionSchema>["fieldErrors"];

export function usePage() {
	const designation = useSignal("");
	const duration = useSignal<number | string>("");
	const plannedDate = useSignal<string | null>(null);
	const technicians = useSignal<string[]>([]);
	const errors = useSignal<FieldErrors>({});
	const interventions = useSignal<Intervention[]>([]);

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const result = interventionSchema.safeParse({
			designation: designation.value,
			duration: duration.value,
			plannedDate: plannedDate.value,
			technicians: technicians.value,
		});

		if (!result.success) {
			errors.value = z.flattenError(result.error).fieldErrors;
			return;
		}

		errors.value = {};
		interventions.value = [...interventions.value, result.data];
	}

	return {
		designation,
		duration,
		plannedDate,
		technicians,
		errors,
		interventions,
		submit,
	};
}
