import * as DDataStructure from "@duplojs/lang/dataStructure";
import { productStructure } from "./product";

export const reservationStructure = DDataStructure.object({
	product: productStructure,
	quantity: DDataStructure.number(),
});

export type Reservation = DDataStructure.StructureValue<
	typeof reservationStructure
>;
