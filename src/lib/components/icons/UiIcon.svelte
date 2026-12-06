<script lang="ts">
  import { uiIcons, type IconName } from '$lib/icons/uiIcons';

  interface Props {
    name: IconName;
    size?: number | string;
    strokeWidth?: number;
    class?: string;
    fill?: string;
    style?: string;
    'aria-label'?: string;
    'aria-hidden'?: boolean | 'true' | 'false';
  }

  let {
    name,
    size = 24,
    strokeWidth = 2,
    class: className = '',
    fill = 'none',
    style = '',
    'aria-label': ariaLabel,
    'aria-hidden': ariaHidden = 'true'
  }: Props = $props();
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  {fill}
  stroke="currentColor"
  stroke-width={strokeWidth}
  stroke-linecap="round"
  stroke-linejoin="round"
  class={className}
  {style}
  aria-label={ariaLabel}
  aria-hidden={ariaLabel ? undefined : ariaHidden}
>
  {#each uiIcons[name] as node}
    <svelte:element this={node[0]} {...node[1]} />
  {/each}
</svg>
