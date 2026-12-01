<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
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
