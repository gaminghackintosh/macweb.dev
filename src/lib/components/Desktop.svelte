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
    let cancelled = false;
    const img = new Image();
    const done = () => {
      if (!cancelled) isLoaded = true;
    };

    img.src = wallpaper;
    if (img.decode) img.decode().then(done, done);
    else {
      img.onload = done;
      img.onerror = done;
    }

    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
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
