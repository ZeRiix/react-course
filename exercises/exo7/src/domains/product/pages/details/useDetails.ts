import { products } from "@/domains/product/products";
import { detailsRoute } from "./router";

export function useDetails() {
	const { productId } = detailsRoute.useParams();
	const product = products.find((item) => item.id === productId);

	function addProduct(_productId: string) {}

	return {
		product,
		addProduct,
	};
}
