<script lang="ts">
  import { onMount } from 'svelte';
  import type { ContextMenuItem } from '$lib/types';

  interface Props {
    x: number;
    y: number;
    items: ContextMenuItem[];
    onClose: () => void;
  }
  let { x, y, items, onClose }: Props = $props();

  let menu: HTMLDivElement | null = $state(null);

  onMount(() => {
    const outside = (event: MouseEvent) => {
      if (menu && !menu.contains(event.target as Node)) onClose();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', outside);
    document.addEventListener('keydown', escape);

    return () => {
      document.removeEventListener('mousedown', outside);
      document.removeEventListener('keydown', escape);
    };
  });

  $effect(() => {
    if (!menu) return;
    const rect = menu.getBoundingClientRect();
    if (x + rect.width > window.innerWidth) menu.style.left = `${x - rect.width}px`;
    if (y + rect.height > window.innerHeight) menu.style.top = `${y - rect.height}px`;
  });

  function activate(item: ContextMenuItem) {
    if (item.disabled) return;
    item.action?.();
    onClose();
  }
</script>

<div bind:this={menu} class="context-menu" style="left:{x}px;top:{y}px">
  {#each items as item, index (index)}
    {#if item.type === 'divider'}
      <div class="context-menu__divider"></div>
    {:else}
      <div
        class="context-menu__item"
        class:context-menu__item--disabled={item.disabled}
        onmouseup={() => activate(item)}
        role="menuitem"
        tabindex="-1"
      >
        <span class="context-menu__label">{item.label}</span>
        {#if item.shortcut}<span class="context-menu__shortcut">{item.shortcut}</span>{/if}
        {#if item.submenu}
          <svg class="context-menu__arrow" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6 4l4 4-4 4V4z" />
          </svg>
        {/if}
      </div>
    {/if}
  {/each}
</div>
