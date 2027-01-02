<script lang="ts">
  import { useWindowContext } from '$lib/context/window';
  import type { MenuSection } from '../constants';
  import TrafficLights from './TrafficLights.svelte';
  import SearchBar from './SearchBar.svelte';
  import AppleIdSection from './AppleIdSection.svelte';
  import TabsList from './TabsList.svelte';

  interface Props {
    searchQuery: string;
    activeTab: string;
    onTabClick: (id: string) => void;
    filteredSections: MenuSection[];
    onZoom?: () => void;
  }

  let {
    searchQuery = $bindable(''),
    activeTab,
    onTabClick,
    filteredSections,
    onZoom
  }: Props = $props();

  const ctx = useWindowContext();

  function handleAppleIdClick() {
    onTabClick('about');
  }

  function handleMouseDown(event: MouseEvent) {
    if ((event.target as HTMLElement)?.closest('.finder-traffic-light, input')) return;
    ctx.onTitleMouseDown(event);
  }
</script>

<div class="settings-sidebar">
  <div class="sidebar-drag-handle" onmousedown={handleMouseDown}>
    <TrafficLights
      onClose={ctx.onClose}
      onMinimize={ctx.onMinimize}
      onZoom={onZoom ?? ctx.onZoom}
    />
  </div>

  <SearchBar bind:value={searchQuery} />

  <AppleIdSection isActive={activeTab === 'about'} onClick={handleAppleIdClick} />

  <div class="sidebar-divider"></div>

  <TabsList sections={filteredSections} {activeTab} {onTabClick} />
</div>
