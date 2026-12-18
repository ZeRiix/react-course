import { Link } from "@tanstack/react-router";
import { catalogRoute } from "@/domains/product/pages/catalog/router";
import { useDetails } from "./useDetails";

export function DetailsPage() {
	const { product, addProduct } = useDetails();

	return (
		<>
			<Link to={catalogRoute.to}>Retour au catalogue</Link>

			{product
				? (
					<>
						<h1>{product.name}</h1>

						<p>{product.description}</p>

						<p className="price">{product.price} €</p>

						<button
							type="button"
							onClick={() => void addProduct(product.id)}
						>
							Ajouter au panier
						</button>
					</>
				)
				: <h1>Produit introuvable</h1>}
		</>
	);
}
