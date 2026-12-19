import { defineConfig, devices } from "playwright/test";

export default defineConfig({
	testDir: "./specs",
	use: {
		...devices["Desktop Chrome"],
	},
});
