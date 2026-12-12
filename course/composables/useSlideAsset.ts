import { computed, type MaybeRefOrGetter, toValue } from "vue";
import * as DPath from "@duplojs/lang/path";
import * as DString from "@duplojs/lang/string";
import { useFrontmatter } from "./useFrontmatter";

const assets = import.meta.glob<string>([
	"../chapters/**/*",
	"!../chapters/**/*.md",
	"!../chapters/**/*.{css,scss}",
	"!../chapters/**/components/**/*",
], {
	eager: true,
	import: "default",
	query: "?url",
});

export function useSlideAsset(path: MaybeRefOrGetter<string | undefined>) {
	const frontmatter = useFrontmatter<{ chapter?: string }>();

	return computed(() => {
		const value = toValue(path);
		if (!value) {
			return undefined;
		}

		if (DString.startsWith(value, "/") && !DString.startsWith(value, "//")) {
			return `${import.meta.env.BASE_URL}${value.replace(/^\//, "")}`;
		}

		const chapter = frontmatter.value.chapter;
		const relativePath = DPath.normalize(value);
		if (typeof chapter !== "string" || !DPath.isSegment(chapter) || !relativePath || DPath.isAbsolute(relativePath)) {
			return undefined;
		}

		const directory = DPath.createAbsoluteOrThrow(`/chapters/${chapter}`);
		const resolved = DPath.resolveFrom(directory, [relativePath], { stayInOrigin: true });
		return resolved ? assets[`..${resolved}`] : undefined;
	});
}
