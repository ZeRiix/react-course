import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { ThePage } from "./ThePage";

export const createArticleRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/articles/new",
	component: ThePage,
});
