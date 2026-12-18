<template>
	<div
		class="reservation-preview"
		aria-label="Exemples des trois pages de l'application"
	>
		<section>
			<header>
				<strong>Boutique</strong>

				<span>Catalogue · Réservations</span>
			</header>

			<div class="reservation-preview__body">
				<strong>Catalogue</strong>

				<p>Keyboard · 49 € <span>Voir le produit →</span></p>

				<p>Mouse · 29 € <span>Voir le produit →</span></p>
			</div>
		</section>

		<section>
			<header>
				<strong>Boutique</strong>

				<span>Catalogue · Réservations</span>
			</header>

			<div class="reservation-preview__body">
				<strong>Keyboard · 49 €</strong>

				<p>Stock disponible : 4</p>

				<p>
					<span class="reservation-preview__action">Réserver</span>

					<span>Réservation confirmée</span>
				</p>
			</div>
		</section>

		<section>
			<header>
				<strong>Boutique</strong>

				<span>Catalogue · Réservations</span>
			</header>

			<div class="reservation-preview__body">
				<strong>Réservations</strong>

				<p>Keyboard <span>Quantité : 1</span></p>

				<p>Mouse <span>Quantité : 2</span></p>
			</div>
		</section>
	</div>
</template>

<style scoped lang="scss">
.reservation-preview {
  display: grid;
  gap: 10px;
  font-size: 0.7rem;
  line-height: 1.3;

  section {
    border: var(--border-thin);
    background: var(--color-surface);
  }

  header {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    border-left: var(--accent-border-width) solid var(--color-primary);
    border-bottom: var(--border-thin);
    padding: 6px 10px;
  }

  header span {
    color: var(--color-primary-strong);
  }

  &__body {
    padding: 8px 12px;
  }

  p {
    margin: 5px 0 0;
  }

  p span {
    color: var(--color-primary-strong);
    font-weight: 700;
  }

  &__action {
    display: inline-block;
    border: var(--border-thin);
    background: var(--color-primary-soft);
    padding: 2px 6px;
  }
}
</style>
