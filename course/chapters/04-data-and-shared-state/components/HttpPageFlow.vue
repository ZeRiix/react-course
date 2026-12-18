<template>
	<div class="http-page-flow">
		<div class="http-page-flow__preview">
			<div class="http-page-flow__search">
				<span>⌕</span>

				keyboard <strong>Rechercher</strong>
			</div>

			<div class="http-page-flow__products">
				<span>Keyboard</span>

				<span>Keyboard Pro</span>
			</div>

			<div class="http-page-flow__pagination">
				<span>‹</span>

				<strong>1</strong>

				<span>2</span>

				<span>›</span>
			</div>
		</div>

		<div class="http-page-flow__steps">
			<div>
				<span>1</span>

				La recherche modifie <code>search</code>
			</div>

			<div>
				<span>2</span>

				Recherche : <code>loadProducts</code>
			</div>

			<div>
				<span>3</span>

				Pagination : <code>previous</code>

				/ <code>next</code>

				→ <code>loadProducts</code>
			</div>

			<div>
				<span>4</span>

				La réponse met à jour <code>products</code>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.http-page-flow {
	display: grid;
	gap: 20px;
	font-size: 0.68rem;

	&__preview {
		padding: 14px;
		border: var(--border-thin);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}

	&__search {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 7px 8px;
		border: var(--border-thin);
		border-radius: var(--radius-sm);
		color: var(--color-muted);

		strong {
			margin-left: auto;
			padding: 4px 7px;
			border-radius: var(--radius-sm);
			background: var(--color-primary-soft);
			color: var(--color-primary-strong);
		}
	}

	&__products {
		display: flex;
		gap: 10px;
		margin: 10px 0;

		span {
			flex: 1;
			padding: 14px 8px;
			background: var(--color-canvas);
		}
	}

	&__pagination {
		display: flex;
		justify-content: center;
		gap: 16px;
		color: var(--color-muted);

		strong {
			color: var(--color-primary-strong);
		}
	}

	&__steps {
		display: grid;
		gap: 10px;

		> div {
			display: flex;
			align-items: center;
			gap: 7px;
		}

		span {
			display: grid;
			flex: 0 0 22px;
			height: 22px;
			place-items: center;
			border-radius: 50%;
			background: var(--color-primary-soft);
			color: var(--color-primary-strong);
			font-weight: 700;
		}

		code {
			font-size: 0.64rem;
		}
	}
}
</style>
