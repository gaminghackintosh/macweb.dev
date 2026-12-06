<script lang="ts">
  import WindowLoading from './WindowLoading.svelte';
  import { wallpaper } from '$lib/stores/wallpaper.svelte';

  interface Props {
    appId: string;
    onClose: () => void;
    onMinimize: () => void;
    onZoom: () => void;
  }
  let { appId, onClose, onMinimize, onZoom }: Props = $props();

  const loaders: Record<string, () => Promise<any>> = {
    finder: () => import('$lib/features/finder/FinderContent.svelte'),
    safari: () => import('$lib/features/safari/SafariContent.svelte'),
    notes: () => import('$lib/features/notes/NotesContent.svelte'),
    terminal: () => import('$lib/features/terminal/TerminalContent.svelte'),
    music: () => import('$lib/features/music/MusicContent.svelte'),
    calendar: () => import('$lib/features/calendar/CalendarContent.svelte'),
    calculator: () => import('$lib/features/calculator/CalculatorContent.svelte'),
    settings: () => import('$lib/features/settings/SettingsApp.svelte')
  };

  let Loaded = $state<any>(null);

  $effect(() => {
    const id = appId;
    Loaded = null;
    const loader = loaders[id];
    if (!loader) return;
    let cancelled = false;
    loader().then((module) => {
      if (!cancelled) Loaded = module.default;
    });
    return () => {
      cancelled = true;
    };
  });

  const common = $derived({ onClose, onMinimize, onMaximize: onZoom, onZoom });
</script>

{#if Loaded}
  {#if appId === 'settings'}
    <Loaded {...common} onWallpaperChange={(value: any) => wallpaper.set(value)} />
  {:else}
    <Loaded {...common} />
  {/if}
{:else}
  <WindowLoading />
{/if}
