import { useSignal } from "@preact/signals-react";
import * as zod from "zod";
import { useArticle } from "@/domains/article/composables/useArticle";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";

const minimumTitleLength = 3;
const maximumTitleLength = 80;
const minimumContentLength = 10;
const maximumContentLength = 500;

const articleSchema = zod.object({
	title: zod.string().trim()
		.min(minimumTitleLength, "Le titre doit contenir au moins 3 caractères.")
		.max(maximumTitleLength, "Le titre ne peut pas dépasser 80 caractères."),
	content: zod.string().trim()
		.min(minimumContentLength, "Le contenu doit contenir au moins 10 caractères.")
		.max(maximumContentLength, "Le contenu ne peut pas dépasser 500 caractères."),
});

interface FieldErrors {
	title?: string;
	content?: string;
}

export function useForm() {
	const { addArticle } = useArticle();
	const title = useSignal("");
	const content = useSignal("");
	const errors = useSignal<FieldErrors>({});

	function submit() {
		const result = articleSchema.safeParse({
			title: title.value,
			content: content.value,
		});

		if (!result.success) {
			const fields = zod.flattenError(result.error).fieldErrors;

			const titleError = DCommon.pipe(
				fields.title,
				DArray.coalescing,
				DArray.first,
			);
			const contentError = DCommon.pipe(
				fields.title,
				DArray.coalescing,
				DArray.first,
			);

			errors.value = {
				title: titleError,
				content: contentError,
			};

			return;
		}

		errors.value = {};
		return addArticle(result.data.title, result.data.content);
	}

	return {
		title,
		content,
		errors,
		submit,
	};
}
