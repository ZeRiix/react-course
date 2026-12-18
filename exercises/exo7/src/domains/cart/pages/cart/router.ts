import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "@/router/rootRoute";
import { CartPage } from "./CartPage";

export const cartRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/cart",
	component: CartPage,
});
