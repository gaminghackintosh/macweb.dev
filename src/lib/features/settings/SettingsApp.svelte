<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import type { Component } from 'svelte';
  import { useWindowContext } from '$lib/context/window';
  import type { Wallpaper } from '$lib/types';
  import { MENU_SECTIONS } from './constants';
  import { PANEL_LOADERS } from './panels';
  import SettingsSidebar from './components/SettingsSidebar.svelte';
  import AboutPanel from './panels/AboutSettings.svelte';
  import WallpaperPanel from './panels/Personalization/WallpaperSettings.svelte';
  import { settingsNavigation } from '$lib/stores/settingsNavigation.svelte';

  interface Props {
    currentWallpaper?: string;
    onWallpaperChange?: (wallpaper: Wallpaper) => void;
  }

  let { currentWallpaper, onWallpaperChange }: Props = $props();

  let activeTab = $state('general');
  let searchQuery = $state('');
  let isExpanded = $state(false);

  $effect(() => {
    const request = settingsNavigation.request;
    if (request) activeTab = request.section;
  });

  const ctx = useWindowContext();

  function handleZoom() {
    isExpanded = !isExpanded;
    ctx.onZoom?.();
  }

  const searchableSections = $derived(MENU_SECTIONS.map((section) => ({
    section,
    items: section.items.map((item) => ({ item, label: t(item.label).toLowerCase() }))
  })));

  const filteredSections = $derived.by(() => {
    const query = searchQuery.toLowerCase();
    if (!query) return MENU_SECTIONS;
    return searchableSections
      .map(({ section, items }) => ({
        ...section,
        items: items.filter(({ label }) => label.includes(query)).map(({ item }) => item)
      }))
      .filter((section) => section.items.length > 0);
  });

  function handleTabClick(id: string) {
    activeTab = id === 'appleid' ? 'about' : id;
  }

  function handleWallpaperChange(wp: Wallpaper) {
    onWallpaperChange?.(wp);
  }

  // Panels are code-split (see ./panels/index.ts): load the chunk for the active
  // tab and drop the result if the user switched tabs while it was in flight.
  let PanelComponent = $state<Component | null>(null);

  $effect(() => {
    const tab = activeTab;
    PanelComponent = null;
    const loader = PANEL_LOADERS[tab];
    if (!loader) return;
    let cancelled = false;
    loader().then((module) => {
      if (!cancelled) PanelComponent = module.default;
    });
    return () => {
      cancelled = true;
    };
  });
</script>

<div class="settings-container flex h-full w-full overflow-hidden">
  <SettingsSidebar
    bind:searchQuery
    {activeTab}
    onTabClick={handleTabClick}
    {filteredSections}
    onZoom={handleZoom}
  />

  <div
    class="settings-content min-w-0 flex-1 overflow-y-auto"
    class:settings-content--expanded={isExpanded}
    role="tabpanel"
  >
    {#if activeTab === 'wallpaper'}
      <WallpaperPanel {currentWallpaper} onWallpaperChange={handleWallpaperChange} />
    {:else if activeTab === 'about' || activeTab === 'appleid'}
      <AboutPanel />
    {:else if PanelComponent}
      <PanelComponent />
    {/if}
  </div>
</div>
