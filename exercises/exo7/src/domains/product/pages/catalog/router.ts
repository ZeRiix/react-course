import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { CatalogPage } from "./CatalogPage";

export const catalogRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: CatalogPage,
});
