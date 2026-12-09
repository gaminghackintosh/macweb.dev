<script lang="ts">
  import { resolveWallpaperPath } from '$lib/wallpapers/wallpaper-loader';
  import { wallpaper } from '$lib/stores/wallpaper.svelte';
  import type { Wallpaper } from '$lib/types';
  import SettingsPanel from '$lib/features/settings/components/SettingsPanel.svelte';

  interface Props {
    currentWallpaper?: string;
    onWallpaperChange?: (wallpaper: Wallpaper) => void;
  }

  let { currentWallpaper, onWallpaperChange }: Props = $props();

  let selected = $state<string | undefined>();
  const selectedId = $derived(currentWallpaper ?? selected ?? wallpaper.id);

  // URL превью резолвятся лениво при попадании карточки во вьюпорт,
  // поэтому открытие панели не тянет все картинки сразу.
  const thumbUrls = $state<Record<string, string>>({});

  function lazyThumb(node: HTMLImageElement, wp: Wallpaper) {
    let cancelled = false;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      io.disconnect();
      resolveWallpaperPath(wp.thumbnail).then((url) => {
        if (cancelled || !url) return;
        thumbUrls[wp.id] = url;
        node.src = url;
      });
    });
    io.observe(node);
    return {
      destroy() {
        cancelled = true;
        io.disconnect();
      }
    };
  }

  function choose(wp: Wallpaper) {
    selected = wp.id;
    onWallpaperChange?.({ id: wp.id, name: wp.name, image: wp.image, thumbnail: wp.thumbnail });
  }

  // ── Dynamic wallpapers row ────────────────────────────────────────
  const DYNAMIC_WALLPAPERS: Wallpaper[] = [
    {
      id: 'dyn-tahoe',
      name: 'Tahoe',
      image: 'Tahoe/Tahoe Light.webp',
      thumbnail: 'Tahoe/thumbs/Tahoe Light_thumb.webp'
    },
    {
      id: 'dyn-sequoia',
      name: 'Sequoia',
      image: 'Sequoia/wallpaper_default.png',
      thumbnail: 'Sequoia/thumbs/wallpaper_default_thumb.png'
    },
    {
      id: 'dyn-macintosh',
      name: 'Macintosh',
      image: 'Sequoia/wallpaper_3.png',
      thumbnail: 'Sequoia/thumbs/wallpaper_3_thumb.png'
    },
    {
      id: 'dyn-sonoma',
      name: 'Sonoma',
      image: 'Sequoia/wallpaper_4.png',
      thumbnail: 'Sequoia/thumbs/wallpaper_4_thumb.png'
    },
    {
      id: 'dyn-tahoe-dark',
      name: 'Tahoe Dark',
      image: 'Tahoe/Tahoe Dark.webp',
      thumbnail: 'Tahoe/thumbs/Tahoe Dark_thumb.webp'
    }
  ];

  // ── Landscape row ────────────────────────────────────────────────
  const LANDSCAPE_WALLPAPERS: Wallpaper[] = [
    {
      id: 'land-tahoe-day',
      name: 'Tahoe Day',
      image: 'Tahoe/26-Tahoe-Beach-Day.webp',
      thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Day_thumb.png'
    },
    {
      id: 'land-sequoia-sunrise',
      name: 'Sequoia Sunrise',
      image: 'Tahoe/26-Tahoe-Beach-Dawn.webp',
      thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Dawn_thumb.png'
    },
    {
      id: 'land-sonoma-horizon',
      name: 'Sonoma Horizon',
      image: 'Tahoe/26-Tahoe-Beach-Dusk.webp',
      thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Dusk_thumb.png'
    },
    {
      id: 'land-goa-beaches',
      name: 'Goa Beaches',
      image: 'Tahoe/26-Tahoe-Beach-Night.webp',
      thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Night_thumb.png'
    }
  ];

  const allWallpapers = [...DYNAMIC_WALLPAPERS, ...LANDSCAPE_WALLPAPERS];
  const currentWallpaperObj = $derived(
    allWallpapers.find((wp) => wp.id === selectedId) ?? LANDSCAPE_WALLPAPERS[0]
  );

  let heroImageUrl = $state('');

  $effect(() => {
    const wp = currentWallpaperObj;
    resolveWallpaperPath(wp.image).then((url) => {
      if (url) heroImageUrl = url;
    });
  });
</script>

<SettingsPanel title="Wallpaper" class="wallpaper-settings-page">
  <!-- Hero -->
  <div class="wp-hero">
    <div class="wp-hero-preview">
      <img src={heroImageUrl} alt={currentWallpaperObj.name} />
    </div>
    <div class="wp-hero-side">
      <div class="wp-hero-info">
        <div class="wp-hero-row">
          <span class="wp-hero-name">{currentWallpaperObj.name}</span>
        </div>
        <div class="wp-hero-row">
          <span class="wp-hero-label">Show on all Spaces</span>
          <label class="toggle">
            <input class="toggle__input" type="checkbox" checked />
            <span class="toggle__track"><span class="toggle__thumb"></span></span>
          </label>
        </div>
      </div>
      <div class="wp-hero-actions">
        <button type="button" class="ctrl-button">Screen Saver...</button>
        <button type="button" class="ctrl-button">Clock Appearance...</button>
      </div>
    </div>
  </div>

  <div class="divider"></div>

  <!-- Dynamic Wallpapers -->
  <div class="wp-section-head">
    <h3 class="wp-section-title">Dynamic Wallpapers</h3>
    <button type="button" class="tahoe-link-button">Show All (34)</button>
  </div>
  <div class="wp-card-row">
    {#each DYNAMIC_WALLPAPERS as wp (wp.id)}
      {@const isSelected = selectedId === wp.id}
      <button
        type="button"
        class="wp-card"
        class:is-selected={isSelected}
        onclick={() => choose(wp)}
      >
        <div class="wp-card-thumb">
          <img
            use:lazyThumb={wp}
            src={thumbUrls[wp.id] ?? ''}
            alt={wp.name}
            loading="lazy"
            decoding="async"
          />
          <span class="wp-card-play" aria-hidden="true"></span>
          <span class="wp-card-info" aria-hidden="true">i</span>
        </div>
        <span class="wp-card-name">{wp.name}</span>
      </button>
    {/each}
  </div>

  <!-- Your Photos -->
  <div class="wp-section-head">
    <h3 class="wp-section-title">Your Photos</h3>
    <button type="button" class="tahoe-link-button">Add Photo...</button>
  </div>
  <div class="wp-photo-add">
    <svg
      class="wp-photo-add-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <circle cx="8.5" cy="8.5" r="1.6" />
      <path d="M3.5 16.5l4-4 3 3 4-5 6 6" />
      <line x1="18" y1="15" x2="18" y2="21" />
      <line x1="15" y1="18" x2="21" y2="18" />
    </svg>
    <span>Add Photo...</span>
  </div>

  <!-- Landscape -->
  <div class="wp-section-head">
    <h3 class="wp-section-title">Landscape</h3>
    <button type="button" class="tahoe-link-button">Show All (79)</button>
  </div>
  <div class="wp-card-row">
    {#each LANDSCAPE_WALLPAPERS as wp (wp.id)}
      {@const isSelected = selectedId === wp.id}
      <button
        type="button"
        class="wp-card"
        class:is-selected={isSelected}
        onclick={() => choose(wp)}
      >
        <div class="wp-card-thumb">
          <img
            use:lazyThumb={wp}
            src={thumbUrls[wp.id] ?? ''}
            alt={wp.name}
            loading="lazy"
            decoding="async"
          />
          <span class="wp-card-play" aria-hidden="true"></span>
          <span class="wp-card-info" aria-hidden="true">i</span>
        </div>
        <span class="wp-card-name">{wp.name}</span>
      </button>
    {/each}
  </div>
</SettingsPanel>
