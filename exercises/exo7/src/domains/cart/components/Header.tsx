import { Link } from "@tanstack/react-router";
import { cartRoute } from "@/domains/cart/pages/cart/router";
import { catalogRoute } from "@/domains/product/pages/catalog/router";
import { useHeader } from "./useHeader";

export function Header() {
	const { productCount } = useHeader();

	return (
		<header>
			<nav>
				<Link to={catalogRoute.to}>Boutique</Link>

				<Link to={cartRoute.to}>
					Panier : {productCount} produits
				</Link>
			</nav>
		</header>
	);
}
