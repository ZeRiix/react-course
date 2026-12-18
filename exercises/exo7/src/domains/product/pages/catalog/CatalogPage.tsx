import { Link } from "@tanstack/react-router";
import { detailsRoute } from "@/domains/product/pages/details/router";
import { useCatalog } from "./useCatalog";

export function CatalogPage() {
	const { products, addProduct } = useCatalog();

	return (
		<>
			<h1>Catalogue</h1>

			<div className="product-list">
				{products.map((product) => (
					<article
						key={product.id}
						className="product-card"
					>
						<h2>
							<Link
								to={detailsRoute.to}
								params={{ productId: product.id }}
							>
								{product.name}
							</Link>
						</h2>

						<p className="price">{product.price} €</p>

						<button
							type="button"
							onClick={() => void addProduct(product.id)}
						>
							Ajouter au panier
						</button>
					</article>
				))}
			</div>
		</>
	);
}
