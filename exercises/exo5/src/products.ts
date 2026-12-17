export interface Product {
	id: string;
	name: string;
	price: number;
	isAvailable: boolean;
}

export const products: Product[] = [
	{
		id: "keyboard",
		name: "Keyboard",
		price: 49,
		isAvailable: true,
	},
	{
		id: "monitor",
		name: "Monitor",
		price: 199,
		isAvailable: false,
	},
	{
		id: "mouse",
		name: "Mouse",
		price: 29,
		isAvailable: true,
	},
];
