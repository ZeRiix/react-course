import { createOxlintOverride, engineConfig, oxlint } from "@duplojs/code-config/oxlint";

export default oxlint.defineConfig({
	extends: [engineConfig],
	overrides: [
		createOxlintOverride({
			files: ["**/*"],
			ruleset: { base: true },
		}),
	],
	ignorePatterns: ["dist/**", "shared/**"],
});
