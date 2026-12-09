<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';

  interface Props {
    title: string;
    onBack?: () => void;
  }

  let { title, onBack }: Props = $props();
</script>

<div class="page-heading_container">
  <div class="page-heading">
    <nav class="page-heading__navigation" aria-label="Settings history">
      <div class="page-heading__navigation-button">
        <button
          type="button"
          class="page-heading__chevron"
          class:page-heading__chevron--active={!!onBack}
          aria-label="Back"
          disabled={!onBack}
          onclick={onBack}
        >
          <UiIcon name="ChevronLeft" size={23} strokeWidth={1.9} />
        </button>
        <span class="page-heading__divider" aria-hidden="true"></span>
        <button
          type="button"
          class="page-heading__chevron page-heading__chevron--forward"
          aria-label="Forward"
          disabled
        >
          <UiIcon name="ChevronRight" size={23} strokeWidth={1.9} />
        </button>
      </div>
    </nav>
    <div class="page-heading__text">
      <h1 class="page-heading__title">{title}</h1>
    </div>
  </div>
</div>
