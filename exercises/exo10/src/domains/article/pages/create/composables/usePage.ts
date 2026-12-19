import { useNavigate } from "@tanstack/react-router";
import type { SubmitEvent } from "react";
import { detailRoute } from "../../detail/router";
import { useForm } from "./useForm";

export function usePage() {
	const form = useForm();
	const navigate = useNavigate();

	function submit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		const article = form.submit();

		if (article) {
			void navigate({
				to: detailRoute.to,
				params: { articleId: article.id },
			});
		}
	}

	return {
		form,
		submit,
	};
}
