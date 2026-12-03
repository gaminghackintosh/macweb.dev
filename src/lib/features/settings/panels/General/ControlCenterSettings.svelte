<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Control Center" icon="controlcenter" description="Choose which controls appear in Control Center and the menu bar.">
  <SettingsGroup label="Control Center Modules" class="ms-group">
    <ToggleSwitch label="Wi-Fi" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Bluetooth" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="AirDrop" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Focus" checked={true} onChange={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Menu Bar Only" class="ms-group">
    <ToggleSwitch label="Clock" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Spotlight" checked={true} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
