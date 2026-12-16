export interface Product {
	id: string;
	name: string;
	price: number;
	quantity: number;
}

export const products: Product[] = [
	{
		id: "keyboard",
		name: "Keyboard",
		price: 49,
		quantity: 1,
	},
	{
		id: "monitor",
		name: "Monitor",
		price: 199,
		quantity: 1,
	},
	{
		id: "mouse",
		name: "Mouse",
		price: 29,
		quantity: 2,
	},
];
