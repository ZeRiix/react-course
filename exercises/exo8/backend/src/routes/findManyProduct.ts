import { useRouteBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { products, productsPerPage } from "../database";

const firstPage = 1;

export const findManyProduct = useRouteBuilder("POST", "/find-many-product")
	.extract({
		body: DDataStructure.object({
			page: DDataStructure.number(),
		}),
	})
	.handler(({ body }, { response }) => {
		if (!Number.isInteger(body.page) || body.page < firstPage) {
			return response.badRequest("product.invalidPage");
		}

		const start = (body.page - firstPage) * productsPerPage;

		return response.ok(
			"product.findMany",
			products.slice(start, start + productsPerPage),
		);
	});
