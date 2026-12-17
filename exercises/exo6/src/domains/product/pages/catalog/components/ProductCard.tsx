import type { Product } from "@/domains/product/products";

interface Props {
	product: Product;
}

export function ProductCard({ product }: Props) {
	return (
		<article className="product-card">
			<h2>{product.name}</h2>
			<p>{product.price} €</p>
		</article>
	);
}
