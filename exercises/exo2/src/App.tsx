import { TheCatalog } from "@/components/TheCatalog";
import { TheFooter } from "@/components/TheFooter";
import { TheHeader } from "@/components/TheHeader";
import { products } from "@/products";

export function App() {
	return (
		<>
			<TheHeader />
			<main>
				<TheCatalog products={products} />
			</main>
			<TheFooter />
		</>
	);
}
