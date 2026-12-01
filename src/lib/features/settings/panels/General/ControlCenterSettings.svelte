<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Control Center" icon="controlcenter">
  <SettingsGroup label="Menu Bar Only">
    <ToggleSwitch label="Show in Menu Bar" checked={true} onChange={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Controls">
    <ToggleSwitch label="Wi-Fi" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Bluetooth" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="AirDrop" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Focus" checked={true} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
