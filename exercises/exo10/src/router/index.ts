import { createRouter } from "@tanstack/react-router";
import { listRoute } from "@/domains/article/pages/list/router";
import { detailRoute } from "@/domains/article/pages/detail/router";
import { createArticleRoute } from "@/domains/article/pages/create/router";
import { rootRoute } from "./rootRoute";

const routeTree = rootRoute.addChildren([
	listRoute,
	detailRoute,
	createArticleRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
