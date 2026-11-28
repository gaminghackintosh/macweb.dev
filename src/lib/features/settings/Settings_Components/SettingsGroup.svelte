<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    footer?: Snippet | string;
    children?: Snippet;
  }

  let { label, footer, children }: Props = $props();
</script>

<div class="sg-wrapper">
  {#if label}<div class="sg-label">{label}</div>{/if}
  <div class="sg-card">
    {@render children?.()}
  </div>
  {#if footer}
    <div class="sg-footer">
      {#if typeof footer === 'string'}{footer}{:else}{@render footer()}{/if}
    </div>
  {/if}
</div>
