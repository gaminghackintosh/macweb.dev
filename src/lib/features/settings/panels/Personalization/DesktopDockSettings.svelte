<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Desktop & Dock" icon="desktopdock">
  <SettingsGroup label="Dock">
    <SettingsRow label="Size">
      <input type="range" class="ctrl-range" min="1" max="100" value="50" />
    </SettingsRow>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Magnification" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Automatically hide and show the Dock"
      checked={false}
      onChange={() => {}}
    />
  </SettingsGroup>
  <SettingsGroup label="Desktop">
    <ToggleSwitch label="Show Stacks" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Sort by">
      <select class="ctrl-select">
        <option>Name</option>
        <option>Kind</option>
        <option>Date Added</option>
      </select>
    </SettingsRow>
  </SettingsGroup>
</SettingsPanel>
