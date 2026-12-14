import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import type { Product } from "@/products";

export interface TheCatalogProps {
	products: Product[];
}

export function TheCatalog({ products }: TheCatalogProps) {
	return (
		<section className="catalog" aria-label="Catalogue de produits">
			<SearchBar />
			<p className="catalog__count">0 produit sélectionné</p>
			<ul className="catalog__products">
				{
					products.map(
						(product) => (
							<li key={product.id}>
								<ProductCard product={product} />
							</li>
						),
					)
				}
			</ul>
		</section>
	);
}
