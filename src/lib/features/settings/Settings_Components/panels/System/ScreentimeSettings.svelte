<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Screen Time" icon="screentime">
  <SettingsGroup label="Screen Time">
    <ToggleSwitch label="Enable Screen Time" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <div class="settings-info" style="padding: 20px; text-align: center; color: #666">
      <p>Track your app usage and set limits.</p>
    </div>
  </SettingsGroup>
</SettingsPanel>
