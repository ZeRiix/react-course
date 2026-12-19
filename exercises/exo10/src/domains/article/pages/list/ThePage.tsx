import * as DArray from "@duplojs/lang/array";
import { Link } from "@tanstack/react-router";
import { createArticleRoute } from "../create/router";
import { detailRoute } from "../detail/router";
import { usePage } from "./composables/usePage";

export function ThePage() {
	const page = usePage();

	return (
		<main>
			<header>
				<div>
					<p className="eyebrow">Bibliothèque</p>
					<h1>Articles</h1>
				</div>
				<Link
					className="button"
					to={createArticleRoute.to}
				>
					Créer un article
				</Link>
			</header>
			<label htmlFor="search">Rechercher par titre</label>
			<input
				id="search"
				type="search"
				value={page.search.value}
				onChange={(event) => {
					page.updateSearch(event.currentTarget.value);
				}}
			/>
			{page.visibleArticles.value.length
				? (
					<ul className="articles">
						{DArray.map(
							page.visibleArticles.value,
							(article) => (
								<li key={article.id}>
									<Link
										to={detailRoute.to}
										params={{ articleId: article.id }}
									>
										{article.title}
									</Link>
								</li>
							),
						)}
					</ul>
				)
				: (
					<p>Aucun article ne correspond à votre recherche.</p>
				)}
			<nav aria-label="Pagination">
				<button
					disabled={page.currentPage.value === page.firstPage}
					onClick={page.previous}
				>
					Précédent
				</button>
				<span>Page {page.currentPage.value} sur {page.pageCount.value}</span>
				<button
					disabled={page.currentPage.value === page.pageCount.value}
					onClick={page.next}
				>
					Suivant
				</button>
			</nav>
		</main>
	);
}
