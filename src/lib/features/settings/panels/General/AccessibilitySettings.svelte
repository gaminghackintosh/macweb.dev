<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Accessibility" icon="accessibility">
  <SettingsGroup label="Vision">
    <ToggleSwitch label="VoiceOver" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Zoom" checked={false} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Display" checked={false} onChange={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Hearing">
    <ToggleSwitch label="Sound Recognition" checked={false} onChange={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Motor">
    <ToggleSwitch label="Pointer Control" checked={false} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
