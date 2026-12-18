import { products } from "@/domains/product/products";

export function useCatalog() {
	function addProduct(_productId: string) {}

	return {
		products,
		addProduct,
	};
}
