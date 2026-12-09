<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    footer?: Snippet | string;
    footerInside?: boolean;
    children?: Snippet;
    class?: string;
  }

  let { label, footer, footerInside = false, children, class: className = '' }: Props = $props();
</script>

<div class="sg-wrapper {className}">
  {#if label}<div class="sg-label">{label}</div>{/if}
  <div class="sg-card">
    {@render children?.()}
    {#if footer && footerInside}
      <div class="sg-footer sg-footer--inside">
        {#if typeof footer === 'string'}{footer}{:else}{@render footer()}{/if}
      </div>
    {/if}
  </div>
  {#if footer && !footerInside}
    <div class="sg-footer">
      {#if typeof footer === 'string'}{footer}{:else}{@render footer()}{/if}
    </div>
  {/if}
</div>
