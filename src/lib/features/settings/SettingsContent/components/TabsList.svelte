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

<div class="tabs-list flex-1 overflow-y-auto pb-3 pl-[11px] pr-[25px] pt-0.5" role="tablist">
  {#each sections as section, index (section.id)}
    <div class="menu-section" class:mt-3.5={index > 0}>
      {#each section.items as item (item.id)}
        <div
          class="tab-item box-border flex h-[28px] cursor-default items-center gap-2 rounded-md py-0 pl-[2px] pr-2 text-[12.5px] transition-colors duration-75"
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
