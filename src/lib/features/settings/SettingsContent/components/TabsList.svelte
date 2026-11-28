<script lang="ts">
  import type { MenuSection } from '../constants';
  import MenuItemIcon from './MenuItemIcon.svelte';

  interface Props {
    sections: MenuSection[];
    activeTab: string;
    onTabClick: (id: string) => void;
  }

  let { sections, activeTab, onTabClick }: Props = $props();
</script>

<div class="tabs-list flex-1 overflow-y-auto px-1.5 pb-3 pt-0.5" role="tablist">
  {#each sections as section (section.id)}
    <div class="menu-section">
      {#each section.items as item (item.id)}
        <div
          class="tab-item box-border flex h-[26px] cursor-default items-center gap-2 rounded-md px-2 py-0 text-[12.5px] transition-colors duration-75"
          class:active={activeTab === item.id}
          onclick={() => onTabClick(item.id)}
          onkeydown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onTabClick(item.id);
            }
          }}
          role="tab"
          aria-selected={activeTab === item.id}
          tabindex="0"
        >
          <MenuItemIcon {item} />
          <span class="tab-label min-w-0 flex-1 truncate">{item.label}</span>
          {#if item.badge}<span class="tab-badge ml-auto">{item.badge}</span>{/if}
        </div>
      {/each}
    </div>
  {/each}
</div>
