import { products } from "@/domains/product/products";
import { ProductCard } from "./components/ProductCard";

export function ThePage() {
	return (
		<main>
			<h1>Catalogue</h1>
			<div className="product-list">
				{products.map(
					(product) => (
						<ProductCard 
							key={product.id} 
							product={product} 
						/>
					),
				)}
			</div>
		</main>
	);
}
