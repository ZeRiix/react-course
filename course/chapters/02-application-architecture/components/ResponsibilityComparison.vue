<template>
	<div class="architecture-comparison">
		<section>
			<h2>Responsabilités mélangées</h2>

			<div class="architecture-comparison__file">
				<strong>ThePage.tsx</strong>

				<ul>
					<li>États réactifs</li>

					<li>Filtrage des produits</li>

					<li>Actions utilisateur</li>

					<li>Construction de l'interface</li>
				</ul>
			</div>
		</section>

		<section>
			<h2>Responsabilités séparées</h2>

			<div class="architecture-comparison__file">
				<strong>ThePage.tsx</strong>

				<p>Représentation et composition</p>
			</div>

			<div class="architecture-comparison__branches">
				<div>
					<strong>usePage.ts</strong>

					<p>Données réactives, calculs et actions</p>
				</div>

				<div>
					<strong>ProductCard.tsx</strong>

					<p>Représentation d'un produit</p>
				</div>
			</div>
		</section>

		<p class="architecture-comparison__result">
			Même catalogue, même comportement
		</p>
	</div>
</template>
