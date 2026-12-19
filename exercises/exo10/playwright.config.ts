import { defineConfig, devices } from "playwright/test";

export default defineConfig({
	testDir: "./tests/specs",
	use: { baseURL: "http://127.0.0.1:3380" },
	projects: [
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] },
		},
	],
	webServer: {
		command: "pnpm dev --host 127.0.0.1",
		url: "http://127.0.0.1:3380",
		reuseExistingServer: !process.env.CI,
	},
});
