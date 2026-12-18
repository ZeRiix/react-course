import { createRouter } from "@tanstack/react-router";
import { rootRoute } from "./rootRoute";
import { catalogRoute } from "@/domains/product/pages/catalog/router";
import { detailsRoute } from "@/domains/product/pages/details/router";
import { cartRoute } from "@/domains/cart/pages/cart/router";

const routeTree = rootRoute.addChildren([catalogRoute, detailsRoute, cartRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
