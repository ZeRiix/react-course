import { Link } from "@tanstack/react-router";
import { catalogRoute } from "@/domains/product/pages/catalog/router";
import { useCart } from "./useCart";

export function CartPage() {
	const { lines, total, increase, decrease, remove } = useCart();

	return (
		<>
			<h1>Panier</h1>

			{!lines.length && <p>Votre panier est vide.</p>}

			{lines.map(({ product, quantity }) => (
				<article
					key={product.id}
					className="cart-line"
				>
					<div>
						<h2>{product.name}</h2>

						<p>{product.price} €</p>
					</div>

					<div className="cart-actions">
						<button
							type="button"
							aria-label={`Diminuer la quantité de ${product.name}`}
							onClick={() => void decrease(product.id)}
						>
							−
						</button>

						<span>{quantity}</span>

						<button
							type="button"
							aria-label={`Augmenter la quantité de ${product.name}`}
							onClick={() => void increase(product.id)}
						>
							+
						</button>

						<button
							type="button"
							onClick={() => void remove(product.id)}
						>
							Retirer
						</button>
					</div>
				</article>
			))}

			<p className="price">Total : {total} €</p>

			<Link to={catalogRoute.to}>Retour au catalogue</Link>
		</>
	);
}
