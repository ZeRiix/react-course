import type { Product } from "./structures/product";
import type { Reservation } from "./structures/reservation";

export const productsPerPage = 3;

export const products: Product[] = [
	{
		id: 1,
		name: "Keyboard",
		description: "Mechanical keyboard",
		price: 49,
		stock: 5,
	},
	{
		id: 2,
		name: "Mouse",
		description: "Wireless mouse",
		price: 29,
		stock: 2,
	},
	{
		id: 3,
		name: "Screen",
		description: "Full HD screen",
		price: 149,
		stock: 0,
	},
	{
		id: 4,
		name: "Headphones",
		description: "Wireless headphones",
		price: 79,
		stock: 4,
	},
	{
		id: 5,
		name: "Webcam",
		description: "HD webcam",
		price: 59,
		stock: 1,
	},
	{
		id: 6,
		name: "Desk lamp",
		description: "Adjustable desk lamp",
		price: 35,
		stock: 6,
	},
	{
		id: 7,
		name: "Microphone",
		description: "USB microphone",
		price: 65,
		stock: 3,
	},
	{
		id: 8,
		name: "Speakers",
		description: "Desktop speakers",
		price: 45,
		stock: 5,
	},
	{
		id: 9,
		name: "Mouse pad",
		description: "Large mouse pad",
		price: 19,
		stock: 7,
	},
];

export const reservations: Reservation[] = [];
