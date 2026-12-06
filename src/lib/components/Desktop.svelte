<script lang="ts">
  import type { Snippet } from 'svelte';
  import { resolveWallpaperPath } from '$lib/constants/wallpaper-loader';

  interface Props {
    /** Относительный путь к файлу обоев (см. constants/wallpapers.ts). */
    wallpaper: string;
    onContextMenu?: (event: MouseEvent) => void;
    children: Snippet;
  }
  let { wallpaper, onContextMenu, children }: Props = $props();

  let isLoaded = $state(false);
  let resolvedUrl = $state('');

  $effect(() => {
    if (!wallpaper) return;
    let cancelled = false;
    isLoaded = false;
    resolvedUrl = '';

    resolveWallpaperPath(wallpaper).then((url) => {
      if (cancelled || !url) return;

      const img = new Image();
      const done = () => {
        if (cancelled) return;
        resolvedUrl = url;
        isLoaded = true;
      };

      img.src = url;
      if (img.decode) img.decode().then(done, done);
      else {
        img.onload = done;
        img.onerror = done;
      }
    });

    return () => {
      cancelled = true;
    };
  });
</script>

<div
  class="desktop"
  style="background-image:url({resolvedUrl});opacity:{isLoaded ? 1 : 0};transition:opacity .3s ease"
  oncontextmenu={(event) => onContextMenu?.(event)}
  role="presentation"
>
  {@render children()}
</div>
