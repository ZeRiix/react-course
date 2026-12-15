<template>
	<div class="stopwatch-preview">
		<div class="stopwatch-preview__visibility">
			<span aria-hidden="true">☑</span> Show stopwatch
		</div>

		<div class="stopwatch-preview__display">
			<strong>00:12</strong>

			<div class="stopwatch-preview__actions">
				<span>Start</span>

				<span>Pause</span>

				<span>Reset</span>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.stopwatch-preview {
  border-left: var(--accent-border-width) solid var(--color-primary);
  background: var(--color-surface);
  padding: 18px;
  font-size: 0.8rem;

  &__visibility {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__visibility span {
    color: var(--color-primary-strong);
    font-size: 1.1rem;
  }

  &__display {
    display: grid;
    justify-items: center;
    gap: 14px;
    padding: 18px 0 8px;
  }

  &__display strong {
    font-size: 2rem;
    font-variant-numeric: tabular-nums;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }

  &__actions span {
    border-radius: var(--radius-sm);
    background: var(--color-primary-soft);
    padding: 8px 12px;
    color: var(--color-primary-strong);
    font-size: 0.7rem;
    font-weight: 700;
  }
}
</style>
