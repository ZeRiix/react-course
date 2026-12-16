import type { Product } from "@/products";

export interface CartItemProps {
	product: Product;
}

export function CartItem({ product }: CartItemProps) {
	return (
		<div className="cart__product">
			<div className="cart__description">
				<strong>{product.name}</strong>

				<span>{product.price} € / unité</span>
			</div>

			<div
				className="cart__quantity"
				aria-label={`Quantité de ${product.name}`}
			>
				<button
					type="button"
					aria-label={`Diminuer la quantité de ${product.name}`}
				>
					−
				</button>

				<strong>{product.quantity}</strong>

				<button
					type="button"
					aria-label={`Augmenter la quantité de ${product.name}`}
				>
					+
				</button>
			</div>

			<button
				className="cart__remove"
				type="button"
				aria-label={`Retirer ${product.name}`}
			>
				Retirer
			</button>
		</div>
	);
}
