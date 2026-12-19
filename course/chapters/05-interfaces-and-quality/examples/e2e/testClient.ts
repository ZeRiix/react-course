import { createWebsite, type Website } from "@duplojs/playwright";
import { test } from "playwright/test";

interface TestFixtures {
	website: Website;
}

export const testClient = test.extend<TestFixtures>({
	async website({ page, context }, use) {
		const website = createWebsite({
			playwrightPage: page,
			playwrightBrowserContext: context,
			envConfig: {
				baseUrl: "http://localhost:3000",
			},
		});

		await use(website);
	},
});
