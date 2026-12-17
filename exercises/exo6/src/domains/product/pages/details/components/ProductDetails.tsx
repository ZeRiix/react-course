import type { Product } from "@/domains/product/products";

interface Props {
	product: Product;
}

export function ProductDetails({ product }: Props) {
	return (
		<article>
			<h1>{product.name}</h1>
			<p className="price">{product.price} €</p>
			<p>{product.description}</p>
		</article>
	);
}
