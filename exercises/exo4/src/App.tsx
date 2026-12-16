import { CartItem } from "@/components/CartItem";
import { products } from "@/products";

export function App() {
	return (
		<main className="app">
			<h1>Panier</h1>

			<section
				className="cart"
				aria-label="Produits du panier"
			>
				{
					products.map(
						(product) => (
							<CartItem
								key={product.id}
								product={product}
							/>
						),
					)
				}

				<div className="cart__total">
					<strong>Total</strong>
					<strong>— €</strong>
				</div>
			</section>
		</main>
	);
}
