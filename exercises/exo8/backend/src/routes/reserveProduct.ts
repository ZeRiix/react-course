import { useRouteBuilder } from "@duplojs/http";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { products, reservations } from "../database";

const reservationLimit = 3;
const emptyStock = 0;
const oneUnit = 1;

export const reserveProduct = useRouteBuilder("POST", "/reserve-product")
	.extract({
		body: DDataStructure.object({
			productId: DDataStructure.number(),
		}),
	})
	.handler(({ body }, { response }) => {
		const product = products.find((item) => item.id === body.productId);

		if (!product) {
			return response.notFound("product.notFound");
		}

		const reservation = reservations.find(
			(item) => item.product.id === product.id,
		);

		if (reservation && reservation.quantity >= reservationLimit) {
			return response.conflict("product.limitReached");
		}

		if (product.stock <= emptyStock) {
			return response.conflict("product.outOfStock");
		}

		const updatedProduct = {
			...product,
			stock: product.stock - oneUnit,
		};
		products[products.indexOf(product)] = updatedProduct;

		if (reservation) {
			reservations[reservations.indexOf(reservation)] = {
				product: updatedProduct,
				quantity: reservation.quantity + oneUnit,
			};
		} else {
			reservations.push({
				product: updatedProduct,
				quantity: oneUnit,
			});
		}

		return response.noContent("product.reserved");
	});
