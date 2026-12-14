import type { Product } from "@/products";

export interface ProductCardProps {
	product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
	return (
		<label className="product-card">
			<span>{product.name} · {product.price} €</span>
			<input type="checkbox" aria-label={`Sélectionner ${product.name}`} />
		</label>
	);
}
