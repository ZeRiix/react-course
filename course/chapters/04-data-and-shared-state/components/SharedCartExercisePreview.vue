<template>
	<div class="shared-cart-preview">
		<header>
			<strong>Boutique</strong>

			<strong>Panier : 3 produits</strong>
		</header>

		<div class="shared-cart-preview__pages">
			<section>
				<strong>Catalogue</strong>

				<p>
					Keyboard · 49 €<br />

					<span>Ajouter</span>
				</p>

				<p>
					Mouse · 29 €<br />

					<span>Ajouter</span>
				</p>
			</section>

			<section>
				<strong>Fiche produit</strong>

				<p>Keyboard<br />49 €</p>

				<span>Ajouter au panier</span>
			</section>

			<section>
				<strong>Panier</strong>

				<p>Keyboard · − 1 +<br />Mouse · − 2 +</p>

				<span>Retirer</span>

				<p><strong>Total : 107 €</strong></p>
			</section>
		</div>
	</div>
</template>

<style scoped lang="scss">
.shared-cart-preview {
  margin-bottom: 16px;
  font-size: 0.72rem;
  line-height: 1.4;

  header {
    display: flex;
    justify-content: space-between;
    border-left: var(--accent-border-width) solid var(--color-primary);
    background: var(--color-surface);
    padding: 12px;
  }

  &__pages {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 10px;
  }

  section {
    border: var(--border-thin);
    background: var(--color-surface);
    padding: 10px;
  }

  p {
    margin: 10px 0;
  }

  span {
    color: var(--color-primary-strong);
    font-weight: 700;
  }
}
</style>
