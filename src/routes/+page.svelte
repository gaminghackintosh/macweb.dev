<script lang="ts">
  import { onMount } from 'svelte';
  import Desktop from '$lib/components/desktop/Desktop.svelte';
  import Dock from '$lib/components/desktop/Dock.svelte';
  import WindowList from '$lib/components/desktop/WindowList.svelte';
  import ContextMenu from '$lib/components/desktop/ContextMenu.svelte';
  import BootScreen from '$lib/components/chrome/BootScreen.svelte';
  import MobileNotSupported from '$lib/components/chrome/MobileNotSupported.svelte';
  import VersionSwitcher from '$lib/components/chrome/VersionSwitcher.svelte';
  import MenuBar from '$lib/features/menubar/MenuBar.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { wallpaper } from '$lib/stores/wallpaper.svelte';
  import { contextMenu } from '$lib/stores/contextMenu.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';

  let bootComplete = $state(false);
  let isMobile = $state(false);

  onMount(() => {
    const check = () => (isMobile = window.innerWidth <= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  });

  $effect(() => wallpaper.syncTheme(theme.isLightTheme));

  function desktopContextMenu(event: MouseEvent) {
    contextMenu.open(event, [
      { label: 'New Folder', action: () => {} },
      { type: 'divider' },
      { label: 'Get Info', action: () => {} },
      {
        label: 'Change Wallpaper…',
        action: () => windowManager.openApp('settings', 'Settings')
      },
      { label: 'Edit Widgets…', action: () => {} },
      { type: 'divider' },
      { label: 'Use Stacks', action: () => {} },
      { label: 'Sort By', submenu: true, action: () => {} },
      { label: 'Clean Up', action: () => {} },
      { label: 'Clean Up By', submenu: true, action: () => {} },
      { type: 'divider' },
      { label: 'Show View Options', action: () => {} }
    ]);
  }
</script>

<svelte:head>
  <title>macweb.dev · Svelte 5</title>
  <meta
    name="description"
    content="macOS-like desktop environment in your browser, rebuilt with Svelte 5 and SvelteKit."
  />
</svelte:head>

<main aria-label="macOS Desktop Environment (Svelte 5)">
  {#if !bootComplete}
    <BootScreen onComplete={() => (bootComplete = true)} />
  {:else if isMobile}
    <MobileNotSupported />
  {:else}
    <Desktop wallpaper={wallpaper.value} onContextMenu={desktopContextMenu}>
      <MenuBar />
      <WindowList />
      <Dock />
    </Desktop>

    {#if contextMenu.state}
      <ContextMenu
        x={contextMenu.state.x}
        y={contextMenu.state.y}
        items={contextMenu.state.items}
        onClose={contextMenu.close}
      />
    {/if}
  {/if}
  {#if !isMobile}
    <VersionSwitcher />
  {/if}
</main>
