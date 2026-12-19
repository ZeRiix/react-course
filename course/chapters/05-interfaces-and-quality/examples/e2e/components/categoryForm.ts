import { createComponent } from "@duplojs/playwright";

export const categoryForm = createComponent("categoryForm", {
	getMainElement: ({ body }) => body.getByTestId("category-form"),
	getElements: ({ mainElement }) => ({
		designation: mainElement.getByLabel("Designation"),
		submit: mainElement.getByRole("button", { name: "Create" }),
	}),
});
