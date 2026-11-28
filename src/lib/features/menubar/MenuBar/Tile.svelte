<script lang="ts">
  import type { Component } from 'svelte';

  interface Props {
    icon: Component<any>;
    title: string;
    subtitle?: string;
    active?: boolean;
    accent?: string;
    onClick: () => void;
  }

  let {
    icon: Icon,
    title,
    subtitle,
    active = false,
    accent,
    onClick
  }: Props = $props();
</script>

<button
  class="cc-tile"
  class:cc-tile--active={active}
  style={active && accent ? `--tile-accent:${accent}` : undefined}
  onclick={() => onClick()}
>
  <div class="cc-tile-icon">
    <Icon size={20} />
  </div>
  <div class="cc-tile-text">
    <span class="cc-tile-title">{title}</span>
    {#if subtitle}
      <span class="cc-tile-subtitle">{subtitle}</span>
    {/if}
  </div>
</button>
