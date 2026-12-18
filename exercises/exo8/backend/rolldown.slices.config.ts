import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";
import { generateSlicesRolldown } from "@duplojs/http/codeGenerator";
import * as DCommon from "@duplojs/lang/common";
import * as DPath from "@duplojs/lang/path";
import * as DSCommon from "@duplojs/server/common";

export default defineConfig({
	treeshake: true,
	external: [/^@duplojs\//],
	tsconfig: "./backend/tsconfig.json",
	plugins: [
		generateSlicesRolldown({
			slices: [
				{
					name: DCommon.cast("structures"),
					pattern: ["structures"],
				},
			],
			workDirectory: DPath.resolveFrom(
				DSCommon.getCurrentDirectoryName(import.meta),
				[DCommon.cast("src")],
			),
		}),
		...dts({
			generator: "tsgo",
			tsconfig: "./backend/tsconfig.json",
			tsgo: {
				moduleUrl: import.meta.resolve("@typescript/native"),
				vfs: true,
			},
		}),
	],
	output: {
		dir: "./shared/slices",
		cleanDir: true,
	},
});
