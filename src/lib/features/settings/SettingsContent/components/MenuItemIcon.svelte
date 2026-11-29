<script lang="ts">
  import type { Component } from 'svelte';
  import type { MenuItem } from '../constants';

  interface Props {
    item: MenuItem;
  }

  let { item }: Props = $props();

  type IconComponent = Component<{ size?: number; strokeWidth?: number }>;
</script>

<span class="tab-icon grid size-[22px] shrink-0 place-items-center">
  {#if item.iconType === 'image'}
    <img
      src={item.icon as string}
      alt={item.label}
      class="size-[22px] object-contain"
      loading="lazy"
    />
  {:else if item.iconType === 'lucide'}
    {@const Icon = item.icon as IconComponent}
    <span
      class="grid size-[19px] place-items-center rounded-[5px]"
      style={`background:${item.accent ?? '#8e8e93'};color:#fff`}
    >
      <Icon size={13} strokeWidth={2} />
    </span>
  {:else if item.iconType === 'svg'}
    {@const Icon = item.icon as Component<{ size?: number }>}
    <Icon size={20} />
  {:else}
    <span class="text-[15px] leading-none">{item.icon as string}</span>
  {/if}
</span>
