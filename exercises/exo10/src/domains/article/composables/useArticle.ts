import { signal } from "@preact/signals-react";
import * as DArray from "@duplojs/lang/array";

interface Article {
	id: string;
	title: string;
	content: string;
}

const articles = signal<readonly Article[]>([
	{
		id: "1",
		title: "A walk through the forest",
		content: "A quiet path through the trees offers a welcome break from the city.",
	},
	{
		id: "2",
		title: "A guide to urban gardens",
		content: "Small gardens can bring fresh food and more biodiversity to a neighborhood.",
	},
	{
		id: "3",
		title: "The history of bicycles",
		content: "Bicycles have changed the way people travel for more than a century.",
	},
	{
		id: "4",
		title: "Cooking with seasonal vegetables",
		content: "Seasonal vegetables offer a simple starting point for varied meals.",
	},
	{
		id: "5",
		title: "A night under the stars",
		content: "Away from city lights, the night sky reveals thousands of stars.",
	},
	{
		id: "6",
		title: "How rivers shape landscapes",
		content: "Over time, flowing water carves valleys and carries sediment downstream.",
	},
	{
		id: "7",
		title: "The art of making bread",
		content: "Flour, water and time are the foundations of a good loaf of bread.",
	},
	{
		id: "8",
		title: "Exploring coastal trails",
		content: "Coastal paths provide views of cliffs, beaches and changing tides.",
	},
	{
		id: "9",
		title: "Why bees matter",
		content: "Bees pollinate many plants and support ecosystems around the world.",
	},
	{
		id: "10",
		title: "A brief history of maps",
		content: "Maps show how people have understood and represented places over time.",
	},
	{
		id: "11",
		title: "Building a reading habit",
		content: "A few minutes of reading each day can create a lasting habit.",
	},
	{
		id: "12",
		title: "The sounds of the ocean",
		content: "Waves, wind and marine animals all contribute to the ocean soundscape.",
	},
	{
		id: "13",
		title: "Discovering mountain lakes",
		content: "Mountain lakes reflect their surroundings and provide habitats for wildlife.",
	},
	{
		id: "14",
		title: "The life of a tree",
		content: "Trees grow slowly, shelter wildlife and connect their roots to the soil.",
	},
	{
		id: "15",
		title: "Learning to photograph birds",
		content: "Patience and careful observation help photographers find birds in nature.",
	},
	{
		id: "16",
		title: "The journey of a coffee bean",
		content: "Coffee beans travel through several stages from harvest to the cup.",
	},
	{
		id: "17",
		title: "A closer look at clouds",
		content: "Cloud shapes can reveal changes in the weather and the atmosphere.",
	},
	{
		id: "18",
		title: "Designing a comfortable workspace",
		content: "A well organized workspace can make everyday tasks more pleasant.",
	},
]);

export function useArticle() {
	function addArticle(title: string, content: string) {
		const article: Article = {
			id: crypto.randomUUID(),
			title,
			content,
		};

		articles.value = DArray.push(articles.value, article);
		return article;
	}

	return {
		articles,
		addArticle,
	};
}
