<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Notifications" icon="notifications">
  <SettingsGroup label="Allow notifications from">
    <ToggleSwitch label="Notifications" checked={true} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
