import type { Product } from "@/domains/product/products";

export interface CartLine {
	product: Product;
	quantity: number;
}

export function useCart() {
	const lines: CartLine[] = [];

	function increase(_productId: string) {}
	function decrease(_productId: string) {}
	function remove(_productId: string) {}

	return {
		lines,
		total: 0,
		increase,
		decrease,
		remove,
	};
}
