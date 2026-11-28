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

<div class="tabs-list" role="tablist">
  {#each sections as section, idx (section.id)}
    <div class="menu-section">
      {#if idx > 0}<div class="section-divider"></div>{/if}
      {#each section.items as item (item.id)}
        <div
          class="tab-item{activeTab === item.id ? ' active' : ''}"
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
          <span class="tab-label">{item.label}</span>
          {#if item.badge}<span class="tab-badge">{item.badge}</span>{/if}
        </div>
      {/each}
    </div>
  {/each}
</div>
