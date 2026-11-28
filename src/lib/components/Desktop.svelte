<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    wallpaper: string;
    onContextMenu?: (event: MouseEvent) => void;
    children: Snippet;
  }
  let { wallpaper, onContextMenu, children }: Props = $props();

  let isLoaded = $state(false);

  $effect(() => {
    if (!wallpaper) return;
    const img = new Image();
    const done = () => (isLoaded = true);
    img.onload = done;
    img.onerror = done;
    img.src = wallpaper;
    if (img.complete) done();
    return () => {
      img.onload = null;
      img.onerror = null;
      // Освобождаем декодированную копию: тот же URL уже держит CSS background.
      img.src = '';
    };
  });
</script>

<div
  class="desktop"
  style="background-image:url({wallpaper});opacity:{isLoaded ? 1 : 0};transition:opacity .3s ease"
  oncontextmenu={(event) => onContextMenu?.(event)}
  role="presentation"
>
  {@render children()}
</div>
