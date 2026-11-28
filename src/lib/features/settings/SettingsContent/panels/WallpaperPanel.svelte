<script lang="ts">
  import { WALLPAPER_GROUPS } from '$lib/constants/wallpapers';
  import { wallpaper } from '$lib/stores/wallpaper.svelte';
  import type { Wallpaper } from '$lib/types';
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';

  interface Props {
    currentWallpaper?: string;
    onWallpaperChange?: (wallpaper: Wallpaper) => void;
  }

  let { currentWallpaper, onWallpaperChange }: Props = $props();

  let selected = $state<string | undefined>();
  const selectedId = $derived(currentWallpaper ?? selected ?? wallpaper.id);

  function choose(wp: Wallpaper) {
    selected = wp.id;
    onWallpaperChange?.({ id: wp.id, name: wp.name, image: wp.image, thumbnail: wp.thumbnail });
  }
</script>

<SettingsPanel title="Wallpaper" description="Choose a background image for your desktop">
  {#each WALLPAPER_GROUPS as group (group.id)}
    <div class="wallpaper-group">
      <h3 class="wallpaper-group-title">{group.title}</h3>
      <div class="wallpaper-grid">
        {#each group.wallpapers as wp (wp.id)}
          {@const isSelected = selectedId === wp.id}
          <div
            class="wallpaper-card{isSelected ? ' selected' : ''}"
            onclick={() => choose(wp)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                choose(wp);
              }
            }}
            role="button"
            tabindex="0"
          >
            <div class="wallpaper-thumbnail">
              <img src={wp.thumbnail} alt={wp.name} loading="lazy" decoding="async" />
              {#if isSelected}<div class="check-badge">✓</div>{/if}
            </div>
            <span class="wallpaper-title">{wp.name}</span>
          </div>
        {/each}
      </div>
    </div>
  {/each}
</SettingsPanel>
