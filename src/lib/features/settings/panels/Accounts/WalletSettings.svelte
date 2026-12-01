<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Wallet & Apple Pay" icon="wallet">
  <SettingsGroup label="Apple Pay">
    <SettingsRow label="Cards" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <div class="settings-info" style="padding: 20px; text-align: center; color: #666">
      <p>No cards added yet</p>
    </div>
    <div class="sg-divider"></div>
    <ToggleSwitch label="Allow Handoff" checked={true} onChange={() => {}} />
  </SettingsGroup>
</SettingsPanel>
