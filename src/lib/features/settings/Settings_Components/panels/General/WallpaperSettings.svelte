<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';

  let selectedWallpaper = $state('default');

  const options = [
    { id: 'default', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 'dark', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' },
    { id: 'light', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' },
    { id: 'gradient1', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 'gradient2', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 'nature', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
  ];
</script>

<SettingsPanel
  title="Wallpaper"
  description="Customize the appearance of your desktop with different wallpapers and colors."
  icon="wallpaper"
>
  <SettingsGroup label="Choose a wallpaper">
    <div
      class="wallpaper-grid"
      style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 10px"
    >
      {#each options as wp (wp.id)}
        <div
          class="wallpaper-option {selectedWallpaper === wp.id ? 'selected' : ''}"
          onclick={() => (selectedWallpaper = wp.id)}
          role="button"
          tabindex="0"
          style="height: 100px; border-radius: 8px; cursor: pointer; border: {selectedWallpaper ===
          wp.id
            ? '3px solid #007AFF'
            : '2px solid transparent'}; background: {wp.background}"
        ></div>
      {/each}
    </div>
  </SettingsGroup>
</SettingsPanel>
