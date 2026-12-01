<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    footer?: Snippet | string;
    children?: Snippet;
    class?: string;
  }

  let { label, footer, children, class: className = '' }: Props = $props();
</script>

<div class="sg-wrapper {className}">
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
