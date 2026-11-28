<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
</script>

<SettingsPanel title="Sound" icon="sound">
  <SettingsGroup label="Sound Effects">
    <div class="settings-option">
      <label class="settings-label">Output</label>
      <select class="ctrl-select">
        <option>MacBook Pro Speakers</option>
        <option>External Headphones</option>
      </select>
    </div>
    <div class="sg-divider"></div>
    <div class="settings-option">
      <label class="settings-label">Output volume</label>
      <input type="range" class="ctrl-range" min="0" max="100" value="75" />
    </div>
  </SettingsGroup>
</SettingsPanel>
