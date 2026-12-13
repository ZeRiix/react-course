<script setup lang="ts">
import DiagramArrow from "./DiagramArrow.vue";
</script>

<template>
	<div class="jsx-flow">
		<section class="jsx-flow__source">
			<h2>01. Code source TSX</h2>

			<slot name="source" />
		</section>

		<div
			v-click="1"
			class="jsx-flow__arrow jsx-flow__arrow--first"
			aria-hidden="true"
		>
			<DiagramArrow />
		</div>

		<section
			v-click="1"
			class="jsx-flow__transformed"
		>
			<h2>02. Code transformé</h2>

			<slot name="transformed" />
		</section>

		<div
			v-click="2"
			class="jsx-flow__arrow jsx-flow__arrow--second"
			aria-hidden="true"
		>
			<DiagramArrow />
		</div>

		<section
			v-click="2"
			class="jsx-flow__element"
		>
			<h2>03. Élément React <small>simplifié</small></h2>

			<slot name="element" />
		</section>

		<div
			v-click="3"
			class="jsx-flow__down"
		>
			<span>React DOM</span>

			<DiagramArrow aria-hidden="true" />
		</div>

		<section
			v-click="3"
			class="jsx-flow__dom"
		>
			<h2>04. DOM</h2>

			<slot name="dom" />
		</section>

		<div
			v-click="4"
			class="jsx-flow__arrow jsx-flow__arrow--last"
			aria-hidden="true"
		>
			<DiagramArrow />
		</div>

		<section
			v-click="4"
			class="jsx-flow__browser"
		>
			<h2>05. Affichage navigateur</h2>

			<div class="jsx-flow__window">
				<div
					class="jsx-flow__window-bar"
					aria-hidden="true"
				>
					<span />

					<span />

					<span />
				</div>

				<div class="jsx-flow__window-content">
					Hello
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped lang="scss">
.jsx-flow {
  --slidev-code-font-size: 14px;
  --slidev-code-line-height: 17px;
  --slidev-code-padding: 10px 12px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 38px minmax(0, 1fr) 38px minmax(0, 1fr);
  grid-template-rows: 205px 40px 112px;
  width: 100%;

  section {
    min-width: 0;
  }

  h2 {
    margin: 0 0 8px;
    font-size: 0.77rem;
    font-weight: 800;
    line-height: 1.2;
  }

  h2 small {
    color: var(--color-muted);
    font-size: 0.62rem;
    font-weight: 500;
  }

  :deep(.slidev-code-wrapper),
  :deep(.slidev-code) {
    margin: 0;
  }

  .slidev-vclick-target {
    transition: opacity 250ms ease;
  }

  &__source {
    grid-area: 1 / 1;
  }

  &__transformed {
    grid-area: 1 / 3;
  }

  &__element {
    grid-area: 1 / 5;
  }

  &__browser {
    grid-area: 3 / 1 / 4 / 3;
  }

  &__dom {
    grid-area: 3 / 4 / 4 / 6;
  }

  &__arrow {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__arrow--first {
    grid-area: 1 / 2;
  }

  &__arrow--second {
    grid-area: 1 / 4;
  }

  &__arrow--last {
    grid-area: 3 / 3;

    svg {
      transform: rotate(180deg);
    }
  }

  &__down {
    grid-area: 2 / 5;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: var(--color-primary-strong);
    font-size: 0.72rem;
    font-weight: 800;

    svg {
      transform: rotate(90deg);
    }
  }

  &__window {
    overflow: hidden;
    border: var(--border-thin);
    border-radius: var(--radius-md);
    background: var(--color-surface);
  }

  &__window-bar {
    display: flex;
    gap: 5px;
    border-bottom: var(--border-thin);
    padding: 7px 10px;

    span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--color-muted);
    }
  }

  &__window-content {
    padding: 12px 16px;
    font-size: 1.45rem;
    font-weight: 800;
    line-height: 1.2;
  }
}
</style>
