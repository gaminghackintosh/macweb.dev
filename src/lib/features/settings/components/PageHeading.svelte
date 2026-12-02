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
