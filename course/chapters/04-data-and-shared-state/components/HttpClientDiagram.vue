<template>
	<div class="http-client-diagram">
		<div class="http-client-diagram__exchange">
			<section class="http-client-diagram__system">
				<strong>Front-end</strong>

				<div class="http-client-diagram__browser">
					<div class="http-client-diagram__browser-bar">
						<span />

						<span />

						<span />
					</div>

					<div class="http-client-diagram__app">
						Application
					</div>

					<div class="http-client-diagram__client">
						Client HTTP
					</div>
				</div>
			</section>

			<div class="http-client-diagram__requests">
				<div>
					<span>Requête</span>

					<code>GET /products?page=1</code>

					<div class="http-client-diagram__arrow" />
				</div>

				<div>
					<span>Réponse</span>

					<code>200 OK · produits</code>

					<div class="http-client-diagram__arrow http-client-diagram__arrow--back" />
				</div>
			</div>

			<section class="http-client-diagram__system">
				<strong>Back-end</strong>

				<div class="http-client-diagram__server">
					<div class="http-client-diagram__server-header">
						<svg
							viewBox="0 0 24 24"
							aria-hidden="true"
						><rect
								x="3"
								y="3"
								width="18"
								height="7"
								rx="2"
							/>

							<rect
								x="3"
								y="14"
								width="18"
								height="7"
								rx="2"
							/>

							<path d="M7 6.5h.01M7 17.5h.01M11 6.5h7M11 17.5h7" /></svg>

						<span>Serveur</span>
					</div>

					<div class="http-client-diagram__routes">
						<span>Routes</span>

						<code>GET /products</code>

						<code>POST /products/…</code>
					</div>
				</div>
			</section>
		</div>

		<p class="http-client-diagram__summary">
			Le client prépare et envoie la requête, puis transmet la réponse à l'application.
		</p>
	</div>
</template>

<style scoped lang="scss">
.http-client-diagram {
	display: grid;
	gap: 30px;
	padding: 18px 4px 0;

	&__exchange {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr) 220px;
		gap: 24px;
		align-items: center;
	}

	&__system {
		display: grid;
		gap: 10px;
		text-align: center;
	}

	&__browser,
	&__server {
		height: 190px;
		border: var(--border-thin);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		overflow: hidden;
	}

	&__browser-bar {
		display: flex;
		gap: 5px;
		padding: 10px;
		border-bottom: var(--border-thin);
		background: var(--color-primary-soft);

		span {
			width: 7px;
			height: 7px;
			border-radius: 50%;
			background: var(--color-primary-strong);
		}
	}

	&__app {
		padding: 25px 0 13px;
		color: var(--color-muted);
	}

	&__client {
		margin: 0 22px;
		padding: 8px;
		border-radius: var(--radius-sm);
		background: var(--color-primary-soft);
		color: var(--color-primary-strong);
		font-weight: 700;
	}

	&__server {
		padding: 13px;
	}

	&__server-header {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 10px;
		font-weight: 700;

		svg {
			width: 34px;
			fill: none;
			stroke: var(--color-primary-strong);
			stroke-width: 1.5;
			stroke-linecap: round;
		}
	}

	&__routes {
		display: grid;
		gap: 5px;
		margin-top: 12px;
		text-align: left;

		span {
			color: var(--color-muted);
			font-size: 0.7rem;
		}

		code {
			font-size: 0.68rem;
		}
	}

	&__requests {
		display: grid;
		gap: 25px;

		> div {
			display: grid;
			gap: 5px;
		}

		span {
			color: var(--color-muted);
			font-size: 0.7rem;
			font-weight: 700;
		}

		code {
			justify-self: start;
			font-size: 0.7rem;
		}
	}

	&__arrow {
		position: relative;
		height: 2px;
		margin: 4px 5px;
		background: var(--color-primary-strong);

		&::after {
			position: absolute;
			right: 0;
			top: -4px;
			width: 10px;
			height: 10px;
			border-top: 2px solid var(--color-primary-strong);
			border-right: 2px solid var(--color-primary-strong);
			transform: rotate(45deg);
			content: "";
		}

		&--back {
			transform: rotate(180deg);
		}
	}

	&__summary {
		max-width: 650px;
		margin: 0 auto;
		padding-top: 20px;
		border-top: var(--border-thin);
		color: var(--color-muted);
		text-align: center;
		font-size: 0.8rem;
	}
}
</style>
