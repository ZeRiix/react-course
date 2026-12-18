import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";
import { generateRoutesTypesRolldown } from "@duplojs/http/codeGenerator";
import * as DCommon from "@duplojs/lang/common";
import * as DPath from "@duplojs/lang/path";
import * as DSCommon from "@duplojs/server/common";

export default defineConfig({
	treeshake: true,
	external: [/^@duplojs\//],
	tsconfig: "./backend/tsconfig.json",
	plugins: [
		generateRoutesTypesRolldown({
			tsconfig: DPath.resolveFrom(
				DSCommon.getCurrentDirectoryName(import.meta),
				[DCommon.cast("tsconfig.json")],
			),
			pattern: ["routes"],
		}),
		...dts({
			generator: "tsgo",
			tsconfig: "./backend/tsconfig.json",
			emitDtsOnly: true,
			tsgo: {
				moduleUrl: import.meta.resolve("@typescript/native"),
				vfs: true,
			},
		}),
	],
	output: {
		dir: "./shared",
		cleanDir: false,
	},
});
