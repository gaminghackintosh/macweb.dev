<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Privacy & Security" icon="security">
  <SettingsGroup label="Security">
    <ToggleSwitch label="Firewall" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Firewall Options..." chevron onClick={() => {}} />
  </SettingsGroup>
  <SettingsGroup label="Privacy">
    <SettingsRow label="Location Services" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Analytics & Improvements" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>
