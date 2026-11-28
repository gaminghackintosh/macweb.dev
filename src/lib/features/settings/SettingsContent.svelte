<script lang="ts">
  import { useWindowContext } from '$lib/context/window';
  import type { Wallpaper } from '$lib/types';
  import { MENU_SECTIONS, PANELS } from './SettingsContent/constants';
  import SettingsSidebar from './SettingsContent/components/SettingsSidebar.svelte';
  import AboutPanel from './SettingsContent/panels/AboutPanel.svelte';
  import WallpaperPanel from './SettingsContent/panels/WallpaperPanel.svelte';

  interface Props {
    currentWallpaper?: string;
    onWallpaperChange?: (wallpaper: Wallpaper) => void;
  }

  let { currentWallpaper, onWallpaperChange }: Props = $props();

  let activeTab = $state('general');
  let searchQuery = $state('');
  let isExpanded = $state(false);

  const ctx = useWindowContext();

  function handleZoom() {
    isExpanded = !isExpanded;
    ctx.onZoom?.();
  }

  const filteredSections = $derived(
    MENU_SECTIONS.map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter((section) => section.items.length > 0)
  );

  function handleTabClick(id: string) {
    activeTab = id === 'appleid' ? 'about' : id;
  }

  function handleWallpaperChange(wp: Wallpaper) {
    onWallpaperChange?.(wp);
  }

  const PanelComponent = $derived(PANELS[activeTab]);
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
