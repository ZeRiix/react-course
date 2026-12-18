<template>
	<div class="persist-diagram">
		<div class="persist-diagram__flow">
			<strong>Store modifié</strong>

			<span>→ sauvegarde →</span>

			<strong>localStorage</strong>
		</div>

		<div class="persist-diagram__flow">
			<strong>Store restauré</strong>

			<span>← hydratation ←</span>

			<strong>localStorage</strong>
		</div>

		<p>Au rechargement de l'application</p>

		<small><code>localStorage</code> est utilisé par défaut dans le navigateur.</small>
	</div>
</template>

<style scoped lang="scss">
.persist-diagram {
  display: grid;
  align-content: center;
  gap: 20px;
  min-height: 340px;
  text-align: center;
  font-size: 0.85rem;

  &__flow {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 8px;
  }

  &__flow strong {
    border: var(--border-thin);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    padding: 18px 8px;
  }

  &__flow span {
    color: var(--color-primary-strong);
    font-size: 0.7rem;
    font-weight: 700;
  }

  p, small {
    margin: 0;
    color: var(--color-muted);
  }
}
</style>
