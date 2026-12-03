<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import ToggleSwitch from '../../components/ToggleSwitch.svelte';
</script>

<SettingsPanel title="Login Password" icon="loginpassword">
  <SettingsGroup label="Password" class="ms-group">
    <SettingsRow label="Change Password..." chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Password Hint" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch label="Use Touch ID to unlock" checked={true} onChange={() => {}} />
    <div class="sg-divider"></div>
    <ToggleSwitch
      label="Allow user to reset password using Apple ID"
      checked={true}
      onChange={() => {}}
    />
  </SettingsGroup>
</SettingsPanel>
