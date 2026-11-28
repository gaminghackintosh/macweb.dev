<script lang="ts">
  import Finder from '$features/finder/FinderContent.svelte';
  import Safari from '$features/safari/SafariContent.svelte';
  import Notes from '$features/notes/NotesContent.svelte';
  import Terminal from '$features/terminal/TerminalContent.svelte';
  import Music from '$features/music/MusicContent.svelte';
  import Calendar from '$features/calendar/CalendarContent.svelte';
  import Calculator from '$features/calculator/CalculatorContent.svelte';
  import Settings from '$features/settings/SettingsContent.svelte';
  import WindowLoading from './WindowLoading.svelte';
  import { wallpaper } from '$lib/stores/wallpaper.svelte';

  interface Props {
    appId: string;
    onClose: () => void;
    onMinimize: () => void;
    onZoom: () => void;
  }
  let { appId, onClose, onMinimize, onZoom }: Props = $props();

  const components: Record<string, any> = {
    finder: Finder,
    safari: Safari,
    notes: Notes,
    terminal: Terminal,
    music: Music,
    calendar: Calendar,
    calculator: Calculator,
    settings: Settings
  };

  const Component = $derived(components[appId]);
  const common = $derived({ onClose, onMinimize, onMaximize: onZoom, onZoom });
</script>

{#if Component}
  {#if appId === 'settings'}
    <Component {...common} onWallpaperChange={(value: any) => wallpaper.set(value)} />
  {:else}
    <Component {...common} />
  {/if}
{:else}
  <div style="padding:20px;color:#707070">App {appId} not found.</div>
  <WindowLoading />
{/if}
