export interface Product {
	id: number;
	name: string;
	price: number;
}

export const products: Product[] = [
	{
		id: 1,
		name: "Keyboard",
		price: 49,
	},
	{
		id: 2,
		name: "Monitor",
		price: 199,
	},
	{
		id: 3,
		name: "Mouse",
		price: 29,
	},
];
