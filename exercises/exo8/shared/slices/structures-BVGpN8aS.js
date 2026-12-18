import { t as __exportAll } from "./rolldown-runtime-D3KUYPsf.js";
import * as DDataStructure from "@duplojs/lang/dataStructure";
// backend/src/structures/product.ts
const productStructure = DDataStructure.object({
	id: DDataStructure.number(),
	name: DDataStructure.string(),
	description: DDataStructure.string(),
	price: DDataStructure.number(),
	stock: DDataStructure.number()
});
// backend/src/structures/reservation.ts
const reservationStructure = DDataStructure.object({
	product: productStructure,
	quantity: DDataStructure.number()
});
// backend/src/structures.ts
var structures_exports = /* @__PURE__ */ __exportAll({
	productStructure: () => productStructure,
	reservationStructure: () => reservationStructure
});
export { reservationStructure as n, productStructure as r, structures_exports as t };
