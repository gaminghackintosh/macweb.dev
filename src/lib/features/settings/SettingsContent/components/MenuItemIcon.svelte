<script lang="ts">
  import type { Component } from 'svelte';
  import type { MenuItem } from '../constants';

  interface Props {
    item: MenuItem;
  }

  let { item }: Props = $props();
</script>

<span class="tab-icon">
  {#if item.iconType === 'image'}
    <img src={item.icon as string} alt={item.label} loading="lazy" />
  {:else if item.iconType === 'svg'}
    {@const Icon = item.icon as Component<{ size?: number }>}
    <Icon size={20} />
  {:else if item.iconType === 'emoji'}
    <span>{item.icon as string}</span>
  {/if}
</span>
