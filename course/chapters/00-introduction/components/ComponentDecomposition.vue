<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();

const clickCounter = 0;

function isDecomposed() {
	return $clicks.value > clickCounter;
}
</script>

<template>
	<div
		class="decomposition"
		:class="{ 'decomposition--expanded': isDecomposed() }"
		role="img"
		:aria-label="isDecomposed()
			? 'Interface décomposée en App, Header, ProductList, trois ProductCard et Footer'
			: 'Maquette d’interface avec un header, trois fiches produit et un footer'"
	>
		<span
			v-click="1"
			class="decomposition__step"
			aria-hidden="true"
		/>

		<div class="decomposition__app decomposition__boundary">
			<span class="decomposition__label">App</span>

			<header class="decomposition__header decomposition__boundary">
				<span class="decomposition__label">Header</span>

				<div class="decomposition__header-content">
					<span class="decomposition__logo" />

					<div class="decomposition__navigation">
						<span
							v-for="item in 3"
							:key="item"
						/>
					</div>
				</div>
			</header>

			<main class="decomposition__list decomposition__boundary">
				<span class="decomposition__label">ProductList</span>

				<div class="decomposition__cards">
					<div
						v-for="card in 3"
						:key="card"
						class="decomposition__card decomposition__boundary"
					>
						<span class="decomposition__label">ProductCard</span>

						<div class="decomposition__card-content">
							<div class="decomposition__image" />

							<span class="decomposition__line decomposition__line--wide" />

							<span class="decomposition__line" />
						</div>
					</div>
				</div>
			</main>

			<footer class="decomposition__footer decomposition__boundary">
				<span class="decomposition__label">Footer</span>

				<div class="decomposition__footer-content">
					<span />

					<span />
				</div>
			</footer>
		</div>
	</div>
</template>

<style scoped lang="scss">
.decomposition {
  display: flex;
  height: 370px;
  align-items: center;
  justify-content: center;

  &__step {
    display: none;
  }

  &__boundary {
    position: relative;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    transition: padding 500ms ease, gap 500ms ease, border-color 200ms ease;
  }

  &__label {
    position: absolute;
    top: 3px;
    left: 10px;
    color: var(--color-primary-strong);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 700;
    line-height: 16px;
    opacity: 0;
    transition: opacity 150ms ease;
  }

  &__app {
    display: flex;
    width: 760px;
    height: 100%;
    flex-direction: column;
    gap: 0;
    overflow: hidden;
    border-color: var(--color-border);
    background: var(--color-surface);
  }

  &__header,
  &__footer {
    flex: none;
  }

  &__header-content,
  &__footer-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 22px;
    background: var(--color-canvas);
  }

  &__logo {
    width: 30px;
    height: 24px;
    border-radius: var(--radius-sm);
    background: var(--color-muted);
    opacity: 0.45;
  }

  &__navigation {
    display: flex;
    gap: 14px;
  }

  &__navigation span,
  &__footer-content span,
  &__line {
    display: block;
    width: 48px;
    height: 6px;
    border-radius: var(--radius-sm);
    background: var(--color-border);
  }

  &__list {
    display: flex;
    flex: 1;
    min-height: 0;
    padding: 12px 20px;
  }

  &__cards {
    display: flex;
    width: 100%;
    gap: 14px;
    transition: gap 500ms ease;
  }

  &__card {
    display: flex;
    min-width: 0;
    flex: 1;
    padding: 6px;
  }

  &__card-content {
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: 9px;
  }

  &__image {
    flex: 1;
    min-height: 0;
    border-radius: var(--radius-sm);
    background: var(--color-canvas);
  }

  &__line {
    width: 48%;
    flex: none;
  }

  &__line--wide {
    width: 72%;
  }

  &__footer-content {
    justify-content: flex-start;
    gap: 14px;
    padding: 14px 22px;
  }

  &--expanded {
    .decomposition__boundary {
      transition: padding 500ms ease, gap 500ms ease, border-color 200ms ease 300ms;
    }

    .decomposition__label {
      opacity: 1;
      transition-delay: 300ms;
    }

    .decomposition__app {
      gap: 8px;
      padding: 23px 12px 10px;
      border-color: var(--color-text);
    }

    .decomposition__app > .decomposition__label {
      color: var(--color-text);
    }

    .decomposition__header,
    .decomposition__footer {
      padding: 20px 4px 4px;
      border-color: var(--color-muted);
    }

    .decomposition__header > .decomposition__label,
    .decomposition__footer > .decomposition__label {
      color: var(--color-muted);
    }

    .decomposition__list {
      padding: 22px 10px 8px;
      border-color: var(--color-primary-strong);
    }

    .decomposition__cards {
      gap: 12px;
    }

    .decomposition__card {
      padding: 20px 7px 7px;
      border-color: var(--color-primary-hover);
    }
  }
}
</style>
