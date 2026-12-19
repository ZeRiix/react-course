import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { ThePage } from "./ThePage";

export const listRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: ThePage,
});
