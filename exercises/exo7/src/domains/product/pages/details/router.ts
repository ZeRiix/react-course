import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { DetailsPage } from "./DetailsPage";

export const detailsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/products/$productId",
	component: DetailsPage,
});
