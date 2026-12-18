<template>
	<div class="shared-cart-diagram">
		<div class="shared-cart-diagram__header">
			Header commun <strong>Panier : 3 produits</strong>
		</div>

		<div class="shared-cart-diagram__pages">
			<section>
				<strong>Catalogue</strong>

				<span>Recherche · Filtres</span>

				<small>Signaux locaux à la page</small>
			</section>

			<section>
				<strong>Fiche produit</strong>

				<span>Ajouter au panier</span>

				<small>Ouverture d'un élément : état local</small>
			</section>

			<section>
				<strong>Panier</strong>

				<span>Consulter · Retirer</span>

				<small>Page dédiée</small>
			</section>
		</div>

		<div class="shared-cart-diagram__links">
			↕ <span>consultent ou modifient</span> ↕
		</div>

		<div class="shared-cart-diagram__cart">
			<strong>Panier partagé</strong>

			<span>Quantités et actions communes</span>
		</div>

		<p>Les états locaux vivent avec leur page. Le panier peut rester disponible pendant la navigation.</p>
	</div>
</template>
