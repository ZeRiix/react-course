<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";

defineOptions({ render: () => null });

const SCROLL_STEP = 92;
const NO_SCROLL = 0;
const SCROLL_DOWN = 1;
const SCROLL_UP = -1;
const SCROLL_TOLERANCE = 2;
const SCROLLABLE_SELECTOR = [
	"[data-course-scrollable]",
	".course-code__block",
	".course-monaco__body",
	".course-prose",
	".course-slide",
].join(",");

function isEditableTarget(target: EventTarget | null) {
	if (!(target instanceof HTMLElement)) {
		return false;
	}

	return Boolean(target.closest("input, textarea, select, button, a, [contenteditable]:not([contenteditable=\"false\"]), [role=\"dialog\"], [role=\"button\"], [role=\"slider\"], .monaco-editor"));
}

function isVisibleInViewport(element: HTMLElement) {
	const rect = element.getBoundingClientRect();

	return rect.width > NO_SCROLL
		&& rect.height > NO_SCROLL
		&& rect.bottom > NO_SCROLL
		&& rect.right > NO_SCROLL
		&& rect.top < window.innerHeight
		&& rect.left < window.innerWidth;
}

function getScrollDirection(key: string) {
	if (key === "ArrowDown") {
		return SCROLL_DOWN;
	}

	if (key === "ArrowUp") {
		return SCROLL_UP;
	}

	return NO_SCROLL;
}

function findScrollableElement(direction: typeof SCROLL_DOWN | typeof SCROLL_UP) {
	const candidates = Array.from(document.querySelectorAll<HTMLElement>(SCROLLABLE_SELECTOR))
		.filter((element) => {
			const hasScrollableContent = element.scrollHeight > element.clientHeight + SCROLL_TOLERANCE;
			const canScrollDown = direction > NO_SCROLL
					&& element.scrollTop + element.clientHeight < element.scrollHeight - SCROLL_TOLERANCE;
			const canScrollUp = direction < NO_SCROLL && element.scrollTop > SCROLL_TOLERANCE;

			return isVisibleInViewport(element) && hasScrollableContent && (canScrollDown || canScrollUp);
		});

	return candidates.at(NO_SCROLL);
}

function onKeydown(event: KeyboardEvent) {
	if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || isEditableTarget(event.target) || document.querySelector(".course-popover[role=\"dialog\"]")) {
		return;
	}

	const direction = getScrollDirection(event.key);

	if (direction === NO_SCROLL) {
		return;
	}

	const scrollableElement = findScrollableElement(direction);

	if (!scrollableElement) {
		return;
	}

	event.preventDefault();
	event.stopImmediatePropagation();
	scrollableElement.scrollBy({
		top: direction * SCROLL_STEP,
		behavior: "smooth",
	});
}

onMounted(() => {
	document.addEventListener("keydown", onKeydown, { capture: true });
});

onUnmounted(() => {
	document.removeEventListener("keydown", onKeydown, { capture: true });
});
</script>
