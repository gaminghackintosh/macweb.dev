<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Accessibility" icon="accessibility" description="Personalize how you interact with your Mac.">
  <SettingsGroup label="Vision" class="ms-group">
    <SettingsRow label="VoiceOver" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Zoom" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Display" chevron onClick={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Hearing" class="ms-group">
    <SettingsRow label="Audio" chevron onClick={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Motor" class="ms-group">
    <SettingsRow label="Pointer Control" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Full Keyboard Access" checked={false} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
