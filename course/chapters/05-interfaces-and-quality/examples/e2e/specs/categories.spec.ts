import { Actions, Assertions } from "@duplojs/playwright";
import { categoriesPage } from "../pages/categoriesPage";
import { testClient } from "../testClient";

testClient("create a category", async({ website }) => {
	const page = await website.iNavigateTo(categoriesPage);
	const form = await page.iWantToSeeComponent("categoryForm");

	await Actions.fill(form, "designation", "Maintenance");
	await Actions.click(form, "submit");
	await Assertions.toContainText(page, "list", "Maintenance");
});
