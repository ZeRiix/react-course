import * as DDataStructure from "@duplojs/lang/dataStructure";

export const productStructure = DDataStructure.object({
	id: DDataStructure.number(),
	name: DDataStructure.string(),
	description: DDataStructure.string(),
	price: DDataStructure.number(),
	stock: DDataStructure.number(),
});

export type Product = DDataStructure.StructureValue<typeof productStructure>;
