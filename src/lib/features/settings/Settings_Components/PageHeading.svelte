<script lang="ts">
  import UiIcon from '$lib/components/UiIcon.svelte';

  interface Props {
    title: string;
  }

  let { title }: Props = $props();
</script>

<div class="page-heading">
  <nav class="page-heading__navigation" aria-label="Settings history">
    <button type="button" class="page-heading__chevron" aria-label="Back" disabled>
      <UiIcon name="ChevronLeft" size={19} strokeWidth={2.4} />
    </button>
    <button
      type="button"
      class="page-heading__chevron page-heading__chevron--forward"
      aria-label="Forward"
      disabled
    >
      <UiIcon name="ChevronRight" size={19} strokeWidth={2.4} />
    </button>
  </nav>
  <h1 class="page-heading__title">{title}</h1>
</div>

<style>
  .page-heading {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 34px;
    margin: 10px 0 10px;
    color: var(--sys-text);
  }

  .page-heading__navigation {
    position: absolute;
    left: 0;
    display: flex;
    align-items: center;
    gap: 18px;
  }

  .page-heading__chevron {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 24px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--sys-text);
    opacity: 0.58;
    cursor: default;
  }

  .page-heading__chevron--forward {
    opacity: 0.24;
  }

  .page-heading__title {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.01em;
    text-align: center;
  }

  :global(.light-theme) .page-heading__chevron {
    color: #1d1d1f;
  }
</style>
