<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
</script>

<SettingsPanel title="Users & Groups" icon="users" description="Manage user accounts and login options.">
  <SettingsGroup label="Current User" class="ms-group">
    <SettingsRow label="User" description="Administrator" chevron onClick={() => {}}>
      <div class="user-avatar-pill" aria-hidden="true"></div>
    </SettingsRow>
  </SettingsGroup>

  <SettingsGroup label="Login Options" class="ms-group">
    <SettingsRow label="Automatic Login" value="Off" chevron onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow label="Add User" chevron onClick={() => {}} />
  </SettingsGroup>
</SettingsPanel>
