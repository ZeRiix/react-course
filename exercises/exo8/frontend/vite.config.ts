import { fileURLToPath, URL } from "node:url";
import babel from "@rolldown/plugin-babel";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	root: fileURLToPath(new URL(".", import.meta.url)),
	plugins: [
		react(),
		babel({
			plugins: [
				[
					"module:@preact/signals-react-transform",
					{
						mode: "all",
						detectTransformedJSX: true,
					},
				],
			],
		}),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
			"@shared": fileURLToPath(new URL("../shared", import.meta.url)),
		},
	},
	server: {
		port: 3380,
		strictPort: true,
	},
});
