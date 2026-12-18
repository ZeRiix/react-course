import * as DDataStructure from "@duplojs/lang/dataStructure";
declare const productStructure: NoInfer<DDataStructure.ObjectStructure<{
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly stock: number;
}, readonly []>>;
type Product = DDataStructure.StructureValue<typeof productStructure>;
declare const reservationStructure: NoInfer<DDataStructure.ObjectStructure<{
  readonly product: {
    readonly id: number;
    readonly name: string;
    readonly description: string;
    readonly price: number;
    readonly stock: number;
  };
  readonly quantity: number;
}, readonly []>>;
type Reservation = DDataStructure.StructureValue<typeof reservationStructure>;
declare namespace structures_d_exports {
  export { Product, Reservation, productStructure, reservationStructure };
}
export { productStructure as a, Product as i, Reservation as n, reservationStructure as r, structures_d_exports as t };