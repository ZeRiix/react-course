export interface Product {
	id: string;
	name: string;
	price: number;
	description: string;
}

export const products: Product[] = [
	{
		id: "keyboard",
		name: "Keyboard",
		price: 49,
		description: "Un clavier confortable pour travailler au quotidien.",
	},
	{
		id: "mouse",
		name: "Mouse",
		price: 29,
		description: "Une souris précise et légère.",
	},
];
