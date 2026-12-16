<template>
	<div class="signal-demo">
		<div class="signal-demo__flow">
			<div>
				<div class="signal-demo__node">
					<code>quantity</code>

					<strong>2</strong>
				</div>

				<div class="signal-demo__node">
					<code>unitPrice</code>

					<strong>25</strong>
				</div>
			</div>

			<span>→</span>

			<div class="signal-demo__node">
				<small>Valeur dérivée · lecture seule</small>

				<code>total</code>

				<strong>50 €</strong>

				<span>quantity × unitPrice</span>
			</div>

			<span>→</span>

			<div class="signal-demo__node">
				<small>Interface</small>

				<strong>Total : 50 €</strong>
			</div>
		</div>

		<p>La relation est déclarative : aucun état total à synchroniser manuellement.</p>
	</div>
</template>
