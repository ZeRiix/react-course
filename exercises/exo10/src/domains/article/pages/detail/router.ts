import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { ThePage } from "./ThePage";

export const detailRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/articles/$articleId",
	component: ThePage,
});
