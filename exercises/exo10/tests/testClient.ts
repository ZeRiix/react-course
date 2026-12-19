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
			envConfig: { baseUrl: "http://127.0.0.1:3380" },
		});
		await use(website);
	},
});
