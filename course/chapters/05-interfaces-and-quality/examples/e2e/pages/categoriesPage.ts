import { createPage } from "@duplojs/playwright";
import { categoryForm } from "../components/categoryForm";

export const categoriesPage = createPage("categories", {
	makePath: () => "/categories",
	getMainElement: ({ body }) => body.getByTestId("categories-page"),
	getElements: ({ mainElement }) => ({
		list: mainElement.getByTestId("category-list"),
	}),
	components: [categoryForm],
});
