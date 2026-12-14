export function SearchBar() {
	return (
		<div className="search-bar">
			<input
				type="search"
				aria-label="Rechercher un produit"
				placeholder="Rechercher un produit"
			/>
			<button type="button">Réinitialiser</button>
		</div>
	);
}
