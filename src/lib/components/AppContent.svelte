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

  // Ленивая загрузка приложений: тяжёлые модули подгружаются только
  // при открытии окна, как в macos-web.app (AppNexus). Это уменьшает
  // начальный бандл и память.
  const loaders: Record<string, () => Promise<any>> = {
    finder: () => import('$features/finder/FinderContent.svelte'),
    safari: () => import('$features/safari/SafariContent.svelte'),
    notes: () => import('$features/notes/NotesContent.svelte'),
    terminal: () => import('$features/terminal/TerminalContent.svelte'),
    music: () => import('$features/music/MusicContent.svelte'),
    calendar: () => import('$features/calendar/CalendarContent.svelte'),
    calculator: () => import('$features/calculator/CalculatorContent.svelte'),
    settings: () => import('$features/settings/SettingsContent.svelte')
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
