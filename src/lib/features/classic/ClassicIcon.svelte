<script lang="ts">
  import type { ClassicAppId } from './state.svelte';

  interface Props {
    name: ClassicAppId;
    size?: number;
  }

  let { name, size = 30 }: Props = $props();
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 32 32"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="square"
  aria-hidden="true"
>
  {#if name === 'finder'}
    <rect x="3" y="3" width="26" height="26" />
    <path d="M9 11v5M23 11v5M9 20c1.8 4 12.2 4 14 0" />
  {:else if name === 'calculator'}
    <rect x="5" y="3" width="22" height="26" />
    <path d="M8 9h16M9 15h3M15 15h3M21 15h2M9 21h3M15 21h3M21 21h2" />
  {:else if name === 'notes'}
    <path d="M7 3h14l4 4v22H7z" />
    <path d="M21 3v5h4M11 14h10M11 19h10M11 24h7" />
  {:else}
    <circle cx="16" cy="16" r="6" />
    <path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.8 6.8l3.5 3.5M21.7 21.7l3.5 3.5M25.2 6.8l-3.5 3.5M10.3 21.7l-3.5 3.5" />
  {/if}
</svg>
