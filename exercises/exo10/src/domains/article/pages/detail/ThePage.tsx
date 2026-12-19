import { Link } from "@tanstack/react-router";
import { listRoute } from "../list/router";
import { usePage } from "./composables/usePage";

export function ThePage() {
	const { article } = usePage();

	return (
		<main>
			<Link to={listRoute.to}>← Retour aux articles</Link>
			{article
				? (
					<article>
						<h1>{article.title}</h1>
						<p>{article.content}</p>
					</article>
				)
				: (
					<h1>Article introuvable</h1>
				)}
		</main>
	);
}
