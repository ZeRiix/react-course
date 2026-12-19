import { useComputed, useSignal } from "@preact/signals-react";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DString from "@duplojs/lang/string";
import * as DObject from "@duplojs/lang/object";
import { useArticle } from "@/domains/article/composables/useArticle";

const pageSize = 6;
const firstPage = 1;
const pageStep = 1;

export function usePage() {
	const { articles } = useArticle();
	const search = useSignal("");
	const currentPage = useSignal(firstPage);

	const filteredArticles = useComputed(
		() => DCommon.pipe(
			search.value,
			DString.trim,
			DString.toLowerCase,
			(query) => DCommon.pipe(
				articles.value,
				DArray.filter(
					DCommon.innerPipe(
						DObject.getProperty("title"),
						DString.toLowerCase,
						DString.includes(query),
					),
				),
			),
		),
	);

	const pageCount = useComputed(
		() => Math.max(firstPage, Math.ceil(filteredArticles.value.length / pageSize)),
	);

	const visibleArticles = useComputed(
		() => {
			const start = (currentPage.value - firstPage) * pageSize;
			return DArray.slice(
				filteredArticles.value,
				start,
				start + pageSize,
			);
		},
	);

	function updateSearch(value: string) {
		search.value = value;
		currentPage.value = firstPage;
	}

	function previous() {
		currentPage.value -= pageStep;
	}

	function next() {
		currentPage.value += pageStep;
	}

	return {
		search,
		currentPage,
		pageCount,
		visibleArticles,
		updateSearch,
		previous,
		next,
		firstPage,
	};
}
