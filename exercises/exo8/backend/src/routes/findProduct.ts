import { useRouteBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { products } from "../database";
import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";

export const findProduct = useRouteBuilder("POST", "/find-product")
	.extract({
		body: DDataStructure.object({
			productId: DDataStructure.number(),
		}),
	})
	.handler(
		({ body }, { response }) => DCommon.pipe(
			products,
			DArray.find(
				(product) => product.id === body.productId,
			),
			DCommon.when(
				DCommon.truthy,
				(product) => response.ok("product.found", product),
			),
			DCommon.when(
				DCommon.falsy,
				() => response.notFound("product.notFound"),
			),
		),
	);
