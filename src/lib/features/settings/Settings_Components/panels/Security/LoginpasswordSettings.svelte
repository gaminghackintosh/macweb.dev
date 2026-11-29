<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import SettingsRow from '../../SettingsRow.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
</script>

<SettingsPanel title="Login Password" icon="loginpassword">
  <SettingsGroup label="Password">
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
