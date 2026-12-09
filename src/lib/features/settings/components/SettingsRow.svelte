<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label?: string;
    description?: string;
    value?: string;
    children?: Snippet;
    onClick?: () => void;
    chevron?: boolean;
    icon?: Snippet;
    iconBg?: string;
  }

  let {
    label,
    description,
    value,
    children,
    onClick,
    chevron = false,
    icon,
    iconBg
  }: Props = $props();

  const isClickable = $derived(!!onClick || chevron);
</script>

<div
  class="sr-row{isClickable ? ' sr-row--clickable' : ''}"
  role={isClickable ? 'button' : undefined}
  tabindex={isClickable ? 0 : undefined}
  onclick={onClick}
  onkeydown={(event) => {
    if (isClickable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick?.();
    }
  }}
>
  {#if icon}
    <div class="sr-icon-badge" style={iconBg ? `background: ${iconBg}` : undefined}>
      {@render icon()}
    </div>
  {/if}

  <div class="sr-left">
    <span class="sr-label">{label}</span>
    {#if description}<span class="sr-desc">{description}</span>{/if}
  </div>

  <div class="sr-right">
    {#if value}<span class="sr-value">{value}</span>{/if}
    {@render children?.()}
    {#if chevron}<span class="sr-chevron">›</span>{/if}
  </div>
</div>
