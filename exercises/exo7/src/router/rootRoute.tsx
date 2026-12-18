import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Header } from "@/domains/cart/components/Header";

export const rootRoute = createRootRoute({
	component: () => (
		<>
			<Header />

			<main>
				<Outlet />
			</main>
		</>
	),
});
