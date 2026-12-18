import { useRouteBuilder } from "@duplojs/http";
import { products, productsPerPage } from "../database";

export const findProductPageDetails = useRouteBuilder("POST", "/find-product-page-details")
	.handler(
		(__, { response }) => response.ok("product.pageDetails", {
			productCount: products.length,
			pageCount: Math.ceil(products.length / productsPerPage),
			productsPerPage,
		}),
	);
