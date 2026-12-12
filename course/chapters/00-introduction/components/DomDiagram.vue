<script setup lang="ts">
import DiagramArrow from "./DiagramArrow.vue";
import CodeWindow from "../../../components/CodeWindow.vue";
import TheDocumentation from "../../../components/TheDocumentation.vue";
</script>

<template>
	<div class="intro-dom">
		<p class="intro-dom-subtitle">
			Document Object Model
		</p>

		<div class="intro-dom-grid">
			<div class="intro-dom-source">
				<h2>Code HTML</h2>

				<CodeWindow
					filename="index.html"
					controls="accent"
				>
					<slot />
				</CodeWindow>
			</div>

			<div
				class="intro-dom-arrow"
				aria-hidden="true"
			>
				<DiagramArrow />
			</div>

			<div class="intro-dom-tree">
				<h2>Arbre DOM</h2>

				<figure
					class="intro-tree"
					aria-label="Arbre DOM : main contient h2 et p, chacun contenant un nœud textuel"
				>
					<svg
						viewBox="0 0 240 180"
						role="img"
						aria-hidden="true"
					>
						<g class="intro-tree__branches">
							<path d="M120 32 V50 M60 50 H180 M60 50 V67 M180 50 V67" />

							<path d="M60 99 V125 M180 99 V125" />
						</g>

						<g class="intro-tree__element">
							<rect
								x="90"
								y="1"
								width="60"
								height="31"
								rx="5"
							/>

							<rect
								x="30"
								y="67"
								width="60"
								height="32"
								rx="5"
							/>

							<rect
								x="150"
								y="67"
								width="60"
								height="32"
								rx="5"
							/>
						</g>

						<g class="intro-tree__text-node">
							<rect
								x="10"
								y="125"
								width="100"
								height="42"
								rx="5"
							/>

							<rect
								x="130"
								y="125"
								width="100"
								height="42"
								rx="5"
							/>
						</g>

						<g class="intro-tree__labels">
							<text
								x="120"
								y="22"
							>main</text>

							<text
								x="60"
								y="88"
							>h2</text>

							<text
								x="180"
								y="88"
							>p</text>

							<text
								x="60"
								y="143"
							>#text</text>

							<text
								x="60"
								y="158"
							>« Hello »</text>

							<text
								x="180"
								y="143"
							>#text</text>

							<text
								x="180"
								y="158"
							>« Welcome »</text>
						</g>
					</svg>
				</figure>

				<p class="intro-dom-role">
					<DiagramArrow direction="up" />

					<strong>JavaScript</strong>

					<br />
					Manipule le document
				</p>
			</div>

			<div
				class="intro-dom-arrow"
				aria-hidden="true"
			>
				<DiagramArrow />
			</div>

			<div class="intro-dom-result">
				<h2>Navigateur</h2>

				<div class="intro-browser">
					<div
						class="intro-browser__bar"
						aria-hidden="true"
					>
						<span />

						<span />

						<span />
					</div>

					<div class="intro-browser__content">
						<h2>Hello</h2>

						<p>Welcome</p>
					</div>
				</div>

				<p class="intro-dom-role">
					<DiagramArrow direction="up" />

					<strong>CSS</strong>

					<br />
					Définit la présentation
				</p>
			</div>
		</div>

		<div class="intro-dom-doc">
			<TheDocumentation
				href="https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction"
				label="Documentation DOM"
			/>
		</div>
	</div>
</template>

<style scoped>
.intro-dom-subtitle {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.intro-dom-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 42px minmax(0, 1fr) 42px minmax(0, 1fr);
  align-items: start;
  margin-top: 30px;
}

.intro-dom-grid > div > h2 {
  margin: 0 0 15px;
  font-size: 0.9rem;
  line-height: 1.2;
  text-align: center;
}

.intro-dom-arrow {
  display: flex;
  justify-content: center;
  padding-top: 116px;
}

.intro-dom-source :deep(.code-window) {
  --slidev-code-font-size: 13px;
  --slidev-code-line-height: 24px;
  --slidev-code-padding: 20px 14px;
  height: 200px;
}

.intro-tree {
  display: grid;
  height: 200px;
  margin: 0;
  place-items: center;
}

.intro-tree svg {
  display: block;
  width: 100%;
  max-height: 100%;
}

.intro-tree__branches {
  fill: none;
  stroke: var(--color-muted);
  stroke-width: 1.5;
}

.intro-tree__element rect {
  fill: var(--color-primary-soft);
  stroke: var(--color-primary-strong);
}

.intro-tree__text-node rect {
  fill: var(--color-surface);
  stroke: var(--color-border);
}

.intro-tree__labels {
  fill: var(--color-text);
  font-family: var(--font-mono);
  font-size: 12px;
  text-anchor: middle;
}

.intro-dom-role {
  margin: 2px 0 0;
  color: var(--color-muted);
  font-size: 0.72rem;
  line-height: 1.4;
  text-align: center;
}

.intro-dom-role :deep(.diagram-arrow) {
  margin: 0 auto;
}

.intro-dom-role strong {
  color: var(--color-primary-strong);
  background: none;
}

.intro-browser {
  height: 200px;
  overflow: hidden;
  border: var(--border-thin);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.intro-browser__bar {
  display: flex;
  height: 27px;
  align-items: center;
  gap: 5px;
  border-bottom: var(--border-thin);
  padding: 0 11px;
}

.intro-browser__bar span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-border);
}

.intro-browser__content {
  padding: 28px 20px;
}

.intro-browser__content h2 {
  margin: 0 0 14px;
  font-size: 1.6rem;
}

.intro-browser__content p {
  margin: 0;
  font-size: 0.95rem;
}

.intro-dom-doc {
  margin-top: 12px;
}

</style>
