import { batch, useComputed, useSignal } from "@preact/signals-react";
import { products } from "@/products";

const noResults = 0;
const pluralThreshold = 1;

export function App() {
	const search = useSignal("");
	const availableOnly = useSignal(false);

	const visibleProducts = useComputed(() => {
		const searchTerm = search.value.trim().toLowerCase();

		return products.filter((product) => (
			product.name.toLowerCase().includes(searchTerm)
			&& (!availableOnly.value || product.isAvailable)
		));
	});

	function resetFilters() {
		batch(() => {
			search.value = "";
			availableOnly.value = false;
		});
	}

	return (
		<main className="app">
			<section className="catalog" aria-labelledby="catalog-title">
				<h1 id="catalog-title">Catalogue de produits</h1>

				<div className="catalog__search">
					<input
						type="search"
						aria-label="Rechercher un produit"
						placeholder="Rechercher un produit"
						value={search.value}
						onChange={(event) => {
							search.value = event.currentTarget.value;
						}}
					/>

					<button type="button" onClick={resetFilters}>
						Réinitialiser
					</button>
				</div>

				<div className="catalog__filters">
					<label>
						<input
							type="checkbox"
							checked={availableOnly.value}
							onChange={(event) => {
								availableOnly.value = event.currentTarget.checked;
							}}
						/>
						Produits disponibles uniquement
					</label>

					<span aria-live="polite">
						{visibleProducts.value.length} résultat{visibleProducts.value.length > pluralThreshold ? "s" : ""}
					</span>
				</div>

				{visibleProducts.value.length === noResults
					? (
						<p className="catalog__empty">Aucun produit ne correspond aux filtres.</p>
					)
					: (
						<div className="catalog__products">
							{visibleProducts.value.map((product) => (
								<article className="catalog__product" key={product.id}>
									<span>{product.name} · {product.price} €</span>

									<span>{product.isAvailable ? "Disponible" : "Indisponible"}</span>
								</article>
							))}
						</div>
					)}
			</section>
		</main>
	);
}
