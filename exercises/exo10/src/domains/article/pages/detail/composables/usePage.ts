import * as DArray from "@duplojs/lang/array";
import { useArticle } from "@/domains/article/composables/useArticle";
import { detailRoute } from "../router";

export function usePage() {
	const { articles } = useArticle();
	const { articleId } = detailRoute.useParams();

	const article = DArray.find(
		articles.value,
		(item) => item.id === articleId,
	);

	return { article };
}
